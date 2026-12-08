<?php

declare(strict_types=1);

namespace SpacePress;

final class OpenApi {

	public const ROUTE = 'openapi.json';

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
		$document = self::document() ?? throw HttpError::notFound( 'This build has no OpenAPI document; build the app again with this SpacePress version' );
		$body     = (string) json_encode( $document, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR );
		$etag     = \SpacePress\Validator::bytes( $body );
		$headers  = array(
			'Content-Type'  => 'application/json; charset=utf-8',
			'Cache-Control' => 'public, max-age=300',
			'ETag'          => $etag,
		);
		if ( \SpacePress\Validator::matches( $etag ) ) {
			return Response::raw( '', 304, $headers );
		}

		return Response::raw( 'HEAD' === $method ? '' : $body, 200, $headers );
	}

	private static function server(): array {
		return array( Wp\Facade::url(), (string) get_bloginfo( 'name' ) );
	}

	public static function document(): ?\stdClass {
		$plugin = Wp\Plugin::instance();
		$file   = null === $plugin ? null : $plugin->dir . '/sp/app/openapi.json';
		$bytes  = null === $file ? false : @file_get_contents( $file );
		if ( ! is_string( $bytes ) ) {
			return null;
		}
		// Decoded to objects, so an empty schema `{}` stays an object when it is encoded again.
		$document = json_decode( $bytes, false );
		if ( ! $document instanceof \stdClass ) {
			return null;
		}
		[$url, $name]      = self::server();
		$document->servers = array(
			array(
				'url'         => $url,
				'description' => $name,
			),
		);

		return $document;
	}
}
