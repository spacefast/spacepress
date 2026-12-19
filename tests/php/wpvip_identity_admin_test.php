<?php

declare(strict_types=1);

/*
 * WPVIP query optimization behavioral & query-budget tests for SpacePress Identity
 * (`runtime/identity/src/`) and SpacePress Admin (`runtime/admin/lib/`).
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$admin = var_export( dirname( __DIR__, 2 ) . '/runtime/admin/spacepress-admin.php', true );
$site  = wpSite(
	'wpvip-identity-admin',
	array(
		'schema'    => array(
			'name'        => 'wpvip-identity-admin',
			'collections' => array(),
			'taxonomies'  => array(
				'topics' => array(
					'key'          => 'topics',
					'label'        => 'Topics',
					'hierarchical' => true,
					'taxonomy'     => true,
					'primaryKey'   => 'id',
					'columns'      => array(
						'id'          => array( 'type' => 'integer', 'primaryKey' => true, 'autoIncrement' => true, 'notNull' => true ),
						'name'        => array( 'type' => 'text', 'notNull' => true ),
						'slug'        => array( 'type' => 'slug', 'notNull' => true, 'source' => 'name' ),
						'description' => array( 'type' => 'text', 'notNull' => true, 'default' => array( 'value' => '' ) ),
						'parent'      => array( 'type' => 'integer' ),
						'count'       => array( 'type' => 'integer', 'notNull' => true, 'readOnly' => true ),
						'visibility'  => array( 'type' => 'text', 'default' => array( 'value' => 'public' ) ),
					),
					'access'       => array(
						'read'   => array( 'fn' => 'topics_read' ),
						'create' => array( 'role' => 'editor' ),
						'update' => array( 'role' => 'editor' ),
						'delete' => array( 'role' => 'editor' ),
					),
					'api'          => array( 'list' => true, 'get' => true, 'create' => true, 'update' => true, 'delete' => true ),
					'wp'           => array(
						'taxonomy'       => 'sp_topics',
						'groupKey'       => 'group_sp_topics',
						'metaPrefix'     => 'sp_',
						'fieldKeyPrefix' => 'field_sp_topics_',
						'on'             => array(),
					),
				),
			),
		),
		'functions' => "<?php\nnamespace SpacePressApp;\nfunction topics_read( \\SpacePress\\JsObject \$ctx ) {\n\t\$role = \\SpacePress\\Js::optionalDataGet( \$ctx->p['user'] ?? null, 'role' );\n\treturn in_array( \$role, array( 'admin', 'editor' ), true ) ? true : array( 'visibility' => 'public' );\n}\n",
		'identity'  => true,
		'users'     => array(
			'alpha' => 'author',
			'beta'  => 'author',
			'gamma' => 'subscriber',
			'delta' => 'subscriber',
		),
		'muPlugins' => array( 'admin' => "<?php require_once $admin;" ),
	)
);

global $wpdb;

/**
 * Capture every SQL query executed inside `$fn`.
 *
 * @return array{0: mixed, 1: list<string>}
 */
function capture_queries( callable $fn ): array {
	$queries = array();
	$hook    = static function ( string $sql ) use ( &$queries ): string {
		$queries[] = $sql;
		return $sql;
	};
	add_filter( 'query', $hook );
	try {
		$result = $fn();
	} finally {
		remove_filter( 'query', $hook );
	}
	return array( $result, $queries );
}

$db       = \SpacePress\Identity\Plugin::$db;
$accounts = \SpacePress\Identity\Plugin::$accounts;
$security = \SpacePress\Identity\Plugin::$security;
$sessions = \SpacePress\Identity\Plugin::$sessions;
$admin_id = $site->userId( 'admin' );

// ================================================================ 1. Schema secondary indexes & idempotent upgrade

$expected_indexes = array(
	'sessions'   => array( 'account_created' ),
	'challenges' => array( 'account_purpose_expiry' ),
	'codes'      => array( 'account', 'expiry' ),
	'tokens'     => array( 'session', 'expiry' ),
	'limits'     => array( 'expiry' ),
	'members'    => array( 'account' ),
	'deliveries' => array( 'pending', 'endpoint' ),
);
foreach ( $expected_indexes as $table => $keys ) {
	$present = array_values( array_unique( array_column( $db->rows( "SHOW INDEX FROM {$db->prefix}{$table}" ), 'Key_name' ) ) );
	foreach ( $keys as $key ) {
		check( "schema creates index {$table}.{$key}", in_array( $key, $present, true ), $present );
	}
}
eq( 'schema records sp_identity_index_version', (int) get_option( 'sp_identity_index_version', 0 ), \SpacePress\Identity\Schema::INDEX_VERSION );

// Simulate an existing v4 installation missing a new secondary index and rerun Schema::migrate().
$db->run( "ALTER TABLE {$db->prefix}limits DROP INDEX expiry" );
delete_option( 'sp_identity_index_version' );
eq( 'indexesReady() is false before upgrade marker', \SpacePress\Identity\Schema::indexesReady(), false );
\SpacePress\Identity\Schema::migrate( $db );
$limits_indexes = array_values( array_unique( array_column( $db->rows( "SHOW INDEX FROM {$db->prefix}limits" ), 'Key_name' ) ) );
check( 'Schema::migrate() idempotently adds missing secondary indexes on existing v4 tables', in_array( 'expiry', $limits_indexes, true ), $limits_indexes );
eq( 'indexesReady() is true after upgrade', \SpacePress\Identity\Schema::indexesReady(), true );

// ================================================================ 2. DB::outer_transaction() on host filter, MariaDB, MySQL 8.0, and SQLite

// Verify all three non-SQLite paths in a clean PHP child process (where DB_ENGINE is not 'sqlite'):
// 1. Host filter `sp_identity_in_outer_transaction` (0 probe SQL queries)
// 2. Confirmed MariaDB server (`SELECT @@in_transaction`, never `SAVEPOINT sp_identity_probe`)
// 3. Standard MySQL 8.0 (never sends `SELECT @@in_transaction`; uses savepoint probe cleanly)
$db_src    = var_export( dirname( __DIR__, 2 ) . '/runtime/identity/src/DB.php', true );
$mysql_cmd = escapeshellarg( PHP_BINARY ) . ' -r ' . escapeshellarg(
	"class wpdb {
		public \$prefix = 'wp_';
		public \$dbh;
		public \$last_error = '';
		public \$last_result = [];
		public array \$log = [];
		public int \$in_tx = 0;
		public string \$server_info = '8.0.36';
		public function __construct() { \$this->dbh = new stdClass(); }
		public function db_server_info() { return \$this->server_info; }
		public function suppress_errors(\$s = true) { return false; }
		public function query(\$q) {
			\$this->log[] = \$q;
			if (\$q === 'RELEASE SAVEPOINT sp_identity_probe' && \$this->in_tx === 0) {
				\$this->last_error = 'SAVEPOINT sp_identity_probe does not exist';
				return false;
			}
			\$this->last_error = '';
			return 1;
		}
		public function get_var(\$q = null) {
			\$this->log[] = \$q;
			if (\$q === 'SELECT @@in_transaction') {
				if (stripos(\$this->server_info, 'mariadb') === false) {
					throw new RuntimeException('SELECT @@in_transaction must never run on non-MariaDB MySQL');
				}
				return (string) \$this->in_tx;
			}
			return null;
		}
		public function prepare(\$q, ...\$a) { return \$q; }
	}
	\$GLOBALS['host_outer'] = null;
	function apply_filters(\$tag, \$value) {
		return \$tag === 'sp_identity_in_outer_transaction' && \$GLOBALS['host_outer'] !== null ? \$GLOBALS['host_outer'] : \$value;
	}
	require {$db_src};
	\$stub = new wpdb();
	\$d = new SpacePress\\Identity\\DB(\$stub);

	// 1. Host filter path (0 SQL probes).
	\$GLOBALS['host_outer'] = false;
	\$stub->log = [];
	\$d->transaction(static fn () => 'ok');
	\$host0 = \$stub->log;
	\$GLOBALS['host_outer'] = true;
	\$stub->log = [];
	\$d->transaction(static fn () => 'joined');
	\$host1 = \$stub->log;
	\$GLOBALS['host_outer'] = null;

	// 2. Confirmed MariaDB path (SELECT @@in_transaction, zero SAVEPOINT probe).
	\$stub->server_info = '11.4.2-MariaDB';
	\$stub->in_tx = 0;
	\$stub->log = [];
	\$d->transaction(static fn () => 'ok');
	\$maria0 = \$stub->log;
	\$stub->in_tx = 1;
	\$stub->log = [];
	\$d->transaction(static fn () => 'joined');
	\$maria1 = \$stub->log;

	// 3. Standard MySQL 8.0 path (never SELECT @@in_transaction; savepoint probe).
	\$stub->server_info = '8.0.36';
	\$stub->in_tx = 0;
	\$stub->log = [];
	\$d->transaction(static fn () => 'ok');
	\$mysql0 = \$stub->log;
	\$stub->in_tx = 1;
	\$stub->log = [];
	\$d->transaction(static fn () => 'joined');
	\$mysql1 = \$stub->log;

	echo json_encode(compact('host0', 'host1', 'maria0', 'maria1', 'mysql0', 'mysql1'));"
);
exec( $mysql_cmd . ' 2>&1', $mysql_out, $mysql_rc );
$mysql_res = json_decode( implode( "\n", $mysql_out ), true );
eq(
	'DB::transaction() uses sp_identity_in_outer_transaction filter with 0 SQL probe queries',
	array( $mysql_rc, $mysql_res['host0'] ?? null, $mysql_res['host1'] ?? null ),
	array(
		0,
		array( 'START TRANSACTION', 'COMMIT' ),
		array( 'SAVEPOINT sp_identity_1', 'RELEASE SAVEPOINT sp_identity_1' ),
	)
);
eq(
	'DB::transaction() on confirmed MariaDB probes @@in_transaction (never SAVEPOINT sp_identity_probe)',
	array( $mysql_res['maria0'] ?? null, $mysql_res['maria1'] ?? null ),
	array(
		array( 'SELECT @@in_transaction', 'START TRANSACTION', 'COMMIT' ),
		array( 'SELECT @@in_transaction', 'SAVEPOINT sp_identity_1', 'RELEASE SAVEPOINT sp_identity_1' ),
	)
);
eq(
	'DB::transaction() on standard MySQL 8.0 skips @@in_transaction and uses savepoint probe cleanly',
	array( $mysql_res['mysql0'] ?? null, $mysql_res['mysql1'] ?? null ),
	array(
		array( 'SAVEPOINT sp_identity_probe', 'RELEASE SAVEPOINT sp_identity_probe', 'START TRANSACTION', 'COMMIT' ),
		array( 'SAVEPOINT sp_identity_probe', 'RELEASE SAVEPOINT sp_identity_probe', 'SAVEPOINT sp_identity_1', 'RELEASE SAVEPOINT sp_identity_1' ),
	)
);

// Verify DB::touchStatus() emits sp_identity_touched_status and DB::inAnyTransaction() skips cache writes inside outer tx.
$touched_status_uids = array();
$touch_status_hook   = static function ( int $uid ) use ( &$touched_status_uids ): void {
	$touched_status_uids[] = $uid;
};
add_action( 'sp_identity_touched_status', $touch_status_hook );
$outer_tx_active = false;
$outer_tx_hook   = static function () use ( &$outer_tx_active ): ?bool {
	return $outer_tx_active ? true : null;
};
add_filter( 'sp_identity_in_outer_transaction', $outer_tx_hook );
try {
	$probe_uid = $site->userId( 'delta' );
	$db->touchStatus( $probe_uid );
	eq( 'DB::touchStatus() fires sp_identity_touched_status action', $touched_status_uids, array( $probe_uid ) );

	wp_cache_delete( $probe_uid, \SpacePress\Identity\Accounts::STATUS_CACHE_GROUP );
	$outer_tx_active = true;
	eq( 'DB::inAnyTransaction() reflects active outer host transaction', $db->inAnyTransaction(), true );
	$accounts->status( $probe_uid );
	$cached_in_tx = wp_cache_get( $probe_uid, \SpacePress\Identity\Accounts::STATUS_CACHE_GROUP, false, $found_in_tx );
	eq( 'Accounts::status() does not populate wp_cache during an outer transaction', $found_in_tx, false );
	$accounts->statuses( array( $probe_uid ) );
	wp_cache_get( $probe_uid, \SpacePress\Identity\Accounts::STATUS_CACHE_GROUP, false, $found_batch_tx );
	eq( 'Accounts::statuses() does not populate wp_cache during an outer transaction', $found_batch_tx, false );
	$outer_tx_active = false;
} finally {
	remove_action( 'sp_identity_touched_status', $touch_status_hook );
	remove_filter( 'sp_identity_in_outer_transaction', $outer_tx_hook );
}

// And on SQLite, DB::transaction() still joins an outer transaction cleanly.
$tag = bin2hex( random_bytes( 4 ) );
$wpdb->query( 'START TRANSACTION' );
$db->transaction(
	static function () use ( $db, $tag ): void {
		$db->insert(
			'organizations',
			array(
				'id'         => "org_tx_{$tag}",
				'name'       => 'Tx Org',
				'created_at' => time(),
			)
		);
	}
);
$wpdb->query( 'ROLLBACK' );
eq( 'DB::transaction() joins an outer SQLite transaction and rolls back with it', $db->row( "SELECT id FROM {$db->prefix}organizations WHERE id=%s", "org_tx_{$tag}" ), null );

// ================================================================ 3. Accounts: sargable legacy lookup, status caching/batching, read-only profiles

$legacy_email = "LegacyCase_{$tag}@Example.Test";
$legacy_uid   = wp_insert_user(
	array(
		'user_login'   => "legacy_{$tag}",
		'user_pass'    => wp_generate_password( 24 ),
		'user_email'   => $legacy_email,
		'display_name' => 'Legacy Case',
	)
);
[$resolved_uid, $email_login_queries] = capture_queries(
	static fn () => $accounts->emailLogin( strtolower( $legacy_email ) )
);
eq( 'emailLogin resolves legacy WP user case-insensitively', $resolved_uid, $legacy_uid );
$legacy_user_scans = array_values( array_filter( $email_login_queries, static fn ( string $q ): bool => str_contains( $q, $wpdb->users ) && str_contains( $q, 'user_email' ) && str_starts_with( ltrim( $q ), 'SELECT' ) ) );
eq( 'emailLogin queries wp_users.user_email only once (no duplicate scan in claim())', count( $legacy_user_scans ), 1 );

// Exact + space-padded legacy users sharing one normalized email still trigger ownership_conflict.
$ambig_email = "legacy_ambig_{$tag}@example.test";
wp_insert_user(
	array(
		'user_login'   => "legacy_ambig1_{$tag}",
		'user_pass'    => wp_generate_password( 24 ),
		'user_email'   => $ambig_email,
		'display_name' => 'Legacy Ambig 1',
	)
);
$ambig_uid2 = wp_insert_user(
	array(
		'user_login'   => "legacy_ambig2_{$tag}",
		'user_pass'    => wp_generate_password( 24 ),
		'user_email'   => "tmp_{$ambig_email}",
		'display_name' => 'Legacy Ambig 2',
	)
);
$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->users} SET user_email=%s WHERE ID=%d", " {$ambig_email} ", $ambig_uid2 ) );
$ambig_code = null;
try {
	$accounts->emailLogin( $ambig_email );
} catch ( \SpacePress\Identity\Failure $e ) {
	$ambig_code = $e->kind;
}
eq( 'emailLogin raises ownership_conflict when exact and space-padded legacy users collide', $ambig_code, 'ownership_conflict' );

// Space-padded legacy user_email still resolves existing user instead of creating a duplicate.
$spaced_email = "legacy_spaced_{$tag}@example.test";
$spaced_uid   = wp_insert_user(
	array(
		'user_login'   => "legacy_spaced_{$tag}",
		'user_pass'    => wp_generate_password( 24 ),
		'user_email'   => $spaced_email,
		'display_name' => 'Legacy Spaced',
	)
);
$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->users} SET user_email=%s WHERE ID=%d", "  {$spaced_email}  ", $spaced_uid ) );
eq( 'emailLogin resolves whitespace-padded legacy WP user instead of creating a new account', $accounts->emailLogin( $spaced_email ), $spaced_uid );

// Status caching and invalidation.
$alpha_id = $site->userId( 'alpha' );
$beta_id  = $site->userId( 'beta' );
$gamma_id = $site->userId( 'gamma' );
$delta_id = $site->userId( 'delta' );

wp_cache_delete( $alpha_id, \SpacePress\Identity\Accounts::STATUS_CACHE_GROUP );
[$st1, $q1] = capture_queries( static fn () => $accounts->status( $alpha_id ) );
[$st2, $q2] = capture_queries( static fn () => $accounts->status( $alpha_id ) );
eq( 'Accounts::status() caches none status in wp_cache', array( $st1, $st2, count( $q1 ), count( $q2 ) ), array( 'none', 'none', 1, 0 ) );

$accounts->ensure( $alpha_id );
[$st3, $q3] = capture_queries( static fn () => $accounts->status( $alpha_id ) );
[$st4, $q4] = capture_queries( static fn () => $accounts->status( $alpha_id ) );
eq( 'Accounts::ensure() invalidates cached status and active is cached', array( $st3, $st4, count( $q3 ), count( $q4 ) ), array( 'active', 'active', 1, 0 ) );

$accounts->suspend( $alpha_id, true );
eq( 'Accounts::suspend(true) invalidates cached status immediately', $accounts->status( $alpha_id ), 'suspended' );
$accounts->suspend( $alpha_id, false );
eq( 'Accounts::suspend(false) restores active status', $accounts->status( $alpha_id ), 'active' );

// Native outer SQL transaction rollback must not leave uncommitted active status in wp_cache.
$accounts->suspend( $alpha_id, true );
wp_cache_delete( $alpha_id, \SpacePress\Identity\Accounts::STATUS_CACHE_GROUP );
$wpdb->query( 'BEGIN' );
$db->run( "UPDATE {$db->prefix}accounts SET status='active' WHERE wp_user_id=%d", $alpha_id );
$db->touchStatus( $alpha_id );
eq( 'status() sees uncommitted active inside native outer SQL transaction', $accounts->status( $alpha_id ), 'active' );
eq( 'statuses() sees uncommitted active inside native outer SQL transaction', $accounts->statuses( array( $alpha_id ) )[ $alpha_id ] ?? null, 'active' );
$wpdb->query( 'ROLLBACK' );
eq( 'status() returns suspended after native outer SQL rollback (not cached active)', $accounts->status( $alpha_id ), 'suspended' );
eq( 'statuses() returns suspended after native outer SQL rollback (not cached active)', $accounts->statuses( array( $alpha_id ) )[ $alpha_id ] ?? null, 'suspended' );
$accounts->suspend( $alpha_id, false );
$accounts->status( $alpha_id );

// Batch status loader.
wp_cache_delete( $beta_id, \SpacePress\Identity\Accounts::STATUS_CACHE_GROUP );
wp_cache_delete( $gamma_id, \SpacePress\Identity\Accounts::STATUS_CACHE_GROUP );
wp_cache_delete( $delta_id, \SpacePress\Identity\Accounts::STATUS_CACHE_GROUP );
$accounts->ensure( $beta_id );
$accounts->suspend( $gamma_id, true );
[$batch_statuses, $batch_q] = capture_queries(
	static fn () => $accounts->statuses( array( $alpha_id, $beta_id, $gamma_id, $delta_id ) )
);
eq(
	'Accounts::statuses() returns accurate statuses for cached and uncached users in 1 query',
	array( $batch_statuses[ $alpha_id ], $batch_statuses[ $beta_id ], $batch_statuses[ $gamma_id ], $batch_statuses[ $delta_id ], count( $batch_q ) ),
	array( 'active', 'active', 'suspended', 'none', 1 )
);
// Second read for active/none users hits cache.
[$cached_delta, $delta_q] = capture_queries( static fn () => $accounts->status( $delta_id ) );
eq( 'Accounts::statuses() primes wp_cache for active/none users', array( $cached_delta, count( $delta_q ) ), array( 'none', 0 ) );
$accounts->suspend( $gamma_id, false );

// Read-only Accounts::profiles() & GET /admin/people.
$no_row_uid = wp_insert_user(
	array(
		'user_login'   => "norow_{$tag}",
		'user_pass'    => wp_generate_password( 24 ),
		'user_email'   => "norow_{$tag}@example.test",
		'display_name' => 'No Row User',
	)
);
wp_set_current_user( $admin_id );
$people_req = new WP_REST_Request( 'GET' );
$people_req->set_url_params( array( 'operation' => 'admin/people' ) );
$people_req->set_header( 'Origin', untrailingslashit( home_url() ) );
$people_req->set_header( 'X-WP-Nonce', wp_create_nonce( 'wp_rest' ) );
[$people_res, $people_queries] = capture_queries(
	static fn () => \SpacePress\Identity\Plugin::$api->dispatch( $people_req )
);
wp_set_current_user( 0 );
eq( 'GET /admin/people succeeds', $people_res->get_status(), 200 );
$people_writes = array_values( array_filter( $people_queries, static fn ( string $q ): bool => preg_match( '/^\s*(INSERT|UPDATE|DELETE)\b/i', $q ) === 1 ) );
eq( 'GET /admin/people performs ZERO writes (no INSERT IGNORE)', $people_writes, array() );
check( 'GET /admin/people runs bounded batch queries instead of N+1', count( $people_queries ) <= 8, array( 'count' => count( $people_queries ), 'queries' => $people_queries ) );
eq( 'GET /admin/people does not create an accounts row as a side effect', $accounts->status( $no_row_uid ), 'none' );
$people_by_id = array_column( $people_res->get_data()['data'], null, 'wp_user_id' );
eq( 'GET /admin/people returns active default status for users without an accounts row', $people_by_id[ $no_row_uid ]['status'] ?? null, 'active' );
eq( 'GET /admin/people includes verified emails for identity users', $people_by_id[ $legacy_uid ]['emails'][0]['email'] ?? null, strtolower( $legacy_email ) );

// GET /sessions projection omits secrets and enforces ORDER BY + LIMIT 200.
$sess = $sessions->create( $alpha_id );
$_COOKIE[ \SpacePress\Identity\Sessions::cookieName() ] = $sess['secret'];
$sess_req = new WP_REST_Request( 'GET' );
$sess_req->set_url_params( array( 'operation' => 'sessions' ) );
$sess_req->set_header( 'Origin', untrailingslashit( home_url() ) );
[$sess_res, $sess_queries] = capture_queries(
	static fn () => \SpacePress\Identity\Plugin::$api->dispatch( $sess_req )
);
unset( $_COOKIE[ \SpacePress\Identity\Sessions::cookieName() ] );
eq( 'GET /sessions returns active session list', $sess_res->get_status(), 200 );
$sess_list_sql = array_values( array_filter( $sess_queries, static fn ( string $q ): bool => str_contains( $q, "{$db->prefix}sessions" ) && str_contains( $q, 'LIMIT 200' ) ) );
check( 'GET /sessions selects only non-secret columns with ORDER BY + LIMIT 200', count( $sess_list_sql ) === 1 && ! str_contains( $sess_list_sql[0], 'SELECT *' ) && str_contains( $sess_list_sql[0], 'ORDER BY' ), $sess_list_sql );

// Admin list endpoints have explicit ORDER BY before LIMIT 200.
wp_set_current_user( $admin_id );
$nonce = wp_create_nonce( 'wp_rest' );
foreach ( array( 'admin/applications', 'admin/sessions', 'admin/security-events', 'admin/organizations' ) as $op ) {
	$r = new WP_REST_Request( 'GET' );
	$r->set_url_params( array( 'operation' => $op ) );
	$r->set_header( 'Origin', untrailingslashit( home_url() ) );
	$r->set_header( 'X-WP-Nonce', $nonce );
	[$resp, $qs] = capture_queries( static fn () => \SpacePress\Identity\Plugin::$api->dispatch( $r ) );
	$ordered     = array_values( array_filter( $qs, static fn ( string $q ): bool => str_contains( $q, 'ORDER BY' ) && str_contains( $q, 'LIMIT 200' ) ) );
	check( "GET /{$op} uses explicit ORDER BY with LIMIT 200", 200 === $resp->get_status() && count( $ordered ) === 1, $qs );
}
wp_set_current_user( 0 );

// Organizations & Privacy owner checks use LIMIT 2 FOR UPDATE and still enforce last_owner.
$org_id = 'org_lim_' . bin2hex( random_bytes( 6 ) );
$db->insert(
	'organizations',
	array(
		'id'         => $org_id,
		'name'       => 'Solo Org',
		'created_at' => time(),
	)
);
$db->insert(
	'members',
	array(
		'organization_id' => $org_id,
		'wp_user_id'      => $alpha_id,
		'role'            => 'owner',
	)
);
$privacy = new \SpacePress\Identity\Privacy( $db, $security );
$last_owner_err = null;
[, $owner_queries] = capture_queries(
	static function () use ( $privacy, $alpha_id, &$last_owner_err ): void {
		try {
			$privacy->requireTransferredOwnership( $alpha_id );
		} catch ( \SpacePress\Identity\Failure $e ) {
			$last_owner_err = $e->kind;
		}
	}
);
eq( 'Privacy::requireTransferredOwnership refuses sole owner', $last_owner_err, 'last_owner' );
$owner_limit_sql = array_values( array_filter( $owner_queries, static fn ( string $q ): bool => str_contains( $q, "role='owner' LIMIT 2 FOR UPDATE" ) ) );
eq( 'Privacy::requireTransferredOwnership uses LIMIT 2 FOR UPDATE', count( $owner_limit_sql ), 1 );
$db->run( "DELETE FROM {$db->prefix}members WHERE organization_id=%s", $org_id );
$db->run( "DELETE FROM {$db->prefix}organizations WHERE id=%s", $org_id );

// ================================================================ 4. OidcClient caching, key rotation bypass & 5s timeout

$key1 = openssl_pkey_new( array( 'private_key_bits' => 2048, 'private_key_type' => OPENSSL_KEYTYPE_RSA ) );
$key2 = openssl_pkey_new( array( 'private_key_bits' => 2048, 'private_key_type' => OPENSSL_KEYTYPE_RSA ) );
openssl_pkey_export( $key1, $pem1 );
openssl_pkey_export( $key2, $pem2 );
$active_kid    = 'kid-1';
$active_pem    = $pem1;
$oidc_calls    = array();
$oidc_timeouts = array();
$oidc_issuer   = 'http://127.0.0.1:8080/idp';
$allow_loopback = static fn ( bool $external, string $host ): bool => $external || '127.0.0.1' === $host;
add_filter( 'http_request_host_is_external', $allow_loopback, 10, 2 );
$b64 = static fn ( string $s ): string => rtrim( strtr( base64_encode( $s ), '+/', '-_' ), '=' );
$oidc_http = static function ( mixed $pre, array $args, string $url ) use ( $oidc_issuer, &$active_kid, &$active_pem, &$oidc_calls, &$oidc_timeouts, $b64 ): mixed {
	if ( ! str_starts_with( $url, $oidc_issuer ) ) {
		return $pre;
	}
	$path             = substr( $url, strlen( $oidc_issuer ) );
	$oidc_calls[]     = $path;
	$oidc_timeouts[]  = $args['timeout'] ?? null;
	$answer           = static fn ( array $body ): array => array(
		'headers'  => array(),
		'body'     => json_encode( $body ),
		'response' => array( 'code' => 200, 'message' => 'OK' ),
		'cookies'  => array(),
		'filename' => null,
	);
	if ( '/.well-known/openid-configuration' === $path ) {
		return $answer(
			array(
				'issuer'                 => $oidc_issuer,
				'authorization_endpoint' => $oidc_issuer . '/authorize',
				'token_endpoint'         => $oidc_issuer . '/token',
				'userinfo_endpoint'      => $oidc_issuer . '/userinfo',
				'jwks_uri'               => $oidc_issuer . '/jwks',
			)
		);
	}
	if ( '/jwks' === $path ) {
		$rsa = openssl_pkey_get_details( openssl_pkey_get_private( $active_pem ) )['rsa'];
		return $answer(
			array(
				'keys' => array(
					array(
						'kty' => 'RSA',
						'kid' => $active_kid,
						'alg' => 'RS256',
						'use' => 'sig',
						'n'   => $b64( $rsa['n'] ),
						'e'   => $b64( $rsa['e'] ),
					),
				),
			)
		);
	}
	if ( '/token' === $path ) {
		$nonce  = (string) ( $args['body']['code'] ?? '' );
		$claims = array(
			'iss'   => $oidc_issuer,
			'aud'   => 'client-1',
			'sub'   => 'sub-1',
			'iat'   => time() - 1,
			'exp'   => time() + 300,
			'nonce' => $nonce,
		);
		$jwt    = \SpacePress\Identity\Vendor\Firebase\JWT\JWT::encode( $claims, $active_pem, 'RS256', $active_kid );
		return $answer(
			array(
				'access_token' => 'tok-1',
				'token_type'   => 'Bearer',
				'id_token'     => $jwt,
			)
		);
	}
	if ( '/userinfo' === $path ) {
		return $answer( array( 'sub' => 'sub-1', 'email' => 'oidc@example.test' ) );
	}
	return $pre;
};
add_filter( 'pre_http_request', $oidc_http, 10, 3 );
try {
	$client1 = new \SpacePress\Identity\Providers\OidcClient( $oidc_issuer, 'client-1', '', 'https://site.test/cb' );
	$start1  = $client1->start();
	$fin1    = $client1->finish( $start1['store'], array( 'state' => $start1['store']['state'], 'code' => $start1['store']['nonce'] ) );
	eq( 'OidcClient first flow fetches discovery + token + jwks + userinfo', $oidc_calls, array( '/.well-known/openid-configuration', '/token', '/jwks', '/userinfo' ) );
	eq( 'OidcClient uses 5s timeout on all HTTP calls', array_values( array_unique( $oidc_timeouts ) ), array( 5 ) );
	eq( 'OidcClient first flow returns verified sub', $fin1['claims']['sub'], 'sub-1' );

	// Second flow with a fresh client reuses cached discovery and JWKS!
	$oidc_calls = array();
	$client2    = new \SpacePress\Identity\Providers\OidcClient( $oidc_issuer, 'client-1', '', 'https://site.test/cb' );
	$start2     = $client2->start();
	$fin2       = $client2->finish( $start2['store'], array( 'state' => $start2['store']['state'], 'code' => $start2['store']['nonce'] ) );
	eq( 'OidcClient second flow hits discovery & JWKS caches (no /.well-known or /jwks HTTP calls)', $oidc_calls, array( '/token', '/userinfo' ) );
	eq( 'OidcClient second flow verifies cleanly', $fin2['claims']['sub'], 'sub-1' );

	// Key rotation: new kid triggers ONE cache-bypass refresh of /jwks and succeeds!
	$active_kid = 'kid-2';
	$active_pem = $pem2;
	$oidc_calls = array();
	$client3    = new \SpacePress\Identity\Providers\OidcClient( $oidc_issuer, 'client-1', '', 'https://site.test/cb' );
	$start3     = $client3->start();
	$fin3       = $client3->finish( $start3['store'], array( 'state' => $start3['store']['state'], 'code' => $start3['store']['nonce'] ) );
	eq( 'OidcClient refreshes JWKS once on unknown kid (key rotation)', $oidc_calls, array( '/token', '/jwks', '/userinfo' ) );
	eq( 'OidcClient verifies rotated key token', $fin3['claims']['sub'], 'sub-1' );
} finally {
	remove_filter( 'pre_http_request', $oidc_http, 10 );
}

// ================================================================ 5. Maintenance batch pruning & webhook circuit breaker

$old_exp   = time() - 100000;
$fresh_exp = time() + 100000;
$db->insert( 'limits', array( 'id' => hash( 'sha256', "old_lim_{$tag}" ), 'hits' => 1, 'expires_at' => $old_exp ) );
$db->insert( 'limits', array( 'id' => hash( 'sha256', "new_lim_{$tag}" ), 'hits' => 1, 'expires_at' => $fresh_exp ) );
$db->insert( 'codes', array( 'id' => "old_code_{$tag}", 'wp_user_id' => $alpha_id, 'session_id' => 's', 'client_id' => 'c', 'redirect_uri' => 'https://a.test/cb', 'code_challenge' => str_repeat( 'a', 43 ), 'scope' => 'openid', 'nonce' => str_repeat( 'n', 16 ), 'auth_time' => time(), 'expires_at' => $old_exp ) );
$db->insert( 'codes', array( 'id' => "new_code_{$tag}", 'wp_user_id' => $alpha_id, 'session_id' => 's', 'client_id' => 'c', 'redirect_uri' => 'https://a.test/cb', 'code_challenge' => str_repeat( 'a', 43 ), 'scope' => 'openid', 'nonce' => str_repeat( 'n', 16 ), 'auth_time' => time(), 'expires_at' => $fresh_exp ) );
$db->insert( 'tokens', array( 'id' => "old_tok_{$tag}", 'kind' => 'access', 'family' => 'f', 'wp_user_id' => $alpha_id, 'session_id' => 's', 'client_id' => 'c', 'scope' => 'openid', 'expires_at' => $old_exp ) );
$db->insert( 'tokens', array( 'id' => "old_refresh_{$tag}", 'kind' => 'refresh', 'family' => 'f', 'wp_user_id' => $alpha_id, 'session_id' => 's', 'client_id' => 'c', 'scope' => 'openid', 'expires_at' => $old_exp ) );
$db->insert( 'tokens', array( 'id' => "new_tok_{$tag}", 'kind' => 'access', 'family' => 'f', 'wp_user_id' => $alpha_id, 'session_id' => 's', 'client_id' => 'c', 'scope' => 'openid', 'expires_at' => $fresh_exp ) );

$bad_ep  = 'ep-bad-' . $tag;
$good_ep = 'ep-good-' . $tag;
$saved_webhooks = get_option( 'sp_identity_webhooks', array() );
update_option(
	'sp_identity_webhooks',
	array(
		array( 'id' => $bad_ep, 'url' => 'http://127.0.0.1:8080/down', 'secret' => \SpacePress\Identity\Security::seal( 's1' ) ),
		array( 'id' => $good_ep, 'url' => 'http://127.0.0.1:8080/up', 'secret' => \SpacePress\Identity\Security::seal( 's2' ) ),
	),
	false
);
// Enqueue 3 events -> 3 deliveries for bad_ep and 3 for good_ep.
$security->event( 0, 'test.one' );
$security->event( 0, 'test.two' );
$security->event( 0, 'test.three' );

$hook_calls    = array();
$hook_timeouts = array();
$webhook_http  = static function ( mixed $pre, array $args, string $url ) use ( &$hook_calls, &$hook_timeouts ): mixed {
	if ( 'http://127.0.0.1:8080/down' === $url ) {
		$hook_calls[]    = 'down';
		$hook_timeouts[] = $args['timeout'] ?? null;
		return new WP_Error( 'http_request_failed', 'Connection timed out' );
	}
	if ( 'http://127.0.0.1:8080/up' === $url ) {
		$hook_calls[]    = 'up';
		$hook_timeouts[] = $args['timeout'] ?? null;
		return array(
			'headers'  => array(),
			'body'     => '',
			'response' => array( 'code' => 204, 'message' => 'No Content' ),
			'cookies'  => array(),
			'filename' => null,
		);
	}
	return $pre;
};
add_filter( 'pre_http_request', $webhook_http, 10, 3 );
try {
	( new \SpacePress\Identity\Maintenance( $db, $security ) )->run();
} finally {
	remove_filter( 'pre_http_request', $webhook_http, 10 );
	remove_filter( 'http_request_host_is_external', $allow_loopback, 10 );
	update_option( 'sp_identity_webhooks', $saved_webhooks, false );
}

eq( 'Maintenance prunes expired limits/codes/access tokens and retains live rows and refresh tokens', array(
	$db->row( "SELECT id FROM {$db->prefix}limits WHERE id=%s", hash( 'sha256', "old_lim_{$tag}" ) ),
	null !== $db->row( "SELECT id FROM {$db->prefix}limits WHERE id=%s", hash( 'sha256', "new_lim_{$tag}" ) ),
	$db->row( "SELECT id FROM {$db->prefix}codes WHERE id=%s", "old_code_{$tag}" ),
	null !== $db->row( "SELECT id FROM {$db->prefix}codes WHERE id=%s", "new_code_{$tag}" ),
	$db->row( "SELECT id FROM {$db->prefix}tokens WHERE id=%s", "old_tok_{$tag}" ),
	null !== $db->row( "SELECT id FROM {$db->prefix}tokens WHERE id=%s", "old_refresh_{$tag}" ),
	null !== $db->row( "SELECT id FROM {$db->prefix}tokens WHERE id=%s", "new_tok_{$tag}" ),
), array( null, true, null, true, null, true, true ) );
eq( 'Maintenance webhook requests use 5s timeout', array_values( array_unique( $hook_timeouts ) ), array( 5 ) );
$down_calls = array_values( array_filter( $hook_calls, static fn ( string $c ): bool => 'down' === $c ) );
$up_calls   = array_values( array_filter( $hook_calls, static fn ( string $c ): bool => 'up' === $c ) );
eq( 'Maintenance skips remaining deliveries for failing endpoint after 2 consecutive transport failures while still delivering healthy endpoint', array( count( $down_calls ), count( $up_calls ) ), array( 2, 3 ) );
$bad_attempts = array_map( static fn ( array $r ): int => (int) $r['attempts'], $db->rows( "SELECT attempts FROM {$db->prefix}deliveries WHERE endpoint_id=%s ORDER BY id", $bad_ep ) );
eq( 'skipped delivery is not charged an attempt', $bad_attempts, array( 1, 1, 0 ) );

// ================================================================ 6. OAuth::allowedOrigin() caching & invalidation

$app_id = 'app_origin_' . $tag;
$origin = "https://origin-{$tag}.example.test";
\SpacePress\Identity\OAuth::invalidateAllowedOrigins( $db->prefix );
[$allowed0, $oq0] = capture_queries( static fn () => \SpacePress\Identity\OAuth::allowedOrigin( $db, $origin ) );
[$allowed1, $oq1] = capture_queries( static fn () => \SpacePress\Identity\OAuth::allowedOrigin( $db, $origin ) );
eq( 'OAuth::allowedOrigin caches miss in wp_cache (0 queries on 2nd call)', array( $allowed0, $allowed1, count( $oq0 ), count( $oq1 ) ), array( false, false, 1, 0 ) );

\SpacePress\Identity\Applications::add( 'Origin App', $origin . '/cb', $origin, $app_id );
[$allowed2, $oq2] = capture_queries( static fn () => \SpacePress\Identity\OAuth::allowedOrigin( $db, $origin ) );
[$allowed3, $oq3] = capture_queries( static fn () => \SpacePress\Identity\OAuth::allowedOrigin( $db, $origin ) );
eq( 'Applications::add invalidates origin cache and caches hit', array( $allowed2, $allowed3, count( $oq2 ), count( $oq3 ) ), array( true, true, 1, 0 ) );

wp_set_current_user( $admin_id );
$disable_req = new WP_REST_Request( 'POST' );
$disable_req->set_url_params( array( 'operation' => 'admin/applications/status' ) );
$disable_req->set_header( 'Origin', untrailingslashit( home_url() ) );
$disable_req->set_header( 'X-WP-Nonce', wp_create_nonce( 'wp_rest' ) );
$disable_req->set_body_params( array( 'id' => $app_id, 'enabled' => false ) );
\SpacePress\Identity\Plugin::$api->dispatch( $disable_req );
wp_set_current_user( 0 );
eq( 'disabling application invalidates origin cache immediately', \SpacePress\Identity\OAuth::allowedOrigin( $db, $origin ), false );

// ================================================================ 7. Theme update_info & auto_updates overrides

delete_site_transient( 'update_themes' );
$theme_http_calls = 0;
$theme_http_watch = static function ( mixed $pre, array $args, string $url ) use ( &$theme_http_calls ): mixed {
	++$theme_http_calls;
	return new WP_Error( 'blocked', 'unexpected outbound HTTP' );
};
$allow_update_themes = static fn ( array $caps, string $cap ): array => 'update_themes' === $cap ? array( 'exist' ) : $caps;
add_filter( 'map_meta_cap', $allow_update_themes, PHP_INT_MAX, 2 );
add_filter( 'pre_http_request', $theme_http_watch, 10, 3 );
wp_set_current_user( $admin_id );
try {
	$active_theme = wp_get_theme();
	$update_info  = sp_admin_get_theme_update_info(
		array(
			'stylesheet' => $active_theme->get_stylesheet(),
			'version'    => $active_theme->get( 'Version' ),
		)
	);
	eq( 'sp_admin_get_theme_update_info never triggers wp_update_themes() outbound HTTP', array( $theme_http_calls, $update_info['has_update'] ), array( 0, false ) );

	set_site_transient(
		'update_themes',
		(object) array(
			'response' => array(
				$active_theme->get_stylesheet() => array(
					'new_version' => '9.9.9',
					'url'         => 'https://example.test/theme',
					'package'     => 'https://example.test/theme.zip',
				),
			),
		)
	);
	$update_info2 = sp_admin_get_theme_update_info(
		array(
			'stylesheet' => $active_theme->get_stylesheet(),
			'version'    => $active_theme->get( 'Version' ),
		)
	);
	eq( 'sp_admin_get_theme_update_info reads cached update_themes transient', array( $update_info2['has_update'], $update_info2['new_version'] ), array( true, '9.9.9' ) );
	delete_site_transient( 'update_themes' );

	$auto_data = sp_admin_get_theme_auto_updates_data( array( 'stylesheet' => $active_theme->get_stylesheet() ) );
	check( 'sp_admin_get_theme_auto_updates_data returns autoupdate structure for active theme', is_array( $auto_data ) && array_key_exists( 'enabled', $auto_data ) && array_key_exists( 'supported', $auto_data ) );
	$inactive_themes = array_values( array_filter( wp_get_themes(), static fn ( WP_Theme $t ): bool => $t->get_stylesheet() !== $active_theme->get_stylesheet() ) );
	if ( array() !== $inactive_themes ) {
		$inactive_slug = $inactive_themes[0]->get_stylesheet();
		$prev_auto     = get_site_option( 'auto_update_themes', array() );
		update_site_option( 'auto_update_themes', array( $inactive_slug ) );
		try {
			$inactive_auto = sp_admin_get_theme_auto_updates_data( array( 'stylesheet' => $inactive_slug ) );
			eq( 'sp_admin_get_theme_auto_updates_data reports enabled=true for inactive theme with non-zero array key', $inactive_auto['enabled'] ?? null, true );
		} finally {
			update_site_option( 'auto_update_themes', $prev_auto );
		}
	}
	eq( 'sp_admin_get_theme_auto_updates_data returns defaults for nonexistent theme', sp_admin_get_theme_auto_updates_data( array( 'stylesheet' => 'no-such-theme-xyz' ) ), array( 'enabled' => false, 'supported' => false, 'forced' => false ) );
} finally {
	remove_filter( 'pre_http_request', $theme_http_watch, 10 );
	remove_filter( 'map_meta_cap', $allow_update_themes, PHP_INT_MAX );
	wp_set_current_user( 0 );
}

// ================================================================ 8. Users REST: batched post_count & sp_account, EXISTS name_search, sp_admin_has_members cache

wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_author' => $alpha_id, 'post_title' => 'Alpha Post 1' ) );
wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_author' => $alpha_id, 'post_title' => 'Alpha Post 2' ) );
wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_author' => $beta_id, 'post_title' => 'Beta Post 1' ) );
update_user_meta( $alpha_id, 'first_name', 'Zelda' );
update_user_meta( $beta_id, 'last_name', 'Quicksilver' );
wp_cache_flush();

wp_set_current_user( $admin_id );
$users_req = new WP_REST_Request( 'GET', '/wp/v2/users' );
$users_req->set_param( 'per_page', 50 );
$users_req->set_param( 'context', 'edit' );
[$users_res, $users_queries] = capture_queries( static fn () => rest_do_request( $users_req ) );
eq( 'GET /wp/v2/users succeeds', $users_res->get_status(), 200 );
$users_by_id = array_column( $users_res->get_data(), null, 'id' );
eq( 'batched post_count matches actual post counts', array( $users_by_id[ $alpha_id ]['post_count'], $users_by_id[ $beta_id ]['post_count'], $users_by_id[ $delta_id ]['post_count'] ), array( 2, 1, 0 ) );
$post_count_queries = array_values( array_filter( $users_queries, static fn ( string $q ): bool => str_contains( $q, "FROM {$wpdb->posts}" ) && str_contains( $q, 'COUNT(*)' ) ) );
eq( 'GET /wp/v2/users runs 1 batched post_count query instead of N+1', count( $post_count_queries ), 1 );
$identity_status_queries = array_values( array_filter( $users_queries, static fn ( string $q ): bool => str_contains( $q, "{$db->prefix}accounts" ) ) );
$identity_batch_queries  = array_values( array_filter( $identity_status_queries, static fn ( string $q ): bool => str_contains( $q, 'wp_user_id IN (' ) ) );
check( 'GET /wp/v2/users batches sp_identity_accounts status lookup (1 batch IN query for all uncached users)', count( $identity_batch_queries ) === 1 && count( $identity_status_queries ) <= 2, $identity_status_queries );

// Single-user endpoint still computes post_count cleanly.
$single_user = rest_do_request( new WP_REST_Request( 'GET', "/wp/v2/users/{$alpha_id}" ) );
eq( 'single GET /wp/v2/users/<id> returns accurate post_count', $single_user->get_data()['post_count'], 2 );

// EXISTS / NOT EXISTS name_search without DISTINCT or LEFT JOIN.
$name_req = new WP_REST_Request( 'GET', '/wp/v2/users' );
$name_req->set_param( 'name_search', 'Zelda' );
[$name_res, $name_queries] = capture_queries( static fn () => rest_do_request( $name_req ) );
eq( 'name_search matches first_name via EXISTS', array_column( $name_res->get_data(), 'id' ), array( $alpha_id ) );
$main_name_sql = array_values( array_filter( $name_queries, static fn ( string $q ): bool => str_contains( $q, 'sp_name_meta' ) ) );
check( 'name_search uses EXISTS without DISTINCT or LEFT JOIN', count( $main_name_sql ) === 1 && ! str_contains( $main_name_sql[0], 'DISTINCT' ) && ! str_contains( $main_name_sql[0], 'LEFT JOIN' ), $main_name_sql );

$not_req = new WP_REST_Request( 'GET', '/wp/v2/users' );
$not_req->set_param( 'name_search_not', 'Quicksilver' );
$not_req->set_param( 'per_page', 50 );
[$not_res, $not_queries] = capture_queries( static fn () => rest_do_request( $not_req ) );
$not_ids = array_column( $not_res->get_data(), 'id' );
check( 'name_search_not excludes matching last_name and keeps others', ! in_array( $beta_id, $not_ids, true ) && in_array( $alpha_id, $not_ids, true ), $not_ids );
$main_not_sql = array_values( array_filter( $not_queries, static fn ( string $q ): bool => str_contains( $q, 'sp_name_not_meta' ) ) );
check( 'name_search_not uses NOT EXISTS without DISTINCT or LEFT JOIN', count( $main_not_sql ) === 1 && ! str_contains( $main_not_sql[0], 'DISTINCT' ) && ! str_contains( $main_not_sql[0], 'LEFT JOIN' ), $main_not_sql );

// sp_admin_has_members() caching & invalidation.
wp_cache_delete( 'has_members', 'sp_admin_users' );
[$hm1, $hmq1] = capture_queries( static fn () => sp_admin_has_members() );
[$hm2, $hmq2] = capture_queries( static fn () => sp_admin_has_members() );
eq( 'sp_admin_has_members() caches false result in wp_cache', array( $hm1, $hm2, count( $hmq2 ) ), array( false, false, 0 ) );
update_user_meta( $gamma_id, SP_ADMIN_MEMBER_META, 'user' );
eq( 'adding _spacefast_principal_kind invalidates sp_admin_has_members() cache', sp_admin_has_members(), true );
delete_user_meta( $gamma_id, SP_ADMIN_MEMBER_META );
eq( 'deleting _spacefast_principal_kind invalidates sp_admin_has_members() cache', sp_admin_has_members(), false );

// ================================================================ 9. new-from-page.php O(1) slug check

$src_page = wp_insert_post(
	array(
		'post_type'    => 'page',
		'post_status'  => 'publish',
		'post_title'   => 'Source Page',
		'post_name'    => "source-{$tag}",
		'post_content' => '<!-- wp:paragraph --><p>Copy me</p><!-- /wp:paragraph -->',
	)
);
$copy_taken = new WP_REST_Request( 'POST', "/spacepress-admin/v1/pages/{$src_page}/copy" );
$copy_taken->set_body_params( array( 'title' => 'Taken', 'slug' => "source-{$tag}" ) );
[$taken_res, $taken_queries] = capture_queries( static fn () => rest_do_request( $copy_taken ) );
eq( 'copy page rejects existing page slug with 409', $taken_res->get_status(), 409 );
$slug_checks = array_values( array_filter( $taken_queries, static fn ( string $q ): bool => str_contains( $q, "FROM {$wpdb->posts}" ) && str_contains( $q, 'post_name =' ) ) );
eq( 'copy page slug collision check runs 1 O(1) query (no suffix loop)', count( $slug_checks ), 1 );

$copy_reserved = new WP_REST_Request( 'POST', "/spacepress-admin/v1/pages/{$src_page}/copy" );
$copy_reserved->set_body_params( array( 'title' => 'Reserved', 'slug' => 'embed' ) );
eq( 'copy page rejects reserved slug embed with 409', rest_do_request( $copy_reserved )->get_status(), 409 );

$copy_ok = new WP_REST_Request( 'POST', "/spacepress-admin/v1/pages/{$src_page}/copy" );
$copy_ok->set_body_params( array( 'title' => 'Fresh Copy', 'slug' => "fresh-copy-{$tag}" ) );
eq( 'copy page creates draft for available slug', rest_do_request( $copy_ok )->get_status(), 201 );

// ================================================================ 10. home.php sp_admin_recent_posts() cache & invalidation

[$recent1, $rq1] = capture_queries( static fn () => sp_admin_recent_posts() );
[$recent2, $rq2] = capture_queries( static fn () => sp_admin_recent_posts() );
eq( 'sp_admin_recent_posts() caches in wp_cache (0 DB queries on 2nd call)', array( $recent1, count( $rq2 ) ), array( $recent2, 0 ) );
$newest_id = wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_title' => 'Newest Post ' . $tag ) );
$recent3   = sp_admin_recent_posts();
eq( 'wp_insert_post invalidates sp_admin_recent_posts() cache via posts:last_changed', $recent3[0]['path'] ?? null, '/types/post/edit/' . $newest_id );

// ================================================================ 11. taxonomy-hierarchy.php cycle guard, O(N), caching & PHP page slicing

// Direct cycle guard & id=>parent map support.
$cyclic = sp_admin_sort_terms_hierarchically(
	array(
		10 => 20,
		20 => 10,
		1  => 0,
		2  => 1,
	)
);
eq( 'sp_admin_sort_terms_hierarchically terminates cleanly on cycles and keeps valid tree order', array( $cyclic['term_ids'][0], $cyclic['term_ids'][1], $cyclic['levels'][1], $cyclic['levels'][2], count( $cyclic['term_ids'] ) ), array( 1, 2, 0, 1, 4 ) );

// Create hierarchical categories and verify REST pagination, headers, caching, and SQL IN slicing.
$cat_a  = wp_insert_term( 'AA Parent', 'category' )['term_id'];
$cat_a1 = wp_insert_term( 'AA Child 1', 'category', array( 'parent' => $cat_a ) )['term_id'];
$cat_a2 = wp_insert_term( 'AA Child 2', 'category', array( 'parent' => $cat_a1 ) )['term_id'];
$cat_b  = wp_insert_term( 'BB Parent', 'category' )['term_id'];
$cat_b1 = wp_insert_term( 'BB Child', 'category', array( 'parent' => $cat_b ) )['term_id'];

$cat_req1 = new WP_REST_Request( 'GET', '/wp/v2/categories' );
$cat_req1->set_param( 'orderby_hierarchy', true );
$cat_req1->set_param( 'hide_empty', false );
$cat_req1->set_param( 'per_page', 2 );
$cat_req1->set_param( 'page', 1 );
$cat_res1 = rest_do_request( $cat_req1 );
$total_cats = (int) ( $cat_res1->get_headers()['X-WP-Total'] ?? 0 );
$total_pages = (int) ( $cat_res1->get_headers()['X-WP-TotalPages'] ?? 0 );
check( 'hierarchical categories page 1 preserves accurate X-WP-Total and X-WP-TotalPages', $total_cats >= 6 && $total_pages === (int) ceil( $total_cats / 2 ), array( $total_cats, $total_pages ) );
eq( 'hierarchical categories page 1 returns AA Parent (level 0) then AA Child 1 (level 1)', array_map( static fn ( array $c ): array => array( $c['id'], $c['level'] ), $cat_res1->get_data() ), array( array( $cat_a, 0 ), array( $cat_a1, 1 ) ) );

// Page 2 hits cached hierarchy and slices SQL IN() to only 2 IDs (not all terms!).
$cat_req2 = new WP_REST_Request( 'GET', '/wp/v2/categories' );
$cat_req2->set_param( 'orderby_hierarchy', true );
$cat_req2->set_param( 'hide_empty', false );
$cat_req2->set_param( 'per_page', 2 );
$cat_req2->set_param( 'page', 2 );
[$cat_res2, $cat_q2] = capture_queries( static fn () => rest_do_request( $cat_req2 ) );
eq( 'hierarchical categories page 2 returns AA Child 2 (level 2) then BB Parent (level 0)', array_map( static fn ( array $c ): array => array( $c['id'], $c['level'] ), $cat_res2->get_data() ), array( array( $cat_a2, 2 ), array( $cat_b, 0 ) ) );
eq( 'hierarchical categories page 2 keeps exact X-WP-Total', (int) ( $cat_res2->get_headers()['X-WP-Total'] ?? 0 ), $total_cats );
$term_in_sql = array_values( array_filter( $cat_q2, static fn ( string $q ): bool => str_contains( $q, 't.term_id IN' ) ) );
check( 'hierarchical categories page 2 slices SQL IN() to requested page size (2 IDs)', count( $term_in_sql ) === 1 && preg_match( '/t\.term_id IN \(\s*\d+\s*,\s*\d+\s*\)/', $term_in_sql[0] ) === 1, $term_in_sql );

// SpacePress hierarchical taxonomy with read access rule & ?where=: hidden terms must NOT leak into X-WP-Total or break pagination.
$sp_db     = $site->app()->db;
$pub_top   = $sp_db->insert( 'topics', array( 'name' => 'Public A', 'visibility' => 'public' ), true )[0]['id'];
$hid_top   = $sp_db->insert( 'topics', array( 'name' => 'Secret B', 'visibility' => 'private' ), true )[0]['id'];
$hid_child = $sp_db->insert( 'topics', array( 'name' => 'Secret C', 'visibility' => 'private', 'parent' => $hid_top ), true )[0]['id'];
$pub_top2  = $sp_db->insert( 'topics', array( 'name' => 'Public D', 'visibility' => 'public' ), true )[0]['id'];

// Admin sees all 4 topics.
wp_set_current_user( $admin_id );
$admin_topics_req = new WP_REST_Request( 'GET', '/wp/v2/sp_topics' );
$admin_topics_req->set_param( 'orderby_hierarchy', true );
$admin_topics_req->set_param( 'hide_empty', false );
$admin_topics_req->set_param( 'per_page', 2 );
$admin_topics_req->set_param( 'page', 1 );
$admin_topics_res = rest_do_request( $admin_topics_req );
eq( 'admin sees all 4 topics in X-WP-Total', (int) ( $admin_topics_res->get_headers()['X-WP-Total'] ?? 0 ), 4 );

// Subscriber only sees the 2 public topics; hidden terms are NOT leaked in X-WP-Total and page 1 returns both public topics!
wp_set_current_user( $gamma_id );
$sub_topics_req = new WP_REST_Request( 'GET', '/wp/v2/sp_topics' );
$sub_topics_req->set_param( 'orderby_hierarchy', true );
$sub_topics_req->set_param( 'hide_empty', false );
$sub_topics_req->set_param( 'per_page', 2 );
$sub_topics_req->set_param( 'page', 1 );
$sub_topics_res = rest_do_request( $sub_topics_req );
eq( 'subscriber X-WP-Total excludes hidden SpacePress taxonomy terms', (int) ( $sub_topics_res->get_headers()['X-WP-Total'] ?? 0 ), 2 );
eq( 'subscriber page 1 returns both visible public topics (no hidden-term pagination gap)', array_column( $sub_topics_res->get_data(), 'id' ), array( $pub_top, $pub_top2 ) );

// Admin with ?where= filtering to private visibility counts and paginates only matching terms.
wp_set_current_user( $admin_id );
$where_req = new WP_REST_Request( 'GET', '/wp/v2/sp_topics' );
$where_req->set_param( 'orderby_hierarchy', true );
$where_req->set_param( 'hide_empty', false );
$where_req->set_param( 'per_page', 1 );
$where_req->set_param( 'page', 2 );
$where_req->set_param( 'where', wp_json_encode( array( 'visibility' => 'private' ) ) );
$where_res = rest_do_request( $where_req );
eq( 'orderby_hierarchy with ?where= computes accurate filtered X-WP-Total and page 2', array( (int) ( $where_res->get_headers()['X-WP-Total'] ?? 0 ), array_column( $where_res->get_data(), 'id' ) ), array( 2, array( $hid_child ) ) );

// ================================================================ 12. Attachments controller: allowlist order, filter cleanup, array orderby, parent priming

$parent1 = wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_title' => 'Attach Parent 1' ) );
$parent2 = wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_title' => 'Attach Parent 2' ) );
$parent3 = wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_title' => 'Attach Parent 3' ) );
$att1    = wp_insert_attachment( array( 'post_title' => 'Att 1', 'post_mime_type' => 'image/png', 'post_status' => 'inherit' ), 'a1.png', $parent1 );
$att2    = wp_insert_attachment( array( 'post_title' => 'Att 2', 'post_mime_type' => 'application/pdf', 'post_status' => 'inherit' ), 'a2.pdf', $parent2 );
$att3    = wp_insert_attachment( array( 'post_title' => 'Att 3', 'post_mime_type' => 'image/jpeg', 'post_status' => 'inherit' ), 'a3.jpg', $parent3 );

// Clear post caches for parents to prove _prime_post_caches batches them in 1 query.
clean_post_cache( $parent1 );
clean_post_cache( $parent2 );
clean_post_cache( $parent3 );

$media_req = new WP_REST_Request( 'GET', '/wp/v2/media' );
$media_req->set_param( 'orderby', 'mime_type' );
$media_req->set_param( 'order', 'asc' );
[$media_res, $media_queries] = capture_queries( static fn () => rest_do_request( $media_req ) );
eq( 'GET /wp/v2/media?orderby=mime_type&order=asc succeeds and sorts by mime_type ASC', array_column( $media_res->get_data(), 'id' ), array( $att2, $att3, $att1 ) );
$single_parent_selects = array_values( array_filter( $media_queries, static fn ( string $q ): bool => preg_match( '/SELECT \* FROM ' . preg_quote( $wpdb->posts, '/' ) . ' WHERE ID = \d+ LIMIT 1/i', $q ) === 1 ) );
eq( 'GET /wp/v2/media primes parent posts in bulk (0 individual get_post queries)', $single_parent_selects, array() );
$attached_links = array_map( static fn ( array $item ): ?int => $item['_links']['wp:attached-to'][0]['id'] ?? $item['_links']['https://api.w.org/attached-to'][0]['id'] ?? null, rest_get_server()->response_to_data( $media_res, false ) );
eq( 'GET /wp/v2/media preserves attached-to links', $attached_links, array( $parent2, $parent3, $parent1 ) );

// Verify posts_orderby filter did NOT leak onto subsequent WP_Query!
$att_controller = get_post_type_object( 'attachment' )->get_rest_controller();
eq( 'posts_orderby filter is removed after attachments get_items()', has_filter( 'posts_orderby', array( $att_controller, 'orderby_mime_type' ) ), false );

// Verify orderby_mime_type allowlists invalid order values.
$fake_q = new WP_Query();
$fake_q->set( 'orderby', 'post_mime_type' );
$fake_q->set( 'order', 'ASC; DROP TABLE wp_posts' );
$safe_clause = $att_controller->orderby_mime_type( '', $fake_q );
eq( 'orderby_mime_type allowlists order to ASC/DESC only', $safe_clause, "{$wpdb->posts}.post_mime_type DESC, {$wpdb->posts}.ID DESC" );

// Verify date ASC ordering uses array orderby (no malformed ", ID DESC").
$date_req = new WP_REST_Request( 'GET', '/wp/v2/media' );
$date_req->set_param( 'orderby', 'date' );
$date_req->set_param( 'order', 'asc' );
[$date_res, $date_queries] = capture_queries( static fn () => rest_do_request( $date_req ) );
eq( 'GET /wp/v2/media?orderby=date&order=asc succeeds', $date_res->get_status(), 200 );
$date_orderby_sql = array_values( array_filter( $date_queries, static fn ( string $q ): bool => str_contains( $q, "post_type = 'attachment'" ) && str_contains( $q, 'ORDER BY' ) ) );
check( 'attachments date ASC builds clean secondary ID ASC orderby', count( $date_orderby_sql ) >= 1 && str_contains( $date_orderby_sql[0], 'post_date ASC' ) && str_contains( $date_orderby_sql[0], '.ID ASC' ), $date_orderby_sql );

// ================================================================ 13. Plugins controller: skip no-op recently_activated writes

update_option( 'recently_activated', array( 'active-recent/plugin.php' => time() - 60 ), false );
$plugins_req = new WP_REST_Request( 'GET', '/wp/v2/plugins' );
[$plugins_res, $plugins_queries] = capture_queries( static fn () => rest_do_request( $plugins_req ) );
eq( 'GET /wp/v2/plugins succeeds', $plugins_res->get_status(), 200 );
$recent_updates = array_values( array_filter( $plugins_queries, static fn ( string $q ): bool => stripos( $q, 'UPDATE' ) !== false && str_contains( $q, 'recently_activated' ) ) );
eq( 'GET /wp/v2/plugins skips update_option when recently_activated has no expired entries', $recent_updates, array() );

update_option( 'recently_activated', array( 'expired-old/plugin.php' => time() - ( 2 * WEEK_IN_SECONDS ) ), false );
[$plugins_res2, $plugins_queries2] = capture_queries( static fn () => rest_do_request( $plugins_req ) );
eq( 'GET /wp/v2/plugins prunes expired recently_activated entries when present', get_option( 'recently_activated' ), array() );

// ================================================================ 14. Resolved template controller: normalize_record & nav fallback reuse

$nav_post_id = wp_insert_post(
	array(
		'post_type'    => 'wp_navigation',
		'post_status'  => 'publish',
		'post_title'   => 'Primary Nav',
		'post_content' => '<!-- wp:navigation-link {"label":"Home","url":"/","kind":"custom"} /-->',
	)
);
$rt_controller = new SpacePress_Admin_REST_Resolved_Template_Controller();
$norm_method   = new ReflectionMethod( $rt_controller, 'normalize_record' );

// Non-post kind (`root/menu`) must never call get_post() even when id matches a real post ID!
$menu_record = array(
	'id'    => $parent1,
	'title' => array( 'rendered' => 'Menu Name' ),
);
[$norm_menu, $norm_menu_q] = capture_queries(
	static fn () => $norm_method->invoke( $rt_controller, 'root', 'menu', $menu_record, $parent1 )
);
eq( 'normalize_record ignores non-post kinds (root/menu) without overwriting title or calling get_post', array( $norm_menu, count( $norm_menu_q ) ), array( $menu_record, 0 ) );

// Record with content.raw and title.raw already populated skips get_block_template().
$ready_tpl = array(
	'id'      => get_stylesheet() . '//index',
	'content' => array( 'raw' => '<!-- wp:paragraph --><p>Hi</p><!-- /wp:paragraph -->' ),
	'title'   => array( 'raw' => 'Index' ),
);
[$norm_tpl, $norm_tpl_q] = capture_queries(
	static fn () => $norm_method->invoke( $rt_controller, 'postType', 'wp_template', $ready_tpl, $ready_tpl['id'] )
);
eq( 'normalize_record skips get_block_template when raw fields already exist', array( $norm_tpl, count( $norm_tpl_q ) ), array( $ready_tpl, 0 ) );

// Resolved template with navigation block reuses fetched wp_navigation without duplicate get_posts().
$header_req = new WP_REST_Request( 'POST', '/wp/v2/template-parts/' . get_stylesheet() . '//header' );
$header_req->set_param( 'content', '<!-- wp:navigation /-->' );
rest_do_request( $header_req );
$rt_req = new WP_REST_Request( 'GET', '/wp/v2/resolved-template' );
[$rt_res, $rt_queries] = capture_queries( static fn () => rest_do_request( $rt_req ) );
eq( 'GET /wp/v2/resolved-template succeeds', $rt_res->get_status(), 200 );
$nav_queries = array_values( array_filter( $rt_queries, static fn ( string $q ): bool => str_contains( $q, "post_type = 'wp_navigation'" ) ) );
eq( 'GET /wp/v2/resolved-template reuses collected wp_navigation instead of running a duplicate fallback query', count( $nav_queries ), 1 );

wp_set_current_user( 0 );
finish( 'wpvip_identity_admin' );
