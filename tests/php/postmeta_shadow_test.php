<?php

declare(strict_types=1);

/*
 * Phase 3B 1:1 postmeta shadow index tables (`{prefix}sp__meta_<kind>`):
 * 1. Wide post-backed collection (66 typed custom fields) queries cleanly via a single
 *    `LEFT JOIN {prefix}sp__meta_wide_items` (never hitting MySQL's 61-join ceiling),
 *    eliminating `CAST(meta_value AS ...)` and leading-wildcard `LIKE '%s:...'` scans.
 * 2. Duplicate `wp_postmeta` rows never multiply `findMany()` or `count()` results,
 *    while `wp_postmeta` writes stay intact for WordPress/SCF/Gutenberg compatibility.
 * 3. `.unique()` meta fields enforce uniqueness via the real SQL `UNIQUE` index on
 *    `{prefix}sp__meta_<kind>` (zero `SELECT ... FROM wp_postmeta ... FOR UPDATE`),
 *    with `_live` scoping across soft-delete/trash and restore.
 * 4. Direct `wp_insert_post()`, `update_post_meta()`, `delete_post_meta()`, `wp_trash_post()`,
 *    `wp_untrash_post()`, `wp_delete_post()`, and core REST `/wp/v2/` keep `{prefix}sp__meta_<kind>`
 *    in sync.
 * 5. Batched backfill + safe fallback when un-backfilled, WP-CLI `backfill-meta`, and
 *    MySQL 8 `ALGORITHM=INPLACE, LOCK=NONE` DDL execution via `Migrator`.
 */

use SpacePress\Sql;
use SpacePress\Viewer;
use SpacePress\Wp\CompositeStore;
use SpacePress\Wp\DbError;
use SpacePress\Wp\DestructiveMigrations;
use SpacePress\Wp\EditorSave;
use SpacePress\Wp\Migrator;
use SpacePress\Wp\Plugin;
use SpacePress\Wp\PostMetaShadow;

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

// Build a wide post-backed collection with 66 typed custom meta fields.
$wide_columns = array(
	'id'           => array(
		'type'          => 'integer',
		'primaryKey'    => true,
		'autoIncrement' => true,
		'notNull'       => true,
	),
	'title'        => array(
		'type'    => 'text',
		'notNull' => true,
	),
	'sku'          => array(
		'type'   => 'text',
		'unique' => true,
		'rules'  => array( 'max' => 64 ),
	),
	'code'         => array(
		'type'   => 'text',
		'unique' => true,
		'rules'  => array( 'max' => 64 ),
	),
	'tags'         => array(
		'type'     => 'select',
		'multiple' => true,
		'enum'     => array( 'news', 'guide', 'featured' ),
	),
	'photos'       => array(
		'type' => 'mediaList',
	),
	'extra'        => array(
		'type' => 'json',
	),
	'seo'          => array(
		'type'   => 'group',
		'fields' => array(
			'metaTitle' => array( 'type' => 'text' ),
		),
	),
	'seo_meta'     => array(
		'type'   => 'group',
		'fields' => array(
			'title' => array( 'type' => 'text' ),
		),
	),
	'steps'        => array(
		'type'   => 'repeater',
		'fields' => array(
			'label' => array( 'type' => 'text' ),
		),
	),
	'status'       => array(
		'type'    => 'text',
		'notNull' => true,
		'enum'    => array( 'draft', 'published', 'scheduled' ),
		'default' => array( 'value' => 'published' ),
		'system'  => true,
	),
	'publishedAt'  => array(
		'type'   => 'timestamp',
		'system' => true,
	),
	'author'       => array(
		'type'     => 'integer',
		'readOnly' => true,
		'system'   => true,
	),
	'createdAt'    => array(
		'type'     => 'timestamp',
		'notNull'  => true,
		'default'  => array( 'now' => true ),
		'readOnly' => true,
		'system'   => true,
	),
	'updatedAt'    => array(
		'type'     => 'timestamp',
		'notNull'  => true,
		'default'  => array( 'now' => true ),
		'onUpdate' => array( 'now' => true ),
		'readOnly' => true,
		'system'   => true,
	),
	'deletedAt'    => array(
		'type'     => 'timestamp',
		'readOnly' => true,
		'system'   => true,
	),
	'deletedBy'    => array(
		'type'     => 'integer',
		'readOnly' => true,
		'system'   => true,
	),
	'deletedGroup' => array(
		'type'     => 'text',
		'rules'    => array( 'max' => 36 ),
		'hidden'   => true,
		'readOnly' => true,
		'system'   => true,
	),
);

$wide_meta_cols = array( 'sku', 'code', 'tags', 'photos', 'extra', 'seo', 'seo_meta', 'steps' );
$wide_ddl_cols  = array(
	'`post_id` BIGINT UNSIGNED NOT NULL',
	'`_live` TINYINT(1) DEFAULT 1',
	'`sku` VARCHAR(64)',
	'`code` VARCHAR(64)',
	'`tags` LONGTEXT',
	'`photos` LONGTEXT',
	'`extra` LONGTEXT',
	'`seo` LONGTEXT',
	'`seo_meta` LONGTEXT',
	'`steps` LONGTEXT',
);

for ( $i = 1; $i <= 60; $i++ ) {
	$name = sprintf( 'f%02d', $i );
	$type = match ( $i % 6 ) {
		0 => 'integer',
		1 => 'real',
		2 => 'boolean',
		3 => 'date',
		4 => 'timestamp',
		default => 'text',
	};
	$col  = array( 'type' => $type );
	if ( 'text' === $type ) {
		$col['rules'] = array( 'max' => 64 );
	}
	$wide_columns[ $name ] = $col;
	$wide_meta_cols[]      = $name;
	$sql_type              = match ( $type ) {
		'integer' => 'BIGINT',
		'real' => 'DOUBLE',
		'boolean' => 'TINYINT(1)',
		'date' => 'CHAR(10)',
		'timestamp' => 'CHAR(24)',
		default => 'VARCHAR(64)',
	};
	$wide_ddl_cols[] = "`$name` $sql_type";
}
$wide_ddl_cols[] = 'PRIMARY KEY (`post_id`)';
$wide_ddl_cols[] = 'UNIQUE KEY `sku_unique` (`sku`, `_live`)';
$wide_ddl_cols[] = 'UNIQUE KEY `code_unique` (`code`, `_live`)';
$wide_ddl_cols[] = 'KEY `idx_f06` (`f06`)';

$legacy_columns = array(
	'id'        => array(
		'type'          => 'integer',
		'primaryKey'    => true,
		'autoIncrement' => true,
		'notNull'       => true,
	),
	'title'     => array(
		'type'    => 'text',
		'notNull' => true,
	),
	'rank'      => array( 'type' => 'integer' ),
	'badge'     => array(
		'type'   => 'text',
		'unique' => true,
		'rules'  => array( 'max' => 64 ),
	),
	'status'    => array(
		'type'    => 'text',
		'notNull' => true,
		'enum'    => array( 'draft', 'published', 'scheduled' ),
		'default' => array( 'value' => 'published' ),
		'system'  => true,
	),
	'createdAt' => array(
		'type'     => 'timestamp',
		'notNull'  => true,
		'default'  => array( 'now' => true ),
		'readOnly' => true,
		'system'   => true,
	),
	'updatedAt' => array(
		'type'     => 'timestamp',
		'notNull'  => true,
		'default'  => array( 'now' => true ),
		'onUpdate' => array( 'now' => true ),
		'readOnly' => true,
		'system'   => true,
	),
);

$schema = array(
	'version'     => 5,
	'runtime'     => '0.3',
	'name'        => 'shadowapp',
	'admin'       => true,
	'reserved'    => array( 'wp-admin', 'wp-json', '__sp' ),
	'site'        => array( 'uidPrefix' => 'zr_' ),
	'locales'     => null,
	'media'       => array( 'sizes' => array() ),
	'auth'        => array(
		'collection' => null,
		'guests'     => true,
		'accessTtl'  => 300,
		'refreshTtl' => 2592000,
	),
	'files'       => array(),
	'jobs'        => array(),
	'webhooks'    => array(),
	'globals'     => array(),
	'actions'     => array(),
	'collections' => array(
		'wide_items'      => array(
			'key'        => 'wide_items',
			'label'      => 'Wide Items',
			'editor'     => true,
			'drafts'     => true,
			'revisions'  => true,
			'softDelete' => true,
			'comments'   => false,
			'uid'        => false,
			'sync'       => null,
			'auth'       => false,
			'agents'     => true,
			'localized'  => false,
			'title'      => 'title',
			'content'    => null,
			'slug'       => null,
			'primaryKey' => 'id',
			'columns'    => $wide_columns,
			'relations'  => array(),
			'hooks'      => array(),
			'beforeCreateFills' => array(),
			'access'     => array(
				'read'   => array( 'role' => 'anyone' ),
				'create' => array( 'role' => 'editor' ),
				'update' => array( 'role' => 'editor' ),
				'delete' => array( 'role' => 'editor' ),
			),
			'api'        => array(
				'list'   => true,
				'get'    => true,
				'create' => true,
				'update' => true,
				'delete' => true,
			),
			'wp'         => array(
				'postType'       => 'sp_wide_items',
				'groupKey'       => 'group_sp_wide_items',
				'metaPrefix'     => 'sp_',
				'fieldKeyPrefix' => 'field_sp_wide_items_',
			),
			'metaTable'   => 'sp__meta_wide_items',
			'metaColumns' => $wide_meta_cols,
			'table'       => null,
		),
		'legacy_articles' => array(
			'key'        => 'legacy_articles',
			'label'      => 'Legacy Articles',
			'editor'     => true,
			'drafts'     => true,
			'revisions'  => false,
			'softDelete' => false,
			'comments'   => false,
			'uid'        => false,
			'sync'       => null,
			'auth'       => false,
			'agents'     => true,
			'localized'  => false,
			'title'      => 'title',
			'content'    => null,
			'slug'       => null,
			'primaryKey' => 'id',
			'columns'    => $legacy_columns,
			'relations'  => array(),
			'hooks'      => array(),
			'beforeCreateFills' => array(),
			'access'     => array(
				'read'   => array( 'role' => 'anyone' ),
				'create' => array( 'role' => 'editor' ),
				'update' => array( 'role' => 'editor' ),
				'delete' => array( 'role' => 'editor' ),
			),
			'api'        => array(
				'list'   => true,
				'get'    => true,
				'create' => true,
				'update' => true,
				'delete' => true,
			),
			'wp'         => array(
				'postType'       => 'sp_legacy_articles',
				'groupKey'       => 'group_sp_legacy_articles',
				'metaPrefix'     => 'sp_',
				'fieldKeyPrefix' => 'field_sp_legacy_articles_',
			),
			'metaTable'   => 'sp__meta_legacy_articles',
			'metaColumns' => array( 'rank', 'badge' ),
			'table'       => null,
		),
	),
);

$migration = "CREATE TABLE `{prefix}sp__meta_wide_items` (\n\t"
	. implode( ",\n\t", $wide_ddl_cols )
	. "\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n"
	. "--> statement-breakpoint\n"
	. "CREATE TABLE `{prefix}sp__meta_legacy_articles` (\n"
	. "\t`post_id` BIGINT UNSIGNED NOT NULL,\n"
	. "\t`_live` TINYINT(1) DEFAULT 1,\n"
	. "\t`rank` BIGINT,\n"
	. "\t`badge` VARCHAR(64),\n"
	. "\tPRIMARY KEY (`post_id`),\n"
	. "\tUNIQUE KEY `badge_unique` (`badge`, `_live`),\n"
	. "\tKEY `idx_rank` (`rank`)\n"
	. ") ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n";

$wp = wpSite(
	'postmeta-shadow',
	array(
		'schema'    => $schema,
		'migration' => $migration,
	)
);

global $wpdb;
$plugin = Plugin::instance();
$conn   = $plugin->connection();
$db     = $plugin->db();
$store  = $db->store();
assert( $store instanceof CompositeStore );
$shadow = $plugin->post_meta_shadow();
$editor = new Viewer( $wp->user( 'editor' ) );

// ================================================================
// 1. Wide collection (67 meta fields): single LEFT JOIN, no CAST/LIKE
// ================================================================

check( 'wide_items shadow table is ready after activation', $shadow->is_ready( 'wide_items' ) );
check( 'legacy_articles shadow table is ready after activation', $shadow->is_ready( 'legacy_articles' ) );

$att_1 = (int) wp_insert_attachment(
	array(
		'post_title'     => 'Photo 1',
		'post_mime_type' => 'image/jpeg',
		'post_status'    => 'inherit',
	)
);
$att_2 = (int) wp_insert_attachment(
	array(
		'post_title'     => 'Photo 2',
		'post_mime_type' => 'image/jpeg',
		'post_status'    => 'inherit',
	)
);
$att_3 = (int) wp_insert_attachment(
	array(
		'post_title'     => 'Photo 3',
		'post_mime_type' => 'image/jpeg',
		'post_status'    => 'inherit',
	)
);

$row_a_input = array(
	'title'  => 'Wide Alpha',
	'sku'    => 'SKU-001',
	'code'   => 'CODE-A',
	'tags'   => array( 'news', 'featured' ),
	'photos' => array( $att_1, $att_2 ),
	'extra'  => array(
		'k' => 'v',
		'n' => 3,
	),
	'seo'    => array( 'metaTitle' => 'Alpha SEO' ),
	'steps'  => array(
		array( 'label' => 'Step 1' ),
		array( 'label' => 'Step 2' ),
	),
);
$row_b_input = array(
	'title'  => 'Wide Beta',
	'sku'    => 'SKU-002',
	'code'   => 'CODE-B',
	'tags'   => array( 'guide' ),
	'photos' => array( $att_3 ),
	'extra'  => array( 'k' => 'b' ),
	'seo'    => array( 'metaTitle' => 'Beta SEO' ),
	'steps'  => array(),
);

for ( $i = 1; $i <= 60; $i++ ) {
	$name = sprintf( 'f%02d', $i );
	switch ( $i % 6 ) {
		case 0:
			$row_a_input[ $name ] = $i * 10;
			$row_b_input[ $name ] = $i * 2;
			break;
		case 1:
			$row_a_input[ $name ] = $i + 0.5;
			$row_b_input[ $name ] = $i + 0.25;
			break;
		case 2:
			$row_a_input[ $name ] = true;
			$row_b_input[ $name ] = false;
			break;
		case 3:
			$row_a_input[ $name ] = '2026-06-15';
			$row_b_input[ $name ] = '2026-01-10';
			break;
		case 4:
			$row_a_input[ $name ] = '2026-06-15T12:30:00.000Z';
			$row_b_input[ $name ] = '2026-01-10T08:00:00.000Z';
			break;
		default:
			$row_a_input[ $name ] = "alpha-$i";
			$row_b_input[ $name ] = "beta-$i";
			break;
	}
}

$id_a = $db->insert( 'wide_items', $row_a_input, true, $editor )[0]['id'];
$id_b = $db->insert( 'wide_items', $row_b_input, true, $editor )[0]['id'];

// Verify SQL compiled for all 67 custom meta fields has exactly ONE LEFT JOIN.
$compiled = Sql::select(
	$plugin->schema,
	$store,
	'wide_items',
	array(
		'where'   => array(
			'f60'    => array( 'gte' => 500 ),
			'f01'    => array( 'gt' => 1.4 ),
			'f02'    => true,
			'f03'    => '2026-06-15',
			'tags'   => array( 'has' => 'featured' ),
			'photos' => array( 'has' => $att_1 ),
		),
		'orderBy' => array( 'f60' => 'desc' ),
	)
);
eq( '67 typed meta fields compile to exactly 1 LEFT JOIN', substr_count( $compiled['sql'], 'LEFT JOIN' ), 1 );
check( 'query joins sp__meta_wide_items once', str_contains( $compiled['sql'], 'LEFT JOIN `' . $wpdb->prefix . 'sp__meta_wide_items` t0_m_meta ON t0_m_meta.post_id = t0.ID' ), $compiled['sql'] );
check( 'query has zero wp_postmeta joins', ! str_contains( $compiled['sql'], $wpdb->postmeta ), $compiled['sql'] );
check( 'query avoids CAST() wrappers', ! str_contains( $compiled['sql'], 'CAST(' ), $compiled['sql'] );
check( 'query uses JSON_CONTAINS instead of LIKE for list has()', str_contains( $compiled['sql'], 'JSON_CONTAINS(' ) && ! str_contains( $compiled['sql'], 'LIKE ?' ), $compiled['sql'] );

$found = $db->findMany(
	'wide_items',
	array(
		'where'   => array(
			'f60'    => array( 'gte' => 500 ),
			'f01'    => array( 'gt' => 1.4 ),
			'f02'    => true,
			'f03'    => '2026-06-15',
			'tags'   => array( 'has' => 'featured' ),
			'photos' => array( 'has' => $att_1 ),
		),
		'orderBy' => array( 'f60' => 'desc' ),
	),
	$editor
);
eq( '67-field filtered query returns exact match', count( $found ), 1 );
eq( 'wide row id matches', $found[0]['id'], $id_a );
eq( 'wide row f60 (int) round-trips', $found[0]['f60'], 600 );
eq( 'wide row f01 (real) round-trips', $found[0]['f01'], 1.5 );
eq( 'wide row f02 (bool) round-trips', $found[0]['f02'], true );
eq( 'wide row f03 (date) round-trips', $found[0]['f03'], '2026-06-15' );
eq( 'wide row f04 (timestamp) round-trips', $found[0]['f04'], '2026-06-15T12:30:00.000Z' );
eq( 'wide row f59 (text) round-trips', $found[0]['f59'], 'alpha-59' );
eq( 'wide row tags (select) round-trips', $found[0]['tags'], array( 'news', 'featured' ) );
eq( 'wide row photos (mediaList) round-trips', $found[0]['photos'], array( $att_1, $att_2 ) );
eq( 'wide row seo (group) round-trips', $found[0]['seo'], array( 'metaTitle' => 'Alpha SEO' ) );
eq( 'wide row steps (repeater) round-trips', $found[0]['steps'], array( array( 'label' => 'Step 1' ), array( 'label' => 'Step 2' ) ) );

// Verify wp_postmeta writes remain intact for WordPress/SCF/Gutenberg compatibility.
eq( 'wp_postmeta still holds sp_sku for WordPress/SCF compatibility', get_post_meta( $id_a, 'sp_sku', true ), 'SKU-001' );
eq( 'wp_postmeta still holds sp_f60 for WordPress/SCF compatibility', (string) get_post_meta( $id_a, 'sp_f60', true ), '600' );

// Verify core REST `/wp/v2/sp_wide_items` with SpacePress `where` & `orderBy` uses the single shadow join.
$wp->actAs( 'editor' );
$rest_req = new \WP_REST_Request( 'GET', '/wp/v2/sp_wide_items' );
$rest_req->set_query_params(
	array(
		'where'   => wp_json_encode(
			array(
				'f60'  => array( 'gte' => 100 ),
				'tags' => array( 'has' => 'featured' ),
			)
		),
		'orderBy' => '-f60',
	)
);
$rest_res    = rest_do_request( $rest_req );
$rest_status = $rest_res->get_status();
$rest_items  = $rest_res->get_data();
eq( 'core REST GET /wp/v2/sp_wide_items succeeds', $rest_status, 200 );
eq( 'core REST filtered list returns 1 matching post', count( $rest_items ), 1 );
eq( 'core REST filtered list returned Alpha', (int) $rest_items[0]['id'], $id_a );

// ================================================================
// 2. Duplicate wp_postmeta rows never multiply findMany() or count()
// ================================================================

// Inject 3 extra duplicate rows per key directly into wp_postmeta (4×4×4 = 64x Cartesian hazard on raw postmeta).
foreach ( array( 'sp_f06', 'sp_f12', 'sp_sku' ) as $dup_key ) {
	for ( $d = 0; $d < 3; $d++ ) {
		$wpdb->insert(
			$wpdb->postmeta,
			array(
				'post_id'    => $id_a,
				'meta_key'   => $dup_key,
				'meta_value' => 'sp_sku' === $dup_key ? 'SKU-001' : '999',
			)
		);
	}
}
$dup_count = (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$wpdb->postmeta} WHERE post_id = %d AND meta_key = %s", $id_a, 'sp_sku' ) );
check( 'wp_postmeta actually has 4 duplicate sp_sku rows', $dup_count >= 4, "got $dup_count" );

$many_after_dups = $db->findMany(
	'wide_items',
	array(
		'where' => array(
			'sku' => 'SKU-001',
			'f06' => 60,
			'f12' => 120,
		),
	),
	$editor
);
eq( 'duplicate wp_postmeta rows do NOT multiply findMany()', count( $many_after_dups ), 1 );
eq( 'duplicate wp_postmeta rows do NOT multiply count()', $db->count( 'wide_items', array( 'sku' => 'SKU-001' ), $editor ), 1 );
eq( 'total collection count() stays exact (2)', $db->count( 'wide_items', null, $editor ), 2 );

// ================================================================
// 3. `.unique()` meta fields enforced via SQL UNIQUE index (no wp_postmeta FOR UPDATE)
// ================================================================

// Spy on SQL queries during insert/update to verify zero `wp_postmeta ... FOR UPDATE` scans!
$logged_queries = array();
$query_spy      = static function ( string $sql ) use ( &$logged_queries ): string {
	$logged_queries[] = $sql;
	return $sql;
};
add_filter( 'query', $query_spy );
try {
	$id_c = $db->insert(
		'wide_items',
		array(
			'title' => 'Unique Gamma',
			'sku'   => 'SKU-003',
			'code'  => 'CODE-C',
		),
		true,
		$editor
	)[0]['id'];
	$db->update( 'wide_items', array( 'code' => 'CODE-C2' ), array( 'id' => $id_c ), false, $editor );
} finally {
	remove_filter( 'query', $query_spy );
}

$postmeta_for_update = array_values(
	array_filter(
		$logged_queries,
		static fn ( string $sql ): bool => str_contains( $sql, $wpdb->postmeta ) && stripos( $sql, 'FOR UPDATE' ) !== false
	)
);
eq( 'zero SELECT ... FROM wp_postmeta ... FOR UPDATE queries during insert/update', $postmeta_for_update, array() );

// Duplicate insert hits real SQL UNIQUE KEY and rolls back wp_posts cleanly.
$posts_before = (int) $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->posts} WHERE post_type = 'sp_wide_items'" );
problem(
	'duplicate .unique() meta field raises 409 unique_violation on insert',
	static fn () => $db->insert(
		'wide_items',
		array(
			'title' => 'Dup SKU',
			'sku'   => 'SKU-001',
		),
		true,
		$editor
	),
	409,
	'unique_violation',
	'/sku'
);
$posts_after = (int) $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->posts} WHERE post_type = 'sp_wide_items'" );
eq( 'rolled-back duplicate insert leaves zero orphan wp_posts rows', $posts_after, $posts_before );

// Duplicate update raises 409 unique_violation.
problem(
	'duplicate .unique() meta field raises 409 unique_violation on update',
	static fn () => $db->update(
		'wide_items',
		array( 'sku' => 'SKU-001' ),
		array( 'id' => $id_b ),
		false,
		$editor
	),
	409,
	'unique_violation',
	'/sku'
);

// Direct raw SQL INSERT into shadow table proves the real SQL UNIQUE constraint exists at the DB layer.
$raw_dup_code = 0;
try {
	$conn->run(
		'INSERT INTO `' . $wpdb->prefix . 'sp__meta_wide_items` (`post_id`, `_live`, `sku`) VALUES (?, 1, ?)',
		array( 999999, 'SKU-001' )
	);
} catch ( DbError $e ) {
	$raw_dup_code = $e->getCode();
}
eq( 'raw SQL duplicate on sp__meta_wide_items hits real UNIQUE constraint (1062)', $raw_dup_code, 1062 );

// Soft-delete releases _live so another active post can take SKU-003; restoring while held fails with 409.
$db->delete( 'wide_items', array( 'id' => $id_c ), false, $editor );
$live_after_trash = $conn->run(
	'SELECT `_live` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?',
	array( $id_c )
)[0]['_live'];
eq( 'soft-delete sets _live = NULL in shadow table', $live_after_trash, null );

$id_d = $db->insert(
	'wide_items',
	array(
		'title' => 'Replacement Gamma',
		'sku'   => 'SKU-003',
	),
	true,
	$editor
)[0]['id'];
check( 'trashed post releases unique value for a new live post', $id_d > 0 );

problem(
	'restoring trashed post whose unique meta is held by a live post raises 409 unique_violation',
	static fn () => $db->restore( 'wide_items', array( 'id' => $id_c ), false, $editor ),
	409,
	'unique_violation',
	'/sku'
);
eq( 'failed restore leaves post trashed', get_post_status( $id_c ), 'trash' );

$db->update( 'wide_items', array( 'sku' => 'SKU-004' ), array( 'id' => $id_d ), false, $editor );
$db->restore( 'wide_items', array( 'id' => $id_c ), false, $editor );
eq( 'restore succeeds once conflict is cleared and sets _live = 1', (int) $conn->run( 'SELECT `_live` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $id_c ) )[0]['_live'], 1 );

// ================================================================
// 4. Direct wp_insert_post() & update_post_meta() write-through sync
// ================================================================

$wp_post_id = wp_insert_post(
	array(
		'post_type'   => 'sp_wide_items',
		'post_title'  => 'Direct WP Insert',
		'post_status' => 'publish',
		'meta_input'  => array(
			'sp_sku' => 'SKU-WP-1',
			'sp_f06' => 420,
			'sp_f02' => '1',
		),
	),
	true
);
check( 'wp_insert_post succeeded', is_int( $wp_post_id ) && $wp_post_id > 0 );

$shadow_row = $conn->run(
	'SELECT `post_id`, `_live`, `sku`, `f06`, `f02` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?',
	array( $wp_post_id )
);
eq( 'wp_insert_post populated shadow table immediately', count( $shadow_row ), 1 );
eq( 'wp_insert_post synced sku', $shadow_row[0]['sku'], 'SKU-WP-1' );
eq( 'wp_insert_post synced f06', (int) $shadow_row[0]['f06'], 420 );
eq( 'wp_insert_post synced f02', (int) $shadow_row[0]['f02'], 1 );
eq( 'wp_insert_post synced _live = 1', (int) $shadow_row[0]['_live'], 1 );

// Direct update_post_meta() updates shadow table immediately.
update_post_meta( $wp_post_id, 'sp_f06', 777 );
update_post_meta( $wp_post_id, 'sp_tags', array( 'guide', 'featured' ) );
update_post_meta( $wp_post_id, 'sp_f03', '20261225' );
$found_wp = $db->findFirst(
	'wide_items',
	array(
		'where' => array(
			'f06'  => 777,
			'f03'  => '2026-12-25',
			'tags' => array( 'has' => 'guide' ),
		),
	),
	$editor
);
eq( 'direct update_post_meta is immediately queryable through shadow table', $found_wp['id'] ?? null, $wp_post_id );
eq( 'direct update_post_meta normalized SCF date Ymd -> YYYY-MM-DD', $found_wp['f03'] ?? null, '2026-12-25' );
eq( 'direct update_post_meta normalized list -> JSON array', $found_wp['tags'] ?? null, array( 'guide', 'featured' ) );

// Direct delete_post_meta() nulls the shadow column.
delete_post_meta( $wp_post_id, 'sp_f06' );
eq(
	'direct delete_post_meta sets shadow column to NULL',
	$conn->run( 'SELECT `f06` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $wp_post_id ) )[0]['f06'],
	null
);

// Direct wp_trash_post() / wp_untrash_post() toggle _live, and wp_delete_post() removes shadow row.
wp_trash_post( $wp_post_id );
eq(
	'wp_trash_post sets _live = NULL in shadow table',
	$conn->run( 'SELECT `_live` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $wp_post_id ) )[0]['_live'],
	null
);
wp_untrash_post( $wp_post_id );
eq(
	'wp_untrash_post restores _live = 1 in shadow table',
	(int) $conn->run( 'SELECT `_live` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $wp_post_id ) )[0]['_live'],
	1
);
wp_delete_post( $wp_post_id, true );
eq(
	'wp_delete_post deletes shadow row via delete_post hook',
	$conn->run( 'SELECT 1 FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $wp_post_id ) ),
	array()
);

// Core REST POST /wp/v2/sp_wide_items (EditorSave::rest) syncs shadow table and rejects unique conflict.
$wp->actAs( 'editor' );
$create_req = new \WP_REST_Request( 'POST', '/wp/v2/sp_wide_items' );
$create_req->set_header( 'Content-Type', 'application/json' );
$create_req->set_body(
	wp_json_encode(
		array(
			'title'  => 'REST Created',
			'status' => 'publish',
			'meta'   => array(
				'sku' => 'SKU-REST-1',
				'f06' => 910,
			),
		)
	)
);
$create_res    = rest_do_request( $create_req );
$create_status = $create_res->get_status();
$created_rest  = $create_res->get_data();
eq( 'core REST POST creates item', $create_status, 201 );
$rest_id = (int) $created_rest['id'];
eq(
	'core REST POST synced shadow table',
	$conn->run( 'SELECT `sku`, `f06` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $rest_id ) ),
	array(
		array(
			'sku' => 'SKU-REST-1',
			'f06' => 910,
		),
	)
);
$dup_req = new \WP_REST_Request( 'POST', '/wp/v2/sp_wide_items' );
$dup_req->set_header( 'Content-Type', 'application/json' );
$dup_req->set_body(
	wp_json_encode(
		array(
			'title'  => 'REST Dup',
			'status' => 'publish',
			'meta'   => array( 'sku' => 'SKU-REST-1' ),
		)
	)
);
$dup_rest_status = rest_do_request( $dup_req )->get_status();
eq( 'core REST POST with duplicate unique meta returns 409', $dup_rest_status, 409 );

// ================================================================
// 5. Batched backfill, un-backfilled fallback, WP-CLI, and online DDL
// ================================================================

// Simulate an existing site migrating from wp_postmeta: insert 5 legacy posts directly in wp_posts/wp_postmeta
// with empty shadow table and cleared readiness state.
$conn->run( 'DELETE FROM `' . $wpdb->prefix . 'sp__meta_legacy_articles`' );
delete_option( 'sp_shadowapp_meta_shadow' );
PostMetaShadow::forget_cache();

$legacy_ids = array();
$conn->core(
	static function () use ( &$legacy_ids ): void {
		for ( $n = 1; $n <= 5; $n++ ) {
			$pid = wp_insert_post(
				array(
					'post_type'   => 'sp_legacy_articles',
					'post_title'  => "Legacy $n",
					'post_status' => 'publish',
				)
			);
			update_post_meta( $pid, 'sp_rank', $n * 10 );
			update_post_meta( $pid, 'sp_badge', "BADGE-$n" );
			$legacy_ids[] = (int) $pid;
		}
	}
);

// Confirm after_migrate with small inline_limit defers to pending + schedules backfill (does not block).
$after_res = $shadow->after_migrate( 2 );
eq( 'large table (> inline_limit) defers backfill instead of blocking', $after_res['legacy_articles']['status'] ?? null, 'scheduled' );
eq( 'un-backfilled collection reports is_ready() = false', $shadow->is_ready( 'legacy_articles' ), false );

// While un-backfilled, reads cleanly fall back to wp_postmeta and return all 5 legacy posts!
$fallback_sql = Sql::select( $plugin->schema, $store, 'legacy_articles', array( 'where' => array( 'rank' => array( 'gte' => 30 ) ) ) );
check( 'un-backfilled collection falls back to wp_postmeta joins', str_contains( $fallback_sql['sql'], $wpdb->postmeta ), $fallback_sql['sql'] );
$fallback_rows = $db->findMany(
	'legacy_articles',
	array(
		'where'   => array( 'rank' => array( 'gte' => 30 ) ),
		'orderBy' => array( 'rank' => 'asc' ),
	),
	$editor
);
eq( 'fallback reads return all 3 matching legacy posts before backfill', array_column( $fallback_rows, 'rank' ), array( 30, 40, 50 ) );

// Run cursor batches (size 2 -> 3 batches for 5 posts).
$b1 = $shadow->run_batch( 'legacy_articles', 0, 2, false );
eq( 'batch 1 processes 2 posts and is not done', array( $b1['done'], $b1['processed'], $b1['status'] ), array( false, 2, 'pending' ) );
eq( 'still not ready after partial batch 1', $shadow->is_ready( 'legacy_articles' ), false );

$b2 = $shadow->run_batch( 'legacy_articles', $b1['lastId'], 2, false );
eq( 'batch 2 processes 2 posts and is not done', array( $b2['done'], $b2['processed'], $b2['status'] ), array( false, 2, 'pending' ) );

$b3 = $shadow->run_batch( 'legacy_articles', $b2['lastId'], 2, false );
eq( 'batch 3 finishes last post and marks ready', array( $b3['done'], $b3['processed'], $b3['status'] ), array( true, 1, 'ready' ) );
eq( 'collection is now ready after final batch', $shadow->is_ready( 'legacy_articles' ), true );

// Reads now automatically switch to single LEFT JOIN sp__meta_legacy_articles!
$ready_sql = Sql::select( $plugin->schema, $store, 'legacy_articles', array( 'where' => array( 'rank' => array( 'gte' => 30 ) ) ) );
check( 'backfilled collection switches to single sp__meta_legacy_articles join', str_contains( $ready_sql['sql'], 'LEFT JOIN `' . $wpdb->prefix . 'sp__meta_legacy_articles` t0_m_meta' ), $ready_sql['sql'] );
check( 'backfilled collection no longer joins wp_postmeta', ! str_contains( $ready_sql['sql'], $wpdb->postmeta ), $ready_sql['sql'] );
$ready_rows = $db->findMany(
	'legacy_articles',
	array(
		'where'   => array( 'rank' => array( 'gte' => 30 ) ),
		'orderBy' => array( 'rank' => 'asc' ),
	),
	$editor
);
eq( 'backfilled shadow reads return exact same 3 posts', array_column( $ready_rows, 'badge' ), array( 'BADGE-3', 'BADGE-4', 'BADGE-5' ) );

// Verify WP-CLI `backfill-meta` subcommand works cleanly.
[$cli_code, $cli_json] = $wp->wpCli( array( 'backfill-meta', 'legacy_articles' ), array( 'batch-size' => '2' ) );
eq( 'wp spacepress backfill-meta exits 0', $cli_code, 0 );
eq( 'wp spacepress backfill-meta reports ready and synced 5', $cli_json['data']['legacy_articles'] ?? null, array( 'status' => 'ready', 'synced' => 5, 'conflicts' => array() ) );

// Verify Migrator applies online DDL (`ALGORITHM=INPLACE, LOCK=NONE`) cleanly!
$mig_dir = $wp->dir . '/online-ddl-test-migrations';
mkdir( $mig_dir . '/20261203030000_aaaaaa_add_shadow_col', 0777, true );
file_put_contents(
	$mig_dir . '/20261203030000_aaaaaa_add_shadow_col/migration.sql',
	"ALTER TABLE `{prefix}sp__meta_legacy_articles` ADD COLUMN `note` VARCHAR(120), ALGORITHM=INPLACE, LOCK=NONE;\n"
	. "--> statement-breakpoint\n"
	. "ALTER TABLE `{prefix}sp__meta_legacy_articles` ADD INDEX `note_queried` (`note`), ALGORITHM=INPLACE, LOCK=NONE;\n"
);
$migrator = new Migrator( $conn, $mig_dir, $plugin->schema );
$applied  = $migrator->migrate();
eq( 'Migrator applies ALGORITHM=INPLACE, LOCK=NONE shadow DDL cleanly', $applied, array( '20261203030000_aaaaaa_add_shadow_col' ) );
$cols = array_column(
	$conn->run(
		'SELECT COLUMN_NAME AS n FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?',
		array( $wpdb->prefix . 'sp__meta_legacy_articles' )
	),
	'n'
);
check( 'online DDL added `note` column to sp__meta_legacy_articles', in_array( 'note', $cols, true ), implode( ', ', $cols ) );

// ================================================================
// 6. Hardening & edge-case regressions
// ================================================================

// 6a. Empty string '' representation matches between write-through and sync_post/backfill.
$empty_id = (int) $db->insert(
	'wide_items',
	array(
		'title' => 'Empty Text Item',
		'sku'   => 'SKU-EMPTY-1',
		'f05'   => '',
	),
	true,
	$editor
)[0]['id'];
eq(
	'write-through stores empty text as NULL in shadow table (matching wp_postmeta NULLIF)',
	$conn->run( 'SELECT `f05` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $empty_id ) )[0]['f05'],
	null
);
$shadow->sync_post( 'wide_items', $empty_id );
eq(
	'sync_post preserves identical NULL representation for empty text',
	$conn->run( 'SELECT `f05` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $empty_id ) )[0]['f05'],
	null
);

// 6b. Overlapping group prefixes (`seo` vs `seo_meta`): nested edit refreshes true owner `seo_meta`.
$overlap_id = (int) $db->insert(
	'wide_items',
	array(
		'title'    => 'Overlap Group Item',
		'sku'      => 'SKU-OVERLAP-1',
		'seo'      => array( 'metaTitle' => 'Keep SEO' ),
		'seo_meta' => array( 'title' => 'Old Meta Title' ),
	),
	true,
	$editor
)[0]['id'];
update_post_meta( $overlap_id, 'sp_seo_meta_title', 'Updated Meta Title' );
$overlap_read = $db->findFirst( 'wide_items', array( 'where' => array( 'id' => $overlap_id ) ), $editor );
eq( 'overlapping group edit preserves seo.metaTitle', $overlap_read['seo']['metaTitle'] ?? null, 'Keep SEO' );
eq( 'overlapping group edit updates seo_meta.title in shadow table', $overlap_read['seo_meta']['title'] ?? null, 'Updated Meta Title' );

// 6c. Direct update_post_meta duplicate SKU outside a transaction rolls back wp_postmeta + cache atomically.
$direct_id  = (int) $db->insert(
	'wide_items',
	array(
		'title' => 'Direct Meta Rollback',
		'sku'   => 'SKU-DIRECT-ORIG',
		'code'  => 'CODE-BULK-1',
	),
	true,
	$editor
)[0]['id'];
$direct_dup = null;
try {
	update_post_meta( $direct_id, 'sp_sku', 'SKU-OVERLAP-1' );
} catch ( \SpacePress\HttpError $e ) {
	$direct_dup = $e->errorCode; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
}
eq( 'direct update_post_meta duplicate SKU throws unique_violation', $direct_dup, 'unique_violation' );
eq( 'direct update_post_meta rollback leaves wp_postmeta (and cache) unchanged', get_post_meta( $direct_id, 'sp_sku', true ), 'SKU-DIRECT-ORIG' );
eq(
	'direct update_post_meta rollback leaves shadow table unchanged',
	$conn->run( 'SELECT `sku` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $direct_id ) )[0]['sku'],
	'SKU-DIRECT-ORIG'
);

// 6d. Bulk delete (`delete_post_meta_by_key`) clears shadowed values across all affected posts and releases uniqueness.
$bulk_id = (int) $db->insert(
	'wide_items',
	array(
		'title' => 'Bulk Meta Delete 2',
		'sku'   => 'SKU-BULK-2',
		'code'  => 'CODE-BULK-2',
	),
	true,
	$editor
)[0]['id'];
delete_post_meta_by_key( 'sp_code' );
eq(
	'delete_post_meta_by_key clears code in shadow row 1',
	$conn->run( 'SELECT `code` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $direct_id ) )[0]['code'],
	null
);
eq(
	'delete_post_meta_by_key clears code in shadow row 2',
	$conn->run( 'SELECT `code` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $bulk_id ) )[0]['code'],
	null
);
// Reusing CODE-BULK-1 now succeeds because the bulk delete released it in the shadow table.
update_post_meta( $bulk_id, 'sp_code', 'CODE-BULK-1' );
eq(
	'code released by delete_post_meta_by_key can be reused',
	$conn->run( 'SELECT `code` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $bulk_id ) )[0]['code'],
	'CODE-BULK-1'
);

// 6e. Post-type change via wp_update_post deletes old collection's shadow row and releases its unique value.
$retype_id = (int) $db->insert(
	'wide_items',
	array(
		'title' => 'Retype Target',
		'sku'   => 'SKU-RETYPE-1',
	),
	true,
	$editor
)[0]['id'];
wp_update_post(
	array(
		'ID'        => $retype_id,
		'post_type' => 'post',
	)
);
eq(
	'changing post_type to unmanaged removes old shadow row',
	$conn->run( 'SELECT 1 FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $retype_id ) ),
	array()
);
$retype_reuse_id = (int) $db->insert(
	'wide_items',
	array(
		'title' => 'Retype Reuse',
		'sku'   => 'SKU-RETYPE-1',
	),
	true,
	$editor
)[0]['id'];
check( 'SKU released by post_type change can be reused by new item', $retype_reuse_id > 0 );

// 6f. pre_delete_post returning false refuses WpPostStore::delete() and preserves the shadow row.
$refuse_id     = (int) $db->insert(
	'wide_items',
	array(
		'title' => 'Refused Delete',
		'sku'   => 'SKU-REFUSE-DEL',
	),
	true,
	$editor
)[0]['id'];
$refuse_filter = static fn ( mixed $delete, \WP_Post $post ): mixed => (int) $post->ID === $refuse_id ? false : $delete;
add_filter( 'pre_delete_post', $refuse_filter, 10, 2 );
$refuse_err = null;
try {
	$db->transaction( static fn () => $store->delete( 'wide_items', $refuse_id ) );
} catch ( \Throwable $e ) {
	$refuse_err = $e->getMessage();
} finally {
	remove_filter( 'pre_delete_post', $refuse_filter, 10 );
}
check( 'refused wp_delete_post throws and aborts delete transaction', null !== $refuse_err && str_contains( $refuse_err, 'refused deletion' ), (string) $refuse_err );
eq(
	'refused delete preserves shadow row intact',
	$conn->run( 'SELECT `sku` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $refuse_id ) )[0]['sku'],
	'SKU-REFUSE-DEL'
);

// 6g. Wide 68-field collection stays queryable with bounded joins while backfill is pending.
$saved_shadow_state = get_option( 'sp_shadowapp_meta_shadow', array() );
$pending_state      = is_array( $saved_shadow_state ) ? $saved_shadow_state : array();
$pending_state['wide_items'] = array(
	'status'    => 'pending',
	'signature' => $shadow->signature( 'wide_items' ),
	'cursor'    => 0,
	'synced'    => 0,
	'conflicts' => array(),
);
update_option( 'sp_shadowapp_meta_shadow', $pending_state, false );
PostMetaShadow::forget_cache();
eq( 'wide_items reports is_ready() = false while pending', $shadow->is_ready( 'wide_items' ), false );
$pending_wide_sql = Sql::select(
	$plugin->schema,
	$store,
	'wide_items',
	array(
		'where'   => array( 'sku' => 'SKU-OVERLAP-1' ),
		'orderBy' => array( 'f06' => 'desc' ),
	)
);
check(
	'pending wide_items read uses bounded wp_postmeta joins (<= 3, well below MySQL 61-join ceiling)',
	substr_count( $pending_wide_sql['sql'], 'LEFT JOIN' ) <= 3,
	'joins=' . substr_count( $pending_wide_sql['sql'], 'LEFT JOIN' ) . ' sql=' . $pending_wide_sql['sql']
);
$pending_wide_rows = $db->findMany(
	'wide_items',
	array(
		'where'   => array( 'sku' => 'SKU-OVERLAP-1' ),
		'orderBy' => array( 'f06' => 'desc' ),
	),
	$editor
);
eq( 'pending wide_items read returns matching row', count( $pending_wide_rows ), 1 );
eq( 'pending wide_items read hydrates projected fields from meta cache', $pending_wide_rows[0]['seo_meta']['title'] ?? null, 'Updated Meta Title' );
update_option( 'sp_shadowapp_meta_shadow', $saved_shadow_state, false );
PostMetaShadow::forget_cache();

// 6h. Stale backfill generation/cursor rejection & failed enqueue handling.
$cur_sig = $shadow->signature( 'legacy_articles' );
$stale_state = get_option( 'sp_shadowapp_meta_shadow', array() );
$stale_state['legacy_articles'] = array(
	'status'    => 'pending',
	'signature' => $cur_sig,
	'cursor'    => 0,
	'synced'    => 0,
	'conflicts' => array(),
);
update_option( 'sp_shadowapp_meta_shadow', $stale_state, false );
PostMetaShadow::forget_cache();

$stale_sig_res = $shadow->run_batch( 'legacy_articles', 999999, 2, false, 'stale-old-signature' );
eq( 'stale signature backfill batch is rejected without marking ready', $stale_sig_res['status'], 'stale' );
eq( 'collection remains pending after stale signature batch', $shadow->is_ready( 'legacy_articles' ), false );

$stale_cursor_res = $shadow->run_batch( 'legacy_articles', 999999, 2, false, $cur_sig );
eq( 'mismatched cursor backfill batch is rejected without marking ready', $stale_cursor_res['status'], 'stale' );
eq( 'collection remains pending after mismatched cursor batch', $shadow->is_ready( 'legacy_articles' ), false );

// Failed Action Scheduler / WP-Cron enqueue reports schedule_failed and preserves recoverable cursor.
if ( function_exists( 'as_unschedule_all_actions' ) ) {
	as_unschedule_all_actions( PostMetaShadow::BACKFILL_HOOK, null, 'spacepress-shadowapp' );
}
wp_clear_scheduled_hook( PostMetaShadow::BACKFILL_HOOK, array( 'legacy_articles', 0, PostMetaShadow::DEFAULT_BATCH_SIZE, $cur_sig ) );
$block_as   = static fn ( mixed $pre, mixed $ts, mixed $hook ): mixed => PostMetaShadow::BACKFILL_HOOK === $hook ? 0 : $pre;
$block_cron = static fn ( mixed $pre, mixed $event ): mixed => is_object( $event ) && PostMetaShadow::BACKFILL_HOOK === ( $event->hook ?? null ) ? false : $pre;
add_filter( 'pre_as_schedule_single_action', $block_as, 10, 3 );
add_filter( 'pre_schedule_event', $block_cron, 10, 2 );
try {
	$failed_enqueue = $shadow->after_migrate( 2 );
} finally {
	remove_filter( 'pre_as_schedule_single_action', $block_as, 10 );
	remove_filter( 'pre_schedule_event', $block_cron, 10 );
}
eq( 'failed backfill enqueue reports schedule_failed instead of scheduled', $failed_enqueue['legacy_articles']['status'] ?? null, 'schedule_failed' );
$saved_after_fail = get_option( 'sp_shadowapp_meta_shadow', array() );
eq( 'failed backfill enqueue preserves pending cursor=0 for recovery', $saved_after_fail['legacy_articles']['cursor'] ?? null, 0 );

// 6i. Runtime-only fields on a collection without metaTable are excluded from shadow paths.
$rt_schema = new \SpacePress\Schema(
	array(
		'name'        => 'rtapp',
		'collections' => array(
			'notes' => array(
				'key'        => 'notes',
				'editor'     => true,
				'primaryKey' => 'id',
				'title'      => 'title',
				'columns'    => array(
					'id'          => array( 'type' => 'integer', 'primaryKey' => true ),
					'title'       => array( 'type' => 'text' ),
					'runtimeNote' => array( 'type' => 'text' ),
				),
				'wp'         => array(
					'postType'       => 'sp_notes',
					'groupKey'       => 'group_sp_notes',
					'metaPrefix'     => 'sp_',
					'fieldKeyPrefix' => 'field_sp_notes_',
				),
			),
		),
	)
);
eq( 'collection without metaTable returns null from meta_table()', $rt_schema->meta_table( 'notes' ), null );
eq( 'collection without metaTable returns empty shadow_columns()', \SpacePress\Schema::shadow_columns( $rt_schema->collection( 'notes' ) ), array() );

// 6j. EditorSave + PostMetaShadow rollback-only interaction (nested save_post, REST swallowed conflict, restore conflict).
$wp->actAs( 'editor' );
$die_catcher = static function ( callable $fn ): ?array {
	$caught  = null;
	$handler = static function () use ( &$caught ) {
		return static function ( mixed $message, mixed $title = '', mixed $args = array() ) use ( &$caught ): never {
			$caught = array(
				'message' => (string) $message,
				'status'  => is_array( $args ) ? (int) ( $args['response'] ?? 500 ) : 500,
				'code'    => is_array( $args ) ? (string) ( $args['code'] ?? '' ) : '',
			);
			throw new \RuntimeException( 'wp_die_intercepted' );
		};
	};
	add_filter( 'wp_die_handler', $handler, PHP_INT_MAX );
	try {
		$fn();
	} catch ( \RuntimeException $e ) {
		if ( 'wp_die_intercepted' !== $e->getMessage() ) {
			throw $e;
		}
	} finally {
		remove_filter( 'wp_die_handler', $handler, PHP_INT_MAX );
	}

	return $caught;
};

// 6j-1. Swallowed shadow UNIQUE violation in a nested save_post marks outer transaction rollback-only and rolls back both saves.
$wide_count_before   = count( $db->findMany( 'wide_items', array(), $editor ) );
$shadow_count_before = (int) $conn->run( 'SELECT COUNT(*) AS n FROM `' . $wpdb->prefix . 'sp__meta_wide_items`' )[0]['n'];
$nested_swallowed    = null;
$nested_dup_hook     = static function ( int $post_id, \WP_Post $post ) use ( &$nested_dup_hook, &$nested_swallowed ): void {
	if ( 'sp_wide_items' !== $post->post_type || 'Outer Nested Shadow Rollback' !== $post->post_title ) {
		return;
	}
	remove_action( 'save_post', $nested_dup_hook, 10 );
	try {
		wp_insert_post(
			array(
				'post_type'   => 'sp_wide_items',
				'post_title'  => 'Inner Shadow Duplicate',
				'post_status' => 'publish',
				'meta_input'  => array(
					'sp_sku' => 'SKU-OVERLAP-1',
				),
			),
			true
		);
	} catch ( \Throwable $e ) {
		$nested_swallowed = $e;
	}
};
add_action( 'save_post', $nested_dup_hook, 10, 2 );
$nested_die = $die_catcher(
	static function (): void {
		wp_insert_post(
			array(
				'post_type'   => 'sp_wide_items',
				'post_title'  => 'Outer Nested Shadow Rollback',
				'post_status' => 'publish',
				'meta_input'  => array(
					'sp_sku' => 'SKU-OUTER-ROLLBACK',
				),
			),
			true
		);
	}
);
remove_action( 'save_post', $nested_dup_hook, 10 );
check(
	'nested save_post shadow UNIQUE failure was caught by enclosing hook',
	$nested_swallowed instanceof \SpacePress\HttpError && 409 === $nested_swallowed->status && 'unique_violation' === $nested_swallowed->errorCode
);
eq( 'outer wp_insert_post refuses with 409 after swallowed nested shadow UNIQUE conflict', $nested_die['status'] ?? null, 409 );
eq( 'connection closed cleanly after nested shadow rollback', $conn->inTransaction(), false );
eq( 'EditorSave::is_open() is false after nested shadow rollback', EditorSave::is_open(), false );
eq( 'neither outer nor inner post persisted after nested shadow rollback', count( $db->findMany( 'wide_items', array(), $editor ) ), $wide_count_before );
eq(
	'shadow table row count unchanged after nested shadow rollback',
	(int) $conn->run( 'SELECT COUNT(*) AS n FROM `' . $wpdb->prefix . 'sp__meta_wide_items`' )[0]['n'],
	$shadow_count_before
);

// 6j-2. Swallowed shadow UNIQUE violation inside outer EditorSave::rest() still marks rollback-only and returns 409.
$rest_swallowed = null;
$rest_dup_hook  = static function ( int $post_id, \WP_Post $post ) use ( &$rest_dup_hook, &$rest_swallowed ): void {
	if ( 'sp_wide_items' !== $post->post_type || 'REST Swallowed Shadow Conflict' !== $post->post_title ) {
		return;
	}
	remove_action( 'wp_after_insert_post', $rest_dup_hook, 6 );
	try {
		update_post_meta( $post_id, 'sp_sku', 'SKU-OVERLAP-1' );
	} catch ( \Throwable $e ) {
		$rest_swallowed = $e;
	}
};
add_action( 'wp_after_insert_post', $rest_dup_hook, 6, 2 );
$rest_swallow_req = new \WP_REST_Request( 'POST', '/wp/v2/sp_wide_items' );
$rest_swallow_req->set_header( 'Content-Type', 'application/json' );
$rest_swallow_req->set_body(
	wp_json_encode(
		array(
			'title'  => 'REST Swallowed Shadow Conflict',
			'status' => 'publish',
			'meta'   => array( 'sku' => 'SKU-REST-SWALLOW' ),
		)
	)
);
$rest_swallow_res = rest_do_request( $rest_swallow_req );
remove_action( 'wp_after_insert_post', $rest_dup_hook, 6 );
check(
	'REST hook caught shadow UNIQUE violation',
	$rest_swallowed instanceof \SpacePress\HttpError && 409 === $rest_swallowed->status && 'unique_violation' === $rest_swallowed->errorCode
);
eq( 'EditorSave::rest() refuses with 409 even when hook swallowed shadow UNIQUE violation', $rest_swallow_res->get_status(), 409 );
eq( 'connection closed cleanly after REST shadow rollback', $conn->inTransaction(), false );
eq( 'EditorSave::is_open() is false after REST shadow rollback', EditorSave::is_open(), false );
eq(
	'REST post did not persist in shadow table after swallowed shadow UNIQUE violation',
	$conn->run( 'SELECT 1 FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `sku` = ?', array( 'SKU-REST-SWALLOW' ) ),
	array()
);

// 6j-3. EditorSave::endRestore() syncs shadow table and rolls back on shadow UNIQUE violation.
$restore_rev_id = wp_insert_post(
	array(
		'post_type'   => 'revision',
		'post_parent' => $direct_id,
		'post_status' => 'inherit',
		'post_title'  => 'Direct Meta Rollback Rev',
		'post_name'   => $direct_id . '-revision-v1',
	),
	true
);
check( 'created synthetic revision for endRestore shadow conflict test', is_int( $restore_rev_id ) && $restore_rev_id > 0 );
EditorSave::beginRestore( 'restore-post_' . $restore_rev_id, true );
eq( 'EditorSave::is_open() is true while restore scope is active', EditorSave::is_open(), true );
// Simulate revision meta copy writing a conflicting SKU into wp_postmeta while busy (as revision restore does).
$conn->core( static fn () => update_post_meta( $direct_id, 'sp_sku', 'SKU-OVERLAP-1' ) );
$restore_die = $die_catcher( static fn () => EditorSave::endRestore( $direct_id ) );
eq( 'EditorSave::endRestore() refuses with 409 on shadow UNIQUE conflict', $restore_die['status'] ?? null, 409 );
eq( 'connection closed cleanly after failed restore rollback', $conn->inTransaction(), false );
eq( 'EditorSave::is_open() is false after failed restore rollback', EditorSave::is_open(), false );
eq( 'failed restore rolled back wp_postmeta to original SKU', get_post_meta( $direct_id, 'sp_sku', true ), 'SKU-DIRECT-ORIG' );
eq(
	'failed restore left shadow table with original SKU',
	$conn->run( 'SELECT `sku` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $direct_id ) )[0]['sku'],
	'SKU-DIRECT-ORIG'
);

// 6j-4. update_metadata_by_mid() shares one transaction boundary with shadow sync (distinct succeeds, duplicate rolls back).
$mid_post_a = (int) $db->insert(
	'wide_items',
	array(
		'title' => 'MID Target A',
		'sku'   => 'SKU-MID-A',
		'code'  => 'CODE-MID-A',
	),
	true,
	$editor
)[0]['id'];
$mid_post_b = (int) $db->insert(
	'wide_items',
	array(
		'title' => 'MID Target B',
		'sku'   => 'SKU-MID-B',
	),
	true,
	$editor
)[0]['id'];
$mid_sku_a = (int) $wpdb->get_var(
	$wpdb->prepare(
		"SELECT meta_id FROM {$wpdb->postmeta} WHERE post_id = %d AND meta_key = %s ORDER BY meta_id ASC LIMIT 1",
		$mid_post_a,
		'sp_sku'
	)
);
check( 'located meta_id for sp_sku on MID Target A', $mid_sku_a > 0 );
eq( 'update_metadata_by_mid distinct value succeeds', update_metadata_by_mid( 'post', $mid_sku_a, 'SKU-MID-A2' ), true );
eq( 'update_metadata_by_mid updated wp_postmeta', get_post_meta( $mid_post_a, 'sp_sku', true ), 'SKU-MID-A2' );
eq(
	'update_metadata_by_mid synced shadow table',
	$conn->run( 'SELECT `sku` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $mid_post_a ) )[0]['sku'],
	'SKU-MID-A2'
);
$mid_dup_code = null;
try {
	update_metadata_by_mid( 'post', $mid_sku_a, 'SKU-MID-B' );
} catch ( \SpacePress\HttpError $e ) {
	$mid_dup_code = $e->errorCode; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
}
eq( 'update_metadata_by_mid duplicate SKU throws unique_violation', $mid_dup_code, 'unique_violation' );
eq( 'update_metadata_by_mid rollback leaves wp_postmeta and cache unchanged', get_post_meta( $mid_post_a, 'sp_sku', true ), 'SKU-MID-A2' );
eq(
	'update_metadata_by_mid rollback leaves shadow table unchanged',
	$conn->run( 'SELECT `sku` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $mid_post_a ) )[0]['sku'],
	'SKU-MID-A2'
);

// 6j-5. update_metadata_by_mid() key renames resync both original and new keys (clearing stale values & unique reservations).
delete_post_meta( $mid_post_a, 'sp_code' );
eq( 'renaming sp_sku -> sp_code via update_metadata_by_mid succeeds', update_metadata_by_mid( 'post', $mid_sku_a, 'CODE-MID-RENAMED', 'sp_code' ), true );
$mid_row_after_rename = $conn->run( 'SELECT `sku`, `code` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $mid_post_a ) )[0];
eq( 'renaming sp_sku -> sp_code clears old sku shadow column', $mid_row_after_rename['sku'], null );
eq( 'renaming sp_sku -> sp_code populates new code shadow column', $mid_row_after_rename['code'], 'CODE-MID-RENAMED' );
// Released SKU-MID-A2 can now be claimed by another post.
eq( 'SKU released by update_metadata_by_mid rename can be reused', update_post_meta( $mid_post_b, 'sp_sku', 'SKU-MID-A2' ), true );
eq(
	'shadow table reflects reused SKU on post B',
	$conn->run( 'SELECT `sku` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $mid_post_b ) )[0]['sku'],
	'SKU-MID-A2'
);
// Renaming a shadowed key to an unmanaged key clears the old shadow column and releases uniqueness.
eq( 'renaming sp_code -> unmanaged_backup_key succeeds', update_metadata_by_mid( 'post', $mid_sku_a, 'BACKUP-VAL', 'unmanaged_backup_key' ), true );
eq(
	'renaming shadowed key to unmanaged key nulls old shadow column',
	$conn->run( 'SELECT `code` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $mid_post_a ) )[0]['code'],
	null
);
eq( 'code released by rename to unmanaged key can be reused', (bool) update_post_meta( $mid_post_b, 'sp_code', 'CODE-MID-RENAMED' ), true );
// Renaming an unmanaged key back to a shadowed unique key with a duplicate value rolls back wp_postmeta cleanly.
$mid_rename_dup = null;
try {
	update_metadata_by_mid( 'post', $mid_sku_a, 'SKU-MID-A2', 'sp_sku' );
} catch ( \SpacePress\HttpError $e ) {
	$mid_rename_dup = $e->errorCode; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
}
eq( 'renaming unmanaged key into conflicting shadowed unique key throws unique_violation', $mid_rename_dup, 'unique_violation' );
$meta_after_failed_rename = get_metadata_by_mid( 'post', $mid_sku_a );
eq( 'failed rename rollback preserves original unmanaged meta_key', $meta_after_failed_rename->meta_key ?? null, 'unmanaged_backup_key' );
eq( 'failed rename rollback preserves original unmanaged meta_value', $meta_after_failed_rename->meta_value ?? null, 'BACKUP-VAL' );
// Renaming one of two duplicate shadowed meta rows keeps the remaining row synced in the shadow table, including inside an open transaction.
$mid_sku_dup_1 = (int) add_post_meta( $mid_post_a, 'sp_sku', 'SKU-MID-FIRST' );
$conn->core( static fn () => add_post_meta( $mid_post_a, 'sp_sku', 'SKU-MID-REMAINING' ) );
$conn->transaction(
	static function () use ( $mid_sku_dup_1 ): void {
		eq( 'rename inside open transaction succeeds', update_metadata_by_mid( 'post', $mid_sku_dup_1, 'MOVED', 'unmanaged_moved_key' ), true );
	}
);
eq(
	'renaming first duplicate sp_sku row inside transaction syncs shadow column to remaining row',
	$conn->run( 'SELECT `sku` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $mid_post_a ) )[0]['sku'],
	'SKU-MID-REMAINING'
);

// 6j-6. While Plugin::unavailable() is set, direct shadowed postmeta writes/deletes are refused so ready shadow rows never go stale.
$unavail_prop = new \ReflectionProperty( Plugin::class, 'unavailable' );
$unavail_prop->setValue( $plugin, 'Simulated storage upgrade in progress' );
$mid_sku_b = (int) $wpdb->get_var(
	$wpdb->prepare(
		"SELECT meta_id FROM {$wpdb->postmeta} WHERE post_id = %d AND meta_key = %s ORDER BY meta_id ASC LIMIT 1",
		$mid_post_b,
		'sp_sku'
	)
);
try {
	eq( 'update_post_meta on shadowed key is refused while unavailable()', update_post_meta( $mid_post_b, 'sp_sku', 'SKU-STALE-UPDATE' ), false );
	eq( 'add_post_meta on shadowed key is refused while unavailable()', add_post_meta( $mid_post_b, 'sp_f06', 999 ), false );
	eq( 'update_metadata_by_mid on shadowed key is refused while unavailable()', update_metadata_by_mid( 'post', $mid_sku_b, 'SKU-STALE-MID' ), false );
	eq( 'delete_post_meta on shadowed key is refused while unavailable()', delete_post_meta( $mid_post_b, 'sp_sku' ), false );
	eq( 'delete_metadata_by_mid on shadowed key is refused while unavailable()', delete_metadata_by_mid( 'post', $mid_sku_b ), false );
	eq( 'delete_post_meta_by_key on shadowed key is refused while unavailable()', delete_post_meta_by_key( 'sp_sku' ), false );
	check( 'non-shadowed meta write still succeeds while unavailable()', (bool) update_post_meta( $mid_post_b, 'unrelated_non_shadow_key', 'still-ok' ) );
} finally {
	$unavail_prop->setValue( $plugin, null );
}
eq( 'wp_postmeta sp_sku remained untouched across unavailable() refusals', get_post_meta( $mid_post_b, 'sp_sku', true ), 'SKU-MID-A2' );
eq( 'wp_postmeta sp_f06 was not added during unavailable()', metadata_exists( 'post', $mid_post_b, 'sp_f06' ), false );
eq(
	'shadow table sp_sku still matches wp_postmeta after unavailable() clears',
	$conn->run( 'SELECT `sku`, `f06` FROM `' . $wpdb->prefix . 'sp__meta_wide_items` WHERE `post_id` = ?', array( $mid_post_b ) ),
	array(
		array(
			'sku' => 'SKU-MID-A2',
			'f06' => null,
		),
	)
);
eq( 'non-shadowed meta persisted while unavailable()', get_post_meta( $mid_post_b, 'unrelated_non_shadow_key', true ), 'still-ok' );

// 6k. DestructiveMigrations::dropTable() protects active shadow tables and allows retired shadow tables.
$danger_dir = $wp->dir . '/danger-shadow-migrations';
mkdir( $danger_dir . '/20261203031000_aaaaaa_create_shadow', 0777, true );
mkdir( $danger_dir . '/20261203032000_bbbbbb_retire_shadow', 0777, true );
file_put_contents(
	$danger_dir . '/20261203031000_aaaaaa_create_shadow/ops.json',
	wp_json_encode(
		array(
			'id'  => '20261203031000_aaaaaa_create_shadow',
			'ops' => array(
				array(
					'op'            => 'createTable',
					'table'         => 'sp__meta_retired_kind',
					'physicalTable' => '{prefix}sp__meta_retired_kind',
					'def'           => array(
						'shadow'  => array( 'collection' => 'retired_kind' ),
						'columns' => array(
							'post_id' => array( 'type' => 'integer', 'primaryKey' => true ),
							'_live'   => array( 'type' => 'boolean' ),
						),
					),
				),
				array(
					'op'            => 'createTable',
					'table'         => 'sp__meta_legacy_articles',
					'physicalTable' => '{prefix}sp__meta_legacy_articles',
					'def'           => array(
						'shadow'  => array( 'collection' => 'legacy_articles' ),
						'columns' => array(
							'post_id' => array( 'type' => 'integer', 'primaryKey' => true ),
							'_live'   => array( 'type' => 'boolean' ),
						),
					),
				),
			),
		)
	)
);
file_put_contents(
	$danger_dir . '/20261203032000_bbbbbb_retire_shadow/ops.json',
	wp_json_encode(
		array(
			'id'  => '20261203032000_bbbbbb_retire_shadow',
			'ops' => array(
				array(
					'op'            => 'retireTable',
					'table'         => 'sp__meta_retired_kind',
					'physicalTable' => '{prefix}sp__meta_retired_kind',
				),
				array(
					'op'            => 'retireTable',
					'table'         => 'sp__meta_legacy_articles',
					'physicalTable' => '{prefix}sp__meta_legacy_articles',
				),
			),
		)
	)
);
$conn->run( 'CREATE TABLE `' . $wpdb->prefix . 'sp__meta_retired_kind` (`post_id` BIGINT UNSIGNED NOT NULL, `_live` TINYINT(1) DEFAULT 1, PRIMARY KEY (`post_id`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4' );
$ledger_tbl = $wpdb->prefix . 'sp__migrations';
$conn->run(
	"INSERT INTO `$ledger_tbl` (`app`, `id`, `kind`, `applied_at`) VALUES (?, ?, 'schema', ?)",
	array( 'shadowapp', '20261203032000_bbbbbb_retire_shadow', '2026-12-03T03:20:00.000Z' )
);
// Enable danger provider for this test via reflection/schema helper using a dedicated Plugin with danger enabled.
DestructiveMigrations::registerFor( $plugin );
$danger_plugin = new Plugin(
	$wp->dir,
	$wp->dir . '/plugin.php',
	new \SpacePress\Schema(
		$schema + array(
			'migrationProviders' => array(
				DestructiveMigrations::PROVIDER_ID => array(
					'cliOnly'        => true,
					'requireArchive' => false,
				),
			),
		)
	)
);
// Active shadow table (sp__meta_legacy_articles) must be refused as active_table!
$active_drop_code = null;
try {
	DestructiveMigrations::dropTable(
		$danger_plugin,
		'sp__meta_legacy_articles',
		array(
			'confirmRows' => 5,
			'reason'      => 'test active guard',
		),
		$danger_dir,
		true
	);
} catch ( \SpacePress\HttpError $e ) {
	$active_drop_code = $e->errorCode; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
}
eq( 'DestructiveMigrations::dropTable refuses active shadow table', $active_drop_code, 'active_table' );

// Retired shadow table (sp__meta_retired_kind) is allowed through cleanup guard and dropped!
$retired_drop = DestructiveMigrations::dropTable(
	$danger_plugin,
	'sp__meta_retired_kind',
	array(
		'confirmRows' => 0,
		'reason'      => 'purge retired shadow table',
	),
	$danger_dir,
	true
);
eq( 'DestructiveMigrations::dropTable drops retired shadow table', $retired_drop['operation'] ?? null, 'drop-table' );
eq(
	'retired shadow table is gone from DB after dropTable',
	$conn->run(
		'SELECT 1 FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?',
		array( $wpdb->prefix . 'sp__meta_retired_kind' )
	),
	array()
);

// =========================================================================
// 11. Whole-second UTC timestamp normalization & zero-SQL hot readiness check
// =========================================================================

eq(
	'storage_to_shadow_value truncates post-backed timestamps to whole UTC seconds',
	PostMetaShadow::storage_to_shadow_value( array( 'type' => 'timestamp' ), '2026-01-01T08:00:00.789Z' ),
	'2026-01-01T08:00:00.000Z'
);
eq(
	'meta_to_shadow_value and storage_to_shadow_value agree on timestamps',
	PostMetaShadow::meta_to_shadow_value( array( 'type' => 'timestamp' ), '2026-01-01 08:00:00' ),
	PostMetaShadow::storage_to_shadow_value( array( 'type' => 'timestamp' ), '2026-01-01T08:00:00.412Z' )
);
eq(
	'storage_to_shadow_value truncates nested timestamps inside group JSON while keeping empty objects',
	PostMetaShadow::storage_to_shadow_value(
		array(
			'type'   => 'group',
			'fields' => array(
				'at'   => array( 'type' => 'timestamp' ),
				'meta' => array( 'type' => 'json' ),
			),
		),
		'{"at":"2026-01-01T08:00:00.999Z","meta":{}}'
	),
	'{"at":"2026-01-01T08:00:00.000Z","meta":{}}'
);

// After after_migrate(), the shadow state option is autoloaded and is_ready() executes zero SQL queries.
PostMetaShadow::forget_cache();
$shadow->after_migrate();
$autoload_row = $conn->run(
	"SELECT autoload FROM `{$wpdb->options}` WHERE option_name = ?",
	array( 'sp_shadowapp_meta_shadow' )
);
check(
	'shadow readiness option is autoloaded',
	in_array( (string) ( $autoload_row[0]['autoload'] ?? '' ), array( 'on', 'yes', 'auto', 'auto-on' ), true ),
	var_export( $autoload_row, true )
);
PostMetaShadow::forget_cache();
$ready_queries                   = array();
$prev_observer                   = \SpacePress\Wp\Connection::$observer;
\SpacePress\Wp\Connection::$observer = static function ( string $sql ) use ( &$ready_queries ): void {
	$ready_queries[] = $sql;
};
try {
	eq( 'is_ready() returns true after cache reset', $shadow->is_ready( 'wide_items' ), true );
} finally {
	\SpacePress\Wp\Connection::$observer = $prev_observer;
}
eq( 'is_ready() runs zero Connection SQL queries (no information_schema probe)', $ready_queries, array() );

finish( 'postmeta_shadow_test' );
