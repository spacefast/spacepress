<?php

declare(strict_types=1);

namespace SpacePress\Live;

use SpacePress\SecretBox;

/**
 * What a subscriber holds between polls: the counters its last answer was computed at, a hash of
 * that answer and when it was computed, sealed with a key only the site has (secretbox, a fresh
 * nonce each time). A subscriber can't read the counters, and every answer carries a new token
 * whether or not anything changed, so a token says nothing about writes the visitor can't read.
 */
final class Token {

	/** Plaintexts are padded to a multiple of this many bytes. */
	private const PAD = 256;

	/** Longer tokens are not ones this site issued. */
	public const MAX_LENGTH = 2048;

	/** Seals with this label's key ({@see SecretBox}). */
	private const LABEL = 'spacepress-live';

	/** @param array<string, mixed> $claims */
	public static function seal( array $claims ): string {
		// Padded to a multiple of PAD bytes, so a token's length doesn't show how many digits a
		// counter has (it would grow by a character at 10, 100, 1000 writes).
		return SecretBox::seal( self::LABEL, sodium_pad( (string) json_encode( $claims, JSON_UNESCAPED_SLASHES ), self::PAD ) );
	}

	/** The claims of a token this site sealed, or null for anything else. */
	public static function open( mixed $token ): ?array {
		if ( ! is_string( $token ) || '' === $token || strlen( $token ) > self::MAX_LENGTH ) {
			return null;
		}
		$plain = SecretBox::open( self::LABEL, $token );
		try {
			$plain = null === $plain ? null : sodium_unpad( $plain, self::PAD );
		} catch ( \SodiumException ) {
			return null;
		}
		$claims = null === $plain ? null : json_decode( $plain, true );

		return is_array( $claims ) ? $claims : null;
	}
}
