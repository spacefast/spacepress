<?php

declare(strict_types=1);

/*
 * Phase 3A storage, query, HyperDB, transaction/SAVEPOINT, cache rollback, and job runner tests:
 * 1. Paginated posts_clauses without post__in / ORDER BY FIELD(...) materialization (REST, adminList, covers).
 * 2. Batched Wp\Rev::attachAll() on App GET collection lists.
 * 3. Cached Plugin::requireWritableStorage() per schema hash/version.
 * 4. Bounded wp-postpass_* password hashing in WpPostStore (malformed, wrong cookie cap, single-post unlock).
 * 5. HyperDB/LudicrousDB Connection routing, primary pinning, replica tolerance, and primary reconnect detection.
 * 6. Read-only GET requests (App, TableController, Staged) send zero START TRANSACTION and defer promoteDue() to cron.
 * 7. Nested SQL SAVEPOINT catch-and-continue + nested deferred reading().
 * 8. WordPress object-cache cleanup on rollback for terms, term_meta, object_terms, and comments.
 * 9. User jobs run outside an open DB tx, attempt_token fencing on slow jobs, and bounded receipt sweep.
 */

use SpacePress\Jobs\Jobs;
use SpacePress\Jobs\Runner;
use SpacePress\Js;
use SpacePress\Viewer;
use SpacePress\Wp\Connection;
use SpacePress\Wp\CoreAccess;
use SpacePress\Wp\DbError;
use SpacePress\Wp\Plugin;
use SpacePress\Wp\Staged;
use SpacePress\Wp\WpPostStore;

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$schema     = require dirname( __DIR__ ) . '/fixtures/blog/schema.php';
$tax_schema = require dirname( __DIR__ ) . '/fixtures/taxonomy/schema.php';

// Add a taxonomy kind (tags) attached to posts for term + object_terms rollback tests.
$tags             = $tax_schema['taxonomies']['tags'];
$tags['wp']['on'] = array( 'posts' );
$schema['taxonomies']['tags'] = $tags;
$schema['collections']['posts']['columns']['tags'] = array(
	'type'       => 'refList',
	'references' => array(
		'collection' => 'tags',
		'column'     => 'id',
		'onDelete'   => 'none',
		'join'       => 'term:tags',
	),
);

// Add a drafts-enabled table-backed collection to test TableController GET + WP-Cron promoteDue().
$schema['collections']['bulletins'] = array(
	'primaryKey' => 'id',
	'drafts'     => true,
	'editor'     => false,
	'table'      => 'sp_bulletins',
	'access'     => array(
		'read'   => array( 'role' => 'anyone' ),
		'create' => array( 'role' => 'editor' ),
		'update' => array( 'role' => 'editor' ),
		'delete' => array( 'role' => 'editor' ),
	),
	'columns'    => array(
		'id'          => array(
			'type'          => 'integer',
			'primaryKey'    => true,
			'autoIncrement' => true,
			'notNull'       => true,
		),
		'title'       => array(
			'type'    => 'text',
			'notNull' => true,
		),
		'status'      => array(
			'type'    => 'text',
			'notNull' => true,
			'enum'    => array( 'draft', 'published', 'scheduled' ),
			'default' => array( 'value' => 'published' ),
			'system'  => true,
		),
		'publishedAt' => array(
			'type'   => 'timestamp',
			'system' => true,
		),
	),
);

// Add a user-defined job for out-of-transaction and attempt_token fencing tests.
$schema['jobs']['slowJob'] = array(
	'input'   => array(
		'mode' => array( 'type' => 'text' ),
	),
	'retries' => 3,
	'handler' => 'job__slow_job',
);

$functions = file_get_contents( dirname( __DIR__ ) . '/fixtures/blog/functions.php' ) . <<<'PHP'

function job__slow_job($ctx, \SpacePress\JsObject $input)
{
    $conn = \SpacePress\Wp\Plugin::instance()->connection();
    $GLOBALS['slow_job_trace'][] = [
        'mode' => $input->p['mode'] ?? '',
        'inTx' => $conn->inTransaction(),
        'attempt' => $ctx->p['attempt'] ?? null,
        'token' => $ctx->p['attemptToken'] ?? null,
    ];
    if (is_callable($GLOBALS['slow_job_hook'] ?? null)) {
        ($GLOBALS['slow_job_hook'])($ctx, $input);
    }
    if (($input->p['mode'] ?? '') === 'fail') {
        throw new \RuntimeException('slow job boom');
    }
}
PHP;

$wp = wpSite(
	'storage-hardening',
	array(
		'schema'    => $schema,
		'functions' => $functions,
		'users'     => array(
			'ed'    => 'editor',
			'alice' => 'author',
		),
	)
);

$plugin    = Plugin::instance();
$app       = $wp->app();
$db        = $app->db;
$conn      = $wp->connection();
$anonymous = new Viewer( null );
$editor    = new Viewer(
	array(
		'id'   => $wp->userId( 'ed' ),
		'role' => 'editor',
	)
);
$alice     = new Viewer(
	array(
		'id'   => $wp->userId( 'alice' ),
		'role' => 'author',
	)
);

// ================================================================ 1. Paginated posts_clauses (no post__in / ORDER BY FIELD)

$post_ids = array();
for ( $i = 1; $i <= 12; $i++ ) {
	$title      = sprintf( 'Item %02d', $i );
	$row        = $db->insert(
		'posts',
		array(
			'title'   => $title,
			'excerpt' => sprintf( 'excerpt-%02d', $i ),
			'status'  => 'published',
		),
		true,
		$alice
	)[0];
	$post_ids[] = (int) $row['id'];
}
$draft_row = $db->insert(
	'posts',
	array(
		'title'  => 'Hidden Draft',
		'status' => 'draft',
	),
	true,
	$editor
)[0];

// Run REST /wp/v2/sp_posts with where + orderBy + per_page + page and inspect every executed SQL query.
$captured_queries = array();
$query_spy        = static function ( mixed $sql ) use ( &$captured_queries ): mixed {
	if ( is_string( $sql ) ) {
		$captured_queries[] = $sql;
	}

	return $sql;
};
$observer_queries     = array();
Connection::$observer = static function ( string $sql ) use ( &$observer_queries ): void {
	$observer_queries[] = $sql;
};
add_filter( 'query', $query_spy );
try {
	wp_set_current_user( 0 );
	CoreAccess::flush();
	$req = new \WP_REST_Request( 'GET', '/wp/v2/sp_posts' );
	$req->set_query_params(
		array(
			'where'    => json_encode( array( 'status' => 'published' ) ),
			'orderBy'  => '-title',
			'per_page' => 3,
			'page'     => 2,
		)
	);
	$res = rest_do_request( $req );
} finally {
	remove_filter( 'query', $query_spy );
	Connection::$observer = null;
}
eq( 'paginated REST list returns 200', $res->get_status(), 200 );
$page_titles = array_map( static fn ( array $item ): string => (string) ( $item['title']['rendered'] ?? '' ), $res->get_data() );
eq( 'paginated REST list returns exact page 2 in descending title order', $page_titles, array( 'Item 09', 'Item 08', 'Item 07' ) );
eq(
	'paginated REST list sets accurate total headers',
	array( (int) $res->get_headers()['X-WP-Total'], (int) $res->get_headers()['X-WP-TotalPages'] ),
	array( 12, 4 )
);
$field_orders = array_filter( $captured_queries, static fn ( string $q ): bool => stripos( $q, 'ORDER BY FIELD(' ) !== false );
$full_post_in = array_filter(
	$captured_queries,
	static fn ( string $q ): bool => preg_match( '/\bID\s+IN\s*\(\s*\d+(?:\s*,\s*\d+){9,}\s*\)/i', $q ) === 1
);
$full_id_scan = array_filter(
	$observer_queries,
	static fn ( string $q ): bool => preg_match( '/SELECT\s+[^,]*\bID\b.*FROM\s+`?' . preg_quote( $conn->wpdb()->posts, '/' ) . '`?/i', $q ) === 1
		&& stripos( $q, "post_type = 'revision'" ) === false
		&& stripos( $q, 'LIMIT' ) === false
		&& preg_match( '/\bID\s*=\s*\?/', $q ) !== 1
);
eq( 'paginated REST list issues zero ORDER BY FIELD() queries', array_values( $field_orders ), array() );
eq( 'paginated REST list never materializes all post IDs into post__in', array_values( $full_post_in ), array() );
eq( 'paginated REST list never runs an unbounded ID scan via SpacePress Connection', array_values( $full_id_scan ), array() );

// CoreAccess::postClauses() and CoreAccess::adminList() push SQL clauses instead of post__in.
CoreAccess::flush();
$access_clauses = CoreAccess::postClauses( 'posts', 'read', $anonymous );
check( 'CoreAccess::postClauses returns compiled SQL clauses for restricted reader', is_array( $access_clauses ) && '' !== $access_clauses['where'], $access_clauses );
$admin_q  = new \WP_Query();
$token    = \SpacePress\Wp\SpacePressQuery::token();
$apply_fn = static function ( array $clauses, \WP_Query $q ) use ( $token, $access_clauses, $conn ): array {
	return $q->get( 'sp_clause_token' ) === $token ? \SpacePress\Wp\SpacePressQuery::applyPostClauses( $clauses, $access_clauses, $conn ) : $clauses;
};
add_filter( 'posts_clauses', $apply_fn, PHP_INT_MAX, 2 );
try {
	$admin_q->query(
		array(
			'post_type'       => 'sp_posts',
			'post_status'     => array( 'publish', 'draft' ),
			'posts_per_page'  => 4,
			'orderby'         => 'title',
			'order'           => 'ASC',
			'sp_clause_token' => $token,
		)
	);
} finally {
	remove_filter( 'posts_clauses', $apply_fn, PHP_INT_MAX );
}
eq( 'clauses-pushed WP_Query returns page of 4 posts and excludes editor draft', array( count( $admin_q->posts ), (int) $admin_q->found_posts, $admin_q->get( 'post__in' ) ), array( 4, 12, array() ) );

// CoreAccess::covers() checks multiple distinct IDs with exact-ID queries only (zero full-table scans).
CoreAccess::flush();
$covers_queries       = array();
Connection::$observer = static function ( string $sql ) use ( &$covers_queries ): void {
	if ( str_contains( $sql, $GLOBALS['wpdb']->posts ) ) {
		$covers_queries[] = $sql;
	}
};
try {
	foreach ( array_slice( $post_ids, 0, 5 ) as $id ) {
		eq( "covers() allows published post #$id", CoreAccess::covers( 'posts', 'read', $id, $anonymous ), true );
	}
	eq( 'covers() denies draft post', CoreAccess::covers( 'posts', 'read', (int) $draft_row['id'], $anonymous ), false );
} finally {
	Connection::$observer = null;
}
$non_exact = array_filter( $covers_queries, static fn ( string $q ): bool => preg_match( '/\bID\s*=\s*\?/', $q ) !== 1 );
eq( 'covers() runs exact-ID queries for every distinct ID and never scans the full table', array( count( $covers_queries ), array_values( $non_exact ) ), array( 6, array() ) );

// ================================================================ 2. Batched Wp\Rev::attachAll() in App::handle('GET', '/posts')

// Update 5 posts so each has revisions.
foreach ( array_slice( $post_ids, 0, 5 ) as $i => $id ) {
	$db->update( 'posts', array( 'excerpt' => 'rev-' . $i ), array( 'id' => $id ) );
}

$count_rev_queries = static function ( int $limit ) use ( $wp ): int {
	$rev_queries = 0;
	$spy         = static function ( mixed $sql ) use ( &$rev_queries ): mixed {
		if ( is_string( $sql ) && str_contains( $sql, "post_type = 'revision'" ) ) {
			++$rev_queries;
		}

		return $sql;
	};
	$obs = static function ( string $sql ) use ( &$rev_queries ): void {
		if ( str_contains( $sql, "post_type = 'revision'" ) ) {
			++$rev_queries;
		}
	};
	add_filter( 'query', $spy );
	Connection::$observer = $obs;
	try {
		[$status, $body] = $wp->call( 'GET', '/posts', null, 'ed', array( 'limit' => (string) $limit ) );
		$rows            = is_array( $body ) ? ( array_is_list( $body ) ? $body : ( $body['data'] ?? array() ) ) : array();
		eq( "GET /posts?limit=$limit returns 200 with $limit rows", array( $status, count( $rows ) ), array( 200, $limit ) );
	} finally {
		remove_filter( 'query', $spy );
		Connection::$observer = null;
	}

	return $rev_queries;
};
$rev_for_2 = $count_rev_queries( 2 );
$rev_for_5 = $count_rev_queries( 5 );
check(
	'App GET /posts batches revision attachment with constant query count (Rev::attachAll)',
	$rev_for_2 <= 1 && $rev_for_5 === $rev_for_2,
	array(
		'for2' => $rev_for_2,
		'for5' => $rev_for_5,
	)
);

// ================================================================ 3. Cached Plugin::requireWritableStorage() per schema hash/version

$info_schema_queries  = 0;
Connection::$observer = static function ( string $sql ) use ( &$info_schema_queries ): void {
	if ( str_contains( $sql, 'information_schema.TABLES' ) ) {
		++$info_schema_queries;
	}
};
try {
	$plugin->forgetStorageCheckCache();
	$plugin->requireWritableStorage();
	$plugin->requireWritableStorage();
	$plugin->requireWritableStorage();
	eq( 'requireWritableStorage() queries information_schema.TABLES once across repeated calls', $info_schema_queries, 1 );

	// Simulate a new PHP request with warm object cache (reset only in-process property).
	$ref_verified = new \ReflectionProperty( Plugin::class, 'verifiedStorageVersion' );
	$ref_verified->setValue( $plugin, null );
	$plugin->requireWritableStorage();
	eq( 'requireWritableStorage() hits wp_cache on subsequent requests without querying information_schema', $info_schema_queries, 1 );

	// Changing schema hash/version invalidates the cache and triggers a fresh check.
	$schema_opt   = 'sp_' . $plugin->schema->name() . '_schema';
	$orig_version = get_option( $schema_opt, '' );
	update_option( $schema_opt, $orig_version . '-v2' );
	try {
		$plugin->requireWritableStorage();
		eq( 'requireWritableStorage() re-checks when schema version changes', $info_schema_queries, 2 );
	} finally {
		update_option( $schema_opt, $orig_version );
		$plugin->forgetStorageCheckCache();
	}
} finally {
	Connection::$observer = null;
}

// ================================================================ 4. Bounded wp-postpass_* password hashing in WpPostStore

require_once ABSPATH . WPINC . '/class-phpass.php';
$hasher   = new \PasswordHash( 8, true );
$pw_posts = array();
for ( $i = 1; $i <= 22; $i++ ) {
	$pid = wp_insert_post(
		array(
			'post_type'     => 'sp_posts',
			'post_title'    => sprintf( 'Locked %02d', $i ),
			'post_status'   => 'publish',
			'post_password' => sprintf( 'secret-pw-%02d', $i ),
			'post_author'   => $wp->userId( 'ed' ),
		)
	);
	$pw_posts[ $i ] = (int) $pid;
}
$cookie_key = 'wp-postpass_' . COOKIEHASH;
try {
	// 4a. Malformed cookie performs zero phpass hash checks.
	$_COOKIE[ $cookie_key ]          = 'garbage-cookie-value';
	WpPostStore::$passwordHashChecks = 0;
	CoreAccess::flush();
	$rows = $db->findMany( 'posts', array(), $anonymous );
	eq( 'malformed wp-postpass cookie performs 0 password hash checks', WpPostStore::$passwordHashChecks, 0 );
	eq( 'malformed cookie unlocks 0 password-protected posts', count( $rows ), 12 );

	// 4b. Valid-shape wrong cookie is bounded by MAX_PASSWORD_HASH_CHECKS (16), not all 22 distinct passwords.
	$_COOKIE[ $cookie_key ]          = $hasher->HashPassword( 'definitely-wrong' );
	WpPostStore::$passwordHashChecks = 0;
	CoreAccess::flush();
	$db->findMany( 'posts', array(), $anonymous );
	$first_checks = WpPostStore::$passwordHashChecks;
	check(
		'wrong valid-shape cookie is capped at MAX_PASSWORD_HASH_CHECKS (16) instead of hashing all 22 passwords',
		$first_checks > 0 && $first_checks <= WpPostStore::MAX_PASSWORD_HASH_CHECKS,
		$first_checks
	);
	// Repeating the read in the same request reuses the memoized failure cache (0 additional hashes).
	$db->findMany( 'posts', array(), $anonymous );
	eq( 'repeat collection read in same request performs 0 additional password hash checks', WpPostStore::$passwordHashChecks, $first_checks );

	// 4c. Single-post read and CoreAccess::covers() still unlock post #22 (beyond cap 16) in 1 hash check.
	$_COOKIE[ $cookie_key ]          = $hasher->HashPassword( 'secret-pw-22' );
	WpPostStore::$passwordHashChecks = 0;
	CoreAccess::flush();
	$unlocked = $db->findFirst( 'posts', array( 'where' => array( 'id' => $pw_posts[22] ) ), $anonymous );
	eq( 'single-post findFirst unlocks post #22 beyond collection cap', (int) ( $unlocked['id'] ?? 0 ), $pw_posts[22] );
	eq( 'single-post findFirst checks exactly 1 password hash', WpPostStore::$passwordHashChecks, 1 );

	// Also verify CoreAccess::covers() unlocks post #22 via single-post password fallback.
	CoreAccess::flush();
	eq( 'CoreAccess::covers() unlocks post #22 with matching cookie', CoreAccess::covers( 'posts', 'read', $pw_posts[22], $anonymous ), true );
} finally {
	unset( $_COOKIE[ $cookie_key ] );
	CoreAccess::flush();
}

// ================================================================ 5. HyperDB / Pressable-safe Connection routing

class TestFakeMysqliStmt extends \mysqli_stmt {
	public function __construct( private readonly string $sql, private readonly \ArrayObject $log, private readonly string $role ) {}
	public function execute( ?array $params = null ): bool {
		$this->log[] = $this->role . ':stmt:' . $this->sql;
		return true;
	}
	public function get_result(): \mysqli_result|false {
		return false;
	}
	public function close(): true {
		return true;
	}
}

class TestFakeMysqli extends \mysqli {
	public function __construct( public readonly string $role, public readonly \ArrayObject $log ) {}
	public function query( string $query, int $result_mode = MYSQLI_STORE_RESULT ): \mysqli_result|bool {
		$this->log[] = $this->role . ':query:' . $query;
		return true;
	}
	public function prepare( string $query ): \mysqli_stmt|false {
		return new TestFakeMysqliStmt( $query, $this->log, $this->role );
	}
}

class TestFakeHyperDb extends \wpdb {
	public int $pinned = 0;
	public \ArrayObject $log;
	public TestFakeMysqli $primary;
	public TestFakeMysqli $replica;
	public function __construct() {
		$this->prefix  = 'wp_';
		$this->log     = new \ArrayObject();
		$this->primary = new TestFakeMysqli( 'primary', $this->log );
		$this->replica = new TestFakeMysqli( 'replica', $this->log );
		$this->dbh     = $this->replica;
	}
	public function send_reads_to_masters(): void {
		++$this->pinned;
	}
	public function db_connect( $query = '' ) {
		if ( is_string( $query ) && preg_match( '/^\s*SELECT\b/i', $query ) === 1 && stripos( $query, 'FOR UPDATE' ) === false ) {
			$this->dbh = $this->replica;
			return $this->replica;
		}
		$this->dbh = $this->primary;
		return $this->primary;
	}
}

$hyper      = new TestFakeHyperDb();
$hyper_conn = new Connection( $hyper );

// 5a. Plain read outside tx goes to replica, never pins primary.
$hyper_conn->run( 'SELECT 1' );
eq( 'HyperDB plain read outside tx uses replica without pinning primary', array( $hyper->pinned, $hyper->log->getArrayCopy() ), array( 0, array( 'replica:stmt:SELECT 1' ) ) );

// 5b. Deferred reading() with plain reads stays on replica, sends no START TRANSACTION / COMMIT.
$hyper->log->exchangeArray( array() );
$hyper_conn->reading(
	static function () use ( $hyper_conn ): void {
		$hyper_conn->run( 'SELECT 2' );
	}
);
eq( 'HyperDB deferred reading() stays on replica with zero tx commands', array( $hyper->pinned, $hyper->log->getArrayCopy() ), array( 0, array( 'replica:stmt:SELECT 2' ) ) );

// 5c. Explicit write transaction pins primary, runs tx + writes on primary, tolerates $wpdb->dbh switching to replica.
$hyper->log->exchangeArray( array() );
$hyper_conn->transaction(
	static function () use ( $hyper_conn, $hyper ): void {
		// Simulate another plugin reading a replica between our statements ($wpdb->dbh points at replica).
		$hyper->dbh = $hyper->replica;
		$hyper_conn->run( 'UPDATE wp_posts SET post_title = ?', array( 'ok' ) );
	}
);
eq( 'HyperDB write transaction pins primary once', $hyper->pinned, 1 );
eq(
	'HyperDB write transaction sends START TRANSACTION, write, and COMMIT on primary even if $wpdb->dbh pointed at replica',
	$hyper->log->getArrayCopy(),
	array(
		'primary:query:START TRANSACTION',
		'primary:stmt:UPDATE wp_posts SET post_title = ?',
		'primary:query:COMMIT',
	)
);

// 5d. Primary handle replacement mid-transaction is STILL detected as 2006.
$reconnect_code = null;
try {
	$hyper_conn->transaction(
		static function () use ( $hyper_conn, $hyper ): void {
			// Simulate primary reconnect replacing the primary mysqli object.
			$hyper->primary = new TestFakeMysqli( 'primary2', $hyper->log );
			$hyper_conn->run( 'UPDATE wp_posts SET post_title = ?', array( 'fail' ) );
		}
	);
} catch ( DbError $e ) {
	$reconnect_code = $e->getCode();
}
eq( 'HyperDB still throws DbError(2006) if the primary handle itself is replaced mid-transaction', $reconnect_code, 2006 );

// ================================================================ 6. Read-only GETs send zero START TRANSACTION & defer promoteDue()

$future_ts = gmdate( 'Y-m-d\TH:i:s.000\Z', time() + 3600 );
$sched     = $db->insert(
	'bulletins',
	array(
		'title'       => 'Scheduled Bulletin',
		'status'      => 'scheduled',
		'publishedAt' => $future_ts,
	),
	true
)[0];
check( 'inserting a scheduled table row schedules WP-Cron sp_promote_due', wp_next_scheduled( Plugin::PROMOTE_DUE_HOOK ) !== false );

// Backdate publishedAt into the past so promoteDue() would promote it if called on GET.
$wp->exec( "UPDATE {prefix}sp_bulletins SET `publishedAt` = '" . gmdate( 'Y-m-d\TH:i:s.000\Z', time() - 120 ) . "' WHERE `id` = " . (int) $sched['id'] );

$tx_statements = array();
$tx_spy        = static function ( mixed $sql ) use ( &$tx_statements ): mixed {
	if ( is_string( $sql ) && preg_match( '/^\s*(START TRANSACTION|BEGIN|COMMIT|ROLLBACK|SAVEPOINT)\b/i', $sql, $m ) === 1 ) {
		$tx_statements[] = strtoupper( $m[1] );
	}

	return $sql;
};
add_filter( 'query', $tx_spy );
try {
	// 6a. App GET on post-backed collection.
	[$s1] = $wp->call( 'GET', '/posts', null, 'ed', array( 'limit' => '3' ) );
	eq( 'App GET /posts succeeds', $s1, 200 );

	// 6b. App GET on table-backed collection (bulletins).
	[$s2] = $wp->call( 'GET', '/bulletins', null, 'ed' );
	eq( 'App GET /bulletins succeeds', $s2, 200 );

	// 6c. TableController GET on /wp/v2/sp_bulletins.
	wp_set_current_user( $wp->userId( 'ed' ) );
	$t_req = new \WP_REST_Request( 'GET', '/wp/v2/sp_bulletins' );
	$t_res = rest_do_request( $t_req );
	eq( 'TableController GET /wp/v2/sp_bulletins succeeds', $t_res->get_status(), 200 );

	// 6d. Staged read endpoint (GET /posts/<id>/staged).
	[$st_status] = $wp->call( 'GET', '/posts/' . $post_ids[0] . '/staged', null, 'ed' );
	check( 'Staged GET responds cleanly (200 or 404 when no staged copy)', in_array( $st_status, array( 200, 404 ), true ), $st_status );
} finally {
	remove_filter( 'query', $tx_spy );
	wp_set_current_user( 0 );
}
eq( 'read-only GETs across App, TableController, and Staged emit ZERO START TRANSACTION / COMMIT statements', $tx_statements, array() );
eq(
	'read-only GETs do NOT run promoteDue() inline on every dispatch',
	$wp->scalar( 'SELECT `status` FROM {prefix}sp_bulletins WHERE `id` = ?', array( $sched['id'] ) ),
	'scheduled'
);
// Firing the WP-Cron hook promotes the due scheduled row cleanly.
do_action( Plugin::PROMOTE_DUE_HOOK );
eq(
	'WP-Cron sp_promote_due promotes due scheduled table rows',
	$wp->scalar( 'SELECT `status` FROM {prefix}sp_bulletins WHERE `id` = ?', array( $sched['id'] ) ),
	'published'
);

// ================================================================ 7. Nested SAVEPOINT catch-and-continue + nested deferred reading()

$sp_events = array();
$db->transaction(
	static function () use ( $db, $conn, &$sp_events ): void {
		$db->insert( 'bulletins', array( 'title' => 'outer-before' ) );
		\SpacePress\Extensions::afterCommit(
			static function () use ( &$sp_events ): void {
				$sp_events[] = 'outer-commit';
			}
		);
		$db->transaction(
			static function () use ( $db, $conn, &$sp_events ): void {
				$db->insert( 'bulletins', array( 'title' => 'mid-keep' ) );
				\SpacePress\Extensions::afterCommit(
					static function () use ( &$sp_events ): void {
						$sp_events[] = 'mid-commit';
					}
				);
				try {
					$db->transaction(
						static function () use ( $db, $conn, &$sp_events ): void {
							$db->insert( 'bulletins', array( 'title' => 'inner-rollback' ) );
							\SpacePress\Extensions::afterCommit(
								static function () use ( &$sp_events ): void {
									$sp_events[] = 'inner-must-not-run';
								}
							);
							$conn->onRollback(
								static function () use ( &$sp_events ): void {
									$sp_events[] = 'inner-rollback-cb';
								}
							);
							throw new \RuntimeException( 'boom inner' );
						}
					);
				} catch ( \RuntimeException ) {
					$sp_events[] = 'caught-inner';
				}
			}
		);
		$db->insert( 'bulletins', array( 'title' => 'outer-after' ) );
	}
);
$saved_titles = array_column(
	$db->findMany(
		'bulletins',
		array(
			'where'   => array( 'title' => array( 'in' => array( 'outer-before', 'mid-keep', 'inner-rollback', 'outer-after' ) ) ),
			'orderBy' => array( 'id' => 'asc' ),
		)
	),
	'title'
);
eq( '3-level nested SAVEPOINT keeps outer+mid writes and rolls back only inner write', $saved_titles, array( 'outer-before', 'mid-keep', 'outer-after' ) );
eq( '3-level nested SAVEPOINT runs inner onRollback, discards inner afterCommit, and runs mid+outer afterCommit', $sp_events, array( 'inner-rollback-cb', 'caught-inner', 'outer-commit', 'mid-commit' ) );

// Nested transaction() that writes and throws inside a deferred reading() rolls back cleanly without poisoning outer reading().
$reading_after = $db->reading(
	static function () use ( $db ): array {
		try {
			$db->transaction(
				static function () use ( $db ): void {
					$db->insert( 'bulletins', array( 'title' => 'deferred-inner-fail' ) );
					throw new \RuntimeException( 'inner fail in deferred reading' );
				}
			);
		} catch ( \RuntimeException ) {
		}
		return array_column( $db->findMany( 'bulletins', array( 'where' => array( 'title' => 'deferred-inner-fail' ) ) ), 'title' );
	}
);
eq( 'caught failing inner transaction inside deferred reading() rolls back cleanly without poisoning outer reading()', $reading_after, array() );

// ================================================================ 8. Object-cache rollback cleanup (terms, term_meta, object_terms, comments)

$existing_term = $db->insert(
	'tags',
	array(
		'name' => 'Stable Tag',
	),
	true
)[0];
$existing_tid  = (int) $existing_term['id'];
// Prime caches before transaction.
get_term( $existing_tid, 'sp_tags' );
wp_get_object_terms( $post_ids[0], 'sp_tags' );

$rolled_term_id    = 0;
$rolled_comment_id = 0;
try {
	$db->transaction(
		static function () use ( $db, $existing_tid, $post_ids, &$rolled_term_id, &$rolled_comment_id ): void {
			// Insert a new term + meta and prime its cache.
			$new_term       = $db->insert( 'tags', array( 'name' => 'Ghost Tag' ), true )[0];
			$rolled_term_id = (int) $new_term['id'];
			update_term_meta( $rolled_term_id, 'sp_ghost_meta', 'ghost-val' );
			get_term( $rolled_term_id, 'sp_tags' );
			get_term_meta( $rolled_term_id, 'sp_ghost_meta', true );

			// Update existing term + meta and prime cache.
			$db->update( 'tags', array( 'name' => 'Mutated Tag' ), array( 'id' => $existing_tid ) );
			update_term_meta( $existing_tid, 'sp_mutated', 'yes' );
			get_term( $existing_tid, 'sp_tags' );
			get_term_meta( $existing_tid, 'sp_mutated', true );

			// Assign terms to a post and prime object_terms cache.
			$db->update( 'posts', array( 'tags' => array( $existing_tid, $rolled_term_id ) ), array( 'id' => $post_ids[0] ) );
			wp_get_object_terms( $post_ids[0], 'sp_tags' );

			// Insert a WP comment + comment meta and prime caches.
			$rolled_comment_id = (int) wp_insert_comment(
				array(
					'comment_post_ID'  => $post_ids[0],
					'comment_author'   => 'Ghost',
					'comment_content'  => 'Must roll back',
					'comment_approved' => 1,
				)
			);
			update_comment_meta( $rolled_comment_id, 'ghost_key', 'ghost_val' );
			get_comment( $rolled_comment_id );
			get_comment_meta( $rolled_comment_id, 'ghost_key', true );

			throw new \RuntimeException( 'rollback all caches' );
		}
	);
} catch ( \RuntimeException ) {
}

eq( 'rolled-back inserted term is purged from terms cache and DB', array( wp_cache_get( $rolled_term_id, 'terms' ), get_term( $rolled_term_id, 'sp_tags' ) ), array( false, null ) );
eq( 'rolled-back term meta is purged from term_meta cache', get_term_meta( $rolled_term_id, 'sp_ghost_meta', true ), '' );
eq( 'rolled-back term update restores cached term name and meta', array( get_term( $existing_tid, 'sp_tags' )->name, get_term_meta( $existing_tid, 'sp_mutated', true ) ), array( 'Stable Tag', '' ) );
eq( 'rolled-back object_terms assignment leaves zero stale cached relationships', wp_get_object_terms( $post_ids[0], 'sp_tags', array( 'fields' => 'ids' ) ), array() );
eq(
	'rolled-back WP comment and comment_meta are purged from comment caches',
	array(
		wp_cache_get( $rolled_comment_id, 'comment' ),
		wp_cache_get( $rolled_comment_id, 'comment_meta' ),
		get_comment( $rolled_comment_id ),
		get_comment_meta( $rolled_comment_id, 'ghost_key', true ),
	),
	array( false, false, null, '' )
);

// Also verify savepoint rollback cleans inner term/comment caches while keeping outer writes intact.
$sp_term_id = 0;
$db->transaction(
	static function () use ( $db, &$sp_term_id ): void {
		$db->insert( 'tags', array( 'name' => 'Outer Saved Tag' ) );
		try {
			$db->transaction(
				static function () use ( $db, &$sp_term_id ): void {
					$sp_term_id = (int) $db->insert( 'tags', array( 'name' => 'Inner Savepoint Ghost' ), true )[0]['id'];
					get_term( $sp_term_id, 'sp_tags' );
					throw new \RuntimeException( 'rollback savepoint term' );
				}
			);
		} catch ( \RuntimeException ) {
		}
	}
);
eq( 'savepoint rollback cleans inner term cache while outer term commits', array( get_term( $sp_term_id, 'sp_tags' ), count( $db->findMany( 'tags', array( 'where' => array( 'name' => 'Outer Saved Tag' ) ) ) ) ), array( null, 1 ) );

// ================================================================ 9. User jobs outside DB tx, attempt_token fencing, bounded receipt sweep

$base = 1_800_000_000_000;
$at   = static fn ( int $sec ): string => gmdate( 'Y-m-d\TH:i:s.000\Z', intdiv( $base, 1000 ) + $sec );
putenv( 'SP_NOW=' . $at( 0 ) );

// 9a. User job runs outside DB tx + fencing token prevents slow worker from overwriting re-queued job on success.
$GLOBALS['slow_job_trace'] = array();
$fenced_id                 = $db->transaction( static fn () => Jobs::enqueue( 'slowJob', array( 'mode' => 'ok' ) ) )['id'];
$GLOBALS['slow_job_hook']  = static function ( $ctx ) use ( $wp, $fenced_id, $at ): void {
	// Simulate >10 min stall while handler runs: backdate lockedAt and run maintain().
	$wp->exec( 'UPDATE {prefix}sp__jobs SET `lockedAt` = ? WHERE `id` = ?', array( $at( -700 ), $fenced_id ) );
	$m = Runner::maintain();
	eq( 'Runner::maintain() requeues the stalled slow job', $m['requeued'], 1 );
};
try {
	$stale_result = Runner::run( $fenced_id );
} finally {
	$GLOBALS['slow_job_hook'] = null;
}
eq( 'slow user job executed with inTransaction() === false and attemptToken === 1', $GLOBALS['slow_job_trace'][0], array( 'mode' => 'ok', 'inTx' => false, 'attempt' => 1, 'token' => 1 ) );
eq( 'fenced slow worker returns null and cannot mark re-queued job done', $stale_result, null );
$after_fence = $wp->sql( 'SELECT `state`, `attempt_token` FROM {prefix}sp__jobs WHERE `id` = ?', array( $fenced_id ) )[0];
eq( 're-queued job stayed pending with incremented attempt_token (2)', array( $after_fence['state'], (int) $after_fence['attempt_token'] ), array( 'pending', 2 ) );
// Now a fresh worker claims and completes it (attempt_token becomes 3).
$fresh_result = Runner::run( $fenced_id );
$after_fresh  = $wp->sql( 'SELECT `state`, `attempt_token` FROM {prefix}sp__jobs WHERE `id` = ?', array( $fenced_id ) )[0];
eq( 'fresh worker completes re-queued job with attempt_token 3', array( $fresh_result['state'] ?? null, $after_fresh['state'], (int) $after_fresh['attempt_token'] ), array( 'done', 'done', 3 ) );

// 9b. Fencing token also prevents a throwing slow worker from marking a re-queued/re-claimed job failed.
$fenced_fail_id           = $db->transaction( static fn () => Jobs::enqueue( 'slowJob', array( 'mode' => 'fail' ) ) )['id'];
$GLOBALS['slow_job_hook'] = static function () use ( $wp, $fenced_fail_id, $at ): void {
	$wp->exec( 'UPDATE {prefix}sp__jobs SET `lockedAt` = ? WHERE `id` = ?', array( $at( -700 ), $fenced_fail_id ) );
	Runner::maintain();
};
try {
	$stale_fail = Runner::run( $fenced_fail_id );
} finally {
	$GLOBALS['slow_job_hook'] = null;
}
$after_fail_fence = $wp->sql( 'SELECT `state`, `attempt_token` FROM {prefix}sp__jobs WHERE `id` = ?', array( $fenced_fail_id ) )[0];
eq( 'fenced failing slow worker returns null and leaves re-queued job pending', array( $stale_fail, $after_fail_fence['state'], (int) $after_fail_fence['attempt_token'] ), array( null, 'pending', 2 ) );

// 9c. Runner::maintain() bounds DELETE FROM sp__receipts with RECEIPT_SWEEP_LIMIT.
$wp->exec( 'DELETE FROM {prefix}sp__receipts' );
$expired_at = $at( -8 * 86400 );
$total_old  = Runner::RECEIPT_SWEEP_LIMIT + 25;
$db->transaction(
	static function () use ( $wp, $total_old, $expired_at ): void {
		$hash = hash( 'sha256', '{}' );
		for ( $i = 0; $i < $total_old; $i++ ) {
			$wp->exec(
				'INSERT INTO {prefix}sp__receipts (`scope`, `key`, `userId`, `inputHash`, `state`, `result`, `createdAt`) VALUES (?, ?, 0, ?, \'done\', \'N;\', ?)',
				array( 'action:test', 'k-' . $i, $hash, $expired_at )
			);
		}
	}
);
$sweep_1 = Runner::maintain();
$left_1  = (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__receipts' );
eq(
	'Runner::maintain() deletes at most RECEIPT_SWEEP_LIMIT expired receipts per run',
	array( $sweep_1['swept'], $left_1 ),
	array( Runner::RECEIPT_SWEEP_LIMIT, 25 )
);
$sweep_2 = Runner::maintain();
$left_2  = (int) $wp->scalar( 'SELECT COUNT(*) FROM {prefix}sp__receipts' );
eq( 'second Runner::maintain() clears the remaining 25 expired receipts', array( $sweep_2['swept'], $left_2 ), array( 25, 0 ) );

putenv( 'SP_NOW' );

finish( 'storage_hardening' );
