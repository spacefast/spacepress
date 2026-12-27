<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\Access;
use SpacePress\HttpError;
use SpacePress\JsArray;
use SpacePress\Js;
use SpacePress\JsObject;
use SpacePress\Seam;
use SpacePress\Viewer;

use function SpacePress\db;

/**
 * `f.upload(bucket)` inputs of an action. A client uploads the file first, naming the input it is for
 * (`submitReport.attachment`), and sends the action the `ref` the upload answered: the file's id, signed for that
 * input and that uploader. Only the answer to the upload carries it, so a visitor without an account proves with it
 * that the file is their own. The handler reads the file's id. An id alone is refused: anyone can guess one.
 */
final class FileInput {

	/** An upload answers a repeated request this long ({@see ResumableUpload}), so its file can be sent this long too. */
	private const TTL = 604_800;

	/** Refuse an upload for an input that doesn't exist, takes another bucket, or belongs to an action this viewer may not run. */
	public static function allow( string $purpose, string $bucket, Viewer $viewer ): void {
		$path   = explode( '.', $purpose );
		$name   = array_shift( $path );
		$action = db()->schema()->actions()[ $name ] ?? null;
		$fields = null !== $action && ! isset( $action['signature'] ) ? ( $action['input'] ?? array() ) : array();
		$field  = null;
		foreach ( $path as $key ) {
			$field  = $fields[ $key ] ?? null;
			$fields = $field['fields'] ?? array();
		}
		if ( ( $field['for'] ?? null ) !== $purpose || $field['bucket'] !== $bucket ) {
			throw HttpError::invalidInput( "No action input '$purpose' takes files of $bucket", '/for' );
		}
		Access::require( $action['access'] ?? Access::DEFAULT_WRITE, $viewer, 'create', null, "run $name" );
	}

	/** What an action's input takes for this file. The same file and input always give the same one. */
	public static function reference( array $row, string $purpose ): string {
		$owner = (int) $row['ownerId'];

		return $row['id'] . '.' . $owner . '.' . Files::signer()->sign( self::message( $row['bucket'], $row['id'], $owner, $purpose ) );
	}

	private static function message( string $bucket, int $id, int $owner, string $purpose ): string {
		return (string) json_encode( array( 'action-file', get_current_blog_id(), db()->schema()->name(), $bucket, $id, $owner, $purpose ), JSON_THROW_ON_ERROR );
	}

	/**
	 * An action's input with each file's reference replaced by its id.
	 *
	 * @param list<array{int, string, string}> $files gets the id, bucket and pointer of each file
	 */
	public static function read( array $fields, mixed $input, Viewer $viewer, array &$files, string $base = '' ): mixed {
		$values = Seam::container( $input );
		if ( ! is_array( $values ) ) {
			return $input;
		}
		foreach ( $fields as $name => $field ) {
			$value   = $values[ $name ] ?? null;
			$pointer = $base . HttpError::seg( (string) $name );
			if ( null === $value ) {
				continue;
			}
			if ( 'group' === $field['type'] ) {
				$values[ $name ] = self::read( $field['fields'] ?? array(), $value, $viewer, $files, $pointer );
			} elseif ( 'repeater' === $field['type'] && is_array( $items = Seam::container( $value ) ) ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
				foreach ( $items as $i => $item ) {
					$items[ $i ] = self::read( $field['fields'] ?? array(), $item, $viewer, $files, "$pointer/$i" );
				}
				$values[ $name ] = self::like( $value, $items );
			} elseif ( isset( $field['for'] ) ) {
				$values[ $name ] = self::id( $value, $field, $viewer, $pointer );
				$files[]         = array( $values[ $name ], $field['bucket'], $pointer );
			}
		}

		return self::like( $input, $values );
	}

	/** $values in a container like $from: the caller's own is never changed. */
	private static function like( mixed $from, array $values ): mixed {
		if ( $from instanceof JsObject || $from instanceof JsArray ) {
			$copy = clone $from;
			if ( $copy instanceof JsObject ) {
				$copy->p = $values;
			} else {
				$copy->a = $values;
			}
			return $copy;
		}

		return $values;
	}

	private static function id( mixed $reference, array $field, Viewer $viewer, string $pointer ): int {
		if ( ! is_string( $reference ) || 1 !== preg_match( '/\A([1-9]\d{0,17})\.(\d{1,18})\.([a-f0-9]{64})\z/', $reference, $m ) ) {
			// What a form posts for a chosen file when no script sent it first is the file's name.
			throw new HttpError( 422, 'invalid_file_ref', 'The file was not uploaded. Reload the page and send it again. Uploading from a form needs JavaScript.', $pointer );
		}
		[, $id, $owner, $signature] = $m;
		if ( self::user( $viewer ) !== (int) $owner || ! Files::signer()->verify( self::message( $field['bucket'], (int) $id, (int) $owner, $field['for'] ), $signature ) ) {
			throw self::refused( $pointer );
		}

		return (int) $id;
	}

	private static function user( Viewer $viewer ): int {
		return (int) ( $viewer->user['id'] ?? 0 );
	}

	/**
	 * Refuse files that are gone, too old, or no longer this visitor's. Runs with the handler, so a repeated request
	 * that has a recorded answer gets it also when the handler removed the file.
	 *
	 * @param list<array{int, string, string}> $files what {@see read()} found
	 */
	public static function check( array $files, Viewer $viewer ): void {
		$rows = Files::storage()->getMany( array_column( $files, 0 ) );
		foreach ( $files as [$id, $bucket, $pointer] ) {
			$row = $rows[ $id ] ?? null;
			if ( null === $row || $row['bucket'] !== $bucket || self::user( $viewer ) !== (int) $row['ownerId']
				|| strtotime( $row['createdAt'] ) + self::TTL < intdiv( Js::now(), 1000 ) ) {
				throw self::refused( $pointer );
			}
		}
	}

	private static function refused( string $pointer ): HttpError {
		return new HttpError( 422, 'invalid_file_ref', 'This file was not uploaded for this, is too old, or was deleted. Upload it again.', $pointer );
	}
}
