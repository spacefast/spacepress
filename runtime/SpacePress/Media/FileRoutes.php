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
 *   POST   /files/{bucket}/attachment      a file for an action input, with its own /tus routes
 *   POST   /files/{bucket}/upload          authenticated upload specification → signed PUT URL
 *   PUT    /files/{bucket}/upload?grant=&sig=   exact raw bytes → idempotent file receipt
 *   *      /files/{bucket}/tus[/{uploadId}] an upload in parts that continues after a drop ({@see ResumableUpload})
 *   GET    /files/{bucket}/{id}            → row with a fresh signed url (bucket read rule)
 *   DELETE /files/{bucket}/{id}            → row (bucket delete rule); file columns holding it are nulled
 *   GET/HEAD /files/{bucket}/{id}/download?exp=&sig=   streams the bytes; the signature is the only grant
 */
final class FileRoutes {

	/** @return array{int, mixed}|Response */
	public static function dispatch( string $method, array $segments, array $query, string $body, Viewer $viewer, array $files, array $form, array $headers = array() ): array|Response {
		// Workers that predate action inputs must refuse the whole transfer, including its last part.
		$attachment = 'attachment' === ( $segments[2] ?? null );
		if ( $attachment ) {
			if ( isset( $segments[3] ) && 'tus' !== $segments[3] ) {
				throw HttpError::notFound( 'No such attachment route' );
			}
			array_splice( $segments, 2, 1 );
		}
		$n      = count( $segments );
		$bucket = (string) ( $segments[1] ?? '' );
		if ( $n < 2 || $n > 4 || ! isset( Files::buckets()[ $bucket ] ) ) {
			throw HttpError::notFound( $n < 2 ? 'No such files route' : "Unknown file bucket '$bucket'" );
		}
		if ( 2 === $n ) {
			App::allow( $method, array( 'POST' ) );
			[$tmp, $filename] = Files::uploaded( $files );
			$key              = is_string( $form['key'] ?? null ) && '' !== $form['key'] ? $form['key'] : null;
			$for              = is_string( $form['for'] ?? null ) ? $form['for'] : null;
			$upload_id        = ResumableUpload::key( $headers );
			if ( null !== $upload_id ) {
				$spec = array( 'filename' => $filename ) + ( null === $key ? array() : array( 'key' => $key ) ) + ( null === $for ? array() : array( 'for' => $for ) );

				return array( 201, ResumableUpload::once( new BucketTarget( $bucket, $attachment ), $upload_id, $tmp, $spec, $viewer ) );
			}

			if ( $attachment || null !== $for ) {
				throw new HttpError( 400, 'invalid_input', 'Send an upload id as Idempotency-Key with a file for an action' );
			}

			return array( 201, Files::upload( $bucket, $tmp, $filename, $viewer, key: $key ) );
		}
		if ( 'tus' === $segments[2] ) {
			return ResumableUpload::dispatch( new BucketTarget( $bucket, $attachment ), $method, array_slice( $segments, 3 ), $body, $viewer, $headers );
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
