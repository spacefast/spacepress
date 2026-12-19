<?php

declare(strict_types=1);

namespace SpacePress;

/**
 * Values sealed with a key only the site has: secretbox under a key derived from the auth salt and
 * a per-use label, a fresh nonce each time, `nonce || box` in base64url. A salt change makes every
 * sealed value unreadable.
 */
final class SecretBox {

	/** @var array<string, string> label => key */
	private static array $keys = array();

	public static function seal( string $label, string $plain ): string {
		$nonce = random_bytes( SODIUM_CRYPTO_SECRETBOX_NONCEBYTES );

		return Base64Url::encode( $nonce . sodium_crypto_secretbox( $plain, $nonce, self::key( $label ) ) );
	}

	/** The plaintext of a value sealed under $label, or null for anything else. */
	public static function open( string $label, string $sealed ): ?string {
		$raw = Base64Url::decode( $sealed );
		if ( false === $raw || strlen( $raw ) <= SODIUM_CRYPTO_SECRETBOX_NONCEBYTES + SODIUM_CRYPTO_SECRETBOX_MACBYTES ) {
			return null;
		}
		$plain = sodium_crypto_secretbox_open( substr( $raw, SODIUM_CRYPTO_SECRETBOX_NONCEBYTES ), substr( $raw, 0, SODIUM_CRYPTO_SECRETBOX_NONCEBYTES ), self::key( $label ) );

		return false === $plain ? null : $plain;
	}

	private static function key( string $label ): string {
		return self::$keys[ $label ] ??= hash( 'sha256', "$label\0" . wp_salt( 'auth' ), true );
	}
}
