<?php

declare(strict_types=1);

namespace SpacePress\Wp;

final class RouteRequest {

	private static bool $application_password = false;

	public static function register(): void {
		add_action(
			'application_password_did_authenticate',
			static function (): void {
				self::$application_password = true;
			}
		);
		add_action(
			'application_password_failed_authentication',
			static function (): void {
				self::$application_password = false;
			}
		);
	}

	public static function caller( string $method, array $headers ): ?array {
		$user = WpAuth::current();
		if ( null === $user ) {
			return null;
		}
		if ( IdentityBridge::available() && \SpacePress\Identity\Bearer::token() !== null ) {
			return $user;
		}
		if ( self::$application_password ) {
			return null;
		}
		if ( ! in_array( $method, array( 'GET', 'HEAD' ), true )
			&& wp_verify_nonce( (string) ( $headers['x-wp-nonce'] ?? '' ), 'wp_rest' ) === false ) {
			return null;
		}

		return $user;
	}

	private const ACCESS_PARAM = '__';

	public static function url( string $host, string $uri ): string {
		$host = trim( $host, " \t\n\f\r" );
		// Only a bracketed IPv6 literal may give up a trailing `:digits`; `::1` has no port.
		if ( preg_match( '/\A(.*):\d+\z/s', $host, $match ) === 1 && ( ! str_contains( $match[1], ':' ) || str_ends_with( $match[1], ']' ) ) ) {
			$host = $match[1];
		}
		$host = strtolower( rtrim( trim( $host, " \t\n\f\r" ), '.' ) );
		$uri  = str_starts_with( $uri, '/' ) ? $uri : '/' . $uri;
		$uri  = (string) preg_replace( '~([?&](?:purchaseToken|token)=)[^&#]*~', '$1[redacted]', $uri );
		$uri  = (string) preg_replace( '~(^|[?&])' . self::ACCESS_PARAM . '=[^&#]*~', '$1' . self::ACCESS_PARAM . '=[redacted]', $uri );
		$uri  = (string) preg_replace( '~^/__/(?!collab([/?#]|$))[^/?#]+~', '/__/[redacted]', $uri );

		return 'https://' . $host . $uri;
	}

	public static function query( string $query ): string {
		if ( '' === $query || ! str_contains( $query, self::ACCESS_PARAM ) ) {
			return $query;
		}
		$kept = array_filter(
			explode( '&', $query ),
			static function ( string $part ): bool {
				$name = explode( '=', $part, 2 )[0];

				return rawurldecode( str_replace( '+', ' ', $name ) ) !== self::ACCESS_PARAM;
			}
		);

		return implode( '&', $kept );
	}
}
