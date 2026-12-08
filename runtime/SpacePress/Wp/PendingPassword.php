<?php

declare(strict_types=1);

namespace SpacePress\Wp;

final class PendingPassword {

	private static array $pending = array();

	public static function put( string $password ): string {
		$marker                   = 'spacepress-pending:' . bin2hex( random_bytes( 16 ) );
		self::$pending[ $marker ] = $password;

		return $marker;
	}

	public static function take( mixed $marker ): ?string {
		if ( ! is_string( $marker ) || ! isset( self::$pending[ $marker ] ) ) {
			return null;
		}
		$password = self::$pending[ $marker ];
		unset( self::$pending[ $marker ] );

		return $password;
	}
}
