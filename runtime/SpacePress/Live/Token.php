<?php

declare(strict_types=1);

namespace SpacePress\Live;

final class Token {

	private const PAD = 256;

	public const MAX_LENGTH = 2048;

	public static function seal( array $claims ): string {
		$nonce = random_bytes( SODIUM_CRYPTO_SECRETBOX_NONCEBYTES );
		$plain = sodium_pad( (string) json_encode( $claims, JSON_UNESCAPED_SLASHES ), self::PAD );
		$box   = sodium_crypto_secretbox( $plain, $nonce, self::key() );

		return rtrim( strtr( base64_encode( $nonce . $box ), '+/', '-_' ), '=' );
	}

	public static function open( mixed $token ): ?array {
		if ( ! is_string( $token ) || '' === $token || strlen( $token ) > self::MAX_LENGTH ) {
			return null;
		}
		$raw = base64_decode( strtr( $token, '-_', '+/' ), true );
		if ( false === $raw || strlen( $raw ) <= SODIUM_CRYPTO_SECRETBOX_NONCEBYTES + SODIUM_CRYPTO_SECRETBOX_MACBYTES ) {
			return null;
		}
		$plain = sodium_crypto_secretbox_open( substr( $raw, SODIUM_CRYPTO_SECRETBOX_NONCEBYTES ), substr( $raw, 0, SODIUM_CRYPTO_SECRETBOX_NONCEBYTES ), self::key() );
		try {
			$plain = false === $plain ? false : sodium_unpad( $plain, self::PAD );
		} catch ( \SodiumException ) {
			return null;
		}
		$claims = false === $plain ? null : json_decode( $plain, true );

		return is_array( $claims ) ? $claims : null;
	}

	private static function key(): string {
		static $key = null;

		return $key ??= hash( 'sha256', "spacepress-live\0" . wp_salt( 'auth' ), true );
	}
}
