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

use SpacePress\HttpError;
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

// Add a taxonomy kind (tags) attached to posts for term + object_terms rollback and multiplicity-safe query tests.
$tags                      = $tax_schema['taxonomies']['tags'];
$tags['wp']['on']          = array( 'posts' );
$tags['columns']['color']  = array( 'type' => 'text' );
$tags['columns']['rank']   = array( 'type' => 'integer' );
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

// Add a collection whose update rule returns an invalid filter operator when enabled, to verify CoreAccess denial boundary.
$schema['collections']['guarded'] = array(
	'primaryKey' => 'id',
	'editor'     => true,
	'drafts'     => false,
	'revisions'  => false,
	'wp'         => array(
		'postType'       => 'sp_guarded',
		'groupKey'       => 'group_sp_guarded',
		'metaPrefix'     => 'sp_',
		'fieldKeyPrefix' => 'field_sp_guarded_',
	),
	'title'      => 'title',
	'access'     => array(
		'read'   => array( 'role' => 'anyone' ),
		'create' => array( 'role' => 'editor' ),
		'update' => array( 'fn' => 'access__bad_update_rule' ),
		'delete' => array( 'role' => 'editor' ),
	),
	'columns'    => array(
		'id'    => array(
			'type'          => 'integer',
			'primaryKey'    => true,
			'autoIncrement' => true,
			'notNull'       => true,
		),
		'title' => array(
			'type'    => 'text',
			'notNull' => true,
		),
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

function access__bad_update_rule($ctx)
{
    if (! empty($GLOBALS['bad_update_rule_enabled'])) {
        return ['title' => ['unsupportedOp' => 'x']];
    }
    return true;
}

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
[$res, $captured_queries, $observer_queries] = wpCaptureSql(
	static function (): \WP_REST_Response {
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

		return rest_do_request( $req );
	}
);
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
[, , $covers_queries] = wpCaptureSql(
	static function () use ( $post_ids, $anonymous, $draft_row ): void {
		foreach ( array_slice( $post_ids, 0, 5 ) as $id ) {
			eq( "covers() allows published post #$id", CoreAccess::covers( 'posts', 'read', $id, $anonymous ), true );
		}
		eq( 'covers() denies draft post', CoreAccess::covers( 'posts', 'read', (int) $draft_row['id'], $anonymous ), false );
	}
);
$covers_queries = array_values( array_filter( $covers_queries, static fn ( string $sql ): bool => str_contains( $sql, $GLOBALS['wpdb']->posts ) ) );
$non_exact = array_filter( $covers_queries, static fn ( string $q ): bool => preg_match( '/\bID\s*=\s*\?/', $q ) !== 1 );
eq( 'covers() runs exact-ID queries for every distinct ID and never scans the full table', array( count( $covers_queries ), array_values( $non_exact ) ), array( 6, array() ) );

// ================================================================ 2. Batched Wp\Rev::attachAll() in App::handle('GET', '/posts')

// Update 5 posts so each has revisions.
foreach ( array_slice( $post_ids, 0, 5 ) as $i => $id ) {
	$db->update( 'posts', array( 'excerpt' => 'rev-' . $i ), array( 'id' => $id ) );
}

$count_rev_queries = static function ( int $limit ) use ( $wp ): int {
	[[$status, $body], $wpdb_queries, $conn_queries] = wpCaptureSql( static fn () => $wp->call( 'GET', '/posts', null, 'ed', array( 'limit' => (string) $limit ) ) );
	$rows = is_array( $body ) ? ( array_is_list( $body ) ? $body : ( $body['data'] ?? array() ) ) : array();
	eq( "GET /posts?limit=$limit returns 200 with $limit rows", array( $status, count( $rows ) ), array( 200, $limit ) );

	return count( array_filter( array( ...$wpdb_queries, ...$conn_queries ), static fn ( string $sql ): bool => str_contains( $sql, "post_type = 'revision'" ) ) );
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

// ================================================================ 3. The storage check: once per outer transaction, nothing remembered

$info_schema_queries  = 0;
Connection::$observer = static function ( string $sql ) use ( &$info_schema_queries ): void {
	if ( str_contains( $sql, 'information_schema.TABLES' ) ) {
		++$info_schema_queries;
	}
};
$probe = $plugin->connection()->prefix() . 'sp_storage_check_probe';
$plugin->connection()->run( "CREATE TABLE IF NOT EXISTS `$probe` (value INT NOT NULL)" );
// What an older release left: a recorded pass in the option and the object cache.
update_option( 'sp_' . $plugin->schema->name() . '_storage_ok', 'anything', false );
wp_cache_set( 'sp_' . $plugin->schema->name() . '_storage_ok', 'anything', 'spacepress', HOUR_IN_SECONDS );
try {
	$write = static fn () => $plugin->connection()->run( "INSERT INTO `$probe` VALUES (1)" );
	$plugin->connection()->transaction(
		static function () use ( $plugin, $write ): void {
			$write();
			$write();
			$plugin->connection()->transaction( $write );
		}
	);
	$mysql = ! $plugin->connection()->sqlite();
	eq( 'one outer transaction checks storage once, savepoints included (MySQL only)', $info_schema_queries, $mysql ? 1 : 0 );
	$plugin->connection()->transaction( $write );
	eq( 'the next transaction checks again, whatever a past release recorded', $info_schema_queries, $mysql ? 2 : 0 );
	$plugin->connection()->transaction( static fn () => $plugin->connection()->run( "SELECT value FROM `$probe`" ) );
	eq( 'a transaction that only reads never checks', $info_schema_queries, $mysql ? 2 : 0 );
} finally {
	Connection::$observer = null;
	$plugin->connection()->run( "DROP TABLE IF EXISTS `$probe`" );
	delete_option( 'sp_' . $plugin->schema->name() . '_storage_ok' );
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
/** A request carrying this post-password cookie: hash checks counted from zero, nothing remembered. */
$withCookie = static function ( string $value ) use ( $cookie_key ): void {
	$_COOKIE[ $cookie_key ]          = $value;
	WpPostStore::$passwordHashChecks = 0;
	CoreAccess::flush();
};
try {
	// 4a. Malformed and high-cost phpass cookies perform zero phpass hash checks (CWE-834 DoS protection).
	$withCookie( 'garbage-cookie-value' );
	$rows = $db->findMany( 'posts', array(), $anonymous );
	eq( 'malformed wp-postpass cookie performs 0 password hash checks', WpPostStore::$passwordHashChecks, 0 );
	eq( 'malformed cookie unlocks 0 password-protected posts', count( $rows ), 12 );

	$withCookie( '$P$S' . str_repeat( 'a', 30 ) ); // cost 30 => 2^30 MD5 iterations
	eq( 'high-cost phpass cookie ($P$S...) is rejected before CheckPassword', WpPostStore::hasPostPassCookie(), false );
	$rows = $db->findMany( 'posts', array(), $anonymous );
	eq( 'high-cost phpass cookie performs 0 password hash checks', WpPostStore::$passwordHashChecks, 0 );
	eq( 'high-cost phpass cookie unlocks 0 password-protected posts', count( $rows ), 12 );

	// 4b. Valid-shape wrong cookie is bounded by MAX_PASSWORD_HASH_CHECKS (16), not all 22 distinct passwords.
	$withCookie( $hasher->HashPassword( 'definitely-wrong' ) );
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

	// 4c. Single-post read, item REST route, CoreAccess::covers(), and authenticated non-editor all unlock post #22 in 1 hash check.
	$withCookie( $hasher->HashPassword( 'secret-pw-22' ) );
	$unlocked = $db->findFirst( 'posts', array( 'where' => array( 'id' => $pw_posts[22] ) ), $anonymous );
	eq( 'single-post findFirst unlocks post #22 beyond collection cap', (int) ( $unlocked['id'] ?? 0 ), $pw_posts[22] );
	eq( 'single-post findFirst checks exactly 1 password hash', WpPostStore::$passwordHashChecks, 1 );

	// Fresh salted cookie for post #22: direct CoreAccess::covers() checks post #22 FIRST (not after 16 unrelated posts).
	$withCookie( $hasher->HashPassword( 'secret-pw-22' ) );
	eq( 'fresh-cookie CoreAccess::covers() unlocks post #22 with matching cookie', CoreAccess::covers( 'posts', 'read', $pw_posts[22], $anonymous ), true );
	eq( 'fresh-cookie CoreAccess::covers() checks exactly 1 password hash', WpPostStore::$passwordHashChecks, 1 );

	// Fresh salted cookie for post #22 on REST item route (readDenial runs before covers): must return 200, not 404.
	$withCookie( $hasher->HashPassword( 'secret-pw-22' ) );
	wp_set_current_user( 0 );
	$item_res = rest_do_request( new \WP_REST_Request( 'GET', '/wp/v2/sp_posts/' . $pw_posts[22] ) );
	eq( 'anonymous REST item route unlocks post #22 beyond cap in 1 hash check', array( $item_res->get_status(), WpPostStore::$passwordHashChecks ), array( 200, 1 ) );

	// Fresh salted cookie for post #22 as authenticated non-editor (alice cannot edit ed's post): must prioritize target post #22.
	$withCookie( $hasher->HashPassword( 'secret-pw-22' ) );
	$alice_unlocked = $db->findFirst( 'posts', array( 'where' => array( 'id' => $pw_posts[22] ) ), $alice );
	eq( 'authenticated non-editor findFirst unlocks post #22 beyond cap in 1 hash check', array( (int) ( $alice_unlocked['id'] ?? 0 ), WpPostStore::$passwordHashChecks ), array( $pw_posts[22], 1 ) );

	$withCookie( $hasher->HashPassword( 'secret-pw-22' ) );
	wp_set_current_user( $wp->userId( 'alice' ) );
	$alice_item_res = rest_do_request( new \WP_REST_Request( 'GET', '/wp/v2/sp_posts/' . $pw_posts[22] ) );
	eq( 'authenticated non-editor REST item route unlocks post #22 beyond cap in 1 hash check', array( $alice_item_res->get_status(), WpPostStore::$passwordHashChecks ), array( 200, 1 ) );
	wp_set_current_user( 0 );
} finally {
	unset( $_COOKIE[ $cookie_key ] );
	wp_set_current_user( 0 );
	CoreAccess::flush();
}

// ================================================================ 5. HyperDB / Pressable-safe Connection routing

class TestFakeMysqliStmt extends \mysqli_stmt {
	public function __construct( private readonly string $sql, private readonly \ArrayObject $log, private readonly string $role, private readonly ?\ArrayObject $params_log = null ) {}
	public function execute( ?array $params = null ): bool {
		$this->log[] = $this->role . ':stmt:' . $this->sql;
		if ( null !== $this->params_log ) {
			$this->params_log[] = array(
				'sql'    => $this->sql,
				'params' => $params ?? array(),
			);
		}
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
	public function __construct( public readonly string $role, public readonly \ArrayObject $log, public readonly ?\ArrayObject $params_log = null ) {}
	public function query( string $query, int $result_mode = MYSQLI_STORE_RESULT ): \mysqli_result|bool {
		$this->log[] = $this->role . ':query:' . $query;
		return true;
	}
	public function prepare( string $query ): \mysqli_stmt|false {
		return new TestFakeMysqliStmt( $query, $this->log, $this->role, $this->params_log );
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

// 5c2. The storage check runs on the handle the transaction writes with: in a deferred reading()
// scope the server transaction starts on the primary first, then the check, then the write. A full
// rollback of a nested deferred scope arms it again for the next server transaction.
$checked_on = array();
$check_conn = new Connection(
	$hyper,
	static function () use ( &$check_conn, &$checked_on, $hyper, $plugin ): void {
		$checked_on[] = $hyper->dbh === $hyper->primary ? 'primary' : 'replica';
		( new \SpacePress\Wp\Migrator( $check_conn, sys_get_temp_dir(), $plugin->schema ) )->nonInnoDb();
	}
);
$engine_query = static fn ( array $log ): array => array_map( static fn ( string $line ): string => str_contains( $line, 'information_schema.TABLES' ) ? explode( ':', $line, 2 )[0] . ':engine-check' : $line, $log );
$hyper->log->exchangeArray( array() );
$check_conn->reading(
	static function () use ( $check_conn ): void {
		$check_conn->run( 'SELECT 3' );
		try {
			$check_conn->reading(
				static function () use ( $check_conn ): void {
					$check_conn->run( 'SELECT id FROM wp_posts WHERE ID = 1 FOR UPDATE' );
					throw new \RuntimeException( 'nested failure' );
				}
			);
		} catch ( \RuntimeException ) {
			// caught: the outer scope carries on
		}
		$check_conn->run( 'UPDATE wp_posts SET post_title = ?', array( 'after' ) );
	}
);
eq(
	'HyperDB storage checks follow START TRANSACTION on the primary, and a rolled-back nested scope re-arms the check',
	$engine_query( $hyper->log->getArrayCopy() ),
	array(
		'replica:stmt:SELECT 3',
		'primary:query:START TRANSACTION',
		'primary:engine-check',
		'primary:stmt:SELECT id FROM wp_posts WHERE ID = 1 FOR UPDATE',
		'primary:query:ROLLBACK',
		'primary:query:START TRANSACTION',
		'primary:engine-check',
		'primary:stmt:UPDATE wp_posts SET post_title = ?',
		'primary:query:COMMIT',
	)
);
eq( 'each storage check ran while the primary was the active handle', $checked_on, array( 'primary', 'primary' ) );

// 5c3. Migrator::nonInnoDb() inspects sp__deploy_parts and all 16 sp_identity_* tables even without an auth collection.
$coverage_log    = new \ArrayObject();
$coverage_params = new \ArrayObject();
$coverage_wpdb   = new class( $coverage_log, $coverage_params ) extends \wpdb {
	public TestFakeMysqli $primary;
	public function __construct( \ArrayObject $log, \ArrayObject $params_log ) {
		$this->prefix      = 'wp_';
		$this->base_prefix = 'wp_';
		$this->posts       = 'wp_posts';
		$this->postmeta    = 'wp_postmeta';
		$this->users       = 'wp_users';
		$this->usermeta    = 'wp_usermeta';
		$this->primary     = new TestFakeMysqli( 'primary', $log, $params_log );
		$this->dbh         = $this->primary;
	}
};
$no_auth_schema  = new \SpacePress\Schema(
	array(
		'version'     => 5,
		'runtime'     => \SpacePress\Schema::SERIES,
		'name'        => 'no-auth',
		'collections' => array(),
		'auth'        => array(),
	)
);
$coverage_conn   = new Connection( $coverage_wpdb );
( new \SpacePress\Wp\Migrator( $coverage_conn, sys_get_temp_dir(), $no_auth_schema ) )->nonInnoDb();
$inspected_tables = $coverage_params[0]['params'] ?? array();
check( 'nonInnoDb() includes sp__deploy_parts', in_array( 'wp_sp__deploy_parts', $inspected_tables, true ), $inspected_tables );
$expected_identity = array( 'accounts', 'emails', 'providers', 'sessions', 'challenges', 'applications', 'codes', 'tokens', 'events', 'limits', 'organizations', 'members', 'passkeys', 'mfa', 'recovery_codes', 'deliveries' );
$missing_identity  = array_values( array_filter( $expected_identity, static fn ( string $t ): bool => ! in_array( 'wp_sp_identity_' . $t, $inspected_tables, true ) ) );
eq( 'nonInnoDb() unconditionally includes all 16 sp_identity_* tables even without an auth collection', $missing_identity, array() );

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

// 5e. Multi-dataset HyperDB preserves site dataset on transaction open and rejects cross-dataset writes.
class TestFakeMultiDatasetHyperDb extends \wpdb {
	public \ArrayObject $log;
	public TestFakeMysqli $global_writer;
	public TestFakeMysqli $site_writer;
	public TestFakeMysqli $site_replica;
	public function __construct() {
		$this->prefix        = 'wp_site_';
		$this->posts         = 'wp_site_posts';
		$this->log           = new \ArrayObject();
		$this->global_writer = new TestFakeMysqli( 'global', $this->log );
		$this->site_writer   = new TestFakeMysqli( 'site', $this->log );
		$this->site_replica  = new TestFakeMysqli( 'site_replica', $this->log );
		$this->dbh           = $this->site_replica;
	}
	public function send_reads_to_masters(): void {
	}
	public function db_connect( $query = '' ) {
		if ( ! is_string( $query ) ) {
			return $this->global_writer;
		}
		if ( preg_match( '/^\s*SELECT\b/i', $query ) === 1 && stripos( $query, 'FOR UPDATE' ) === false ) {
			return $this->site_replica;
		}
		// Route site tables (`wp_site_*`) to site_writer, everything else (including tableless queries) to global_writer.
		if ( preg_match( '/\bwp_site_[A-Za-z0-9_]+\b/', $query ) === 1 ) {
			$this->dbh = $this->site_writer;
			return $this->site_writer;
		}
		$this->dbh = $this->global_writer;
		return $this->global_writer;
	}
}

$multi_hyper = new TestFakeMultiDatasetHyperDb();
$multi_conn  = new Connection( $multi_hyper );
$multi_conn->transaction(
	static function () use ( $multi_conn ): void {
		$multi_conn->run( 'UPDATE wp_site_posts SET post_title = ?', array( 'site-ok' ) );
	}
);
eq(
	'multi-dataset HyperDB opens and commits transaction on the site dataset writer, never global',
	$multi_hyper->log->getArrayCopy(),
	array(
		'site:query:START TRANSACTION',
		'site:stmt:UPDATE wp_site_posts SET post_title = ?',
		'site:query:COMMIT',
	)
);

// The storage check reads information_schema, which names no dataset table: on the site writer that
// started the transaction, not the replica HyperDB would route it to.
$multi_hyper->log->exchangeArray( array() );
$multi_check = new Connection(
	$multi_hyper,
	static function () use ( &$multi_check, $plugin ): void {
		( new \SpacePress\Wp\Migrator( $multi_check, sys_get_temp_dir(), $plugin->schema ) )->nonInnoDb();
	}
);
$multi_check->reading(
	static function () use ( $multi_check ): void {
		$multi_check->run( 'SELECT ID FROM wp_site_posts WHERE ID = 1 FOR UPDATE' );
	}
);
eq(
	'multi-dataset HyperDB runs the storage check on the site writer that holds the transaction',
	$engine_query( $multi_hyper->log->getArrayCopy() ),
	array(
		'site:query:START TRANSACTION',
		'site:engine-check',
		'site:stmt:SELECT ID FROM wp_site_posts WHERE ID = 1 FOR UPDATE',
		'site:query:COMMIT',
	)
);

// A write or locking read inside onTransactionHandle() still gets the cross-dataset check.
$multi_hyper->log->exchangeArray( array() );
$pinned_err = null;
try {
	$multi_conn->transaction(
		static function () use ( $multi_conn ): void {
			$multi_conn->run( 'UPDATE wp_site_posts SET post_title = ?', array( 'site-ok' ) );
			$multi_conn->onTransactionHandle( static fn () => $multi_conn->run( 'UPDATE wp_global_opts SET option_value = ?', array( 'bad' ) ) );
		}
	);
} catch ( DbError $e ) {
	$pinned_err = $e->getMessage();
}
check( 'onTransactionHandle() still refuses a cross-dataset write', is_string( $pinned_err ) && str_contains( $pinned_err, 'cross-dataset' ), $pinned_err );
check( 'the refused pinned write never reached a writer', ! in_array( 'site:stmt:UPDATE wp_global_opts SET option_value = ?', $multi_hyper->log->getArrayCopy(), true ) && ! in_array( 'global:stmt:UPDATE wp_global_opts SET option_value = ?', $multi_hyper->log->getArrayCopy(), true ), $multi_hyper->log->getArrayCopy() );

$multi_hyper->log->exchangeArray( array() );
$cross_err = null;
try {
	$multi_conn->transaction(
		static function () use ( $multi_conn ): void {
			$multi_conn->run( 'UPDATE wp_global_opts SET option_value = ?', array( 'bad' ) );
		}
	);
} catch ( DbError $e ) {
	$cross_err = $e->getMessage();
}
check( 'multi-dataset HyperDB rejects cross-dataset direct write before executing on global writer', is_string( $cross_err ) && str_contains( $cross_err, 'cross-dataset' ), $cross_err );
eq(
	'rejected cross-dataset write never executes SQL on global writer',
	$multi_hyper->log->getArrayCopy(),
	array(
		'site:query:START TRANSACTION',
		'site:query:ROLLBACK',
	)
);

// 5f. Failed savepoint recovery marks scope rollback-only and blocks subsequent run() AND wpdb query() writes.
class TestFakeDeadlockMysqli extends TestFakeMysqli {
	public function query( string $query, int $result_mode = MYSQLI_STORE_RESULT ): \mysqli_result|bool {
		if ( str_starts_with( $query, 'ROLLBACK TO SAVEPOINT' ) ) {
			$this->log[] = $this->role . ':fail:' . $query;
			return false;
		}
		return parent::query( $query, $result_mode );
	}
}
$deadlock_hyper          = new TestFakeHyperDb();
$deadlock_hyper->primary = new TestFakeDeadlockMysqli( 'primary', $deadlock_hyper->log );
$deadlock_conn           = new Connection( $deadlock_hyper );
$blocked_run             = false;
$blocked_wpdb            = false;
$outer_commit_failed     = false;
try {
	$deadlock_conn->transaction(
		static function () use ( $deadlock_conn, &$blocked_run, &$blocked_wpdb ): void {
			try {
				$deadlock_conn->transaction(
					static function (): void {
						throw new \RuntimeException( 'simulated deadlock' );
					}
				);
			} catch ( \RuntimeException ) {
			}
			try {
				$deadlock_conn->run( 'INSERT INTO wp_posts (post_title) VALUES (?)', array( 'must-not-autocommit' ) );
			} catch ( DbError ) {
				$blocked_run = true;
			}
			try {
				apply_filters( 'query', "INSERT INTO wp_posts (post_title) VALUES ('must-not-autocommit-wpdb')" );
			} catch ( DbError ) {
				$blocked_wpdb = true;
			}
		}
	);
} catch ( \RuntimeException ) {
	$outer_commit_failed = true;
}
eq( 'failed savepoint recovery blocks subsequent run(), wpdb query(), and outer commit', array( $blocked_run, $blocked_wpdb, $outer_commit_failed ), array( true, true, true ) );
$leaked_inserts = array_filter( $deadlock_hyper->log->getArrayCopy(), static fn ( string $entry ): bool => str_contains( $entry, 'INSERT INTO wp_posts' ) );
eq( 'blocked post-deadlock writes never execute against the database handle', array_values( $leaked_inserts ), array() );

// ================================================================ 6. Read-only GETs, snapshot consistency for _rev, & cron promoteDue()

$future_ts   = gmdate( 'Y-m-d\TH:i:s.000\Z', time() + 3600 );
$future_time = strtotime( $future_ts );
$sched       = $db->insert(
	'bulletins',
	array(
		'title'       => 'Scheduled Bulletin',
		'status'      => 'scheduled',
		'publishedAt' => $future_ts,
	),
	true
)[0];
check( 'inserting a scheduled table row schedules WP-Cron sp_promote_due for its timestamp', wp_next_scheduled( Plugin::PROMOTE_DUE_HOOK, array( $future_time ) ) !== false );

// Distinct promotion times within WordPress's 10-minute dedup window each get their own cron event; identical times deduplicate.
$near_time_1 = time() + 3900; // +5 min from $future_time
$near_iso_1  = gmdate( 'Y-m-d\TH:i:s.000\Z', $near_time_1 );
$sched_near  = $db->insert(
	'bulletins',
	array(
		'title'       => 'Scheduled Bulletin +5m',
		'status'      => 'scheduled',
		'publishedAt' => $near_iso_1,
	),
	true
)[0];
$sched_same  = $db->insert(
	'bulletins',
	array(
		'title'       => 'Scheduled Bulletin +5m dup',
		'status'      => 'scheduled',
		'publishedAt' => $near_iso_1,
	),
	true
)[0];
check( 'second scheduled row 5 minutes later gets its own sp_promote_due cron event', wp_next_scheduled( Plugin::PROMOTE_DUE_HOOK, array( $near_time_1 ) ) !== false );
$cron_arr  = _get_cron_array();
$at_near_1 = $cron_arr[ $near_time_1 ][ Plugin::PROMOTE_DUE_HOOK ] ?? array();
eq( 'rows sharing the same target timestamp deduplicate to one cron event', count( $at_near_1 ), 1 );

// Updating ONLY publishedAt on an existing scheduled row schedules a replacement event from the resulting row.
$earlier_time = time() + 3300; // -5 min earlier than $future_time
$earlier_iso  = gmdate( 'Y-m-d\TH:i:s.000\Z', $earlier_time );
$db->update( 'bulletins', array( 'publishedAt' => $earlier_iso ), array( 'id' => $sched['id'] ) );
check( 'publishedAt-only update on an existing scheduled row schedules replacement sp_promote_due event', wp_next_scheduled( Plugin::PROMOTE_DUE_HOOK, array( $earlier_time ) ) !== false );

// Clean up extra scheduled rows so only $sched is promoted below.
$db->delete( 'bulletins', array( 'id' => $sched_near['id'] ) );
$db->delete( 'bulletins', array( 'id' => $sched_same['id'] ) );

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
	// 6a. Non-_rev App GET on table-backed collection (bulletins).
	[$s2] = $wp->call( 'GET', '/bulletins', null, 'ed' );
	eq( 'App GET /bulletins succeeds', $s2, 200 );

	// 6b. App GET /me and GET /_schema.
	[$s_me] = $wp->call( 'GET', '/me', null, 'ed' );
	eq( 'App GET /me succeeds', $s_me, 200 );

	// 6c. TableController GET on /wp/v2/sp_bulletins.
	wp_set_current_user( $wp->userId( 'ed' ) );
	$t_req = new \WP_REST_Request( 'GET', '/wp/v2/sp_bulletins' );
	$t_res = rest_do_request( $t_req );
	eq( 'TableController GET /wp/v2/sp_bulletins succeeds', $t_res->get_status(), 200 );
} finally {
	remove_filter( 'query', $tx_spy );
	wp_set_current_user( 0 );
}
eq( 'read-only GETs without _rev (App /bulletins, /me, TableController) emit ZERO START TRANSACTION / COMMIT statements', $tx_statements, array() );
eq(
	'read-only GETs do NOT run promoteDue() inline on every dispatch',
	$wp->scalar( 'SELECT `status` FROM {prefix}sp_bulletins WHERE `id` = ?', array( $sched['id'] ) ),
	'scheduled'
);

// 6d. Reads that attach _rev (App GET /posts, App GET /posts/<id>, Staged::get, Staged::compare) run in one consistent snapshot.
$rev_tx_states = array();
Connection::$observer = static function ( string $sql ) use ( $conn, &$rev_tx_states ): void {
	if ( str_contains( $sql, "post_type = 'revision'" ) ) {
		$rev_tx_states[] = $conn->inTransaction();
	}
};
$tx_statements = array();
add_filter( 'query', $tx_spy );
try {
	[$s1] = $wp->call( 'GET', '/posts', null, 'ed', array( 'limit' => '3' ) );
	eq( 'App GET /posts (with _rev) succeeds', $s1, 200 );
	[$s_item] = $wp->call( 'GET', '/posts/' . $post_ids[0], null, 'ed' );
	eq( 'App GET /posts/<id> (with _rev) succeeds', $s_item, 200 );
	Staged::stage( 'posts', $post_ids[0], array( 'title' => 'Staged Snapshot Title' ), $editor );
	$tx_statements = array();
	$staged_get    = Staged::get( 'posts', $post_ids[0], $editor );
	$staged_cmp    = Staged::compare( 'posts', $post_ids[0], $editor );
	eq( 'Staged::get and Staged::compare both return _rev inside consistent snapshots', array( is_string( $staged_get['_rev'] ?? null ), is_string( $staged_cmp['_rev'] ?? null ), count( $tx_statements ) >= 4 ), array( true, true, true ) );
	Staged::discard( 'posts', $post_ids[0], $editor );
} finally {
	remove_filter( 'query', $tx_spy );
	Connection::$observer = null;
}
check( 'Rev queries during _rev-attaching GETs ran inside an active snapshot transaction', array() !== $rev_tx_states && array_values( array_unique( $rev_tx_states ) ) === array( true ), $rev_tx_states );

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

// A cache hook that throws while a transaction ends: the outcome the database has is the one reported,
// and every callback still runs.
$ended = array();
$ends  = static function ( string $title, ?\Throwable $refusal = null ) use ( $db, $conn, &$ended ): void {
	$ended = array();
	$db->transaction(
		static function () use ( $db, $conn, $title, $refusal, &$ended ): void {
			$db->insert( 'posts', array( 'title' => $title ) );
			foreach ( array( 'first', 'second' ) as $name ) {
				$note = static function ( string $how ) use ( $name, &$ended ): void {
					$ended[] = "$name $how";
					if ( 'first' === $name && 'rollback' === $how ) {
						throw new \RuntimeException( 'rollback callback failed' );
					}
				};
				\SpacePress\Extensions::afterCommit( static fn () => $note( 'commit' ) );
				$conn->onRollback( static fn () => $note( 'rollback' ) );
			}
			if ( null !== $refusal ) {
				throw $refusal;
			}
		}
	);
};
$titled = static fn ( string $title ): int => count( $db->findMany( 'posts', array( 'where' => array( 'title' => $title ) ) ) );
$throws = static function () use ( $conn ): void {
	if ( ! $conn->inTransaction() ) {
		throw new \RuntimeException( 'cache hook failed' );
	}
};
add_action( 'wp_cache_set_last_changed', $throws );
eq( 'a cache hook that throws after COMMIT leaves the write successful', outcome( static fn () => $ends( 'Stamped' ) ), array( 'status' => 200 ) );
remove_action( 'wp_cache_set_last_changed', $throws );
eq( '… stored, with every afterCommit callback run', array( $titled( 'Stamped' ), $ended, $conn->inTransaction() ), array( 1, array( 'first commit', 'second commit' ), false ) );

add_action( 'clean_post_cache', $throws );
problem( 'a cache hook that throws during ROLLBACK does not replace the refusal', static fn () => $ends( 'Refused', new HttpError( 409, 'refused', 'No' ) ), 409, 'refused' );
remove_action( 'clean_post_cache', $throws );
eq( '… rolled back, with every rollback callback run', array( $titled( 'Refused' ), $ended, $conn->inTransaction() ), array( 0, array( 'first rollback', 'second rollback' ), false ) );

// A ROLLBACK the database refuses is not a cleanup step: the writes may still be there, so the caller sees
// that error and not the refusal, which a seed's dry run would take for success.
class TestFakeStuckMysqli extends TestFakeMysqli {
	public function query( string $query, int $result_mode = MYSQLI_STORE_RESULT ): \mysqli_result|bool {
		if ( 'ROLLBACK' === $query ) {
			// This fake has no real handle to read an error from, so it raises one as mysqli can.
			throw new \mysqli_sql_exception( 'server has gone away' );
		}
		return parent::query( $query, $result_mode );
	}
}
$stuck_hyper          = new TestFakeHyperDb();
$stuck_hyper->primary = new TestFakeStuckMysqli( 'primary', $stuck_hyper->log );
$stuck_conn           = new Connection( $stuck_hyper );
$stuck_undone         = false;
$stuck_error          = null;
try {
	$stuck_conn->transaction(
		static function () use ( $stuck_conn, &$stuck_undone ): void {
			$stuck_conn->run( 'UPDATE wp_posts SET post_title = ?', array( 'dry run' ) );
			$stuck_conn->onRollback(
				static function () use ( &$stuck_undone ): void {
					$stuck_undone = true;
				}
			);
			throw new \LogicException( 'expected refusal' );
		}
	);
} catch ( \Throwable $e ) {
	$stuck_error = $e;
}
eq( 'a failed ROLLBACK reaches the caller instead of the refusal', array( null === $stuck_error ? null : $stuck_error::class, $stuck_error?->getMessage() ), array( \mysqli_sql_exception::class, 'server has gone away' ) );
eq( '… with the rollback callbacks run and the connection reset', array( $stuck_undone, $stuck_conn->inTransaction() ), array( true, false ) );

// The same inside a savepoint, where the enclosing transaction goes on.
$throws_nested = static fn () => throw new \RuntimeException( 'cache hook failed' );
$inner         = null;
$db->transaction(
	static function () use ( $db, $ends, $throws_nested, &$inner ): void {
		$db->insert( 'posts', array( 'title' => 'Outer stays' ) );
		$refusal = new HttpError( 409, 'refused', 'No' );
		$arm     = static function () use ( $throws_nested ): void {
			add_action( 'clean_post_cache', $throws_nested );
		};
		try {
			$db->transaction(
				static function () use ( $db, $arm, $refusal ): void {
					$db->insert( 'posts', array( 'title' => 'Inner refused' ) );
					$arm();
					throw $refusal;
				}
			);
		} catch ( \Throwable $e ) {
			$inner = $e === $refusal;
		} finally {
			remove_action( 'clean_post_cache', $throws_nested );
		}
	}
);
eq( 'a savepoint reports the refusal too, and the outer write commits', array( $inner, $titled( 'Outer stays' ), $titled( 'Inner refused' ) ), array( true, 1, 0 ) );

// A commit callback that throws is still reported to a caller that did not isolate it, after the rest ran.
$ran = array();
problem(
	'a commit callback\'s own error still reaches the caller',
	static function () use ( $db, &$ran ): void {
		$db->transaction(
			static function () use ( &$ran ): void {
				\SpacePress\Extensions::afterCommit( static fn () => throw new HttpError( 404, 'not_found', 'No such job' ) );
				\SpacePress\Extensions::afterCommit(
					static function () use ( &$ran ): void {
						$ran[] = 'later';
					}
				);
			}
		);
	},
	404,
	'not_found'
);
eq( '… once the callbacks after it have run', $ran, array( 'later' ) );
foreach ( array( 'Stamped', 'Outer stays' ) as $title ) {
	$db->delete( 'posts', array( 'title' => $title ) );
}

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
		foreach ( array_chunk( range( 0, $total_old - 1 ), 200 ) as $chunk ) {
			$wp->exec(
				'INSERT INTO {prefix}sp__receipts (`scope`, `key`, `userId`, `inputHash`, `state`, `result`, `createdAt`) VALUES '
					. implode( ', ', array_fill( 0, count( $chunk ), '(?, ?, 0, ?, \'done\', \'N;\', ?)' ) ),
				array_merge( ...array_map( static fn ( int $i ): array => array( 'action:test', 'k-' . $i, $hash, $expired_at ), $chunk ) )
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

// ================================================================ 10. Review regression checks (CoreAccess denial boundary, nested REST isolation, term multiplicity, unsafe onRead)

// 10a. CoreAccess::covers() / hasAny() / keys() / mapMetaCap() deny cleanly when an update rule returns an invalid operator.
$guarded_row = $db->insert( 'guarded', array( 'title' => 'Guarded Item' ), true, $editor )[0];
$GLOBALS['bad_update_rule_enabled'] = true;
CoreAccess::flush();
try {
	eq( 'CoreAccess::covers() denies instead of throwing on invalid filter operator', CoreAccess::covers( 'guarded', 'update', (int) $guarded_row['id'], $editor ), false );
	CoreAccess::flush();
	eq( 'CoreAccess::hasAny() denies instead of throwing on invalid filter operator', CoreAccess::hasAny( 'guarded', 'update', $editor ), false );
	CoreAccess::flush();
	eq( 'CoreAccess::keys() returns false instead of throwing on invalid filter operator', CoreAccess::keys( 'guarded', 'update', $editor ), false );
	CoreAccess::flush();
	eq( 'user_can(edit_post) denies instead of throwing on invalid update rule operator', user_can( $wp->userId( 'ed' ), 'edit_post', (int) $guarded_row['id'] ), false );
} finally {
	$GLOBALS['bad_update_rule_enabled'] = false;
	CoreAccess::flush();
}

// 10b. PostsController nested REST list does not inherit the outer request's dispatch token/filter.
wp_set_current_user( 0 );
CoreAccess::flush();
$nested_post_count = null;
$nested_post_hook  = static function ( mixed $response ) use ( &$nested_post_count, &$nested_post_hook ): mixed {
	remove_filter( 'rest_prepare_sp_posts', $nested_post_hook, 20 );
	$inner = new \WP_REST_Request( 'GET', '/wp/v2/sp_posts' );
	$inner->set_query_params( array( 'per_page' => 20 ) );
	$inner_res         = rest_do_request( $inner );
	$nested_post_count = (int) ( $inner_res->get_headers()['X-WP-Total'] ?? -1 );

	return $response;
};
add_filter( 'rest_prepare_sp_posts', $nested_post_hook, 20 );
try {
	$outer_posts_req = new \WP_REST_Request( 'GET', '/wp/v2/sp_posts' );
	$outer_posts_req->set_query_params( array( 'where' => json_encode( array( 'title' => 'Item 01' ) ) ) );
	$outer_posts_res = rest_do_request( $outer_posts_req );
} finally {
	remove_filter( 'rest_prepare_sp_posts', $nested_post_hook, 20 );
}
eq( 'outer filtered posts request returns 1 matching post', (int) ( $outer_posts_res->get_headers()['X-WP-Total'] ?? -1 ), 1 );
eq( 'nested unfiltered posts request sees all 12 public posts (no outer token leak)', $nested_post_count, 12 );

// 10c. SpacePressQuery keeps one SQL result per term before counting/pagination even with duplicate termmeta rows,
// and TermsController scopes its terms_clauses hook so nested get_terms() is not filtered by the outer request.
$tag_a = $db->insert( 'tags', array( 'name' => 'Dup Tag A', 'color' => 'blue', 'rank' => 10 ), true )[0];
$tag_b = $db->insert( 'tags', array( 'name' => 'Dup Tag B', 'color' => 'blue', 'rank' => 20 ), true )[0];
// Add duplicate matching termmeta rows for sp_color and sp_rank on tag_a.
add_term_meta( (int) $tag_a['id'], 'sp_color', 'blue', false );
add_term_meta( (int) $tag_a['id'], 'sp_rank', '99', false );
clean_term_cache( array( (int) $tag_a['id'] ), 'sp_tags' );

$nested_terms_count = null;
$nested_terms_hook  = static function ( mixed $response ) use ( &$nested_terms_count, &$nested_terms_hook ): mixed {
	remove_filter( 'rest_prepare_sp_tags', $nested_terms_hook, 20 );
	$all                = get_terms(
		array(
			'taxonomy'   => 'sp_tags',
			'hide_empty' => false,
		)
	);
	$nested_terms_count = is_array( $all ) ? count( $all ) : -1;

	return $response;
};
add_filter( 'rest_prepare_sp_tags', $nested_terms_hook, 20 );
try {
	$term_req = new \WP_REST_Request( 'GET', '/wp/v2/sp_tags' );
	$term_req->set_query_params(
		array(
			'where'    => json_encode( array( 'color' => 'blue' ) ),
			'orderBy'  => 'rank',
			'per_page' => 10,
		)
	);
	$term_res = rest_do_request( $term_req );
} finally {
	remove_filter( 'rest_prepare_sp_tags', $nested_terms_hook, 20 );
}
$term_ids_out = array_map( static fn ( array $t ): int => (int) $t['id'], $term_res->get_data() );
eq(
	'duplicate termmeta rows do not multiply term results or X-WP-Total when filtering and sorting',
	array( $term_res->get_status(), (int) ( $term_res->get_headers()['X-WP-Total'] ?? -1 ), $term_ids_out ),
	array( 200, 2, array( (int) $tag_a['id'], (int) $tag_b['id'] ) )
);
check( 'nested get_terms() during TermsController response sees all tags (not restricted to outer where)', $nested_terms_count >= 4, $nested_terms_count );

// 10d. When an unsafe onRead extension is registered (constraintReadsSafe() === false), REST post & term lists exclude rows it drops before pagination/counting.
$excluded_post_id = $post_ids[0];
$excluded_tag_id  = (int) $tag_a['id'];
\SpacePress\Extensions::onRead(
	static function ( array $rows, string $collection ) use ( $excluded_post_id, $excluded_tag_id ): array {
		if ( 'posts' === $collection ) {
			return array_values( array_filter( $rows, static fn ( array $r ): bool => (int) ( $r['id'] ?? 0 ) !== $excluded_post_id ) );
		}
		if ( 'tags' === $collection ) {
			return array_values( array_filter( $rows, static fn ( array $r ): bool => (int) ( $r['id'] ?? 0 ) !== $excluded_tag_id ) );
		}

		return $rows;
	}
);
CoreAccess::flush();
wp_set_current_user( 0 );
$unsafe_posts_req = new \WP_REST_Request( 'GET', '/wp/v2/sp_posts' );
$unsafe_posts_req->set_query_params(
	array(
		'where'    => json_encode( array( 'status' => 'published' ) ),
		'per_page' => 20,
	)
);
$unsafe_posts_res = rest_do_request( $unsafe_posts_req );
$unsafe_post_ids  = array_map( static fn ( array $item ): int => (int) $item['id'], $unsafe_posts_res->get_data() );
eq(
	'unsafe onRead row exclusion applies to PostsController REST list and X-WP-Total',
	array( $unsafe_posts_res->get_status(), (int) ( $unsafe_posts_res->get_headers()['X-WP-Total'] ?? -1 ), in_array( $excluded_post_id, $unsafe_post_ids, true ) ),
	array( 200, 11, false )
);

$unsafe_terms_req = new \WP_REST_Request( 'GET', '/wp/v2/sp_tags' );
$unsafe_terms_req->set_query_params(
	array(
		'where'    => json_encode( array( 'color' => 'blue' ) ),
		'per_page' => 10,
	)
);
$unsafe_terms_res = rest_do_request( $unsafe_terms_req );
$unsafe_term_ids  = array_map( static fn ( array $item ): int => (int) $item['id'], $unsafe_terms_res->get_data() );
eq(
	'unsafe onRead row exclusion applies to TermsController REST list and X-WP-Total',
	array( $unsafe_terms_res->get_status(), (int) ( $unsafe_terms_res->get_headers()['X-WP-Total'] ?? -1 ), $unsafe_term_ids ),
	array( 200, 1, array( (int) $tag_b['id'] ) )
);

// ================================================================ 11. MySQLi prepared-statement LRU cache & request gating
if ( class_exists( \mysqli::class ) ) {
	final class FakeMysqliResult {
		public bool $freed = false;
		public function __construct( private readonly array $rows ) {}
		public function fetch_all( int $mode = MYSQLI_ASSOC ): array {
			return $this->rows;
		}
		public function free(): void {
			$this->freed = true;
		}
	}

	final class FakeMysqliStmt extends \mysqli_stmt {
		public int $executes              = 0;
		public int $resets                = 0;
		public int $closes                = 0;
		public bool $fail_once_1615       = false;
		public bool $fail_always          = false;
		public bool $fail_on_free_result  = false;
		public bool $fail_on_close        = false;
		private ?array $last_params       = null;

		public function __construct( private readonly string $sql ) {
			// Skip parent::__construct() which requires a live mysqli connection.
		}

		public function execute( ?array $params = null ): bool {
			++$this->executes;
			$this->last_params = $params;
			if ( $this->fail_once_1615 ) {
				$this->fail_once_1615 = false;
				throw new \mysqli_sql_exception( 'Prepared statement needs to be re-prepared', 1615 );
			}
			if ( $this->fail_always ) {
				throw new \mysqli_sql_exception( 'Simulated execution error', 1064 );
			}
			return true;
		}

		#[\ReturnTypeWillChange]
		public function get_result(): FakeMysqliResult|false {
			if ( str_starts_with( ltrim( $this->sql ), 'UPDATE ' ) || str_starts_with( ltrim( $this->sql ), 'ALTER ' ) ) {
				return false;
			}
			return new FakeMysqliResult( array( array( 'sql' => $this->sql, 'params' => $this->last_params ) ) );
		}

		public function free_result(): void {
			if ( $this->fail_on_free_result ) {
				throw new \mysqli_sql_exception( 'Simulated free_result failure after commit', 2006 );
			}
		}

		public function reset(): bool {
			++$this->resets;
			return true;
		}

		public function close(): true {
			++$this->closes;
			if ( $this->fail_on_close ) {
				throw new \mysqli_sql_exception( 'Simulated close failure after commit', 2006 );
			}
			return true;
		}
	}

	final class FakeMysqli extends \mysqli {
		public int $prepares           = 0;
		/** @var list<FakeMysqliStmt> */
		public array $stmts            = array();
		public bool $next_1615         = false;
		public bool $next_fail         = false;
		public bool $next_fail_free    = false;
		public bool $next_fail_close   = false;

		public function __construct() {
			// Skip live socket connection.
		}

		public function prepare( string $query ): \mysqli_stmt|false {
			++$this->prepares;
			$stmt                      = new FakeMysqliStmt( $query );
			$stmt->fail_once_1615      = $this->next_1615;
			$this->next_1615           = false;
			$stmt->fail_always         = $this->next_fail;
			$this->next_fail           = false;
			$stmt->fail_on_free_result = $this->next_fail_free;
			$this->next_fail_free      = false;
			$stmt->fail_on_close       = $this->next_fail_close;
			$this->next_fail_close     = false;
			$this->stmts[]             = $stmt;
			return $stmt;
		}
	}

	$fake_mysqli      = new FakeMysqli();
	$fake_wpdb        = new class( $fake_mysqli ) extends \wpdb {
		public function __construct( \mysqli $dbh ) {
			$this->dbh    = $dbh;
			$this->prefix = 'wp_';
			$this->posts  = 'wp_posts';
			$this->dbname = 'db_one';
		}
		public function set_dbname( string $name ): void {
			$this->dbname = $name;
		}
	};
	$mysqli_conn      = new Connection( $fake_wpdb );
	$r1               = $mysqli_conn->run( 'SELECT * FROM wp_posts WHERE ID = ?', array( 1 ) );
	$r2               = $mysqli_conn->run( 'SELECT * FROM wp_posts WHERE ID = ?', array( 2 ) );
	$r3               = $mysqli_conn->run( 'SELECT * FROM wp_posts WHERE ID = ?', array( 3 ) );
	eq( 'mysqli LRU cache prepares identical SQL once across 3 executions without COM_STMT_RESET', array( $fake_mysqli->prepares, $fake_mysqli->stmts[0]->executes, $fake_mysqli->stmts[0]->resets, $r1[0]['params'], $r2[0]['params'], $r3[0]['params'] ), array( 1, 3, 0, array( 1 ), array( 2 ), array( 3 ) ) );

	// Empty-result DML reuses cached prepared statement too.
	eq( 'mysqli LRU cache handles DML returning false from get_result()', $mysqli_conn->run( 'UPDATE wp_posts SET post_title = ? WHERE ID = ?', array( 'a', 1 ) ), array() );
	eq( 'mysqli LRU cache reuses DML statement', array( $mysqli_conn->run( 'UPDATE wp_posts SET post_title = ? WHERE ID = ?', array( 'b', 2 ) ), $fake_mysqli->prepares ), array( array(), 2 ) );

	// Post-commit cleanup failures (mysqli_sql_exception in free_result / close) never turn committed DML into DbError.
	$fake_mysqli->next_fail_free = true;
	eq( 'free_result mysqli_sql_exception after committed DML does not throw DbError', $mysqli_conn->run( 'UPDATE wp_posts SET post_status = ? WHERE ID = ?', array( 'publish', 7 ) ), array() );
	$cleanup_stmt = end( $fake_mysqli->stmts );
	eq( 'failed free_result evicts and closes the statement', $cleanup_stmt->closes, 1 );
	$fake_mysqli->next_fail_close = true;
	eq( 'close mysqli_sql_exception after non-cacheable DDL does not throw DbError', $mysqli_conn->run( 'ALTER TABLE wp_sp_items COMMENT = "ok"' ), array() );

	// Re-prime SELECT cache after DDL above, then test ER_NEED_REPREPARE (1615).
	$mysqli_conn->run( 'SELECT * FROM wp_posts WHERE ID = ?', array( 10 ) );
	$reprep_stmt                 = end( $fake_mysqli->stmts );
	$prepares_before_reprep      = $fake_mysqli->prepares;
	$reprep_stmt->fail_once_1615 = true;
	$r4                          = $mysqli_conn->run( 'SELECT * FROM wp_posts WHERE ID = ?', array( 4 ) );
	eq( 'mysqli LRU cache recovers from ER_NEED_REPREPARE (1615)', array( $r4[0]['params'], $fake_mysqli->prepares - $prepares_before_reprep, $reprep_stmt->closes ), array( array( 4 ), 1, 1 ) );

	// Execution errors evict and close the statement cleanly.
	$fake_mysqli->next_fail = true;
	$err_thrown             = false;
	try {
		$mysqli_conn->run( 'SELECT bad FROM wp_posts WHERE ID = ?', array( 9 ) );
	} catch ( DbError ) {
		$err_thrown = true;
	}
	$failed_stmt = end( $fake_mysqli->stmts );
	eq( 'mysqli execution error throws DbError and closes statement without caching it', array( $err_thrown, $failed_stmt->closes ), array( true, 1 ) );

	// DDL flushes the statement cache and is never cached itself.
	$prepares_before_ddl = $fake_mysqli->prepares;
	$mysqli_conn->run( 'ALTER TABLE wp_sp_items ADD COLUMN x INT' );
	$mysqli_conn->run( 'SELECT * FROM wp_posts WHERE ID = ?', array( 5 ) );
	eq( 'DDL flushes mysqli statement cache so subsequent SELECT re-prepares', $fake_mysqli->prepares - $prepares_before_ddl, 2 );

	// Finding 5: schema_cache keys include dbname and external $wpdb query filter invalidates caches outside transactions.
	$prepares_before_schema = $fake_mysqli->prepares;
	$mysqli_conn->hasTable( 'wp_sp_items' );
	$mysqli_conn->hasTable( 'wp_sp_items' );
	eq( 'hasTable caches within same dbname', $fake_mysqli->prepares - $prepares_before_schema, 1 );
	$fake_wpdb->set_dbname( 'db_two' );
	$mysqli_conn->hasTable( 'wp_sp_items' );
	eq( 'changing wpdb->dbname misses previous dbname schema_cache entry', $fake_mysqli->prepares - $prepares_before_schema, 1 ); // Same SQL prepared once in LRU, re-executed for new dbname.
	$schema_stmt = end( $fake_mysqli->stmts );
	eq( 'hasTable re-executed query for new dbname', $schema_stmt->executes, 2 );
	apply_filters( 'query', 'DROP TABLE wp_sp_items' );
	$mysqli_conn->hasTable( 'wp_sp_items' );
	eq( 'external wpdb DDL via query filter invalidates schema_cache outside transactions', $fake_mysqli->prepares > $prepares_before_schema + 1, true );

	// LRU capacity bound (64 entries): preparing 70 distinct queries evicts the oldest 6.
	$before_prepares = $fake_mysqli->prepares;
	$before_count    = count( $fake_mysqli->stmts );
	for ( $i = 0; $i < 70; $i++ ) {
		$mysqli_conn->run( "SELECT $i FROM wp_posts WHERE ID = ?", array( $i ) );
	}
	$evicted_closes = 0;
	for ( $i = $before_count; $i < $before_count + 6; $i++ ) {
		$evicted_closes += $fake_mysqli->stmts[ $i ]->closes;
	}
	eq( 'mysqli LRU cache caps at 64 entries and closes evicted statements', array( $fake_mysqli->prepares - $before_prepares, $evicted_closes ), array( 70, 6 ) );
	$mysqli_conn->clearStatementCache();
	unset( $mysqli_conn );
}

// Finding 5 (SQLite live test): external $wpdb->query() DDL & sp__migrations writes invalidate Connection caches outside transactions.
$live_conn = Plugin::instance()->connection();
$ext_table = $wpdb->prefix . 'sp_ext_ddl_probe';
eq( 'hasTable is false before external CREATE TABLE', $live_conn->hasTable( $ext_table ), false );
$wpdb->query( "CREATE TABLE `$ext_table` (id INT PRIMARY KEY)" ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
eq( 'external $wpdb->query CREATE TABLE invalidates schema_cache outside tx', $live_conn->hasTable( $ext_table ), true );
$wpdb->query( "DROP TABLE `$ext_table`" ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
eq( 'external $wpdb->query DROP TABLE invalidates schema_cache outside tx', $live_conn->hasTable( $ext_table ), false );
$ledger_tbl = $wpdb->prefix . 'sp__migrations';
$before_mig = $live_conn->latestSchemaMigration( $ledger_tbl, 'probe_app' );
eq( 'latestSchemaMigration is initially null for probe_app', $before_mig, null );
$wpdb->query( $wpdb->prepare( "INSERT INTO `$ledger_tbl` (`id`, `app`, `applied_at`) VALUES (%s, %s, %s)", '20990101_probe', 'probe_app', '2099-01-01 00:00:00' ) ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
eq( 'external $wpdb->query INSERT into sp__migrations invalidates migration_cache outside tx', $live_conn->latestSchemaMigration( $ledger_tbl, 'probe_app' ), '20990101_probe' );
$wpdb->query( $wpdb->prepare( "DELETE FROM `$ledger_tbl` WHERE `app` = %s", 'probe_app' ) ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
eq( 'external $wpdb->query DELETE from sp__migrations invalidates migration_cache outside tx', $live_conn->latestSchemaMigration( $ledger_tbl, 'probe_app' ), null );

finish( 'storage_hardening' );
