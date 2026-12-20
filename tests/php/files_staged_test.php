<?php

declare(strict_types=1);

/*
 * Hierarchical bucket keys, optional bucket/space byte quotas, and projected-principal
 * streaming staged commits (`Files::commitStaged()` / `SignedUpload::putStaged()`) on
 * WordPress + SQLite.
 */

use SpacePress\Media\Files;
use SpacePress\Media\SignedUpload;
use SpacePress\Viewer;
use SpacePress\Wp\WpFiles;

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$schema = array(
	'name'        => 'media-staged',
	'files'       => array(
		'decks'  => array(
			'accept'     => array( 'application/pdf', 'text/*' ),
			'maxBytes'   => 64,
			'quotaBytes' => 30,
			'access'     => array(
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
	'collections' => array(),
);

$wp  = wpSite(
	'files-staged',
	array(
		'schema'   => $schema,
		'users'    => array(
			'alice' => 'author',
			'bob'   => 'author',
			'ed'    => 'editor',
			'sub'   => 'subscriber',
		),
		'server'   => true,
		'identity' => true,
	)
);
$app = $wp->app();

/** Write bytes to a fresh temporary file and return its path. */
function stage_temp( string $bytes ): string {
	$tmp = tempnam( sys_get_temp_dir(), 'sp-stage-' );
	file_put_contents( $tmp, $bytes );

	return $tmp;
}

// ================================================================ 1. Key validation & normalization

eq( 'valid hierarchical keys normalize cleanly', Files::key( 'avatars/u1.png' ), 'avatars/u1.png' );
eq( 'single leading slash is stripped from key', Files::key( '/avatars/u1.png' ), 'avatars/u1.png' );
eq( 'nested multi-segment key is accepted', Files::key( 'docs/2026/q4/report.pdf' ), 'docs/2026/q4/report.pdf' );
eq( 'single-segment key is accepted', Files::key( 'plain.txt' ), 'plain.txt' );

foreach ( array(
	'empty'            => '',
	'root slash'       => '/',
	'trailing slash'   => 'avatars/',
	'double leading'   => '//avatars/u1.png',
	'double interior'  => 'avatars//u1.png',
	'parent traversal' => 'avatars/../u1.png',
	'dot segment'      => 'avatars/./u1.png',
	'blobs segment'    => 'avatars/.blobs/abc',
	'backslash'        => 'avatars\\u1.png',
	'control char'     => "avatars/u1\x00.png",
	'padded segment'   => 'avatars/ u1.png',
	'too long'         => str_repeat( 'a', 513 ),
	'long segment'     => 'a/' . str_repeat( 'b', 201 ),
) as $label => $bad ) {
	problem( "invalid key rejected ($label)", static fn () => Files::key( $bad ), 422, 'invalid_input', '/key' );
}

eq( 'empty prefix normalizes to empty string', Files::keyPrefix( '' ), '' );
eq( 'root prefix normalizes to empty string', Files::keyPrefix( '/' ), '' );
eq( 'trailing slash prefix is preserved', Files::keyPrefix( '/avatars/' ), 'avatars/' );
eq( 'non-trailing prefix is normalized', Files::keyPrefix( 'avatars/u1' ), 'avatars/u1' );

// ================================================================ 2. Schema upgrade idempotency on SQLite

$prefix = $wp->connection()->prefix();
$wp->connection()->run( "DROP TABLE `{$prefix}sp__file_state`" );
$wp->connection()->run( "CREATE TABLE `{$prefix}sp__file_state` (`id` BIGINT UNSIGNED NOT NULL, `sha256` CHAR(64) NULL, `retired` TINYINT NOT NULL DEFAULT 0, PRIMARY KEY (`id`))" );
\SpacePress\Wp\Runtime::applySystemTables();
\SpacePress\Wp\Runtime::applySystemTables(); // idempotent second pass

// ================================================================ 3. Hierarchical uploads, lookup, prefix listing & backward compat

$alice_id     = $wp->userId( 'alice' );
$bob_id       = $wp->userId( 'bob' );
$sub_id       = $wp->userId( 'sub' );
$alice_viewer = new Viewer( array( 'id' => $alice_id, 'role' => 'author' ) );
$bob_viewer   = new Viewer( array( 'id' => $bob_id, 'role' => 'author' ) );
$sub_viewer   = new Viewer( array( 'id' => $sub_id, 'role' => 'subscriber' ) );
$anon_viewer  = new Viewer( null );

// Upload without key: exact backward-compatible shape (no 'key' property).
$tmp_plain = stage_temp( 'plain' );
\SpacePress\db()->setActor( $alice_viewer->user );
$plain_row = Files::upload( 'shared', $tmp_plain, 'plain.txt', $alice_viewer );
\SpacePress\db()->setActor( null );
eq( 'upload without key omits key property', array_key_exists( 'key', $plain_row ), false );

// Multipart upload via FileRoutes with hierarchical key.
$tmp_mp = stage_temp( 'avatar-v1' );
[$mp_status, $mp_row] = $wp->call(
	'POST',
	'/files/shared',
	null,
	'alice',
	array(),
	array(
		'file' => array(
			'tmp_name' => $tmp_mp,
			'name'     => 'u1.txt',
			'error'    => UPLOAD_ERR_OK,
		),
	),
	array( 'key' => '/avatars/team_1/u1.txt' )
);
eq( 'multipart upload accepts hierarchical key', array( $mp_status, $mp_row['key'] ?? null, $mp_row['filename'] ?? null ), array( 201, 'avatars/team_1/u1.txt', 'u1.txt' ) );

// Upload newer version of same key + sibling keys with distinct case and wildcard chars.
\SpacePress\db()->setActor( $alice_viewer->user );
$v2_row    = Files::upload( 'shared', stage_temp( 'avatar-v2' ), '', $alice_viewer, key: 'avatars/team_1/u1.txt' );
$other_row = Files::upload( 'shared', stage_temp( 'avatar-u2' ), '', $alice_viewer, key: 'avatars/team_1/u2.txt' );
$wild_row  = Files::upload( 'shared', stage_temp( 'avatar-x1' ), '', $alice_viewer, key: 'avatars/teamX1/u3.txt' );
$upper_row = Files::upload( 'shared', stage_temp( 'upper' ), '', $alice_viewer, key: 'Avatars/team_1/u4.txt' );
\SpacePress\db()->setActor( null );

eq( 'empty filename derives basename from hierarchical key', array( $v2_row['filename'], $v2_row['key'] ), array( 'u1.txt', 'avatars/team_1/u1.txt' ) );
eq( 'getByKey returns latest live version for key', Files::getByKey( 'shared', 'avatars/team_1/u1.txt', $anon_viewer )['id'], $v2_row['id'] );
eq( 'previous version remains readable by its id', Files::get( 'shared', $mp_row['id'], $anon_viewer )['id'], $mp_row['id'] );
eq( 'getByKey is case-sensitive', Files::getByKey( 'shared', 'Avatars/team_1/u4.txt', $anon_viewer )['id'], $upper_row['id'] );

$listed_team1 = Files::listByPrefix( 'shared', 'avatars/team_1/', $anon_viewer );
eq(
	'listByPrefix escapes underscores, deduplicates replaced keys, and matches case-sensitively',
	array_map( static fn ( array $r ): array => array( $r['key'], $r['id'] ), $listed_team1 ),
	array(
		array( 'avatars/team_1/u1.txt', $v2_row['id'] ),
		array( 'avatars/team_1/u2.txt', $other_row['id'] ),
	)
);
eq( 'unrelated wildcard sibling not included in team_1 prefix', $wild_row['key'], 'avatars/teamX1/u3.txt' );

// Owner-restricted bucket key lookups & prefix listings.
\SpacePress\db()->setActor( $alice_viewer->user );
$alice_deck = Files::upload( 'decks', stage_temp( '1234567890' ), 'deck1.txt', $alice_viewer, key: 'slides/q1.txt' );
\SpacePress\db()->setActor( $bob_viewer->user );
$bob_deck = Files::upload( 'decks', stage_temp( '1234567890' ), 'deck2.txt', $bob_viewer, key: 'slides/q2.txt' );
\SpacePress\db()->setActor( null );

eq( 'owner can read own file by key', Files::getByKey( 'decks', 'slides/q1.txt', $alice_viewer )['id'], $alice_deck['id'] );
problem( 'non-owner cannot read another user key', static fn () => Files::getByKey( 'decks', 'slides/q1.txt', $bob_viewer ), 403, 'forbidden' );
problem( 'anonymous cannot list owner-only bucket keys', static fn () => Files::listByPrefix( 'decks', 'slides/', $anon_viewer ), 401, 'unauthenticated' );
eq(
	'owner prefix listing returns only the viewer’s own keys',
	array_column( Files::listByPrefix( 'decks', 'slides/', $alice_viewer ), 'key' ),
	array( 'slides/q1.txt' )
);

// ================================================================ 4. Bucket & Space Byte Quotas

// `decks` has quotaBytes: 30 and currently holds 20 bytes (alice_deck 10 + bob_deck 10).
eq( 'GET /_schema exposes bucket quotaBytes when configured', $wp->call( 'GET', '/_schema' )[1]['files']['decks']['quotaBytes'] ?? null, 30 );
eq( 'GET /_schema omits quotaBytes when unconfigured', array_key_exists( 'quotaBytes', $wp->call( 'GET', '/_schema' )[1]['files']['shared'] ), false );

$over_tmp = stage_temp( str_repeat( 'a', 11 ) );
\SpacePress\db()->setActor( $alice_viewer->user );
problem( 'bucket quota rejects upload exceeding remaining bytes', static fn () => Files::upload( 'decks', $over_tmp, 'over.txt', $alice_viewer ), 413, 'quota_exceeded', '/size' );
@unlink( $over_tmp );

// SignedUpload::issue also enforces bucket quota up front.
$over_spec = array(
	'filename' => 'over.txt',
	'size'     => 11,
	'sha256'   => hash( 'sha256', str_repeat( 'a', 11 ) ),
);
[$q_status, $q_err] = $wp->call( 'POST', '/files/decks/upload', $over_spec, 'alice' );
eq( 'SignedUpload::issue rejects upload exceeding bucket quota', array( $q_status, $q_err['code'] ?? null ), array( 413, 'quota_exceeded' ) );

// Exact fit (10 bytes -> 30/30) succeeds.
$exact_row = Files::upload( 'decks', stage_temp( str_repeat( 'b', 10 ) ), 'exact.txt', $alice_viewer, key: 'slides/q3.txt' );
eq( 'upload hitting exact bucket quota succeeds', $exact_row['size'], 10 );

// Retiring a file frees its bytes from bucket quota immediately.
Files::delete( 'decks', $exact_row['id'], $alice_viewer );
\SpacePress\db()->setActor( null );
eq( 'retiring file frees quota bytes', Files::storage()->usedBytes( 'decks' ), 20 );

// Space-wide quota filter across buckets.
$total_used   = Files::storage()->usedBytes( null );
$space_filter = static fn (): int => $total_used + 5;
add_filter( 'sp_files_space_quota_bytes', $space_filter );
$space_over = stage_temp( '123456' );
\SpacePress\db()->setActor( $alice_viewer->user );
problem( 'space quota filter blocks upload across any bucket', static fn () => Files::upload( 'shared', $space_over, 'too-big.txt', $alice_viewer ), 413, 'quota_exceeded', '/size' );
@unlink( $space_over );
$space_ok = Files::upload( 'shared', stage_temp( '12345' ), 'fits.txt', $alice_viewer );
eq( 'space quota filter allows upload within remaining budget', $space_ok['size'], 5 );
\SpacePress\db()->setActor( null );
remove_filter( 'sp_files_space_quota_bytes', $space_filter );

// Bucket quota filter can raise or disable schema quota dynamically.
$bucket_override = static fn ( ?int $quota, string $bucket ): ?int => 'decks' === $bucket ? null : $quota;
add_filter( 'sp_files_bucket_quota_bytes', $bucket_override, 10, 2 );

// ================================================================ 5. Projected-Principal Streaming Commit (`Files::commitStaged`)

wp_set_current_user( 0 );
\SpacePress\db()->setActor( null );

$projected = new Viewer(
	array(
		'id'   => $alice_id,
		'role' => 'author',
	)
);

$streamed_bytes = "Streamed tus payload\n";
$streamed_sha   = hash( 'sha256', $streamed_bytes );
$staged_path    = stage_temp( $streamed_bytes );
$idem_key       = hash( 'sha256', 'tus-upload-001' );

// Permission checks run under projected principal.
problem(
	'commitStaged enforces create rule for anonymous viewer',
	static fn () => Files::commitStaged( 'decks', $staged_path, 'deck.txt', $streamed_sha, $anon_viewer, key: 'tus/deck.txt', idempotency_key: $idem_key ),
	401,
	'unauthenticated'
);
problem(
	'commitStaged enforces create rule for below-role projected viewer',
	static fn () => Files::commitStaged( 'decks', $staged_path, 'deck.txt', $streamed_sha, $sub_viewer, key: 'tus/deck.txt', idempotency_key: $idem_key ),
	403,
	'forbidden'
);

// Digest mismatch & MIME checks leave no files/rows/receipts behind.
$before_count = (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__files' );
$before_rcpts = (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__receipts' );
problem(
	'commitStaged rejects wrong sha256 digest',
	static fn () => Files::commitStaged( 'decks', $staged_path, 'deck.txt', str_repeat( '0', 64 ), $projected, key: 'tus/deck.txt', idempotency_key: $idem_key ),
	422,
	'file_digest_mismatch',
	'/file'
);
$bad_mime_bytes = "\x89PNG\r\n\x1a\n" . str_repeat( "\0", 16 );
$bad_mime_path  = stage_temp( $bad_mime_bytes );
problem(
	'commitStaged enforces MIME sniffing against bucket accept list',
	static fn () => Files::commitStaged( 'decks', $bad_mime_path, 'fake.txt', hash( 'sha256', $bad_mime_bytes ), $projected, key: 'tus/fake.txt', idempotency_key: $idem_key ),
	422,
	'invalid_input',
	'/file'
);
@unlink( $bad_mime_path );
problem(
	'commitStaged rejects expected_size mismatch',
	static fn () => Files::commitStaged( 'decks', $staged_path, 'deck.txt', $streamed_sha, $projected, key: 'tus/deck.txt', idempotency_key: $idem_key, expected_size: strlen( $streamed_bytes ) + 1 ),
	422,
	'invalid_input',
	'/size'
);
eq(
	'rejected staged commits leave no rows or receipts',
	array(
		(int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__files' ),
		(int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__receipts' ),
		get_current_user_id(),
		\SpacePress\db()->actor(),
	),
	array( $before_count, $before_rcpts, 0, null )
);

// Successful streaming commit under projected principal.
$commit_res = Files::commitStaged(
	'decks',
	$staged_path,
	'',
	$streamed_sha,
	$projected,
	key: '/tus/uploads/deck.txt',
	idempotency_key: $idem_key,
	expected_size: strlen( $streamed_bytes )
);
eq(
	'commitStaged returns 201 receipt with key, no-store header, and restores global state',
	array(
		$commit_res->status,
		$commit_res->headers['Cache-Control'] ?? null,
		$commit_res->data['bucket'] ?? null,
		$commit_res->data['filename'] ?? null,
		$commit_res->data['key'] ?? null,
		$commit_res->data['sha256'] ?? null,
		$commit_res->data['size'] ?? null,
		array_key_exists( 'url', $commit_res->data ),
		is_file( $staged_path ),
		get_current_user_id(),
		\SpacePress\db()->actor(),
	),
	array(
		201,
		'private, no-store',
		'decks',
		'deck.txt',
		'tus/uploads/deck.txt',
		$streamed_sha,
		strlen( $streamed_bytes ),
		false,
		false,
		0,
		null,
	)
);
$committed_row = Files::getByKey( 'decks', 'tus/uploads/deck.txt', $projected );
eq( 'committed file is owned by projected principal and readable by key', array( $committed_row['id'], $committed_row['ownerId'], $committed_row['key'] ), array( $commit_res->data['id'], $alice_id, 'tus/uploads/deck.txt' ) );

// Replay after temp file has already been consumed returns the exact receipt without duplicating DB rows.
$rows_after_first = (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__files' );
$replay_res       = Files::commitStaged(
	'decks',
	$staged_path,
	'',
	$streamed_sha,
	$projected,
	key: 'tus/uploads/deck.txt',
	idempotency_key: $idem_key,
	expected_size: strlen( $streamed_bytes )
);
eq(
	'commitStaged replays idempotently after temp file removal',
	array(
		$replay_res->status,
		$replay_res->headers['Idempotent-Replayed'] ?? null,
		$replay_res->data,
		(int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__files' ),
	),
	array( 201, 'true', $commit_res->data, $rows_after_first )
);

// Same idempotency key with different sha256 triggers 409 idempotency_mismatch.
problem(
	'commitStaged refuses same idempotency key with different digest',
	static fn () => Files::commitStaged(
		'decks',
		$staged_path,
		'',
		hash( 'sha256', 'different bytes' ),
		$projected,
		key: 'tus/uploads/deck.txt',
		idempotency_key: $idem_key,
		expected_size: strlen( $streamed_bytes )
	),
	409,
	'idempotency_mismatch'
);

// Revoked projected principal cannot replay the receipt.
$revoked_projected = new Viewer( array( 'id' => $alice_id, 'role' => 'subscriber' ) );
problem(
	'revoked projected principal cannot replay staged commit receipt',
	static fn () => Files::commitStaged(
		'decks',
		$staged_path,
		'',
		$streamed_sha,
		$revoked_projected,
		key: 'tus/uploads/deck.txt',
		idempotency_key: $idem_key,
		expected_size: strlen( $streamed_bytes )
	),
	403,
	'forbidden'
);

// ================================================================ 6. SignedUpload with key + putStaged()

$signed_bytes = "Signed staged bytes\n";
$signed_sha   = hash( 'sha256', $signed_bytes );
$signed_spec  = array(
	'filename' => 'signed.txt',
	'size'     => strlen( $signed_bytes ),
	'sha256'   => $signed_sha,
	'key'      => '/signed/folder/signed.txt',
);
[$issue_status, $ticket] = $wp->call( 'POST', '/files/decks/upload', $signed_spec, 'alice' );
eq( 'SignedUpload::issue accepts hierarchical key', $issue_status, 200 );
parse_str( (string) parse_url( $ticket['url'], PHP_URL_QUERY ), $signed_query );

$signed_tmp = stage_temp( $signed_bytes );
wp_set_current_user( 0 );
$put_staged = SignedUpload::putStaged( 'decks', $signed_query, $signed_tmp, $anon_viewer, $signed_sha );
eq(
	'SignedUpload::putStaged commits streamed temp file with key and creator ownership',
	array(
		$put_staged->status,
		$put_staged->data['key'] ?? null,
		$put_staged->data['filename'] ?? null,
		$put_staged->data['sha256'] ?? null,
		is_file( $signed_tmp ),
	),
	array( 201, 'signed/folder/signed.txt', 'signed.txt', $signed_sha, false )
);
$put_replay = SignedUpload::putStaged( 'decks', $signed_query, $signed_tmp, $anon_viewer, $signed_sha );
eq(
	'SignedUpload::putStaged replays idempotently after temp file removal',
	array( $put_replay->status, $put_replay->headers['Idempotent-Replayed'] ?? null, $put_replay->data ),
	array( 201, 'true', $put_staged->data )
);
$tampered_tmp = stage_temp( str_rot13( $signed_bytes ) );
problem(
	'SignedUpload::putStaged rejects substituted bytes on replay',
	static fn () => SignedUpload::putStaged( 'decks', $signed_query, $tampered_tmp, $anon_viewer ),
	409,
	'idempotency_mismatch'
);
@unlink( $tampered_tmp );

remove_filter( 'sp_files_bucket_quota_bytes', $bucket_override, 10 );

finish( 'files_staged' );
