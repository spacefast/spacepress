<?php

declare(strict_types=1);

namespace SpacePress\Identity;

final class Users {

	public const MEMBER_META = '_spacefast_principal_kind';

	public static function status( int $uid ): string {
		return Plugin::$accounts->status( $uid );
	}

	public static function suspend( int $uid, bool $suspended ): string {
		if ( ! get_userdata( $uid ) ) {
			throw new Failure( 'account_unavailable', 'Account unavailable.', 404 );
		}
		if ( ! $suspended && in_array( self::status( $uid ), array( 'deletion_requested', 'deleted' ), true ) ) {
			throw new Failure( 'deletion_pending', 'An account awaiting or completing deletion cannot be restored.', 409 );
		}
		Plugin::$accounts->suspend( $uid, $suspended );
		return self::status( $uid );
	}

	public static function revoke( int $uid, ?string $session = null ): void {
		if ( ! get_userdata( $uid ) ) {
			throw new Failure( 'account_unavailable', 'Account unavailable.', 404 );
		}
		Plugin::$accounts->ensure( $uid );
		Plugin::$sessions->revoke( $uid, $session );
	}

	public static function sessions( int $uid ): array {
		return array_map(
			static fn ( array $row ): array => array(
				'id'         => (string) $row['id'],
				'label'      => (string) $row['label'],
				'created_at' => (int) $row['created_at'],
				'expires_at' => (int) $row['expires_at'],
				'revoked_at' => null === $row['revoked_at'] ? null : (int) $row['revoked_at'],
			),
			Plugin::$db->rows(
				'SELECT id,label,created_at,expires_at,revoked_at FROM ' . Plugin::$db->prefix . 'sessions WHERE wp_user_id=%d ORDER BY created_at DESC, id DESC LIMIT 100',
				$uid,
			)
		);
	}

	public static function member( int $uid ): bool {
		return $uid > 0 && '' !== (string) get_user_meta( $uid, self::MEMBER_META, true );
	}
}
