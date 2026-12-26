<?php

declare(strict_types=1);

namespace SpacePress\Wp\Media;

use SpacePress\Access;
use SpacePress\HttpError;
use SpacePress\Media\UploadTarget;
use SpacePress\Viewer;
use SpacePress\Wp\Facade;

/** Uploads into the media library, under core's own permission check, file types and size limit. */
final class LibraryTarget implements UploadTarget {

	public function name(): string {
		return 'media';
	}

	public function check( ?int $size, array $spec, Viewer $viewer ): void {
		Access::require( Access::MEDIA['create'], $viewer, 'create', null, 'upload media' );
		$type = wp_check_filetype( sanitize_file_name( $spec['filename'] ) )['type'];
		Facade::require_media_upload( $type ? $type : null );
		if ( ! $type && ! current_user_can( 'unfiltered_upload' ) ) {
			throw HttpError::invalidInput( __( 'Sorry, you are not allowed to upload this file type.' ), '/file' );
		}
		// The limit WordPress shows its users; on a network it includes the site's remaining space.
		$limit = wp_max_upload_size();
		if ( null !== $size && $size > $limit ) {
			throw new HttpError( 413, 'payload_too_large', "This site takes media files of at most $limit bytes", '/size' );
		}
	}

	public function room( int $bytes ): void {
	}

	public function start( string $path ): void {
	}

	public function store( string $path, int $size, string $sha256, array $spec, Viewer $viewer ): int {
		return Facade::store_media( $path, $spec['filename'], $spec['alt'] ?? null, $spec['title'] ?? null );
	}

	public function stored( int $id, array $spec ): ?array {
		return get_post_type( $id ) === 'attachment' ? Facade::media( $id ) : null;
	}
}
