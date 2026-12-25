<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/**
 * The request a `sp/app/` HTTP handler receives (`route.ts`, or a page's own POST/PUT/…): who
 * calls, its URL and its query, as WordPress REST decides them (suspension refused like every
 * other channel):
 * - a spacepress-identity Bearer token authenticates every method;
 * - a cookie session authenticates GET and HEAD, and an unsafe method only with the REST nonce in
 *   `X-WP-Nonce`, so a cross-site form cannot act as a signed-in visitor;
 * - an application password is never a route credential, on any method.
 * Anything else runs anonymously. A `signature` handler ignores the session entirely.
 */
final class RouteRequest {

	/** Whether core accepted an application password on this request (`application_password_did_authenticate`). */
	private static bool $application_password = false;

	/** Core's own application-password actions, registered as the runtime loads (before any user is resolved). */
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

	/**
	 * The route caller per the class comment. WpAuth::current() still runs first, so a failed
	 * Bearer or a suspended account answers its problem rather than running anonymously.
	 *
	 * @param array<string, string> $headers
	 */
	public static function caller( string $method, array $headers ): ?array {
		$user = WpAuth::current();
		if ( null === $user ) {
			return null;
		}
		if ( IdentityBridge::bearer() ) {
			return $user;
		}
		// An application password core accepted is never a route credential.
		if ( self::$application_password ) {
			return null;
		}
		// The remaining channel is the cookie: unsafe methods need the REST nonce.
		if ( ! in_array( $method, array( 'GET', 'HEAD' ), true )
			&& wp_verify_nonce( (string) ( $headers['x-wp-nonce'] ?? '' ), 'wp_rest' ) === false ) {
			return null;
		}

		return $user;
	}

	/** The query parameter that carries a Spacefast share-link secret. */
	private const ACCESS_PARAM = '__';

	/**
	 * `req.url` uses `https://` and the hostname from `Host` (port and
	 * trailing dots dropped, lowercase), then the request URI with share-link secrets redacted, so a
	 * handler that echoes its own URL never echoes a share token: the `token=`, `purchaseToken=` and
	 * `__=` query values and the `/__/<token>` path segment (the `/__/collab` shell is not a secret).
	 */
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

	/** @return array<string, string> core's request headers by lower-cased, dash-separated name, multiple values joined */
	public static function headers( \WP_REST_Request $request ): array {
		$out = array();
		foreach ( $request->get_headers() as $name => $values ) {
			$out[ str_replace( '_', '-', strtolower( (string) $name ) ) ] = implode( ', ', (array) $values );
		}

		return $out;
	}

	/** `req.query` without the share-link secret, so it is not a second way to read the token. */
	public static function query( string $query ): string {
		return self::parts( $query, false );
	}

	/** The share-link secret in a query, as it was sent: the host reads it, and the app's code never does. */
	public static function share( string $query ): string {
		return self::parts( $query, true );
	}

	private static function parts( string $query, bool $secret ): string {
		if ( '' === $query || ( ! str_contains( $query, '_' ) && ! str_contains( $query, '%5' ) ) ) {
			return $secret ? '' : $query;
		}
		$kept = array_filter(
			explode( '&', $query ),
			static fn ( string $part ): bool => $secret === ( rawurldecode( str_replace( '+', ' ', explode( '=', $part, 2 )[0] ) ) === self::ACCESS_PARAM )
		);
		return implode( '&', $kept );
	}
}
