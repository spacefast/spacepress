<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\Access;
use SpacePress\App;
use SpacePress\Extensions;
use SpacePress\HttpError;
use SpacePress\Viewer;

use function SpacePress\db;

/** The media routes (phase-1 §4.6 + phase-2 §7.2 `PATCH /media/{id}`). */
final class Module {

	public static function register(): void {
		Extensions::route( 'media', self::dispatch( ... ) );
		Files::register();
		ResumableUpload::register();
		if ( defined( 'ABSPATH' ) && function_exists( 'add_action' ) ) {
			\SpacePress\Wp\Uploads::boot();
			\SpacePress\Wp\WpMedia::boot();
			\SpacePress\Wp\WpFiles::boot();
		}
	}

	/** @return array{int, mixed}|\SpacePress\Response */
	public static function dispatch( string $method, array $segments, array $query, string $body, Viewer $viewer, array $files, array $form, array $headers = array() ): array|\SpacePress\Response {
		$n = count( $segments );
		if ( 'tus' === ( $segments[1] ?? null ) ) {
			return ResumableUpload::dispatch( new \SpacePress\Wp\Media\LibraryTarget(), $method, array_slice( $segments, 2 ), $body, $viewer, $headers );
		}
		if ( $n >= 5 && 'file' === $segments[2] ) {
			return \SpacePress\Wp\Uploads::dispatch( $method, $segments );
		}
		if ( 1 === $n ) {
			App::allow( $method, array( 'GET', 'POST' ) );
			if ( 'GET' === $method ) {
				$opts = \SpacePress\Seam::toPhp( App::listOptions( $query ) ); // media has no json() columns
				if ( isset( $opts['with'] ) ) {
					throw HttpError::invalidQuery( 'media has no relations', '/with' );
				}

				return array( 200, db()->mediaList( $opts ) );
			}
			[$tmp, $filename] = Files::uploaded( $files );
			foreach ( array( 'alt', 'title' ) as $name ) {
				if ( isset( $form[ $name ] ) && ! is_string( $form[ $name ] ) ) {
					throw HttpError::invalidInput( "$name must be a string", "/$name" );
				}
			}

			return array( 201, db()->mediaUpload( $tmp, $filename, $form['alt'] ?? null, $viewer, $form['title'] ?? null ) );
		}
		if ( 2 !== $n ) {
			throw HttpError::notFound( 'No such media route' );
		}
		App::allow( $method, array( 'GET', 'PATCH', 'DELETE' ) );
		$id      = preg_match( '/^\d{1,18}$/D', $segments[1] ) ? (int) $segments[1] : -1;
		$missing = static fn () => HttpError::notFound( "No media with id {$segments[1]}" );

		return match ( $method ) {
			'GET' => array( 200, db()->mediaGet( $id ) ?? throw $missing() ),
			'PATCH' => array( 200, self::update( $id, $body, $viewer ) ?? throw $missing() ),
			'DELETE' => array( 200, db()->mediaDelete( $id, $viewer ) ?? throw $missing() ),
		};
	}

	/** `PATCH /media/{id}` `{ alt?, focal? }`. */
	private static function update( int $id, string $body, Viewer $viewer ): ?array {
		Access::require( Access::MEDIA['update'], $viewer, 'update', null, 'update media' );
		try {
			$in = trim( $body ) === '' ? array() : json_decode( $body, true, 512, JSON_THROW_ON_ERROR );
		} catch ( \JsonException $e ) {
			throw new HttpError( 400, 'invalid_json', 'Request body is not valid JSON: ' . $e->getMessage() );
		}
		if ( ! is_array( $in ) || ( array() !== $in && array_is_list( $in ) ) ) {
			throw HttpError::invalidInput( 'Body must be a JSON object', '' );
		}
		$patch = array();
		foreach ( $in as $key => $value ) {
			$patch[ $key ] = match ( $key ) {
				'alt' => null === $value || is_string( $value ) ? ( '' === $value ? null : $value ) : throw HttpError::invalidInput( 'alt must be a string or null', '/alt' ),
				'focal' => Images::focal( $value ),
				default => throw HttpError::invalidInput( "Unknown field '$key'", HttpError::seg( (string) $key ) ),
			};
		}

		return db()->media()->update( $id, $patch );
	}
}
