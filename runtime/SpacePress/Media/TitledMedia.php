<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\Media;

/**
 * Optional extension of {@see Media} for uploads that bring a title. Kept separate from {@see Media}
 * so existing custom or test implementations retain source compatibility: theirs name an upload
 * after its file.
 */
interface TitledMedia extends Media {

	/** {@see Media::upload()}, with the media item's title; an empty one is the file's name. */
	public function upload_titled( string $tmp_path, string $filename, ?array $user, ?string $alt, ?string $title ): array;
}
