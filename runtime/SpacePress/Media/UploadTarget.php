<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\Viewer;

/**
 * Where {@see ResumableUpload} puts a finished file: a private bucket or the media library.
 * A spec is what the uploader said about the file: `filename`, and `key`, `for`, `alt` or `title` where they apply.
 */
interface UploadTarget {

	/** The API route uploads are sent to, without the leading slash: `files/decks`, `media`. */
	public function name(): string;

	/**
	 * Refuse a viewer who may not add this file, or a size or name that will not be accepted. Runs on every step.
	 *
	 * @param ?int $size null for a file that is stored already: no limit applies to it any more
	 */
	public function check( ?int $size, array $spec, Viewer $viewer ): void;

	/** Refuse this many bytes of one file when the quota has no room for them next to the stored files. */
	public function room( int $bytes ): void;

	/** Refuse a file whose first part already shows a type that will not be accepted. */
	public function start( string $path ): void;

	/** Store the file at $path, which may be consumed, and return its id. */
	public function store( string $path, int $size, string $sha256, array $spec, Viewer $viewer ): int;

	/** The stored file as an upload with this spec answers it, or null once it was deleted. */
	public function stored( int $id, array $spec ): ?array;
}
