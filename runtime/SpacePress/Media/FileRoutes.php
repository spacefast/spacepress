<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\App;
use SpacePress\HttpError;
use SpacePress\Response;
use SpacePress\Viewer;

/**
 * `/files/{bucket}` (phase 2 §7.2):
 *   POST   /files/{bucket}                 multipart `file` → 201 row with a signed url
 *   POST   /files/{bucket}/upload          authenticated upload specification → signed PUT URL
 *   PUT    /files/{bucket}/upload?grant=&sig=   exact raw bytes → idempotent file receipt
 *   GET    /files/{bucket}/{id}            → row with a fresh signed url (bucket read rule)
 *   DELETE /files/{bucket}/{id}            → row (bucket delete rule); file columns holding it are nulled
 *   GET/HEAD /files/{bucket}/{id}/download?exp=&sig=   streams the bytes; the signature is the only grant
 */
final class FileRoutes {

	/** @return array{int, mixed}|Response */
	public static function dispatch( string $method, array $segments, array $query, string $body, Viewer $viewer, array $files, array $form ): array|Response {
		$n      = count( $segments );
		$bucket = $segments[1] ?? '';
		if ( $n < 2 || $n > 4 || ! isset( Files::buckets()[ $bucket ] ) ) {
			throw HttpError::notFound( $n < 2 ? 'No such files route' : "Unknown file bucket '$bucket'" );
		}
		if ( 2 === $n ) {
			App::allow( $method, array( 'POST' ) );
			[$tmp, $filename] = Files::uploaded( $files );
			$key              = is_string( $form['key'] ?? null ) && '' !== $form['key'] ? $form['key'] : null;

			return array( 201, Files::upload( $bucket, $tmp, $filename, $viewer, key: $key ) );
		}
		if ( 3 === $n && 'upload' === $segments[2] ) {
			App::allow( $method, array( 'POST', 'PUT' ) );

			return 'POST' === $method ? SignedUpload::issue( $bucket, $body, $viewer ) : SignedUpload::put( $bucket, $query, $body, $viewer );
		}
		if ( ! preg_match( '/^\d{1,18}$/D', $segments[2] ) ) {
			throw HttpError::notFound( "No file {$segments[2]} in $bucket" );
		}
		$id = (int) $segments[2];
		if ( 4 === $n ) {
			if ( 'download' !== $segments[3] ) {
				throw HttpError::notFound( 'No such files route' );
			}
			App::allow( $method, array( 'GET', 'HEAD' ) );

			return Files::download( $bucket, $id, $query, 'HEAD' === $method );
		}
		App::allow( $method, array( 'GET', 'DELETE' ) );

		return array( 200, 'GET' === $method ? Files::get( $bucket, $id, $viewer ) : Files::delete( $bucket, $id, $viewer ) );
	}
}
