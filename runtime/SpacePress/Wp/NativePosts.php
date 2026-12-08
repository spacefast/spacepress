<?php

declare(strict_types=1);

namespace SpacePress\Wp;

final class NativePosts {

	public const TYPE = 'post';

	public static function register( \SpacePress\Schema $schema ): void {
		if ( self::kind( $schema ) === null ) {
			return;
		}
		add_filter(
			'register_post_type_args',
			static function ( array $args, string $type ): array {
				if ( self::TYPE !== $type ) {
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
		// Core registered `post` before this plugin loaded (create_initial_post_types runs again on init 0,
		// and the filter above applies then): until then, its object already has the right controller.
		$object = get_post_type_object( self::TYPE );
		if ( $object instanceof \WP_Post_Type ) {
			$object->rest_controller_class = PostsController::class;
			$object->rest_controller       = null;
			$object->show_in_abilities     = false;
		}
		$kind = self::kind( $schema );
		\SpacePress\Extensions::onWrite(
			static function ( string $op, string $collection, array &$data, ?array $existing, ?\SpacePress\Viewer $viewer ) use ( $kind ): void {
				if ( $collection !== $kind || null === $viewer ) {
					return;
				}
				$user       = (int) ( $viewer->user['id'] ?? 0 );
				$id         = (int) ( $existing['id'] ?? 0 );
				$publishing = ( $data['status'] ?? null ) === 'published' || ( $data['status'] ?? null ) === 'scheduled'
				|| ( 'create' === $op && ! array_key_exists( 'status', $data ) );
				$allowed    = match ( $op ) {
					'create' => user_can( $user, 'edit_posts' ) && ( ! $publishing || user_can( $user, 'publish_posts' ) ),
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
			static function ( array $types ): array {
				unset( $types[ self::TYPE ] );
				return $types;
			}
		);
	}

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
				return 0;
			}
		}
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
						$excerpt = get_metadata( 'post', $row, 'sp_excerpt', true );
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

	public static function readGuard( Connection $db, \SpacePress\Viewer $viewer ): ?\SpacePress\SqlPredicate { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$user = (int) ( $viewer->user['id'] ?? 0 );
		if ( $user > 0 && user_can( $user, 'edit_others_posts' ) && user_can( $user, 'read_private_posts' ) ) {
			return null;
		}
		if ( $user > 0 && user_can( $user, 'edit_posts' ) ) {
			return new \SpacePress\SqlPredicate( "({a}.post_status = 'publish' OR {a}.post_author = ?)", array( $user ) );
		}

		return new \SpacePress\SqlPredicate( "{a}.post_status = 'publish'" );
	}

	public static function allows( ?\SpacePress\Viewer $viewer, string $op, int $id ): bool {
		if ( null === $viewer ) {
			return true;
		}
		$user = (int) ( $viewer->user['id'] ?? 0 );

		return $user > 0 && user_can( $user, 'delete' === $op ? 'delete_post' : 'edit_post', $id );
	}

	public static function kind( \SpacePress\Schema $schema ): ?string {
		foreach ( $schema->collections() as $name => $spec ) {
			if ( $spec['native'] ?? false ) {
				return (string) $name;
			}
		}
		return null;
	}
}
