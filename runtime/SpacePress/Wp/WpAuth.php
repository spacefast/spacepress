<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Auth;
use SpacePress\HttpError;

final class WpAuth implements Auth {

	public function resolve( array $headers ): ?array {
		return self::current();
	}

	public static function current(): ?array {
		$user = wp_get_current_user();
		if ( IdentityBridge::available() ) {
			match ( \SpacePress\Identity\Bearer::failure() ) {
				'storage_unavailable' => throw new HttpError( 503, 'storage_unavailable', 'Identity storage is unavailable. Please retry.' ),
				'suspended' => throw new HttpError( 403, 'suspended', 'This account is suspended' ),
				'invalid_token' => throw new HttpError( 401, 'unauthenticated', 'The access token is invalid, expired or revoked' ),
				default => null,
			};
		}
		if ( IdentityBridge::available() && ( $error = \SpacePress\Identity\Plugin::authenticationError() ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			throw new HttpError( (int) ( $error->get_error_data()['status'] ?? 503 ), $error->get_error_code(), $error->get_error_message() );
		}
		if ( ! $user->exists() ) {
			return null;
		}
		try {
			if ( IdentityBridge::suspended( (int) $user->ID ) ) {
				throw new HttpError( 403, 'suspended', 'This account is suspended' );
			}
		} catch ( \SpacePress\Identity\Failure $e ) {
			throw new HttpError( $e->status, $e->kind, $e->getMessage() );
		}

		return self::map( $user );
	}

	public function user( int $id ): ?array {
		$user = get_userdata( $id );

		return $user instanceof \WP_User ? self::map( $user ) : null;
	}

	public static function map( \WP_User $user ): array {
		$role = match ( true ) {
			$user->has_cap( 'manage_options' ) => 'admin',
			$user->has_cap( 'edit_others_posts' ) => 'editor',
			$user->has_cap( 'publish_posts' ) => 'author',
			in_array( 'sp_guest', (array) $user->roles, true ) => 'guest',
			default => 'subscriber',
		};

		return array(
			'id'   => (int) $user->ID,
			'name' => (string) $user->display_name,
			'role' => $role,
		);
	}
}
