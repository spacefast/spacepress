<?php

declare(strict_types=1);

/*
 * Private file buckets on WordPress (phase 2 §7.2), in-process through App::handle (tests/php/wp.php):
 * accept/maxBytes, the owner rule, signed download URLs, `file` columns, rollback. The site's php -S
 * answers the private-files probe (the router denies /wp-content/uploads/spacepress-private/, as the
 * .htaccess does under Apache), so uploads are open.
 */

use SpacePress\App;
use SpacePress\Media\Files;
use SpacePress\Media\LocalBlobs;
use SpacePress\Wp\WpFiles;

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$schema = array(
	'name'        => 'talks',
	'app'         => array(
		'hasPrebuilt' => false,
		'routes'      => array(
			array(
				'id'      => '/downloads',
				'pattern' => '/downloads/:id/:sha256/:filename',
				'handler' => 'app/downloads/route.ts',
			),
		),
		'files'       => array(
			'app/downloads/route.ts' => array(
				'methods'      => array( 'GET' => 'route__shared' ),
				'handlerGuard' => array( 'role' => 'anyone' ),
			),
		),
		'routeIndex'  => array( 'literal' => array(), 'dynamic' => array( 0 ) ),
	),
	'files'       => array(
		'decks'  => array(
			'accept'   => array( 'application/pdf', 'text/*' ),
			'maxBytes' => 64,
			'access'   => array(
				'read'   => array( 'owner' => true ),
				'create' => array( 'role' => 'author' ),
				'delete' => array( 'owner' => true ),
			),
		),
		'shared' => array(
			'accept'   => array( 'text/plain' ),
			'maxBytes' => 64,
			'access'   => array(
				'read'   => array( 'role' => 'anyone' ),
				'create' => array( 'role' => 'authenticated' ),
				'delete' => array( 'role' => 'editor' ),
			),
		),
	),
	'collections' => array(
		'talks' => array(
			'primaryKey' => 'id',
			'columns'    => array(
				'id'     => array(
					'type'          => 'integer',
					'primaryKey'    => true,
					'autoIncrement' => true,
					'notNull'       => true,
				),
				'title'  => array(
					'type'    => 'text',
					'notNull' => true,
				),
				'deck'   => array(
					'type'   => 'file',
					'bucket' => 'decks',
				),
				'backup' => array(
					'type'   => 'file',
					'bucket' => 'decks',
				),
				'extra'  => array(
					'type'   => 'group',
					'fields' => array(
						'handout' => array(
							'type'   => 'file',
							'bucket' => 'decks',
						),
					),
				),
			),
			'relations'  => array(),
			'hooks'      => array(
				'beforeCreate' => 'talks__beforeCreate',
				'beforeUpdate' => 'talks__beforeUpdate',
			),
			'access'     => array(
				'read'   => array( 'role' => 'anyone' ),
				'create' => array( 'role' => 'author' ),
				'update' => array( 'role' => 'author' ),
				'delete' => array( 'role' => 'author' ),
			),
			'api'        => array(
				'list'   => true,
				'get'    => true,
				'create' => true,
				'update' => true,
				'delete' => true,
			),
			'revisions'  => true,
		),
	),
);
$with = static fn ( array $spec, array $columns = array() ): array => array(
	'hooks'   => array(),
	'columns' => array_intersect_key( $schema['collections']['talks']['columns'], array_flip( array( 'id', 'title', 'deck' ) ) ) + $columns,
) + $spec + $schema['collections']['talks'];
$deck = $schema['collections']['talks']['columns']['deck'];
// A post kind, whose restore also meets the edit lock.
$schema['collections']['briefs'] = $with( array( 'editor' => true ), array( 'cover' => $deck ) );
// Kinds with no file that a restore takes.
$schema['collections']['archives'] = $with( array( 'api' => array( 'update' => false ) + $schema['collections']['talks']['api'] ) );
$schema['collections']['plain']    = $with( array( 'revisions' => false ) );
$schema['collections']['sealed']   = array( 'columns' => array( 'deck' => array( 'hidden' => true ) + $deck, 'cover' => array( 'readOnly' => true ) + $deck ) + $with( array() )['columns'] ) + $with( array() );
// An app that already has an action of the name keeps it.
$schema['collections']['notes']         = $with( array() );
$schema['actions']['notesRestoreFile'] = array(
	'input'   => array(),
	'access'  => array( 'role' => 'anyone' ),
	'handler' => 'action__notesRestoreFile',
);
// A before-hook that swaps in a file id: the column check must see the final value.
$functions = <<<'PHP'
<?php
namespace SpacePressApp;
function route__shared(\SpacePress\JsObject $request): \SpacePress\JsObject
{
    // An ordinary whole-page buffer must neither capture this download nor prefix it with HTML.
    ob_start();
    echo 'stray output';
    $params = $request->p['params']->p;
    return new \SpacePress\JsObject(['download' => new \SpacePress\JsObject([
        'bucket' => 'shared',
        'fileId' => (int) $params['id'],
        'filename' => $params['filename'],
        'sha256' => $params['sha256'],
        'size' => 8,
    ])]);
}
function action__notesRestoreFile(): string
{
    return 'the app\'s own';
}
function route__download(\SpacePress\JsObject $request): \SpacePress\JsObject
{
    return new \SpacePress\JsObject(json_decode($request->p['body'], true, 512, JSON_THROW_ON_ERROR));
}
function talks__beforeCreate(\SpacePress\JsObject $ctx): \SpacePress\JsObject
{
    $data = $ctx->p['data'];
    return ($data->p['title'] ?? '') === 'hooked' ? new \SpacePress\JsObject(['deck' => 999999] + $data->p) : $data;
}
/** A hook that pins the deck: deleting the file must not leave it dangling. */
function talks__beforeUpdate(\SpacePress\JsObject $ctx): \SpacePress\JsObject
{
    $patch = $ctx->p['patch'];
    $existing = $ctx->p['existing'];
    // 'pinned' keeps deck on every update; 'restore' puts deck back while backup is being nulled.
    return match (true) {
        $existing->p['title'] === 'pinned' => new \SpacePress\JsObject(['deck' => $existing->p['deck']] + $patch->p),
        $existing->p['title'] === 'restore' && array_key_exists('backup', $patch->p) => new \SpacePress\JsObject(['deck' => $existing->p['backup']] + $patch->p),
        default => $patch,
    };
}
PHP;

$wp  = wpSite(
	'files',
	array(
		'schema'    => $schema,
		'functions' => $functions,
		'users'     => array(
			'alice' => 'author',
			'bob'   => 'author',
			'ed'    => 'editor',
			'sub'   => 'subscriber',
		),
		'server'    => true,
		'identity'  => true,
	)
);
$app = $wp->app();
eq( 'the activation probe passed: uploads are open', ( new WpFiles( $wp->connection(), 'talks' ) )->unavailable(), null );
$private = WpFiles::root() . '/talks/decks';

/** @return array{int, mixed, array<string, string>, string|\Closure} */
function call( string $method, string $path, ?string $as = null, mixed $body = null, array $query = array(), array $files = array() ): array {
	global $wp;

	return $wp->call( $method, $path, $body, $as, $query, $files );
}

/** What Response::emit() writes for $payload. */
function emitted( mixed $payload ): string {
	ob_start();
	\SpacePress\Response::emit( $payload );

	return (string) ob_get_clean();
}

$upload = static function ( string $bucket, string $bytes, string $name, ?string $as ): array {
	$tmp = tempnam( sys_get_temp_dir(), 'zf' );
	file_put_contents( $tmp, $bytes );

	return call(
		'POST',
		"/files/$bucket",
		$as,
		files: array(
			'file' => array(
				'name'     => $name,
				'tmp_name' => $tmp,
				'error'    => UPLOAD_ERR_OK,
			),
		)
	);
};
/** Follow a signed url in-process (its path below the facade prefix); returns [status, headers as sent, body]. */
$download = static function ( string $url ) use ( $wp ): array {
	$parts = parse_url( $url );
	parse_str( $parts['query'] ?? '', $query );
	[$status, $headers, $payload] = $wp->handle( 'GET', (string) preg_replace( '#^.*?/wp-json/spacepress/v1#', '', $parts['path'] ), '', null, array(), $query );

	return array( $status, $headers, emitted( $payload ) );
};

// ================================================================ upload rules

isProblem( 'anonymous upload: create rule', $upload( 'decks', 'hello', 'a.txt', null ), 401, 'unauthenticated' );
isProblem( 'subscriber below the create role', $upload( 'decks', 'hello', 'a.txt', 'sub' ), 403, 'forbidden' );
isProblem( 'mime sniffed and checked against accept', $upload( 'decks', "\x89PNG\r\n\x1a\n" . str_repeat( "\0", 16 ), 'fake.pdf', 'alice' ), 422, 'invalid_input', '/file' );
isProblem( 'maxBytes', $upload( 'decks', str_repeat( 'x', 65 ), 'big.txt', 'alice' ), 413, 'payload_too_large' );
isProblem( 'unknown bucket', $upload( 'nope', 'x', 'a.txt', 'alice' ), 404, 'not_found' );
[$s, $deck] = $upload( 'decks', "Slide one\n", 'Q3 "plan"/é.txt', 'alice' );
eq(
	'201 row: sniffed mime, owner = uploader, no storage path',
	array( $s, $deck['bucket'], $deck['filename'], $deck['mime'], $deck['size'], $deck['ownerId'], array_key_exists( 'path', $deck ) ),
	array( 201, 'decks', 'é.txt', 'text/plain', 10, $wp->userId( 'alice' ), false )
);
check(
	'bytes live under uploads/spacepress-private/<app>/<bucket>, behind the deny rules, never in the media library',
	count( glob( "$private/*" ) ) === 1 && is_file( WpFiles::root() . '/.htaccess' ) && array_diff( scandir( $wp->uploads() ), array( '.', '..', 'spacepress-private' ) ) === array(),
	glob( "$private/*" )
);
$deckFile = glob( "$private/*" )[0];

// ================================================================ signed downloads

[$s, $headers, $body] = $download( $deck['url'] );
eq(
	'a signed url streams the bytes with the security headers',
	array(
		$s,
		$body,
		$headers['Content-Type'],
		$headers['X-Content-Type-Options'],
		$headers['Content-Security-Policy'],
		$headers['Cache-Control'],
		$headers['Content-Disposition'],
	),
	array( 200, "Slide one\n", 'text/plain', 'nosniff', 'sandbox', 'private, no-store', "attachment; filename=\"__.txt\"; filename*=UTF-8''%C3%A9.txt" )
);
parse_str( parse_url( $deck['url'], PHP_URL_QUERY ), $q );
check( 'url expires 300 s from now', (int) $q['exp'] - time() <= 300 && (int) $q['exp'] - time() >= 295, $q );
$path = "/files/decks/{$deck['id']}/download";
[$head_status, $head_headers, $head_body] = $wp->handle( 'HEAD', $path, query: $q );
eq( 'private HEAD requires the same signature and returns the same headers without a body', array( $head_status, $head_headers, $head_body ), array( 200, $headers, '' ) );
isProblem( 'unsigned HEAD', call( 'HEAD', $path ), 403, 'forbidden' );
isProblem(
	'forged signature',
	call(
		'GET',
		$path,
		query: array(
			'exp' => $q['exp'],
			'sig' => str_repeat( '0', 64 ),
		)
	),
	403,
	'forbidden'
);
isProblem( 'signature of another file', call( 'GET', '/files/decks/999/download', query: $q ), 403, 'forbidden' );
isProblem(
	'an extended exp invalidates the signature',
	call(
		'GET',
		$path,
		query: array(
			'exp' => (string) ( (int) $q['exp'] + 1 ),
			'sig' => $q['sig'],
		)
	),
	403,
	'forbidden'
);
putenv( 'SP_NOW=' . ( ( (int) $q['exp'] + 1 ) * 1000 ) );
isProblem( 'expired url', call( 'GET', $path, query: $q ), 403, 'forbidden' );
putenv( 'SP_NOW=' . ( ( (int) $q['exp'] - 600 ) * 1000 ) );
isProblem( 'exp more than 300 s ahead is refused even when signed', call( 'GET', $path, query: $q ), 403, 'forbidden' );
putenv( 'SP_NOW' );

// ================================================================ owner rule

isProblem( 'owner rule: another author cannot read', call( 'GET', "/files/decks/{$deck['id']}", 'bob' ), 403, 'forbidden' );
isProblem( 'owner rule: anonymous', call( 'GET', "/files/decks/{$deck['id']}" ), 401, 'unauthenticated' );
[$s, $again] = call( 'GET', "/files/decks/{$deck['id']}", 'alice' );
check( 'the owner gets the row with a fresh signed url', 200 === $s && "Slide one\n" === $download( $again['url'] )[2], $again );
isProblem( 'wrong bucket in the path', call( 'GET', "/files/shared/{$deck['id']}", 'alice' ), 404, 'not_found' );
isProblem( 'owner rule on delete', call( 'DELETE', "/files/decks/{$deck['id']}", 'ed' ), 403, 'forbidden' );

// Only committed, verified bytes are shared. Access and retention belong to each file id.
[, $other] = $upload( 'decks', "Slide one\n", 'copy.txt', 'bob' );
$other_file = array_values( array_diff( glob( "$private/*" ), array( $deckFile ) ) )[0];
check( 'identical uploads have independent ids, names and owners', $other['id'] !== $deck['id'] && 'copy.txt' === $other['filename'] && $wp->userId( 'bob' ) === $other['ownerId'] );
eq( 'the two private paths share a read-only inode', array( fileinode( $other_file ), fileperms( $other_file ) & 0222 ), array( fileinode( $deckFile ), 0 ) );
isProblem( 'sharing bytes does not grant access to the second row', call( 'GET', "/files/decks/{$other['id']}", 'alice' ), 403, 'forbidden' );
call( 'DELETE', "/files/decks/{$other['id']}", 'bob' );
eq( 'retiring one copy revokes only its signed URL', array( $download( $other['url'] )[0], $download( $deck['url'] )[2] ), array( 404, "Slide one\n" ) );

$tmp = tempnam( sys_get_temp_dir(), 'sp' );
file_put_contents( $tmp, "Slide two\n" );
problem( 'a digest bound to different bytes fails before storage', static fn () => Files::upload( 'decks', $tmp, 'two.txt', null, $deck['sha256'] ), 422, 'file_digest_mismatch', '/file' );
eq( 'no private path was published', count( glob( "$private/*" ) ), 2 );
try {
	LocalBlobs::store( $tmp, $deckFile, 10, hash_file( 'sha256', $tmp ) );
	check( 'a path collision must fail', false );
} catch ( \RuntimeException ) {
	eq( 'a path collision preserves both files', array( file_get_contents( $deckFile ), file_get_contents( $tmp ) ), array( "Slide one\n", "Slide two\n" ) );
}
unlink( $tmp );

// ================================================================ signed uploads

$issue = '/files/decks/upload';
$raw   = "Signed bytes\n";
$spec  = array(
	'filename' => 'report é.txt',
	'size'     => strlen( $raw ),
	'sha256'   => hash( 'sha256', $raw ),
);
isProblem( 'only authenticated viewers get upload URLs', call( 'POST', $issue, null, $spec ), 401, 'unauthenticated' );
isProblem( 'the create rule applies at issuance', call( 'POST', $issue, 'sub', $spec ), 403, 'forbidden' );
$roleless = get_userdata( $wp->userId( 'sub' ) );
$roleless->set_role( '' );
isProblem( 'a roleless site user cannot issue grants even in an authenticated-only bucket', call( 'POST', '/files/shared/upload', 'sub', $spec ), 403, 'forbidden' );
// A host can give members their role for each request and store none (`user_has_cap`).
$lent = static fn ( array $caps, array $required, array $args, \WP_User $user ): array => $user->ID === $roleless->ID ? get_role( 'author' )->capabilities + $caps : $caps;
foreach ( array( '/files/shared/upload', $issue ) as $path ) {
	add_filter( 'user_has_cap', $lent, 10, 4 );
	[$status, $lent_ticket] = call( 'POST', $path, 'sub', $spec );
	remove_filter( 'user_has_cap', $lent, 10 );
	parse_str( (string) parse_url( $lent_ticket['url'] ?? '', PHP_URL_QUERY ), $lent_grant );
	eq( "a member whose role the host gives per request can upload through $path", array( $status, call( 'PUT', $path, null, $raw, $lent_grant )[0] ), array( 200, 201 ) );
}
\SpacePress\Identity\Plugin::$accounts->suspend( $roleless->ID, true );
isProblem( 'suspending that member stops the link', call( 'PUT', $issue, null, $raw, $lent_grant ), 403, 'suspended' );
\SpacePress\Identity\Plugin::$accounts->suspend( $roleless->ID, false );
$roleless->set_role( 'subscriber' );
isProblem( 'a role stored since decides, not the one in the link', call( 'PUT', $issue, null, $raw, $lent_grant ), 403, 'forbidden' );
isProblem( 'the filename must already be canonical', call( 'POST', $issue, 'alice', array( 'filename' => '../report.txt' ) + $spec ), 422, 'invalid_input', '/filename' );
isProblem( 'over-limit grant', call( 'POST', $issue, 'alice', array( 'size' => 65 ) + $spec ), 413, 'payload_too_large', '/size' );
isProblem( 'missing digest', call( 'POST', $issue, 'alice', array( 'sha256' => null ) + $spec ), 422, 'invalid_input', '/sha256' );

$binary = " ÿ archive ";
$binary_spec = array( 'filename' => 'report.txt', 'size' => strlen( $binary ), 'sha256' => hash( 'sha256', $binary ) );
[, $binary_ticket] = call( 'POST', $issue, 'alice', $binary_spec );
parse_str( parse_url( $binary_ticket['url'], PHP_URL_QUERY ), $binary_grant );
$state = static fn () => array(
	glob( "$private/*" ),
	glob( "$private/.blobs/*/*" ),
	$wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__files' ),
	$wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__receipts' ),
);
$before_rejection = $state();
isProblem( 'matching size and digest still require an accepted MIME type', call( 'PUT', $issue, null, $binary, $binary_grant ), 422, 'invalid_input', '/file' );
eq( 'MIME rejection leaves no file, digest link, row or receipt', $state(), $before_rejection );

// Exercise the actual WP REST handler, with the application password only on POST.
$issued = wp_remote_post(
	\SpacePress\Wp\Facade::url( $issue ),
	array(
		'headers' => array(
			'Content-Type'  => 'application/json',
			'Authorization' => 'Basic ' . base64_encode( $wp->appPassword( 'alice' ) ),
		),
		'body'    => json_encode( $spec ),
	)
);
$ticket = json_decode( wp_remote_retrieve_body( $issued ), true )['data'] ?? array();
eq( 'authenticated issuance returns an expiring upload URL', array( wp_remote_retrieve_response_code( $issued ), $ticket['method'] ?? null, wp_remote_retrieve_header( $issued, 'cache-control' ) ), array( 200, 'PUT', 'private, no-store' ) );
parse_str( parse_url( $ticket['url'], PHP_URL_QUERY ), $grant );
isProblem( 'another user cannot wield the URL under their identity', call( 'PUT', $issue, 'bob', $raw, $grant ), 403, 'forbidden' );
isProblem( 'a signed upload cannot change buckets', call( 'PUT', '/files/shared/upload', null, $raw, $grant ), 403, 'forbidden' );
$site_alias = static fn () => 'https://other.example.test';
add_filter( 'pre_option_siteurl', $site_alias );
isProblem( 'the grant is site-specific even if a clone retains its secret', call( 'PUT', $issue, null, $raw, $grant ), 403, 'forbidden' );
remove_filter( 'pre_option_siteurl', $site_alias );
isProblem( 'a changed grant is rejected', call( 'PUT', $issue, null, $raw, array( 'grant' => $grant['grant'] . 'x' ) + $grant ), 403, 'forbidden' );
isProblem( 'the exact byte count is required', call( 'PUT', $issue, null, $raw . '!', $grant ), 422, 'invalid_input', '/size' );
isProblem( 'same-length file substitution cannot claim a receipt', call( 'PUT', $issue, null, str_rot13( $raw ), $grant ), 422, 'file_digest_mismatch', '/file' );
putenv( 'SP_NOW=' . ( strtotime( $ticket['expiresAt'] ) * 1000 ) );
isProblem( 'the upload link expires', call( 'PUT', $issue, null, $raw, $grant ), 403, 'forbidden' );
putenv( 'SP_NOW' );
$before_put = glob( "$private/*" );
$put = wp_remote_request(
	$ticket['url'],
	array(
		'method'  => 'PUT',
		'headers' => array( 'Content-Type' => 'application/octet-stream' ),
		'body'    => $raw,
	)
);
$receipt = json_decode( wp_remote_retrieve_body( $put ), true )['data'] ?? array();
eq(
	'raw PUT returns only the file receipt',
	array( wp_remote_retrieve_response_code( $put ), is_int( $receipt['id'] ) && $receipt['id'] > 0, array_diff_key( $receipt, array( 'id' => true ) ) ),
	array( 201, true, array( 'bucket' => 'decks', 'filename' => $spec['filename'], 'mime' => 'text/plain', 'size' => $spec['size'], 'sha256' => $spec['sha256'] ) )
);
[$status, $replayed, $replay_headers] = $wp->call( 'PUT', $issue, $raw, query: $grant, headers: array( 'Idempotency-Key' => 'ignore-me' ) );
eq( 'a retry returns the committed result without creating another file', array( $status, $replayed, $replay_headers['idempotent-replayed'] ?? null, count( glob( "$private/*" ) ) - count( $before_put ) ), array( 201, $receipt, 'true', 1 ) );
$uploaded = call( 'GET', "/files/decks/{$receipt['id']}", 'alice' )[1];
eq( 'only the grant owner gets a fresh read URL from the bucket', array( $uploaded['ownerId'], $download( $uploaded['url'] )[2] ), array( $wp->userId( 'alice' ), $raw ) );
isProblem( 'changed input cannot retrieve the receipt', call( 'PUT', $issue, null, str_rot13( $raw ), $grant ), 409, 'idempotency_mismatch' );
$issuer = get_userdata( $wp->userId( 'alice' ) );
$issuer->set_role( 'subscriber' );
isProblem( 'revoked create permission takes precedence over byte count', call( 'PUT', $issue, null, $raw . '!', $grant ), 403, 'forbidden' );
isProblem( 'permission revocation applies to replays too', call( 'PUT', $issue, null, $raw, $grant ), 403, 'forbidden' );
$issuer->set_role( 'author' );
\SpacePress\Identity\Plugin::$accounts->suspend( $issuer->ID, true );
isProblem( 'a suspended creator cannot authorize PUT', call( 'PUT', $issue, null, $raw, $grant ), 403, 'suspended' );
\SpacePress\Identity\Plugin::$accounts->suspend( $issuer->ID, false );

// ================================================================ public downloads

$shared = $upload( 'shared', 'everyone', 'pub.txt', 'bob' )[1];
$attachment = static fn ( array $row ): array => array(
	'filename' => 'example-1.zip',
	'sha256'   => $row['sha256'],
	'size'     => $row['size'],
	'bucket'   => $row['bucket'],
	'fileId'   => $row['id'],
);
$asset = $attachment( $shared );
$serve = static function ( array $download, string $method = 'GET', ?string $path = null, ?array $user = null, string $role = 'anyone', array $extra = array() ) use ( $app ): array {
	$path ??= "/downloads/{$download['sha256']}/{$download['filename']}";
	return $app->serveRoute(
		array(
			'name'   => 'download',
			'params' => array(),
			'route'  => array(
				'handler' => 'route__download',
				'access'  => array( 'role' => $role ),
			),
		),
		$method,
		$path,
		'',
		json_encode( array( 'download' => $download ) + $extra ),
		array(),
		$user,
		'https://example.test' . $path
	);
};
[$status, $headers, $stream] = $serve( $asset );
$bytes                       = emitted( $stream );
eq(
	'a public download streams the verified file as an immutable attachment',
	array( $status, $bytes, $headers['Content-Length'], $headers['Content-Type'], $headers['Content-Disposition'], $headers['Content-Security-Policy'], $headers['X-Content-Type-Options'], $headers['ETag'], $headers['Cache-Control'] ),
	array( 200, 'everyone', '8', 'application/octet-stream', 'attachment; filename="example-1.zip"', 'sandbox', 'nosniff', '"' . hash( 'sha256', 'everyone' ) . '"', 'public, max-age=31536000, s-maxage=31536000, immutable, no-transform' )
);
[$head_status, $head_headers, $head_stream] = $serve( $asset, 'HEAD' );
eq( 'HEAD has the verified headers and no body', array( $head_status, $head_headers, emitted( $head_stream ) ), array( 200, $headers, '' ) );

$url = $wp->url() . "/downloads/{$asset['fileId']}/{$asset['sha256']}/{$asset['filename']}";
$get = wp_remote_get( $url );
eq(
	'WordPress emits the download and opts into public WP Cloud edge caching',
	array( wp_remote_retrieve_response_code( $get ), wp_remote_retrieve_body( $get ), wp_remote_retrieve_header( $get, 'cache-control' ), wp_remote_retrieve_header( $get, 'a8c-edge-cache' ) ),
	array( 200, 'everyone', $headers['Cache-Control'], 'cache' )
);
$encoded = wp_remote_get( $wp->url() . "/downloads/{$asset['fileId']}/{$asset['sha256']}/example%2B1.zip" );
eq(
	'encoded plus signs match the decoded filename',
	array( wp_remote_retrieve_response_code( $encoded ), wp_remote_retrieve_header( $encoded, 'content-disposition' ) ),
	array( 200, 'attachment; filename="example+1.zip"' )
);
$head = wp_remote_head( $url );
eq( 'HEAD opts into the same cache with an empty body', array( wp_remote_retrieve_response_code( $head ), wp_remote_retrieve_header( $head, 'a8c-edge-cache' ), wp_remote_retrieve_body( $head ) ), array( 200, 'cache', '' ) );
$ranged_head = wp_remote_head( $url, array( 'headers' => array( 'Range' => 'bytes=1-3' ) ) );
eq(
	'HEAD ignores Range and describes the complete file',
	array( wp_remote_retrieve_response_code( $ranged_head ), wp_remote_retrieve_header( $ranged_head, 'content-length' ), wp_remote_retrieve_header( $ranged_head, 'accept-ranges' ), wp_remote_retrieve_header( $ranged_head, 'content-range' ), wp_remote_retrieve_body( $ranged_head ) ),
	array( 200, '8', 'bytes', '', '' )
);
$conditional = wp_remote_get( $url, array( 'headers' => array( 'If-None-Match' => $headers['ETag'] ) ) );
eq(
	'an unchanged download has no body and cannot be cached at the edge',
	array( wp_remote_retrieve_response_code( $conditional ), wp_remote_retrieve_body( $conditional ), wp_remote_retrieve_header( $conditional, 'cache-control' ), wp_remote_retrieve_header( $conditional, 'a8c-edge-cache' ) ),
	array( 304, '', 'private, no-store, max-age=0', 'no-cache' )
);
$range = static function ( string $value, array $extra = array() ) use ( $url ): array {
	$r = wp_remote_get( $url, array( 'headers' => array( 'Range' => $value ) + $extra ) );
	return array(
		wp_remote_retrieve_response_code( $r ),
		wp_remote_retrieve_body( $r ),
		wp_remote_retrieve_header( $r, 'content-range' ),
		wp_remote_retrieve_header( $r, 'a8c-edge-cache' ),
	);
};
eq( 'a verified range is never a full edge cache entry', $range( 'bytes=1-3', array( 'If-Range' => $headers['ETag'] ) ), array( 206, 'ver', 'bytes 1-3/8', 'no-cache' ) );
eq( 'resume at an offset', $range( 'bytes=5-' ), array( 206, 'one', 'bytes 5-7/8', 'no-cache' ) );
eq( 'oversized suffix', $range( 'bytes=-999999999999999999999' ), array( 206, 'everyone', 'bytes 0-7/8', 'no-cache' ) );
eq( 'past the end', $range( 'bytes=8-' ), array( 416, '', 'bytes */8', 'no-cache' ) );
eq( 'multi-range falls back to one full response', $range( 'bytes=0-1,4-5' ), array( 200, 'everyone', '', 'cache' ) );
eq( 'If-Range needs a strong match', $range( 'bytes=-2', array( 'If-Range' => 'W/' . $headers['ETag'] ) ), array( 200, 'everyone', '', 'cache' ) );
eq( 'a different strong validator falls back to the full file', $range( 'bytes=1-3', array( 'If-Range' => '"other"' ) ), array( 200, 'everyone', '', 'cache' ) );
eq( 'reversed bounds beyond integer precision are ignored', $range( 'bytes=999999999999999999999-999999999999999999998' ), array( 200, 'everyone', '', 'cache' ) );
eq( 'ordered large bounds are unsatisfiable', $range( 'bytes=0999999999999999999998-999999999999999999999' ), array( 416, '', 'bytes */8', 'no-cache' ) );
foreach ( array( 'bytes=0-', 'bytes=-1' ) as $empty_range ) {
	$empty = \SpacePress\Media\VerifiedDownload::response(
		static fn () => throw new \LogicException( 'Cannot stream a range of an empty file' ),
		'GET',
		array( 'range' => $empty_range ),
		array( 'Content-Length' => '0' )
	);
	[$empty_status, $empty_headers, $empty_body] = $empty->http();
	eq( "empty download rejects $empty_range", array( $empty_status, $empty_headers['Content-Range'], $empty_headers['Content-Length'], emitted( $empty_body ) ), array( 416, 'bytes */0', '0', '' ) );
}
eq( 'conditional requests take priority over Range', $range( 'bytes=-2', array( 'If-None-Match' => $headers['ETag'] ) ), array( 304, '', '', 'no-cache' ) );
$private_get = wp_remote_get( $url, array( 'headers' => array( 'Cookie' => 'session=private' ) ) );
eq(
	'a cookie request downloads the file without enabling WP Cloud edge caching',
	array( wp_remote_retrieve_response_code( $private_get ), wp_remote_retrieve_body( $private_get ), wp_remote_retrieve_header( $private_get, 'cache-control' ), wp_remote_retrieve_header( $private_get, 'a8c-edge-cache' ) ),
	array( 200, 'everyone', 'private, no-store, max-age=0', 'no-cache' )
);
$saved_public = get_option( 'blog_public' );
update_option( 'blog_public', -1 );
$private_site = wp_remote_get( $url );
update_option( 'blog_public', $saved_public );
eq(
	'a public file on a private site stays out of the edge cache',
	array( wp_remote_retrieve_response_code( $private_site ), wp_remote_retrieve_header( $private_site, 'cache-control' ), wp_remote_retrieve_header( $private_site, 'a8c-edge-cache' ) ),
	array( 200, 'private, no-store, max-age=0', 'no-cache' )
);
$alice = $wp->user( 'alice' );
eq( 'a signed-in request cannot seed a public cache', $serve( $asset, user: $alice )[1]['Cache-Control'], 'private, no-store' );
eq( 'a private bucket cannot publish bytes even at the owner’s request', $serve( $attachment( $deck ), user: $alice )[0], 403 );
eq( 'a guarded route cannot publish bytes', $serve( $asset, user: $alice, role: 'authenticated' )[0], 403 );
eq( 'a mutation cannot publish a public download', $serve( $asset, 'POST' )[0], 403 );
eq( 'mutable URLs cannot serve immutable downloads', $serve( $asset, path: '/downloads/latest/example-1.zip' )[0], 404 );
eq( 'the filename must match the path', $serve( $asset, path: "/downloads/{$asset['sha256']}/other.zip" )[0], 404 );
eq( 'invalid filenames are rejected', $serve( array( 'filename' => "file\r\nInjected: yes" ) + $asset )[0], 404 );
eq( 'the uploaded digest must match the requested bytes', $serve( array( 'sha256' => str_repeat( '0', 64 ) ) + $asset )[0], 404 );
eq( 'the uploaded size must match the requested bytes', $serve( array( 'size' => 7 ) + $asset )[0], 404 );
eq( 'a route may not add cookies to a download', $serve( $asset, extra: array( 'headers' => array( 'Set-Cookie' => 'x=y' ) ) )[0], 500 );
eq( 'a download cannot mix a remote URL with a file id', $serve( array( 'url' => 'https://example.test/' ) + $asset )[0], 500 );
// File names are random and the bucket holds other uploads too, so this one is found by its content.
$shared_file = array_values( array_filter( glob( WpFiles::root() . '/talks/shared/*' ), static fn ( string $path ): bool => 'everyone' === file_get_contents( $path ) ) )[0];
$before_cross_bucket = glob( "$private/*" );
$upload( 'decks', 'everyone', 'private.txt', 'bob' );
$private_twin = array_values( array_diff( glob( "$private/*" ), $before_cross_bucket ) )[0];
check( 'separate buckets never share an inode', fileinode( $shared_file ) !== fileinode( $private_twin ) );
chmod( $shared_file, 0600 ); // Simulate out-of-band corruption of a sealed file.
file_put_contents( $shared_file, 'tampered' );
[, $replacement] = $upload( 'shared', 'everyone', 'again.txt', 'bob' );
eq( 'a corrupt digest index does not poison a fresh upload or overwrite history', array( $download( $replacement['url'] )[2], file_get_contents( $shared_file ) ), array( 'everyone', 'tampered' ) );
[, $next_copy] = $upload( 'shared', 'everyone', 'next.txt', 'alice' );
$stored_path = static fn ( array $file ): string => WpFiles::root() . '/talks/' . $wp->scalar( 'SELECT path FROM {prefix}sp__files WHERE id = ?', array( $file['id'] ) );
eq( 'the next upload reuses the repaired index', array( $download( $next_copy['url'] )[2], fileinode( $stored_path( $next_copy ) ) ), array( 'everyone', fileinode( $stored_path( $replacement ) ) ) );
[$status, $headers, $failure] = $serve( $asset );
eq( 'even same-size storage corruption fails before cacheable headers', array( $status, $headers['Cache-Control'], json_decode( $failure, true )['code'] ), array( 502, 'private, no-store', 'download_unavailable' ) );
$failed_get = wp_remote_get( $url );
eq( 'corrupt files cannot be cached at the edge', array( wp_remote_retrieve_response_code( $failed_get ), wp_remote_retrieve_header( $failed_get, 'a8c-edge-cache' ) ), array( 502, 'no-cache' ) );
file_put_contents( $shared_file, 'everyone' );
chmod( $shared_file, 0400 );

// ================================================================ file(bucket) columns

isProblem(
	'file column: unknown id',
	call(
		'POST',
		'/talks',
		'alice',
		array(
			'title' => 'x',
			'deck'  => 999999,
		)
	),
	422,
	'invalid_input',
	'/deck'
);
isProblem(
	'file column: id from another bucket',
	call(
		'POST',
		'/talks',
		'alice',
		array(
			'title' => 'x',
			'deck'  => $shared['id'],
		)
	),
	422,
	'invalid_input',
	'/deck'
);
$talk = call(
	'POST',
	'/talks',
	'alice',
	array(
		'title' => 'Q3',
		'deck'  => $deck['id'],
	)
)[1];
eq( 'without with: the id', call( 'GET', "/talks/{$talk['id']}", 'bob' )[1]['deck'], $deck['id'] );
$own = call( 'GET', "/talks/{$talk['id']}", 'alice', query: array( 'with' => 'deck' ) )[1]['deck'];
check( 'with: { deck: true } populates for a reader the bucket admits, with a working url', is_array( $own ) && $own['id'] === $deck['id'] && 200 === $download( $own['url'] )[0], $own );
// A page's read (`db.query.talks.findFirst({ columns, with })`): `with` asked for the column, so a
// `columns` selection that leaves it out, or excludes it, still returns the file.
$viewer = new \SpacePress\Viewer( $wp->user( 'alice' ) );
eq(
	'with: { deck: true } loads the file through a `columns` selection that leaves the column out, or excludes it',
	array_map(
		static function ( array $columns ) use ( $talk, $viewer ): array {
			$row = \SpacePress\db()->findFirst(
				'talks',
				array(
					'where'   => array( 'id' => $talk['id'] ),
					'columns' => $columns,
					'with'    => array( 'deck' => true ),
				),
				$viewer
			);

			return array( array_key_exists( 'title', $row ), $row['deck']['filename'] ?? null );
		},
		array(
			array( 'id' => true ),
			array(
				'deck'  => false,
				'title' => false,
			),
		)
	),
	array( array( false, $own['filename'] ), array( false, $own['filename'] ) )
);
eq( 'with: { deck: true } keeps the id for a reader the owner rule refuses', array( call( 'GET', "/talks/{$talk['id']}", 'bob', query: array( 'with' => 'deck' ) )[1]['deck'], call( 'GET', '/talks', query: array( 'with' => 'deck' ) )[1][0]['deck'] ), array( $deck['id'], $deck['id'] ) );

isProblem( 'a before-hook cannot slip in an unchecked file id', call( 'POST', '/talks', 'alice', array( 'title' => 'hooked' ) ), 422, 'invalid_input', '/deck' );
eq( '… and the rejected create left no row', in_array( 'hooked', array_column( call( 'GET', '/talks' )[1], 'title' ), true ), false );

// Rollback: an upload inside a failing transaction leaves no row and no bytes; a failed delete keeps both.
$before = glob( "$private/*" );
$indexed = glob( "$private/.blobs/*/*" );
foreach ( array( 'rolled back', "Slide one\n" ) as $bytes ) {
	$tmp = tempnam( sys_get_temp_dir(), 'zf' );
	file_put_contents( $tmp, $bytes );
	try {
		\SpacePress\db()->transaction(
			static function () use ( $tmp, $bytes ): void {
				Files::upload( 'decks', $tmp, 'r.txt', null, hash( 'sha256', $bytes ) );
				throw new \RuntimeException( 'roll back' );
			}
		);
	} catch ( \RuntimeException $error ) {
		eq( 'upload succeeded before rollback', $error->getMessage(), 'roll back' );
	}
	eq( 'rollback removes only its private path and never publishes an index entry', array( glob( "$private/*" ), glob( "$private/.blobs/*/*" ), file_get_contents( $deckFile ) ), array( $before, $indexed, "Slide one\n" ) );
}
try {
	\SpacePress\db()->transaction(
		static function () use ( $deck ): void {
			\SpacePress\Media\Files::delete( 'decks', $deck['id'], null );
			throw new \RuntimeException( 'roll back' );
		}
	);
} catch ( \RuntimeException ) {
}
eq(
	'a rolled-back delete keeps the row, the reference and the bytes',
	array( call( 'GET', "/files/decks/{$deck['id']}", 'alice' )[0], call( 'GET', "/talks/{$talk['id']}" )[1]['deck'], glob( "$private/*" ) ),
	array( 200, $deck['id'], $before )
);

// Nested file fields: checked on write; a delete is refused while one still holds the id.
isProblem(
	'a nested file field is checked too',
	call(
		'POST',
		'/talks',
		'alice',
		array(
			'title' => 'n',
			'extra' => array( 'handout' => 999999 ),
		)
	),
	422,
	'invalid_input',
	'/extra/handout'
);
[, $handout] = $upload( 'decks', 'handout', 'h.txt', 'alice' );
$nested      = call(
	'POST',
	'/talks',
	'alice',
	array(
		'title' => 'n',
		'extra' => array( 'handout' => $handout['id'] ),
	)
)[1];
isProblem( 'deleting a file a nested field holds is refused', call( 'DELETE', "/files/decks/{$handout['id']}", 'alice' ), 409, 'reference_violation' );
call( 'PATCH', "/talks/{$nested['id']}", 'alice', array( 'extra' => array( 'handout' => null ) ) );
eq( 'cleared, it deletes', call( 'DELETE', "/files/decks/{$handout['id']}", 'alice' )[0], 200 );

// A before-update hook that pins the reference cannot leave a dangling id: the delete rolls back.
[, $pinnedDeck] = $upload( 'decks', 'pinned', 'p.txt', 'alice' );
$pinned         = call(
	'POST',
	'/talks',
	'alice',
	array(
		'title' => 'pinned',
		'deck'  => $pinnedDeck['id'],
	)
)[1];
isProblem( 'a hook that keeps the reference blocks the delete', call( 'DELETE', "/files/decks/{$pinnedDeck['id']}", 'alice' ), 409, 'reference_violation', '/deck' );
eq( '… and the file and reference are intact', array( call( 'GET', "/files/decks/{$pinnedDeck['id']}", 'alice' )[0], call( 'GET', "/talks/{$pinned['id']}" )[1]['deck'] ), array( 200, $pinnedDeck['id'] ) );
call( 'DELETE', "/talks/{$pinned['id']}", 'alice' );

// Two columns hold the file; nulling the second puts it back in the first: still refused.
[, $twice] = $upload( 'decks', 'twice', 'tw.txt', 'alice' );
$restore   = call(
	'POST',
	'/talks',
	'alice',
	array(
		'title'  => 'restore',
		'deck'   => $twice['id'],
		'backup' => $twice['id'],
	)
)[1];
isProblem( 'a hook on a later column cannot restore an already nulled one', call( 'DELETE', "/files/decks/{$twice['id']}", 'alice' ), 409, 'reference_violation', '/deck' );
eq( '… and nothing changed', array( call( 'GET', "/files/decks/{$twice['id']}", 'alice' )[0], call( 'GET', "/talks/{$restore['id']}" )[1]['deck'] ), array( 200, $twice['id'] ) );
call( 'DELETE', "/talks/{$restore['id']}", 'alice' );

$rev = \SpacePress\db()->revisions( 'talks', $talk['id'] )[0]['id'];
[$s, $gone] = call( 'DELETE', "/files/decks/{$deck['id']}", 'alice' );
eq( 'owner deletes; referencing columns are nulled', array( $s, $gone['id'], call( 'GET', "/talks/{$talk['id']}" )[1]['deck'] ), array( 200, $deck['id'], null ) );
eq( 'upload and metadata reads expose the same SHA-256', array( $deck['sha256'], $again['sha256'] ), array_fill( 0, 2, hash( 'sha256', "Slide one\n" ) ) );
eq( 'unlink retains bytes and revokes signed reads', array( file_get_contents( $deckFile ), $download( $deck['url'] )[0] ), array( "Slide one\n", 404 ) );
$talk_url    = "/talks/{$talk['id']}";
$restore_url = "$talk_url/revisions/$rev/restore";
$file_url    = "$restore_url/deck";
$review      = call( 'GET', $talk_url, 'alice' )[1];
isProblem( 'a record editor cannot reactivate another owner’s unlinked file', call( 'POST', $restore_url, 'bob' ), 403, 'forbidden' );
rename( $deckFile, "$deckFile.saved" );
isProblem( 'missing revision bytes', call( 'POST', $restore_url, 'alice' ), 409, 'revision_file_missing', '/deck' );
eq( 'failed restore leaves record and visibility alone', array( call( 'GET', "/talks/{$talk['id']}" )[1]['deck'], $download( $deck['url'] )[0] ), array( null, 404 ) );
file_put_contents( $deckFile, "Slide two\n" );
isProblem( 'same-size corrupt revision bytes', call( 'POST', $restore_url, 'alice' ), 409, 'revision_file_missing', '/deck' );
isProblem( 'a selected attachment also checks its retained bytes', call( 'POST', $file_url, 'alice', array( '_rev' => $review['_rev'] ) ), 409, 'revision_file_missing', '/deck' );
eq( 'corrupt bytes remain retired after a field restore', array( call( 'GET', $talk_url, 'alice' )[1], $download( $deck['url'] )[0] ), array( $review, 404 ) );
rename( "$deckFile.saved", $deckFile );
$edit     = call( 'PATCH', $talk_url, 'bob', array( 'title' => 'Updated title' ) )[1];
$conflict = call( 'POST', $restore_url, 'alice', array( '_rev' => $review['_rev'] ) );
isProblem( 'a stale restore cannot reactivate the deck', $conflict, 409, 'stale_revision', '/_rev' );
eq( 'the reviewer can see which field changed', $conflict[1]['changed']['fields'] ?? null, array( 'title' ) );
$current = call( 'GET', $talk_url, 'alice' )[1];
eq( 'the newer title, revision and retired file survive the conflict', array( $current['title'], $current['_rev'], $current['deck'], $download( $deck['url'] )[0] ), array( 'Updated title', $edit['_rev'], null, 404 ) );
$only = array( '_rev' => $current['_rev'] );
isProblem( 'a file restore needs the reviewed revision', call( 'POST', $file_url, 'alice' ), 422, 'invalid_input', '/_rev' );
isProblem( 'a file restore cannot supply its own file id', call( 'POST', $file_url, 'alice', $only + array( 'deck' => $deck['id'] ) ), 422, 'invalid_input', '/deck' );
isProblem( 'a file restore refuses a stale review', call( 'POST', $file_url, 'alice', array( '_rev' => $review['_rev'] ) ), 409, 'stale_revision', '/_rev' );
isProblem( 'a record editor cannot restore an inaccessible file', call( 'POST', $file_url, 'bob', $only ), 403, 'forbidden' );
isProblem( 'a file restore cannot roll back text', call( 'POST', "$restore_url/title", 'alice', $only ), 404, 'not_found' );
isProblem( 'a blank file field supplies no attachment', call( 'POST', "$restore_url/backup", 'alice', $only ), 404, 'not_found' );
$other_rev = \SpacePress\db()->revisions( 'talks', $nested['id'] )[0]['id'];
isProblem( 'a revision from another record cannot supply the file', call( 'POST', "$talk_url/revisions/$other_rev/restore/deck", 'alice', $only ), 404, 'not_found' );
eq( 'refused field restores preserve the record and retirement', array( call( 'GET', $talk_url, 'alice' )[1], $download( $deck['url'] )[0] ), array( $current, 404 ) );
$pinned = call( 'PATCH', $talk_url, 'alice', array( 'title' => 'pinned' ) )[1];
isProblem( 'a hook refusing the file rolls back the restore', call( 'POST', $file_url, 'alice', array( '_rev' => $pinned['_rev'] ) ), 409, 'reference_violation', '/deck' );
eq( 'the refused write leaves the file retired and creates no revision', array( call( 'GET', $talk_url, 'alice' )[1], $download( $deck['url'] )[0] ), array( $pinned, 404 ) );
$edit = call( 'PATCH', $talk_url, 'alice', array( 'title' => 'Updated title' ) )[1];
[$status, $selected] = call( 'POST', $file_url, 'alice', array( '_rev' => $edit['_rev'] ) );
eq( 'restore only the selected attachment', array( $status, $selected['title'] ?? null, $selected['deck'] ?? null ), array( 200, 'Updated title', $deck['id'] ) );
eq( 'a file restore creates one revision changing just that field', call( 'GET', "$talk_url/revisions", 'alice' )[1][0]['changed'], array( 'deck' ) );
eq( 'the file restore returns the current revision', $selected['_rev'] ?? null, call( 'GET', $talk_url, 'alice' )[1]['_rev'] );
eq( 'only the restored attachment serves the retained bytes', $download( call( 'GET', "/files/decks/{$deck['id']}", 'alice' )[1]['url'] )[2], "Slide one\n" );
call( 'DELETE', "/files/decks/{$deck['id']}", 'alice' );
$current = call( 'GET', $talk_url, 'alice' )[1];
[$status, $restored] = call( 'POST', $restore_url, 'alice', array( '_rev' => $current['_rev'] ) );
eq( 'revision restores the file identity and bytes', array( $status, $restored['deck'] ?? null, $download( call( 'GET', "/files/decks/{$deck['id']}", 'alice' )[1]['url'] )[2] ), array( 200, $deck['id'], "Slide one\n" ) );
eq( 'restore returns the new revision', $restored['_rev'] ?? null, call( 'GET', $talk_url, 'alice' )[1]['_rev'] );
[, $fresh] = $upload( 'decks', 'temp', 't.txt', 'alice' );
call( 'DELETE', "/files/decks/{$fresh['id']}", 'alice' );
[$s] = $download( $fresh['url'] );
eq( 'a still-valid signed url for a deleted file → 404', $s, 404 );

// ================================================================ restoring one file through its ability

/** A request to core's abilities routes, in the shape isProblem() takes. */
$abilities = static function ( string $method, string $route, ?string $as, array $query = array(), ?array $input = null ) use ( $wp ): array {
	$wp->actAs( $as );
	try {
		$request = new WP_REST_Request( $method, "/wp-abilities/v1/abilities$route" );
		$request->set_query_params( $query );
		if ( null !== $input ) {
			$request->set_header( 'Content-Type', 'application/json' );
			$request->set_body( (string) json_encode( array( 'input' => (object) $input ) ) );
		}
		$response = rest_do_request( $request );
		$data     = json_decode( (string) json_encode( $response->get_data() ), true );
	} finally {
		wp_set_current_user( 0 );
	}
	return $response->is_error()
		? array( $response->get_status(), array( 'code' => preg_replace( '/^sp_/', '', $data['code'] ) ) + ( $data['data'] ?? array() ) )
		: array( $response->get_status(), $data );
};
$run       = static fn ( string $name, array $input, ?string $as ): array => $abilities( 'POST', "/talks/$name/run", $as, input: $input );
$revisions = static fn ( string $kind, int $id ): array => $abilities( 'GET', "/talks/$kind-revisions/run", 'alice', array( 'input' => array( 'id' => $id ) ) )[1]['revisions'];
$operations = array_column( \SpacePress\Wp\Abilities\Register::operations(), null, 'name' );
eq(
	'only a kind with revisions, updates and a writable file field has a file restore',
	array_values( array_filter( array_keys( $operations ), static fn ( string $n ): bool => str_ends_with( $n, '-restore-file' ) ) ),
	array( 'talks/notes-restore-file', 'talks/talks-restore-file', 'talks/briefs-restore-file' )
);
eq( 'an app\'s own action of that name stays', $run( 'notes-restore-file', array(), 'alice' ), array( 200, 'the app\'s own' ) );
$input_of = static fn ( string $name ): array => array( $operations[ $name ]['input']['properties']['field']['enum'], $operations[ $name ]['input']['required'], isset( $operations[ $name ]['input']['properties']['takeover'] ) );
$needs    = array( 'id', 'revision', 'field', '_rev' );
eq( 'its input names the file fields and requires the reviewed row', array( $input_of( 'talks/talks-restore-file' ), $input_of( 'talks/briefs-restore-file' ) ), array( array( array( 'deck', 'backup' ), $needs, false ), array( array( 'deck', 'cover' ), $needs, true ) ) );
$offered = static fn ( ?string $as ): array => array(
	in_array( 'talks/talks-restore-file', array_column( $abilities( 'GET', '', $as, array( 'per_page' => 100, 'category' => 'talks' ) )[1], 'name' ), true ),
	$abilities( 'GET', '/talks/talks-restore-file', $as )[0],
);
eq( 'it is listed for who may update the kind, and not for a reader', array( $offered( 'alice' ), $offered( 'sub' ) ), array( array( true, 200 ), array( false, 404 ) ) );
eq( 'it is a write, so a read-only credential cannot run it', ! empty( wp_get_ability( 'talks/talks-restore-file' )->get_meta_item( 'annotations' )['readonly'] ), false );

foreach ( array( 'talks', 'briefs' ) as $kind ) {
	[, $old]  = $upload( 'decks', "old $kind", 'old.txt', 'alice' );
	[, $new]  = $upload( 'decks', "new $kind", 'new.txt', 'alice' );
	$second   = 'talks' === $kind ? 'backup' : 'cover';
	$restore  = "$kind-restore-file";
	$row      = call( 'POST', "/$kind", 'alice', array( 'title' => 'First', 'deck' => $old['id'], $second => $old['id'] ) )[1];
	$one      = "/$kind/{$row['id']}";
	$reviewed = call( 'GET', $one, 'alice' )[1];
	$saved    = $revisions( $kind, $row['id'] )[0]['id'];
	call( 'PATCH', $one, 'alice', array( 'title' => 'Second', 'deck' => $new['id'], $second => $new['id'] ) );
	$current = call( 'GET', $one, 'alice' )[1];
	$input   = array( 'id' => $row['id'], 'revision' => $saved, 'field' => 'deck', '_rev' => $current['_rev'] );
	$history = count( $revisions( $kind, $row['id'] ) );

	isProblem( "$kind: a review of an earlier row is stale", $run( $restore, array( '_rev' => $reviewed['_rev'] ) + $input, 'alice' ), 409, 'stale_revision', '/_rev' );
	isProblem( "$kind: the reviewed row is required", $run( $restore, array_diff_key( $input, array( '_rev' => 1 ) ), 'alice' ), 422, 'invalid_input', '/_rev' );
	isProblem( "$kind: a missing field never becomes a whole-row restore", $run( $restore, array_diff_key( $input, array( 'field' => 1 ) ), 'alice' ), 422, 'invalid_input', '/field' );
	isProblem( "$kind: a field that is no file is refused", $run( $restore, array( 'field' => 'title' ) + $input, 'alice' ), 422, 'invalid_input', '/field' );
	isProblem( "$kind: the revision is an id", $run( $restore, array( 'revision' => "$saved/restore" ) + $input, 'alice' ), 422, 'invalid_input', '/revision' );
	isProblem( "$kind: a caller cannot name a file", $run( $restore, $input + array( 'deck' => $new['id'] ), 'alice' ), 422, 'invalid_input', '/deck' );
	isProblem( "$kind: a revision the row does not have", $run( $restore, array( 'revision' => 999999 ) + $input, 'alice' ), 404, 'not_found' );
	isProblem( "$kind: a visitor", $run( $restore, $input, null ), 401, 'unauthenticated' );
	isProblem( "$kind: a reader", $run( $restore, $input, 'sub' ), 403, 'forbidden' );
	isProblem( "$kind: an editor of the row who cannot read the file", $run( $restore, $input, 'bob' ), 403, 'forbidden' );
	if ( 'briefs' === $kind ) {
		$wp->actAs( 'bob' );
		wp_set_post_lock( $row['id'] );
		isProblem( 'briefs: a row somebody else is editing is locked', $run( $restore, $input, 'alice' ), 409, 'locked' );
	}
	eq( "$kind: no refusal changed the row or its history", array( call( 'GET', $one, 'alice' )[1], count( $revisions( $kind, $row['id'] ) ) ), array( $current, $history ) );

	// Retired since: the restore makes the file readable again together with the write.
	call( 'DELETE', "/files/decks/{$old['id']}", 'alice' );
	eq( "$kind: an unlinked file is not served", call( 'GET', "/files/decks/{$old['id']}", 'alice' )[0], 404 );
	[$status, $done] = $run( $restore, $input + ( 'briefs' === $kind ? array( 'takeover' => true ) : array() ), 'alice' );
	eq( "$kind: only the chosen file goes back", array( $status, $done['deck'] ?? null, $done[ $second ] ?? null, $done['title'] ?? null ), array( 200, $old['id'], $new['id'], 'Second' ) );
	$after = call( 'GET', $one, 'alice' )[1];
	eq( "$kind: the answer is the stored row with its new token", array( $done['_rev'] ?? null, $after['deck'], $after['_rev'] !== $current['_rev'] ), array( $after['_rev'], $old['id'], true ) );
	eq( "$kind: the old bytes are served again", $download( call( 'GET', "/files/decks/{$old['id']}", 'alice' )[1]['url'] )[2], "old $kind" );
	$log = $revisions( $kind, $row['id'] );
	eq( "$kind: it is one new revision of that field", array( count( $log ), $log[0]['changed'] ), array( $history + 1, array( 'deck' ) ) );
	isProblem( "$kind: the same call again is stale", $run( $restore, $input + ( 'briefs' === $kind ? array( 'takeover' => true ) : array() ), 'alice' ), 409, 'stale_revision', '/_rev' );
}

// A hook that keeps another file undoes the restore, the file's visibility included.
[, $old] = $upload( 'decks', 'old hooked', 'old.txt', 'alice' );
[, $new] = $upload( 'decks', 'new hooked', 'new.txt', 'alice' );
$row     = call( 'POST', '/talks', 'alice', array( 'title' => 'Hooked', 'deck' => $old['id'] ) )[1];
$saved   = $revisions( 'talks', $row['id'] )[0]['id'];
call( 'PATCH', "/talks/{$row['id']}", 'alice', array( 'title' => 'pinned', 'deck' => $new['id'] ) );
call( 'DELETE', "/files/decks/{$old['id']}", 'alice' );
$current = call( 'GET', "/talks/{$row['id']}", 'alice' )[1];
isProblem( 'a hook that keeps another file refuses the restore', $run( 'talks-restore-file', array( 'id' => $row['id'], 'revision' => $saved, 'field' => 'deck', '_rev' => $current['_rev'] ), 'alice' ), 409, 'reference_violation', '/deck' );
eq( '… and leaves the row and the unlinked file as they were', array( call( 'GET', "/talks/{$row['id']}", 'alice' )[1], call( 'GET', "/files/decks/{$old['id']}", 'alice' )[0] ), array( $current, 404 ) );

eq(
	'GET /_schema lists buckets without rules',
	call( 'GET', '/_schema' )[1]['files'],
	array(
		'decks'  => array(
			'accept'   => array( 'application/pdf', 'text/*' ),
			'maxBytes' => 64,
		),
		'shared' => array(
			'accept'   => array( 'text/plain' ),
			'maxBytes' => 64,
		),
	)
);

// ================================================================ host directory
// A host whose web server ignores `.htaccess` names a directory outside its web root with
// `sp_private_dir`: uploads open without a passing probe and the bytes land there, not under uploads.
$hostDir       = sys_get_temp_dir() . '/sp-host-private-' . bin2hex( random_bytes( 4 ) );
$hostDirFilter = static fn () => $hostDir;
$relDirFilter  = static fn () => 'relative/private';
update_option( WpFiles::OK, '0', true );
eq( 'a failed probe closes uploads', is_string( ( new WpFiles( $wp->connection(), 'talks' ) )->unavailable() ), true );
isProblem( 'a failed protection probe blocks grant issuance', call( 'POST', $issue, 'alice', $spec ), 503, 'files_unavailable' );
isProblem( 'a denied caller still receives the permission error', call( 'POST', $issue, 'sub', $spec ), 403, 'forbidden' );
add_filter( 'sp_private_dir', $relDirFilter );
eq( 'a relative host directory is ignored', is_string( ( new WpFiles( $wp->connection(), 'talks' ) )->unavailable() ), true );
remove_filter( 'sp_private_dir', $relDirFilter );
add_filter( 'sp_private_dir', $hostDirFilter );
eq( 'the host directory opens uploads without a probe', ( new WpFiles( $wp->connection(), 'talks' ) )->unavailable(), null );
eq( 'the host directory is the private root', WpFiles::root(), $hostDir );
eq( 'manual probe returns true without writing sp_runtime_private_ok when hosted', array( WpFiles::probe(), get_option( WpFiles::OK ) ), array( true, '0' ) );
[$s, $hosted] = $upload( 'decks', 'host bytes', 'h.txt', 'alice' );
eq( 'upload into the host directory', $s, 201 );
$hostedFiles = glob( "$hostDir/talks/decks/*" );
check( 'bytes stored under the host directory', count( $hostedFiles ) === 1 );
check( 'no .htaccess written into the host directory', ! file_exists( "$hostDir/.htaccess" ) );
[$s, , $body] = $download( $hosted['url'] );
eq( 'the signed url streams it from the host directory', array( $s, $body ), array( 200, 'host bytes' ) );
eq( 'GET /_schema reports the host directory as protected', call( 'GET', '/_schema' )[1]['runtime']['privateFiles'] ?? null, array( 'protected' => true, 'checkedAt' => null ) );
call( 'DELETE', "/files/decks/{$hosted['id']}", 'alice' );
eq( 'delete retains bytes in the host directory and revokes the signed url', array( count( glob( "$hostDir/talks/decks/*" ) ), $download( $hosted['url'] )[0] ), array( 1, 404 ) );
remove_filter( 'sp_private_dir', $hostDirFilter );
update_option( WpFiles::OK, '1', true );

finish( 'files_test' );
