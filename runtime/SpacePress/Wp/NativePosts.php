<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/**
 * WordPress's own posts and pages as app kinds (`extend("posts")`, `extend("pages")`).
 *
 * Core registers the `post` and `page` types and keeps them: their capabilities, the block editor,
 * comments, revisions, sticky posts, formats and feeds stay core's. For each type an app kind declares
 * (its `wp.postType`), SpacePress adds, on core's hooks:
 * - `register_post_type_args`: core's route for the type answers through SpacePress's controller
 *   ({@see PostsController}), so the app's API, rules and field masks read the same rows the editor
 *   writes, and core's content abilities leave the type to the app's own abilities;
 * - the app's fields as post meta ({@see PostMeta}, registered with the app's other kinds);
 * - `post_link` / `page_link` build each item's URL from the kind's `url` ({@see KindUrls});
 * - core's sitemap leaves the declared types out, since SpacePress's sitemap lists the kinds ({@see Sitemap}).
 *
 * The app's access rules narrow core's capabilities for that type and never widen them ({@see CoreAccess::mapMetaCap}).
 */
final class NativePosts {

	public static function register( \SpacePress\Schema $schema ): void {
		$kinds = self::kinds( $schema );
		if ( array() === $kinds ) {
			return;
		}
		add_filter(
			'register_post_type_args',
			static function ( array $args, string $type ) use ( $kinds ): array {
				if ( ! in_array( $type, $kinds, true ) ) {
					return $args;
				}
				return array(
					'rest_controller_class' => PostsController::class,
					'show_in_abilities'     => false,
				) + $args;
			},
			PHP_INT_MAX,
			2
		);
		foreach ( $kinds as $type ) {
			// Core registered its types before this plugin loaded (create_initial_post_types runs again on
			// init 0, and the filter above applies then): until then, each object already has the right controller.
			$object = get_post_type_object( $type );
			if ( $object instanceof \WP_Post_Type ) {
				$object->rest_controller_class = PostsController::class;
				$object->rest_controller       = null;
				$object->show_in_abilities     = false;
			}
		}
		// A write through SpacePress's pipeline (its API, an action's `pages.update`) needs what core's
		// own screens need for that type: the app's rule runs after this and can only narrow it.
		\SpacePress\Extensions::onWrite(
			static function ( string $op, string $collection, array &$data, ?array $existing, ?\SpacePress\Viewer $viewer ) use ( $kinds ): void {
				if ( ! isset( $kinds[ $collection ] ) || null === $viewer ) {
					return;
				}
				$cap        = self::caps( $kinds[ $collection ] );
				$user       = (int) ( $viewer->user['id'] ?? 0 );
				$id         = (int) ( $existing['id'] ?? 0 );
				$publishing = ( $data['status'] ?? null ) === 'published' || ( $data['status'] ?? null ) === 'scheduled'
				|| ( 'create' === $op && ! array_key_exists( 'status', $data ) );
				$allowed    = match ( $op ) {
					'create' => user_can( $user, $cap->edit_posts ) && ( ! $publishing || user_can( $user, $cap->publish_posts ) ),
					'update' => user_can( $user, 'edit_post', $id ) && ( ! $publishing || ( $existing['status'] ?? null ) === 'published' || user_can( $user, 'publish_post', $id ) ),
					'delete' => user_can( $user, 'delete_post', $id ),
					default => true,
				};
				if ( ! $allowed ) {
					throw \SpacePress\Access::deny( $viewer->user, "$op $collection rows" );
				}
			}
		);
		add_filter(
			'wp_sitemaps_post_types',
			static function ( array $types ) use ( $kinds ): array {
				foreach ( $kinds as $type ) {
					unset( $types[ $type ] );
				}
				return $types;
			}
		);
	}

	/** Core's type-wide capability names for $type (`edit_posts` for posts, `edit_pages` for pages). */
	private static function caps( string $type ): object {
		$object = get_post_type_object( $type );
		if ( ! $object instanceof \WP_Post_Type ) {
			throw new \LogicException( "WordPress has no post type $type" );
		}
		return $object->cap;
	}

	/**
	 * A deploy that turns one of the app's collections into WordPress's own posts or pages: the
	 * collection's items (post type `sp_<kind>`) become items of the type the kind now declares
	 * (`post` for `posts`, `page` for `pages`), in place. IDs, meta (the fields keep their `sp_` keys),
	 * revisions, comments and uids stay as they were; the excerpt the collection kept as the field
	 * `sp_excerpt` becomes the item's own excerpt, on each revision too, comments open when the kind
	 * has them on, and a slug an item of that type already has is made unique by WordPress (the old
	 * one kept as `_wp_old_slug`). Nothing is deleted. Runs once per app, kind and site, in one
	 * transaction per kind, under the deploy lock and after migrations. The previous installation of
	 * this app on this site must have declared the source post type.
	 *
	 * @return int how many items moved
	 */
	public static function adopt( Plugin $plugin ): int {
		$moved = 0;
		foreach ( self::kinds( $plugin->schema ) as $kind => $type ) {
			$moved += self::adopt_kind( $plugin, $kind, $type );
		}

		return $moved;
	}

	private static function adopt_kind( Plugin $plugin, string $kind, string $type ): int {
		$old        = 'sp_' . $kind;
		$app        = $plugin->schema->name();
		$previous   = get_option( 'sp_' . $app . '_post_types' );
		$types      = $previous['types'] ?? null;
		$schemaHash = $previous['schemaHash'] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( ! is_array( $types ) || ! in_array( $old, $types, true )
			|| ! is_string( $schemaHash ) || $schemaHash !== get_option( 'sp_' . $app . '_schema' ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase, WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing PHP variable name. Preserve the existing comparison order.
			return 0;
		}
		foreach ( $plugin->schema->collections() as $spec ) {
			if ( ( $spec['wp']['postType'] ?? null ) === $old ) {
				return 0; // another kind of the app still owns that type
			}
		}
		// Once per app, kind and site: the option records that this app's `sp_<kind>` items were adopted.
		$done = 'sp_' . $app . '_adopted_' . $kind;
		if ( get_option( $done ) !== false ) {
			return 0;
		}
		$connection = $plugin->connection();
		$wpdb       = $connection->wpdb();
		$moved      = $connection->transaction(
			static function () use ( $wpdb, $connection, $plugin, $kind, $type, $old ): array {
				$ids = array_map( 'intval', array_column( $connection->run( "SELECT ID FROM `{$wpdb->posts}` WHERE post_type = ? ORDER BY ID FOR UPDATE", array( $old ) ), 'ID' ) );
				// A collection without comments stored every item's comments as closed. Native kinds take
				// comments unless the kind turns them off, so the moved items get them; this can't tell an
				// item an editor closed by hand from one closed by the old default, and opens both.
				$open = ( $plugin->schema->collection( $kind )['comments'] ?? false ) === true;
				foreach ( $ids as $id ) {
					$post = get_post( $id );
					// An item of the destination type may already have this slug: WordPress makes the moved
					// one unique, as it would on a save. The old slug is kept as `_wp_old_slug`, so its old
					// address still redirects.
					$slug      = wp_unique_post_slug( $post->post_name, $id, $post->post_status, $type, (int) $post->post_parent );
					$set       = array( 'post_type' => $type ) + ( $open ? array( 'comment_status' => 'open' ) : array() ) + ( $slug !== $post->post_name ? array( 'post_name' => $slug ) : array() );
					$revisions = array_map( 'intval', array_column( $connection->run( "SELECT ID FROM `{$wpdb->posts}` WHERE post_type = 'revision' AND post_parent = ?", array( $id ) ), 'ID' ) );
					foreach ( array( $id, ...$revisions ) as $row ) {
						$excerpt = get_metadata( 'post', $row, 'sp_excerpt', true ); // the revision's own, not its parent's
						if ( is_string( $excerpt ) && '' !== $excerpt ) {
							$connection->run( "UPDATE `{$wpdb->posts}` SET post_excerpt = ? WHERE ID = ? AND post_excerpt = ''", array( $excerpt, $row ) );
						}
					}
					$assign = implode( ', ', array_map( static fn ( string $c ): string => "`$c` = ?", array_keys( $set ) ) );
					$connection->run( "UPDATE `{$wpdb->posts}` SET $assign WHERE ID = ?", array( ...array_values( $set ), $id ) );
					if ( $slug !== $post->post_name && '' !== $post->post_name ) {
						add_post_meta( $id, '_wp_old_slug', $post->post_name );
					}
				}

				return $ids;
			}
		);
		foreach ( $moved as $id ) {
			clean_post_cache( $id );
			foreach ( wp_get_post_revisions( $id, array( 'fields' => 'ids' ) ) as $revision ) {
				clean_post_cache( (int) $revision );
			}
		}
		$moved = count( $moved );
		update_option( $done, (string) $moved, false );
		if ( $moved > 0 ) {
			error_log( sprintf( 'SpacePress: %d %s items are now WordPress %s items', $moved, $old, $type ) );
		}

		return $moved;
	}

	/** Remember the post types the app declared on this site after a successful migration. */
	public static function rememberPostTypes( \SpacePress\Schema $schema, string $schemaHash ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$types = array_column( array_column( $schema->collections(), 'wp' ), 'postType' );
		update_option(
			'sp_' . $schema->name() . '_post_types',
			array(
				'schemaHash' => $schemaHash, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				'types'      => $types,
			),
			false
		);
	}

	/**
	 * Which unpublished items of core's $type $viewer may read, as core's `read_post` answers it: none for
	 * a visitor, their own for an author, all for whoever has `read_others_posts`-level rights
	 * (`edit_others_posts` and `read_private_posts`, or the page equivalents). Null when the viewer
	 * reads every item. A SQL predicate on `{a}`.
	 */
	public static function readGuard( Connection $db, \SpacePress\Viewer $viewer, string $type ): ?\SpacePress\SqlPredicate { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$cap  = self::caps( $type );
		$user = (int) ( $viewer->user['id'] ?? 0 );
		if ( $user > 0 && user_can( $user, $cap->edit_others_posts ) && user_can( $user, $cap->read_private_posts ) ) {
			return null;
		}
		// Published (and scheduled, which core shows to no visitor but whose row the API lists as
		// `scheduled` to its writers only): visible; anything else only to its author with edit rights.
		if ( $user > 0 && user_can( $user, $cap->edit_posts ) ) {
			return new \SpacePress\SqlPredicate( "({a}.post_status = 'publish' OR {a}.post_author = ?)", array( $user ) );
		}

		return new \SpacePress\SqlPredicate( "{a}.post_status = 'publish'" );
	}

	/**
	 * Core's capability for $op on post $id as $viewer, for SpacePress paths that act on a row without
	 * going through WordPress's save (sync's trash, staged versions): edit for reads of unpublished
	 * work and staging, delete for deletes.
	 */
	public static function allows( ?\SpacePress\Viewer $viewer, string $op, int $id ): bool {
		if ( null === $viewer ) {
			return true; // trusted callers (WP-CLI, the publish seed)
		}
		$user = (int) ( $viewer->user['id'] ?? 0 );

		return $user > 0 && user_can( $user, 'delete' === $op ? 'delete_post' : 'edit_post', $id );
	}

	/** @return array<string, string> the app's native kinds: kind name => core's post type (`post`, `page`) */
	public static function kinds( \SpacePress\Schema $schema ): array {
		$out = array();
		foreach ( $schema->collections() as $name => $spec ) {
			if ( ( $spec['native'] ?? false ) && is_string( $spec['wp']['postType'] ?? null ) ) {
				$out[ (string) $name ] = $spec['wp']['postType'];
			}
		}
		return $out;
	}
}
