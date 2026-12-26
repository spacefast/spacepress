<?php
declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$site = wpSite( 'editing', array( 'wpContent' => $argv[1], 'objectCache' => true ) );
wp_set_current_user( 1 );
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Private title',
		'slug'   => 'first',
		'status' => 'published',
	)
);
$note     = get_page_by_path( 'first', OBJECT, 'sp_notes' );
$ability  = wp_get_ability( 'journal/editing-describe' );
$ask      = static function ( string $path ) use ( $ability ) {
	$result = $ability->execute( array( 'path' => $path ) );
	return is_wp_error( $result ) ? $result : json_decode( wp_json_encode( $result ), true );
};
// Saves have checks of their own below.
$describe = static function ( string $path ) use ( $ask ) {
	$result = $ask( $path );
	if ( is_array( $result ) ) {
		unset( $result['current']['saves'] );
	}
	return $result;
};
$staff    = $describe( '/staff/contact' )['current'];
check( 'A permitted viewer can edit the guarded page', 0 < ( $staff['id'] ?? 0 ) && \SpacePress\Wp\ContentPages::pageId( '/staff/contact' ) === $staff['id'] );
$native = wp_insert_post(
	array(
		'post_type'   => 'page',
		'post_title'  => 'Independent',
		'post_status' => 'publish',
	)
);
eq( 'A native Page retains its editor beside app routes', $describe( '/independent/' )['current']['id'] ?? null, $native );
update_post_meta( $native, \SpacePress\Wp\ContentPages::META, '/staff/contact' );
eq( 'A backing Page cannot be edited by an alternate permalink', $describe( '/independent/' )['current'], null );
$site->actAs( 'editor' );
$record = static function ( string $method, array $fields = array() ) use ( $site, $note ): array {
	[ $status, , $body ] = \SpacePress\Wp\Facade::route( $site->plugin(), $method, '/notes/' . $note->ID, array( 'viewPath' => '1' ), wp_json_encode( $fields ) );
	eq( 'Record request succeeds', $status, 200 );
	return json_decode( $body, true );
};
[ , , $body ] = \SpacePress\Wp\Facade::route( $site->plugin(), 'GET', '/notes/' . $note->ID, array(), '' );
eq( 'Ordinary reads skip page discovery', isset( json_decode( $body, true )['viewPath'] ), false );
$published = $record( 'GET' );
eq( 'The editor gets the canonical URL path outside the fields', $published['viewPath'] ?? null, '/notes/first/' );
eq( 'The path is never a user field', isset( $published['data']['viewPath'] ), false );
eq( 'Saving a slug returns the new destination', $record( 'PATCH', array( 'slug' => 'river' ) )['viewPath'] ?? null, '/notes/river/' );
$unavailable = static function ( $url ) {
	if ( '/notes/river/' === $url ) {
		throw new RuntimeException( 'Cannot resolve the local page' );
	}
	return $url;
};
add_filter( 'user_trailingslashit', $unavailable );
$saved = $record( 'PATCH', array( 'title' => 'A new title' ) );
remove_filter( 'user_trailingslashit', $unavailable );
eq( 'An unavailable destination does not fail a committed write', array( $saved['data']['title'], isset( $saved['viewPath'] ) ), array( 'A new title', false ) );
eq( 'Unpublishing removes the destination', isset( $record( 'PATCH', array( 'status' => 'draft' ) )['viewPath'] ), false );
$record( 'PATCH', array( 'slug' => 'first', 'status' => 'published' ) );
$result = $describe( '/notes/first/' );
eq(
	'Canonical article opens its editor by ID',
	$result['current'],
	array(
		'kind'       => 'record',
		'id'         => $note->ID,
		'collection' => 'notes',
		'postType'   => 'sp_notes',
		'actions'    => array( 'edit' ),
	)
);
eq( 'A dependency on the article does not make the homepage editable', $describe( '/' )['current'], null );
$about = \SpacePress\Wp\ContentPages::pageId( 'id:company.about' );
check( 'The stored Markdown Page exists', is_int( $about ) && $about > 0 );
eq(
	'Markdown opens its stable Page',
	$describe( '/about' )['current'],
	array(
		'kind'       => 'record',
		'id'         => $about,
		'collection' => null,
		'postType'   => 'page',
		'actions'    => array( 'edit' ),
	)
);
eq( 'A guarded layout can withhold an editable Page', $describe( '/staff/contact' )['current'], null );
eq( 'Missing article stays unresolved', $describe( '/notes/missing' )['current'], null );
eq( 'A callback can hide a collection', in_array( 'restricted', array_column( $result['destinations'], 'id' ), true ), false );
eq( 'Editor may create notes', $result['destinations'][0]['actions'], array( 'read', 'create' ) );
eq( 'No extra authority in input', is_wp_error( $ability->execute( array( 'viewer' => 1 ) ) ), true );
eq( 'External URLs are rejected', is_wp_error( $describe( '//example.com' ) ), true );
$run = new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/journal/editing-describe/run' );
$run->set_query_params( array( 'input' => '{"path":"/notes/first"}' ) );
$answer = apply_filters( 'rest_post_dispatch', rest_do_request( $run ), rest_get_server(), $run );
eq( 'WordPress REST resolves the same record privately', array( $answer->get_status(), $answer->get_headers()['Cache-Control'] ?? null, json_decode( wp_json_encode( $answer->get_data() ), true )['current'] ?? null ), array( 200, 'private, no-store', $ask( '/notes/first' )['current'] ) );
$saves  = static fn ( string $path ): ?array => $ask( $path )['current']['saves'] ?? null;
$native = wp_insert_post( array( 'post_type' => 'page', 'post_title' => 'Ferry', 'post_name' => 'ferry', 'post_status' => 'publish', 'post_content' => '<!-- wp:paragraph --><p>Two boats</p><!-- /wp:paragraph --><!-- wp:quote --><blockquote class="wp-block-quote"><!-- wp:paragraph --><p>Bring boots</p><!-- /wp:paragraph --></blockquote><!-- /wp:quote -->' ) );
eq( 'A page nobody has changed has no saves', $saves( '/ferry/' ), array() );
$write = static fn ( string $from, string $to ) => wp_update_post( wp_slash( array( 'ID' => $native, 'post_content' => str_replace( $from, $to, get_post( $native )->post_content ) ) ) );
$write( 'Two boats', 'Three boats' );
$first = $saves( '/ferry/' );
eq( 'WordPress kept no copy of it, so its first save is told without saying what changed', array_column( $first, 'changes' ), array( null ) );
$write( 'Three boats', 'Four boats' );
$first = $saves( '/ferry/' );
eq( 'A later save names the text that changed, before and after', $first[0]['changes'] ?? null, array( array( 'before' => 'Three boats', 'after' => 'Four boats' ) ) );
wp_update_post( wp_slash( array( 'ID' => $about, 'post_content' => '<!-- wp:paragraph --><p>Who we are</p><!-- /wp:paragraph -->' ) ) );
$told = $saves( '/about' );
eq( 'The first save of an app page is compared with the copy its code gave', array( count( $told ), end( $told[0]['changes'] )['after'] ?? null ), array( 1, 'Who we are' ) );
wp_create_post_autosave( wp_slash( array( 'post_ID' => $native, 'post_type' => 'page', 'post_title' => 'Ferry', 'post_content' => 'Unsaved secret' ) ) );
eq( 'A private autosave is not a save', $saves( '/ferry/' ), $first );
$write( 'Bring boots', 'Bring boots and a hat' );
$second = $saves( '/ferry/' );
check( 'A later save has a higher ID and comes first', count( $second ) === count( $first ) + 1 && $second[0]['id'] > $second[1]['id'] && array_slice( $second, 1 ) === $first, $second );
eq( 'Text inside another block is found', $second[0]['changes'], array( array( 'before' => 'Bring boots', 'after' => 'Bring boots and a hat' ) ) );
eq( 'The evidence is the revision WordPress stored', array( get_post( $second[0]['id'] )->post_parent, str_contains( get_post( $second[0]['id'] )->post_content, 'and a hat' ) ), array( $native, true ) );
$write( '<!-- wp:quote -->', '<!-- wp:quote {"backgroundColor":"contrast"} -->' );
eq( 'A change to the layout alone has no text', $saves( '/ferry/' )[0]['changes'], array() );
$article = $saves( '/notes/first/' );
check( 'A collection reports its fields', in_array( array( 'before' => 'Private title', 'after' => 'A new title' ), array_merge( ...array_filter( array_column( $article, 'changes' ) ) ), true ), $article );
// Installing the admin adds the native canvas without changing the existing public destinations.
require dirname( __DIR__, 2 ) . '/runtime/admin/lib/inplace.php';
$GLOBALS['wp_rest_server'] = null; // The admin's routes register on a server of their own.
$listed = static fn (): WP_REST_Response => rest_do_request( new WP_REST_Request( 'GET', '/spacepress-admin/v1/pages' ) );
$known  = $listed();
eq( 'The switcher lists a React page nobody has opened, and creates nothing for it', array( $known->get_status(), $known->get_headers()['Cache-Control'] ?? null, array_column( $known->get_data()['react'], null, 'path' )['/studio']['id'] ?? 'none' ), array( 200, 'private, no-store', 'none' ) );
check( 'It is in the list', in_array( '/studio', array_column( $known->get_data()['react'], 'path' ), true ) );
eq( 'It leaves out pages that are guarded, opted out or dynamic', array_intersect( array_column( $known->get_data()['react'], 'path' ), array( '/staff/manual', '/internal', '/memos/x/new' ) ), array() );
// Unsaved edits of a page can wait while another page is open, and its edit lock is free by then.
$put  = static function ( array $params ) use ( $native ): array {
	$request = new WP_REST_Request( 'POST', '/wp/v2/pages/' . $native );
	$request->set_body_params( $params );
	$answer = rest_do_request( $request );
	return array( $answer->get_status(), $answer->get_data()['code'] ?? null );
};
$copy = static function () use ( $native ): array {
	$request = new WP_REST_Request( 'GET', '/wp/v2/pages/' . $native );
	$request->set_query_params( array( 'context' => 'edit' ) );
	return rest_do_request( $request )->get_data();
};
$base = $copy()['sp_base'];
eq( 'A save of the copy that was read goes through', $put( array( 'title' => 'Ferry times', 'sp_base' => $base ) ), array( 200, null ) );
$base   = $copy()['sp_base'];
$moment = get_post( $native )->post_modified_gmt;
// A colleague's save in the same second leaves the same date.
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_content' => '<p>Five boats</p>' ), array( 'ID' => $native ) );
clean_post_cache( $native );
eq( 'A save of an older copy is refused, also within one second', array( get_post( $native )->post_modified_gmt, $put( array( 'title' => 'Overwritten', 'sp_base' => $base ) ) ), array( $moment, array( 409, 'sp_stale_revision' ) ) );
eq( 'Visitors get no name of a copy', isset( rest_do_request( new WP_REST_Request( 'GET', '/wp/v2/pages/' . $native ) )->get_data()['sp_base'] ), false );
eq( 'And changes nothing', get_post( $native )->post_title, 'Ferry times' );
eq( 'Other clients save as before', $put( array( 'title' => 'Ferry' ) ), array( 200, null ) );
// A version kept in the editor is its author's alone until it is published.
require dirname( __DIR__, 2 ) . '/runtime/admin/lib/reviews.php';
$GLOBALS['wp_rest_server'] = null;
$pier   = wp_insert_post( array( 'post_type' => 'page', 'post_title' => 'Pier', 'post_name' => 'pier', 'post_status' => 'publish', 'post_content' => '<!-- wp:paragraph --><p>Two lamps</p><!-- /wp:paragraph -->' ) );
$quay   = wp_insert_post( array( 'post_type' => 'page', 'post_title' => 'Quay', 'post_name' => 'quay', 'post_status' => 'publish', 'post_content' => '<!-- wp:paragraph --><p>Ropes</p><!-- /wp:paragraph -->' ) );
$send   = static function ( string $method, string $path, array $params = array() ): WP_REST_Response {
	$request = new WP_REST_Request( $method, $path );
	$request->set_body_params( $params );
	return rest_do_request( $request );
};
$keep   = static function ( array $texts ) use ( $send ): int {
	$made = $send( 'POST', '/spacepress-admin/v1/reviews', array( 'version' => true ) )->get_data()['id'];
	foreach ( $texts as $page_id => $words ) {
		$send( 'POST', "/wp/v2/pages/$page_id", array( 'content' => "<!-- wp:paragraph --><p>$words</p><!-- /wp:paragraph -->", 'sp_review' => $made ) );
	}
	eq( 'The version is sealed', $send( 'POST', "/spacepress-admin/v1/reviews/$made/seal", array( 'count' => count( $texts ) ) )->get_status(), 200 );
	return $made;
};
$version = static fn ( string $path = '/pier/' ): ?array => $ask( $path )['savedVersion'] ?? null;
$before  = $saves( '/pier/' );
eq( 'Nothing private is told before there is something', isset( $ask( '/pier/' )['savedVersion'] ), false );
$kept = $keep( array( $pier => 'Six lamps', $quay => 'Ropes and nets' ) );
$told = $version();
eq( 'Its author reads every page the version changes', array( $told['id'], $told['number'], $told['state'], $told['pages'] ), array( $kept, 1, 'private', array(
	array( 'title' => 'Pier', 'path' => '/pier/', 'shared' => false, 'stale' => false, 'changes' => array( array( 'before' => 'Two lamps', 'after' => 'Six lamps' ) ), 'moreChanges' => 0 ),
	array( 'title' => 'Quay', 'path' => '/quay/', 'shared' => false, 'stale' => false, 'changes' => array( array( 'before' => 'Ropes', 'after' => 'Ropes and nets' ) ), 'moreChanges' => 0 ),
) ) );
check( 'With the time it was saved', 1 === preg_match( '/^\d{4}-\d\d-\d\dT[\d:.]+Z$/', $told['savedAt'] ), $told );
eq( 'It is no save of the page', $saves( '/pier/' ), $before );
eq( 'It is the same from every page, and from one that has no editor', array( $version( '/ferry/' ), $version( '/missing/' ) ), array( $told, $told ) );
$run->set_query_params( array( 'input' => '{"path":"/pier"}' ) );
$answer = apply_filters( 'rest_post_dispatch', rest_do_request( $run ), rest_get_server(), $run );
eq( 'The answer that has it is private too', array( $answer->get_headers()['Cache-Control'] ?? null, json_decode( wp_json_encode( $answer->get_data() ), true )['savedVersion']['id'] ?? null ), array( 'private, no-store', $kept ) );
wp_update_post( array( 'ID' => $quay, 'post_status' => 'draft' ) );
eq( 'A draft has no address, and is not taken for the front page', array_column( $version()['pages'], 'path' ), array( '/pier/', null ) );
wp_update_post( array( 'ID' => $quay, 'post_status' => 'publish' ) );
$owner = get_current_user_id();
foreach ( array( 'admin', 'author', 'subscriber' ) as $other ) {
	$site->actAs( $other );
	$seen = (string) wp_json_encode( $ask( '/pier/' ) );
	check( "$other learns nothing of it", ! str_contains( $seen, 'savedVersion' ) && ! str_contains( $seen, 'Six lamps' ), $seen );
}
$site->actAs( null );
eq( 'Nor does a visitor', is_wp_error( $ask( '/pier/' ) ), true );
$site->actAs( 'editor' );
eq( 'The same person still does', array( get_current_user_id(), null !== $version() ), array( $owner, true ) );
$locked = static fn ( array $caps, string $cap, int $user, array $args ): array => 'edit_post' === $cap && $quay === (int) ( $args[0] ?? 0 ) ? array( 'do_not_allow' ) : $caps;
add_filter( 'map_meta_cap', $locked, 10, 4 );
eq( 'Losing one of its pages takes all of it', $version(), null );
remove_filter( 'map_meta_cap', $locked, 10 );
check( 'And it is back with the permission', null !== $version() );
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_content' => '<!-- wp:paragraph --><p>No lamps</p><!-- /wp:paragraph -->' ), array( 'ID' => $pier ) );
clean_post_cache( $pier );
eq( 'A page saved by someone since says so, and only what this person changed is told', array( array_column( $version()['pages'], 'stale' ), $version()['pages'][0]['changes'] ), array( array( true, false ), array( array( 'before' => 'Two lamps', 'after' => 'Six lamps' ) ) ) );
$next = $keep( array( $pier => 'Ten lamps' ) );
eq( 'Only the latest version counts', array( $version()['number'], array_column( $version()['pages'], 'title' ) ), array( 2, array( 'Pier' ) ) );
eq( 'It is published', $send( 'POST', "/spacepress-admin/v1/reviews/$next/publish" )->get_status(), 200 );
$public = $saves( '/pier/' );
eq( 'And says so, with what it changed', array( $version()['id'], $version()['state'], $version()['pages'][0]['stale'], $version()['pages'][0]['changes'] ), array( $next, 'published', false, array( array( 'before' => 'No lamps', 'after' => 'Ten lamps' ) ) ) );
check( 'With the time it went live, no earlier than the save of its page', strtotime( $version()['publishedAt'] ) >= strtotime( $public[0]['savedAt'] ), $version() );
eq( 'It is a save like any other from then on', count( $public ), count( $before ) + 1 );
check( 'With its text on the page', str_contains( get_post( $pier )->post_content, 'Ten lamps' ) );
// How a component's section looks is no text, in a review and in the history alike.
$boards = wp_insert_post( array( 'post_type' => 'page', 'post_title' => 'Boards', 'post_name' => 'boards', 'post_status' => 'publish', 'post_content' => 'x' ) );
$store  = static fn ( string $name, array $attrs ) => wp_update_post( wp_slash( array( 'ID' => $boards, 'post_content' => get_comment_delimited_block_content( $name, $attrs, '' ) ) ) );
$look   = array( 'style' => array( 'color' => array( 'background' => '#536377' ), 'spacing' => array( 'padding' => array( 'left' => '60px' ) ) ), 'backgroundColor' => 'contrast', 'textColor' => 'base' );
$step   = static function ( string $name, array $from, array $to ) use ( $store, $saves, $boards ): array {
	$store( $name, $from );
	$post    = get_post( $boards );
	$preview = \SpacePress\Wp\SavedChanges::between( $post, array(), array( 'post_content' => get_comment_delimited_block_content( $name, $to, '' ) ), $post )['changes'];
	$store( $name, $to );
	$stored = $saves( '/boards/' )[0]['changes'];
	eq( "A review and the history of $name agree", $preview, $stored );
	return array_map( static fn ( array $change ): string => ( $change['before'] ?? '' ) . '>' . ( $change['after'] ?? '' ), $stored );
};
eq( 'New looks alone change no text', $step( 'journal/notice', array( 'title' => 'Tide' ), array( 'title' => 'Tide' ) + $look ), array() );
eq( 'With a new text only that is told', $step( 'journal/notice', array( 'title' => 'Tide' ), array( 'title' => 'High tide' ) + $look ), array( 'Tide>High tide' ) );
eq( 'A prop that has the name of a look is text', $step( 'journal/tinted', array( 'title' => 'Tide', 'backgroundColor' => 'sand' ), array( 'title' => 'Tide', 'backgroundColor' => 'slate' ) ), array( 'sand>slate' ) );
eq( 'So is a field inside a prop', $step( 'journal/notice', array( 'title' => 'Tide', 'extra' => array( 'style' => 'calm' ) ), array( 'title' => 'Tide', 'extra' => array( 'style' => 'rough' ) ) ), array( 'calm>rough' ) );
eq( 'And what a component nobody knows holds', $step( 'other/thing', array( 'style' => 'plain' ), array( 'style' => 'fancy' ) ), array( 'plain>fancy' ) );
$notice = parse_blocks( get_comment_delimited_block_content( 'journal/notice', array( 'title' => 'Tide' ) + array( 'style' => array( 'border' => array( 'radius' => '9px' ), 'spacing' => array( 'padding' => array( 'left' => '60px' ) ) ) ), '' ) )[0];
$drawn  = render_block( $notice );
check( 'A visitor gets the looks on the section', 1 === preg_match( '/^<section[^>]*style="[^"]*border-radius:9px[^"]*"/', trim( $drawn ) ) && str_contains( $drawn, 'padding-left:60px' ), $drawn );
$evil = parse_blocks( get_comment_delimited_block_content( 'journal/notice', array( 'title' => 'Tide', 'style' => array( 'border' => array( 'radius' => '1px;position:fixed;background:url(//evil.example)' ), 'color' => array( 'background' => '"><script>steal()</script>' ) ) ), '' ) )[0];
$drawn = render_block( $evil );
check( 'But nothing beyond them', ! str_contains( $drawn, '<script' ) && ! str_contains( $drawn, 'position:fixed' ) && ! str_contains( $drawn, 'evil.example' ), $drawn );
eq( 'A stored tag keeps them', str_contains( \SpacePress\Content\Blocks::fromBlocks( array( $notice ), static fn ( string $text ): string => $text ), '"radius":"9px"' ), true );
$studio = $describe( '/studio/' );
eq( 'Discovering static TSX needs no backing post', array( $studio['editableTsx'] ?? false, $studio['current'] ), array( true, null ) );
eq( 'Guarded TSX never creates editable fields', isset( $describe( '/staff/manual/' )['editableTsx'] ), false );
eq( 'Opted-out TSX stays in code', isset( $describe( '/internal/' )['editableTsx'] ), false );
$in_code = static fn ( string $path ) => \SpacePress\Wp\AppRouter::instance()->edited_in_code( \SpacePress\Wp\Address::of( $path ), \SpacePress\Wp\CoreAccess::viewer() );
eq( 'A page only its code can change says so', $in_code( '/internal/' ), true );
eq( 'A page with an editor or a parameter, a missing item or a missing page does not', array_map( $in_code, array( '/studio/', '/notes/first/', '/notes/missing/', '/memos/x/new/', '/about/', '/missing/' ) ), array_fill( 0, 6, false ) );
eq( 'A guarded page is not named to a viewer who cannot open it', $in_code( '/staff/manual/' ), false );
eq( 'Dynamic routes never gain a shared TSX editor', isset( $describe( '/memos/x/new/' )['editableTsx'] ), false );
( static function () use ( $site ) {
	require __DIR__ . '/tsx-storage.php';
} )();
$memo = wp_insert_post(
	array(
		'post_type'   => 'sp_memos',
		'post_title'  => 'Unpublished memo',
		'post_status' => 'draft',
		'post_author' => get_current_user_id(),
	)
);
update_post_meta( $memo, 'sp_internal', 'Restricted' );
$canvas = static fn () => \SpacePress\Wp\AppRouter::instance()->item_canvas( get_post( $memo ), 'memos' );
$layout = $canvas()['layout'] ?? '';
check( 'A custom collection gets its draft title and empty body slot', str_contains( $layout, '<h1>Unpublished memo</h1>' ) && str_contains( $layout, 'data-sp-page-slot' ) && ! str_contains( $layout, 'Page body' ) );
check( 'The layout still enforces field access and compound filters', str_contains( $layout, '<p>masked</p><p>unlisted</p>' ) );
eq( 'Opening the editor never assigns a slug', get_post( $memo )->post_name, '' );
eq( 'Missing URL fields never acquire public placeholders', \SpacePress\Wp\KindUrls::instance()->path( 'memos', get_post( $memo ) ), null );
eq( 'The temporary parameters do not become an editing destination', $describe( "/memos/sp-draft-$memo/sp-draft-$memo" )['current'], null );
wp_update_post( array( 'ID' => $memo, 'post_name' => 'new' ) );
eq( 'A more specific page owns the draft path', $canvas(), null );
wp_update_post( array( 'ID' => $memo, 'post_name' => 'safe' ) );
$site->actAs( 'admin' );
check( 'An authorized administrator can read the field in the same layout', str_contains( $canvas()['layout'] ?? '', '<p>Restricted</p>' ) );
$site->actAs( 'subscriber' );
eq( 'A reader gets no list of pages', $listed()->get_status(), 403 );
eq( 'A reader learns of no saves', $saves( '/ferry/' ), null );
eq( 'A reader cannot launch TSX editing', isset( $describe( '/studio/' )['editableTsx'] ), false );
eq( 'A subscriber has no draft canvas', $canvas(), null );
eq( 'No editor metadata for a reader', isset( $record( 'GET' )['viewPath'] ), false );
$result = $describe( '/notes/first' );
eq( 'A reader cannot edit the article', $result['current'], null );
eq( 'A reader cannot create notes', $result['destinations'][0]['actions'], array( 'read' ) );
$site->actAs( null );
eq( 'Anonymous discovery is refused', is_wp_error( $describe( '/about' ) ), true );
$site->actAs( 'editor' );
$uuid  = WP_Application_Passwords::get_user_application_passwords( get_current_user_id() )[0]['uuid'];
$scope = array(
	'write'     => false,
	'personal'  => false,
	'abilities' => array( 'journal/editing-describe', 'journal/notes-list' ),
);
eq( 'Scope the test editor to listing notes', \SpacePress\Wp\AgentScope::store( get_current_user_id(), $uuid, $scope ), true );
$GLOBALS['wp_rest_application_password_uuid'] = $uuid;
$limited                                      = $describe( '/notes/first' );
eq( 'A scoped editor sees only the allowed collection', array_column( $limited['destinations'], 'id' ), array( 'notes' ) );
eq( 'A read-only credential drops the editor’s create action', $limited['destinations'][0]['actions'], array( 'read' ) );
eq( 'A read-only credential drops the editor’s contextual action', $limited['current'], null );
finish( 'editing' );
