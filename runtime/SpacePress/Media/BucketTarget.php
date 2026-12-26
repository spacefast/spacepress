<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\HttpError;
use SpacePress\Viewer;

/** Uploads into one private `files()` bucket. */
final class BucketTarget implements UploadTarget {

	private readonly array $bucket;

	public function __construct( private readonly string $bucket_name, private readonly bool $attachment = false ) {
		$this->bucket = Files::bucket( $bucket_name );
	}

	public function name(): string {
		return 'files/' . $this->bucket_name . ( $this->attachment ? '/attachment' : '' );
	}

	public function check( ?int $size, array $spec, Viewer $viewer ): void {
		Files::require( $this->bucket, $this->bucket_name, 'create', $viewer, null );
		if ( null !== $size && $size > $this->bucket['maxBytes'] ) {
			throw new HttpError( 413, 'payload_too_large', "Files in $this->bucket_name are limited to {$this->bucket['maxBytes']} bytes", '/size' );
		}
		if ( isset( $spec['key'] ) ) {
			Files::key( $spec['key'] );
		}
		$this->allow_purpose( $spec, $viewer );
	}

	private function allow_purpose( array $spec, Viewer $viewer ): void {
		if ( $this->attachment && ! isset( $spec['for'] ) ) {
			throw HttpError::invalidInput( 'Name the action input this file is for', '/for' );
		}
		if ( isset( $spec['for'] ) ) {
			FileInput::allow( $spec['for'], $this->bucket_name, $viewer );
		}
	}

	public function room( int $bytes ): void {
		Files::checkQuota( $this->bucket, $this->bucket_name, $bytes );
	}

	public function start( string $path ): void {
		$mime = Files::mime( $path );
		// A part of a text, JSON or Office file can look like another type; these can't.
		if ( 1 === preg_match( '#\A(?:(?:image|audio|video)/|application/pdf\z)#', $mime ) ) {
			Files::require_type( $this->bucket, $this->bucket_name, $mime );
		}
	}

	public function store( string $path, int $size, string $sha256, array $spec, Viewer $viewer ): int {
		$this->allow_purpose( $spec, $viewer );
		$response = Files::finalizeUpload(
			$this->bucket_name,
			static fn (): array => array(
				'path'    => $path,
				'cleanup' => false,
			),
			$spec['filename'],
			$sha256,
			$viewer,
			key: $spec['key'] ?? null,
			expected_size: $size
		);

		return (int) $response->data['id'];
	}

	public function stored( int $id, array $spec ): ?array {
		$row = Files::storage()->getMany( array( $id ) )[ $id ] ?? null;

		return null === $row ? null : Files::present( $row ) + ( isset( $spec['for'] ) ? array( 'ref' => FileInput::reference( $row, $spec['for'] ) ) : array() );
	}
}
