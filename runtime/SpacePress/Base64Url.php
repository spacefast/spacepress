<?php

declare(strict_types=1);

namespace SpacePress;

/** RFC 4648 §5 base64url without padding, the form tokens, cursors and signed grants travel in. */
final class Base64Url {

	public static function encode( string $bytes ): string {
		return rtrim( strtr( base64_encode( $bytes ), '+/', '-_' ), '=' );
	}

	/** The bytes of $text, or false when it holds a character outside either alphabet. */
	public static function decode( string $text ): string|false {
		return base64_decode( strtr( $text, '-_', '+/' ), true );
	}
}
