<?php

declare(strict_types=1);

/*
 * Staged and signed uploads unified idempotent finalizer:
 * - Hierarchical bucket keys (`Files::key`, `getByKey`, `listByPrefix`, multipart & signed grants)
 * - Legacy pre-upgrade `files:put` receipt preservation and mixed raw `put()` <-> staged `putStaged()` retries
 * - Lost-response replay after temp file removal and at 100% bucket/space quota
 * - Multi-process concurrent bucket-quota and cross-bucket Space-quota enforcement on SQLite
 */

use SpacePress\Media\Files;
use SpacePress\Media\SignedUpload;
use SpacePress\Viewer;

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

// Dynamic quota options read by both the main process and spawned concurrent worker processes.
$quota_mu = <<<'PHP'
<?php
add_filter(
	'sp_files_bucket_quota_bytes',
	static function ( $quota, string $bucket ) {
		$override = get_option( 'sp_test_bucket_quota_' . $bucket, null );
		if ( '__none__' === $override ) {
			return null;
		}
		return is_numeric( $override ) ? (int) $override : $quota;
	},
	10,
	2
);
add_filter(
	'sp_files_space_quota_bytes',
	static function ( $quota ) {
		$override = get_option( 'sp_test_space_quota', null );
		return is_numeric( $override ) ? (int) $override : $quota;
	}
);
PHP;

$wp  = wpSite(
	'files-staged',
	array(
		'schema'    => $schema,
		'users'     => array(
			'alice' => 'author',
			'bob'   => 'author',
			'ed'    => 'editor',
			'sub'   => 'subscriber',
		),
		'muPlugins' => array( 'test-quotas' => $quota_mu ),
		'server'    => true,
		'identity'  => true,
	)
);
$app = $wp->app();

/** Write bytes to a fresh temporary file and return its path. */
function stage_temp( string $bytes ): string {
	$tmp = tempnam( sys_get_temp_dir(), 'sp-stage-' );
	file_put_contents( $tmp, $bytes );

	return $tmp;
}

/**
 * Spawn N real PHP processes against the same SQLite WordPress site, synchronize them on a shared
 * start barrier, and return each worker's decoded JSON result.
 *
 * @param list<array<string, mixed>> $jobs
 * @return list<array<string, mixed>>
 */
function run_concurrent_workers( WpSite $wp, array $jobs ): array {
	$site_dir   = dirname( WP_CONTENT_DIR );
	$site_url   = $wp->url();
	$wp_file    = __DIR__ . '/wp.php';
	$barrier    = tempnam( sys_get_temp_dir(), 'sp-barrier-' );
	$ready_dir  = sys_get_temp_dir() . '/sp-ready-' . bin2hex( random_bytes( 6 ) );
	$worker_php = sys_get_temp_dir() . '/sp-worker-' . bin2hex( random_bytes( 6 ) ) . '.php';
	mkdir( $ready_dir, 0700, true );

	$script = <<<'PHP'
<?php
declare(strict_types=1);
$site_dir  = $argv[1];
$site_url  = $argv[2];
$wp_file   = $argv[3];
$barrier   = $argv[4];
$ready     = $argv[5];
$job       = json_decode( (string) base64_decode( $argv[6], true ), true, 16, JSON_THROW_ON_ERROR );
$core      = json_decode( (string) file_get_contents( "$site_dir/site.json" ), true, 16, JSON_THROW_ON_ERROR )['core'];

require $wp_file;
wpDefine( $site_dir, $site_url );
chdir( $core );
require "$core/wp-settings.php";

$app = \SpacePress\Wp\Runtime::plugin()->app();
$user_id = (int) $job['userId'];
$viewer  = new \SpacePress\Viewer( array( 'id' => $user_id, 'role' => (string) $job['role'] ) );

// Signal readiness and spin briefly until the parent releases the barrier.
file_put_contents( $ready, '1' );
$deadline = microtime( true ) + 10.0;
while ( file_exists( $barrier ) && microtime( true ) < $deadline ) {
	usleep( 5_000 );
}

try {
	$mode = (string) $job['mode'];
	if ( 'commitStaged' === $mode || 'readingCommitStaged' === $mode ) {
		$run = static fn () => \SpacePress\Media\Files::commitStaged(
			(string) $job['bucket'],
			(string) $job['tmpPath'],
			(string) $job['filename'],
			(string) $job['sha256'],
			$viewer,
			key: $job['key'] ?? null,
			idempotency_key: $job['idempotencyKey'] ?? null,
			expected_size: isset( $job['size'] ) ? (int) $job['size'] : null
		);
		$res = 'readingCommitStaged' === $mode ? \SpacePress\db()->reading( $run ) : $run();
		echo json_encode( array( 'status' => $res->status, 'data' => $res->data, 'replayed' => $res->headers['Idempotent-Replayed'] ?? null ), JSON_THROW_ON_ERROR );
	} elseif ( 'signedPut' === $mode ) {
		$res = $app->dispatch( 'PUT', '/files/' . $job['bucket'] . '/upload', $job['query'], (string) $job['body'], new \SpacePress\Viewer( null ) );
		echo json_encode( array( 'status' => $res->status, 'data' => $res->data, 'replayed' => $res->headers['Idempotent-Replayed'] ?? null ), JSON_THROW_ON_ERROR );
	} elseif ( 'putStaged' === $mode ) {
		$res = \SpacePress\Media\SignedUpload::putStaged(
			(string) $job['bucket'],
			$job['query'],
			(string) $job['tmpPath'],
			new \SpacePress\Viewer( null ),
			$job['sha256'] ?? null
		);
		echo json_encode( array( 'status' => $res->status, 'data' => $res->data, 'replayed' => $res->headers['Idempotent-Replayed'] ?? null ), JSON_THROW_ON_ERROR );
	} elseif ( 'restoreRef' === $mode ) {
		\SpacePress\Media\Files::restore_references(
			array(
				'doc' => array(
					'type'   => 'file',
					'bucket' => (string) $job['bucket'],
				),
			),
			array( 'doc' => (int) $job['fileId'] ),
			$viewer
		);
		echo json_encode( array( 'status' => 200 ), JSON_THROW_ON_ERROR );
	}
} catch ( \SpacePress\HttpError $e ) {
	echo json_encode( array( 'status' => $e->status, 'code' => $e->errorCode, 'detail' => $e->getMessage() ), JSON_THROW_ON_ERROR );
} catch ( \Throwable $e ) {
	echo json_encode( array( 'status' => 500, 'code' => $e::class, 'detail' => $e->getMessage() ), JSON_THROW_ON_ERROR );
}
PHP;
	file_put_contents( $worker_php, $script );

	$procs = array();
	$pipes = array();
	$ready = array();
	foreach ( $jobs as $i => $job ) {
		$ready[ $i ] = "$ready_dir/$i";
		$cmd         = array(
			PHP_BINARY,
			'-d',
			'memory_limit=256M',
			$worker_php,
			$site_dir,
			$site_url,
			$wp_file,
			$barrier,
			$ready[ $i ],
			base64_encode( json_encode( $job, JSON_THROW_ON_ERROR ) ),
		);
		$procs[ $i ] = proc_open(
			$cmd,
			array(
				0 => array( 'pipe', 'r' ),
				1 => array( 'pipe', 'w' ),
				2 => array( 'pipe', 'w' ),
			),
			$pipes[ $i ]
		);
		fclose( $pipes[ $i ][0] );
	}

	// Wait until every worker has booted WordPress and reached the barrier.
	$wait_until = microtime( true ) + 15.0;
	while ( microtime( true ) < $wait_until ) {
		$all_ready = true;
		foreach ( $ready as $file ) {
			if ( ! file_exists( $file ) ) {
				$all_ready = false;
				break;
			}
		}
		if ( $all_ready ) {
			break;
		}
		usleep( 20_000 );
	}
	@unlink( $barrier );

	$results = array();
	foreach ( $procs as $i => $proc ) {
		$stdout = (string) stream_get_contents( $pipes[ $i ][1] );
		$stderr = (string) stream_get_contents( $pipes[ $i ][2] );
		fclose( $pipes[ $i ][1] );
		fclose( $pipes[ $i ][2] );
		proc_close( $proc );
		$decoded = json_decode( trim( $stdout ), true );
		$results[] = is_array( $decoded ) ? $decoded : array( 'status' => 500, 'code' => 'bad_output', 'stdout' => $stdout, 'stderr' => $stderr );
		@unlink( $ready[ $i ] );
	}
	@rmdir( $ready_dir );
	@unlink( $worker_php );

	return $results;
}

// ================================================================ 1. Key validation & normalization

eq( 'valid hierarchical keys normalize cleanly', Files::key( 'avatars/u1.png' ), 'avatars/u1.png' );
eq( 'single leading slash is stripped from key', Files::key( '/avatars/u1.png' ), 'avatars/u1.png' );
eq( 'nested multi-segment key is accepted', Files::key( 'docs/2026/q4/report.pdf' ), 'docs/2026/q4/report.pdf' );
eq( 'valid UTF-8 remains byte-exact', Files::key( 'café/猫.png' ), 'café/猫.png' );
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
	'invalid UTF-8'    => "avatars/\xFF.png",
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

// ================================================================ 2. Legacy SQLite sp__file_state upgrade idempotency

$prefix = $wp->connection()->prefix();
$wp->connection()->run( "DROP TABLE `{$prefix}sp__file_state`" );
$wp->connection()->run( "CREATE TABLE `{$prefix}sp__file_state` (`id` BIGINT UNSIGNED NOT NULL, `sha256` CHAR(64) NULL, `retired` TINYINT NOT NULL DEFAULT 0, PRIMARY KEY (`id`))" );
\SpacePress\Wp\Runtime::applySystemTables();
\SpacePress\Wp\Runtime::applySystemTables();

// ================================================================ 3. Hierarchical uploads, lookup, prefix listing & backward compat

$alice_id     = $wp->userId( 'alice' );
$bob_id       = $wp->userId( 'bob' );
$sub_id       = $wp->userId( 'sub' );
$alice_viewer = new Viewer( array( 'id' => $alice_id, 'role' => 'author' ) );
$bob_viewer   = new Viewer( array( 'id' => $bob_id, 'role' => 'author' ) );
$sub_viewer   = new Viewer( array( 'id' => $sub_id, 'role' => 'subscriber' ) );
$anon_viewer  = new Viewer( null );

$tmp_plain = stage_temp( 'plain' );
\SpacePress\db()->setActor( $alice_viewer->user );
$plain_row = Files::upload( 'shared', $tmp_plain, 'plain.txt', $alice_viewer );
\SpacePress\db()->setActor( null );
eq( 'upload without key omits key property', array_key_exists( 'key', $plain_row ), false );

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

// ================================================================ 4. Bucket & Space Byte Quotas + 100%-quota lost-response replay

eq( 'GET /_schema exposes bucket quotaBytes when configured', $wp->call( 'GET', '/_schema' )[1]['files']['decks']['quotaBytes'] ?? null, 30 );
eq( 'GET /_schema omits quotaBytes when unconfigured', array_key_exists( 'quotaBytes', $wp->call( 'GET', '/_schema' )[1]['files']['shared'] ), false );

$over_tmp = stage_temp( str_repeat( 'a', 11 ) );
\SpacePress\db()->setActor( $alice_viewer->user );
problem( 'bucket quota rejects upload exceeding remaining bytes', static fn () => Files::upload( 'decks', $over_tmp, 'over.txt', $alice_viewer ), 413, 'quota_exceeded', '/size' );
@unlink( $over_tmp );

$over_spec = array(
	'filename' => 'over.txt',
	'size'     => 11,
	'sha256'   => hash( 'sha256', str_repeat( 'a', 11 ) ),
);
[$q_status, $q_err] = $wp->call( 'POST', '/files/decks/upload', $over_spec, 'alice' );
eq( 'SignedUpload::issue rejects upload exceeding bucket quota', array( $q_status, $q_err['code'] ?? null ), array( 413, 'quota_exceeded' ) );

// Fill decks to exact 30/30 via commitStaged, then replay lost response while bucket is 100% full!
$full_bytes = str_repeat( 'b', 10 );
$full_sha   = hash( 'sha256', $full_bytes );
$full_tmp   = stage_temp( $full_bytes );
$full_idem  = hash( 'sha256', 'fill-to-100-percent' );
$full_res   = Files::commitStaged( 'decks', $full_tmp, 'exact.txt', $full_sha, $alice_viewer, key: 'slides/q3.txt', idempotency_key: $full_idem, expected_size: 10 );
eq( 'upload hitting exact bucket quota succeeds', array( $full_res->status, $full_res->data['size'], Files::storage()->usedBytes( 'decks' ) ), array( 201, 10, 30 ) );

$full_replay = Files::commitStaged( 'decks', $full_tmp, 'exact.txt', $full_sha, $alice_viewer, key: 'slides/q3.txt', idempotency_key: $full_idem, expected_size: 10 );
eq(
	'lost-response replay at 100% bucket quota succeeds without false quota_exceeded',
	array( $full_replay->status, $full_replay->headers['Idempotent-Replayed'] ?? null, $full_replay->data ),
	array( 201, 'true', $full_res->data )
);

// Retiring a file frees its bytes immediately.
\SpacePress\db()->setActor( $alice_viewer->user );
Files::delete( 'decks', $full_res->data['id'], $alice_viewer );
\SpacePress\db()->setActor( null );
eq( 'retiring file frees quota bytes', Files::storage()->usedBytes( 'decks' ), 20 );

// Space-wide quota filter across buckets + replay at 100% Space quota.
$total_used = Files::storage()->usedBytes( null );
update_option( 'sp_test_space_quota', (string) ( $total_used + 5 ) );
$space_over = stage_temp( '123456' );
\SpacePress\db()->setActor( $alice_viewer->user );
problem( 'space quota filter blocks upload across any bucket', static fn () => Files::upload( 'shared', $space_over, 'too-big.txt', $alice_viewer ), 413, 'quota_exceeded', '/size' );
@unlink( $space_over );
$space_bytes = '12345';
$space_sha   = hash( 'sha256', $space_bytes );
$space_tmp   = stage_temp( $space_bytes );
$space_idem  = hash( 'sha256', 'space-full-replay' );
$space_res   = Files::commitStaged( 'shared', $space_tmp, 'fits.txt', $space_sha, $alice_viewer, idempotency_key: $space_idem, expected_size: 5 );
$space_rep   = Files::commitStaged( 'shared', $space_tmp, 'fits.txt', $space_sha, $alice_viewer, idempotency_key: $space_idem, expected_size: 5 );
eq(
	'lost-response replay at 100% Space quota succeeds',
	array( $space_res->status, $space_rep->status, $space_rep->headers['Idempotent-Replayed'] ?? null, $space_rep->data ),
	array( 201, 201, 'true', $space_res->data )
);
delete_option( 'sp_test_space_quota' );

// ================================================================ 5. Mixed legacy/raw <-> staged retries, pre-existing receipt preservation & lost response

update_option( 'sp_test_bucket_quota_decks', '__none__' );

// 5a. Pre-existing legacy `files:put` receipt already in sp__receipts (written before this PR):
// BOTH legacy raw SignedUpload::put() AND streaming SignedUpload::putStaged() MUST replay it!
$legacy_bytes = "Pre-upgrade raw\n";
$legacy_sha   = hash( 'sha256', $legacy_bytes );
$legacy_spec  = array(
	'filename' => 'legacy.txt',
	'size'     => strlen( $legacy_bytes ),
	'sha256'   => $legacy_sha,
);
[$ls, $legacy_ticket] = $wp->call( 'POST', '/files/decks/upload', $legacy_spec, 'alice' );
eq( 'issue grant without key preserves 6-claim legacy shape', $ls, 200 );
parse_str( (string) parse_url( $legacy_ticket['url'], PHP_URL_QUERY ), $legacy_q );
$legacy_claims = json_decode( base64_decode( strtr( $legacy_q['grant'], '-_', '+/' ), true ), true, 8, JSON_THROW_ON_ERROR );
eq( 'grant without key retains exact 6-element claim tuple', count( $legacy_claims ), 6 );

$seeded_receipt = array(
	'status' => 201,
	'data'   => array(
		'id'       => 98765,
		'bucket'   => 'decks',
		'filename' => 'legacy.txt',
		'mime'     => 'text/plain',
		'size'     => strlen( $legacy_bytes ),
		'sha256'   => $legacy_sha,
	),
);
$wp->connection()->run(
	'INSERT INTO `' . $prefix . 'sp__receipts` (`scope`, `key`, `userId`, `inputHash`, `state`, `result`, `createdAt`) VALUES (?, ?, ?, ?, \'done\', ?, ?)',
	array( 'files:put', hash( 'sha256', $legacy_q['sig'] ), $alice_id, $legacy_sha, serialize( $seeded_receipt ), '2026-11-01T00:00:00.000Z' )
);

wp_set_current_user( 0 );
$legacy_raw_replay    = SignedUpload::put( 'decks', $legacy_q, $legacy_bytes, $anon_viewer );
$legacy_staged_tmp    = stage_temp( $legacy_bytes );
$legacy_staged_replay = SignedUpload::putStaged( 'decks', $legacy_q, $legacy_staged_tmp, $anon_viewer, $legacy_sha );
@unlink( $legacy_staged_tmp );
$legacy_lost_replay   = SignedUpload::putStaged( 'decks', $legacy_q, $legacy_staged_tmp, $anon_viewer, $legacy_sha );
eq(
	'pre-existing legacy receipt replays identically across raw put(), staged putStaged(), and lost-file putStaged()',
	array(
		array( $legacy_raw_replay->status, $legacy_raw_replay->headers['Idempotent-Replayed'] ?? null, $legacy_raw_replay->data ),
		array( $legacy_staged_replay->status, $legacy_staged_replay->headers['Idempotent-Replayed'] ?? null, $legacy_staged_replay->data ),
		array( $legacy_lost_replay->status, $legacy_lost_replay->headers['Idempotent-Replayed'] ?? null, $legacy_lost_replay->data ),
	),
	array(
		array( 201, 'true', $seeded_receipt['data'] ),
		array( 201, 'true', $seeded_receipt['data'] ),
		array( 201, 'true', $seeded_receipt['data'] ),
	)
);

// 5b. Mixed direction A: Raw SignedUpload::put() first -> staged SignedUpload::putStaged() retry (present + unlinked temp file).
$mix_a_bytes = "Raw first then staged\n";
$mix_a_sha   = hash( 'sha256', $mix_a_bytes );
[, $mix_a_ticket] = $wp->call(
	'POST',
	'/files/decks/upload',
	array(
		'filename' => 'mix-a.txt',
		'size'     => strlen( $mix_a_bytes ),
		'sha256'   => $mix_a_sha,
		'key'      => 'mixed/a.txt',
	),
	'alice'
);
parse_str( (string) parse_url( $mix_a_ticket['url'], PHP_URL_QUERY ), $mix_a_q );
$rows_before_a = (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__files' );
wp_set_current_user( 0 );
$mix_a_raw = SignedUpload::put( 'decks', $mix_a_q, $mix_a_bytes, $anon_viewer );
$mix_a_tmp = stage_temp( $mix_a_bytes );
$mix_a_st1 = SignedUpload::putStaged( 'decks', $mix_a_q, $mix_a_tmp, $anon_viewer );
@unlink( $mix_a_tmp );
$mix_a_st2 = SignedUpload::putStaged( 'decks', $mix_a_q, $mix_a_tmp, $anon_viewer, $mix_a_sha );
eq(
	'raw put() followed by staged putStaged() retries replays the single committed file',
	array(
		$mix_a_raw->status,
		$mix_a_raw->data['key'] ?? null,
		$mix_a_st1->headers['Idempotent-Replayed'] ?? null,
		$mix_a_st1->data,
		$mix_a_st2->headers['Idempotent-Replayed'] ?? null,
		$mix_a_st2->data,
		(int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__files' ) - $rows_before_a,
	),
	array( 201, 'mixed/a.txt', 'true', $mix_a_raw->data, 'true', $mix_a_raw->data, 1 )
);
$mix_a_tampered = stage_temp( str_rot13( $mix_a_bytes ) );
problem( 'raw put() followed by tampered putStaged() returns 409 idempotency_mismatch', static fn () => SignedUpload::putStaged( 'decks', $mix_a_q, $mix_a_tampered, $anon_viewer ), 409, 'idempotency_mismatch' );
@unlink( $mix_a_tampered );
problem( 'raw put() followed by wrong-digest lost-file putStaged() returns 409 idempotency_mismatch', static fn () => SignedUpload::putStaged( 'decks', $mix_a_q, $mix_a_tampered, $anon_viewer, hash( 'sha256', str_rot13( $mix_a_bytes ) ) ), 409, 'idempotency_mismatch' );

// 5c. Mixed direction B: Staged SignedUpload::putStaged() first -> raw SignedUpload::put() retry.
$mix_b_bytes = "Staged first then raw\n";
$mix_b_sha   = hash( 'sha256', $mix_b_bytes );
[, $mix_b_ticket] = $wp->call(
	'POST',
	'/files/decks/upload',
	array(
		'filename' => 'mix-b.txt',
		'size'     => strlen( $mix_b_bytes ),
		'sha256'   => $mix_b_sha,
		'key'      => '/mixed/b.txt',
	),
	'alice'
);
parse_str( (string) parse_url( $mix_b_ticket['url'], PHP_URL_QUERY ), $mix_b_q );
$rows_before_b = (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__files' );
$mix_b_tmp     = stage_temp( $mix_b_bytes );
wp_set_current_user( 0 );
$mix_b_st  = SignedUpload::putStaged( 'decks', $mix_b_q, $mix_b_tmp, $anon_viewer, $mix_b_sha );
$mix_b_raw = SignedUpload::put( 'decks', $mix_b_q, $mix_b_bytes, $anon_viewer );
eq(
	'staged putStaged() followed by raw put() retry replays the single committed file',
	array(
		$mix_b_st->status,
		is_file( $mix_b_tmp ),
		$mix_b_st->data['key'] ?? null,
		$mix_b_raw->headers['Idempotent-Replayed'] ?? null,
		$mix_b_raw->data,
		(int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__files' ) - $rows_before_b,
	),
	array( 201, false, 'mixed/b.txt', 'true', $mix_b_st->data, 1 )
);
problem( 'staged putStaged() followed by tampered raw put() returns 409 idempotency_mismatch', static fn () => SignedUpload::put( 'decks', $mix_b_q, str_rot13( $mix_b_bytes ), $anon_viewer ), 409, 'idempotency_mismatch' );

// Revoked creator permission on putStaged() wins over byte count, digest mismatch, missing file, AND blocks replays.
$alice_user = get_userdata( $alice_id );
$alice_user->set_role( 'subscriber' );
$wrong_size_tmp = stage_temp( $mix_b_bytes . '!' );
problem( 'revoked create permission takes precedence over byte count on putStaged()', static fn () => SignedUpload::putStaged( 'decks', $mix_b_q, $wrong_size_tmp, $anon_viewer ), 403, 'forbidden' );
problem( 'revoked create permission takes precedence over missing file without verified_sha256 on putStaged()', static fn () => SignedUpload::putStaged( 'decks', $mix_b_q, '/nonexistent/revoked.tmp', $anon_viewer ), 403, 'forbidden' );
problem( 'revoked create permission takes precedence over mismatched verified_sha256 on putStaged()', static fn () => SignedUpload::putStaged( 'decks', $mix_b_q, $wrong_size_tmp, $anon_viewer, str_repeat( 'f', 64 ) ), 403, 'forbidden' );
problem( 'revoked create permission blocks putStaged() lost-response replay', static fn () => SignedUpload::putStaged( 'decks', $mix_b_q, $mix_b_tmp, $anon_viewer, $mix_b_sha ), 403, 'forbidden' );
@unlink( $wrong_size_tmp );
$alice_user->set_role( 'author' );

// Scalar JSON bodies to SignedUpload::issue() return 422 invalid_input (never 500 TypeError).
wp_set_current_user( $alice_id );
$alice_auth_viewer = new Viewer( \SpacePress\Wp\WpAuth::active( get_userdata( $alice_id ) ) );
foreach ( array( 'null', 'true', '42', '"hello"' ) as $scalar_json ) {
	problem( "SignedUpload::issue rejects scalar JSON $scalar_json with 422", static fn () => SignedUpload::issue( 'decks', $scalar_json, $alice_auth_viewer ), 422, 'invalid_input', '/filename' );
}
wp_set_current_user( 0 );

// ================================================================ 6. Projected-principal commitStaged() validation & JSON fingerprint binding

wp_set_current_user( 0 );
\SpacePress\db()->setActor( null );
$projected      = new Viewer( array( 'id' => $alice_id, 'role' => 'author' ) );
$streamed_bytes = "Streamed tus payload\n";
$streamed_sha   = hash( 'sha256', $streamed_bytes );
$staged_path    = stage_temp( $streamed_bytes );
$idem_key       = hash( 'sha256', 'tus-upload-001' );

problem( 'commitStaged enforces create rule for anonymous viewer', static fn () => Files::commitStaged( 'decks', $staged_path, 'deck.txt', $streamed_sha, $anon_viewer, key: 'tus/deck.txt', idempotency_key: $idem_key ), 401, 'unauthenticated' );
problem( 'commitStaged enforces create rule for below-role projected viewer', static fn () => Files::commitStaged( 'decks', $staged_path, 'deck.txt', $streamed_sha, $sub_viewer, key: 'tus/deck.txt', idempotency_key: $idem_key ), 403, 'forbidden' );

$before_count = (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__files' );
$before_rcpts = (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__receipts' );
problem( 'commitStaged rejects wrong sha256 digest', static fn () => Files::commitStaged( 'decks', $staged_path, 'deck.txt', str_repeat( '0', 64 ), $projected, key: 'tus/deck.txt', idempotency_key: $idem_key ), 422, 'file_digest_mismatch', '/file' );
$bad_mime_bytes = "\x89PNG\r\n\x1a\n" . str_repeat( "\0", 16 );
$bad_mime_path  = stage_temp( $bad_mime_bytes );
problem( 'commitStaged enforces MIME sniffing against bucket accept list', static fn () => Files::commitStaged( 'decks', $bad_mime_path, 'fake.txt', hash( 'sha256', $bad_mime_bytes ), $projected, key: 'tus/fake.txt', idempotency_key: $idem_key ), 422, 'invalid_input', '/file' );
@unlink( $bad_mime_path );
problem( 'commitStaged rejects expected_size mismatch', static fn () => Files::commitStaged( 'decks', $staged_path, 'deck.txt', $streamed_sha, $projected, key: 'tus/deck.txt', idempotency_key: $idem_key, expected_size: strlen( $streamed_bytes ) + 1 ), 422, 'invalid_input', '/size' );
eq(
	'rejected staged commits leave no rows or receipts and keep global user untouched',
	array(
		(int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__files' ),
		(int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__receipts' ),
		get_current_user_id(),
		\SpacePress\db()->actor(),
	),
	array( $before_count, $before_rcpts, 0, null )
);

$commit_res = Files::commitStaged( 'decks', $staged_path, '', $streamed_sha, $projected, key: '/tus/uploads/deck.txt', idempotency_key: $idem_key, expected_size: strlen( $streamed_bytes ) );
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
	array( 201, 'private, no-store', 'decks', 'deck.txt', 'tus/uploads/deck.txt', $streamed_sha, strlen( $streamed_bytes ), false, false, 0, null )
);

$replay_res = Files::commitStaged( 'decks', $staged_path, '', $streamed_sha, $projected, key: 'tus/uploads/deck.txt', idempotency_key: $idem_key, expected_size: strlen( $streamed_bytes ) );
eq( 'commitStaged replays idempotently after temp file removal', array( $replay_res->status, $replay_res->headers['Idempotent-Replayed'] ?? null, $replay_res->data ), array( 201, 'true', $commit_res->data ) );

$retry_staged = static fn ( string $bytes ) => Files::commitStaged( 'decks', stage_temp( $bytes ), '', $streamed_sha, $projected, key: 'tus/uploads/deck.txt', idempotency_key: $idem_key, expected_size: strlen( $streamed_bytes ) );
eq( 'commitStaged replays matching bytes staged again', $retry_staged( $streamed_bytes )->data, $commit_res->data );
problem( 'commitStaged rejects different bytes with unchanged metadata', static fn () => $retry_staged( strrev( $streamed_bytes ) ), 409, 'idempotency_mismatch' );

// Mutating any metadata field on the same idempotency_key must trigger 409 idempotency_mismatch.
problem( 'commitStaged refuses same idempotency_key with different sha256', static fn () => Files::commitStaged( 'decks', $staged_path, '', hash( 'sha256', 'other' ), $projected, key: 'tus/uploads/deck.txt', idempotency_key: $idem_key, expected_size: strlen( $streamed_bytes ) ), 409, 'idempotency_mismatch' );
problem( 'commitStaged refuses same idempotency_key with different key', static fn () => Files::commitStaged( 'decks', $staged_path, '', $streamed_sha, $projected, key: 'tus/uploads/other.txt', idempotency_key: $idem_key, expected_size: strlen( $streamed_bytes ) ), 409, 'idempotency_mismatch' );
problem( 'commitStaged refuses same idempotency_key with different bucket', static fn () => Files::commitStaged( 'shared', $staged_path, '', $streamed_sha, $projected, key: 'tus/uploads/deck.txt', idempotency_key: $idem_key, expected_size: strlen( $streamed_bytes ) ), 409, 'idempotency_mismatch' );
$revoked_projected = new Viewer( array( 'id' => $alice_id, 'role' => 'subscriber' ) );
problem( 'revoked projected principal cannot replay staged commit receipt', static fn () => Files::commitStaged( 'decks', $staged_path, '', $streamed_sha, $revoked_projected, key: 'tus/uploads/deck.txt', idempotency_key: $idem_key, expected_size: strlen( $streamed_bytes ) ), 403, 'forbidden' );

// 6b. Monorepo #7561 compatibility:
// (a) FileStorage remains backward-compatible with original 10-method implementations (no fatal error).
// (b) A pre-seeded #7561 JSON receipt (`['bucket', 'filename', 'size', 'sha256']` in `files:put`) replays via commitStaged().
$legacy_storage = new class() implements \SpacePress\Media\FileStorage {
	public function secret(): string { return str_repeat( 's', 32 ); }
	public function unavailable(): ?string { return null; }
	public function store( string $source, array $row ): void {}
	public function insert( array $row ): int { return 1; }
	public function getMany( array $ids, bool $including_retired = false ): array { return array(); }
	public function set_retired( int $id, bool $retired ): void {}
	public function intact( array $row ): bool { return true; }
	public function stream( string $rel, ?array $verify = null, bool $head = false ): string|\Closure { return ''; }
	public function apiUrl( string $route ): string { return $route; }
	public function describe(): array { return array(); }
};
eq( 'original 10-method FileStorage implementations remain source-compatible', $legacy_storage instanceof \SpacePress\Media\FileStorage && ! ( $legacy_storage instanceof \SpacePress\Media\IndexedFileStorage ), true );

$mono_bytes = "Monorepo direct\n";
$mono_sha   = hash( 'sha256', $mono_bytes );
$mono_key   = hash( 'sha256', 'sf-bucket-upload:upl_7561_001' );
$mono_hash  = hash(
	'sha256',
	json_encode(
		array(
			'bucket'   => 'decks',
			'filename' => 'café.txt',
			'size'     => strlen( $mono_bytes ),
			'sha256'   => $mono_sha,
		),
		JSON_THROW_ON_ERROR
	)
);
$mono_seeded = array(
	'status' => 201,
	'data'   => array(
		'id'       => 75610,
		'bucket'   => 'decks',
		'filename' => 'café.txt',
		'mime'     => 'text/plain',
		'size'     => strlen( $mono_bytes ),
		'sha256'   => $mono_sha,
	),
);
$wp->connection()->run(
	'INSERT INTO `' . $prefix . 'sp__receipts` (`scope`, `key`, `userId`, `inputHash`, `state`, `result`, `createdAt`) VALUES (?, ?, ?, ?, \'done\', ?, ?)',
	array( 'files:put', $mono_key, $alice_id, $mono_hash, serialize( $mono_seeded ), '2026-12-20T00:00:00.000Z' )
);
$mono_replay = Files::commitStaged(
	'decks',
	'/nonexistent/already-consumed-tmp',
	'café.txt',
	$mono_sha,
	$projected,
	key: null,
	idempotency_key: $mono_key,
	expected_size: strlen( $mono_bytes ),
	receipt_only: true,
	receipt_scope: 'files:put'
);
eq(
	'commitStaged replays pre-existing monorepo #7561 JSON files:put receipts byte-for-byte',
	array( $mono_replay->status, $mono_replay->headers['Idempotent-Replayed'] ?? null, $mono_replay->data ),
	array( 201, 'true', $mono_seeded['data'] )
);

// (c) #7561 >200-char filename boundary: descriptor hashes the incoming filename (not truncated 200-char storage name).
$long_filename  = str_repeat( 'a', 200 ) . '.txt';
$long_other     = str_repeat( 'a', 200 ) . '.bin';
$long_bytes     = "Long filename boundary\n";
$long_sha       = hash( 'sha256', $long_bytes );
$long_idem_key  = hash( 'sha256', 'sf-bucket-upload:upl_7561_long_001' );
$long_hash_7561 = hash(
	'sha256',
	json_encode(
		array(
			'bucket'   => 'decks',
			'filename' => $long_filename,
			'size'     => strlen( $long_bytes ),
			'sha256'   => $long_sha,
		),
		JSON_THROW_ON_ERROR
	)
);
$long_seeded = array(
	'status' => 201,
	'data'   => array(
		'id'       => 75611,
		'bucket'   => 'decks',
		'filename' => Files::filename( $long_filename ),
		'mime'     => 'text/plain',
		'size'     => strlen( $long_bytes ),
		'sha256'   => $long_sha,
	),
);
$wp->connection()->run(
	'INSERT INTO `' . $prefix . 'sp__receipts` (`scope`, `key`, `userId`, `inputHash`, `state`, `result`, `createdAt`) VALUES (?, ?, ?, ?, \'done\', ?, ?)',
	array( 'files:put', $long_idem_key, $alice_id, $long_hash_7561, serialize( $long_seeded ), '2026-12-20T00:00:00.000Z' )
);
$long_replay = Files::commitStaged(
	'decks',
	'/nonexistent/already-consumed-long-tmp',
	$long_filename,
	$long_sha,
	$projected,
	key: null,
	idempotency_key: $long_idem_key,
	expected_size: strlen( $long_bytes ),
	receipt_only: true,
	receipt_scope: 'files:put'
);
eq(
	'commitStaged replays #7561 files:put receipt across >200-char filename boundary',
	array( $long_replay->status, $long_replay->headers['Idempotent-Replayed'] ?? null, $long_replay->data ),
	array( 201, 'true', $long_seeded['data'] )
);
problem(
	'commitStaged rejects different >200-char filename sharing the same 200-char prefix with 409',
	static fn () => Files::commitStaged(
		'decks',
		'/nonexistent/already-consumed-long-tmp',
		$long_other,
		$long_sha,
		$projected,
		key: null,
		idempotency_key: $long_idem_key,
		expected_size: strlen( $long_bytes ),
		receipt_only: true,
		receipt_scope: 'files:put'
	),
	409,
	'idempotency_mismatch'
);

// Single-sanitization filename check: a filename with a space at character 200 keeps the exact
// same stored filename through commitStaged() as through direct Files::upload().
$space200_name  = str_repeat( 'a', 199 ) . ' .txt';
$space200_bytes = "Space at 200\n";
$space200_tmp   = stage_temp( $space200_bytes );
$space200_res   = Files::commitStaged( 'shared', $space200_tmp, $space200_name, hash( 'sha256', $space200_bytes ), $projected, expected_size: strlen( $space200_bytes ) );
@unlink( $space200_tmp );
eq( 'commitStaged sanitizes filename once identically to Files::upload()', $space200_res->data['filename'] ?? null, Files::filename( $space200_name ) );

// (d) Case-sensitive bucket isolation: a newer row in a differently cased bucket ('Decks') never shadows 'decks'.
$decks_bytes_before = Files::storage()->usedBytes( 'decks' );
$wp->connection()->run(
	'INSERT INTO `' . $prefix . 'sp__files` (`app`, `bucket`, `filename`, `mime`, `size`, `path`, `ownerId`, `createdAt`) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
	array( \SpacePress\db()->schema()->name(), 'Decks', 'shadow.txt', 'text/plain', 999, 'Decks/shadow', $bob_id, '2026-12-20T00:00:00.000Z' )
);
$shadow_id = (int) $wp->scalar( 'SELECT MAX(id) FROM {prefix}sp__files' );
$wp->connection()->run(
	'INSERT INTO `' . $prefix . 'sp__file_state` (`id`, `sha256`, `retired`, `object_key`) VALUES (?, ?, 0, ?)',
	array( $shadow_id, str_repeat( 'c', 64 ), 'mixed/a.txt' )
);
eq( 'the shadow row counts towards its own bucket', Files::storage()->usedBytes( 'Decks' ), 999 );
$found_decks_key  = Files::storage()->findByKey( 'decks', 'mixed/a.txt' );
$listed_decks_key = Files::storage()->listByPrefix( 'decks', 'mixed/' );
eq(
	'findByKey, listByPrefix, and usedBytes isolate differently cased bucket names exactly',
	array(
		$found_decks_key['bucket'] ?? null,
		(int) ( $found_decks_key['id'] ?? 0 ) !== $shadow_id,
		array_values( array_unique( array_column( $listed_decks_key, 'bucket' ) ) ),
		Files::storage()->usedBytes( 'decks' ),
	),
	array( 'decks', true, array( 'decks' ), $decks_bytes_before )
);
$wp->connection()->run( 'DELETE FROM `' . $prefix . 'sp__file_state` WHERE `id` = ?', array( $shadow_id ) );
$wp->connection()->run( 'DELETE FROM `' . $prefix . 'sp__files` WHERE `id` = ?', array( $shadow_id ) );

// ================================================================ 7. Multi-process quota concurrency (Bucket quota + Cross-bucket Space quota)

// 7a. Bucket quota concurrency: 4 parallel OS workers each uploading 15 bytes into `decks` with 30 bytes remaining.
$decks_baseline = Files::storage()->usedBytes( 'decks' );
update_option( 'sp_test_bucket_quota_decks', (string) ( $decks_baseline + 30 ) );
delete_option( 'sp_test_space_quota' );

$bucket_jobs = array();
$bucket_tmps = array();
for ( $i = 0; $i < 4; $i++ ) {
	$bytes           = sprintf( "bucket-race-%02d\n", $i ); // 15 bytes each
	$tmp             = stage_temp( $bytes );
	$bucket_tmps[]   = $tmp;
	$bucket_jobs[]   = array(
		'mode'           => 'commitStaged',
		'bucket'         => 'decks',
		'tmpPath'        => $tmp,
		'filename'       => "race-$i.txt",
		'key'            => "race/bucket-$i.txt",
		'sha256'         => hash( 'sha256', $bytes ),
		'size'           => strlen( $bytes ),
		'idempotencyKey' => hash( 'sha256', "bucket-race-$i" ),
		'userId'         => $alice_id,
		'role'           => 'author',
	);
}
$bucket_results  = run_concurrent_workers( $wp, $bucket_jobs );
$bucket_statuses = array_column( $bucket_results, 'status' );
sort( $bucket_statuses );
foreach ( $bucket_tmps as $tmp ) {
	@unlink( $tmp );
}
eq(
	'concurrent bucket uploads enforce exact bucket quota without overshoot or busy errors',
	array( $bucket_statuses, Files::storage()->usedBytes( 'decks' ) - $decks_baseline ),
	array( array( 201, 201, 413, 413 ), 30 )
);
eq(
	'rejected concurrent bucket workers report quota_exceeded',
	array_values( array_map( static fn ( array $r ) => $r['code'] ?? null, array_filter( $bucket_results, static fn ( array $r ) => 413 === ( $r['status'] ?? 0 ) ) ) ),
	array( 'quota_exceeded', 'quota_exceeded' )
);

// 7b. Cross-bucket Space quota concurrency: 4 parallel OS workers (2 in `decks` via signedPut + 2 in `shared` via commitStaged),
// each 10 bytes, with Space quota = total_used + 20.
update_option( 'sp_test_bucket_quota_decks', '__none__' );
$space_baseline = Files::storage()->usedBytes( null );
update_option( 'sp_test_space_quota', (string) ( $space_baseline + 20 ) );

$space_jobs = array();
$space_tmps = array();
for ( $i = 0; $i < 2; $i++ ) {
	$bytes = sprintf( "sp-deck-%d\n", $i ); // 10 bytes
	$sha   = hash( 'sha256', $bytes );
	[, $t] = $wp->call(
		'POST',
		'/files/decks/upload',
		array(
			'filename' => "sd-$i.txt",
			'size'     => strlen( $bytes ),
			'sha256'   => $sha,
			'key'      => "race/space-deck-$i.txt",
		),
		'alice'
	);
	parse_str( (string) parse_url( $t['url'], PHP_URL_QUERY ), $q );
	$space_jobs[] = array(
		'mode'   => 'signedPut',
		'bucket' => 'decks',
		'query'  => $q,
		'body'   => $bytes,
		'userId' => $alice_id,
		'role'   => 'author',
	);
}
for ( $i = 0; $i < 2; $i++ ) {
	$bytes        = sprintf( "sp-shrd-%d\n", $i ); // 10 bytes
	$tmp          = stage_temp( $bytes );
	$space_tmps[] = $tmp;
	$space_jobs[] = array(
		'mode'           => 'commitStaged',
		'bucket'         => 'shared',
		'tmpPath'        => $tmp,
		'filename'       => "ss-$i.txt",
		'key'            => "race/space-shared-$i.txt",
		'sha256'         => hash( 'sha256', $bytes ),
		'size'           => strlen( $bytes ),
		'idempotencyKey' => hash( 'sha256', "space-race-shared-$i" ),
		'userId'         => $alice_id,
		'role'           => 'author',
	);
}
$space_results  = run_concurrent_workers( $wp, $space_jobs );
$space_statuses = array_column( $space_results, 'status' );
sort( $space_statuses );
foreach ( $space_tmps as $tmp ) {
	@unlink( $tmp );
}
eq(
	'concurrent cross-bucket uploads enforce exact Space quota across signedPut and commitStaged without overshoot',
	array( $space_statuses, Files::storage()->usedBytes( null ) - $space_baseline ),
	array( array( 201, 201, 413, 413 ), 20 )
);
eq(
	'rejected concurrent Space workers report quota_exceeded',
	array_values( array_map( static fn ( array $r ) => $r['code'] ?? null, array_filter( $space_results, static fn ( array $r ) => 413 === ( $r['status'] ?? 0 ) ) ) ),
	array( 'quota_exceeded', 'quota_exceeded' )
);

// 7c. Concurrent mixed raw `signedPut` + staged `putStaged` race on the exact same signed grant
// while a bucket quota allows only ONE copy (verifying single commit + idempotent replay under race).
delete_option( 'sp_test_space_quota' );
$race_grant_bytes = "Same-grant race\n"; // 16 bytes
$race_grant_sha   = hash( 'sha256', $race_grant_bytes );
$race_decks_base  = Files::storage()->usedBytes( 'decks' );
update_option( 'sp_test_bucket_quota_decks', (string) ( $race_decks_base + strlen( $race_grant_bytes ) ) );
[, $race_ticket] = $wp->call(
	'POST',
	'/files/decks/upload',
	array(
		'filename' => 'same-grant.txt',
		'size'     => strlen( $race_grant_bytes ),
		'sha256'   => $race_grant_sha,
		'key'      => 'race/same-grant.txt',
	),
	'alice'
);
parse_str( (string) parse_url( $race_ticket['url'], PHP_URL_QUERY ), $race_q );
$race_tmp      = stage_temp( $race_grant_bytes );
$rows_pre_race = (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__files' );
$mixed_race    = run_concurrent_workers(
	$wp,
	array(
		array(
			'mode'   => 'signedPut',
			'bucket' => 'decks',
			'query'  => $race_q,
			'body'   => $race_grant_bytes,
			'userId' => $alice_id,
			'role'   => 'author',
		),
		array(
			'mode'    => 'putStaged',
			'bucket'  => 'decks',
			'query'   => $race_q,
			'tmpPath' => $race_tmp,
			'sha256'  => $race_grant_sha,
			'userId'  => $alice_id,
			'role'    => 'author',
		),
	)
);
@unlink( $race_tmp );
$race_replayed = array_map( static fn ( array $r ) => $r['replayed'] ?? null, $mixed_race );
sort( $race_replayed );
eq(
	'concurrent raw put() and staged putStaged() on one grant commit once and replay cleanly at 100% quota',
	array(
		array_column( $mixed_race, 'status' ),
		$mixed_race[0]['data'] ?? null,
		$race_replayed,
		(int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__files' ) - $rows_pre_race,
		Files::storage()->usedBytes( 'decks' ) - $race_decks_base,
	),
	array(
		array( 201, 201 ),
		$mixed_race[1]['data'] ?? null,
		array( null, 'true' ),
		1,
		strlen( $race_grant_bytes ),
	)
);

// 7d. Deferred db()->reading() quota concurrency: 4 parallel OS workers calling no-key commitStaged()
// inside db()->reading() must materialize BEGIN IMMEDIATE before the quota SUM executes.
delete_option( 'sp_test_space_quota' );
$reading_baseline = Files::storage()->usedBytes( 'decks' );
update_option( 'sp_test_bucket_quota_decks', (string) ( $reading_baseline + 20 ) );
$reading_jobs = array();
$reading_tmps = array();
for ( $i = 0; $i < 4; $i++ ) {
	$bytes          = sprintf( "rd-race-%d\n", $i ); // 10 bytes each
	$tmp            = stage_temp( $bytes );
	$reading_tmps[] = $tmp;
	$reading_jobs[] = array(
		'mode'     => 'readingCommitStaged',
		'bucket'   => 'decks',
		'tmpPath'  => $tmp,
		'filename' => "reading-$i.txt",
		'sha256'   => hash( 'sha256', $bytes ),
		'size'     => strlen( $bytes ),
		'userId'   => $alice_id,
		'role'     => 'author',
	);
}
$reading_results  = run_concurrent_workers( $wp, $reading_jobs );
$reading_statuses = array_column( $reading_results, 'status' );
sort( $reading_statuses );
foreach ( $reading_tmps as $tmp ) {
	@unlink( $tmp );
}
eq(
	'concurrent no-key uploads inside deferred db()->reading() serialize quota checks before SUM',
	array( $reading_statuses, Files::storage()->usedBytes( 'decks' ) - $reading_baseline ),
	array( array( 201, 201, 413, 413 ), 20 )
);

// 8. Revision restore enforces bucket and Space byte quotas under the quota lock.
delete_option( 'sp_test_space_quota' );
update_option( 'sp_test_bucket_quota_decks', '__none__' );
$restore_bytes = "restore-quota-16"; // 16 bytes
$restore_tmp   = stage_temp( $restore_bytes );
$restore_row   = Files::commitStaged( 'decks', $restore_tmp, 'restore.txt', hash( 'sha256', $restore_bytes ), $projected, expected_size: strlen( $restore_bytes ) )->data;
@unlink( $restore_tmp );
$restore_id = (int) $restore_row['id'];
Files::delete( 'decks', $restore_id, $projected );
$restore_columns = array(
	'doc' => array(
		'type'   => 'file',
		'bucket' => 'decks',
	),
);
$used_retired_decks = Files::storage()->usedBytes( 'decks' );
$used_retired_space = Files::storage()->usedBytes( null );

// Tight bucket quota refuses restore and keeps the file retired.
update_option( 'sp_test_bucket_quota_decks', (string) ( $used_retired_decks + strlen( $restore_bytes ) - 1 ) );
problem(
	'restore_references enforces bucket quota before un-retiring files',
	static fn () => Files::restore_references( $restore_columns, array( 'doc' => $restore_id ), $projected ),
	413,
	'quota_exceeded',
	'/size'
);
eq( 'rejected bucket-quota restore keeps file retired', Files::storage()->getMany( array( $restore_id ), true )[ $restore_id ]['retired'] ?? null, true );

// Tight Space quota refuses restore even when bucket quota is unlimited.
update_option( 'sp_test_bucket_quota_decks', '__none__' );
update_option( 'sp_test_space_quota', (string) ( $used_retired_space + strlen( $restore_bytes ) - 1 ) );
problem(
	'restore_references enforces Space quota before un-retiring files',
	static fn () => Files::restore_references( $restore_columns, array( 'doc' => $restore_id ), $projected ),
	413,
	'quota_exceeded',
	'/size'
);
eq( 'rejected space-quota restore keeps file retired', Files::storage()->getMany( array( $restore_id ), true )[ $restore_id ]['retired'] ?? null, true );

// Exact fitting bucket + Space quota allows restore and counts the file again.
update_option( 'sp_test_bucket_quota_decks', (string) ( $used_retired_decks + strlen( $restore_bytes ) ) );
update_option( 'sp_test_space_quota', (string) ( $used_retired_space + strlen( $restore_bytes ) ) );
Files::restore_references( $restore_columns, array( 'doc' => $restore_id ), $projected );
eq(
	'restore_references un-retires file when bucket and Space quotas permit',
	array(
		Files::storage()->getMany( array( $restore_id ), true )[ $restore_id ]['retired'] ?? null,
		Files::storage()->usedBytes( 'decks' ) - $used_retired_decks,
	),
	array( false, strlen( $restore_bytes ) )
);

// Concurrent restores of the same retired file at exact quota never double-count its bytes.
Files::delete( 'decks', $restore_id, $projected );
$concurrent_restore = run_concurrent_workers(
	$wp,
	array(
		array(
			'mode'   => 'restoreRef',
			'bucket' => 'decks',
			'fileId' => $restore_id,
			'userId' => $alice_id,
			'role'   => 'author',
		),
		array(
			'mode'   => 'restoreRef',
			'bucket' => 'decks',
			'fileId' => $restore_id,
			'userId' => $alice_id,
			'role'   => 'author',
		),
	)
);
eq(
	'concurrent restores of the same retired file at exact quota both succeed without double-counting',
	array(
		array_column( $concurrent_restore, 'status' ),
		Files::storage()->getMany( array( $restore_id ), true )[ $restore_id ]['retired'] ?? null,
		Files::storage()->usedBytes( 'decks' ) - $used_retired_decks,
	),
	array( array( 200, 200 ), false, strlen( $restore_bytes ) )
);

delete_option( 'sp_test_space_quota' );
update_option( 'sp_test_bucket_quota_decks', '__none__' );

// The newest live version owns the key, even when it belongs to a different author.
$replacement = Files::commitStaged( 'decks', stage_temp( 'new version' ), 'new.txt', hash( 'sha256', 'new version' ), $bob_viewer, key: 'slides/q1.txt' );
problem( 'the previous owner cannot read the replacement by key', static fn () => Files::getByKey( 'decks', 'slides/q1.txt', $alice_viewer ), 403, 'forbidden' );
eq( 'listing does not resurrect an older version for the previous owner', Files::listByPrefix( 'decks', 'slides/q1.txt', $alice_viewer ), array() );
eq( 'listing returns the current version for its owner', array_column( Files::listByPrefix( 'decks', 'slides/q1.txt', $bob_viewer ), 'id' ), array( $replacement->data['id'] ) );

// A receipt-only retry cannot replay a signed URL, or vice versa.
foreach ( array( false, true ) as $only ) {
	$mode_key = $only ? 'receipt-only' : 'full-response';
	$path     = stage_temp( 'response mode' );
	$commit   = static fn ( bool $mode ) => Files::commitStaged( 'shared', $path, 'mode.txt', hash( 'sha256', 'response mode' ), $alice_viewer, idempotency_key: $mode_key, receipt_only: $mode );
	$first    = $commit( $only );
	eq( "signed URL presence for $mode_key", isset( $first->data['url'] ), ! $only );
	eq( "same-mode retry replays $mode_key", $commit( $only )->data, $first->data );
	problem( "changing the response mode rejects $mode_key replay", static fn () => $commit( ! $only ), 409, 'idempotency_mismatch' );
}

delete_option( 'sp_test_bucket_quota_decks' );

finish( 'files_staged' );
