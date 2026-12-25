<?php

declare(strict_types=1);

/*
 * Changes to several pages held in one review: who may hold, see and publish them, and that publishing
 * makes every save or none. The app is tests/fixtures/component-text, built by tests/app_router.rs.
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

use SpacePress\Wp\AppRouter;
use SpacePress\Wp\EditableTsx;
use SpacePress\Wp\Purges;

$admin = var_export( dirname( __DIR__, 2 ) . '/runtime/admin/lib/', true ); // phpcs:ignore WordPress.PHP.DevelopmentFunctions.error_log_var_export -- Writes a path into the fixture.
$site  = wpSite(
	'page-reviews',
	array(
		'wpContent'   => $argv[1],
		'objectCache' => true,
		'muPlugins'   => array(
			'host'    => "<?php add_action( 'sp_purge_urls', static function ( array \$paths ): void { \$GLOBALS['test_purges'][] = \$paths; } ); \$GLOBALS['SPACEFAST_SPACEPRESS_CONTEXT']['version_id'] = get_option( 'test_version', 'build-A' );",
			'reviews' => "<?php add_action( 'plugins_loaded', static function (): void { require_once $admin . 'inplace.php'; require_once $admin . 'reviews.php'; }, 5 );",
		),
	)
);
$rest = static function ( string $method, string $path, array $params = array() ): WP_REST_Response {
	$request = new WP_REST_Request( $method, $path );
	'GET' === $method ? $request->set_query_params( $params ) : $request->set_body_params( $params );
	return rest_do_request( $request );
};
$told = static fn ( WP_REST_Response $answer ): array => array( $answer->get_status(), $answer->get_data()['code'] ?? null );
$mine = '/spacepress-admin/v1/reviews';
/** Shares saves as the editor does, and answers the review's ID. */
$share = static function ( array $saves ) use ( $rest, $mine ): int { // WordPress has globals of its own named $id, $page and $pages.
	$june = $rest( 'POST', $mine, array( 'title' => 'June' ) )->get_data()['id'];
	foreach ( $saves as [ $path, $params ] ) {
		$held = $rest( 'POST', $path, $params + array( 'sp_review' => $june ) );
		check( 'A save is held', 200 === $held->get_status() && true === $held->get_data()['held'], $held->get_data() );
	}
	eq( 'The review is sealed', $rest( 'POST', "$mine/$june/seal", array( 'count' => count( $saves ) ) )->get_status(), 200 );
	return $june;
};
$make = static fn ( string $title, string $text ): int => wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => $title, 'post_content' => $text ) );
$body = static fn ( int $june ): string => get_post( $june )->post_content;

// Someone who edits pages without the right to write any HTML, as on a network or by a plugin.
get_role( 'editor' )->remove_cap( 'unfiltered_html' );
$site->actAs( 'admin' );
$ferry = $make( 'Ferry', '<p>Two boats</p>' );
$tides = $make( 'Tides', '<p>Low at noon</p>' );
$site->actAs( 'editor' );
$home  = EditableTsx::ensure_post( AppRouter::instance()->editable_tsx_route( '/' ) );
$read  = static fn (): array => $rest( 'GET', "/wp/v2/sp-tsx-pages/$home", array( 'context' => 'edit' ) )->get_data();
$given = $read();
$banner = array_values( array_filter( $given['tsxShared'], static fn ( array $shared ): bool => 'Closing banner' === $shared['title']['raw'] ) )[0];
$field  = array_key_first( array_filter( $given['tsxFields'], static fn ( array $field ): bool => ( $field['record'] ?? null ) === $banner['id'] && 'Heading' === $field['label'] ) );
$shared = static fn ( string $text ): array => array( '/wp/v2/sp-tsx-text/' . $banner['id'], array( $field => $text, '_rev' => $banner['_rev'], 'sp_page' => $home ) );
$site->startServer();
$GLOBALS['wp_object_cache']->save(); // from here both processes share every write
$url     = $site->url();
$visitor = static fn ( string $path ): string => wpGet( $url . $path )['body'];

// Holding.
$purges = static function (): array {
	Purges::flush();
	$found                  = array_merge( array(), ...( $GLOBALS['test_purges'] ?? array() ) );
	$GLOBALS['test_purges'] = array();
	return $found;
};
$purges();
$june = $share( array( array( "/wp/v2/pages/$ferry", array( 'content' => '<p>Three boats</p><script>steal()</script>' ) ), array( "/wp/v2/pages/$tides", array( 'title' => 'Tide times' ) ), $shared( 'See you there' ) ) );
eq( 'Holding a save makes none of it', array( $body( $ferry ), get_post( $tides )->post_title, $purges() ), array( '<p>Two boats</p>', 'Tides', array() ) );
check( 'Visitors still see the saved pages', str_contains( $visitor( '/ferry/' ), 'Two boats' ) && str_contains( $visitor( '/' ), 'Closing words' ) );
$view = $rest( 'GET', "$mine/$june" )->get_data();
eq( 'It tells what would change', array_column( $view['items'], 'changes' ), array( array( array( 'before' => 'Two boats', 'after' => 'Three boats' ) ), array( array( 'before' => 'Tides', 'after' => 'Tide times' ) ), array( array( 'before' => 'Closing words', 'after' => 'See you there' ) ) ) );
eq( 'And names shared content', array( $view['items'][2]['title'], $view['items'][2]['shared'], $view['state'] ), array( 'Closing banner', true, 'ready' ) );
eq( 'And tells where else it shows', $view['items'][2]['where'], array( 'pages' => array( '/built/', '/plain/', '/story/' ), 'more' => true ) );
eq( 'A page of its own has no such place', $view['items'][0]['where'], null );
eq( 'Nothing is added to a sealed review', $told( $rest( 'POST', "/wp/v2/pages/$ferry", array( 'content' => 'Later', 'sp_review' => $june ) ) ), array( 409, 'review_closed' ) );
$open = $rest( 'POST', $mine )->get_data()['id'];
eq( 'A setting of a page is not held, nor saved', array( $told( $rest( 'POST', "/wp/v2/pages/$ferry", array( 'slug' => 'boats', 'sp_review' => $open ) ) ), get_post( $ferry )->post_name ), array( array( 422, 'review_unsupported' ), 'ferry' ) );
eq( 'Nor another kind of record', array( $told( $rest( 'POST', '/wp/v2/settings', array( 'title' => 'Mine', 'sp_review' => $open ) ) )[0] >= 400, get_option( 'blogname' ) !== 'Mine' ), array( true, true ) );
eq( 'A review with changes missing is not sealed', $told( $rest( 'POST', "$mine/$open/seal", array( 'count' => 2 ) ) ), array( 409, 'review_incomplete' ) );
eq( 'An older copy is refused at once', $told( $rest( 'POST', "/wp/v2/pages/$ferry", array( 'content' => 'x', 'sp_base' => 'another copy', 'sp_review' => $open ) ) ), array( 409, 'sp_stale_revision' ) );

$reject_item = static fn ( $result, $id, $key ) => $id === $open && '_sp_review_item' === $key ? false : $result;
add_filter( 'add_post_metadata', $reject_item, 10, 3 );
eq( 'A failed write never acknowledges a held change', $told( $rest( 'POST', "/wp/v2/pages/$ferry", array( 'content' => 'Lost', 'sp_review' => $open ) ) ), array( 500, 'review_failed' ) );
remove_filter( 'add_post_metadata', $reject_item, 10 );

// Previewing.
$as = static function ( string $user, string $path ) use ( $url ): array {
	$person = get_user_by( 'login', $user );
	$token  = WP_Session_Tokens::get_instance( $person->ID )->create( time() + 600 );
	$GLOBALS['wp_object_cache']->save();
	return wpHttp( $url . $path, headers: array( 'Cookie: ' . LOGGED_IN_COOKIE . '=' . rawurlencode( wp_generate_auth_cookie( $person->ID, time() + 600, 'logged_in', $token ) ) ) );
};
$seen = $as( 'editor', "/ferry/?sp_review=$june" );
check( 'A page shows its held text', str_contains( $seen['body'], 'Three boats' ), $seen['status'] );
check( 'Without HTML its author may not write', ! str_contains( $seen['body'], '<script>steal()' ) );
check( 'And no cache may keep it', str_contains( implode( ' ', (array) ( $seen['headers']['cache-control'] ?? '' ) ), 'no-store' ), $seen['headers'] );
check( 'Shared text shows on every page that has it', str_contains( $as( 'editor', "/?sp_review=$june" )['body'], 'See you there' ) && str_contains( $as( 'editor', "/story/?sp_review=$june" )['body'], 'See you there' ) );
check( 'A visit without the review is unchanged', str_contains( $as( 'editor', '/ferry/' )['body'], 'Two boats' ) );
foreach ( array( 'subscriber', 'author' ) as $user ) {
	$refused = $as( $user, "/ferry/?sp_review=$june" );
	eq( "$user cannot see it", array( $refused['status'], str_contains( $refused['body'], 'Three boats' ) ), array( 404, false ) );
}
$anonymous = wpHttp( $url . "/ferry/?sp_review=$june" );
eq( 'Nor can a visitor', array( $anonymous['status'], str_contains( $anonymous['body'], 'Three boats' ) ), array( 404, false ) );
$site->actAs( 'subscriber' );
eq( 'Nor through the API', $rest( 'GET', "$mine/$june" )->get_status(), 403 );

// One save that cannot be made undoes the others.
$site->actAs( 'editor' );
$jobs   = static fn (): int => (int) $GLOBALS['wpdb']->get_var( "SELECT COUNT(*) FROM {$GLOBALS['wpdb']->prefix}actionscheduler_actions" );
$before = array( $body( $ferry ), get_post( $tides )->post_title, count( wp_get_post_revisions( $ferry ) ), $jobs() );
$now    = static fn (): array => array( $body( $ferry ), get_post( $tides )->post_title, count( wp_get_post_revisions( $ferry ) ), $jobs() );
$purges();
$refuse = static fn ( $prepared ) => $tides === ( $prepared->ID ?? 0 ) ? new WP_Error( 'test_refused', 'Refused', array( 'status' => 422 ) ) : $prepared;
$written = 0;
$count   = static function ( int $post ) use ( &$written, $ferry ): void { $written += (int) ( $post === $ferry ); };
add_action( 'post_updated', $count );
add_filter( 'rest_pre_insert_page', $refuse );
eq( 'A review whose second save is refused is not published', $told( $rest( 'POST', "$mine/$june/publish" ) ), array( 422, 'test_refused' ) );
remove_filter( 'rest_pre_insert_page', $refuse );
remove_action( 'post_updated', $count );
eq( 'The first save had been written by then', $written, 1 );
eq( 'And is undone, with its revision and jobs', $now(), $before );
wp_cache_flush_runtime();
eq( 'In the cache other requests read too', $now(), $before );
check( 'For visitors as well', str_contains( $visitor( '/ferry/' ), 'Two boats' ) );
eq( 'Nothing was purged', $purges(), array() );
eq( 'The review can still be published', $rest( 'GET', "$mine/$june" )->get_data()['state'], 'ready' );

$reject_state = static fn ( $result, $id, $key ) => $id === $june && '_sp_review_state' === $key ? false : $result;
add_filter( 'update_post_metadata', $reject_state, 10, 3 );
eq( 'Failure to record publication rolls back the saves', $told( $rest( 'POST', "$mine/$june/publish" ) ), array( 500, 'review_failed' ) );
remove_filter( 'update_post_metadata', $reject_state, 10 );
eq( 'No changes were committed', $now(), $before );
eq( 'The review remains ready', $rest( 'GET', "$mine/$june" )->get_data()['state'], 'ready' );

// It takes the leases that ordinary saves of its documents take.
eq( 'Leases are held while it publishes, and given back', EditableTsx::leased( array( $banner['id'], $ferry ), static fn (): int => (int) $GLOBALS['wpdb']->get_var( "SELECT COUNT(*) FROM {$GLOBALS['wpdb']->prefix}sp__locks" ) ), 1 );
eq( 'None is left', (int) $GLOBALS['wpdb']->get_var( "SELECT COUNT(*) FROM {$GLOBALS['wpdb']->prefix}sp__locks" ), 0 );

// Someone saves one of the pages.
$late = $share( array( array( "/wp/v2/pages/$ferry", array( 'content' => '<p>Four boats</p>' ) ), array( "/wp/v2/pages/$tides", array( 'content' => '<p>Low at one</p>' ) ) ) );
// In the same second, so only the text tells.
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_content' => '<p>Low at two</p>' ), array( 'ID' => $tides ) );
clean_post_cache( $tides );
$purges();
eq( 'The review says which page changed', array_column( $rest( 'GET', "$mine/$late" )->get_data()['items'], 'stale' ), array( false, true ) );
$answer = $rest( 'POST', "$mine/$late/publish" );
eq( 'It is refused', $told( $answer ), array( 409, 'review_stale' ) );
check( 'By name', str_contains( $answer->get_data()['message'], 'Tides' ), $answer->get_data() );
eq( 'And the other page is not published alone', array( $body( $ferry ), $body( $tides ), $purges() ), array( '<p>Two boats</p>', '<p>Low at two</p>', array() ) );
eq( 'Closing keeps it out of the list', array( $rest( 'POST', "$mine/$late/close" )->get_status(), in_array( $late, array_column( $rest( 'GET', $mine )->get_data(), 'id' ), true ) ), array( 200, false ) );
check( 'And keeps what it held', count( get_post_meta( $late, '_sp_review_item' ) ) === 2 );

// Another build.
$again = $share( array( array( "/wp/v2/pages/$ferry", array( 'content' => '<p>Three boats</p><script>steal()</script>' ) ), $shared( 'See you there' ) ) );
$GLOBALS['SPACEFAST_SPACEPRESS_CONTEXT']['version_id'] = 'build-B';
eq( 'A review made for another build is not published', $told( $rest( 'POST', "$mine/$again/publish" ) ), array( 409, 'review_outdated' ) );
$GLOBALS['SPACEFAST_SPACEPRESS_CONTEXT']['version_id'] = 'build-A';

// Publishing, by someone who may write any HTML.
$site->actAs( 'admin' );
$during = null;
$watch  = static function () use ( &$during ): void { $during ??= $GLOBALS['test_purges'] ?? array(); };
add_action( 'wp_after_insert_post', $watch, PHP_INT_MAX );
$purges();
eq( 'An administrator publishes it', $told( $rest( 'POST', "$mine/$again/publish" ) ), array( 200, null ) );
remove_action( 'wp_after_insert_post', $watch, PHP_INT_MAX );
$purged = $purges();
eq( 'Nothing is purged before the commit', $during, array() );
check( 'And both pages after it', in_array( '/ferry/', $purged, true ) && in_array( '/story/', $purged, true ), $purged );
eq( 'The script stays out, whoever publishes', $body( $ferry ), '<p>Three boats</p>' );
eq( 'The shared record has the revision', str_contains( EditableTsx::readable( array_values( wp_get_post_revisions( $banner['id'] ) )[0] )['post_content'], 'See you there' ), true );
check( 'Visitors see every change', str_contains( $visitor( '/ferry/' ), 'Three boats' ) && str_contains( $visitor( '/' ), 'See you there' ) );
eq( 'It is published once', $told( $rest( 'POST', "$mine/$again/publish" ) ), array( 409, 'review_closed' ) );
$after = $rest( 'GET', "$mine/$again" )->get_data();
eq( 'A published review still tells what it changed', array( $after['state'], array_column( $after['items'], 'changes' ), array_column( $after['items'], 'stale' ) ), array( 'published', array( array( array( 'before' => 'Two boats', 'after' => 'Three boats' ) ), array( array( 'before' => 'Closing words', 'after' => 'See you there' ) ) ), array( false, false ) ) );
eq( 'Each page keeps its own revision', array_values( wp_get_post_revisions( $ferry ) )[0]->post_content, '<p>Three boats</p>' );

// A React page, and text that its publisher is not shown.
$tale  = EditableTsx::ensure_post( AppRouter::instance()->editable_tsx_route( '/story/' ) );
$story = static fn (): array => $rest( 'GET', "/wp/v2/sp-tsx-pages/$tale", array( 'context' => 'edit' ) )->get_data();
$texts = static fn ( array $data ): array => array_filter( $data['tsxFields'], static fn ( array $field ): bool => ! isset( $field['record'] ) && 'text' === $field['kind'] );
$block = static fn ( array $data ): array => parse_blocks( $data['content']['raw'] )[0];
$edit  = static function ( array $data, string $name, string $text ) use ( $block ): array {
	$given                   = $block( $data );
	$given['attrs'][ $name ] = $text;
	return array( 'content' => get_comment_delimited_block_content( $given['blockName'], $given['attrs'], '' ) );
};
$all = $story();
$site->actAs( 'editor' );
$some = $story();
$own  = array_key_first( $texts( $some ) );
$note = array_search( 'Story staff note', $block( $all )['attrs'], true );
check( 'The page has text that only an administrator is shown', is_string( $note ) && ! isset( $block( $some )['attrs'][ $note ] ) );
$react = $share( array( array( "/wp/v2/sp-tsx-pages/$tale", $edit( $some, $own, 'A shorter story' ) ) ) );
check( 'A React page shows its held text', str_contains( $as( 'editor', "/story/?sp_review=$react" )['body'], 'A shorter story' ) );
check( 'Which nobody else sees', ! str_contains( $visitor( '/story/' ), 'A shorter story' ) );
eq( 'Its changes are told', array_column( $rest( 'GET', "$mine/$react" )->get_data()['items'][0]['changes'], 'after' ), array( 'A shorter story' ) );
$site->actAs( 'admin' );
$secret = $share( array( array( "/wp/v2/sp-tsx-pages/$tale", $edit( $story(), $note, 'For staff only' ) ) ) );
$site->actAs( 'editor' );
eq( 'An editor cannot publish a change to text they are not shown', $told( $rest( 'POST', "$mine/$secret/publish" ) ), array( 403, 'review_hidden_text' ) );
check( 'Nor read it', ! str_contains( (string) wp_json_encode( $rest( 'GET', "$mine/$secret" )->get_data() ), 'For staff only' ) );
$site->actAs( 'admin' );
eq( 'An administrator can publish the editor\'s change', $told( $rest( 'POST', "$mine/$react/publish" ) ), array( 200, null ) );
check( 'And visitors see it', str_contains( $visitor( '/story/' ), 'A shorter story' ) );

// Versions: reviews that the editor saves by itself, with a number of the site.
$all_versions = '/spacepress-admin/v1/versions';
$version      = static function ( array $saves ) use ( $rest, $mine ): int {
	$made = $rest( 'POST', $mine, array( 'version' => true ) )->get_data()['id'];
	foreach ( $saves as [ $path, $params ] ) {
		$rest( 'POST', $path, $params + array( 'sp_review' => $made ) );
	}
	eq( 'The version is sealed', $rest( 'POST', "$mine/$made/seal", array( 'count' => count( $saves ) ) )->get_status(), 200 );
	return $made;
};
$versions = static fn (): array => $rest( 'GET', $all_versions )->get_data();
$lagoon   = $make( 'Lagoon', '<p>Calm</p>' );
eq( 'Before the first version nothing is live by number', array( $versions()['live'], $versions()['draft'], $versions()['versions'] ), array( null, null, array() ) );
$one = $version( array( array( "/wp/v2/pages/$lagoon", array( 'content' => '<p>Choppy</p>' ) ) ) );
$now_saved = $versions();
eq( 'The first version is a draft', array( $now_saved['draft']['number'], $now_saved['draft']['id'], $now_saved['live'] ), array( 1, $one, null ) );
eq( 'With the save it keeps', array( $now_saved['draft']['items'][0]['params'], $now_saved['draft']['items'][0]['stale'] ), array( array( 'content' => '<p>Choppy</p>' ), false ) );
check( 'Visitors see none of it', str_contains( $visitor( '/lagoon/' ), 'Calm' ) );
check( 'It is not among the shared reviews', ! in_array( $one, array_column( $rest( 'GET', $mine )->get_data(), 'id' ), true ) );
$site->actAs( 'subscriber' );
eq( 'Someone who edits no pages is told nothing', $rest( 'GET', $all_versions )->get_status(), 403 );
$site->actAs( 'admin' );
$rest( 'POST', "/wp/v2/pages/$lagoon", array( 'menu_order' => 4 ) );
eq( 'A change of a setting leaves the version as it was', $versions()['draft']['items'][0]['stale'], false );
$two = $version( array( array( "/wp/v2/pages/$lagoon", array( 'content' => '<p>Rough</p>' ) ) ) );
eq( 'The next number is new, and its version the draft', array( $versions()['draft']['number'], array_column( $versions()['versions'], 'number' ) ), array( 2, array( 2, 1 ) ) );
eq( 'Publishing it', $told( $rest( 'POST', "$mine/$two/publish" ) ), array( 200, null ) );
eq( 'Makes it live, with no draft left', array( $versions()['live'], $versions()['draft'] ), array( 2, null ) );
check( 'For visitors too', str_contains( $visitor( '/lagoon/' ), 'Rough' ) );
$rest( 'POST', "/wp/v2/pages/$lagoon", array( 'content' => '<p>Frozen</p>' ) );
eq( 'A page saved since is no longer that version', $versions()['live'], null );
$three = $version( array( array( "/wp/v2/pages/$lagoon", array( 'content' => '<p>Thawed</p>' ) ) ) );
$rest( 'POST', "/wp/v2/pages/$lagoon", array( 'content' => '<p>Dredged</p>' ) );
eq( 'A version whose page was saved elsewhere says so', array( $versions()['draft']['number'], $versions()['draft']['items'][0]['stale'], $versions()['draft']['items'][0]['params'] ), array( 3, true, null ) );
eq( 'And cannot be published over it', $told( $rest( 'POST', "$mine/$three/publish" ) ), array( 409, 'review_stale' ) );
$rest( 'POST', "$mine/$three/close" );
eq( 'A closed version keeps its number', array( array_column( $versions()['versions'], 'state' )[0], $versions()['draft'] ), array( 'closed', null ) );
$react_version = $version( array( array( "/wp/v2/sp-tsx-pages/$tale", $edit( $story(), $own, 'A version of the story' ) ) ) );
$given_back    = $versions()['draft']['items'][0];
check( 'A React page comes back with a name for the copy it changes', is_string( $given_back['params']['_rev'] ?? null ) && str_contains( $given_back['params']['content'], 'A version of the story' ), $given_back );
eq( 'Numbers go on after a closed version', $versions()['draft']['number'], 4 );


// A review that someone publishes has to show all of it, and the end of a long text too.
$long = $make( 'Logbook', '<p>Start</p>' );
$rows = implode( '', array_map( static fn ( int $day ): string => "<!-- wp:paragraph --><p>Day $day</p><!-- /wp:paragraph -->", range( 1, 130 ) ) );
$told = $rest( 'GET', "$mine/" . $share( array( array( "/wp/v2/pages/$long", array( 'content' => $rows ) ) ) ) )->get_data()['items'][0];
eq( 'A hundred changes are listed, and the rest counted', array( count( $told['changes'] ), $told['more'] ), array( 100, 30 ) );
$tale_of = str_repeat( 'Wind from the wést. ', 30 );
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_content' => "<p>{$tale_of}Rain.</p>" ), array( 'ID' => $long ) );
clean_post_cache( $long );
$told = $rest( 'GET', "$mine/" . $share( array( array( "/wp/v2/pages/$long", array( 'content' => "<p>{$tale_of}Sun.</p>" ) ) ) ) )->get_data()['items'][0]['changes'][0];
check( 'A long text is shortened to the part that changed', str_starts_with( $told['before'], '…' ) && str_ends_with( $told['before'], 'Rain.' ) && str_ends_with( $told['after'], 'Sun.' ), $told );
$figure = static fn ( string $alt ): string => "<!-- wp:image --><figure class=\"wp-block-image\"><img src=\"/pier.svg\" alt=\"$alt\"/></figure><!-- /wp:image -->";
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_content' => $figure( 'A harbor' ) ), array( 'ID' => $long ) );
clean_post_cache( $long );
eq( 'So is a new description of a picture', $rest( 'GET', "$mine/" . $share( array( array( "/wp/v2/pages/$long", array( 'content' => $figure( 'A pier' ) ) ) ) ) )->get_data()['items'][0]['changes'], array( array( 'before' => 'A harbor', 'after' => 'A pier' ) ) );

finish( 'page_reviews' );
