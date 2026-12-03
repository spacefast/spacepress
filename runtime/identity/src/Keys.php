<?php

declare(strict_types=1);

namespace SpacePress\Identity;

use SpacePress\Identity\Vendor\Firebase\JWT\ExpiredException;
use SpacePress\Identity\Vendor\Firebase\JWT\JWT;
use SpacePress\Identity\Vendor\Firebase\JWT\Key;

/** RS256 signing keys: sealed private keys in an option, ten-minute overlap after rotation. */
final class Keys {

	private const OPTION = 'sp_identity_signing_keys';

	public static function rotate(): void {
		$resource = openssl_pkey_new(
			array(
				'private_key_bits' => 2048,
				'private_key_type' => OPENSSL_KEYTYPE_RSA,
			)
		);
		if ( false === $resource || ! openssl_pkey_export( $resource, $private ) ) {
			throw new Failure(
				'key_generation_failed',
				'Signing key generation failed.',
				500,
			);
		}
		$details = openssl_pkey_get_details( $resource );
		$keys    = get_option( self::OPTION, array() );
		foreach ( $keys as &$key ) {
			if ( ! isset( $key['retire_at'] ) ) {
				$key['retire_at'] = time() + 600;
			}
		}
		unset( $key );
		$keys = array_filter(
			$keys,
			fn( $k ) => ( $k['retire_at'] ?? PHP_INT_MAX ) > time(),
		);
		array_unshift(
			$keys,
			array(
				'kid'     => bin2hex( random_bytes( 12 ) ),
				'private' => Security::seal( $private ),
				'public'  => $details['key'],
				'n'       => JWT::urlsafeB64Encode( $details['rsa']['n'] ),
				'e'       => JWT::urlsafeB64Encode( $details['rsa']['e'] ),
			)
		);
		update_option( self::OPTION, array_values( $keys ), false );
	}

	public static function current(): array {
		$keys = get_option( self::OPTION, array() );
		if ( ! $keys ) {
			self::rotate();
			$keys = get_option( self::OPTION );
		}
		return $keys[0];
	}

	/** Sign claims with the current key; the header carries its kid. Lazily re-seals legacy/rotated keys. */
	public static function sign( array $claims ): string {
		$key     = self::current();
		$reseal  = false;
		$private = Security::open( $key['private'], $reseal );
		if ( $reseal ) {
			self::reseal( (string) $key['kid'], $private );
		}
		return JWT::encode(
			$claims,
			$private,
			'RS256',
			$key['kid'],
		);
	}

	/**
	 * Re-seal any stored signing keys still wrapped with a legacy salt or retired master key under
	 * the current active master key. Returns the number of keys re-sealed.
	 */
	public static function resealAll(): int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP naming conventions.
		$keys    = get_option( self::OPTION, array() );
		$changed = 0;
		if ( ! is_array( $keys ) || array() === $keys ) {
			return 0;
		}
		foreach ( $keys as &$entry ) {
			if ( ! is_array( $entry ) || ! is_string( $entry['private'] ?? null ) ) {
				continue;
			}
			$needs = false;
			$plain = Security::open( $entry['private'], $needs );
			if ( $needs ) {
				$entry['private'] = Security::seal( $plain );
				++$changed;
			}
		}
		unset( $entry );
		if ( $changed > 0 ) {
			update_option( self::OPTION, array_values( $keys ), false );
		}
		return $changed;
	}

	private static function reseal( string $kid, string $private_key ): void {
		$keys = get_option( self::OPTION, array() );
		if ( ! is_array( $keys ) || array() === $keys ) {
			return;
		}
		$changed = false;
		foreach ( $keys as &$entry ) {
			if ( ! is_array( $entry ) || ! is_string( $entry['private'] ?? null ) ) {
				continue;
			}
			if ( ( $entry['kid'] ?? null ) === $kid ) {
				$entry['private'] = Security::seal( $private_key );
				$changed          = true;
			} else {
				try {
					$needs = false;
					$plain = Security::open( $entry['private'], $needs );
					if ( $needs ) {
						$entry['private'] = Security::seal( $plain );
						$changed          = true;
					}
				} catch ( Failure ) {
					// Keep other entries untouched if they can't be opened.
				}
			}
		}
		unset( $entry );
		if ( $changed ) {
			update_option( self::OPTION, array_values( $keys ), false );
		}
	}

	/**
	 * Verify an RS256 JWT issued here: a live key by kid, signature, exp/nbf/iat, and `iss`.
	 * Returns the claims, or null for anything else. `$expired` accepts an expired but otherwise
	 * valid token (RP-initiated logout's id_token_hint); the signature is checked before expiry.
	 */
	public static function verify( string $jwt, bool $expired = false ): ?array {
		$keys = array();
		foreach ( self::live() as $k ) {
			$keys[ $k['kid'] ] = new Key( $k['public'], 'RS256' );
		}
		try {
			$claims = (array) JWT::decode( $jwt, $keys );
		} catch ( ExpiredException $e ) {
			if ( ! $expired ) {
				return null;
			}
			$claims = (array) $e->getPayload();
		} catch ( \Throwable ) {
			return null;
		}
		return ( $claims['iss'] ?? null ) === OAuth::issuer() ? $claims : null;
	}

	public static function jwks(): array {
		self::current();
		return array(
			'keys' => array_map(
				fn( $k ) => array(
					'kty' => 'RSA',
					'use' => 'sig',
					'alg' => 'RS256',
					'kid' => $k['kid'],
					'n'   => $k['n'],
					'e'   => $k['e'],
				),
				self::live(),
			),
		);
	}

	/** @return list<array> */
	private static function live(): array {
		return array_values(
			array_filter(
				get_option( self::OPTION, array() ),
				fn( $k ) => ( $k['retire_at'] ?? PHP_INT_MAX ) > time(),
			),
		);
	}
}
