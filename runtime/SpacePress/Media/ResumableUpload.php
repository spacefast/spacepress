<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\HttpError;
use SpacePress\Jobs\Storage;
use SpacePress\Js;
use SpacePress\Response;
use SpacePress\Viewer;
use SpacePress\Wp\Connection;
use SpacePress\Wp\Facade;
use SpacePress\Wp\WpFiles;

use function SpacePress\db;

/**
 * Uploads that continue from the bytes the site already has: tus 1.0 (creation, checksum, expiration,
 * termination) at `<target>/tus`. See docs/decisions/2026-12-23-resumable-uploads.md.
 *
 *   GET        …/tus        → { chunkBytes }: the largest part this site takes
 *   POST       …/tus        → 201: begins an upload, or answers where the same one stands
 *   GET/HEAD   …/tus/{id}   → its offset
 *   PATCH      …/tus/{id}   → 204 with the new offset; the last part stores the file and answers it
 *   DELETE     …/tus/{id}   → 204: ends an unfinished upload; 200 with the file of one that is stored, which stays
 *
 * The caller names the upload with a random secret, sent in a header. The {id} in its address is a hash of
 * that, because addresses are logged: alone it only says where the upload stands. Adding or removing parts takes
 * the secret or the account that began the upload, and only the secret gets the stored file back later. The row
 * in `sp__uploads` belongs to one account and is locked for each write, so one worker at a time appends, and
 * the last part, the stored file and the finished mark commit together. The bytes wait in the private files directory.
 */
final class ResumableUpload {

	private const VERSION = '1.0.0';
	/** Unfinished parts are removed this long after their last write. */
	private const PART_TTL = 86_400;
	/** An upload that was begun and sent no byte. */
	private const EMPTY_TTL = 3_600;
	/** A finished upload answers a repeated request this long, like {@see \SpacePress\Jobs\Receipts}. */
	private const DONE_TTL       = 604_800;
	private const CHUNK          = 8_388_608;
	private const BLOCK          = 1_048_576;
	private const SITE_BYTES     = 10_737_418_240;
	private const MAX_UNFINISHED = 500;
	/** Uploads begun without a byte. Many people can share one address. */
	private const MAX_EMPTY = 2000;
	/** Bytes of names and texts one upload stores. */
	private const MAX_SPEC = 4096;
	private const NO_STORE = array( 'Cache-Control' => 'private, no-store' );

	public static function register(): void {
		\SpacePress\SystemTables::register(
			'__sp_uploads',
			array(
				'CREATE TABLE IF NOT EXISTS `{prefix}sp__uploads` (`id` CHAR(64) NOT NULL, `app` VARCHAR(191) NOT NULL, `target` CHAR(64) NOT NULL, `userId` BIGINT UNSIGNED NOT NULL, `visitor` CHAR(64) NOT NULL, `open` TINYINT NOT NULL, `spec` TEXT NOT NULL, `size` BIGINT NOT NULL, `received` BIGINT NOT NULL, `digest` CHAR(64) NULL, `resultId` BIGINT UNSIGNED NULL, `expiresAt` BIGINT NOT NULL, PRIMARY KEY (`id`), KEY `expires` (`expiresAt`), KEY `unfinished` (`resultId`, `expiresAt`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin',
			)
		);
	}

	/** @param list<string> $rest the path below `<target>/tus` */
	public static function dispatch( UploadTarget $target, string $method, array $rest, string $body, Viewer $viewer, array $headers ): Response {
		if ( null === WpFiles::parts_root() && 'GET' === $method && array() === $rest ) {
			// Whole files only. Each is still stored once for its upload id ({@see once()}), so a client can send it again.
			return Response::json( array( 'chunkBytes' => 0 ), 200, self::NO_STORE );
		}
		if ( null === WpFiles::parts_root() || count( $rest ) > 1 ) {
			throw HttpError::notFound( 'No such upload route' );
		}
		if ( 'GET' !== $method && self::VERSION !== ( $headers['tus-resumable'] ?? null ) ) {
			throw new HttpError( 412, 'unsupported_version', 'Send Tus-Resumable: ' . self::VERSION );
		}
		if ( array() === $rest ) {
			\SpacePress\App::allow( $method, array( 'GET', 'POST' ) );

			return 'POST' === $method ? self::create( $target, $viewer, $headers ) : Response::json( array( 'chunkBytes' => self::chunk_bytes() ), 200, self::NO_STORE );
		}
		\SpacePress\App::allow( $method, array( 'GET', 'HEAD', 'PATCH', 'DELETE' ) );
		$id  = $rest[0];
		$row = self::row( $target, $id, $viewer, in_array( $method, array( 'PATCH', 'DELETE' ), true ) );
		if ( null === $row ) {
			throw self::missing();
		}
		if ( in_array( $method, array( 'PATCH', 'DELETE' ), true ) && 0 === self::user( $viewer ) && self::row_id( $target, self::key( $headers ) ?? '' ) !== $id ) {
			throw new HttpError( 403, 'forbidden', "Send the upload's id as Idempotency-Key" );
		}
		if ( 'DELETE' === $method ) {
			if ( null !== $row['resultId'] ) {
				$target->check( null, $row['spec'], $viewer );

				return self::state( $row, 200, self::row_id( $target, self::key( $headers ) ?? '' ) === $id ? array( 'file' => $target->stored( $row['resultId'], $row['spec'] ) ) : array() );
			}
			self::cancel( $row );
			// Old workers also answer 204 when the last part won the race.
			if ( 'return=representation' === ( $headers['prefer'] ?? null ) ) {
				return self::state( $row, 200, array( 'cancelled' => true ) );
			}

			return Response::raw( '', 204, self::NO_STORE + self::tus() );
		}
		$target->check( null === $row['resultId'] ? $row['size'] : null, $row['spec'], $viewer );
		if ( null === $row['resultId'] && 'PATCH' === $method ) {
			return self::append( $target, $row, $body, $viewer, $headers );
		}
		// The last part again, after its answer was lost: the client then begins again, and gets the file.
		if ( 'PATCH' === $method && self::offset( $headers ) !== $row['size'] ) {
			throw self::moved( $row['size'] );
		}
		if ( null === $row['resultId'] && ! self::live( $row ) ) {
			throw self::missing();
		}

		return self::state( $row, 200 );
	}

	/**
	 * A whole file sent in one request under an upload id: stored once, however often it is sent.
	 *
	 * @param ?callable(): int $store stores the file and returns its id; the target's own way by default
	 */
	public static function once( UploadTarget $target, string $upload_id, string $path, array $spec, Viewer $viewer, ?callable $store = null ): array {
		// The transaction starts with {@see claim()}, not before it.
		return db()->reading(
			static function () use ( $target, $upload_id, $path, $spec, $viewer, $store ): array {
				$size              = (int) filesize( $path );
				[$digest, $sha256] = self::digests( $path );
				$id                = self::row_id( $target, $upload_id );
				$row               = self::claim( $target, $id, $viewer );
				if ( null !== $row['resultId'] ) {
					$target->check( null, $spec, $viewer );

					return self::finished( $target, $row, $spec, $size, $digest );
				}
				if ( isset( $row['spec']['cancelled'] ) ) {
					// The request was on its way when the visitor cancelled it.
					throw new HttpError( 410, 'upload_cancelled', 'This upload was cancelled' );
				}
				$stored = null !== $store ? $store() : $target->store( $path, $size, $sha256, $spec, $viewer );
				// The end of a long name says what type it has.
				self::save( $id, array( 'filename' => mb_substr( $spec['filename'], -200, null, 'UTF-8' ) ) + array_intersect_key( $spec, array( 'for' => true ) ), $size, $size, $digest, $stored );
				// Parts of the same upload that an earlier attempt sent.
				Storage::connection()->afterCommit( static fn () => self::unlink( $id ) );
				Storage::connection()->afterCommit( static fn () => self::sweep() );

				return $target->stored( $stored, $spec ) ?? throw self::gone();
			}
		);
	}

	/** The upload id a request names in `Idempotency-Key`. A key anyone could guess is ignored, as every key was before. */
	public static function key( array $headers ): ?string {
		$key = $headers['idempotency-key'] ?? null;

		return is_string( $key ) && self::valid( $key ) ? $key : null;
	}

	private static function create( UploadTarget $target, Viewer $viewer, array $headers ): Response {
		$size = self::integer( $headers['upload-length'] ?? null ) ?? throw new HttpError( 400, 'invalid_input', 'Send the file size as Upload-Length' );
		$meta = self::metadata( $headers['upload-metadata'] ?? '' );
		if ( ! isset( $meta['uploadId'] ) && 0 === self::user( $viewer ) ) {
			// Only this id proves later whose upload it is, so one the site made up would strand it.
			throw new HttpError( 400, 'invalid_input', 'Send an uploadId of 22 to 64 random letters, digits, "-" or "_" in Upload-Metadata' );
		}
		$name = $meta['uploadId'] ?? bin2hex( random_bytes( 16 ) );
		if ( ! self::valid( $name ) ) {
			throw HttpError::invalidInput( 'An upload id is 22 to 64 random letters, digits, "-" or "_"', '/uploadId' );
		}
		$digest = $meta['digest'] ?? null;
		if ( null !== $digest && 1 !== preg_match( '/\A[a-f0-9]{64}\z/', $digest ) ) {
			throw HttpError::invalidInput( 'Expected a lowercase SHA-256 digest', '/digest' );
		}
		$spec = array( 'filename' => $meta['filename'] ?? 'upload' ) + array_intersect_key( $meta, array_flip( array( 'key', 'for', 'alt', 'title' ) ) );
		if ( strlen( self::encode( $spec ) ) > self::MAX_SPEC ) {
			throw new HttpError( 400, 'invalid_input', 'Upload-Metadata is too long' );
		}
		$id  = self::row_id( $target, $name );
		$row = self::claim( $target, $id, $viewer );
		$target->check( null === $row['resultId'] ? $size : null, $spec, $viewer );
		$headers = array( 'Location' => Facade::url( '/' . implode( '/', array_map( 'rawurlencode', explode( '/', $target->name() ) ) ) . '/tus/' . $id ) );
		if ( null !== $row['resultId'] ) {
			return self::state( $row, 201, array( 'file' => self::finished( $target, $row, $spec, $size, $digest ) ), $headers );
		}
		// Only a digest proves that these are the bytes the parts came from, unless the client says it sent those itself.
		$same     = ( null !== $digest || isset( $meta['same'] ) ) && $row['digest'] === $digest && $row['size'] === $size && self::live( $row );
		$received = $same ? $row['received'] : 0;
		self::require_room( $target, $row, $received, $size - $received );
		if ( ! $same && ! self::unlink( $id ) ) {
			// Starting over would make the row forget the bytes that are still there.
			throw self::unwritable();
		}
		$row = self::save( $id, $spec, $size, $received, $digest ) + $row;
		Storage::connection()->afterCommit( static fn () => self::sweep() );

		return self::state( $row, 201, array( 'file' => 0 === $size ? self::finish( $target, $row, $viewer ) : null ), $headers );
	}

	private static function append( UploadTarget $target, array $row, string $body, Viewer $viewer, array $headers ): Response {
		if ( 'application/offset+octet-stream' !== strtolower( trim( explode( ';', $headers['content-type'] ?? '' )[0] ) ) ) {
			throw new HttpError( 415, 'unsupported_media_type', 'Send a part as application/offset+octet-stream' );
		}
		$offset = self::offset( $headers );
		if ( ! self::live( $row ) ) {
			throw self::missing();
		}
		if ( $offset !== $row['received'] ) {
			throw self::moved( $row['received'] );
		}
		$length = strlen( $body );
		if ( 0 === $length && (int) ( $headers['content-length'] ?? 0 ) > 0 ) {
			throw new HttpError( 413, 'part_too_large', 'The part is larger than this server accepts (post_max_size)' );
		}
		if ( $length > $row['size'] - $offset ) {
			throw HttpError::invalidInput( 'The part goes past the end of the file', '/size' );
		}
		self::verify( $headers['upload-checksum'] ?? null, $body );
		self::require_room( $target, $row, $offset, $length );
		$path = self::path( $row['id'] );
		self::write( $path, $offset, $body );
		$row = self::save( $row['id'], $row['spec'], $row['size'], $offset + $length, $row['digest'] ) + $row;
		try {
			if ( $row['received'] === $row['size'] ) {
				return self::state( $row, 200, array( 'file' => self::finish( $target, $row, $viewer ) ) );
			}
			if ( 0 === $offset && $length > 0 ) {
				$target->start( $path );
			}
		} catch ( HttpError $e ) {
			if ( 422 === $e->status ) {
				// This file will never be accepted. Without its bytes the upload starts over ({@see live()}).
				self::unlink( $row['id'] );
			}
			throw $e;
		}

		return Response::raw( '', 204, self::NO_STORE + self::tus( $row ) );
	}

	/** Every byte is here: check them, store the file, remember which one it became, and answer it. */
	private static function finish( UploadTarget $target, array $row, Viewer $viewer ): array {
		$path = self::path( $row['id'] );
		if ( 0 === $row['size'] ) {
			Storage::connection()->onRollback( static fn () => self::unlink( $row['id'] ) );
			self::write( $path, 0, '' );
		}
		[$digest, $sha256] = self::digests( $path );
		if ( null !== $row['digest'] && ! hash_equals( $row['digest'], $digest ) ) {
			throw new HttpError( 422, 'file_digest_mismatch', 'The uploaded file does not match its digest. Upload it again.', '/file' );
		}
		// Storing consumes its source. A link keeps the parts for another try when storing fails.
		$source = $path . '.commit';
		@unlink( $source );
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A filesystem without hard links is an ordinary miss.
		if ( ! ( function_exists( 'link' ) && @link( $path, $source ) ) && ! ( @copy( $path, $source ) && filesize( $source ) === $row['size'] ) ) {
			@unlink( $source );
			throw self::unwritable();
		}
		try {
			$stored = $target->store( $source, $row['size'], $sha256, $row['spec'], $viewer );
		} finally {
			@unlink( $source );
		}
		Storage::connection()->afterCommit( static fn () => self::unlink( $row['id'] ) );
		self::save( $row['id'], $row['spec'], $row['size'], $row['size'], $digest, $stored );

		return $target->stored( $stored, $row['spec'] ) ?? throw self::gone();
	}

	/** A repeated request for a finished upload is answered only for the same file. */
	private static function finished( UploadTarget $target, array $row, array $spec, int $size, ?string $digest ): array {
		if ( $size !== $row['size'] || ( null !== $digest && $digest !== $row['digest'] ) || ( $spec['for'] ?? null ) !== ( $row['spec']['for'] ?? null ) ) {
			throw new HttpError( 409, 'idempotency_mismatch', 'This upload id was used for a different file or action' );
		}

		return $target->stored( $row['resultId'], $spec ) ?? throw self::gone();
	}

	/** @param array{file?: ?array} $more the stored file, for a request that proves whose upload it is */
	private static function state( array $row, int $status, array $more = array(), array $headers = array() ): Response {
		return Response::json(
			array(
				'id'     => $row['id'],
				'offset' => $row['received'],
				'size'   => $row['size'],
			) + $more,
			$status,
			$headers + self::NO_STORE + self::tus( $row )
		);
	}

	/** @return array<string, string> */
	private static function tus( ?array $row = null ): array {
		$headers = array( 'Tus-Resumable' => self::VERSION );
		if ( null !== $row ) {
			$headers += array(
				'Upload-Offset' => (string) $row['received'],
				'Upload-Length' => (string) $row['size'],
			);
			if ( null === $row['resultId'] ) {
				$headers['Upload-Expires'] = gmdate( 'D, d M Y H:i:s \G\M\T', $row['expiresAt'] );
			}
		}

		return $headers;
	}

	// ================================================================ rows

	private static function table( Connection $db ): string {
		return '`' . $db->prefix() . 'sp__uploads`';
	}

	private static function run( string $sql, array $params ): array {
		$db = Storage::connection();

		return $db->run( str_replace( '{uploads}', self::table( $db ), $sql ), $params );
	}

	/** The upload's address and key: neither a log nor a copy of the database gives the secret away. */
	private static function row_id( UploadTarget $target, string $upload_id ): string {
		return hash( 'sha256', (string) json_encode( array( get_current_blog_id(), db()->schema()->name(), $target->name(), $upload_id ), JSON_THROW_ON_ERROR ) );
	}

	/** The upload, locked for this transaction when asked. Another account never sees or continues it. */
	private static function row( UploadTarget $target, string $id, Viewer $viewer, bool $lock ): ?array {
		$row = self::run( 'SELECT * FROM {uploads} WHERE `id` = ?' . ( $lock ? ' FOR UPDATE' : '' ), array( $id ) )[0] ?? null;
		if ( null === $row || self::target_id( $target->name() ) !== $row['target'] || db()->schema()->name() !== $row['app'] ) {
			return null;
		}
		if ( self::user( $viewer ) !== (int) $row['userId'] ) {
			throw new HttpError( 409, 'session_changed', 'This upload was begun by another account' );
		}

		return array(
			'id'        => $id,
			'spec'      => json_decode( (string) $row['spec'], true, 8, JSON_THROW_ON_ERROR ),
			'size'      => (int) $row['size'],
			'received'  => (int) $row['received'],
			'digest'    => $row['digest'],
			'resultId'  => null === $row['resultId'] ? null : (int) $row['resultId'],
			'expiresAt' => (int) $row['expiresAt'],
			'visitor'   => (string) $row['visitor'],
			'open'      => (bool) $row['open'],
		);
	}

	/**
	 * The upload's row, made when this is the first request to name it, and locked. This statement starts the
	 * transaction ({@see \SpacePress\Db::reading()}): MySQL's snapshot must not predate the file a request
	 * ahead of this one stored. A refusal undoes it.
	 */
	private static function claim( UploadTarget $target, string $id, Viewer $viewer ): array {
		// An upsert takes the exclusive lock at once: INSERT IGNORE then FOR UPDATE can deadlock two workers.
		self::run(
			'INSERT INTO {uploads} (`id`, `app`, `target`, `userId`, `visitor`, `open`, `spec`, `size`, `received`, `expiresAt`) VALUES (?, ?, ?, ?, ?, ?, ?, 0, 0, ?) ON DUPLICATE KEY UPDATE `id` = VALUES(`id`)',
			array( $id, db()->schema()->name(), self::target_id( $target->name() ), self::user( $viewer ), self::visitor( $viewer ), (int) self::open( $viewer ), '{}', self::now() + self::EMPTY_TTL )
		);

		return self::row( $target, $id, $viewer, true ) ?? throw new \RuntimeException( 'The upload was not recorded' );
	}

	/** @return array{spec: array, size: int, received: int, digest: ?string, resultId: ?int, expiresAt: int} */
	private static function save( string $id, array $spec, int $size, int $received, ?string $digest, ?int $result = null ): array {
		$expires = self::now() + ( null !== $result ? self::DONE_TTL : ( $received > 0 ? self::PART_TTL : self::EMPTY_TTL ) );
		self::run(
			'UPDATE {uploads} SET `spec` = ?, `size` = ?, `received` = ?, `digest` = ?, `resultId` = ?, `expiresAt` = ? WHERE `id` = ?',
			array( self::encode( $spec ), $size, $received, $digest, $result, $expires, $id )
		);

		return array(
			'spec'      => $spec,
			'size'      => $size,
			'received'  => $received,
			'digest'    => $digest,
			'resultId'  => $result,
			'expiresAt' => $expires,
		);
	}

	private static function encode( array $spec ): string {
		return (string) json_encode( $spec, JSON_THROW_ON_ERROR | JSON_INVALID_UTF8_SUBSTITUTE | JSON_UNESCAPED_UNICODE );
	}

	private static function target_id( string $name ): string {
		return hash( 'sha256', $name );
	}

	private static function user( Viewer $viewer ): int {
		return (int) ( $viewer->user['id'] ?? 0 );
	}

	/** Whose unfinished uploads are counted together: an account, or the address of someone signed out. */
	private static function visitor( Viewer $viewer ): string {
		$user = self::user( $viewer );

		return hash_hmac( 'sha256', 0 !== $user ? "user:$user" : 'address:' . ( $_SERVER['REMOTE_ADDR'] ?? 'local' ), Files::storage()->secret() );
	}

	/** Whether anyone could be this viewer: signed out, or a guest, which a site hands out for the asking. */
	private static function open( Viewer $viewer ): bool {
		return 'guest' === ( $viewer->user['role'] ?? 'guest' );
	}

	/**
	 * Limits what unfinished uploads take together, a visitor's and the site's, and refuses a file that does not
	 * fit in the quota next to the stored ones. Other people's parts don't count there: they may never be
	 * finished. A plain read, so requests at the same moment can pass it together. What is stored never
	 * exceeds a quota: {@see Files::upload()} checks that under the quota lock.
	 */
	private static function require_room( UploadTarget $target, array $row, int $received, int $more ): void {
		$other = self::run(
			'SELECT COALESCE(SUM(`received`), 0) AS site, COALESCE(SUM(CASE WHEN `open` = 1 THEN `received` ELSE 0 END), 0) AS open, COALESCE(SUM(CASE WHEN `visitor` = ? THEN `received` ELSE 0 END), 0) AS own, COALESCE(SUM(CASE WHEN `visitor` = ? AND `received` > 0 THEN 1 ELSE 0 END), 0) AS n, COALESCE(SUM(CASE WHEN `visitor` = ? AND `received` = 0 THEN 1 ELSE 0 END), 0) AS begun'
			. ' FROM {uploads} WHERE `resultId` IS NULL AND `expiresAt` >= ? AND `id` <> ?',
			array( $row['visitor'], $row['visitor'], $row['visitor'], self::now(), $row['id'] )
		)[0];
		$mine  = $received + $more;
		$limit = (int) apply_filters( 'sp_uploads_partial_bytes', self::SITE_BYTES );
		$own   = (int) $other['own'];
		// Visitors without an account of their own stay within half of the site's room, so people with one keep the rest.
		if ( (int) $other['site'] + $mine > $limit || ( $row['open'] && (int) $other['open'] + $mine > intdiv( $limit, 2 ) )
			// One upload alone may be larger than its visitor's share.
			|| ( $own > 0 && $own + $mine > intdiv( $limit, 4 ) ) ) {
			throw self::busy();
		}
		// A row without a size was made by this request: a begun upload always goes on.
		if ( (int) $other['n'] >= self::MAX_UNFINISHED || ( 0 === $row['size'] && (int) $other['begun'] >= self::MAX_EMPTY ) ) {
			throw self::busy();
		}
		$target->room( $mine );
	}

	/**
	 * Remove expired uploads, those that still have parts first. Every upload removes a few, the hourly run many.
	 * Stored files stay. One row at a time by its key: locking many at once also locks the gaps between
	 * them, where another upload's new row may be waiting, and MySQL would end one of the two as a deadlock.
	 */
	public static function sweep( int $most = 10 ): void {
		// While the parts' directory is unavailable, a row that has parts is all that still knows of them.
		$where = '`expiresAt` < ?' . ( null === WpFiles::parts_root() ? ' AND (`received` = 0 OR `resultId` IS NOT NULL)' : '' );
		try {
			foreach ( self::run( "SELECT `id` FROM {uploads} WHERE $where ORDER BY (`resultId` IS NOT NULL), `expiresAt` LIMIT $most", array( self::now() ) ) as $old ) {
				db()->transaction(
					static function () use ( $old, $where ): void {
						// Again under the row's lock: its upload may have continued meanwhile.
						$row = self::run( "SELECT `spec` FROM {uploads} WHERE `id` = ? AND $where FOR UPDATE", array( $old['id'], self::now() ) )[0] ?? null;
						if ( null !== $row ) {
							self::forget( $old['id'], (string) $row['spec'] );
						}
					}
				);
			}
		} catch ( \Throwable $e ) {
			error_log( '[spacepress] Could not remove expired uploads: ' . $e->getMessage() );
		}
	}

	/** Retry failed cleanup behind the other expired uploads. Keep a recent cancellation even after its bytes are gone. */
	private static function forget( string $id, string $spec ): void {
		if ( ! self::unlink( $id ) ) {
			self::run( 'UPDATE {uploads} SET `expiresAt` = ? WHERE `id` = ?', array( self::now() - 1, $id ) );
			return;
		}
		$until = (int) ( json_decode( $spec, true )['cancelled'] ?? 0 );
		if ( $until > self::now() ) {
			self::run( 'UPDATE {uploads} SET `received` = 0, `expiresAt` = ? WHERE `id` = ?', array( $until, $id ) );
		} else {
			self::run( 'DELETE FROM {uploads} WHERE `id` = ?', array( $id ) );
		}
	}

	/** Refuse a whole file still on its way for an hour. If parts remain, make them eligible for the next sweep immediately. */
	private static function cancel( array $row ): void {
		$gone  = self::unlink( $row['id'] );
		$now   = self::now();
		$until = $now + self::EMPTY_TTL;
		$spec  = array( 'cancelled' => $until ) + $row['spec'];
		self::run(
			'UPDATE {uploads} SET `spec` = ?, `received` = ?, `digest` = NULL, `expiresAt` = ? WHERE `id` = ?',
			array( self::encode( $spec ), $gone ? 0 : $row['received'], $gone ? $until : $now - 1, $row['id'] )
		);
	}

	/** Whether an unfinished upload can continue: it has not expired, and its bytes are still here. */
	private static function live( array $row ): bool {
		if ( $row['expiresAt'] < self::now() || isset( $row['spec']['cancelled'] ) ) {
			return false;
		}
		$path = self::path( $row['id'] );
		clearstatcache( true, $path );

		return 0 === $row['received'] || ( is_file( $path ) && filesize( $path ) >= $row['received'] );
	}

	// ================================================================ bytes

	private static function path( string $id ): string {
		return WpFiles::parts_root() . '/.uploads/' . $id;
	}

	/** Remove the parts, and the link a worker killed while storing them left. False when some are, or may be, still there. */
	private static function unlink( string $id ): bool {
		$root = WpFiles::parts_root();
		if ( null === $root ) {
			return true;
		}
		clearstatcache();
		foreach ( array( $root, dirname( self::path( $id ) ) ) as $directory ) {
			// Nothing below a directory that can't be searched seems to exist.
			if ( is_dir( $directory ) && ! file_exists( $directory . '/.' ) ) {
				return false;
			}
		}
		$gone = true;
		foreach ( array( self::path( $id ), self::path( $id ) . '.commit' ) as $path ) {
			if ( is_file( $path ) && ! @unlink( $path ) ) {
				clearstatcache( true, $path );
				$gone = $gone && ! is_file( $path );
			}
		}

		return $gone;
	}

	private static function write( string $path, int $offset, string $bytes ): void {
		WpFiles::protect();
		$dir  = dirname( $path );
		$file = is_dir( $dir ) || wp_mkdir_p( $dir ) ? @fopen( $path, 'c+b' ) : false;
		if ( false === $file ) {
			throw self::unwritable();
		}
		try {
			// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- The directory is private already; some filesystems keep no modes.
			@chmod( $path, 0600 );
			// A write whose transaction failed can have left bytes after the offset.
			if ( ! ftruncate( $file, $offset ) || 0 !== fseek( $file, $offset ) || fwrite( $file, $bytes ) !== strlen( $bytes ) || ! fflush( $file ) ) {
				throw self::unwritable();
			}
		} finally {
			fclose( $file );
		}
	}

	/** @return array{string, string} the digest of the file's 1 MiB blocks' digests, which a browser can compute too, and its SHA-256 */
	private static function digests( string $path ): array {
		$file = @fopen( $path, 'rb' );
		if ( false === $file ) {
			throw new HttpError( 422, 'file_unreadable', 'Cannot read the uploaded file', '/file' );
		}
		$blocks = hash_init( 'sha256' );
		$whole  = hash_init( 'sha256' );
		try {
			while ( ! feof( $file ) ) {
				$block = stream_get_contents( $file, self::BLOCK );
				if ( false === $block ) {
					throw new HttpError( 422, 'file_unreadable', 'Cannot read the uploaded file', '/file' );
				}
				if ( '' !== $block ) {
					hash_update( $blocks, hash( 'sha256', $block, true ) );
					hash_update( $whole, $block );
				}
			}
		} finally {
			fclose( $file );
		}

		return array( hash_final( $blocks ), hash_final( $whole ) );
	}

	/** `Upload-Checksum: sha256 <base64>` of one part, when the client sends it. */
	private static function verify( ?string $checksum, string $body ): void {
		if ( null === $checksum ) {
			return;
		}
		[$algorithm, $value] = array_pad( explode( ' ', $checksum, 2 ), 2, '' );
		if ( 'sha256' !== $algorithm ) {
			throw new HttpError( 400, 'invalid_input', 'Upload-Checksum takes sha256' );
		}
		if ( ! hash_equals( base64_encode( hash( 'sha256', $body, true ) ), $value ) ) {
			throw new HttpError( 460, 'upload_checksum_mismatch', 'The part does not match its checksum. Send it again.' );
		}
	}

	/** The largest part to ask for: PHP holds a request's body in memory. */
	private static function chunk_bytes(): int {
		$post   = wp_convert_hr_to_bytes( (string) ini_get( 'post_max_size' ) );
		$memory = intdiv( wp_convert_hr_to_bytes( (string) ini_get( 'memory_limit' ) ), 8 );

		return min( self::CHUNK, $post > 0 ? $post : self::CHUNK, $memory > 0 ? $memory : self::CHUNK );
	}

	// ================================================================ requests

	private static function now(): int {
		return intdiv( Js::now(), 1000 );
	}

	private static function valid( string $upload_id ): bool {
		return 1 === preg_match( '/\A[A-Za-z0-9_-]{22,64}\z/', $upload_id );
	}

	private static function integer( mixed $value ): ?int {
		return is_string( $value ) && 1 === preg_match( '/\A\d{1,15}\z/', $value ) ? (int) $value : null;
	}

	private static function offset( array $headers ): int {
		return self::integer( $headers['upload-offset'] ?? null ) ?? throw new HttpError( 400, 'invalid_input', 'Send where the part begins as Upload-Offset' );
	}

	/** @return array<string, string> `Upload-Metadata`: comma-separated `name base64(value)` pairs */
	private static function metadata( string $header ): array {
		$out = array();
		foreach ( array_filter( array_map( 'trim', explode( ',', $header ) ) ) as $pair ) {
			[$name, $value] = array_pad( explode( ' ', $pair, 2 ), 2, '' );
			$decoded        = base64_decode( $value, true );
			if ( false === $decoded || ! mb_check_encoding( $decoded, 'UTF-8' ) || strlen( $decoded ) > 4096 ) {
				throw new HttpError( 400, 'invalid_input', "Upload-Metadata has an invalid value for $name" );
			}
			$out[ $name ] = $decoded;
		}

		return $out;
	}

	private static function missing(): HttpError {
		return new HttpError( 404, 'upload_not_found', 'This upload does not exist or has expired. Start it again.' );
	}

	private static function moved( int $offset ): HttpError {
		return new HttpError( 409, 'upload_offset_mismatch', "The next part begins at byte $offset" );
	}

	private static function gone(): HttpError {
		return new HttpError( 410, 'upload_deleted', 'The file this upload stored was deleted' );
	}

	private static function busy(): HttpError {
		return new HttpError( 429, 'too_many_uploads', 'Too many unfinished uploads. Try again when some have finished.' );
	}

	private static function unwritable(): HttpError {
		return new HttpError( 503, 'uploads_unavailable', 'Cannot write the uploaded part' );
	}
}
