<?php

declare(strict_types=1);

namespace SpacePress\Sync;

use SpacePress\Extensions;
use SpacePress\HttpError;
use SpacePress\Viewer;
use SpacePress\Wp\Plugin;

use function SpacePress\db;

final class Module {

	private const SITE_OPTION = 'sp_runtime_site_id';

	public static function register(): void {
		Extensions::onWrite( self::onWrite( ... ) );
		Extensions::onWritten( self::onWritten( ... ) );
		Extensions::schemaDescribe( self::describe( ... ) );
		Extensions::route( 'sync', static fn ( mixed ...$args ) => GitDispatch::quietly( static fn () => Routes::dispatch( ...$args ) ) );
		Extensions::onWritten( GitDispatch::written( ... ) );
		Extensions::cli( 'git-dispatch', GitDispatch::cli( ... ) );
		if ( function_exists( 'add_action' ) ) {
			add_action( 'wp_after_insert_post', self::editorUid( ... ), 15, 2 );
		}
	}

	public static function editorUid( int $postId, \WP_Post $post ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$plugin = Plugin::instance();
		if ( null === $plugin || $plugin->connection()->busy() || in_array( $post->post_status, array( 'auto-draft', 'trash', 'inherit' ), true ) ) {
			return;
		}
		foreach ( $plugin->schema->collections() as $name => $spec ) {
			if ( ( $spec['uid'] ?? false ) && ( $spec['wp']['postType'] ?? null ) === $post->post_type && ( $spec['editor'] ?? true ) ) {
				if ( get_post_meta( $postId, \SpacePress\Wp\WpPostStore::UID_META, true ) === '' ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					$plugin->app()->db->transaction(
						static fn () => self::ensureUids(
							(string) $name,
							array(
								array(
									$spec['primaryKey'] => $postId, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
									'uid'               => null,
								),
							)
						)
					);
				}

				return;
			}
		}
	}

	public static function onWrite( string $op, string $collection, array &$data, ?array $existing, ?Viewer $viewer, array $provided ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! ( db()->schema()->collection( $collection )['uid'] ?? false ) ) {
			return;
		}
		if ( 'create' === $op ) {
			$data['uid'] ??= Uid::mint();
		} elseif ( 'update' === $op && array_key_exists( 'uid', $data ) && ( $existing['uid'] ?? null ) !== null && $data['uid'] !== $existing['uid'] ) {
			throw HttpError::invalidInput( 'uid is immutable', '/uid' );
		}
	}

	public static function onWritten( string $op, string $collection, array $row, ?array $previous ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( 'delete' === $op || ! ( db()->schema()->collection( $collection )['uid'] ?? false ) ) {
			return;
		}
		if ( ( $previous['uid'] ?? null ) !== null && ( $row['uid'] ?? null ) !== $previous['uid'] ) {
			throw HttpError::invalidInput( 'uid is immutable', '/uid' );
		}
		if ( ( $row['uid'] ?? null ) === null ) {
			self::ensureUids( $collection, array( $row ) );
		}
	}

	public static function ensureUids( string $collection, array $rows ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$pk = db()->schema()->collection( $collection )['primaryKey'];
		foreach ( $rows as &$row ) {
			if ( ( $row['uid'] ?? null ) !== null ) {
				continue;
			}
			$row['uid'] = Lock::uid( $collection, $row[ $pk ] );
			if ( null === $row['uid'] ) {
				$row['uid'] = Uid::mint();
				db()->store()->update( $collection, $row[ $pk ], array( 'uid' => $row['uid'] ) );
			}
		}
		unset( $row );

		return $rows;
	}

	public static function find( string $collection, array $opts, ?Viewer $viewer = null ): array {
		if ( db()->schema()->collection( $collection )['localized'] ?? false ) {
			$opts['locale'] = '*';
		}

		return db()->findMany( $collection, $opts, $viewer );
	}

	public static function siteId(): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		// add_option() overwrites on a concurrent first boot; the first id written must win.
		$connection = Plugin::instance()->connection();
		$options    = $connection->wpdb()->options;
		$connection->run( "INSERT IGNORE INTO `$options` (option_name, option_value, autoload) VALUES (?, ?, 'off')", array( self::SITE_OPTION, wp_generate_uuid4() ) );
		$connection->touchOption( self::SITE_OPTION );

		return (string) $connection->run( "SELECT option_value FROM `$options` WHERE option_name = ?", array( self::SITE_OPTION ) )[0]['option_value'];
	}

	public static function describe( array $describe ): array {
		try {
			db();
		} catch ( \LogicException ) {
			return $describe;
		}
		$describe['site'] = array( 'id' => self::siteId() );

		return $describe;
	}
}
