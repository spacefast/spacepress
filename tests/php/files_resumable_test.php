<?php

declare(strict_types=1);

/*
 * Uploads that continue after a dropped connection (docs/decisions/2026-12-23-resumable-uploads.md), over HTTP
 * against `php -S` with several workers: parts and offsets, a lost answer, the account an upload belongs
 * to, guests, limits checked at the start and at the commit, two workers on one upload, and expiry.
 */

use SpacePress\Media\Files;
use SpacePress\Media\ResumableUpload;

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$bucket = static fn ( array $accept, int $max, string $create, array $more = array() ): array => array(
	'accept'   => $accept,
	'maxBytes' => $max,
	'access'   => array(
		'read'   => array( 'role' => 'anyone' ),
		'create' => array( 'role' => $create ),
		'delete' => array( 'role' => 'editor' ),
	),
) + $more;

/** An action with `f.upload()` inputs, as the compiler writes them. */
$action = static function ( string $role ): array {
	$action_name = array(
		'authenticated' => 'submit',
		'anyone'        => 'report',
		'editor'        => 'editors',
	)[ $role ];
	$bucket_name = 'anyone' === $role ? 'open' : 'docs';
	$upload      = static fn ( string $path ): array => array(
		'type'   => 'file',
		'bucket' => $bucket_name,
		'for'    => "$action_name.$path",
	);

	return array(
		'input'      => array(
			'title'      => array( 'type' => 'text' ),
			'attachment' => $upload( 'attachment' ),
			'second'     => $upload( 'second' ),
			'items'      => array(
				'type'   => 'repeater',
				'fields' => array( 'photo' => $upload( 'items.photo' ) ),
			),
		),
		'handler'    => 'action__echo',
		'access'     => array( 'role' => $role ),
		'idempotent' => true,
	);
};
$functions = <<<'PHP'
<?php
namespace SpacePressApp;

function action__echo( $ctx, \SpacePress\JsObject $input ) {
	if ( 'fail' === ( $input->p['title'] ?? null ) ) {
		throw new \SpacePress\HttpError( 503, 'down', 'Try again' );
	}
	return $input;
}
PHP;

$settings_mu = <<<'PHP'
<?php
add_filter( 'sp_uploads_partial_bytes', static fn ( $bytes ) => (int) get_option( 'sp_test_partial_bytes', $bytes ) );
add_filter( 'upload_size_limit', static fn ( $bytes ) => (int) get_option( 'sp_test_upload_limit', $bytes ) );
add_filter( 'sp_files_space_quota_bytes', static function ( $quota ) {
	$set = get_option( 'sp_test_space_quota', null );
	return is_numeric( $set ) ? (int) $set : $quota;
} );
// A request can say which address it comes from, and a plugin can refuse files as they arrive.
add_action( 'init', static function () { $_SERVER['REMOTE_ADDR'] = $_SERVER['HTTP_X_TEST_ADDRESS'] ?? $_SERVER['REMOTE_ADDR'] ?? ''; }, 0 );
$renamed = static function ( $file ) {
	if ( get_option( 'sp_test_media_renamed' ) ) {
		$file['name'] = 'x-' . $file['name'];
	}
	return $file;
};
add_filter( 'wp_handle_upload_prefilter', $renamed );
add_filter( 'wp_handle_sideload_prefilter', $renamed );
add_filter( 'wp_handle_upload_prefilter', static function ( $file ) {
	if ( get_option( 'sp_test_media_refused' ) ) {
		$file['error'] = 'Refused by a plugin: ' . $file['name'] . ' ' . $file['type'] . ' ' . $file['size'] . ' ' . filesize( $file['tmp_name'] );
	}
	return $file;
} );
add_filter( 'sp_files_bucket_quota_bytes', static function ( $quota ) {
	if ( get_option( 'sp_test_kill' ) && glob( \SpacePress\Wp\WpFiles::parts_root() . '/.uploads/*.commit' ) ) {
		posix_kill( getmypid(), SIGKILL );
	}
	return $quota;
} );
add_filter( 'wp_generate_attachment_metadata', static function ( $meta ) {
	if ( get_option( 'sp_test_media_fails' ) ) {
		throw new RuntimeException( 'media storage failed' );
	}
	return $meta;
} );
PHP;

$wp = wpSite(
	'files-resumable',
	array(
		'schema'    => array(
			'name'        => 'uploads',
			'files'       => array(
				'docs'  => $bucket( array( 'text/plain' ), 100_000, 'author' ),
				'other' => $bucket( array( 'text/plain' ), 100_000, 'author' ),
				'small' => $bucket( array( 'text/plain' ), 100_000, 'author', array( 'quotaBytes' => 30 ) ),
				'open'  => $bucket( array( 'text/plain' ), 100_000, 'anyone' ),
			),
			'collections' => array(),
			'actions'     => array(
				'submit'  => $action( 'authenticated' ),
				'report'  => $action( 'anyone' ),
				'editors' => $action( 'editor' ),
				// A file id, as before `f.upload()`.
				'pick'    => array(
					'input'   => array(
						'file' => array(
							'type'    => 'file',
							'bucket'  => 'open',
							'notNull' => true,
						),
					),
					'handler' => 'action__echo',
					'access'  => array( 'role' => 'anyone' ),
				),
			),
		),
		'functions' => $functions,
		'users'     => array(
			'alice' => 'author',
			'bob'   => 'author',
			'sub'   => 'subscriber',
		),
		'muPlugins' => array( 'test-uploads' => $settings_mu ),
		'server'    => true,
	)
);
// One worker answered the private-files probe; the races below need several.
$wp->stopServer();
$wp->startServer( 4 );

/** A handle for one request to the app API. */
function upload_request( string $method, string $route, array $headers = array(), string|array $body = '' ): \CurlHandle {
	global $wp;
	$curl = curl_init( $wp->url() . '/wp-json/spacepress/v1/' . $route );
	$sent = array();
	foreach ( $headers as $name => $value ) {
		$sent[] = is_int( $name ) ? $value : "$name: $value";
	}
	curl_setopt_array(
		$curl,
		array(
			CURLOPT_CUSTOMREQUEST  => $method,
			CURLOPT_NOBODY         => 'HEAD' === $method,
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_HEADER         => true,
			CURLOPT_TIMEOUT        => 60,
			CURLOPT_HTTPHEADER     => array( ...$sent, 'Expect:' ),
		) + ( '' === $body ? array() : array( CURLOPT_POSTFIELDS => $body ) )
	);

	return $curl;
}

/** @return array{status: int, data: mixed, code: ?string, headers: array<string, string>} */
function upload_answer( \CurlHandle $curl, string $raw ): array {
	$size    = curl_getinfo( $curl, CURLINFO_HEADER_SIZE );
	$headers = array();
	foreach ( explode( "\r\n", substr( $raw, 0, $size ) ) as $line ) {
		if ( str_contains( $line, ':' ) ) {
			[$name, $value]                 = explode( ':', $line, 2 );
			$headers[ strtolower( $name ) ] = trim( $value );
		}
	}
	$json = json_decode( substr( $raw, $size ), true );

	return array(
		'status'  => curl_getinfo( $curl, CURLINFO_RESPONSE_CODE ),
		'data'    => $json['data'] ?? null,
		'code'    => $json['code'] ?? null,
		'detail'  => $json['detail'] ?? null,
		'headers' => $headers,
	);
}

function upload_send( string $method, string $route, array $headers = array(), string|array $body = '' ): array {
	$curl = upload_request( $method, $route, $headers, $body );

	return upload_answer( $curl, (string) curl_exec( $curl ) );
}

/** The digest a client sends: of the file's 1 MiB blocks' digests. */
function upload_digest( string $bytes ): string {
	return hash( 'sha256', implode( '', array_map( static fn ( string $block ): string => hash( 'sha256', $block, true ), '' === $bytes ? array() : str_split( $bytes, 1_048_576 ) ) ) );
}

function upload_begin( string $route, string $id, string $bytes, array $as, array $meta = array(), ?int $size = null ): array {
	$meta += array(
		'filename' => 'notes.txt',
		'uploadId' => $id,
		'digest'   => upload_digest( $bytes ),
	);
	$pairs = array_map( static fn ( string $name, string $value ): string => $name . ' ' . base64_encode( $value ), array_keys( $meta ), $meta );

	$answer = upload_send(
		'POST',
		"$route/tus",
		$as + array(
			'Tus-Resumable'   => '1.0.0',
			'Upload-Length'   => (string) ( $size ?? strlen( $bytes ) ),
			'Upload-Metadata' => implode( ',', $pairs ),
		)
	);
	upload_url( $route, $id, $answer['data']['id'] ?? null );

	return $answer;
}

/** The address of an upload's parts, which the site gave when it began. */
function upload_url( string $route, string $id, ?string $given = null ): string {
	static $known = array();
	if ( null !== $given ) {
		$known[ "$route $id" ] = $given;
	}

	return "$route/tus/" . ( $known[ "$route $id" ] ?? $id );
}

function upload_part_headers( array $as, int $offset, string $part ): array {
	return $as + array(
		'Tus-Resumable'   => '1.0.0',
		'Content-Type'    => 'application/offset+octet-stream',
		'Upload-Offset'   => (string) $offset,
		'Upload-Checksum' => 'sha256 ' . base64_encode( hash( 'sha256', $part, true ) ),
	);
}

function upload_part( string $route, string $id, int $offset, string $part, array $as, array $more = array(), string $method = 'PATCH' ): array {
	return upload_send( $method, upload_url( $route, $id ), $more + array( 'Idempotency-Key' => $id ) + upload_part_headers( $as, $offset, $part ), $part );
}

function upload_multipart( string $route, string $id, string $bytes, array $as ): array {
	return upload_send( 'POST', $route, $as + array( 'Idempotency-Key' => $id ), array( 'file' => new \CURLStringFile( $bytes, 'notes.txt', 'text/plain' ) ) );
}

$basic = static fn ( string $name ): array => array( 'Authorization' => 'Basic ' . base64_encode( $wp->appPassword( $name ) ) );
$alice = $basic( 'alice' );
$bob   = $basic( 'bob' );
$id    = static fn (): string => bin2hex( random_bytes( 16 ) );
$files = static fn ( string $name ): int => (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__files WHERE bucket = ?', array( $name ) );
$parts = static fn (): array => array_values( array_diff( @scandir( \SpacePress\Wp\WpFiles::parts_root() . '/.uploads' ) ?: array(), array( '.', '..' ) ) );
$brief = static fn ( array $answer ): array => array( $answer['status'], $answer['code'] ?? $answer['headers']['upload-offset'] ?? null );
$text  = 'The first part. The second part. The end.';

// ================================================================ one file, in parts

$can = upload_send( 'GET', 'files/docs/tus' );
check( 'the site says how large a part may be', 200 === $can['status'] && $can['data']['chunkBytes'] > 0 && $can['data']['chunkBytes'] <= 8_388_608, $can );
eq( 'an unknown bucket has no upload route', upload_send( 'GET', 'files/nope/tus' )['status'], 404 );

$one   = $id();
$begun = upload_begin( 'files/docs', $one, $text, $alice );
eq( 'an upload begins at byte 0', array( $begun['status'], $begun['data'], $begun['headers']['tus-resumable'], str_contains( $begun['headers']['location'], $one ) ), array( 201, array( 'id' => basename( $begun['headers']['location'] ), 'offset' => 0, 'size' => strlen( $text ), 'file' => null ), '1.0.0', false ) );
eq( 'a part moves the offset', $brief( upload_part( 'files/docs', $one, 0, substr( $text, 0, 16 ), $alice ) ), array( 204, '16' ) );
$stands = upload_send( 'HEAD', upload_url( 'files/docs', $one ), $alice + array( 'Tus-Resumable' => '1.0.0' ) );
eq( 'HEAD says where it stands', array( $stands['status'], $stands['headers']['upload-offset'], $stands['headers']['upload-length'], $stands['headers']['cache-control'] ), array( 200, '16', (string) strlen( $text ), 'private, no-store' ) );
eq( 'a part from another offset is refused and stores nothing', array( $brief( upload_part( 'files/docs', $one, 5, 'xx', $alice ) ), upload_begin( 'files/docs', $one, $text, $alice )['data']['offset'] ), array( array( 409, 'upload_offset_mismatch' ), 16 ) );
eq( 'a damaged part is refused and stores nothing', array( $brief( upload_part( 'files/docs', $one, 16, 'damaged', $alice, array( 'Upload-Checksum' => 'sha256 ' . base64_encode( hash( 'sha256', 'other', true ) ) ) ) ), upload_begin( 'files/docs', $one, $text, $alice )['data']['offset'] ), array( array( 460, 'upload_checksum_mismatch' ), 16 ) );
eq( 'a part past the end is refused', $brief( upload_part( 'files/docs', $one, 16, str_repeat( 'x', 100 ), $alice ) ), array( 422, 'invalid_input' ) );
eq( 'a host without PATCH takes POST with a method override', $brief( upload_part( 'files/docs', $one, 16, substr( $text, 16, 10 ), $alice, array( 'X-HTTP-Method-Override' => 'PATCH' ), 'POST' ) ), array( 204, '26' ) );
eq( 'nothing is stored before the last part', $files( 'docs' ), 0 );
$last = upload_part( 'files/docs', $one, 26, substr( $text, 26 ), $alice );
$file = $last['data']['file'];
eq( 'the last part answers the stored file', array( $last['status'], $file['filename'], $file['mime'], $file['size'], $file['sha256'], $file['ownerId'] ), array( 200, 'notes.txt', 'text/plain', strlen( $text ), hash( 'sha256', $text ), $wp->userId( 'alice' ) ) );
eq( 'its bytes are the file', Files::readBytes( 'docs', $file['id'] ), $text );
eq( 'its parts are gone', $parts(), array() );

// ================================================================ a lost answer

$again = upload_part( 'files/docs', $one, 26, substr( $text, 26 ), $alice );
$asked = upload_begin( 'files/docs', $one, $text, $alice );
eq( 'after a lost last answer the upload answers the same file', array( $asked['status'], $asked['data']['file']['id'], $files( 'docs' ) ), array( 201, $file['id'], 1 ) );
eq( 'the last part sent again moves nothing', array( $brief( $again ), $files( 'docs' ) ), array( array( 409, 'upload_offset_mismatch' ), 1 ) );
eq( 'the same id for another file is refused', $brief( upload_begin( 'files/docs', $one, 'Another file.', $alice ) ), array( 409, 'idempotency_mismatch' ) );

$whole = $id();
$first = upload_multipart( 'files/docs', $whole, $text, $alice );
$retry = upload_multipart( 'files/docs', $whole, $text, $alice );
$tus   = upload_begin( 'files/docs', $whole, $text, $alice );
eq( 'a whole file sent twice is stored once, and the parts route knows it', array( $first['status'], $retry['data']['id'], $tus['data']['file']['id'], $files( 'docs' ) ), array( 201, $first['data']['id'], $first['data']['id'], 2 ) );
$weak = array( upload_multipart( 'files/docs', 'retry-1', $text, $alice )['data']['id'], upload_multipart( 'files/docs', 'retry-1', $text, $alice )['data']['id'] );
check( 'a key anyone could guess is ignored, as before', $weak[0] !== $weak[1], $weak );
$wp->call( 'DELETE', "/files/docs/{$first['data']['id']}", as: 'admin' );
eq( 'an upload whose file was deleted does not store it again', array( $brief( upload_begin( 'files/docs', $whole, $text, $alice ) ), $brief( upload_multipart( 'files/docs', $whole, $text, $alice ) ) ), array( array( 410, 'upload_deleted' ), array( 410, 'upload_deleted' ) ) );

// ================================================================ the same upload with other bytes

$edited = $id();
upload_begin( 'files/docs', $edited, $text, $alice );
upload_part( 'files/docs', $edited, 0, substr( $text, 0, 16 ), $alice );
$changed = strtoupper( $text );
eq( 'a file edited since starts over', upload_begin( 'files/docs', $edited, $changed, $alice )['data']['offset'], 0 );
eq( 'and is stored as it is now', Files::readBytes( 'docs', upload_part( 'files/docs', $edited, 0, $changed, $alice )['data']['file']['id'] ), $changed );
$mixed = $id();
$count = $files( 'docs' );
upload_begin( 'files/docs', $mixed, $text, $alice );
upload_part( 'files/docs', $mixed, 0, substr( $text, 0, 16 ), $alice );
eq( 'bytes that do not match the digest are never stored', array( $brief( upload_part( 'files/docs', $mixed, 16, strtoupper( substr( $text, 16 ) ), $alice ) ), $files( 'docs' ), upload_begin( 'files/docs', $mixed, $text, $alice )['data']['offset'] ), array( array( 422, 'file_digest_mismatch' ), $count, 0 ) );

// ================================================================ one account, start to end

$count   = $files( 'docs' );
$account = $id();
[$cookie, $nonce] = $wp->browserSession( 'alice' );
$browser          = array( $cookie, $nonce, 'X-SpacePress-User' => (string) $wp->userId( 'alice' ) );
upload_begin( 'files/docs', $account, $text, $browser );
eq( 'a browser sends its first part', $brief( upload_part( 'files/docs', $account, 0, substr( $text, 0, 16 ), $browser ) ), array( 204, '16' ) );
[$other_cookie, $other_nonce] = $wp->browserSession( 'bob' );
$switched                     = array( $other_cookie, $other_nonce, 'X-SpacePress-User' => (string) $wp->userId( 'alice' ) );
eq( 'after another login the page is refused', $brief( upload_part( 'files/docs', $account, 16, substr( $text, 16 ), $switched ) ), array( 409, 'session_changed' ) );
eq(
	'and the other account, or nobody, cannot see, continue, finish or remove it',
	array(
		$brief( upload_begin( 'files/docs', $account, $text, $bob ) ),
		$brief( upload_part( 'files/docs', $account, 16, substr( $text, 16 ), $bob ) ),
		$brief( upload_part( 'files/docs', $account, 16, substr( $text, 16 ), array() ) ),
		$brief( upload_multipart( 'files/docs', $account, $text, $bob ) ),
		upload_send( 'DELETE', upload_url( 'files/docs', $account ), $bob + array( 'Tus-Resumable' => '1.0.0' ) )['status'],
		$files( 'docs' ),
	),
	array( array( 409, 'session_changed' ), array( 409, 'session_changed' ), array( 409, 'session_changed' ), array( 409, 'session_changed' ), 409, $count )
);
eq( 'its own account goes on', upload_part( 'files/docs', $account, 16, substr( $text, 16 ), $browser )['data']['file']['ownerId'], $wp->userId( 'alice' ) );

$guest = $id();
upload_begin( 'files/open', $guest, $text, array() );
upload_part( 'files/open', $guest, 0, substr( $text, 0, 16 ), array() );
$guests = upload_part( 'files/open', $guest, 16, substr( $text, 16 ), array() );
eq( 'someone signed out uploads where the bucket allows it', array( $guests['status'], $guests['data']['file']['ownerId'], $files( 'open' ) ), array( 200, null, 1 ) );
eq( 'and a login does not take that upload over', $brief( upload_begin( 'files/open', $guest, $text, $alice ) ), array( 409, 'session_changed' ) );
eq( 'an unknown or guessable upload id finds nothing', array( $brief( upload_part( 'files/open', $id(), 0, 'x', array() ) ), $brief( upload_part( 'files/open', '1', 0, 'x', array() ) ), $brief( upload_begin( 'files/open', 'short', 'x', array() ) ) ), array( array( 404, 'upload_not_found' ), array( 404, 'upload_not_found' ), array( 422, 'invalid_input' ) ) );
eq( 'the database holds no usable upload id', (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__uploads WHERE id = ?', array( $guest ) ), 0 );

// The address of the parts is in access logs: it says where the upload stands, and never gives the file.
$seen = upload_send( 'GET', upload_url( 'files/open', $guest ) );
eq( 'the address of an upload never gives its file away', array( $seen['status'], $seen['data']['offset'], $seen['data']['file'] ?? null ), array( 200, strlen( $text ), null ) );
$theirs = $id();
upload_begin( 'files/open', $theirs, $text, array() );
upload_part( 'files/open', $theirs, 0, substr( $text, 0, 16 ), array() );
$rest = strtoupper( substr( $text, 16 ) );
eq(
	'who knows only the address cannot finish or remove the upload of someone signed out',
	array(
		$brief( upload_send( 'PATCH', upload_url( 'files/open', $theirs ), upload_part_headers( array(), 16, $rest ), $rest ) ),
		$brief( upload_send( 'PATCH', upload_url( 'files/open', $theirs ), array( 'Idempotency-Key' => $id() ) + upload_part_headers( array(), 16, $rest ), $rest ) ),
		$brief( upload_send( 'DELETE', upload_url( 'files/open', $theirs ), array( 'Tus-Resumable' => '1.0.0' ) ) ),
		upload_begin( 'files/open', $theirs, $text, array() )['data']['offset'],
	),
	array( array( 403, 'forbidden' ), array( 403, 'forbidden' ), array( 403, 'forbidden' ), 16 )
);
eq( 'who began it can', upload_send( 'DELETE', upload_url( 'files/open', $theirs ), array( 'Tus-Resumable' => '1.0.0', 'Idempotency-Key' => $theirs ) )['status'], 204 );
$unnamed = static fn ( string $route, array $as ): array => upload_send( 'POST', "$route/tus", $as + array( 'Tus-Resumable' => '1.0.0', 'Upload-Length' => (string) strlen( $text ) ) );
$rows    = static fn (): int => (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__uploads' );
$before  = $rows();
$nobody  = $unnamed( 'files/open', array() );
eq( 'someone signed out names the upload, or could not continue it', array( $brief( $nobody ), str_contains( (string) $nobody['detail'], 'uploadId' ), $rows() - $before ), array( array( 400, 'invalid_input' ), true, 0 ) );
$mine = $unnamed( 'files/docs', $alice );
eq( 'an account needs no name for it', array( $mine['status'], upload_send( 'PATCH', "files/docs/tus/{$mine['data']['id']}", upload_part_headers( $alice, 0, $text ), $text )['data']['file']['size'] ?? null ), array( 201, strlen( $text ) ) );
$owned = $id();
upload_begin( 'files/docs', $owned, $text, $alice );
eq( 'an account proves whose upload it is without the secret', upload_send( 'PATCH', upload_url( 'files/docs', $owned ), upload_part_headers( $alice, 0, $text ), $text )['data']['file']['size'] ?? null, strlen( $text ) );
eq( 'nor does it begin the upload', array( $brief( upload_begin( 'files/open', basename( upload_url( 'files/open', $guest ) ), $text, array() ) ), upload_begin( 'files/open', $guest, $text, array() )['data']['file']['id'] ), array( array( 201, '0' ), $guests['data']['file']['id'] ) );
eq( 'an address belongs to its bucket', $brief( upload_send( 'GET', 'files/docs/tus/' . basename( upload_url( 'files/open', $guest ) ) ) ), array( 404, 'upload_not_found' ) );

// ================================================================ cancelling

$ended = $id();
upload_begin( 'files/docs', $ended, $text, $alice );
upload_part( 'files/docs', $ended, 0, substr( $text, 0, 16 ), $alice );
$count  = $files( 'docs' );
$cancel = static fn ( string $route, string $upload, array $as ): array => upload_send( 'DELETE', upload_url( $route, $upload ), $as + array( 'Tus-Resumable' => '1.0.0', 'Idempotency-Key' => $upload ) );
eq(
	'a whole file that arrives after its upload was cancelled is not stored',
	array( $cancel( 'files/docs', $ended, $alice )['status'], $brief( upload_part( 'files/docs', $ended, 16, substr( $text, 16 ), $alice ) ), $brief( upload_multipart( 'files/docs', $ended, $text, $alice ) ), $files( 'docs' ) - $count ),
	array( 204, array( 404, 'upload_not_found' ), array( 410, 'upload_cancelled' ), 0 )
);
$confirmation = $cancel( 'files/docs', $ended, $alice + array( 'Prefer' => 'return=representation' ) );
eq( 'a client can ask for confirmation that the upload stopped', array( $confirmation['status'], $confirmation['data']['cancelled'] ?? null ), array( 200, true ) );
eq( 'its visitor can begin it again', upload_begin( 'files/docs', $ended, $text, $alice )['data']['offset'], 0 );
$kept = upload_part( 'files/docs', $ended, 0, $text, $alice )['data']['file'];
$gone = $cancel( 'files/docs', $ended, $alice );
eq( 'cancelling a stored upload keeps the file, and answers it', array( $gone['status'], $gone['data']['file']['id'], Files::readBytes( 'docs', $kept['id'] ) ), array( 200, $kept['id'], $text ) );
eq( 'another account learns nothing by cancelling', $brief( $cancel( 'files/docs', $ended, $bob ) ), array( 409, 'session_changed' ) );

// ================================================================ files for an action

/** Uploads $bytes for an action's input, in parts or whole, and returns the answer. */
function upload_for( string $route, string $purpose, string $bytes, array $as, bool $whole = false, ?string $id = null ): array {
	$id    ??= bin2hex( random_bytes( 16 ) );
	$route .= '/attachment';
	if ( $whole ) {
		return upload_send( 'POST', $route, $as + array( 'Idempotency-Key' => $id ), array( 'for' => $purpose, 'file' => new \CURLStringFile( $bytes, 'notes.txt', 'text/plain' ) ) );
	}
	$begun = upload_begin( $route, $id, $bytes, $as, array( 'for' => $purpose ) );
	if ( 201 !== $begun['status'] || isset( $begun['data']['file'] ) ) {
		return $begun;
	}

	return upload_part( $route, $id, 0, $bytes, $as );
}
$run      = static fn ( string $name, array $input, array $as, array $more = array() ): array => upload_send( 'POST', "actions/$name", $as + $more + array( 'Content-Type' => 'application/json' ), (string) json_encode( $input ) );
$ref      = static fn ( array $answer ): string => ( $answer['data']['file'] ?? $answer['data'] )['ref'];
$file_id  = static fn ( array $answer ): int => ( $answer['data']['file'] ?? $answer['data'] )['id'];
$stale    = array( 422, 'invalid_file_ref' );
$upload = $id();
$route  = 'files/docs/attachment';
$begun  = upload_begin( $route, $upload, $text, $alice, array( 'for' => 'submit.attachment' ) );
$part   = upload_url( $route, $upload );
eq( 'the action upload has its own address', str_ends_with( $begun['headers']['location'], $part ), true );
eq( 'an ordinary bucket worker cannot finish an attachment', $brief( upload_send( 'PATCH', 'files/docs/tus/' . $begun['data']['id'], upload_part_headers( $alice, 0, $text ), $text ) ), array( 404, 'upload_not_found' ) );
eq( 'the same bytes reach the action input through its own route', upload_part( $route, $upload, 0, $text, $alice )['status'], 200 );
eq( 'an attachment needs a purpose, whole or in parts', array( $brief( upload_multipart( $route, $id(), $text, $alice ) ), $brief( upload_begin( $route, $id(), $text, $alice ) ) ), array( array( 422, 'invalid_input' ), array( 422, 'invalid_input' ) ) );
$attached = upload_for( 'files/docs', 'submit.attachment', $text, $alice );
$whole    = upload_for( 'files/docs', 'submit.items.photo', $text, $alice, true );
$ran      = $run( 'submit', array( 'attachment' => $ref( $attached ), 'items' => array( array( 'photo' => $ref( $whole ) ), array( 'photo' => null ) ) ), $alice );
eq( 'an action gets the ids of the files uploaded for it', array( $ran['status'], $ran['data']['attachment'] ?? null, $ran['data']['items'] ?? null ), array( 200, $file_id( $attached ), array( array( 'photo' => $file_id( $whole ) ), array( 'photo' => null ) ) ) );
check( 'an upload for nothing has no reference', ! isset( $kept['ref'] ), $kept );
eq( 'another account cannot use the reference, and nobody signed out can', array( $brief( $run( 'submit', array( 'attachment' => $ref( $attached ) ), $bob ) ), $brief( $run( 'submit', array( 'attachment' => $ref( $attached ) ), array() ) ) ), array( $stale, array( 401, 'unauthenticated' ) ) );
eq( 'nor can another input, or another action', array( $brief( $run( 'submit', array( 'second' => $ref( $attached ) ), $alice ) ), $brief( $run( 'report', array( 'attachment' => $ref( $attached ) ), $alice ) ) ), array( $stale, $stale ) );
$forged = array( (string) $file_id( $attached ), $file_id( $attached ), $kept['id'], 'notes.txt', substr( $ref( $attached ), 0, -1 ) . ( str_ends_with( $ref( $attached ), '0' ) ? '1' : '0' ), preg_replace( '/\A\d+/', (string) $kept['id'], $ref( $attached ) ) );
eq( 'a file id or a changed reference is refused, also for the file\'s own owner', array_map( static fn ( $value ): array => $brief( $run( 'submit', array( 'attachment' => $value ), $alice ) ), $forged ), array_fill( 0, count( $forged ), $stale ) );

$first_guest  = upload_for( 'files/open', 'report.attachment', 'from one visitor', array() );
$second_guest = upload_for( 'files/open', 'report.attachment', 'from another one', array(), true );
eq( 'a signed-out visitor attaches the file they uploaded', $run( 'report', array( 'attachment' => $ref( $first_guest ) ), array() )['data']['attachment'] ?? null, $file_id( $first_guest ) );
$swapped = preg_replace( '/\A\d+/', (string) $file_id( $second_guest ), $ref( $first_guest ) );
eq( 'but not another visitor\'s, by id or in their own reference', array( $brief( $run( 'report', array( 'attachment' => $file_id( $second_guest ) ), array() ) ), $brief( $run( 'report', array( 'attachment' => $swapped ), array() ) ) ), array( $stale, $stale ) );
eq( 'and an account cannot take over a signed-out visitor\'s reference', $brief( $run( 'report', array( 'attachment' => $ref( $first_guest ) ), $alice ) ), $stale );
eq( 'an f.file() input takes a file id as before', $run( 'pick', array( 'file' => $file_id( $second_guest ) ), array() )['data']['file'] ?? null, $file_id( $second_guest ) );

$count = $files( 'docs' );
eq(
	'an upload for an action the visitor may not run, an unknown input or another bucket is refused before any byte',
	array(
		$brief( upload_for( 'files/docs', 'editors.attachment', $text, $alice ) ),
		$brief( upload_for( 'files/docs', 'editors.attachment', $text, $alice, true ) ),
		$brief( upload_for( 'files/docs', 'submit.nothing', $text, $alice ) ),
		$brief( upload_for( 'files/docs', 'nothing.attachment', $text, $alice ) ),
		$brief( upload_for( 'files/open', 'submit.attachment', $text, $alice ) ),
		$brief( upload_for( 'files/open', 'pick.file', $text, $alice ) ),
		$brief( upload_send( 'POST', 'files/docs', $alice, array( 'for' => 'submit.attachment', 'file' => new \CURLStringFile( $text, 'notes.txt', 'text/plain' ) ) ) ),
		$files( 'docs' ) - $count,
	),
	array( array( 403, 'forbidden' ), array( 403, 'forbidden' ), array( 422, 'invalid_input' ), array( 422, 'invalid_input' ), array( 422, 'invalid_input' ), array( 422, 'invalid_input' ), array( 400, 'invalid_input' ), 0 )
);

// The answer to the upload was lost, or the action failed: the same upload answers the same reference.
$again = $id();
$one   = upload_for( 'files/docs', 'submit.attachment', $text, $alice, true, $again );
$two   = upload_for( 'files/docs', 'submit.attachment', $text, $alice, false, $again );
eq( 'a repeated upload has the same reference, and is stored once', array( $ref( $two ), $files( 'docs' ) - $count ), array( $ref( $one ), 1 ) );
eq( 'a finished upload gives no reference for another input', $brief( upload_for( 'files/docs', 'submit.second', $text, $alice, false, $again ) ), array( 409, 'idempotency_mismatch' ) );
$input = array( 'attachment' => $ref( $one ) );
eq( 'an action that failed runs with the same reference later', array( $brief( $run( 'submit', $input + array( 'title' => 'fail' ), $alice ) ), $run( 'submit', $input, $alice )['data']['attachment'] ?? null ), array( array( 503, 'down' ), $file_id( $one ) ) );
$keyed = array( 'Idempotency-Key' => 'submit-once' );
$done  = $run( 'submit', $input, $alice, $keyed );
$wp->call( 'DELETE', '/files/docs/' . $file_id( $one ), as: 'admin' );
eq( 'a recorded answer is repeated after the file was deleted, and a new call is refused', array( $run( 'submit', $input, $alice, $keyed )['data'], $brief( $run( 'submit', $input, $alice ) ) ), array( $done['data'], $stale ) );
$aged = upload_for( 'files/docs', 'submit.attachment', $text, $alice );
$wp->exec( 'UPDATE {prefix}sp__files SET createdAt = ? WHERE id = ?', array( '2020-01-01T00:00:00.000Z', $file_id( $aged ) ) );
eq( 'an old reference is refused', $brief( $run( 'submit', array( 'attachment' => $ref( $aged ) ), $alice ) ), $stale );
$moved = upload_for( 'files/docs', 'submit.attachment', $text, $alice );
$wp->exec( 'UPDATE {prefix}sp__files SET ownerId = ? WHERE id = ?', array( $wp->userId( 'bob' ), $file_id( $moved ) ) );
eq( 'so is one whose file now belongs to someone else', $brief( $run( 'submit', array( 'attachment' => $ref( $moved ) ), $alice ) ), $stale );
$form = upload_send( 'POST', 'actions/report', array( 'Content-Type' => 'application/x-www-form-urlencoded' ), http_build_query( array( '_sp_return' => '/', 'attachment' => $ref( $first_guest ) ) ) );
// A rejected form redirects too. Read the result the returning page receives from the flash.
parse_str( (string) parse_url( $form['headers']['location'], PHP_URL_QUERY ), $query );
[$cookie, $value]   = explode( '=', explode( ';', $form['headers']['set-cookie'] )[0], 2 );
$_GET['_flash']     = $query['_flash'];
$_COOKIE[ $cookie ] = $value;
$state              = \SpacePress\Render\Forms::state( 'report' )->p;
unset( $_GET['_flash'], $_COOKIE[ $cookie ] );
eq( 'a form passes the stored file id to its action', array( $form['status'], $state['error'], $state['result']->p['attachment'] ?? null ), array( 303, null, $file_id( $first_guest ) ) );

// ================================================================ rules, at the start and at the commit

eq( 'a role the bucket refuses cannot begin', $brief( upload_begin( 'files/docs', $id(), $text, $basic( 'sub' ) ) ), array( 403, 'forbidden' ) );
eq( 'a signed-out visitor cannot begin there', $brief( upload_begin( 'files/docs', $id(), $text, array() ) ), array( 401, 'unauthenticated' ) );
eq( 'a file over maxBytes is refused before any byte', $brief( upload_begin( 'files/docs', $id(), $text, $alice, size: 100_001 ) ), array( 413, 'payload_too_large' ) );
$png   = base64_decode( 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==' );
$image = $id();
upload_begin( 'files/docs', $image, $png, $alice );
eq( 'a wrong type is refused after its first part', array( $brief( upload_part( 'files/docs', $image, 0, substr( $png, 0, 40 ), $alice ) ), $parts() ), array( array( 422, 'invalid_input' ), array() ) );

$count   = $files( 'docs' );
$demoted = $id();
upload_begin( 'files/docs', $demoted, $text, $alice );
upload_part( 'files/docs', $demoted, 0, substr( $text, 0, 16 ), $alice );
get_userdata( $wp->userId( 'alice' ) )->set_role( 'subscriber' );
eq( 'cancelling a completed upload checks current permission before returning the file', $brief( $cancel( 'files/docs', $ended, $alice ) ), array( 403, 'forbidden' ) );
eq( 'a permission withdrawn meanwhile stops the upload', array( $brief( upload_part( 'files/docs', $demoted, 16, substr( $text, 16 ), $alice ) ), $files( 'docs' ) ), array( array( 403, 'forbidden' ), $count ) );
get_userdata( $wp->userId( 'alice' ) )->set_role( 'author' );
eq( 'and given back lets it finish', upload_part( 'files/docs', $demoted, 16, substr( $text, 16 ), $alice )['status'], 200 );

eq( 'a file over the bucket quota is refused at the start', $brief( upload_begin( 'files/small', $id(), $text, $alice ) ), array( 413, 'quota_exceeded' ) );
$twenty = str_repeat( 'q', 20 );
$quota  = $id();
upload_begin( 'files/small', $quota, $twenty, $alice );
upload_part( 'files/small', $quota, 0, substr( $twenty, 0, 15 ), $alice );
eq( "parts someone left do not block another person's upload", array( upload_begin( 'files/small', $id(), $twenty, $bob )['status'], $brief( upload_begin( 'files/small', $id(), str_repeat( 'q', 31 ), $bob ) ) ), array( 201, array( 413, 'quota_exceeded' ) ) );
upload_multipart( 'files/small', $id(), str_repeat( 'w', 12 ), $bob );
eq( 'a quota filled meanwhile stops the upload', array( $brief( upload_part( 'files/small', $quota, 15, substr( $twenty, 15 ), $alice ) ), $files( 'small' ) ), array( array( 413, 'quota_exceeded' ), 1 ) );
upload_send( 'DELETE', upload_url( 'files/small', $quota ), $alice + array( 'Tus-Resumable' => '1.0.0' ) );
eq( 'DELETE forgets an unfinished upload', array( $brief( upload_part( 'files/small', $quota, 15, 'qqqqq', $alice ) ), $parts() ), array( array( 404, 'upload_not_found' ), array() ) );

$waiting = $id();
upload_begin( 'files/docs', $waiting, $text, $alice );
upload_part( 'files/docs', $waiting, 0, substr( $text, 0, 30 ), $alice );
update_option( 'sp_test_space_quota', (string) ( Files::storage()->usedBytes( null ) + 60 ) );
eq( "nor do they in another bucket under the space's quota", array( upload_begin( 'files/other', $id(), $text, $bob )['status'], $brief( upload_begin( 'files/other', $id(), str_repeat( 'q', 61 ), $bob ) ) ), array( 201, array( 413, 'quota_exceeded' ) ) );
delete_option( 'sp_test_space_quota' );
update_option( 'sp_test_partial_bytes', '200' );
eq( 'one visitor cannot fill the site with unfinished parts', $brief( upload_begin( 'files/other', $id(), $text, $alice ) ), array( 429, 'too_many_uploads' ) );
eq( 'while others still upload', upload_begin( 'files/other', $id(), $text, $bob )['status'], 201 );
// Signed-out visitors share half of the room among themselves.
$sixty = str_repeat( 's', 60 );
$from  = static fn ( string $address ): array => array( 'X-Test-Address' => $address );
$wp->exec( 'DELETE FROM {prefix}sp__uploads WHERE resultId IS NULL' );
$codes = array();
foreach ( array( '10.1.0.1', '10.1.0.2', '10.1.0.3', '10.1.0.4' ) as $address ) {
	$one_of = $id();
	$begun  = upload_begin( 'files/open', $one_of, $sixty, $from( $address ) );
	$codes[] = 201 === $begun['status'] ? upload_part( 'files/open', $one_of, 0, substr( $sixty, 0, 49 ), $from( $address ) )['status'] : $begun['status'];
}
eq( 'signed-out visitors cannot take the room of people with an account', array( $codes, upload_begin( 'files/docs', $id(), $sixty, $alice )['status'], upload_begin( 'media', $id(), $sixty, $alice, array( 'filename' => 'a.png' ) )['status'] ), array( array( 204, 429, 429, 429 ), 201, 201 ) );
$wp->exec( 'DELETE FROM {prefix}sp__uploads WHERE resultId IS NULL' );
add_role( 'sp_guest', 'Guest', array( 'read' => true ) );
$wp->addUser( 'gail', 'sp_guest' );
$gail = $wp->browserSession( 'gail' );
$hers = $id();
upload_begin( 'files/open', $hers, $sixty, $gail );
eq( 'guests share that half with them', array( upload_part( 'files/open', $hers, 0, substr( $sixty, 0, 49 ), $gail )['status'], $brief( upload_begin( 'files/open', $id(), $sixty, $from( '10.1.0.9' ) ) ), upload_begin( 'files/docs', $id(), $sixty, $alice )['status'] ), array( 204, array( 429, 'too_many_uploads' ), 201 ) );
// The site's room holds for everyone together, whoever comes first. All begin before a byte is there.
$people = array( $alice, $bob, $basic( 'sub' ) );
$others = array( $from( '10.1.0.5' ), $from( '10.1.0.6' ) );
$held   = static fn (): int => (int) $wp->scalar( 'SELECT COALESCE(SUM(received), 0) FROM {prefix}sp__uploads WHERE resultId IS NULL' );
$fill   = static function ( array $order ) use ( $wp, $id, $held ): array {
	$wp->exec( 'DELETE FROM {prefix}sp__uploads WHERE resultId IS NULL' );
	$bytes = str_repeat( 'm', 46 );
	$begun = array();
	foreach ( $order as $as ) {
		$upload = $id();
		upload_begin( 'files/open', $upload, $bytes, $as );
		$begun[] = array( $upload, $as );
	}
	$codes = array_map( static fn ( array $one ): int => upload_part( 'files/open', $one[0], 0, substr( $bytes, 0, 45 ), $one[1] )['status'], $begun );

	return array( $codes, $held() );
};
eq( 'visitors get no more than what people with an account left of the site', $fill( array( ...$people, ...$others ) ), array( array( 204, 204, 204, 204, 429 ), 180 ) );
eq( 'and people with an account no more than what visitors left', $fill( array( ...$others, ...$people ) ), array( array( 204, 204, 204, 204, 429 ), 180 ) );
$wp->exec( 'DELETE FROM {prefix}sp__uploads WHERE resultId IS NULL' );
$alone = static fn ( int $size, array $as ): int => upload_begin( 'files/open', $id(), 'x', $as, size: $size )['status'];
eq( "one file alone may pass a visitor's share, never the visitors' half or the site's room", array( $alone( 100, $others[0] ), $alone( 101, $others[0] ), $alone( 200, $alice ), $alone( 201, $alice ) ), array( 201, 429, 201, 429 ) );
delete_option( 'sp_test_partial_bytes' );
$wp->exec( 'DELETE FROM {prefix}sp__uploads WHERE resultId IS NULL' );
$empties = static function ( string $label, int $count, int $expires ) use ( $wp ): void {
	for ( $i = 0; $i < $count; $i += 100 ) {
		$rows = implode( ' UNION ALL ', array_fill( 0, 100, "SELECT ? AS id, ? AS e" ) );
		$give = array();
		for ( $n = $i; $n < $i + 100; $n++ ) {
			array_push( $give, hash( 'sha256', "$label $n" ), time() + $expires );
		}
		$wp->exec( "INSERT INTO {prefix}sp__uploads (id, app, target, userId, visitor, open, spec, size, received, expiresAt) SELECT n.id, u.app, u.target, 0, u.visitor, 1, '{}', 41, 0, n.e FROM ($rows) n JOIN (SELECT * FROM {prefix}sp__uploads WHERE userId = 0 AND resultId IS NOT NULL LIMIT 1) u ON 1 = 1", $give );
	}
};
$empty = static fn (): int => (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__uploads WHERE resultId IS NULL AND received = 0' );
$empties( 'live', 1900, 3500 );
$empties( 'expired', 100, -100 );
eq( 'uploads without bytes do not block the next person at their address, and expired ones are forgotten', array( $empty(), upload_begin( 'files/open', $id(), $text, array() )['status'], $empty() < 2000 ), array( 2000, 201, true ) );
$going = $id();
upload_begin( 'files/open', $going, $text, array() );
$empties( 'more', 100, 3500 );
eq( 'they have a limit of their own, which stops neither a begun upload nor another address', array( $brief( upload_begin( 'files/open', $id(), $text, array() ) ), upload_part( 'files/open', $going, 0, substr( $text, 0, 16 ), array() )['status'], upload_begin( 'files/open', $id(), $text, $from( '10.1.0.8' ) )['status'] ), array( array( 429, 'too_many_uploads' ), 204, 201 ) );
$wp->exec( 'DELETE FROM {prefix}sp__uploads WHERE resultId IS NULL' );

$timed   = $id();
$begun   = strtotime( upload_begin( 'files/docs', $timed, $text, $alice )['headers']['upload-expires'] ) - time();
$started = strtotime( upload_part( 'files/docs', $timed, 0, substr( $text, 0, 16 ), $alice )['headers']['upload-expires'] ) - time();
check( 'an upload without bytes is kept for an hour, one with bytes for a day', abs( $begun - 3600 ) < 30 && abs( $started - 86_400 ) < 30, array( $begun, $started ) );
eq( 'a row keeps only short names', array( $brief( upload_begin( 'files/docs', $id(), $text, $alice, array( 'filename' => str_repeat( "\x01", 4000 ) ) ) ), upload_begin( 'files/docs', $id(), $text, $alice, array( 'filename' => str_repeat( '猫', 200 ) . '.txt' ) )['status'] ), array( array( 400, 'invalid_input' ), 201 ) );
// PHP drops a body over post_max_size whole. Its warning goes to the log, as on a real site.
$quiet = sys_get_temp_dir() . '/sp-quiet-' . bin2hex( random_bytes( 6 ) );
mkdir( $quiet );
file_put_contents( "$quiet/quiet.ini", "display_startup_errors=0\ndisplay_errors=0\n" );
$wp->stopServer();
putenv( "PHP_INI_SCAN_DIR=:$quiet" );
$wp->startServer( 4 );
$huge = str_repeat( 'h', wp_convert_hr_to_bytes( (string) ini_get( 'post_max_size' ) ) + 1000 );
eq( 'a whole file over post_max_size is refused as too large', array( $brief( upload_multipart( 'files/docs', $id(), $huge, $alice ) ), $brief( upload_multipart( 'media', $id(), $huge, $alice ) ) ), array( array( 413, 'payload_too_large' ), array( 413, 'payload_too_large' ) ) );
unset( $huge );
putenv( 'PHP_INI_SCAN_DIR' );
unlink( "$quiet/quiet.ini" );
rmdir( $quiet );
$wp->stopServer();
$wp->startServer( 4 );
$wp->exec( 'DELETE FROM {prefix}sp__uploads WHERE resultId IS NULL' );

// ================================================================ workers at the same time

/** @param list<\CurlHandle> $requests @return list<array> */
$together = static function ( array $requests ): array {
	$multi = curl_multi_init();
	foreach ( $requests as $request ) {
		curl_multi_add_handle( $multi, $request );
	}
	do {
		curl_multi_exec( $multi, $running );
		curl_multi_select( $multi, 1.0 );
	} while ( $running > 0 );

	return array_map( static fn ( \CurlHandle $request ): array => upload_answer( $request, (string) curl_multi_getcontent( $request ) ), $requests );
};
$count = $files( 'docs' );
$race  = $id();
$long  = str_repeat( 'abcdefghij', 5_000 );
upload_begin( 'files/docs', $race, $long, $alice );
$half    = substr( $long, 0, 25_000 );
$answers = $together( array_map( static fn () => upload_request( 'PATCH', upload_url( 'files/docs', $race ), upload_part_headers( $alice, 0, $half ), $half ), range( 1, 4 ) ) );
$codes   = array_column( $answers, 'status' );
sort( $codes );
eq( 'of four workers with the same part one writes it', array( $codes, upload_begin( 'files/docs', $race, $long, $alice )['data']['offset'] ), array( array( 204, 409, 409, 409 ), 25_000 ) );
$rest    = substr( $long, 25_000 );
$answers = $together( array_map( static fn () => upload_request( 'PATCH', upload_url( 'files/docs', $race ), upload_part_headers( $alice, 25_000, $rest ), $rest ), range( 1, 4 ) ) );
$codes   = array_column( $answers, 'status' );
sort( $codes );
$result = upload_begin( 'files/docs', $race, $long, $alice )['data']['file']['id'];
eq( 'of four workers with the last part one stores the file', array( $codes, $files( 'docs' ) - $count, hash( 'sha256', Files::readBytes( 'docs', $result ) ) ), array( array( 200, 409, 409, 409 ), 1, hash( 'sha256', $long ) ) );
$count   = $files( 'docs' );
$same    = $id();
$answers = $together( array_map( static fn () => upload_request( 'POST', 'files/docs', $alice + array( 'Idempotency-Key' => $same ), array( 'file' => new \CURLStringFile( $text, 'notes.txt', 'text/plain' ) ) ), range( 1, 4 ) ) );
eq( 'a whole file sent four times at once is stored once', array( array_unique( array_column( $answers, 'status' ) ), count( array_unique( array_column( array_column( $answers, 'data' ), 'id' ) ) ), $files( 'docs' ) - $count ), array( array( 201 ), 1, 1 ) );

// ================================================================ expiry

$old  = $id();
upload_begin( 'files/docs', $old, $text, $alice );
upload_part( 'files/docs', $old, 0, substr( $text, 0, 16 ), $alice );
$row  = static fn ( string $upload ): string => basename( upload_url( 'files/docs', $upload ) );
$age  = static fn ( string $upload, int $seconds ) => $wp->exec( 'UPDATE {prefix}sp__uploads SET expiresAt = expiresAt - ? WHERE id = ?', array( $seconds, $row( $upload ) ) );
$here = static fn ( string $upload ): bool => in_array( $row( $upload ), $parts(), true );
$age( $old, 86_000 );
ResumableUpload::sweep();
check( 'parts written to within a day stay', $here( $old ) );
$age( $old, 500 );
eq( 'after a day the upload cannot continue', $brief( upload_part( 'files/docs', $old, 16, substr( $text, 16 ), $alice ) ), array( 404, 'upload_not_found' ) );
$stored = $files( 'docs' );
$age( $race, 604_900 );
upload_begin( 'files/docs', $id(), $text, $alice );
eq( 'the next upload removes expired parts and old records, and no stored file', array( $here( $old ), $brief( upload_part( 'files/docs', $race, 0, 'x', $alice ) ), $files( 'docs' ), strlen( Files::readBytes( 'docs', $result ) ) ), array( false, array( 404, 'upload_not_found' ), $stored, 50_000 ) );

// Finished records are cheap and many. They never keep expired bytes on the disk.
$late = $id();
upload_begin( 'files/docs', $late, $text, $alice );
upload_part( 'files/docs', $late, 0, substr( $text, 0, 16 ), $alice );
$age( $late, 86_500 );
for ( $i = 0; $i < 120; $i++ ) {
	$wp->exec( "INSERT INTO {prefix}sp__uploads (id, app, target, userId, visitor, open, spec, size, received, resultId, expiresAt) VALUES (?, 'uploads', '', 1, '', 0, '{}', 1, 1, 1, ?)", array( hash( 'sha256', "done $i" ), time() - 95_200 ) );
}
$records = static fn (): int => (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__uploads WHERE expiresAt < ?', array( time() ) );
upload_multipart( 'files/docs', $id(), 'small', $alice );
eq( 'a small upload cleans up too, expired parts first', array( $here( $late ), $records() < 120 ), array( false, true ) );
$left = $records();
do_action( \SpacePress\Wp\Jobs\ActionSchedulerQueue::MAINTAIN );
eq( 'the hourly run clears the rest at once', array( $left > 50, $records() ), array( true, 0 ) );

// Without the directory the bytes are in, only what has none may be forgotten.
$away = $id();
upload_begin( 'files/docs', $away, $text, $alice );
upload_part( 'files/docs', $away, 0, substr( $text, 0, 16 ), $alice );
$age( $away, 86_500 );
$proof = get_option( \SpacePress\Wp\WpFiles::OK );
update_option( \SpacePress\Wp\WpFiles::OK, '0' );
ResumableUpload::sweep();
eq( 'without it the site says that it takes only whole files', upload_send( 'GET', 'files/docs/tus' )['data'], array( 'chunkBytes' => 0 ) );
update_option( \SpacePress\Wp\WpFiles::OK, $proof );
$kept = $here( $away );
ResumableUpload::sweep();
eq( 'parts outlive a while without their directory, and go afterwards', array( $kept, $here( $away ) ), array( true, false ) );

// Bytes that can't be removed, or not even looked for, are tried again. Meanwhile their upload is over.
foreach ( array( 0500, 0000 ) as $mode ) {
	$wp->exec( 'DELETE FROM {prefix}sp__uploads WHERE resultId IS NULL' );
	$both = array( $id(), $id() );
	foreach ( $both as $one ) {
		upload_begin( 'files/docs', $one, $text, $alice );
		upload_part( 'files/docs', $one, 0, substr( $text, 0, 16 ), $alice );
	}
	[$cancelled, $expired] = $both;
	$age( $expired, 86_500 );
	$directory = \SpacePress\Wp\WpFiles::parts_root() . '/.uploads';
	chmod( $directory, $mode );
	$answer = $cancel( 'files/docs', $cancelled, $alice )['status'];
	$count  = $files( 'docs' );
	$late   = $brief( upload_multipart( 'files/docs', $cancelled, $text, $alice ) );
	ResumableUpload::sweep();
	$again = $brief( upload_begin( 'files/docs', $expired, $text, $alice ) );
	chmod( $directory, 0700 );
	eq( 'the same upload cannot start over them', array( $again, (int) $wp->scalar( 'SELECT received FROM {prefix}sp__uploads WHERE id = ?', array( $row( $expired ) ) ) ), array( array( 503, 'uploads_unavailable' ), 16 ) );
	eq( sprintf( 'with mode %04o the parts stay for now', $mode ), array( $answer, array_map( $here, $both ) ), array( 204, array( true, true ) ) );
	foreach ( $both as $one ) {
		eq( 'but nobody continues them', array( upload_send( 'GET', upload_url( 'files/docs', $one ), $alice )['status'], $brief( upload_part( 'files/docs', $one, 16, substr( $text, 16 ), $alice ) ) ), array( 404, array( 404, 'upload_not_found' ) ) );
	}
	update_option( 'sp_test_partial_bytes', '200' );
	eq( 'they take no room from the next upload, which removes them', array( upload_begin( 'files/docs', $id(), $text, $alice )['status'], array_map( $here, $both ), $records() ), array( 201, array( false, false ), 0 ) );
	delete_option( 'sp_test_partial_bytes' );
	eq(
		'a late whole file is refused both while cleanup is blocked and after it succeeds',
		array( $late, $brief( upload_multipart( 'files/docs', $cancelled, $text, $alice ) ), $files( 'docs' ) - $count ),
		array( array( 410, 'upload_cancelled' ), array( 410, 'upload_cancelled' ), 0 )
	);
}

$killed = $id();
upload_begin( 'files/docs', $killed, $text, $alice );
upload_part( 'files/docs', $killed, 0, substr( $text, 0, 16 ), $alice );
update_option( 'sp_test_kill', '1' );
upload_part( 'files/docs', $killed, 16, substr( $text, 16 ), $alice );
delete_option( 'sp_test_kill' );
$left = count( array_filter( $parts(), static fn ( string $name ): bool => str_starts_with( $name, $row( $killed ) ) ) );
$wp->stopServer();
$wp->startServer( 4 );
$age( $killed, 86_500 );
ResumableUpload::sweep();
eq( 'a worker killed while storing leaves nothing behind', array( $left, array_filter( $parts(), static fn ( string $name ): bool => str_starts_with( $name, $row( $killed ) ) ) ), array( 2, array() ) );
eq( 'an expired upload starts over', upload_begin( 'files/docs', $old, $text, $alice )['data']['offset'], 0 );

// ================================================================ the media library

$canvas = imagecreatetruecolor( 40, 30 );
ob_start();
imagepng( $canvas );
$picture = (string) ob_get_clean();
$media   = $id();
$count   = count( get_posts( array( 'post_type' => 'attachment', 'post_status' => 'inherit', 'numberposts' => -1 ) ) );
$library = static function (): int {
	wp_cache_flush();

	return count( get_posts( array( 'post_type' => 'attachment', 'post_status' => 'inherit', 'numberposts' => -1 ) ) );
};
$name = array(
	'filename' => 'Harbour at dusk.png',
	'alt'      => 'A "quiet" harbour',
	'title'    => " The <b>\"old\"</b>\n harbour ",
);
eq( 'media begins', upload_begin( 'media', $media, $picture, $alice, $name )['status'], 201 );
upload_part( 'media', $media, 0, substr( $picture, 0, 50 ), $alice );
update_option( 'sp_test_media_fails', '1' );
$broken = upload_part( 'media', $media, 50, substr( $picture, 50 ), $alice );
delete_option( 'sp_test_media_fails' );
eq( 'a commit that fails stores nothing and keeps the parts', array( $broken['status'] >= 500, $library(), upload_begin( 'media', $media, $picture, $alice, $name )['data']['offset'] ), array( true, $count, 50 ) );
update_option( 'sp_test_media_refused', '1' );
$parted  = $id();
upload_begin( 'media', $parted, $picture, $alice, array( 'filename' => 'virus.png' ) );
$refused = upload_part( 'media', $parted, 0, $picture, $alice );
delete_option( 'sp_test_media_refused' );
eq( 'a plugin that checks uploads sees and refuses a file sent in parts', array( $brief( $refused ), $refused['detail'], $library() ), array( array( 422, 'invalid_input' ), 'Refused by a plugin: virus.png image/png ' . strlen( $picture ) . ' ' . strlen( $picture ), $count ) );
// A host without hard links keeps the parts too.
$ini = sys_get_temp_dir() . '/sp-no-links-' . bin2hex( random_bytes( 6 ) );
mkdir( $ini );
file_put_contents( "$ini/links.ini", "disable_functions=link\n" );
$wp->stopServer();
putenv( "PHP_INI_SCAN_DIR=:$ini" );
$wp->startServer( 4 );
update_option( 'sp_test_media_fails', '1' );
$broken = upload_part( 'media', $media, 50, substr( $picture, 50 ), $alice );
delete_option( 'sp_test_media_fails' );
eq( 'without hard links a commit that fails keeps the parts', array( $broken['status'] >= 500, upload_begin( 'media', $media, $picture, $alice, $name )['data']['offset'] ), array( true, 50 ) );
update_option( 'sp_test_media_renamed', '1' );
$twice = $id();
upload_begin( 'media', $twice, $picture, $alice, array( 'filename' => 'pic.png' ) );
$once = upload_part( 'media', $twice, 0, $picture, $alice )['data']['file'];
delete_option( 'sp_test_media_renamed' );
eq( 'a plugin on both upload filters runs once for one file, as it does for a multipart one', basename( (string) get_attached_file( $once['id'] ) ), 'x-pic.png' );
wp_delete_attachment( $once['id'], true );
$done = upload_part( 'media', $media, 50, substr( $picture, 50 ), $alice );
$item = $done['data']['file'];
eq( 'the last part answers the media item', array( $done['status'], $item['mime'], $item['width'], $item['height'], $item['alt'], $library() - $count ), array( 200, 'image/png', 40, 30, 'A "quiet" harbour', 1 ) );
eq( 'it is the item GET /media answers', upload_send( 'GET', "media/{$item['id']}", $alice )['data'], $item );
eq( 'it has the title it was sent with, as one line of plain text', get_post( $item['id'] )->post_title, 'The "old" harbour' );
eq( 'its file has the name it came with', basename( (string) get_attached_file( $item['id'] ) ), 'Harbour-at-dusk.png' );
// On a network the limit includes the remaining space, which the stored file has used up.
update_option( 'sp_test_upload_limit', '1' );
eq( 'a stored upload is answered although no such file fits any more', array( upload_begin( 'media', $media, $picture, $alice, $name )['data']['file']['id'], upload_begin( 'media', $id(), $picture, $alice, $name )['code'] ), array( $item['id'], 'payload_too_large' ) );
delete_option( 'sp_test_upload_limit' );
putenv( 'PHP_INI_SCAN_DIR' );
array_map( 'unlink', glob( "$ini/*" ) );
rmdir( $ini );
$wp->stopServer();
$wp->startServer( 4 );
$sent = static fn ( string $key ): array => upload_send( 'POST', 'media', $alice + array( 'Idempotency-Key' => $key ), array( 'file' => new \CURLStringFile( $picture, 'twice.png', 'image/png' ) ) );
$key  = $id();
$two  = array( $sent( $key ), $sent( $key ) );
eq( 'a whole picture sent twice is stored once', array( $two[0]['status'], $two[1]['data'], $library() - $count ), array( 201, $two[0]['data'], 2 ) );
eq( 'media keeps the limit and types WordPress has', array( $brief( upload_begin( 'media', $id(), 'x', $alice, array( 'filename' => 'a.png' ), 1_000_000_000_000 ) ), $brief( upload_begin( 'media', $id(), 'x', $alice, array( 'filename' => 'a.php' ) ) ), $brief( upload_begin( 'media', $id(), 'x', $basic( 'sub' ), array( 'filename' => 'a.png' ) ) ) ), array( array( 413, 'payload_too_large' ), array( 422, 'invalid_input' ), array( 403, 'forbidden' ) ) );
$titled = upload_send( 'POST', 'media', $alice, array( 'title' => $name['title'], 'file' => new \CURLStringFile( $picture, 'whole.png', 'image/png' ) ) );
eq( 'a picture sent whole gets the same title', array( $titled['status'], get_post( $titled['data']['id'] )->post_title ), array( 201, 'The "old" harbour' ) );
$fake = $id();
upload_begin( 'media', $fake, $text, $alice, array( 'filename' => 'fake.png' ) );
eq( 'a file that is not what its name says is refused', $brief( upload_part( 'media', $fake, 0, $text, $alice ) ), array( 422, 'invalid_input' ) );

finish( 'files_resumable' );
