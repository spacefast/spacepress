<?php

declare(strict_types=1);

use SpacePress\Env;
use SpacePress\Sync\GitDispatch;
use SpacePress\Wp\AppRouter;
use SpacePress\Wp\EditableTsx;
use SpacePress\Wp\Editing;
use SpacePress\Wp\Jobs\ActionSchedulerQueue;
use SpacePress\Wp\Purges;

$route = AppRouter::instance()->editable_tsx_route( \SpacePress\Wp\Address::of( '/studio/' ) );
$id    = EditableTsx::ensure_post( $route );
eq( 'Reopening a React page reuses its private revision history', EditableTsx::ensure_post( $route ), $id );
eq( 'The current record points to the React page', Editing::describe( '/studio/' )['current']['id'] ?? null, $id );
eq( 'Opening the editor produces no edits to sync', EditableTsx::changes()['records'], array() );
$original = get_post( $id );
eq( 'No new public WP page', array( $original->post_type, $original->post_status ), array( EditableTsx::POST_TYPE, 'private' ) );
$block        = parse_blocks( $original->post_content )[0];
$stored_attrs = static fn ( WP_Post $post ) => ( new WP_Block_Parser() )->parse( $post->post_content )[0]['attrs'];
$added        = array( 'visit__visit_href_1', 'visit__status_label_1', 'offer__kind_label_1' );
$legacy_keys  = array_values( array_diff( array_merge( array( '_spSource' ), array_keys( EditableTsx::blocks()[ $block['blockName'] ]['fields'] ) ), $added ) );
eq( 'A new post still has exactly the attributes accepted by the previous runtime', array_keys( $stored_attrs( $original ) ), $legacy_keys );
$heading = array_search( 'Studio hours', $block['attrs'], true );
$link    = array_search( '/about', $block['attrs'], true );
$list    = array_search( array( 'Print', 'Bind' ), $block['attrs'], true );
check( 'The mapped list is editable', is_string( $list ) && 'list' === ( EditableTsx::blocks()[ $block['blockName'] ]['fields'][ $list ]['kind'] ?? null ) );
$rest   = static function ( string $method, string $endpoint, array $params = array() ): WP_REST_Response {
	$req = new WP_REST_Request( $method, '/wp/v2/' . $endpoint );
	if ( 'GET' === $method ) {
		$req->set_query_params( $params );
	} else {
		$req->set_body_params( $params );
	}

	return rest_do_request( $req );
};
$read   = static fn () => $rest( 'GET', "sp-tsx-pages/$id", array( 'context' => 'edit' ) )->get_data();
$editor = get_current_user_id();
wp_set_current_user( 0 );
eq( 'An anonymous reader cannot retrieve the backing document', $rest( 'GET', "sp-tsx-pages/$id" )->get_status(), 401 );
eq( 'An anonymous reader cannot open the editor', EditableTsx::ensure_post( $route ), null );
wp_set_current_user( $editor );
eq( 'Pasting an editor block in another post never executes the route', do_blocks( $original->post_content ), '' );
$block['attrs'][ $heading ] = 'Open "today" & tomorrow';
$preview_attrs              = $block['attrs'];
$preview_attrs[ array_search( 'Upcoming classes', $preview_attrs, true ) ] = 'Open workshops';
$preview_attrs[ array_search( '/poster.png', $preview_attrs, true ) ]      = '/spring.png';
$preview_attrs[ array_search( 'Class poster', $preview_attrs, true ) ]     = 'Spring poster';
$preview = $rest(
	'POST',
	'block-renderer/' . $block['blockName'],
	array(
		'post_id'    => $id,
		'context'    => 'edit',
		'spEdit'     => 1,
		'attributes' => $preview_attrs,
	)
);
$html    = $preview->get_data()['rendered'] ?? '';
check( 'The block preview marks edited text inside the actual component', str_contains( $html, '<main><h1>' ) && str_contains( $html, "\u{2063}" ) && str_contains( $html, 'tomorrow' ), $preview->get_data() );
check( 'Image and component props reach the compiled elements', str_contains( $html, '<h2>' ) && str_contains( $html, 'Open workshops' ) && str_contains( $html, '/spring.png' ) && str_contains( $html, 'Spring poster' ), $html );
eq( 'Preview changes never reach the live route', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Studio hours' );
$cleared             = $block['attrs'];
$cleared[ $heading ] = '';
$cleared[ $list ]    = array( 'Print', '' );
$html                = $rest(
	'POST',
	'block-renderer/' . $block['blockName'],
	array(
		'post_id'    => $id,
		'context'    => 'edit',
		'spEdit'     => 1,
		'attributes' => $cleared,
	)
)->get_data()['rendered'] ?? '';
check( 'Emptied text and a new list item keep their marks, so both can be typed into', 1 === preg_match( '~<h1>\x{2063}[^<]*\x{2062}\x{2064}</h1>~u', $html ) && 1 === preg_match( '~<p>\x{2063}[^<]*\x{2062}\x{2064}</p>~u', $html ), $html );
$initial = $read();
// REST also gives the text of the page's components, and its revision names that text.
$opened = array( '_rev' => $block['attrs']['_rev'] ?? null );
eq( 'PHP editors parsing the opened post get the revision of a copy without component text', array( is_string( $opened['_rev'] ), str_contains( (string) $opened['_rev'], '.' ), str_contains( $initial['_rev'], '.' ) ), array( true, false, true ) );
$save = static fn ( array $doc, array $copy ) => $rest(
	'POST',
	"sp-tsx-pages/$id",
	array(
		'content' => serialize_block( $doc ),
		'_rev'    => $copy['_rev'],
	)
);
$site->actAs( 'subscriber' );
eq( 'A revision token grants no write permission', $save( $block, $opened )->get_status(), 403 );
wp_set_current_user( $editor );
$invalid                   = $block;
$invalid['attrs'][ $link ] = "java\tscript:alert(1)";
eq( 'Unsafe protocols are rejected by the editor save', $save( $invalid, $opened )->get_status(), 422 );
$invalid                   = $block;
$invalid['attrs'][ $list ] = array();
eq( 'A list cannot lose its last typed item', $save( $invalid, $opened )->get_status(), 422 );
$invalid                       = $block;
$invalid['attrs']['_spSource'] = str_repeat( '0', 64 );
eq( 'A stale tab cannot replace the active source version', $save( $invalid, $opened )->get_status(), 422 );
$older = $block;
unset( $older['attrs'][ $link ] );
eq( 'A save that lost a field is refused, never filled in', $save( $older, $opened )->get_status(), 422 );
eq( 'A failed edit leaves the previous document intact', get_post( $id )->post_content, $original->post_content );
// Fail after core writes the private post, before wp_after_insert_post publishes its overrides.
$interrupt = static function ( WP_Post $post ) use ( $original ): void {
	check( 'The interruption hits an already changed post', get_post( $post->ID )->post_content !== $original->post_content );
	throw new RuntimeException( 'Interrupted after post update' );
};
add_action( 'rest_after_insert_sp_tsx_page', $interrupt );
$failed = $save( $block, $opened );
remove_action( 'rest_after_insert_sp_tsx_page', $interrupt );
eq( 'An interrupted write fails', $failed->get_status(), 500 );
eq( 'The interrupted post rolls back', get_post( $id )->post_content, $original->post_content );
eq( 'The interrupted save consumes no revision', $read()['_rev'], $initial['_rev'] );
eq( 'No interrupted heading goes live', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Studio hours' );
eq( 'No interrupted heading goes to sync', EditableTsx::changes()['records'], array() );
$save_result = $save( $block, $opened );
eq( 'Gutenberg can retry the same edit after rollback', $save_result->get_status(), 200 );
eq( 'A saved post remains readable by the previous runtime', array_keys( $stored_attrs( get_post( $id ) ) ), $legacy_keys );
eq( 'The saved text is live without a rebuild', EditableTsx::text( $route, $heading, 'Studio hours' ), $block['attrs'][ $heading ] );
$change = EditableTsx::changes()['records'][0] ?? array();
eq( 'Only the changed heading is sent to source sync', (array) ( $change['overrides'] ?? array() ), array( $heading => $block['attrs'][ $heading ] ) );
$revisions = wp_get_post_revisions( $id, array( 'order' => 'ASC' ) );
$before    = reset( $revisions );
eq( 'The initial page is retained as a revision', $before->post_content ?? null, $original->post_content );
// Keep two open copies from the first save, then undo the heading in the original editor.
$edited = $save_result->get_data();
check( 'The save response advances the editing revision', is_string( $edited['_rev'] ?? null ) && $edited['_rev'] !== $initial['_rev'] );
$attrs_in = static fn ( array $copy ): array => array_diff_key( parse_blocks( $copy['content']['raw'] )[0]['attrs'], array( '_rev' => true ) );
$reread   = $attrs_in( $read() );
eq( 'A save answers with what its own copy held, without component text', $attrs_in( $edited ), array_filter( $reread, static fn ( string $name ): bool => ! str_starts_with( $name, 'c_' ), ARRAY_FILTER_USE_KEY ) );
$second = $site->addUser( 'second-editor', 'editor' );
wp_set_current_user( $second );
$other = $read();
eq( 'The second editor can read the same document', $attrs_in( $other ), $reread );
wp_set_current_user( $editor );
$undo                      = parse_blocks( $edited['content']['raw'] )[0];
$undo['attrs'][ $heading ] = 'Studio hours';
eq( 'A fresh save can undo the heading', $save( $undo, $edited )->get_status(), 200 );
$stored    = get_post( $id )->post_content;
$paragraph = array_search( 'Visit on Saturday', $undo['attrs'], true );
$history   = array_keys( wp_get_post_revisions( $id ) );
foreach ( array(
	$editor => $edited,
	$second => $other,
) as $user => $copy ) {
	wp_set_current_user( $user );
	$stale                        = parse_blocks( $copy['content']['raw'] )[0];
	$stale['attrs'][ $paragraph ] = 'Visit on Sunday';
	$result                       = $save( $stale, $copy );
	eq( "Editor $user cannot restore a stale heading with a paragraph edit", $result->get_status(), 409 );
	eq( 'The conflict identifies the outdated document', $result->get_data()['code'] ?? null, 'sp_stale_revision' );
	check( 'The editor gets recovery instructions', str_contains( $result->get_data()['message'] ?? '', 'reload' ) );
	eq( 'No change to the stored document', get_post( $id )->post_content, $stored );
	eq( 'No new revision', array_keys( wp_get_post_revisions( $id ) ), $history );
	eq( 'The public heading stays reverted', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Studio hours' );
	eq( 'The public paragraph stays unchanged', EditableTsx::text( $route, $paragraph, 'Visit on Saturday' ), 'Visit on Saturday' );
	eq( 'Only the revert is pending for export', (array) EditableTsx::changes()['records'][0]['overrides'], array( $heading => 'Studio hours' ) );
}
$current                    = $read();
$fresh                      = parse_blocks( $current['content']['raw'] )[0];
$fresh['attrs'][ $heading ] = 'Weekend hours';
$content_only               = static fn ( array $doc ) => $rest( 'POST', "sp-tsx-pages/$id", array( 'content' => serialize_block( $doc ) ) );
eq( 'A stale content-only write also conflicts', $content_only( $stale )->get_status(), 409 );
$missing                    = $fresh;
unset( $missing['attrs']['_rev'] );
eq( 'A missing revision cannot bypass the guard', $content_only( $missing )->get_status(), 409 );
eq( 'Undo does not revive the initial revision token', $save( $fresh, $initial )->get_status(), 409 );
// A refused option update must not leave the private page ahead of visitors and sync.
$refuse = static fn ( $value, $option, $old ) => is_array( $value ) && ( $value['post'] ?? null ) === $id && isset( $value['overrides'] ) ? $old : $value;
add_filter( 'pre_update_option', $refuse, 10, 3 );
$failed = $content_only( $fresh );
remove_filter( 'pre_update_option', $refuse );
eq( 'A refused publication fails the save', $failed->get_status(), 500 );
eq( 'The publication failure is reported', $failed->get_data()['code'] ?? null, 'tsx_save_failed' );
eq( 'The failed publication leaves the post intact', get_post( $id )->post_content, $stored );
eq( 'The failed publication leaves history intact', array_keys( wp_get_post_revisions( $id ) ), $history );
eq( 'A stale copy cannot recover a failed publication', $content_only( $stale )->get_status(), 409 );
eq( 'The public heading stays reverted after the failure', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Studio hours' );
eq( 'The export stays reverted after the failure', (array) EditableTsx::changes()['records'][0]['overrides'], array( $heading => 'Studio hours' ) );
// A database write that updates no row must fail even though the writer has a local copy.
$miss   = static fn ( string $sql ) => str_starts_with( $sql, 'UPDATE' ) && str_contains( $sql, 'sp_journal_tsx_' ) ? $sql . ' AND 1=0' : $sql;
add_filter( 'query', $miss );
$failed = $content_only( $fresh );
remove_filter( 'query', $miss );
eq( 'A missed route update fails the save', $failed->get_data()['code'] ?? null, 'tsx_save_failed' );
eq( 'The failed update leaves the document retryable', $read()['content']['raw'], $current['content']['raw'] );
// A later failure must also roll back WordPress option caches and the request's rendered values.
$interrupt_response = static function () use ( $route, $heading ): void {
	eq( 'The response sees the edit in the transaction', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Weekend hours' );
	throw new RuntimeException( 'Interrupted after publishing overrides' );
};
add_filter( 'rest_prepare_sp_tsx_page', $interrupt_response, 20 );
$failed = $content_only( $fresh );
remove_filter( 'rest_prepare_sp_tsx_page', $interrupt_response, 20 );
eq( 'An interrupted response fails the save', $failed->get_status(), 500 );
eq( 'The reader gets the same document and revision', $read()['content']['raw'], $current['content']['raw'] );
eq( 'Rendering does not reuse the rolled-back heading', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Studio hours' );
eq( 'Sync does not reuse the rolled-back option', (array) EditableTsx::changes()['records'][0]['overrides'], array( $heading => 'Studio hours' ) );
eq( 'An existing content-only writer can save after reloading', $content_only( $fresh )->get_status(), 200 );
wp_set_current_user( $editor );
wp_restore_post_revision( $before->ID );
eq( 'Restoring the original revision also reverts an earlier sync', (array) ( EditableTsx::changes()['records'][0]['overrides'] ?? array() ), array( $heading => 'Studio hours' ) );

$restored = $read();
eq( 'Restoring a revision never revives its previous edit token', $save( $block, $opened )->get_status(), 409 );

// Core submits per-user autosaves without the post's extra REST fields.
$autosave = $rest( 'POST', "sp-tsx-pages/$id/autosaves", array( 'content' => serialize_block( $fresh ) ) );
eq( 'Gutenberg can keep a private autosave', $autosave->get_status(), 200 );
eq( 'An autosave does not advance the live revision', $read()['_rev'], $restored['_rev'] );
eq( 'Autosaves also keep the previous block format', array_keys( $stored_attrs( wp_get_post_autosave( $id, $editor ) ) ), $legacy_keys );

Purges::flush(); // Finish the earlier classic restore before the next REST request.

// Exercise the real job row and Action Scheduler delivery. No job runs in this fixture.
Env::isolate(
	array(
		'SP_GITHUB_REPOSITORY'     => 'example/studio',
		'SP_GITHUB_DISPATCH_TOKEN' => 'fixture-only',
		'SP_GITHUB_API_URL'        => 'https://github.invalid',
	)
);
$jobs                       = static fn () => $site->sql( 'SELECT id FROM {prefix}sp__jobs WHERE job = ?', array( GitDispatch::JOB ) );
$actions                    = static fn () => as_get_scheduled_actions(
	array(
		'hook'   => ActionSchedulerQueue::HOOK,
		'status' => 'pending',
	),
	'ids'
);
$original_actions           = $actions();
$retry                      = parse_blocks( $restored['content']['raw'] )[0];
$retry['attrs'][ $heading ] = 'Open on Mondays';
// The cache fixture writes through immediately after save(). Pause the REST request
// and render the public route in a different PHP process sharing only the site and cache.
$site->startServer();
$GLOBALS['wp_object_cache']->save();
$visitor = static function ( string $label, string $expected ) use ( $site ): void {
	$page = wpGet( $site->url() . '/studio/' );
	preg_match( '#<h1>(.*?)</h1>#s', $page['body'], $match );
	eq( $label, array( $page['status'], $match[1] ?? null ), array( 200, $expected ) );
};
$visitor( 'A visitor sees the last committed heading', 'Studio hours' );
$refuse_schedule = static function ( $pre, $at, $hook ) use ( $visitor, $route, $heading ) {
	if ( ActionSchedulerQueue::HOOK !== $hook ) {
		return $pre;
	}
	eq( 'The writer sees the unsaved override', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Open on Mondays' );
	$visitor( 'A warm cache hides the uncommitted heading before a refused enqueue', 'Studio hours' );
	wp_cache_delete( 'alloptions', 'options' );
	wp_load_alloptions();
	$visitor( 'Rebuilding the cache during the transaction keeps the previous heading', 'Studio hours' );
	eq( 'Sync in the writer still reads the pending override', (array) EditableTsx::changes()['records'][0]['overrides'], array( $heading => 'Open on Mondays' ) );

	return 0;
};
add_filter( 'pre_as_schedule_single_action', $refuse_schedule, 10, 3 );
$failed = $content_only( $retry );
remove_filter( 'pre_as_schedule_single_action', $refuse_schedule );
$visitor( 'A visitor still sees the previous heading after rollback', 'Studio hours' );
eq( 'A refused sync delivery fails the save', $failed->get_status(), 500 );
eq( 'Scheduling failure keeps the same document and token', $read()['content']['raw'], $restored['content']['raw'] );
eq( 'Scheduling failure leaves the live heading unchanged', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Studio hours' );
eq( 'Scheduling failure leaves the export unchanged', (array) EditableTsx::changes()['records'][0]['overrides'], array( $heading => 'Studio hours' ) );
eq( 'No job or delivery survived the failed save', array( $jobs(), $actions() ), array( array(), $original_actions ) );
$during_save = static function ( $response ) use ( $visitor ) {
	$visitor( 'A visitor sees the previous heading until commit', 'Studio hours' );
	wp_cache_delete( 'alloptions', 'options' );
	$visitor( 'A cold cache hides the uncommitted heading', 'Studio hours' );

	return $response;
};
add_filter( 'rest_prepare_sp_tsx_page', $during_save, 20 );
$result = $content_only( $retry );
remove_filter( 'rest_prepare_sp_tsx_page', $during_save, 20 );
eq( 'The same edit remains retryable', $result->get_status(), 200 );
$visitor( 'The new heading becomes visible on commit', 'Open on Mondays' );
$queued = $jobs();
eq( 'The successful retry commits a dispatch job', count( $queued ), 1 );
eq( 'A successful retry consumes its token', $content_only( $retry )->get_status(), 409 );

$next                      = parse_blocks( $read()['content']['raw'] )[0];
$next['attrs'][ $heading ] = 'Open on Tuesdays';
// Model two blogs with the same app, route and post ID. The single-site harness
// needs separate tables and a cache that survives switching back to the first blog.
require_once ABSPATH . WPINC . '/ms-blogs.php';
require_once ABSPATH . 'wp-admin/includes/schema.php';
$key                                 = 'sp_journal_tsx_' . hash( 'sha256', $route );
$other_blog                          = get_option( $key );
$other_blog['save']                  = wp_generate_uuid4();
$other_blog['overrides'][ $heading ] = 'Other studio';
$writer_blog                         = get_current_blog_id();
$caches                              = array(
	$writer_blog => $GLOBALS['wp_object_cache'],
	2            => new WP_Object_Cache(),
);
$use_blog                            = static function ( int $blog ) use ( $caches, $site, $route, $heading ): void {
	global $wpdb, $wp_object_cache;
	$wp_object_cache = $caches[ $blog ];
	if ( 2 === $blog ) {
		$wpdb->options  = $wpdb->base_prefix . '2_options';
		$wpdb->posts    = $wpdb->base_prefix . '2_posts';
		$wpdb->postmeta = $wpdb->base_prefix . '2_postmeta';
		// A plugin may render while the commit callback switches blogs to evict options.
		if ( ! $site->connection()->inTransaction() && wp_cache_get( 'alloptions', 'options' ) ) {
			EditableTsx::text( $route, $heading, 'Studio hours' );
		}
	}
};
add_action( 'switch_blog', $use_blog, PHP_INT_MIN );
switch_to_blog( 2 );
try {
	foreach ( explode( ';', wp_get_db_schema( 'blog' ) ) as $ddl ) {
		if ( preg_match( '/CREATE TABLE \w+_2_(options|posts|postmeta) /', $ddl ) ) {
			$site->exec( $ddl );
		}
	}
	$site->exec( "INSERT INTO {prefix}2_options (option_name, option_value, autoload) VALUES (?, ?, 'on')", array( $key, maybe_serialize( $other_blog ) ) );
	$site->exec( 'INSERT INTO {prefix}2_posts SELECT * FROM {prefix}posts WHERE ID = ?', array( $id ) );
	$site->exec( 'INSERT INTO {prefix}2_postmeta SELECT * FROM {prefix}postmeta WHERE post_id = ?', array( $id ) );
	$site->exec( 'UPDATE {prefix}2_posts SET post_content = ? WHERE ID = ?', array( str_replace( 'Studio hours', 'Other studio', $original->post_content ), $id ) );
} finally {
	restore_current_blog();
}
$visit_blog  = static function ( string $expected, bool $write = false ) use ( $key, $route, $heading, $original, $id, $site ): void {
	switch_to_blog( 2 );
	try {
		eq( 'An unopened route stays absent on the second blog', apply_filters( 'pre_cache_alloptions', array() ), array() );
		$options = wp_load_alloptions();
		eq( 'The second blog caches its own option', maybe_unserialize( $options[ $key ] )['overrides'][ $heading ], $expected );
		eq( 'The second blog reads its own option', get_option( $key )['overrides'][ $heading ], $expected );
		eq( 'The second blog renders its own heading', EditableTsx::text( $route, $heading, 'Studio hours' ), $expected );
		eq( 'An identical block on another blog has no open editor revision', parse_blocks( $original->post_content )[0]['attrs']['_rev'] ?? null, null );
		$stored = $site->scalar( 'SELECT option_value FROM {prefix}2_options WHERE option_name = ?', array( $key ) );
		eq( 'The second blog stored the expected override', maybe_unserialize( $stored )['overrides'][ $heading ], $expected );
		$content = $site->scalar( 'SELECT post_content FROM {prefix}2_posts WHERE ID = ?', array( $id ) );
		eq( 'The second blog stored the expected document', parse_blocks( $content )[0]['attrs'][ $heading ], $expected );
		$doc = parse_blocks( get_post( $id )->post_content )[0];
		eq( 'The second blog reads its own private post', $doc['attrs'][ $heading ], $expected );
		if ( $write ) {
			$doc['attrs'][ $heading ] = 'Updated studio';
			$update                   = array(
				'ID'           => $id,
				'post_content' => serialize_block( $doc ),
			);
			eq( 'WordPress saves a second blog in the same transaction', wp_update_post( wp_slash( $update ), true ), $id );
			eq( 'The second blog reads its pending post', get_post( $id )->post_content, $update['post_content'] );
			eq( 'The second blog sees its pending override', get_option( $key )['overrides'][ $heading ], 'Updated studio' );
			eq( 'The second blog renders its pending override', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Updated studio' );
			eq( 'Its warm cache still holds the committed heading', maybe_unserialize( wp_cache_get( 'alloptions', 'options' )[ $key ] )['overrides'][ $heading ], $expected );
		}
	} finally {
		restore_current_blog();
	}
};
$switch_blog = static function () use ( $visit_blog, $route, $heading, $key ): void {
	if ( 2 === get_current_blog_id() ) {
		return;
	}
	eq( 'The writer renders its pending edit before switching blogs', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Open on Tuesdays' );
	$visit_blog( 'Other studio', true );
	eq( 'The restored blog reads its pending option', get_option( $key )['overrides'][ $heading ], 'Open on Tuesdays' );
	eq( 'The restored blog still renders the pending edit', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Open on Tuesdays' );
};
$after_save  = static function ( string $expected, string $other ) use ( $visit_blog, $key, $route, $heading, $writer_blog ): void {
	eq( 'Cleanup restores the writer without a pending blog switch', array( get_current_blog_id(), ms_is_switched() ), array( $writer_blog, false ) );
	eq( 'Cache refills no longer inject the previous option', apply_filters( 'pre_cache_alloptions', array() ), array() );
	eq( 'Option reads no longer substitute the pending edit', apply_filters( "option_{$key}", null, $key ), null );
	$visit_blog( $other );
	eq( 'Returning to the writer renders the committed heading', EditableTsx::text( $route, $heading, 'Studio hours' ), $expected );
};
add_action( "update_option_{$key}", $switch_blog );

// WordPress has already updated the private post by the time these hooks run.
// Only the nested write fails. The outer editor must be able to retry the same copy.
foreach ( array( 'veto', 'throw', 'before overrides' ) as $failure ) {
	$hook           = 'before overrides' === $failure ? 'save_post_sp_tsx_page' : 'pre_update_option';
	$pending        = null;
	$interrupt_blog = static function ( $value, $option, $old ) use ( $failure, $key, $id, $heading, $refuse, &$pending ) {
		if ( 2 !== get_current_blog_id() || ( 'before overrides' !== $failure && $key !== $option ) ) {
			return $value;
		}
		$pending = parse_blocks( get_post( $id )->post_content )[0]['attrs'][ $heading ];
		if ( 'veto' === $failure ) {
			return $refuse( $value, $option, $old );
		}
		throw new RuntimeException( 'Interrupted nested save' );
	};
	add_filter( $hook, $interrupt_blog, 10, 3 );
	$failed = $content_only( $next );
	remove_filter( $hook, $interrupt_blog );
	eq( "The second blog cached the pending document before the failure ($failure)", $pending, 'Updated studio' );
	eq( "Nested failure ($failure) aborts the outer save", $failed->get_status(), 500 );
	if ( 'veto' === $failure ) {
		eq( 'The nested veto reports the refused publication', $failed->get_data()['code'] ?? null, 'tsx_save_failed' );
	}
	eq( "Nested failure ($failure) keeps the editor revision", $read()['_rev'], $next['attrs']['_rev'] );
	$after_save( 'Open on Mondays', 'Other studio' );
}
$updates = did_action( "update_option_{$key}" );

// A failed response must keep the previous non-default override visible to other requests.
$fail_response = static function () use ( $visitor ): void {
	wp_cache_delete( 'alloptions', 'options' );
	wp_load_alloptions();
	$visitor( 'A cache refill retains the previously committed edit', 'Open on Mondays' );
	throw new RuntimeException( 'Interrupted before commit' );
};
// A cache hook throwing after invalidation must not strand the writer on the
// second blog or prevent later rollback callbacks from resetting the purge.
$fail_cleanup = static function ( int $post_id ) use ( $site, $id, $key, $route, $heading ): void {
	if ( $id === $post_id && 2 === get_current_blog_id() && ! $site->connection()->inTransaction() ) {
		eq( 'Rollback hooks see the committed option', get_option( $key )['overrides'][ $heading ], 'Other studio' );
		eq( 'Rollback hooks render the committed heading', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Other studio' );
		throw new RuntimeException( 'Interrupted after clearing the second post' );
	}
};
add_action( 'clean_post_cache', $fail_cleanup );
add_filter( 'rest_prepare_sp_tsx_page', $fail_response, 20 );
$failed = $content_only( $next );
remove_filter( 'rest_prepare_sp_tsx_page', $fail_response, 20 );
remove_action( 'clean_post_cache', $fail_cleanup );
eq( 'The interrupted response rolls back the second edit', $failed->get_status(), 500 );
check( 'The failed rollback cleanup is logged', str_contains( $site->debugLog(), "TSX page $id rolled back but cache cleanup failed" ) );
eq( 'The option hook ran before rollback', did_action( "update_option_{$key}" ), $updates + 2 );
$after_save( 'Open on Mondays', 'Other studio' );
$visitor( 'The previous edit remains visible after rollback', 'Open on Mondays' );

// A host cache purge runs after commit. Its failure must not make Gutenberg retry a saved edit.
$purged     = array();
$fail_purge = static function ( array $urls ) use ( &$purged, $site ): void {
	$purged = $urls;
	eq( 'The host purge runs after commit', $site->connection()->inTransaction(), false );
	throw new RuntimeException( 'Host purge failed' );
};
add_action( 'sp_purge_urls', $fail_purge );
$committed = $content_only( $next );
remove_action( "update_option_{$key}", $switch_blog );
remove_action( 'sp_purge_urls', $fail_purge );
eq( 'A failed purge does not fail a committed save', $committed->get_status(), 200 );
eq( 'The option hook ran again before commit', did_action( "update_option_{$key}" ), $updates + 4 );
$after_save( 'Open on Tuesdays', 'Updated studio' );
remove_action( 'switch_blog', $use_blog, PHP_INT_MIN );
check( 'The failed purge included the edited route', in_array( '/studio/', $purged, true ), $purged );
check( 'The post-commit failure is logged', str_contains( $site->debugLog(), "TSX page $id committed but a callback failed" ) );
eq( 'Gutenberg receives the committed revision', $committed->get_data()['_rev'] ?? null, $read()['_rev'] );
$visitor( 'The next committed heading reaches the public page', 'Open on Tuesdays' );
eq( 'The committed heading is live', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Open on Tuesdays' );
eq( 'The committed heading is exported', (array) EditableTsx::changes()['records'][0]['overrides'], array( $heading => 'Open on Tuesdays' ) );
eq( 'The retry and subsequent edit share one dispatch job', $jobs(), $queued );
$deliveries = array_values( array_diff( $actions(), $original_actions ) );
eq( 'The dispatch has one scheduled delivery', count( $deliveries ), 1 );
if ( $deliveries && $queued ) {
	eq( 'The delivery points to the committed job', ActionScheduler::store()->fetch_action( $deliveries[0] )->get_args()['id'], $queued[0]['id'] );
}

// A cache hook that throws once the edit is committed must not report the save as failed, or leave
// the filters that hid the pending edit in place.
$settled                    = static function ( string $label, string $expected ) use ( $key, $route, $heading, $visitor ): void {
	eq( "$label: cache refills use the stored options", apply_filters( 'pre_cache_alloptions', array() ), array() );
	eq( "$label: option reads use the stored value", apply_filters( "option_{$key}", null, $key ), null );
	eq( "$label: the writer renders the committed heading", EditableTsx::text( $route, $heading, 'Studio hours' ), $expected );
	$visitor( "$label: so does a visitor", $expected );
};
$stamp                      = static function ( string $group ) use ( $site ): void {
	if ( 'posts' === $group && ! $site->connection()->inTransaction() ) {
		throw new RuntimeException( 'Cache stamp failed' );
	}
};
$copy                       = parse_blocks( $read()['content']['raw'] )[0];
$copy['attrs'][ $heading ]  = 'Open on Wednesdays';
add_action( 'wp_cache_set_last_changed', $stamp );
$committed = $content_only( $copy );
remove_action( 'wp_cache_set_last_changed', $stamp );
eq( 'A cache hook failing after commit does not fail the save', $committed->get_status(), 200 );
$settled( 'After that commit', 'Open on Wednesdays' );

// The same on the way back: the refusal is what the editor is told, and the next save works.
$refusal                    = static fn () => throw new \SpacePress\HttpError( 409, 'refused_by_plugin', 'Not today' );
$clean                      = static function () use ( $site ): void {
	if ( ! $site->connection()->inTransaction() ) {
		throw new RuntimeException( 'Cache cleanup failed' );
	}
};
$copy                       = parse_blocks( $read()['content']['raw'] )[0];
$copy['attrs'][ $heading ]  = 'Open on Thursdays';
add_filter( 'rest_prepare_sp_tsx_page', $refusal, 20 );
add_action( 'clean_post_cache', $clean );
$failed = $content_only( $copy );
remove_action( 'clean_post_cache', $clean );
remove_filter( 'rest_prepare_sp_tsx_page', $refusal, 20 );
eq( 'A cache hook failing during rollback keeps the original refusal', array( $failed->get_status(), $failed->get_data()['code'] ?? null ), array( 409, 'refused_by_plugin' ) );
$settled( 'After that rollback', 'Open on Wednesdays' );
eq( 'The refused edit can be saved again', $content_only( $copy )->get_status(), 200 );
$settled( 'After the retry', 'Open on Thursdays' );
Env::isolate( array() );

wp_set_current_user( $editor );
// The compiler recognized these two props after documents without them were stored.
[ $visit, $status ] = $added;
$current            = $read();
$open               = parse_blocks( $current['content']['raw'] )[0];
eq( 'An opened document has every field at its value in the code', array( $open['attrs'][ $visit ] ?? null, $open['attrs'][ $status ] ?? null ), array( '/visit', 'Open' ) );
eq( 'Reading never writes them', array_keys( $stored_attrs( get_post( $id ) ) ), $legacy_keys );
$open['attrs'][ $heading ] .= '.';
eq( 'An ordinary save succeeds', $save( $open, $current )->get_status(), 200 );
eq( 'It leaves a document the earlier build can read and save', array_keys( $stored_attrs( get_post( $id ) ) ), $legacy_keys );
$preview_of = static fn ( array $attrs ): string => $rest(
	'POST',
	'block-renderer/' . $open['blockName'],
	array(
		'post_id'    => $id,
		'context'    => 'edit',
		'spEdit'     => 1,
		'attributes' => $attrs,
	)
)->get_data()['rendered'] ?? '';
$shown = $preview_of( $open['attrs'] );
$public = \SpacePress\Content\Blocks::unmark( $shown );
check( 'A prop used as a key or in a test previews as in public', str_contains( $public, '<a href="/visit">*</a>' ) && str_contains( $public, '<i>On sale</i>' ), $public );
check( 'The rest stays editable, also next to them', 1 === preg_match( '~<h1>\x{2063}~u', $shown ) && 1 === preg_match( '~<a href="/visit\x{2063}[^"<]*">\*</a><i>\x{2063}~u', $shown ), $shown );
// The autosave above turned off core's own revisions for the rest of this process.
$older                   = get_post( _wp_put_post_revision( $id ) );
$current                 = $read();
$open['attrs'][ $visit ] = '/book';
$broken                     = $open;
$broken['attrs'][ $status ] = 'Missing';
$refused                    = $save( $broken, $current );
eq( 'A value that breaks the page is refused', array( $refused->get_status(), EditableTsx::attr( $route, $status, 'Open' ) ), array( 422, 'Open' ) );
eq( 'A new prop can be edited', $save( $open, $current )->get_status(), 200 );
eq( 'Only then is it stored', $stored_attrs( get_post( $id ) )[ $visit ] ?? null, '/book' );
eq( 'And published', EditableTsx::attr( $route, $visit, '/visit' ), '/book' );
$reverted                    = $open;
$reverted['attrs'][ $visit ] = '/visit';
eq( 'Typing the original value back is saved', array( $save( $reverted, $read() )->get_status(), EditableTsx::attr( $route, $visit, '/visit' ) ), array( 200, '/visit' ) );
eq( 'And the edit can be made again', array( $save( $open, $read() )->get_status(), EditableTsx::attr( $route, $visit, '/visit' ) ), array( 200, '/book' ) );
$lost    = $open;
$current = $read();
unset( $lost['attrs'][ $visit ] );
eq( 'A REST save that lost it is refused', $save( $lost, $current )->get_status(), 422 );
wp_update_post( wp_slash( array( 'ID' => $id, 'post_content' => str_replace( '"' . $heading . '":"', '"' . $heading . '":"Lost ', serialize_block( $lost ) ) ) ) );
eq( 'A PHP save that lost it changes nothing', array( EditableTsx::attr( $route, $visit, '/visit' ), $stored_attrs( get_post( $id ) )[ $visit ] ?? null ), array( '/book', '/book' ) );
$copy  = $rest( 'GET', "sp-tsx-pages/$id/revisions/$older->ID", array( 'context' => 'edit' ) )->get_data();
eq( 'A revision from before the edit restores through Gutenberg', $save( parse_blocks( $copy['content']['raw'] )[0], $read() )->get_status(), 200 );
eq( 'With the value it had', EditableTsx::attr( $route, $visit, '/visit' ), '/visit' );
eq( 'Edit it again', $save( $open, $read() )->get_status(), 200 );
wp_restore_post_revision( $older->ID );
eq( 'The classic restore gives the same value', EditableTsx::attr( $route, $visit, '/visit' ), '/visit' );
eq( 'A tab that is stale and lacks a field is told to reload', $save( $lost, $current )->get_status(), 409 );
// The edit was synced into the code and published: the next build has it as the value in the code.
$synced                       = $open;
$synced['attrs']['_spSource'] = str_repeat( 'e', 64 );
$synced['attrs'][ $visit ]    = '/visit';
unset( $synced['attrs']['_rev'] );
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_content' => serialize_block( $synced ) ), array( 'ID' => $id ) );
clean_post_cache( $id );
update_option(
	$key,
	array(
		'post'       => $id,
		'save'       => wp_generate_uuid4(),
		'sourceHash' => str_repeat( 'e', 64 ),
		'overrides'  => array( $visit => '/visit' ),
	),
	true
);
// A real build has a new source hash, so no revision equals the refreshed document.
foreach ( wp_get_post_revisions( $id ) as $revision ) {
	wp_delete_post_revision( $revision->ID );
}
eq( 'The published page opens again', EditableTsx::ensure_post( $route ), $id );
$current = $read();
eq( 'With a revision to save against', is_string( $current['_rev'] ?? null ), true );
$open                      = parse_blocks( $current['content']['raw'] )[0];
$open['attrs'][ $heading ] = 'After the next build';
eq( 'And it still saves', array( $save( $open, $current )->get_status(), EditableTsx::text( $route, $heading, 'Studio hours' ) ), array( 200, 'After the next build' ) );

// A page that shortens an older prop and depends on something a plugin supplies.
$short      = AppRouter::instance()->editable_tsx_route( \SpacePress\Wp\Address::of( '/short/' ) );
$short_id   = EditableTsx::ensure_post( $short );
$short_read = static fn () => $rest( 'GET', "sp-tsx-pages/$short_id", array( 'context' => 'edit' ) )->get_data();
$short_copy = $short_read();
$short_doc  = parse_blocks( $short_copy['content']['raw'] )[0];
$shown      = $rest(
	'POST',
	'block-renderer/' . $short_doc['blockName'],
	array(
		'post_id'    => $short_id,
		'context'    => 'edit',
		'spEdit'     => 1,
		'attributes' => $short_doc['attrs'],
	)
)->get_data()['rendered'] ?? '';
check( 'Shortening one prop leaves the others editable in place', 1 === preg_match( '~<b>\x{2063}~u', $shown ), $shown );
$fails = 1;
$flaky = static function () use ( &$fails ): string {
	echo 'stray output';
	if ( $fails-- > 0 ) {
		throw new RuntimeException( 'Service unavailable' );
	}
	return '';
};
add_filter( 'pre_option_journal_short', $flaky );
$short_doc['attrs']['short__note_label_1'] = 'Changed';
ob_start();
$answer = $rest(
	'POST',
	"sp-tsx-pages/$short_id",
	array(
		'content' => serialize_block( $short_doc ),
		'_rev'    => $short_copy['_rev'],
	)
);
$printed = ob_get_clean();
remove_filter( 'pre_option_journal_short', $flaky );
eq( 'A failure that passes does not refuse a valid save', array( $answer->get_status(), EditableTsx::attr( $short, 'short__note_label_1', 'Note' ) ), array( 200, 'Changed' ) );
eq( 'Nothing the page prints reaches the response', $printed, '' );
