<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

use SpacePress\Wp\Comments;
use SpacePress\Wp\CoreAccess;
use SpacePress\Wp\Editing;
use SpacePress\Wp\Facade;
use SpacePress\Wp\FieldBindings;
use SpacePress\Wp\KindUrls;
use SpacePress\Wp\MarkdownTwins;
use SpacePress\Wp\Plugin;
use SpacePress\Wp\Retention;
use SpacePress\Wp\RevisionVersions;
use SpacePress\Wp\SchemaLock;
use SpacePress\Wp\Sitemap;
use SpacePress\Wp\Staged;

$schema                        = require dirname( __DIR__ ) . '/fixtures/taxonomy/schema.php';
$auth_schema                   = json_decode( (string) file_get_contents( dirname( __DIR__ ) . '/fixtures/auth/schema.json' ), true, 512, JSON_THROW_ON_ERROR );
$schema['name']                = 'surfaceopt';
$schema['auth']                = $auth_schema['auth'];
$schema['retention']           = array(
	'revisions' => array(
		'keepLast' => 2,
	),
);
$members_spec                  = $auth_schema['collections']['members'];
$members_spec['columns']['pub'] = array(
	'type'    => 'boolean',
	'default' => array( 'value' => true ),
);
$members_spec['access']        = array(
	'read'   => array( 'fn' => 'membersRead' ),
	'create' => array( 'role' => 'admin' ),
	'update' => array( 'role' => 'admin' ),
	'delete' => array( 'role' => 'admin' ),
);
$schema['collections']['members'] = $members_spec;

$notes_spec                             = $schema['collections']['posts'];
$notes_spec['key']                      = 'notes';
$notes_spec['label']                    = 'Notes';
$notes_spec['comments']                 = true;
$notes_spec['commentPolicy']            = array(
	'guests'         => false,
	'moderation'     => 'first-time',
	'threaded'       => 3,
	'closeAfterDays' => null,
	'types'          => array(),
);
$notes_spec['staged']                   = true;
$notes_spec['url']                      = '/notes/:slug';
$notes_spec['slug']                     = 'slug';
$notes_spec['content']                  = 'body';
$notes_spec['wp']                       = array(
	'postType'       => 'sp_notes',
	'groupKey'       => 'group_sp_notes',
	'metaPrefix'     => 'sp_',
	'fieldKeyPrefix' => 'field_sp_notes_',
);
$notes_spec['columns']['body']          = array( 'type' => 'text' );
$notes_spec['columns']['slug']          = array(
	'type'    => 'slug',
	'notNull' => true,
	'source'  => 'title',
);
$notes_spec['columns']['summary']       = array( 'type' => 'text' );
$notes_spec['columns']['tagline']       = array( 'type' => 'text' );
$notes_spec['columns']['secret']        = array(
	'type'    => 'boolean',
	'default' => array( 'value' => false ),
);
$notes_spec['access']                   = array(
	'read'   => array( 'fn' => 'notesRead' ),
	'create' => array( 'role' => 'authenticated' ),
	'update' => array( 'fn' => 'notesUpdate' ),
	'delete' => array( 'role' => 'admin' ),
);
$schema['collections']['notes']         = $notes_spec;
$schema['taxonomies']['topics']['wp']['on'][] = 'notes';

$guides_spec                    = $schema['collections']['posts'];
$guides_spec['key']             = 'guides';
$guides_spec['label']           = 'Guides';
$guides_spec['url']             = '/guides/:topics.slug/:slug';
$guides_spec['slug']            = 'slug';
$guides_spec['columns']['slug'] = array(
	'type'    => 'slug',
	'notNull' => true,
	'source'  => 'title',
);
$guides_spec['wp']              = array(
	'postType'       => 'sp_guides',
	'groupKey'       => 'group_sp_guides',
	'metaPrefix'     => 'sp_',
	'fieldKeyPrefix' => 'field_sp_guides_',
);
$schema['collections']['guides'] = $guides_spec;
$schema['taxonomies']['topics']['wp']['on'][] = 'guides';

$schema['app'] = array(
	'routes'     => array(
		array(
			'id'      => 'about',
			'pattern' => '/about',
			'page'    => 'about/page.tsx',
			'layouts' => array(),
			'guards'  => array(),
			'params'  => array(),
		),
	),
	'routeIndex' => array(
		'literal'         => array( '/about' => 0 ),
		'dynamic'         => array(),
		'dynamicSpecs'    => array(),
		'dynamicByPrefix' => array(),
		'dynamicWildcard' => array(),
	),
	'files'      => array(
		'about/page.tsx' => array(
			'component' => 'aboutPage',
			'metadata'  => array( 'title' => 'About' ),
		),
	),
);

$functions = <<<'PHP'
<?php
namespace SpacePressApp;

function membersRead( \SpacePress\JsObject $ctx ) {
	$user = $ctx->p['user'] ?? null;
	$role = \SpacePress\Js::optionalDataGet( $user, 'role' );
	if ( in_array( $role, array( 'admin', 'editor' ), true ) ) {
		return true;
	}
	return array( 'pub' => true );
}

function notesRead( \SpacePress\JsObject $ctx ) {
	$user = $ctx->p['user'] ?? null;
	$role = \SpacePress\Js::optionalDataGet( $user, 'role' );
	if ( in_array( $role, array( 'admin', 'editor' ), true ) ) {
		return true;
	}
	return array( 'secret' => false );
}

function notesUpdate( \SpacePress\JsObject $ctx ) {
	$user = $ctx->p['user'] ?? null;
	$role = \SpacePress\Js::optionalDataGet( $user, 'role' );
	if ( in_array( $role, array( 'admin', 'editor' ), true ) ) {
		return true;
	}
	if ( null !== $user ) {
		return array( 'secret' => false );
	}
	return false;
}

function aboutPage( $props = null ) {
	return '<div>About</div>';
}
PHP;

$site = wpSite(
	'wpvip-surface-query',
	array(
		'schema'    => $schema,
		'functions' => $functions,
		'identity'  => true,
		'users'     => array(
			'alice' => 'subscriber',
			'bob'   => 'subscriber',
			'ed'    => 'editor',
		),
	)
);
$site->app();

$db     = \SpacePress\db();
$plugin = Plugin::instance();
check( 'Plugin booted for surface query tests', $plugin instanceof Plugin );

// ---------------------------------------------------------------------------
// 1. Site::checkCommerce(): cached on live requests, fresh DB read when requested
// ---------------------------------------------------------------------------
require_once dirname( __DIR__, 2 ) . '/runtime/spacepress-plugin/src/Requirements.php';
require_once dirname( __DIR__, 2 ) . '/runtime/spacepress-plugin/src/Site.php';
if ( ! defined( 'WC_VERSION' ) ) {
	define( 'WC_VERSION', '11.3.0' );
}
$store_tmp = sys_get_temp_dir() . '/sp-site-commerce-' . getmypid() . '-' . bin2hex( random_bytes( 4 ) );
$app_hash  = str_repeat( 'a', 64 );
$rt_hash   = str_repeat( 'b', 64 );
wp_mkdir_p( "$store_tmp/app/$app_hash" );
file_put_contents(
	"$store_tmp/app/$app_hash/manifest.json",
	wp_json_encode(
		array(
			'format'   => 'spacepress.hosted.v1',
			'requires' => array( 'woocommerce' => '>=11.3.0' ),
		)
	)
);
if ( ! defined( 'SP_STORE_DIR' ) ) {
	define( 'SP_STORE_DIR', $store_tmp );
}
$commerce_manifest = array(
	'format'  => 'spacepress.build.v1',
	'name'    => 'shop',
	'runtime' => $rt_hash,
	'app'     => $app_hash,
);
update_option( 'woocommerce_custom_orders_table_enabled', 'no', true );
update_option( 'woocommerce_custom_orders_table_data_sync_enabled', 'no', true );
// Warm option cache.
get_option( 'woocommerce_custom_orders_table_enabled' );
get_option( 'woocommerce_custom_orders_table_data_sync_enabled' );
$_SERVER['REQUEST_URI'] = '/notes/';
[, $live_sql] = wpCaptureSql( static fn () => \SpacePressPlugin\Site::checkCommerce( $commerce_manifest ) );
$raw_hpos_queries = array_values( array_filter( $live_sql, static fn ( string $q ): bool => str_contains( $q, 'woocommerce_custom_orders_table_enabled' ) ) );
eq( 'Site::checkCommerce live request runs zero raw wp_options SQL queries', count( $raw_hpos_queries ), 0 );

// Direct DB mutation bypassing option cache is caught when $fresh = true.
global $wpdb;
$wpdb->update( $wpdb->options, array( 'option_value' => 'yes' ), array( 'option_name' => 'woocommerce_custom_orders_table_enabled' ) );
$fresh_caught = false;
try {
	\SpacePressPlugin\Site::checkCommerce( $commerce_manifest, fresh: true );
} catch ( RuntimeException $e ) {
	$fresh_caught = str_contains( $e->getMessage(), 'HPOS' );
}
check( 'Site::checkCommerce($manifest, fresh: true) catches uncached HPOS enablement in DB', $fresh_caught );
update_option( 'woocommerce_custom_orders_table_enabled', 'no', true );
wp_cache_delete( 'woocommerce_custom_orders_table_enabled', 'options' );

// ---------------------------------------------------------------------------
// 2. Seed data for surface tests
// ---------------------------------------------------------------------------
wp_set_current_user( 1 );
$topic_ids = array();
foreach ( array( 'alpha', 'beta', 'gamma', 'delta', 'epsilon' ) as $slug ) {
	$row         = $db->insert(
		'topics',
		array(
			'name'  => ucfirst( $slug ),
			'slug'  => $slug,
			'color' => 'c-' . $slug,
		),
		true
	)[0];
	$topic_ids[] = (int) $row['id'];
}
// Create a child term named 'feed' under alpha for KindUrls::feed_child()
$feed_child_row = $db->insert(
	'topics',
	array(
		'name'   => 'Feed Child',
		'slug'   => 'feed',
		'parent' => $topic_ids[0],
	),
	true
)[0];

$note_ids = array();
for ( $i = 1; $i <= 6; ++$i ) {
	$row        = $db->insert(
		'notes',
		array(
			'title'   => "Note $i",
			'body'    => "<p>Body $i</p>",
			'slug'    => "note-$i",
			'summary' => "Summary $i",
			'tagline' => "Tagline $i",
			'secret'  => 6 === $i,
			'topics'  => array( $topic_ids[ ( $i - 1 ) % 5 ] ),
		),
		true
	)[0];
	$note_ids[] = (int) $row['id'];
}

$guide_ids = array();
for ( $i = 1; $i <= 5; ++$i ) {
	$row         = $db->insert(
		'guides',
		array(
			'title'  => "Guide $i",
			'slug'   => "guide-$i",
			'topics' => array( $topic_ids[ $i - 1 ], $topic_ids[ ( $i ) % 5 ] ),
		),
		true
	)[0];
	$guide_ids[] = (int) $row['id'];
}

// ---------------------------------------------------------------------------
// 3. KindUrls::prime() + field() batch first-term slug & invalidation + oldSlug() cache + feed_child()
// ---------------------------------------------------------------------------
$urls = KindUrls::instance();
check( 'KindUrls instance available', $urls instanceof KindUrls );
[, $prime_sql] = wpCaptureSql( static fn () => $urls->prime( 'guides', $guide_ids ) );
$term_rel_queries = array_values( array_filter( $prime_sql, static fn ( string $q ): bool => str_contains( $q, 'term_relationships' ) ) );
eq( 'KindUrls::prime() loads first term slugs for 5 guides in 1 SQL query', count( $term_rel_queries ), 1 );

[$guide_paths, $path_sql] = wpCaptureSql(
	static function () use ( $urls, $guide_ids ): array {
		$out = array();
		foreach ( $guide_ids as $gid ) {
			$out[] = $urls->path( 'guides', get_post( $gid ) );
		}
		return $out;
	}
);
eq( 'KindUrls::path() returns expected ordered term slugs', $guide_paths, array( '/guides/alpha/guide-1', '/guides/beta/guide-2', '/guides/gamma/guide-3', '/guides/delta/guide-4', '/guides/epsilon/guide-5' ) );
$path_term_queries = array_values( array_filter( $path_sql, static fn ( string $q ): bool => str_contains( $q, 'term_relationships' ) ) );
eq( 'KindUrls::path() runs zero term_relationships SQL after prime()', count( $path_term_queries ), 0 );

// Reordering/updating terms invalidates first-term slug cache immediately.
wp_set_object_terms( $guide_ids[0], array( $topic_ids[2] ), 'sp_topics' );
eq( 'KindUrls::path() reflects updated first term slug after set_object_terms', $urls->path( 'guides', get_post( $guide_ids[0] ) ), '/guides/gamma/guide-1' );

// feed_child() finds child 'feed' using fields => 'ids' without priming term meta.
$alpha_term = get_term( $topic_ids[0], 'sp_topics' );
[$found_feed_child, $feed_child_sql] = wpCaptureSql( static fn () => $urls->feed_child( $alpha_term, 'feed' ) );
eq( 'KindUrls::feed_child() resolves child feed term', $found_feed_child instanceof \WP_Term ? $found_feed_child->term_id : 0, (int) $feed_child_row['id'] );
check(
	'KindUrls::feed_child() selects only term_id without priming term meta',
	count( array_filter( $feed_child_sql, static fn ( string $q ): bool => str_contains( $q, 'SELECT  t.term_id' ) || str_contains( $q, 'SELECT t.term_id' ) ) ) >= 1
		&& count( array_filter( $feed_child_sql, static fn ( string $q ): bool => str_contains( $q, 'termmeta' ) ) ) === 0,
	$feed_child_sql
);

// oldSlug() caches negative 404 lookups in wp_cache.
$GLOBALS['wp_query']->is_404 = true;
$GLOBALS['wp_query']->set( 'post_type', 'sp_notes' );
$GLOBALS['wp_query']->set( 'name', 'does-not-exist-404-storm' );
[, $old1_sql] = wpCaptureSql( static fn () => $urls->oldSlug() );
[, $old2_sql] = wpCaptureSql( static fn () => $urls->oldSlug() );
check( 'KindUrls::oldSlug() queries DB on first missing slug lookup', count( array_filter( $old1_sql, static fn ( string $q ): bool => str_contains( $q, '_wp_old_slug' ) ) ) === 1 );
eq( 'KindUrls::oldSlug() hits negative wp_cache with zero DB queries on repeat 404', count( $old2_sql ), 0 );
$GLOBALS['wp_query']->is_404 = false;
$GLOBALS['wp_query']->set( 'post_type', '' );
$GLOBALS['wp_query']->set( 'name', '' );

// ---------------------------------------------------------------------------
// 4. Sitemap: SQL count/paging, single-flush remember(), front lastmod cache, readableUsers pushdown
// ---------------------------------------------------------------------------
// Limit sitemap max URLs to 2 so 5 public notes span 3 pages (page 1: 2, page 2: 2, page 3: 1).
$max_two = static fn (): int => 2;
add_filter( 'wp_sitemaps_max_urls', $max_two );
wp_set_current_user( 0 );
[$note_pages, $pages_sql] = wpCaptureSql( static fn () => Sitemap::pages( $plugin, 'notes' ) );
eq( 'Sitemap::pages() counts 5 public notes across 3 pages (excluding secret note 6)', $note_pages, 3 );
check(
	'Sitemap::pages() uses SQL COUNT(*) directly',
	count( array_filter( $pages_sql, static fn ( string $q ): bool => str_contains( $q, 'SELECT COUNT(*)' ) ) ) >= 1
);

[$page2_urls, $page2_sql] = wpCaptureSql( static fn () => Sitemap::urls( $plugin, 'notes', 2 ) );
eq( 'Sitemap::urls() page 2 returns exactly 2 entries', count( $page2_urls ), 2 );
check(
	'Sitemap::urls() page 2 contains note-3 and note-4',
	str_contains( $page2_urls[0]['loc'], '/notes/note-3' ) && str_contains( $page2_urls[1]['loc'], '/notes/note-4' )
);
check(
	'Sitemap::urls() page 2 uses LIMIT 2 OFFSET 2 in SQL',
	count( array_filter( $page2_sql, static fn ( string $q ): bool => str_contains( $q, 'LIMIT 2 OFFSET 2' ) ) ) >= 1
);
remove_filter( 'wp_sitemaps_max_urls', $max_two );

// wp_sitemaps_index_entry + flushRemembered(): writes at most once on change, zero on steady state.
delete_option( 'sp_sitemap_pages' );
[, $index1_sql] = wpCaptureSql(
	static function (): void {
		for ( $p = 1; $p <= 5; ++$p ) {
			apply_filters( 'wp_sitemaps_index_entry', array( 'loc' => "https://example.test/wp-sitemap-posts-post-$p.xml" ), 'posts', 'post', $p );
		}
		Sitemap::flushRemembered();
	}
);
$opt_writes_1 = array_values( array_filter( $index1_sql, static fn ( string $q ): bool => ( str_contains( $q, 'UPDATE' ) || str_contains( $q, 'INSERT' ) ) && str_contains( $q, 'sp_sitemap_pages' ) ) );
eq( 'Sitemap index flush writes sp_sitemap_pages once for 5 pages', count( $opt_writes_1 ), 1 );
eq( 'Sitemap persisted final page count = 5', ( get_option( 'sp_sitemap_pages' )['posts:post'] ?? null ), 5 );

[, $index2_sql] = wpCaptureSql(
	static function (): void {
		for ( $p = 1; $p <= 5; ++$p ) {
			apply_filters( 'wp_sitemaps_index_entry', array( 'loc' => "https://example.test/wp-sitemap-posts-post-$p.xml" ), 'posts', 'post', $p );
		}
		Sitemap::flushRemembered();
	}
);
$opt_writes_2 = array_values( array_filter( $index2_sql, static fn ( string $q ): bool => ( str_contains( $q, 'UPDATE' ) || str_contains( $q, 'INSERT' ) ) && str_contains( $q, 'sp_sitemap_pages' ) ) );
eq( 'Sitemap index flush writes sp_sitemap_pages zero times when unchanged', count( $opt_writes_2 ), 0 );

// wp_sitemaps_posts_show_on_front_entry caches latest unprotected post_modified_gmt.
wp_set_current_user( 1 );
$front_post = wp_insert_post(
	array(
		'post_type'   => 'post',
		'post_status' => 'publish',
		'post_title'  => 'Front Post',
	)
);
wp_set_current_user( 0 );
[$front1, $front1_sql] = wpCaptureSql( static fn () => apply_filters( 'wp_sitemaps_posts_show_on_front_entry', array( 'loc' => home_url( '/' ) ) ) );
[$front2, $front2_sql] = wpCaptureSql( static fn () => apply_filters( 'wp_sitemaps_posts_show_on_front_entry', array( 'loc' => home_url( '/' ) ) ) );
check( 'Front sitemap entry includes lastmod', is_string( $front1['lastmod'] ?? null ) && '' !== $front1['lastmod'] );
eq( 'Repeat front sitemap entry matches cached lastmod', $front2, $front1 );
eq( 'Repeat front sitemap entry runs zero SQL queries (wp_cache hit)', count( $front2_sql ), 0 );

// readableUsers pushes predicates via pre_user_query without materializing include IDs.
wp_set_current_user( 1 );
$alice_id = $site->userId( 'alice' );
$bob_id   = $site->userId( 'bob' );
$db->update( 'members', array( 'pub' => true ), array( 'id' => $alice_id ) );
$db->update( 'members', array( 'pub' => false ), array( 'id' => $bob_id ) );
wp_set_current_user( 0 );
$user_args = apply_filters( 'wp_sitemaps_users_query_args', array( 'fields' => 'ID' ) );
check( 'Sitemap::readableUsers pushes SQL token instead of materializing include list', isset( $user_args['sp_clause_token'] ) && empty( $user_args['include'] ) );
$uq = new \WP_User_Query( $user_args );
$u_ids = array_map( 'intval', $uq->get_results() );
check( 'Sitemap::readableUsers SQL pushdown includes public alice and excludes private bob', in_array( $alice_id, $u_ids, true ) && ! in_array( $bob_id, $u_ids, true ), $u_ids );

// ---------------------------------------------------------------------------
// 5. PostsController, Staged::restLinks, TermsController, UserMeta batch prefetch
// ---------------------------------------------------------------------------
// Create a retired staged revision on note 1 so restLinks tests both hidden and clean posts.
wp_set_current_user( 1 );
Staged::stage( 'notes', $note_ids[0], array( 'title' => 'Staged Note 1' ), CoreAccess::viewer() );
Staged::discard( 'notes', $note_ids[0], CoreAccess::viewer() );

$site->actAs( 'ed' );
$rest_posts_req = new \WP_REST_Request( 'GET', '/wp/v2/sp_notes' );
$rest_posts_req->set_param( 'per_page', 10 );
[$rest_posts_res, , $rest_posts_conn_sql] = wpCaptureSql( static fn () => rest_do_request( $rest_posts_req ) );
eq( 'GET /wp/v2/sp_notes without _fields returns 200', $rest_posts_res->get_status(), 200 );
eq( 'GET /wp/v2/sp_notes returns all 6 notes for editor', count( $rest_posts_res->get_data() ), 6 );
$per_post_editor_rows = array_values( array_filter( $rest_posts_conn_sql, static fn ( string $q ): bool => str_contains( $q, 'sp_notes' ) && str_contains( $q, 'LIMIT 1' ) ) );
eq( 'PostsController batches editorRows on standard GET list without _fields', count( $per_post_editor_rows ), 0 );
$staged_link_queries = array_values( array_filter( $rest_posts_conn_sql, static fn ( string $q ): bool => str_contains( $q, "r.post_type = 'revision'" ) && str_contains( $q, 'm.meta_key = ?' ) ) );
eq( 'Staged::restLinks batches hidden revision lookup into 1 SQL query for 6 posts', count( $staged_link_queries ), 1 );
$leading_wildcards = array_values( array_filter( $rest_posts_conn_sql, static fn ( string $q ): bool => str_contains( $q, "'%autosave%'" ) ) );
eq( 'Staged::restLinks uses no leading-wildcard %autosave% LIKE', count( $leading_wildcards ), 0 );

// Staged::offered() memoizes CoreAccess::hasAny across multiple abilities for same collection/viewer.
$site->actAs( 'alice' );
$staged_abilities = array( 'stage', 'stage-block', 'stage-markdown', 'staged-get', 'staged-compare', 'staged-promote', 'staged-discard', 'staged-preview', 'attest' );
$app_name         = $plugin->schema->name();
$refl_offered     = new ReflectionMethod( Staged::class, 'offered' );
[, , $offered_sql] = wpCaptureSql(
	static function () use ( $refl_offered, $staged_abilities, $app_name ): void {
		foreach ( $staged_abilities as $op ) {
			$refl_offered->invoke( null, "$app_name/notes-$op" );
		}
	}
);
$has_any_queries = array_values( array_filter( $offered_sql, static fn ( string $q ): bool => str_contains( $q, 'LIMIT 1' ) ) );
check( 'Staged::offered() runs CoreAccess::hasAny at most once across 9 staged abilities', count( $has_any_queries ) <= 1, count( $has_any_queries ) );

// TermsController batch prefetch via Facade dispatch.
$site->actAs( 'ed' );
[$terms_resp, , $terms_conn_sql] = wpCaptureSql( static fn () => Facade::route( $plugin, 'GET', 'topics', array( 'limit' => '10' ), '' ) );
eq( 'Facade GET /topics returns 200', $terms_resp[0], 200 );
$terms_body = json_decode( $terms_resp[2], true );
check( 'Facade GET /topics returns all 6 topics', count( $terms_body['data'] ?? array() ) === 6 );
$per_term_selects = array_values( array_filter( $terms_conn_sql, static fn ( string $q ): bool => str_contains( $q, 'sp_topics' ) && str_contains( $q, 'LIMIT 1' ) ) );
eq( 'TermsController batches term rows without N+1 LIMIT 1 findFirst queries', count( $per_term_selects ), 0 );

// UserMeta batch prefetch on GET /wp/v2/users.
wp_set_current_user( 1 );
$users_req = new \WP_REST_Request( 'GET', '/wp/v2/users' );
$users_req->set_param( 'per_page', 10 );
[$users_res, , $users_conn_sql] = wpCaptureSql( static fn () => rest_do_request( $users_req ) );
eq( 'GET /wp/v2/users returns 200', $users_res->get_status(), 200 );
check( 'GET /wp/v2/users returns >= 4 users', count( $users_res->get_data() ) >= 4 );
$batched_user_selects = array_values( array_filter( $users_conn_sql, static fn ( string $q ): bool => str_contains( $q, 'wp_users' ) && str_contains( $q, 't0.ID IN (' ) ) );
eq( 'UserMeta::prepare() batches all member rows in 1 IN (...) query', count( $batched_user_selects ), 1 );
$admin_per_user_selects = array_values( array_filter( $users_conn_sql, static fn ( string $q ): bool => str_contains( $q, 'wp_users' ) && str_contains( $q, 't0.ID = ? LIMIT 1' ) ) );
eq( 'UserMeta::prepare() executes zero N+1 findFirst queries for the admin viewer', count( $admin_per_user_selects ), 0 );

// ---------------------------------------------------------------------------
// 6. FieldBindings per-request memoization
// ---------------------------------------------------------------------------
wp_set_current_user( 0 );
$block          = new \WP_Block( array( 'blockName' => 'core/paragraph' ) );
$block->context = array(
	'postType' => 'sp_notes',
	'postId'   => $note_ids[0],
);
[$bound_vals, , $bind_sql] = wpCaptureSql(
	static fn (): array => array(
		FieldBindings::value( array( 'key' => 'summary' ), $block, 'content' ),
		FieldBindings::value( array( 'key' => 'tagline' ), $block, 'content' ),
		FieldBindings::value( array( 'key' => 'summary' ), $block, 'content' ),
		FieldBindings::value( array( 'key' => 'tagline' ), $block, 'content' ),
	)
);
eq( 'FieldBindings returns bound values accurately', $bound_vals, array( 'Summary 1', 'Tagline 1', 'Summary 1', 'Tagline 1' ) );
$bind_selects = array_values( array_filter( $bind_sql, static fn ( string $q ): bool => str_contains( $q, 'sp_notes' ) ) );
eq( 'FieldBindings runs 1 DB query across 4 bindings on the same post', count( $bind_selects ), 1 );

// ---------------------------------------------------------------------------
// 7. MarkdownTwins::llms(): batched visibility + no term meta cache priming
// ---------------------------------------------------------------------------
wp_set_current_user( 0 );
$prev_public = $GLOBALS['wp_post_types']['sp_notes']->public;
$GLOBALS['wp_post_types']['sp_notes']->public = true;
[$llms_txt, $llms_wp_sql, $llms_conn_sql] = wpCaptureSql( static fn () => MarkdownTwins::llms() );
$GLOBALS['wp_post_types']['sp_notes']->public = $prev_public;
check( 'MarkdownTwins::llms() includes public Note 1 and excludes secret Note 6', str_contains( $llms_txt, 'Note 1' ) && ! str_contains( $llms_txt, 'Note 6' ), $llms_txt );
$covers_n1 = array_values( array_filter( $llms_conn_sql, static fn ( string $q ): bool => str_contains( $q, 'sp_notes' ) && str_contains( $q, 'LIMIT 1' ) ) );
eq( 'MarkdownTwins::llms() uses batch visibility instead of N+1 LIMIT 1 covers() queries', count( $covers_n1 ), 0 );
$llms_batch = array_values( array_filter( $llms_conn_sql, static fn ( string $q ): bool => str_contains( $q, 'sp_notes' ) && str_contains( $q, 't0.ID IN (' ) ) );
eq( 'MarkdownTwins::llms() runs 1 batched visibility query for sp_notes', count( $llms_batch ), 1 );

// ---------------------------------------------------------------------------
// 8. Comments::moderate() & Comments::thread()
// ---------------------------------------------------------------------------
wp_set_current_user( $alice_id );
$refl_mod = new ReflectionMethod( Comments::class, 'moderate' );
[$mod1, $mod1_sql] = wpCaptureSql( static fn () => $refl_mod->invoke( null, 'notes', array( 'user_id' => $alice_id ) ) );
eq( 'Comments::moderate() holds first-time commenter with no prior approved comments', $mod1, 0 );
check(
	'Comments::moderate() uses LIMIT 1 IDs check instead of COUNT(*)',
	count( array_filter( $mod1_sql, static fn ( string $q ): bool => str_contains( $q, 'COUNT(*)' ) && str_contains( $q, 'comments' ) ) ) === 0
);
wp_insert_comment(
	array(
		'comment_post_ID'  => $note_ids[0],
		'user_id'          => $alice_id,
		'comment_author'   => 'Alice',
		'comment_content'  => 'First approved',
		'comment_approved' => 1,
	)
);
eq( 'Comments::moderate() approves commenter once they have an approved comment', $refl_mod->invoke( null, 'notes', array( 'user_id' => $alice_id ) ), 1 );
[$thread, $thread_sql] = wpCaptureSql( static fn () => Comments::thread( $note_ids[0], $alice_id ) );
eq( 'Comments::thread() returns approved comment', count( $thread ), 1 );
check(
	'Comments::thread() avoids comment meta cache priming without silently truncating threads',
	count( array_filter( $thread_sql, static fn ( string $q ): bool => str_contains( $q, 'commentmeta' ) ) ) === 0
		&& count( array_filter( $thread_sql, static fn ( string $q ): bool => str_contains( $q, 'LIMIT 0,500' ) || str_contains( $q, 'LIMIT 500' ) ) ) === 0,
	$thread_sql
);

// ---------------------------------------------------------------------------
// 9. Editing::pages_relevant()
// ---------------------------------------------------------------------------
wp_set_current_user( 1 );
// Unedited WordPress installer pages (sample-page, privacy policy draft) do not surface Pages.
[$rel_false, $rel_sql] = wpCaptureSql( static fn () => Editing::pages_relevant( $plugin ) );
eq( 'Editing::pages_relevant() is false when only unedited installer pages exist', $rel_false, false );
check(
	'Editing::pages_relevant() does not emit NOT IN SQL',
	count( array_filter( $rel_sql, static fn ( string $q ): bool => str_contains( $q, 'NOT IN' ) ) ) === 0
);
// An owner who picks the sample page as the front page or posts page wants it public.
eq( 'the installer sample page is untouched', Editing::untouched_starter_page( get_post( 2 ) ), true );
foreach ( array( 'page_on_front', 'page_for_posts' ) as $option ) {
	$chosen = get_option( $option );
	update_option( $option, 2 );
	eq( "a sample page chosen as $option is the owner's", Editing::untouched_starter_page( get_post( 2 ) ), false );
	update_option( $option, $chosen );
}
// An import can put someone's own page at #2 with the installer's title and slug, never saved since.
$sample_text = get_post( 2 )->post_content;
foreach ( array(
	'replaced' => '<!-- wp:paragraph --><p>We bake bread in Ghent.</p><!-- /wp:paragraph -->',
	'extended' => $sample_text . '<!-- wp:paragraph --><p>We bake bread in Ghent.</p><!-- /wp:paragraph -->',
	'pictured' => $sample_text . '<!-- wp:image --><figure class="wp-block-image"><img src="/bakery.jpg" alt=""/></figure><!-- /wp:image -->',
	'dynamic'  => $sample_text . '<!-- wp:latest-posts /-->',
	'linked'   => str_replace( admin_url(), 'https://bakery.example/order', $sample_text ),
	'relinked' => str_replace( admin_url(), 'https://bakery.example/wp-admin/', $sample_text ),
	'literal'  => str_replace( admin_url(), '%s', $sample_text ),
	'styled'   => str_replace( '<p>...or', '<p class="lead">...or', $sample_text ),
	'spaced'   => $sample_text . "\n\n<!-- wp:paragraph -->\n<p></p>\n<!-- /wp:paragraph -->",
	'tagged'   => str_replace( 'Have fun!', '<a-bakery></a-bakery>Have fun!', $sample_text ),
	'invalid'  => "\xff",
	'empty'    => '',
) as $how => $content ) {
	$wpdb->update( $wpdb->posts, array( 'post_content' => $content ), array( 'ID' => 2 ) );
	clean_post_cache( 2 );
	eq( "a sample page with $how text is the owner's", Editing::untouched_starter_page( get_post( 2 ) ), false );
	eq( "a sample page with $how text shows Pages in the admin menu", Editing::pages_relevant( $plugin ), true );
}
// The guid an import brings along does not vouch for the link.
$installed_guid = get_post( 2 )->guid;
$wpdb->update(
	$wpdb->posts,
	array(
		'post_content' => str_replace( admin_url(), 'https://old.example/wp-admin/', $sample_text ),
		'guid'         => 'http://old.example/?page_id=2',
	),
	array( 'ID' => 2 )
);
clean_post_cache( 2 );
eq( 'a sample page linking to another site is the owner\'s, whatever its guid', Editing::untouched_starter_page( get_post( 2 ) ), false );
$wpdb->update(
	$wpdb->posts,
	array(
		'post_content' => $sample_text,
		'guid'         => $installed_guid,
	),
	array( 'ID' => 2 )
);
clean_post_cache( 2 );
$translated = static fn ( string $text, string $source ): string => '...or something like this:' === $source ? '...oder so etwas wie:' : $text;
add_filter( 'gettext', $translated, 10, 2 );
eq( 'text in another language than the site runs in is the owner\'s', Editing::untouched_starter_page( get_post( 2 ) ), false );
remove_filter( 'gettext', $translated, 10 );
$wpdb->update( $wpdb->posts, array( 'post_content' => $sample_text ), array( 'ID' => 2 ) );
clean_post_cache( 2 );
foreach ( array(
	'post_excerpt'   => 'Fresh bread in Ghent.',
	'post_password'  => 'locked',
	'post_parent'    => 3,
	'menu_order'     => 4,
	'comment_status' => 'open',
	'comment_count'  => 1,
) as $field => $value ) {
	$before = get_post( 2 )->$field;
	$wpdb->update( $wpdb->posts, array( $field => $value ), array( 'ID' => 2 ) );
	clean_post_cache( 2 );
	eq( "a sample page with its own $field is the owner's", Editing::untouched_starter_page( get_post( 2 ) ), false );
	$wpdb->update( $wpdb->posts, array( $field => $before ), array( 'ID' => 2 ) );
	clean_post_cache( 2 );
}
// The same page over the other scheme, and an address filter that answers nonsense.
$other_scheme = str_starts_with( admin_url(), 'https:' ) ? 'http' : 'https';
$wpdb->update( $wpdb->posts, array( 'post_content' => str_replace( admin_url(), set_url_scheme( admin_url(), $other_scheme ), $sample_text ) ), array( 'ID' => 2 ) );
clean_post_cache( 2 );
eq( "a sample page installed over $other_scheme is untouched", Editing::untouched_starter_page( get_post( 2 ) ), true );
$wpdb->update( $wpdb->posts, array( 'post_content' => $sample_text ), array( 'ID' => 2 ) );
clean_post_cache( 2 );
add_filter( 'admin_url', '__return_empty_array' );
eq( 'an admin_url filter without an address leaves the page public', Editing::untouched_starter_page( get_post( 2 ) ), false );
remove_filter( 'admin_url', '__return_empty_array' );
// A plugin's metadata filter neither hides an owner's field nor breaks the request.
update_post_meta( 2, 'opening_hours', '9-17' );
foreach ( array( array(), false ) as $answer ) {
	$filter = static fn (): mixed => $answer;
	add_filter( 'get_post_metadata', $filter );
	eq( 'a metadata filter answering ' . wp_json_encode( $answer ) . ' leaves the page public', Editing::untouched_starter_page( get_post( 2 ) ), false );
	remove_filter( 'get_post_metadata', $filter );
}
delete_post_meta( 2, 'opening_hours' );
// Meta set without saving the page is the owner's work too. An open editor's lock is not.
foreach ( array(
	'_thumbnail_id'     => '7',
	'_wp_page_template' => 'wide.php',
	'opening_hours'     => '9-17',
) as $key => $value ) {
	$before = get_post_meta( 2, $key, true );
	update_post_meta( 2, $key, $value );
	eq( "a sample page with its own $key is the owner's", Editing::untouched_starter_page( get_post( 2 ) ), false );
	'' === $before ? delete_post_meta( 2, $key ) : update_post_meta( 2, $key, $before );
}
update_post_meta( 2, '_edit_lock', time() . ':1' );
eq( 'a sample page someone only opened is still untouched', Editing::untouched_starter_page( get_post( 2 ) ), true );
delete_post_meta( 2, '_edit_lock' );
$native_page = wp_insert_post(
	array(
		'post_type'   => 'page',
		'post_status' => 'publish',
		'post_title'  => 'User Page',
	)
);
eq( 'Editing::pages_relevant() is true once a user page exists', Editing::pages_relevant( $plugin ), true );
wp_delete_post( $native_page, true );
eq( 'Editing::pages_relevant() returns to false after removing the user page', Editing::pages_relevant( $plugin ), false );

// ---------------------------------------------------------------------------
// 10. CoreAccess::xmlrpcQuery() SQL pushdown (no post__in materialization)
// ---------------------------------------------------------------------------
if ( ! defined( 'XMLRPC_REQUEST' ) ) {
	define( 'XMLRPC_REQUEST', true );
}
wp_set_current_user( 0 );
$xml_q = new \WP_Query();
$xml_q->parse_query(
	array(
		'post_type'      => 'sp_notes',
		'post_status'    => 'publish',
		'posts_per_page' => 10,
	)
);
CoreAccess::xmlrpcQuery( $xml_q );
eq( 'CoreAccess::xmlrpcQuery() does not materialize permitted IDs into post__in', $xml_q->get( 'post__in' ), array() );
$xml_posts = $xml_q->get_posts();
eq( 'CoreAccess::xmlrpcQuery() SQL pushdown returns only 5 non-secret notes', count( $xml_posts ), 5 );

// wp_get_recent_posts() (used by XML-RPC wp.getPosts) sets suppress_filters=true; CoreAccess must fall back to post__in.
$xml_suppressed_q = new \WP_Query();
$xml_suppressed_q->parse_query(
	array(
		'post_type'        => 'sp_notes',
		'post_status'      => 'publish',
		'posts_per_page'   => 3,
		'suppress_filters' => true,
	)
);
CoreAccess::xmlrpcQuery( $xml_suppressed_q );
$xml_suppressed_posts = $xml_suppressed_q->get_posts();
eq( 'CoreAccess::xmlrpcQuery() enforces readability before pagination when suppress_filters is true', count( $xml_suppressed_posts ), 3 );
check(
	'CoreAccess::xmlrpcQuery() with suppress_filters excludes secret notes',
	count( array_filter( $xml_suppressed_posts, static fn ( \WP_Post $p ): bool => str_starts_with( $p->post_title, 'Secret' ) ) ) === 0
);

// ---------------------------------------------------------------------------
// 11. Facade::revisions(), Retention::sweep(), RevisionVersions::recent()
// ---------------------------------------------------------------------------
wp_set_current_user( 1 );
$db->update( 'notes', array( 'title' => 'Note 2 v2' ), array( 'id' => $note_ids[1] ) );
$db->update( 'notes', array( 'title' => 'Note 2 v3' ), array( 'id' => $note_ids[1] ) );
$db->update( 'notes', array( 'title' => 'Note 2 v4' ), array( 'id' => $note_ids[1] ) );

[$rev_resp, $rev_wp_sql] = wpCaptureSql( static fn () => Facade::route( $plugin, 'GET', 'notes/' . $note_ids[1] . '/revisions', array( 'limit' => '2' ), '' ) );
eq( 'Facade GET /notes/<id>/revisions returns 200', $rev_resp[0], 200 );
$rev_body = json_decode( $rev_resp[2], true );
eq( 'Facade revisions returns requested page of 2 revisions', count( $rev_body['data'] ?? array() ), 2 );
check(
	'Facade revisions autosave query uses prefix LIKE and post_status = inherit',
	count( array_filter( $rev_wp_sql, static fn ( string $q ): bool => str_contains( $q, "post_status = 'inherit'" ) && str_contains( $q, '-autosave%' ) && ! str_contains( $q, "'%-autosave%" ) ) ) >= 1
);
$auto_draft_note = wp_insert_post(
	array(
		'post_type'   => 'sp_notes',
		'post_status' => 'auto-draft',
		'post_title'  => 'Auto Draft Note',
	)
);
problem(
	'Facade revisions rejects auto-draft parent posts with 404',
	static fn () => Facade::route( $plugin, 'GET', 'notes/' . $auto_draft_note . '/revisions', array(), '' ),
	404,
	'not_found'
);
wp_delete_post( $auto_draft_note, true );

[$recent_revs, $recent_sql] = wpCaptureSql( static fn () => RevisionVersions::recent( get_post( $note_ids[1] ) ) );
check( 'RevisionVersions::recent() returns recent revisions', count( $recent_revs ) >= 2 );
check(
	'RevisionVersions::recent() uses prefix NOT LIKE without leading wildcard',
	count( array_filter( $recent_sql, static fn ( string $q ): bool => str_contains( $q, 'NOT LIKE' ) && ! str_contains( $q, "'%" . $note_ids[1] . '-autosave' ) ) ) >= 1
);

[$swept, , $retention_sql] = wpCaptureSql( static fn () => Retention::sweep( $plugin, 50 ) );
check( 'Retention::sweep() prunes excess revisions under keepLast=2', $swept['revisionsPruned'] >= 1, $swept );
check(
	'Retention::sweep() uses no leading-wildcard %autosave% LIKE',
	count( array_filter( $retention_sql, static fn ( string $q ): bool => str_contains( $q, "'%autosave%'" ) ) ) === 0
);

// ---------------------------------------------------------------------------
// 12. Feeds::query() sets no_found_rows, comment-feed batching, Guests::BATCH_LIMIT & SchemaLock
// ---------------------------------------------------------------------------
$feeds = \SpacePress\Wp\Feeds::instance();
$feeds?->authorize(
	array(
		'feed'      => 'rss2',
		'post_type' => 'sp_notes',
	)
);
$feed_q = new \WP_Query();
$feed_q->parse_query(
	array(
		'feed'      => 'rss2',
		'post_type' => 'sp_notes',
	)
);
$feed_q->is_feed         = true;
$prev_main               = $GLOBALS['wp_the_query'] ?? null;
$GLOBALS['wp_the_query'] = $feed_q;
$feeds?->query( $feed_q );
$GLOBALS['wp_the_query'] = $prev_main;
eq( 'Feeds::query() sets no_found_rows = true on kind feed', $feed_q->get( 'no_found_rows' ), true );

// Comment-feed parent post visibility batches multiple parent posts into 1 findMany.
$c2_id = wp_insert_comment(
	array(
		'comment_post_ID'  => $note_ids[1],
		'user_id'          => $alice_id,
		'comment_author'   => 'Alice',
		'comment_content'  => 'Comment on note 2',
		'comment_approved' => 1,
	)
);
$c3_id = wp_insert_comment(
	array(
		'comment_post_ID'  => $note_ids[2],
		'user_id'          => $alice_id,
		'comment_author'   => 'Alice',
		'comment_content'  => 'Comment on note 3',
		'comment_approved' => 1,
	)
);
$refl_items = new ReflectionProperty( \SpacePress\Wp\Feeds::class, 'items' );
$refl_items->setValue( $feeds, array() );
$refl_current = new ReflectionMethod( \SpacePress\Wp\Feeds::class, 'current' );
$cfeed_q                  = new \WP_Query();
$cfeed_q->is_feed         = true;
$cfeed_q->is_comment_feed = true;
$cfeed_q->comments        = array( get_comment( $c2_id ), get_comment( $c3_id ) );
$prev_wp_q                = $GLOBALS['wp_query'] ?? null;
$prev_post                = $GLOBALS['post'] ?? null;
$GLOBALS['wp_query']      = $cfeed_q;
[, , $cfeed_conn_sql]     = wpCaptureSql(
	static function () use ( $refl_current, $feeds, $note_ids ): void {
		$GLOBALS['post'] = get_post( $note_ids[1] );
		$refl_current->invoke( $feeds );
		$GLOBALS['post'] = get_post( $note_ids[2] );
		$refl_current->invoke( $feeds );
	}
);
$GLOBALS['wp_query'] = $prev_wp_q;
$GLOBALS['post']     = $prev_post;
$cfeed_batch = array_values( array_filter( $cfeed_conn_sql, static fn ( string $q ): bool => str_contains( $q, 'sp_notes' ) && str_contains( $q, 't0.ID IN (' ) ) );
eq( 'Feeds comments feed batches parent post visibility into 1 IN (...) query', count( $cfeed_batch ), 1 );

// Guests::prune() cursor progression past kept stale guests (executable).
eq( 'Guests::BATCH_LIMIT is 200', \SpacePress\Wp\Guests::BATCH_LIMIT, 200 );
\SpacePress\Wp\IdentityBridge::provision();
$old_date = gmdate( 'Y-m-d H:i:s', time() - 60 * 86_400 );
$make_stale_guest = static function ( string $suffix ) use ( $wpdb, $old_date ): int {
	$uid = (int) wp_insert_user(
		array(
			'user_login'      => 'zg_stale_' . $suffix,
			'user_pass'       => wp_generate_password( 24, true, true ),
			'user_email'      => 'stale_' . $suffix . '@guest.invalid',
			'display_name'    => 'Stale Guest ' . $suffix,
			'role'            => 'sp_guest',
			'user_registered' => $old_date,
		)
	);
	$wpdb->query(
		$wpdb->prepare(
			"INSERT IGNORE INTO {$wpdb->prefix}sp_identity_accounts (wp_user_id, created_at) VALUES (%d, %d)",
			$uid,
			time() - 60 * 86_400
		)
	);
	return $uid;
};
$kept_guest_id   = $make_stale_guest( 'kept' );
$pruned_guest_1  = $make_stale_guest( 'p1' );
$pruned_guest_2  = $make_stale_guest( 'p2' );
$block_kept_guest = static function ( int $uid ) use ( $kept_guest_id ): void {
	if ( $uid === $kept_guest_id ) {
		throw new \RuntimeException( 'kept by policy' );
	}
};
add_action( 'delete_user', $block_kept_guest, 1, 1 );
try {
	// Cursor after $kept_guest_id skips the lower-ID kept guest and prunes higher-ID stale guests.
	[$cursor_res, , $cursor_sql] = wpCaptureSql( static fn () => \SpacePress\Wp\Guests::prune( $kept_guest_id ) );
	eq( 'Guests::prune(after_id) skips lower-ID kept guest', $cursor_res['kept'], array() );
	eq( 'Guests::prune(after_id) prunes higher-ID stale guests', $cursor_res['pruned'], array( $pruned_guest_1, $pruned_guest_2 ) );
	check(
		'Guests::prune(after_id) queries with u.ID > ? and LIMIT 200',
		count( array_filter( $cursor_sql, static fn ( string $q ): bool => str_contains( $q, 'u.ID > ?' ) && str_contains( $q, 'LIMIT 200' ) ) ) >= 1,
		$cursor_sql
	);
	// Starting from 0 still records kept lower-ID guest without crashing.
	$from_zero = \SpacePress\Wp\Guests::prune( 0 );
	eq( 'Guests::prune(0) keeps blocked stale guest', array_column( $from_zero['kept'], 'id' ), array( $kept_guest_id ) );
	eq( 'Guests::prune(0) has nothing left to prune after cursor pass', $from_zero['pruned'], array() );
} finally {
	remove_action( 'delete_user', $block_kept_guest, 1 );
}
wp_delete_user( $kept_guest_id );

// ---------------------------------------------------------------------------
// 13. IdentityBridge transaction filter & account status cache invalidation
// ---------------------------------------------------------------------------
[$outer_outside, $outer_outside_sql] = wpCaptureSql( static fn () => apply_filters( 'sp_identity_in_outer_transaction', null ) );
eq( 'sp_identity_in_outer_transaction is null outside SpacePress transaction', $outer_outside, null );
eq( 'sp_identity_in_outer_transaction runs 0 SQL queries outside transaction', count( $outer_outside_sql ), 0 );

$outer_inside     = null;
$outer_inside_sql = array();
$db->transaction(
	static function () use ( &$outer_inside, &$outer_inside_sql ): void {
		[$outer_inside, $outer_inside_sql] = wpCaptureSql( static fn () => apply_filters( 'sp_identity_in_outer_transaction', null ) );
	}
);
eq( 'sp_identity_in_outer_transaction is true inside SpacePress transaction', $outer_inside, true );
eq( 'sp_identity_in_outer_transaction runs 0 SQL queries inside transaction', count( $outer_inside_sql ), 0 );

// sp_identity_touched_status invalidates STATUS_CACHE_GROUP on commit and rollback.
$status_group = \SpacePress\Identity\Accounts::STATUS_CACHE_GROUP;
wp_cache_set( $alice_id, 'active', $status_group );
$db->transaction(
	static function () use ( $alice_id, $status_group ): void {
		do_action( 'sp_identity_touched_status', $alice_id );
		// Simulate a concurrent/stale cache populate before commit settles.
		wp_cache_set( $alice_id, 'stale_during_tx', $status_group );
	}
);
eq( 'sp_identity_touched_status clears status cache after SpacePress commit', wp_cache_get( $alice_id, $status_group ), false );

wp_cache_set( $alice_id, 'active', $status_group );
try {
	$db->transaction(
		static function () use ( $alice_id, $status_group ): void {
			do_action( 'sp_identity_touched_status', $alice_id );
			wp_cache_set( $alice_id, 'uncommitted_status', $status_group );
			throw new \RuntimeException( 'force rollback' );
		}
	);
} catch ( \RuntimeException ) {
	// Expected rollback.
}
eq( 'sp_identity_touched_status clears status cache on SpacePress rollback', wp_cache_get( $alice_id, $status_group ), false );

// SchemaLock::ability() resolves stored SCF object by slug with explicit statuses (no post_status => 'any').
remove_filter( 'wp_insert_post_empty_content', array( SchemaLock::class, 'saving' ), PHP_INT_MAX );
$acf_post = wp_insert_post(
	array(
		'post_type'    => 'acf-field-group',
		'post_status'  => 'publish',
		'post_name'    => 'group_custom_attached',
		'post_title'   => 'Attached Group',
		'post_content' => serialize(
			array(
				'key'      => 'group_custom_attached',
				'location' => array(
					array(
						array(
							'param'    => 'post_type',
							'operator' => '==',
							'value'    => 'sp_notes',
						),
					),
				),
			)
		),
	)
);
add_filter( 'wp_insert_post_empty_content', array( SchemaLock::class, 'saving' ), PHP_INT_MAX, 2 );
[$lock_res, $lock_sql] = wpCaptureSql(
	static fn () => SchemaLock::ability( null, 'scf/update-field-group', array( 'identifier' => 'group_custom_attached' ) )
);
check( 'SchemaLock::ability() refuses update on SCF group attached to SpacePress kind', $lock_res instanceof \WP_Error );
check(
	'SchemaLock::ability() queries explicit SCF post statuses without post_status = any',
	count( array_filter( $lock_sql, static fn ( string $q ): bool => str_contains( $q, "'acf-disabled'" ) ) ) >= 1
);

// A search on WordPress's users route keeps WordPress's order, by name, unless the request has one of SpacePress's.
wp_set_current_user( 1 );
$people = array();
foreach ( array( 'Cedric Oolong', 'Ada Oolong', 'Ben Oolong' ) as $i => $name ) {
	$people[] = (int) \SpacePress\db()->insert( 'members', array( 'email' => "oolong$i@example.test", 'name' => $name ), true )[0]['id'];
}
$found = static function ( array $params ): array {
	$request = new \WP_REST_Request( 'GET', '/wp/v2/users' );
	$request->set_query_params( $params + array( 'search' => 'oolong' ) );
	return array_column( rest_do_request( $request )->get_data(), 'id' );
};
$by_name = array( $people[1], $people[2], $people[0] );
eq( 'the users route keeps its order for a search', array_map( $found, array( array(), array( 'orderBy' => '' ), array( 'orderBy' => ',' ) ) ), array_fill( 0, 3, $by_name ) );
eq( 'and takes one of SpacePress\'s, ties by id', array_map( $found, array( array( 'orderBy' => 'id' ), array( 'orderBy' => '-name' ), array( 'orderBy' => 'role' ) ) ), array( $people, array_reverse( $by_name ), $people ) );
wp_set_current_user( 0 );

// Clean up temp store dir.
@unlink( "$store_tmp/app/$app_hash/manifest.json" );
@rmdir( "$store_tmp/app/$app_hash" );
@rmdir( "$store_tmp/app" );
@rmdir( $store_tmp );

finish( 'wpvip_surface_query' );
