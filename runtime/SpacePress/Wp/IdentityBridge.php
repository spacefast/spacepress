<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Auth\Issuer;
use SpacePress\HttpError;

final class IdentityBridge implements Issuer {

	public const GUEST_CLIENT   = 'app_spacepress_guest';
	private static bool $hooked = false;

	public function __construct( private readonly Connection $db ) {
	}

	public static function available(): bool {
		return Runtime::identity() && did_action( 'sp_runtime_loaded' ) > 0;
	}

	public static function hook( Plugin $plugin ): void {
		if ( self::$hooked ) {
			return;
		}
		self::$hooked = true;
		add_action(
			'sp_identity_touched_user',
			static function ( int $uid ) use ( $plugin ): void {
				$plugin->connection()->onRollback(
					static function () use ( $uid ): void {
						clean_user_cache( $uid );
						wp_cache_delete( $uid, 'user_meta' );
					}
				);
			}
		);
		add_action(
			'sp_identity_touched_option',
			static function ( string $option ) use ( $plugin ): void {
				$plugin->connection()->afterCommit(
					static function () use ( $option ): void {
						wp_cache_delete( $option, 'options' );
						wp_cache_delete( 'notoptions', 'options' );
					}
				);
			}
		);
		add_filter( 'sp_identity_bearer_error', static fn ( $error ) => Facade::path() !== null ? null : $error );
	}

	public static function suspended( int $userId ): bool { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		return self::available() && in_array( \SpacePress\Identity\Plugin::$accounts->status( $userId ), array( 'suspended', 'deletion_requested', 'deleted' ), true ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	public static function provision(): void {
		if ( get_role( 'sp_guest' ) === null ) {
			add_role( 'sp_guest', 'Guest', array( 'read' => true ) );
		}
		if ( ! self::available() ) {
			return;
		}
		$db = \SpacePress\Identity\Plugin::$db;
		if ( ! $db->row( "SELECT id FROM {$db->prefix}applications WHERE id=%s", self::GUEST_CLIENT ) ) {
			$db->insert(
				'applications',
				array(
					'id'        => self::GUEST_CLIENT,
					'name'      => get_bloginfo( 'name' ) ?: 'Guests', // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
					'redirects' => '[]',
					'origins'   => '[]',
				)
			);
		}
	}

	public function config( bool $guests ): array {
		$issuer = class_exists( \SpacePress\Identity\OAuth::class )
			? \SpacePress\Identity\OAuth::issuer()
			: untrailingslashit( home_url( '/identity' ) );

		return array(
			'issuer' => $issuer,
			'guests' => $guests,
		);
	}

	public function guest(): array {
		self::provision();
		$collection = \SpacePress\db()->schema()->auth()['collection'] ?? null;
		if ( null !== $collection ) {
			$values = array(
				'email' => 'guest-' . bin2hex( random_bytes( 8 ) ) . '@guest.invalid',
				'role'  => 'guest',
			);
			if ( isset( \SpacePress\db()->schema()->collection( $collection )['columns']['name'] ) ) {
				$values['name'] = 'Guest ' . substr( bin2hex( random_bytes( 4 ) ), 0, 6 );
			}
			$id = (int) \SpacePress\db()->insert( $collection, $values, true )[0]['id'];
		} else {
			$id = $this->db->core(
				static fn () => wp_insert_user(
					array(
						'user_login'   => 'zg_' . bin2hex( random_bytes( 8 ) ),
						'user_pass'    => wp_generate_password( 32, true, true ),
						'display_name' => 'Guest',
						'role'         => 'sp_guest',
					)
				)
			);
			if ( $id instanceof \WP_Error ) {
				throw new \RuntimeException( 'wp_insert_user failed: ' . $id->get_error_message() );
			}
			$id = (int) $id;
			$this->db->onRollback( static fn () => clean_user_cache( $id ) );
		}
		$tokens = \SpacePress\Identity\Plugin::$accounts->issueForUser( $id, self::GUEST_CLIENT );

		return array(
			'accessToken'  => $tokens['access_token'],
			'refreshToken' => $tokens['refresh_token'],
			'expiresIn'    => $tokens['expires_in'],
			'clientId'     => self::GUEST_CLIENT,
			'user'         => WpAuth::map( new \WP_User( $id ) ),
		);
	}

	public function signOut( array $user ): void {
		$token = \SpacePress\Identity\Bearer::token() ?? throw new HttpError( 401, 'unauthenticated', 'Sign out applies to Bearer sessions; WordPress cookies sign out through wp-login' );
		( new \SpacePress\Identity\OAuth( \SpacePress\Identity\Plugin::$db, \SpacePress\Identity\Plugin::$accounts ) )->endFamily( $token['family'] );
	}

	public function verifiesEmail(): bool {
		return true;
	}
}
