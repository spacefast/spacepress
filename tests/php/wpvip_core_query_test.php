<?php

declare(strict_types=1);

/*
 * WPVIP query optimization verification for SpacePress Core & Stores:
 * 1. Plugin::requireWritableStorage() TTL caching, cache-flush & DDL invalidation (unmanaged stays uncached).
 * 2. Connection query telemetry (wpdb->num_queries, SAVEQUERIES, spacepress_slow_query).
 * 3. WpPostStore: stagedIds() status filter, UTC published_order_expr, positive post_status password guards.
 * 4. WpMedia: inherit baseWhere and O(1) non-sequential duplicate attachment slug generation.
 * 5. WpUserStore::setLogin(): O(1) prefix query instead of sequential loop.
 * 6. Db::derive_slug() O(1) narrow prefix query and Db::check_references() batched refList validation.
 * 7. Search\Index::predicate(): non-correlated IN subquery on MySQL dialect, EXISTS on SQLite.
 * 8. Sync\Module::siteId(): zero DB writes after initial mint via get_option() cache.
 * 9. Render\Cache::changed() & itemUrls(): bounded LIMIT (Purges::PURGE_LIMIT + 1).
 * 10. RateLimit: bounded expired-bucket cleanup (LIMIT 500).
 * 11. Locale\Read::groups(): narrow column projection (pk, locale, translationGroup only).
 * 12. Jobs\Storage & Jobs\Module: stuck/created indexes, idempotent ADD KEY, bounded list() LIMIT.
 * 13. Commerce\Store: sargable product status pass-through case_map (`else => null`) for known & unmapped statuses.
 * 14. WpFiles::probe(): 3-second loopback timeout.
 * 15. Fetch::resolve(): per-request DNS cache cleared by Fetch::reset() with SSRF checks preserved.
 */

define( 'SAVEQUERIES', true );

use SpacePress\Commerce\Store as CommerceStore;
use SpacePress\Db;
use SpacePress\Dialect;
use SpacePress\Fetch;
use SpacePress\Jobs\Jobs;
use SpacePress\Jobs\Module as JobsModule;
use SpacePress\RateLimit;
use SpacePress\Render\Cache as RenderCache;
use SpacePress\Schema;
use SpacePress\Search\Index as SearchIndex;
use SpacePress\Source;
use SpacePress\Sql;
use SpacePress\Store;
use SpacePress\Sync\Module as SyncModule;
use SpacePress\Viewer;
use SpacePress\Wp\Connection;
use SpacePress\Wp\CoreAccess;
use SpacePress\Wp\Plugin;
use SpacePress\Wp\Purges;
use SpacePress\Wp\Staged;
use SpacePress\Wp\WpFiles;
use SpacePress\Wp\WpMedia;
use SpacePress\Wp\WpPostStore;
use SpacePress\Wp\WpTableStore;
use SpacePress\Wp\WpUserStore;

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$schema = array(
	'name'        => 'wpvip_core',
	'locales'     => array(
		'all'      => array( 'en', 'fr' ),
		'default'  => 'en',
		'fallback' => true,
	),
	'jobs'        => array(
		'ping' => array(
			'input'   => array(
				'n' => array( 'type' => 'integer' ),
			),
			'handler' => 'job__ping',
		),
	),
	'collections' => array(
		'tags'     => array(
			'primaryKey' => 'id',
			'editor'     => false,
			'table'      => 'sp_tags',
			'access'     => array(
				'read'   => array( 'role' => 'anyone' ),
				'create' => array( 'role' => 'editor' ),
				'update' => array( 'role' => 'editor' ),
				'delete' => array( 'role' => 'editor' ),
			),
			'columns'    => array(
				'id'   => array(
					'type'          => 'integer',
					'primaryKey'    => true,
					'autoIncrement' => true,
					'notNull'       => true,
				),
				'name' => array(
					'type'    => 'text',
					'notNull' => true,
				),
			),
		),
		'posts'    => array(
			'primaryKey' => 'id',
			'editor'     => true,
			'drafts'     => true,
			'revisions'  => true,
			'title'      => 'title',
			'slug'       => 'slug',
			'content'    => 'body',
			'wp'         => array(
				'postType'       => 'sp_posts',
				'groupKey'       => 'group_sp_posts',
				'metaPrefix'     => 'sp_',
				'fieldKeyPrefix' => 'field_sp_posts_',
			),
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
				'slug'        => array(
					'type'   => 'slug',
					'unique' => true,
					'source' => 'title',
				),
				'body'        => array( 'type' => 'richText' ),
				'notes'       => array( 'type' => 'text' ),
				'status'      => array(
					'type'    => 'text',
					'notNull' => true,
					'enum'    => array( 'draft', 'published', 'scheduled' ),
					'default' => array( 'value' => 'published' ),
					'system'  => true,
				),
				'createdAt'   => array(
					'type'   => 'timestamp',
					'system' => true,
				),
				'publishedAt' => array(
					'type'   => 'timestamp',
					'system' => true,
				),
				'tags'        => array(
					'type'       => 'refList',
					'references' => array(
						'collection' => 'tags',
						'column'     => 'id',
						'onDelete'   => 'none',
						'join'       => 'posts_tags',
					),
				),
			),
		),
		'articles' => array(
			'primaryKey' => 'id',
			'editor'     => false,
			'table'      => 'sp_articles',
			'localized'  => true,
			'access'     => array(
				'read'   => array( 'role' => 'anyone' ),
				'create' => array( 'role' => 'editor' ),
				'update' => array( 'role' => 'editor' ),
				'delete' => array( 'role' => 'editor' ),
			),
			'columns'    => array(
				'id'               => array(
					'type'          => 'integer',
					'primaryKey'    => true,
					'autoIncrement' => true,
					'notNull'       => true,
				),
				'title'            => array(
					'type'      => 'text',
					'notNull'   => true,
					'localized' => true,
				),
				'body'             => array(
					'type'      => 'text',
					'localized' => true,
				),
				'secretNote'       => array(
					'type'      => 'text',
					'localized' => true,
				),
				'locale'           => array(
					'type'    => 'text',
					'notNull' => true,
					'system'  => true,
				),
				'translationGroup' => array(
					'type'   => 'text',
					'system' => true,
				),
			),
		),
	),
);

$functions = <<<'PHP'
<?php
function job__ping($ctx, \SpacePress\JsObject $input) {}
PHP;

$wp     = wpSite(
	'wpvip-core-query',
	array(
		'schema'    => $schema,
		'functions' => $functions,
		'users'     => array(
			'ed' => 'editor',
		),
	)
);
$plugin = Plugin::instance();
$app    = $wp->app();
$db     = $app->db;
$conn   = $wp->connection();
$editor = new Viewer(
	array(
		'id'   => $wp->userId( 'ed' ),
		'role' => 'editor',
	)
);
$anon   = new Viewer( null );

// ================================================================ Fake mysqli double for MySQL-path tests

if ( class_exists( \mysqli::class ) ) {
	class WpvipFakeMysqliStmt extends \mysqli_stmt {
		public function __construct(
			private readonly string $sql,
			private readonly \ArrayObject $log,
		) {}
		public function execute( ?array $params = null ): bool {
			$this->log[] = $this->sql;
			return true;
		}
		public function get_result(): \mysqli_result|false {
			return false;
		}
		public function free_result(): void {}
		public function close(): true {
			return true;
		}
	}

	class WpvipFakeMysqli extends \mysqli {
		public function __construct( public readonly \ArrayObject $log ) {}
		public function query( string $query, int $result_mode = MYSQLI_STORE_RESULT ): \mysqli_result|bool {
			$this->log[] = $query;
			return true;
		}
		public function prepare( string $query ): \mysqli_stmt|false {
			return new WpvipFakeMysqliStmt( $query, $this->log );
		}
	}

	class WpvipFakeWpdb extends \wpdb {
		public \ArrayObject $log;
		public function __construct() {
			$this->prefix      = 'wp_';
			$this->base_prefix = 'wp_';
			$this->posts       = 'wp_posts';
			$this->postmeta    = 'wp_postmeta';
			$this->users       = 'wp_users';
			$this->usermeta    = 'wp_usermeta';
			$this->num_queries = 0;
			$this->queries     = array();
			$this->log         = new \ArrayObject();
			$this->dbh         = new WpvipFakeMysqli( $this->log );
		}
	}
}

// ================================================================ 1. Plugin::requireWritableStorage() TTL caching

$storage_checks       = 0;
Connection::$observer = static function ( string $sql ) use ( &$storage_checks ): void {
	if ( str_contains( $sql, 'information_schema.TABLES' ) ) {
		++$storage_checks;
	}
};
try {
	// Default unmanaged site: ttl = 0, so every call inspects information_schema.
	$plugin->requireWritableStorage();
	$plugin->requireWritableStorage();
	eq( 'unmanaged requireWritableStorage() runs check on every call (ttl = 0)', $storage_checks, 2 );

	// Opt-in TTL via filter: caches cross-process value in wp_cache, invalidated by wp_cache_flush(), DDL, and failures.
	$ttl_filter = static fn (): int => 60;
	add_filter( 'spacepress_storage_check_ttl', $ttl_filter );
	try {
		$cache_key      = 'sp_' . $plugin->schema->name() . '_storage_verified';
		$storage_checks = 0;
		$plugin->requireWritableStorage();
		$cached_val = wp_cache_get( $cache_key, 'spacepress' );
		check(
			'cached storage verification value is cross-process (hash:prefix, no process-local generation)',
			is_string( $cached_val ) && 2 === count( explode( ':', $cached_val ) ) && str_ends_with( $cached_val, ':' . $conn->prefix() ),
			$cached_val
		);
		$plugin->requireWritableStorage();
		eq( 'with TTL > 0, second requireWritableStorage() hits wp_cache (1 query total)', $storage_checks, 1 );

		wp_cache_flush();
		$plugin->requireWritableStorage();
		eq( 'wp_cache_flush() invalidates cached storage verification', $storage_checks, 2 );

		$conn->invalidateSchemaCache();
		eq( 'DDL invalidation immediately deletes shared wp_cache key for all workers', wp_cache_get( $cache_key, 'spacepress' ), false );
		$plugin->requireWritableStorage();
		eq( 'after DDL invalidation, requireWritableStorage() re-checks storage', $storage_checks, 3 );

		// A failing storage check clears any stale cached entry before throwing 503.
		$bad_table = $conn->prefix() . 'sp__deploy_parts';
		$conn->run( "CREATE TABLE IF NOT EXISTS `$bad_table` (`id` INT NOT NULL) ENGINE=MyISAM" );
		try {
			wp_cache_set( $cache_key, 'stale-version', 'spacepress', 60 );
			$err_status = null;
			try {
				$plugin->requireWritableStorage();
			} catch ( \SpacePress\HttpError $e ) {
				$err_status = $e->status;
			}
			eq( 'non-InnoDB table throws 503 on requireWritableStorage()', $err_status, 503 );
			eq( 'failing storage check evicts stale shared wp_cache entry', wp_cache_get( $cache_key, 'spacepress' ), false );
		} finally {
			$conn->run( "DROP TABLE IF EXISTS `$bad_table`" );
		}
	} finally {
		remove_filter( 'spacepress_storage_check_ttl', $ttl_filter );
	}
} finally {
	Connection::$observer = null;
}

// ================================================================ 2. Connection query telemetry

$slow_seen = array();
$slow_cb   = static function ( string $sql, float $elapsed ) use ( &$slow_seen ): void {
	$slow_seen[] = array( $sql, $elapsed );
};
add_action( 'spacepress_slow_query', $slow_cb, 10, 2 );
try {
	if ( class_exists( \mysqli::class ) ) {
		$fake_wpdb = new WpvipFakeWpdb();
		$fake_conn = new Connection( $fake_wpdb );
		$fake_conn->run( 'SELECT 1 AS ok' );
		$fake_conn->run( 'SELECT 2 AS ok' );
		eq( 'run_mysqli increments wpdb->num_queries for every executed query', $fake_wpdb->num_queries, 2 );
		eq( 'run_mysqli records SAVEQUERIES entries in wpdb->queries', count( $fake_wpdb->queries ), 2 );
		check(
			'SAVEQUERIES entry matches WordPress 5-tuple shape [sql, elapsed, caller, start, []]',
			'SELECT 1 AS ok' === $fake_wpdb->queries[0][0]
			&& is_float( $fake_wpdb->queries[0][1] )
			&& is_string( $fake_wpdb->queries[0][2] )
			&& is_float( $fake_wpdb->queries[0][3] )
			&& array() === $fake_wpdb->queries[0][4],
			$fake_wpdb->queries[0]
		);
		eq( 'fast queries do not emit spacepress_slow_query under default 500ms threshold', $slow_seen, array() );
	}

	$zero_threshold = static fn (): float => 0.0;
	add_filter( 'spacepress_slow_query_ms', $zero_threshold );
	try {
		if ( isset( $fake_conn ) ) {
			$fake_conn->run( 'SELECT 3 AS slow_mysqli' );
		}
		$conn->run( 'SELECT 1 AS slow_sqlite' );
	} finally {
		remove_filter( 'spacepress_slow_query_ms', $zero_threshold );
	}
	$expected_slow = isset( $fake_conn )
		? array( 'SELECT 3 AS slow_mysqli', 'SELECT 1 AS slow_sqlite' )
		: array( 'SELECT 1 AS slow_sqlite' );
	eq(
		'spacepress_slow_query fires when elapsed >= threshold',
		array_column( $slow_seen, 0 ),
		$expected_slow
	);

	// Re-entrancy guard: a slow-query listener executing SQL must not recurse infinitely.
	$reentrant_calls = 0;
	$reentrant_cb    = static function ( string $sql ) use ( $conn, &$reentrant_calls ): void {
		++$reentrant_calls;
		$conn->run( 'SELECT 99 AS nested_slow_probe' );
	};
	add_filter( 'spacepress_slow_query_ms', $zero_threshold );
	add_action( 'spacepress_slow_query', $reentrant_cb, 20, 1 );
	try {
		$conn->run( 'SELECT 42 AS outer_slow_probe' );
	} finally {
		remove_action( 'spacepress_slow_query', $reentrant_cb, 20 );
		remove_filter( 'spacepress_slow_query_ms', $zero_threshold );
	}
	eq( 'slow-query listener executing SQL does not recurse (guarded by re-entrancy flag)', $reentrant_calls, 1 );
} finally {
	remove_action( 'spacepress_slow_query', $slow_cb, 10 );
}

// ================================================================ 3. WpPostStore optimizations

$post_row = $db->insert(
	'posts',
	array(
		'title'  => 'Stage Me',
		'status' => 'published',
	),
	true,
	$editor
)[0];
$post_id  = (int) $post_row['id'];
$posts_store = $db->store()->posts;
$rid         = $posts_store->stagedWrite( 'posts', $post_id, null, array( 'title' => 'Staged Title' ), $wp->userId( 'ed' ) );

$staged_sql           = array();
Connection::$observer = static function ( string $sql ) use ( &$staged_sql ): void {
	if ( str_contains( $sql, "post_type = 'revision'" ) ) {
		$staged_sql[] = $sql;
	}
};
try {
	$staged_map = $posts_store->stagedIds( null, 'posts' );
} finally {
	Connection::$observer = null;
}
eq( 'stagedIds(null, posts) returns the staged revision', $staged_map[ $post_id ] ?? null, $rid );
check(
	'stagedIds(null, posts) filters on r.post_status = ? to hit type_status_date index',
	1 === count( $staged_sql ) && str_contains( $staged_sql[0], 'r.post_status = ?' ),
	$staged_sql
);

// UTC vs non-UTC published_order_expr (managed-only default + opt-in filter)
$orig_tz     = get_option( 'timezone_string', '' );
$orig_offset = get_option( 'gmt_offset', 0 );
try {
	// Self-hosted site defaults to post_date_gmt / CASE even on UTC so timezone switches never misorder old posts.
	update_option( 'timezone_string', 'UTC' );
	update_option( 'gmt_offset', 0 );
	$q_unmanaged_pub = Sql::select(
		$db->schema(),
		$posts_store,
		'posts',
		array( 'orderBy' => array( 'publishedAt' => 'desc' ) ),
		guards: array( array( 'status' => 'published' ) ),
		only: array( 'id' => true )
	);
	$q_unmanaged_cre = Sql::select(
		$db->schema(),
		$posts_store,
		'posts',
		array( 'orderBy' => array( 'createdAt' => 'desc' ) ),
		guards: array( array( 'status' => 'published' ) ),
		only: array( 'id' => true )
	);
	check( 'unmanaged UTC site defaults to post_date_gmt for publishedAt', str_ends_with( $q_unmanaged_pub['sql'], 'ORDER BY t0.post_date_gmt DESC' ), $q_unmanaged_pub['sql'] );
	check( 'unmanaged UTC site keeps CASE fallback for createdAt', str_contains( $q_unmanaged_cre['sql'], "CASE WHEN t0.post_date_gmt <> '0000-00-00 00:00:00'" ), $q_unmanaged_cre['sql'] );

	// Opt-in filter enables post_date ordering for both publishedAt and createdAt.
	$enable_utc_order = static fn (): bool => true;
	add_filter( 'spacepress_utc_post_date_order', $enable_utc_order );
	try {
		$q_utc_pub = Sql::select(
			$db->schema(),
			$posts_store,
			'posts',
			array( 'orderBy' => array( 'publishedAt' => 'desc' ) ),
			guards: array( array( 'status' => 'published' ) ),
			only: array( 'id' => true )
		);
		$q_utc_cre = Sql::select(
			$db->schema(),
			$posts_store,
			'posts',
			array( 'orderBy' => array( 'createdAt' => 'desc' ) ),
			guards: array( array( 'status' => 'published' ) ),
			only: array( 'id' => true )
		);
		check( 'UTC post_date order sorts publishedAt by t0.post_date to hit type_status_date', str_ends_with( $q_utc_pub['sql'], 'ORDER BY t0.post_date DESC' ), $q_utc_pub['sql'] );
		check( 'UTC post_date order sorts createdAt by t0.post_date when status=published', str_ends_with( $q_utc_cre['sql'], 'ORDER BY t0.post_date DESC' ), $q_utc_cre['sql'] );
	} finally {
		remove_filter( 'spacepress_utc_post_date_order', $enable_utc_order );
	}

	// Managed site recognizes Etc/UTC as UTC and America/New_York as non-UTC.
	$managed_ref  = new \ReflectionProperty( \SpacePress\Wp\Runtime::class, 'managed' );
	$prev_managed = $managed_ref->getValue();
	$managed_ref->setValue( null, true );
	try {
		update_option( 'timezone_string', 'Etc/UTC' );
		$q_etc_pub = Sql::select(
			$db->schema(),
			$posts_store,
			'posts',
			array( 'orderBy' => array( 'publishedAt' => 'desc' ) ),
			guards: array( array( 'status' => 'published' ) ),
			only: array( 'id' => true )
		);
		check( 'managed Etc/UTC site sorts publishedAt by t0.post_date', str_ends_with( $q_etc_pub['sql'], 'ORDER BY t0.post_date DESC' ), $q_etc_pub['sql'] );

		update_option( 'timezone_string', 'America/New_York' );
		$q_ny_pub = Sql::select(
			$db->schema(),
			$posts_store,
			'posts',
			array( 'orderBy' => array( 'publishedAt' => 'desc' ) ),
			guards: array( array( 'status' => 'published' ) ),
			only: array( 'id' => true )
		);
		check( 'managed non-UTC site keeps post_date_gmt for publishedAt', str_ends_with( $q_ny_pub['sql'], 'ORDER BY t0.post_date_gmt DESC' ), $q_ny_pub['sql'] );
	} finally {
		$managed_ref->setValue( null, $prev_managed );
	}
} finally {
	update_option( 'timezone_string', $orig_tz );
	update_option( 'gmt_offset', $orig_offset );
}

// Positive post_status IN (...) on password_guards() and password_guard()
$pw_sql               = array();
Connection::$observer = static function ( string $sql ) use ( &$pw_sql ): void {
	if ( str_contains( $sql, 'post_password' ) ) {
		$pw_sql[] = $sql;
	}
};
require_once ABSPATH . WPINC . '/class-phpass.php';
$hasher                       = new \PasswordHash( 8, true );
$cookie_key                   = 'wp-postpass_' . COOKIEHASH;
$_COOKIE[ $cookie_key ]       = $hasher->HashPassword( 'nope' );
try {
	CoreAccess::flush();
	wp_cache_flush();
	$db->findMany( 'posts', array(), $editor );
	CoreAccess::flush();
	$db->findMany( 'posts', array(), $anon );
} finally {
	unset( $_COOKIE[ $cookie_key ] );
	Connection::$observer = null;
	CoreAccess::flush();
}
$select_id_pw = array_values( array_filter( $pw_sql, static fn ( string $s ): bool => str_starts_with( $s, 'SELECT ID, post_password' ) ) );
$distinct_pw  = array_values( array_filter( $pw_sql, static fn ( string $s ): bool => str_starts_with( $s, 'SELECT DISTINCT HEX(post_password)' ) ) );
check(
	'password_guards() uses positive post_status IN (...) instead of NOT IN',
	array() !== $select_id_pw && str_contains( $select_id_pw[0], 'post_status IN (' ) && ! str_contains( $select_id_pw[0], 'post_status NOT IN' ),
	$select_id_pw
);
check(
	'password_guard() cookie lookup filters on post_status IN (...)',
	array() !== $distinct_pw && str_contains( $distinct_pw[0], 'post_status IN (' ),
	$distinct_pw
);

// ================================================================ 4. WpMedia inherit baseWhere & O(1) duplicate slug

$media     = $db->media();
$media_sql = array();
Connection::$observer = static function ( string $sql ) use ( &$media_sql ): void {
	if ( str_contains( $sql, "post_type = 'attachment'" ) ) {
		$media_sql[] = $sql;
	}
};
try {
	$media->list( array() );
} finally {
	Connection::$observer = null;
}
check(
	"WpMedia list includes post_status = 'inherit' in baseWhere",
	1 === count( $media_sql ) && str_contains( $media_sql[0], "post_status = 'inherit'" ),
	$media_sql
);

$make_txt = static function (): string {
	$f = tempnam( sys_get_temp_dir(), 'spmed' );
	file_put_contents( $f, 'hello media' );
	return $f;
};
$uploaded_slugs = array();
$slug_checks    = 0;
for ( $i = 0; $i < 6; $i++ ) {
	if ( 5 === $i ) {
		Connection::$observer = static function ( string $sql ) use ( &$slug_checks ): void {
			if ( str_contains( $sql, 'WHERE post_name = ?' ) ) {
				++$slug_checks;
			}
		};
	}
	$row              = $media->upload( $make_txt(), 'repeat.txt', array( 'id' => $wp->userId( 'ed' ) ) );
	$uploaded_slugs[] = get_post_field( 'post_name', $row['id'] );
	if ( 5 === $i ) {
		Connection::$observer = null;
	}
}
eq( 'repeated attachment uploads all receive distinct post_names', count( array_unique( $uploaded_slugs ) ), 6 );
eq( 'first attachment keeps clean base slug', $uploaded_slugs[0], 'repeat' );
check( '6th duplicate upload resolves unique slug in O(1) queries (<= 2 checks, not 6)', $slug_checks <= 2, $slug_checks );

// Long UTF-8 duplicate attachment filename never slices mid-%xx percent encoding.
$utf8_name = str_repeat( 'ü', 45 ) . '.txt';
$u1        = $media->upload( $make_txt(), $utf8_name, array( 'id' => $wp->userId( 'ed' ) ) );
$u2        = $media->upload( $make_txt(), $utf8_name, array( 'id' => $wp->userId( 'ed' ) ) );
$u2_slug   = (string) get_post_field( 'post_name', $u2['id'] );
check(
	'long percent-encoded UTF-8 duplicate attachment slug never breaks %xx sequences',
	strlen( $u2_slug ) <= 200 && 0 === preg_match( '/%(?![0-9a-fA-F]{2})/', $u2_slug ) && $u1['id'] !== $u2['id'],
	$u2_slug
);

// ================================================================ 5. WpUserStore::setLogin() O(1) prefix query

$u_ids = array();
for ( $i = 0; $i < 8; $i++ ) {
	$u = wp_insert_user(
		array(
			'user_login'    => 'coll_' . $i,
			'user_nicename' => 0 === $i ? 'samename' : 'samename-' . ( $i + 1 ),
			'user_pass'     => 'secret123456',
			'user_email'    => "coll_$i@example.test",
		)
	);
	$u_ids[] = (int) $u;
}
$target_user = wp_insert_user(
	array(
		'user_login' => 'target_user',
		'user_pass'  => 'secret123456',
		'user_email' => 'target_user@example.test',
	)
);
$login_queries        = 0;
Connection::$observer = static function ( string $sql ) use ( &$login_queries ): void {
	if ( str_contains( $sql, 'user_nicename' ) && str_starts_with( $sql, 'SELECT' ) ) {
		++$login_queries;
	}
};
try {
	WpUserStore::setLogin( $conn, (int) $target_user, 'samename' );
} finally {
	Connection::$observer = null;
}
$assigned_nicename = get_userdata( (int) $target_user )->user_nicename;
eq( 'WpUserStore::setLogin() picks exact next -9 suffix across 8 collisions', $assigned_nicename, 'samename-9' );
eq( 'WpUserStore::setLogin() resolves 8 nicename collisions in exactly 2 queries', $login_queries, 2 );

// ================================================================ 6. Db::derive_slug() & batched check_references()

$slug_ids = array();
for ( $i = 0; $i < 7; $i++ ) {
	$r          = $db->insert(
		'posts',
		array(
			'title'  => 'Duplicate Slug',
			'status' => 'published',
		),
		true,
		$editor
	)[0];
	$slug_ids[] = (int) $r['id'];
}
$slug_selects         = array();
Connection::$observer = static function ( string $sql ) use ( &$slug_selects ): void {
	if ( ( str_contains( $sql, 't0.post_name = ?' ) || str_contains( $sql, 't0.post_name LIKE' ) ) && str_starts_with( $sql, 'SELECT' ) ) {
		$slug_selects[] = $sql;
	}
};
try {
	$eighth = $db->insert(
		'posts',
		array(
			'title'  => 'Duplicate Slug',
			'status' => 'published',
		),
		true,
		$editor
	)[0];
} finally {
	Connection::$observer = null;
}
eq( 'derive_slug() preserves exact -8 numbering', $eighth['slug'], 'duplicate-slug-8' );
check(
	'derive_slug() runs only 2 narrow queries on 7 collisions (no body/notes column fetched)',
	2 === count( $slug_selects )
	&& ! str_contains( $slug_selects[0], 'post_content' )
	&& ! str_contains( $slug_selects[0], 'sp_notes' )
	&& ! str_contains( $slug_selects[1], 'post_content' )
	&& ! str_contains( $slug_selects[1], 'sp_notes' ),
	$slug_selects
);

// Batched refList validation
$tag_ids = array();
for ( $i = 1; $i <= 10; $i++ ) {
	$tag_ids[] = (int) $db->insert( 'tags', array( 'name' => "Tag $i" ), true, $editor )[0]['id'];
}
$tag_checks           = 0;
Connection::$observer = static function ( string $sql ) use ( &$tag_checks ): void {
	if ( str_contains( $sql, 'sp_tags' ) && str_starts_with( $sql, 'SELECT' ) ) {
		++$tag_checks;
	}
};
try {
	$tagged = $db->insert(
		'posts',
		array(
			'title'  => 'Tagged Post',
			'status' => 'published',
			'tags'   => $tag_ids,
		),
		true,
		$editor
	)[0];
} finally {
	Connection::$observer = null;
}
eq( 'refList insert attaches all 10 tags', count( $tagged['tags'] ), 10 );
eq( 'refList check_references() validates 10 target IDs in 1 batched IN query', $tag_checks, 1 );

// Missing ID at index 7 still reports exact pointer /tags/7
$bad_tags    = $tag_ids;
$bad_tags[7] = 999999;
$ref_err     = null;
try {
	$db->insert(
		'posts',
		array(
			'title'  => 'Bad Tagged Post',
			'status' => 'published',
			'tags'   => $bad_tags,
		),
		true,
		$editor
	);
} catch ( \SpacePress\HttpError $e ) {
	$ref_err = array( $e->status, $e->errorCode, $e->pointer );
}
eq( 'batched refList validation preserves exact 409 error and /tags/7 pointer', $ref_err, array( 409, 'reference_violation', '/tags/7' ) );

// ================================================================ 7. Search\Index::predicate() non-correlated IN on MySQL

$mysql_store = new class() implements Store {
	public function dialect(): Dialect {
		return Dialect::mysql();
	}
	public function source( string $collection ): Source {
		return new Source(
			'`wp_posts`',
			"{a}.post_type = 'sp_posts'",
			array(
				'id'    => new \SpacePress\ColumnRef( '{a}.ID', '', '', 'scalar' ),
				'title' => new \SpacePress\ColumnRef( '{a}.post_title', '', '', 'scalar' ),
			)
		);
	}
	public function readGuards( string $collection, Viewer $viewer, bool $forSelect = false ): array {
		return array();
	}
	public function showsUnique( string $collection, string $column, Viewer $viewer ): bool {
		return false;
	}
	public function transaction( callable $fn ): mixed {
		return $fn();
	}
	public function afterCommit( callable $fn ): void {}
	public function applySystemStatements( array $statements ): void {}
	public function select( string $collection, array $q ): array {
		return array();
	}
	public function insert( string $collection, array $values ): int|string {
		return 0;
	}
	public function update( string $collection, int|string $pk, array $values ): void {}
	public function delete( string $collection, int|string $pk ): void {}
	public function globalRead( string $name ): ?array {
		return null;
	}
	public function globalWrite( string $name, array $values ): void {}
	public function revisions( string $collection, int|string $pk ): array {
		return array();
	}
	public function revisionWrite( string $collection, int|string $pk, array $encodedRow, ?int $userId, array $meta = array() ): void {}
	public function revision( string $collection, int|string $pk, int $revisionId, bool $byVersion = false ): ?array {
		return null;
	}
	public function promoteDue( string $collection, string $nowIso ): array {
		return array();
	}
	public function mapError( \Throwable $e ): \Throwable {
		return $e;
	}
};
$mysql_db   = new Db( $mysql_store, $db->schema(), $db->media() );
$mysql_pred = $mysql_db->current( static fn () => SearchIndex::predicate( 'posts', 'green tea', $anon ) );
check(
	'Search\Index::predicate() uses non-correlated CAST(... AS BINARY) IN (SELECT ...) on MySQL',
	null !== $mysql_pred
	&& str_contains( $mysql_pred->sql, 'CAST({a}.ID AS BINARY) IN (SELECT s.`item` FROM' )
	&& ! str_contains( $mysql_pred->sql, 'EXISTS (' )
	&& str_contains( $mysql_pred->sql, 'MATCH (s.`body`) AGAINST (? IN BOOLEAN MODE)' ),
	$mysql_pred?->sql
);
$sqlite_pred = $db->current( static fn () => SearchIndex::predicate( 'posts', 'green', $anon ) );
check(
	'Search\Index::predicate() retains SQLite EXISTS + SP_WORD_PREFIX compatibility',
	null !== $sqlite_pred && str_contains( $sqlite_pred->sql, 'EXISTS (SELECT 1 FROM' ) && str_contains( $sqlite_pred->sql, 'SP_WORD_PREFIX' ),
	$sqlite_pred?->sql
);

// ================================================================ 8. Sync\Module::siteId() zero DB writes after mint

delete_option( 'sp_runtime_site_id' );
$minted      = SyncModule::siteId();
$site_writes = 0;
Connection::$observer = static function ( string $sql ) use ( &$site_writes ): void {
	if ( str_contains( $sql, 'sp_runtime_site_id' ) || str_contains( $sql, 'options' ) ) {
		++$site_writes;
	}
};
try {
	$second = SyncModule::siteId();
	$third  = SyncModule::siteId();
} finally {
	Connection::$observer = null;
}
eq( 'Sync\Module::siteId() returns stable UUID with zero DB queries after first mint', array( $second, $third, $site_writes ), array( $minted, $minted, 0 ) );

// ================================================================ 9. Render\Cache::changed() & itemUrls() LIMIT

$purge_listener = static function (): void {};
add_action( 'sp_purge_urls', $purge_listener );
$cache_sql            = array();
Connection::$observer = static function ( string $sql ) use ( &$cache_sql ): void {
	if ( str_contains( $sql, 'sp__app_reads' ) && str_starts_with( $sql, 'SELECT DISTINCT' ) ) {
		$cache_sql[] = $sql;
	}
};
try {
	RenderCache::written( 'update', 'posts', array( 'id' => $post_id ), null );
	RenderCache::itemUrls( 'posts', $post_id );
} finally {
	Connection::$observer = null;
	remove_action( 'sp_purge_urls', $purge_listener );
}
$expected_limit = 'LIMIT ' . ( Purges::PURGE_LIMIT + 1 );
check(
	'Render\Cache::changed() and itemUrls() bound SELECT DISTINCT with LIMIT (PURGE_LIMIT + 1)',
	2 === count( $cache_sql )
	&& str_ends_with( $cache_sql[0], $expected_limit )
	&& str_ends_with( $cache_sql[1], $expected_limit ),
	$cache_sql
);

// ================================================================ 10. RateLimit bounded cleanup

$rates_table = $conn->prefix() . 'sp__rates';
$expired     = time() - 100000;
$conn->transaction(
	static function () use ( $conn, $rates_table, $expired ): void {
		for ( $i = 0; $i < 550; $i++ ) {
			$conn->run(
				"INSERT INTO `$rates_table` (`id`, `ends`, `used`) VALUES (?, ?, 1)",
				array( hash( 'sha256', 'expired-' . $i ), $expired )
			);
		}
	}
);
$cleanup_sql          = array();
Connection::$observer = static function ( string $sql ) use ( &$cleanup_sql ): void {
	if ( str_starts_with( $sql, 'DELETE FROM' ) && str_contains( $sql, 'sp__rates' ) ) {
		$cleanup_sql[] = $sql;
	}
};
try {
	// Run until the 1% probabilistic sweep triggers at least once.
	for ( $i = 0; $i < 1500 && array() === $cleanup_sql; $i++ ) {
		RateLimit::check( 'sweep_' . $i, array( 'count' => 1000, 'window' => 60 ), null );
	}
} finally {
	Connection::$observer = null;
}
$remaining_expired = (int) $conn->run( "SELECT COUNT(*) AS n FROM `$rates_table` WHERE `ends` = ?", array( $expired ) )[0]['n'];
check(
	'RateLimit expired-bucket sweep uses LIMIT 500 and deletes at most 500 rows per trigger',
	1 === count( $cleanup_sql ) && str_contains( $cleanup_sql[0], 'LIMIT 500' ) && 50 === $remaining_expired,
	array(
		'sql'       => $cleanup_sql,
		'remaining' => $remaining_expired,
	)
);

// ================================================================ 11. Locale\Read::groups() narrow column projection

$en_art = $db->insert(
	'articles',
	array(
		'title'      => 'Hello',
		'body'       => 'Long body text',
		'secretNote' => 'Should not be selected in groups()',
		'locale'     => 'en',
	),
	true,
	$editor
)[0];
$db->insert(
	'articles',
	array(
		'title'         => 'Bonjour',
		'body'          => 'Long French body',
		'secretNote'    => 'Also not selected',
		'locale'        => 'fr',
		'translationOf' => $en_art['id'],
	),
	true,
	$editor
);
$locale_sql           = array();
Connection::$observer = static function ( string $sql ) use ( &$locale_sql ): void {
	if ( str_contains( $sql, 'sp_articles' ) && str_starts_with( $sql, 'SELECT' ) ) {
		$locale_sql[] = $sql;
	}
};
try {
	$localized_rows = $db->findMany( 'articles', array( 'locale' => 'en' ), $anon );
} finally {
	Connection::$observer = null;
}
eq( 'localized read still populates translations map for en + fr', array_keys( $localized_rows[0]['translations'] ?? array() ), array( 'en', 'fr' ) );
// Query 0 is the main list query; queries 1 & 2 are Locale\Read::groups().
check(
	'Locale\Read::groups() selects only pk, locale, translationGroup (never body or secretNote)',
	count( $locale_sql ) >= 3
	&& ! str_contains( $locale_sql[1], '`body`' )
	&& ! str_contains( $locale_sql[1], '`secretNote`' )
	&& ! str_contains( $locale_sql[2], '`body`' )
	&& ! str_contains( $locale_sql[2], '`secretNote`' ),
	$locale_sql
);

// ================================================================ 12. Jobs\Storage indexes & Jobs\Module::list() LIMIT

$job_indexes = array_values(
	array_unique(
		array_column(
			$conn->run(
				'SELECT INDEX_NAME AS n FROM information_schema.STATISTICS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?',
				array( $conn->prefix() . 'sp__jobs' )
			),
			'n'
		)
	)
);
check( 'sp__jobs defines stuck index (state, lockedAt, id)', in_array( 'stuck', $job_indexes, true ), $job_indexes );
check( 'sp__jobs defines created index (state, createdAt, id)', in_array( 'created', $job_indexes, true ), $job_indexes );

// Idempotent re-application of system statements (including ADD KEY) must not throw.
$conn->applySystemStatements(
	array(
		'ALTER TABLE `{prefix}sp__jobs` ADD KEY `stuck` (`state`, `lockedAt`, `id`)',
		'ALTER TABLE `{prefix}sp__jobs` ADD KEY `created` (`state`, `createdAt`, `id`)',
	)
);
check( 'Connection::applySystemStatements() skips existing indexes idempotently', true );

for ( $i = 1; $i <= 5; $i++ ) {
	Jobs::enqueue( 'ping', array( 'n' => $i ) );
}
$jobs_list_sql        = array();
Connection::$observer = static function ( string $sql ) use ( &$jobs_list_sql ): void {
	if ( str_contains( $sql, 'sp__jobs' ) && str_starts_with( $sql, 'SELECT' ) ) {
		$jobs_list_sql[] = $sql;
	}
};
try {
	$default_jobs = JobsModule::list( null );
	$limited_jobs = JobsModule::list( null, 2 );
} finally {
	Connection::$observer = null;
}
eq( 'Jobs\Module::list() honors explicit limit', count( $limited_jobs ), 2 );
check(
	'Jobs\Module::list() emits defensive LIMIT 500 by default',
	count( $default_jobs ) >= 5
	&& 2 === count( $jobs_list_sql )
	&& str_ends_with( $jobs_list_sql[0], 'LIMIT 500' )
	&& str_ends_with( $jobs_list_sql[1], 'LIMIT 2' ),
	$jobs_list_sql
);

// ================================================================ 13. Commerce\Store sargable pass-through status (`else => null`)

$commerce_schema = new Schema(
	array(
		'version'     => 5,
		'runtime'     => Schema::SERIES,
		'name'        => 'shop',
		'collections' => array(
			'products' => array(
				'primaryKey' => 'id',
				'commerce'   => 'product',
				'columns'    => array(
					'id'     => array(
						'type'       => 'integer',
						'primaryKey' => true,
						'notNull'    => true,
					),
					'status' => array(
						'type'    => 'text',
						'notNull' => true,
						'enum'    => array( 'draft', 'pending', 'scheduled', 'published', 'private' ),
					),
				),
			),
		),
	)
);
foreach ( array( 'mysql' => Dialect::mysql(), 'sqlite' => Dialect::mysqlOnSqlite() ) as $label => $dialect ) {
	$c_store      = new CommerceStore( $conn, $commerce_schema, new WpTableStore( $conn, $commerce_schema, $dialect ) );
	$q_prod_pub   = Sql::select( $commerce_schema, $c_store, 'products', array( 'where' => array( 'status' => 'published' ) ), only: array( 'id' => true ) );
	$q_prod_draft = Sql::select( $commerce_schema, $c_store, 'products', array( 'where' => array( 'status' => 'draft' ) ), only: array( 'id' => true ) );
	$q_prod_in    = Sql::select( $commerce_schema, $c_store, 'products', array( 'where' => array( 'status' => array( 'in' => array( 'published', 'draft' ) ) ) ), only: array( 'id' => true ) );
	$q_prod_empty = Sql::select( $commerce_schema, $c_store, 'products', array( 'where' => array( 'status' => '' ) ), only: array( 'id' => true ) );
	$q_prod_ne    = Sql::select( $commerce_schema, $c_store, 'products', array( 'where' => array( 'status' => array( 'ne' => '' ) ) ), only: array( 'id' => true ) );
	$q_prod_trash = $c_store->withTrash(
		static fn () => Sql::select( $commerce_schema, $c_store, 'products', array( 'where' => array( 'status' => 'trash' ) ), only: array( 'id' => true ) )
	);
	check(
		"[$label] Commerce product status=published compiles to sargable post_status IN (?, ?) (publish + published)",
		str_contains( $q_prod_pub['sql'], 't0.post_status IN (?, ?)' ) && ! str_contains( $q_prod_pub['sql'], 'CASE' ) && ! str_contains( $q_prod_pub['sql'], 'NOT IN' ) && array( 'publish', 'published' ) === $q_prod_pub['params'],
		$q_prod_pub
	);
	check(
		"[$label] Commerce product status=draft compiles to exact sargable post_status = ?",
		str_contains( $q_prod_draft['sql'], 't0.post_status = ?' ) && ! str_contains( $q_prod_draft['sql'], 'CASE' ) && array( 'draft' ) === $q_prod_draft['params'],
		$q_prod_draft
	);
	check(
		"[$label] Commerce product status IN (published, draft) compiles to sargable post_status IN (?, ?, ?)",
		str_contains( $q_prod_in['sql'], 't0.post_status IN (?, ?, ?)' ) && array( 'publish', 'published', 'draft' ) === $q_prod_in['params'],
		$q_prod_in
	);
	check(
		"[$label] Commerce product status='' falls back to CASE (never matches trash/custom statuses)",
		str_contains( $q_prod_empty['sql'], 'CASE t0.post_status' ) && array( '' ) === $q_prod_empty['params'],
		$q_prod_empty
	);
	check(
		"[$label] Commerce product status!='' falls back to CASE (never excludes custom statuses)",
		str_contains( $q_prod_ne['sql'], 'CASE t0.post_status' ) && str_contains( $q_prod_ne['sql'], '<> ?' ) && array( '' ) === $q_prod_ne['params'],
		$q_prod_ne
	);
	check(
		"[$label] Commerce product status='trash' under withTrash falls back to CASE (never collapses to 0 = 1)",
		str_contains( $q_prod_trash['sql'], 'CASE t0.post_status' ) && ! str_contains( $q_prod_trash['sql'], '0 = 1' ) && array( 'trash' ) === $q_prod_trash['params'],
		$q_prod_trash
	);
}

// Executable SQLite behavioral verification of pass-through Commerce product status filters.
$sqlite_commerce     = new CommerceStore( $conn, $commerce_schema, new WpTableStore( $conn, $commerce_schema, Dialect::mysqlOnSqlite() ) );
$prod_pub_id         = (int) wp_insert_post( array( 'post_type' => 'product', 'post_title' => 'Prod Pub', 'post_status' => 'publish' ) );
$prod_published_id   = (int) wp_insert_post( array( 'post_type' => 'product', 'post_title' => 'Prod Published', 'post_status' => 'published' ) );
$prod_draft_id       = (int) wp_insert_post( array( 'post_type' => 'product', 'post_title' => 'Prod Draft', 'post_status' => 'draft' ) );
$prod_custom_id      = (int) wp_insert_post( array( 'post_type' => 'product', 'post_title' => 'Prod Custom', 'post_status' => 'wc-custom' ) );
$prod_trash_id       = (int) wp_insert_post( array( 'post_type' => 'product', 'post_title' => 'Prod Trash', 'post_status' => 'trash' ) );
$run_prod_ids        = static function ( array $where, bool $with_trash = false ) use ( $conn, $commerce_schema, $sqlite_commerce ): array {
	$compile = static fn () => Sql::select( $commerce_schema, $sqlite_commerce, 'products', array( 'where' => $where, 'orderBy' => array( 'id' => 'asc' ) ), only: array( 'id' => true ) );
	$q       = $with_trash ? $sqlite_commerce->withTrash( $compile ) : $compile();

	return array_map( 'intval', array_column( $conn->run( $q['sql'], $q['params'] ), 'id' ) );
};
eq( "executable product status='' matches 0 rows (never matches custom/trash)", $run_prod_ids( array( 'status' => '' ) ), array() );
eq( "executable product status!='' keeps publish, published, draft, and custom statuses", $run_prod_ids( array( 'status' => array( 'ne' => '' ) ) ), array( $prod_pub_id, $prod_published_id, $prod_draft_id, $prod_custom_id ) );
eq( "executable product status='trash' under withTrash returns trashed product", $run_prod_ids( array( 'status' => 'trash' ), true ), array( $prod_trash_id ) );
eq( "executable product status='published' returns both raw publish and raw published products", $run_prod_ids( array( 'status' => 'published' ) ), array( $prod_pub_id, $prod_published_id ) );
eq( "executable product status!='published' excludes both raw publish and raw published products", $run_prod_ids( array( 'status' => array( 'ne' => 'published' ) ) ), array( $prod_draft_id, $prod_custom_id ) );
eq( "executable product status IN (published, draft) returns publish, published, and draft", $run_prod_ids( array( 'status' => array( 'in' => array( 'published', 'draft' ) ) ) ), array( $prod_pub_id, $prod_published_id, $prod_draft_id ) );

// ================================================================ 14. WpFiles::probe() 3-second timeout

$probe_timeout = null;
$probe_stub    = static function ( mixed $pre, array $args ) use ( &$probe_timeout ): array {
	$probe_timeout = $args['timeout'] ?? null;
	return array(
		'headers'  => array(),
		'body'     => '',
		'response' => array(
			'code'    => 403,
			'message' => 'Forbidden',
		),
	);
};
add_filter( 'pre_http_request', $probe_stub, 10, 2 );
try {
	$probe_ok = WpFiles::probe();
} finally {
	remove_filter( 'pre_http_request', $probe_stub, 10 );
}
eq( 'WpFiles::probe() uses 3-second timeout and succeeds on 403', array( $probe_ok, $probe_timeout ), array( true, 3 ) );

// ================================================================ 15. Fetch::resolve() per-request DNS cache & SSRF check preservation

$ref_cache = new \ReflectionProperty( Fetch::class, 'dns_cache' );
$ref_cache->setValue(
	null,
	array(
		'cached-public.example' => array(
			'addresses' => array( '93.184.216.34' ),
			'expires'   => microtime( true ) + 30.0,
		),
		'cached-ssrf.example'   => array(
			'addresses' => array( '127.0.0.1' ),
			'expires'   => microtime( true ) + 30.0,
		),
	)
);
try {
	eq( 'Fetch::target() reuses cached DNS entry without network lookup', Fetch::target( 'https://cached-public.example/ok' ), array( 'cached-public.example', 443, '93.184.216.34' ) );
	$ssrf_code = null;
	try {
		Fetch::target( 'https://cached-ssrf.example/blocked' );
	} catch ( \SpacePress\JsError $e ) {
		$ssrf_code = $e->errorCode;
	}
	eq( 'cached private IP is still blocked by SSRF check in Fetch::target()', $ssrf_code, 'sp_fetch_address_denied' );
	Fetch::reset();
	eq( 'Fetch::reset() clears per-request DNS cache', $ref_cache->getValue(), array() );
} finally {
	Fetch::reset();
}

finish( 'wpvip_core_query' );
