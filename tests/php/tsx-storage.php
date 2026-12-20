<?php

declare(strict_types=1);

use SpacePress\Env;
use SpacePress\Sync\GitDispatch;
use SpacePress\Wp\AppRouter;
use SpacePress\Wp\EditableTsx;
use SpacePress\Wp\Editing;
use SpacePress\Wp\Jobs\ActionSchedulerQueue;
use SpacePress\Wp\Purges;

$route = AppRouter::instance()->editable_tsx_route( '/studio/' );
$id    = EditableTsx::ensure_post( $route );
eq( 'Reopening a React page reuses its private revision history', EditableTsx::ensure_post( $route ), $id );
eq( 'The current record points to the React page', Editing::describe( '/studio/' )['current']['id'] ?? null, $id );
eq( 'Opening the editor produces no edits to sync', EditableTsx::changes()['records'], array() );
$original = get_post( $id );
eq( 'No new public WP page', array( $original->post_type, $original->post_status ), array( EditableTsx::POST_TYPE, 'private' ) );
$block        = parse_blocks( $original->post_content )[0];
$stored_attrs = static fn ( WP_Post $post ) => ( new WP_Block_Parser() )->parse( $post->post_content )[0]['attrs'];
$legacy_keys  = array_merge( array( '_spSource' ), array_keys( EditableTsx::blocks()[ $block['blockName'] ]['fields'] ) );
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
$initial = $read();
eq( 'PHP editors parsing the opened post get the same revision as REST readers', $block['attrs']['_rev'] ?? null, $initial['_rev'] );
$save = static fn ( array $doc, array $copy ) => $rest(
	'POST',
	"sp-tsx-pages/$id",
	array(
		'content' => serialize_block( $doc ),
		'_rev'    => $copy['_rev'],
	)
);
$site->actAs( 'subscriber' );
eq( 'A revision token grants no write permission', $save( $block, $initial )->get_status(), 403 );
wp_set_current_user( $editor );
$invalid                   = $block;
$invalid['attrs'][ $link ] = "java\tscript:alert(1)";
eq( 'Unsafe protocols are rejected by the editor save', $save( $invalid, $initial )->get_status(), 422 );
$invalid                   = $block;
$invalid['attrs'][ $list ] = array();
eq( 'A list cannot lose its last typed item', $save( $invalid, $initial )->get_status(), 422 );
$invalid                       = $block;
$invalid['attrs']['_spSource'] = str_repeat( '0', 64 );
eq( 'A stale tab cannot replace the active source version', $save( $invalid, $initial )->get_status(), 422 );
eq( 'A failed edit leaves the previous document intact', get_post( $id )->post_content, $original->post_content );
// Fail after core writes the private post, before wp_after_insert_post publishes its overrides.
$interrupt = static function ( WP_Post $post ) use ( $original ): void {
	check( 'The interruption hits an already changed post', get_post( $post->ID )->post_content !== $original->post_content );
	throw new RuntimeException( 'Interrupted after post update' );
};
add_action( 'rest_after_insert_sp_tsx_page', $interrupt );
$failed = $save( $block, $initial );
remove_action( 'rest_after_insert_sp_tsx_page', $interrupt );
eq( 'An interrupted write fails', $failed->get_status(), 500 );
eq( 'The interrupted post rolls back', get_post( $id )->post_content, $original->post_content );
eq( 'The interrupted save consumes no revision', $read()['_rev'], $initial['_rev'] );
eq( 'No interrupted heading goes live', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Studio hours' );
eq( 'No interrupted heading goes to sync', EditableTsx::changes()['records'], array() );
$save_result = $save( $block, $initial );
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
$second = $site->addUser( 'second-editor', 'editor' );
wp_set_current_user( $second );
$other = $read();
eq( 'The second editor can read the same document', $other['content']['raw'], $edited['content']['raw'] );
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
eq( 'Restoring a revision never revives its previous edit token', $save( $block, $initial )->get_status(), 409 );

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
// A plugin can switch blogs while WordPress prepares a save response. The single-site
// fixture needs a separate options table and object cache for the second blog.
require_once ABSPATH . WPINC . '/ms-blogs.php';
$key                                 = 'sp_journal_tsx_' . hash( 'sha256', $route );
$other_blog                          = get_option( $key );
$other_blog['save']                  = wp_generate_uuid4();
$other_blog['overrides'][ $heading ] = 'Other studio';
$site->exec( 'CREATE TABLE {prefix}2_options (option_name varchar(191) PRIMARY KEY, option_value longtext, autoload varchar(20))' );
$site->exec( "INSERT INTO {prefix}2_options (option_name, option_value, autoload) VALUES (?, ?, 'on')", array( $key, maybe_serialize( $other_blog ) ) );
$visit_blog  = static function () use ( $key, $route, $heading, $original ): void {
	global $wpdb, $wp_object_cache;
	$cache = $wp_object_cache;
	switch_to_blog( 2 );
	try {
		$wp_object_cache = new WP_Object_Cache();
		$wpdb->options   = $wpdb->base_prefix . '2_options';
		eq( 'An unopened route stays absent on the second blog', apply_filters( 'pre_cache_alloptions', array() ), array() );
		$options = wp_load_alloptions();
		eq( 'A cold cache on the second blog contains its own option', maybe_unserialize( $options[ $key ] )['overrides'][ $heading ], 'Other studio' );
		eq( 'The second blog reads its own option', get_option( $key )['overrides'][ $heading ], 'Other studio' );
		eq( 'The second blog renders its own heading', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Other studio' );
		eq( 'An identical block on another blog has no open editor revision', parse_blocks( $original->post_content )[0]['attrs']['_rev'] ?? null, null );
	} finally {
		$wp_object_cache = $cache;
		restore_current_blog();
	}
};
$switch_blog = static function () use ( $visit_blog, $route, $heading, $key ): void {
	eq( 'The writer renders its pending edit before switching blogs', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Open on Tuesdays' );
	$visit_blog();
	eq( 'The restored blog reads its pending option', get_option( $key )['overrides'][ $heading ], 'Open on Tuesdays' );
	eq( 'The restored blog still renders the pending edit', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Open on Tuesdays' );
};
$after_save  = static function ( string $expected ) use ( $visit_blog, $key, $route, $heading ): void {
	eq( 'Cache refills no longer inject the previous option', apply_filters( 'pre_cache_alloptions', array() ), array() );
	eq( 'Option reads no longer substitute the pending edit', apply_filters( "option_{$key}", null, $key ), null );
	$visit_blog();
	eq( 'Returning to the writer renders the committed heading', EditableTsx::text( $route, $heading, 'Studio hours' ), $expected );
};
$updates     = did_action( "update_option_{$key}" );
add_action( "update_option_{$key}", $switch_blog );

// A failed response must keep the previous non-default override visible to other requests.
$fail_response = static function () use ( $visitor ): void {
	wp_cache_delete( 'alloptions', 'options' );
	wp_load_alloptions();
	$visitor( 'A cache refill retains the previously committed edit', 'Open on Mondays' );
	throw new RuntimeException( 'Interrupted before commit' );
};
add_filter( 'rest_prepare_sp_tsx_page', $fail_response, 20 );
$failed = $content_only( $next );
remove_filter( 'rest_prepare_sp_tsx_page', $fail_response, 20 );
eq( 'The interrupted response rolls back the second edit', $failed->get_status(), 500 );
eq( 'The option hook ran before rollback', did_action( "update_option_{$key}" ), $updates + 1 );
$after_save( 'Open on Mondays' );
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
eq( 'The option hook ran again before commit', did_action( "update_option_{$key}" ), $updates + 2 );
$after_save( 'Open on Tuesdays' );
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
Env::isolate( array() );
