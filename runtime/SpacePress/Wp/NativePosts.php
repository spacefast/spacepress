<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/**
 * WordPress's own posts as an app kind (`export const posts = wp.posts.extend(fields, { url })`).
 *
 * Core registers the `post` type and keeps it: its capabilities, the block editor, comments,
 * revisions, sticky posts, formats and feeds stay core's. SpacePress adds, on core's hooks:
 * - `register_post_type_args`: core's posts route answers through SpacePress's controller
 *   ({@see PostsController}), so the app's API, rules and field masks read the same rows the editor
 *   writes, and core's content abilities leave the type to the app's own abilities;
 * - the app's fields as post meta ({@see PostMeta}, registered with the app's other kinds);
 * - `post_link` builds each post's URL from the kind's `url` ({@see KindUrls});
 * - pages keep core's controller and abilities until the app gives them, or one of their fields, a read
 *   rule ({@see answers()});
 * - core's sitemap of posts leaves `post` out, since SpacePress's sitemap lists the kind ({@see Sitemap}).
 *
 * The app's access rules narrow core's capabilities and never widen them ({@see CoreAccess::mapMetaCap}).
 */
final class NativePosts {

	public const TYPE = 'post';
	private const PAGE = 'page';
	/** The site has posts only while its app uses them. It stays when the app is removed: a new one starts there too. */
	private const OPT_IN = 'sp_posts_opt_in';

	public static function register( \SpacePress\Schema $schema ): void {
		// Autoloaded: looking up an absent option would query for it on each request.
		if ( null === self::kind( $schema ) && isset( wp_load_alloptions()[ self::OPT_IN ] ) ) {
			self::hide();
		}
		$native_templates = array();
		foreach ( $schema->collections() as $spec ) {
			if ( ! ( $spec['native'] ?? false ) ) {
				continue;
			}
			$post_type = (string) ( $spec['wp']['postType'] ?? '' );
			if ( '' === $post_type ) {
				continue;
			}
			$template_args = Plugin::template_args( $spec );
			if ( array() !== $template_args ) {
				$native_templates[ $post_type ] = $template_args;
			}
		}
		if ( array() !== $native_templates ) {
			add_filter(
				'register_post_type_args',
				static function ( array $args, string $type ) use ( $native_templates ): array {
					return ( $native_templates[ $type ] ?? array() ) + $args;
				},
				PHP_INT_MAX,
				2
			);
			foreach ( $native_templates as $post_type => $cfg ) {
				$object = get_post_type_object( $post_type );
				if ( $object instanceof \WP_Post_Type ) {
					foreach ( $cfg as $arg => $value ) {
						$object->$arg = $value;
					}
				}
			}
		}
		$types = array_filter( array( self::TYPE, self::PAGE ), static fn ( string $type ): bool => self::answers( $schema, $type ) );
		add_filter(
			'register_post_type_args',
			static function ( array $args, string $type ) use ( $types ): array {
				if ( ! in_array( $type, $types, true ) ) {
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
		// Core registered them before this plugin loaded (create_initial_post_types runs again on init 0,
		// and the filter above applies then): until then, each object already has the right controller.
		foreach ( $types as $type ) {
			$object = get_post_type_object( $type );
			if ( $object instanceof \WP_Post_Type ) {
				$object->rest_controller_class = PostsController::class;
				$object->rest_controller       = null;
				$object->show_in_abilities     = false;
			}
		}
		$native = array();
		foreach ( $schema->collections() as $name => $spec ) {
			if ( ( $spec['native'] ?? false ) && is_string( $spec['wp']['postType'] ?? null ) ) {
				$native[ (string) $name ] = $spec['wp']['postType'];
			}
		}
		if ( array() === $native ) {
			return;
		}
		// A write through SpacePress's pipeline (its API, an action's `posts.update`) needs what core's
		// own screens need for that post type: the app's rule runs after this and can only narrow it.
		\SpacePress\Extensions::onWrite(
			static function ( string $op, string $collection, array &$data, ?array $existing, ?\SpacePress\Viewer $viewer ) use ( $native ): void {
				if ( ! isset( $native[ $collection ] ) || null === $viewer ) {
					return;
				}
				$can        = get_post_type_object( $native[ $collection ] )->cap;
				$user       = (int) ( $viewer->user['id'] ?? 0 );
				$id         = (int) ( $existing['id'] ?? 0 );
				$publishing = ( $data['status'] ?? null ) === 'published' || ( $data['status'] ?? null ) === 'scheduled'
				|| ( 'create' === $op && ! array_key_exists( 'status', $data ) );
				$allowed    = match ( $op ) {
					'create' => user_can( $user, $can->edit_posts ) && ( ! $publishing || user_can( $user, $can->publish_posts ) ),
					'update' => user_can( $user, 'edit_post', $id ) && ( ! $publishing || ( $existing['status'] ?? null ) === 'published' || user_can( $user, 'publish_post', $id ) ),
					'delete' => user_can( $user, 'delete_post', $id ),
					default => true,
				};
				if ( ! $allowed ) {
					throw \SpacePress\Access::deny( $viewer->user, "$op $collection rows" );
				}
			}
		);
		if ( null === self::kind( $schema ) ) {
			return;
		}
		add_filter(
			'wp_sitemaps_post_types',
			static function ( array $types ): array {
				unset( $types[ self::TYPE ] );
				return $types;
			}
		);
	}

	/**
	 * The app's first deploy on a site without a post of its own: posts become opt-in, and the installer's
	 * "Hello world!" a draft.
	 */
	public static function start( Plugin $plugin ): void {
		if ( Editing::has_authored_posts() ) {
			return;
		}
		add_option( self::OPT_IN, '1', '', true );
		if ( self::TYPE === get_post_type( 1 ) && 'publish' === get_post_status( 1 ) ) {
			$plugin->connection()->core(
				static fn () => wp_update_post(
					array(
						'ID'          => 1,
						'post_status' => 'draft',
					)
				)
			);
		}
	}

	/** WordPress keeps the type, which plugins expect, without a screen, a REST route or a place in search and sitemaps. */
	private static function hide(): void {
		add_filter(
			'register_post_post_type_args',
			static fn ( array $args ): array => array(
				'public'            => false,
				'show_in_rest'      => false,
				'show_in_abilities' => false,
				'randomable'        => false,
				'capabilities'      => array( 'create_posts' => 'do_not_allow' ),
			) + $args,
			PHP_INT_MAX
		);
		// WordPress still answers a post's address, the posts feed and the blog page of a type that isn't public.
		add_filter(
			'the_posts',
			static fn ( array $posts, \WP_Query $query ): array => $query->is_main_query() && ! is_admin()
				? array_values( wp_list_filter( $posts, array( 'post_type' => self::TYPE ), 'NOT' ) ) : $posts,
			PHP_INT_MAX,
			2
		);
	}

	/**
	 * A deploy that turns the app's `posts` collection into WordPress's own posts: the collection's
	 * items (post type `sp_posts`) become core posts in place. IDs, meta (the fields keep their
	 * `sp_` keys), revisions, comments and uids stay as they were; the excerpt the collection kept as
	 * the field `sp_excerpt` becomes the post's own excerpt, on each revision too, comments open when
	 * the kind has them on, and a slug a core post already has is made unique by WordPress (the old one
	 * kept as `_wp_old_slug`). Nothing is deleted. Runs once per app and site, in one transaction, under
	 * the deploy lock and after migrations. The previous installation of this app on this site
	 * must have declared the source post type.
	 *
	 * @return int how many items moved
	 */
	public static function adopt( Plugin $plugin ): int {
		$kind = self::kind( $plugin->schema );
		if ( null === $kind ) {
			return 0;
		}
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
		// Once per app and site: the option records that this app's `sp_<kind>` items were adopted.
		$done = 'sp_' . $app . '_adopted_posts';
		if ( get_option( $done ) !== false ) {
			return 0;
		}
		$connection = $plugin->connection();
		$wpdb       = $connection->wpdb();
		$shadow     = $plugin->post_meta_shadow();
		$moved      = $connection->transaction(
			static function () use ( $wpdb, $connection, $plugin, $shadow, $kind, $old ): array {
				$ids = array_map( 'intval', array_column( $connection->run( "SELECT ID FROM `{$wpdb->posts}` WHERE post_type = ? ORDER BY ID FOR UPDATE", array( $old ) ), 'ID' ) );
				// A collection without comments stored every item's comments as closed. Posts take comments
				// unless the kind turns them off, so the moved items get them; this can't tell an item an
				// editor closed by hand from one closed by the old default, and opens both.
				$open = ( $plugin->schema->collection( $kind )['comments'] ?? false ) === true;
				foreach ( $ids as $id ) {
					$connection->touchPost( $id );
					$post = get_post( $id );
					// A core post may already have this slug: WordPress makes the moved one unique, as it would
					// on a save. The old slug is kept as `_wp_old_slug`, so its old address still redirects.
					$slug      = wp_unique_post_slug( $post->post_name, $id, $post->post_status, self::TYPE, (int) $post->post_parent );
					$set       = array( 'post_type' => self::TYPE ) + ( $open ? array( 'comment_status' => 'open' ) : array() ) + ( $slug !== $post->post_name ? array( 'post_name' => $slug ) : array() );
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
					clean_post_cache( $id );
					$shadow->sync_post( $kind, $id );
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
			error_log( sprintf( 'SpacePress: %d %s items are now WordPress posts', $moved, $old ) );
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
	 * Which unpublished posts $viewer may read, as core's `read_post` answers it: none for a visitor,
	 * their own for whoever wrote them, whatever else they may do with that type, all for whoever has `read_others_posts`-level rights (`edit_others_posts`
	 * and `read_private_posts`), by the capabilities of $type: a page's are its own. Null when the viewer
	 * reads every post. A SQL predicate on `{a}`.
	 */
	public static function readGuard( string $type, \SpacePress\Viewer $viewer ): ?\SpacePress\SqlPredicate { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$user = (int) ( $viewer->user['id'] ?? 0 );
		$can  = get_post_type_object( $type )->cap;
		if ( $user > 0 && user_can( $user, $can->edit_others_posts ) && user_can( $user, $can->read_private_posts ) ) {
			return null;
		}
		// Published (and scheduled, which core shows to no visitor but whose row the API lists as
		// `scheduled` to its writers only): visible; anything else only to its author.
		if ( $user > 0 && user_can( $user, $can->read ) ) {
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

	/**
	 * Whether $viewer may delete post $id for good or take it out of the trash, as WordPress's trash screen
	 * asks for both: `delete_post`. The pipeline has applied the app's own rule.
	 */
	public static function removable( ?\SpacePress\Viewer $viewer, int $id ): bool {
		return null === $viewer || CoreAccess::role_allows( (int) ( $viewer->user['id'] ?? 0 ), 'delete_post', $id );
	}

	/**
	 * Whether $viewer may restore post $id. WordPress's trash screen brings a post back as a draft. A restore
	 * gives it the status it had, or draft when none is on record, so for any status but an unpublished one,
	 * a plugin's too, it needs what publishing it takes.
	 */
	public static function restorable( ?\SpacePress\Viewer $viewer, int $id ): bool {
		return self::removable( $viewer, $id ) && ( null === $viewer
			|| in_array( get_post_meta( $id, '_wp_trash_meta_status', true ), array( '', 'draft', 'pending', 'auto-draft' ), true )
			|| CoreAccess::role_allows( (int) ( $viewer->user['id'] ?? 0 ), 'publish_post', $id ) );
	}

	/**
	 * Whether SpacePress's controller answers core's REST route of a native type: posts always, pages once
	 * something of theirs has a read rule. It answers as SpacePress reads, so a page with a password is
	 * not found without it; on a site without a rule core's own answers must not change.
	 */
	private static function answers( \SpacePress\Schema $schema, string $type ): bool {
		foreach ( $schema->collections() as $spec ) {
			if ( ( $spec['native'] ?? false ) && $type === ( $spec['wp']['postType'] ?? null ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Two variables.
				return self::TYPE === $type || Listings::ruled( $spec ) || array_any( $spec['columns'], self::masked( ... ) );
			}
		}

		return false;
	}

	/** Whether a field, or a sub-field inside it, has a read rule. */
	private static function masked( array $def ): bool {
		return isset( $def['access']['read'] ) || array_any( array_merge( $def['fields'] ?? array(), ...array_values( $def['layouts'] ?? array() ) ), self::masked( ... ) );
	}

	/** The app's name for WordPress's posts, when it exports them. */
	public static function kind( \SpacePress\Schema $schema ): ?string {
		foreach ( $schema->collections() as $name => $spec ) {
			if ( ( $spec['native'] ?? false ) && self::TYPE === ( $spec['wp']['postType'] ?? null ) ) {
				return (string) $name;
			}
		}
		return null;
	}
}
