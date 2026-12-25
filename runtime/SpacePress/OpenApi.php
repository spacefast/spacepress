<?php

declare(strict_types=1);

namespace SpacePress;

/**
 * `GET /wp-json/spacepress/v1/openapi.json`: the app's API as an OpenAPI 3.1 document. `spacepress build` writes
 * the document from the app's schema (the same data as schema.php and the typed client) into the
 * app plugin; this serves that file, with the site's own address as its server. Like
 * `GET /wp-json/spacepress/v1` it describes the app's kinds, fields, globals and actions (signed webhook
 * actions left out, as there), never rows, so it is public and the same for everyone.
 */
final class OpenApi {

	/** The document's path segment below the API prefix. */
	public const ROUTE = 'openapi.json';

	/** The `servers` member as the build writes it (src/openapi.rs), which route() replaces in the text. */
	public const SERVERS = '"servers":[{"url":"/wp-json/spacepress/v1","description":"The app\'s WordPress site."}]';

	public static function register(): void {
		if ( Extensions::routeHandler( self::ROUTE ) === null ) {
			Extensions::route( self::ROUTE, self::route( ... ) );
		}
	}

	public static function route( string $method, array $segments ): Response {
		if ( count( $segments ) !== 1 ) {
			throw HttpError::notFound( 'No such route' );
		}
		App::allow( $method, array( 'GET', 'HEAD' ) );
		// The representation is built once, from one read of the built file and one server: the ETag is
		// that string's digest and the body is that string.
		$body    = self::json() ?? throw HttpError::notFound( 'This build has no OpenAPI document; build the app again with this SpacePress version' );
		$etag    = \SpacePress\Validator::bytes( $body );
		$headers = array(
			'Content-Type'  => 'application/json; charset=utf-8',
			'Cache-Control' => 'public, max-age=300',
			'ETag'          => $etag,
		);
		if ( \SpacePress\Validator::matches( $etag ) ) {
			return Response::raw( '', 304, $headers );
		}

		return Response::raw( 'HEAD' === $method ? '' : $body, 200, $headers );
	}

	/** @return list<array{url: string, description: string}> the API's address on this site, and the site's name */
	private static function servers(): array {
		return array(
			array(
				'url'         => Wp\Facade::url(),
				'description' => (string) get_bloginfo( 'name' ),
			),
		);
	}

	/** The built file's text, or null when the build carries none. */
	private static function built(): ?string {
		$plugin = Wp\Plugin::instance();
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A missing or unreadable file is a build without a document.
		$bytes = null === $plugin ? false : @file_get_contents( $plugin->dir . '/sp/app/openapi.json' );

		return is_string( $bytes ) ? $bytes : null;
	}

	/** The built document as JSON with this site as its server, or null when the build carries none. */
	private static function json(): ?string {
		$bytes = self::built();
		if ( null === $bytes ) {
			return null;
		}
		$flags = JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR;
		// Only `openapi` and `info` stand before it, and a quote in their text is escaped, so the first
		// match is the document's own member.
		$at = strpos( $bytes, self::SERVERS );
		if ( false !== $at && json_validate( $bytes ) ) {
			return substr_replace( $bytes, '"servers":' . json_encode( self::servers(), $flags ), $at, strlen( self::SERVERS ) );
		}
		// Older builds indent the file, and a file cut short, however little is missing, has no document.
		$document = self::decode( $bytes );

		return null === $document ? null : (string) json_encode( $document, $flags );
	}

	/** The built document with this site as its server, or null when the build carries none. */
	public static function document(): ?\stdClass {
		$bytes = self::built();

		return null === $bytes ? null : self::decode( $bytes );
	}

	private static function decode( string $bytes ): ?\stdClass {
		// Decoded to objects, so an empty schema `{}` stays an object when it is encoded again.
		$document = json_decode( $bytes, false );
		if ( ! $document instanceof \stdClass ) {
			return null;
		}
		$document->servers = self::servers();

		return $document;
	}
}
