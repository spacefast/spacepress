<?php

declare(strict_types=1);

/*
 * Editing text that a page takes from component files: who receives which text, how a shared record
 * and a page's own document save it, what a save purges, and what a later build does with it.
 * The app is tests/fixtures/component-text, built by tests/app_router.rs.
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

use SpacePress\Wp\AppRouter;
use SpacePress\Wp\EditableTsx;

$site = wpSite(
	'component-text',
	array(
		'wpContent'   => $argv[1],
		'objectCache' => true,
		'muPlugins'   => array(
			'host' => "<?php add_action( 'sp_purge_urls', static function ( array \$paths ): void { \$GLOBALS['test_purges'][] = \$paths; } );",
		),
	)
);
$app  = $site->plugin()->schema->app();
$rest = static function ( string $method, string $endpoint, array $params = array() ): WP_REST_Response {
	$request = new WP_REST_Request( $method, '/wp/v2/' . $endpoint );
	if ( 'GET' === $method ) {
		$request->set_query_params( $params );
	} else {
		$request->set_body_params( $params );
	}

	return rest_do_request( $request );
};
$name   = static fn ( string $file, string $key ): string => 'c_' . substr( hash_hmac( 'sha256', "$file#$key", 'sp-tsx-text' . wp_salt( 'auth' ) ), 0, 20 );
$route  = static fn ( string $path ): ?string => AppRouter::instance()->editable_tsx_route( \SpacePress\Wp\Address::of( $path ) );
$open   = static fn ( string $path ): ?int => EditableTsx::ensure_post( $route( $path ) );
$read   = static fn ( int $id ): array => $rest( 'GET', "sp-tsx-pages/$id", array( 'context' => 'edit' ) )->get_data();
$saves  = static function ( string $path ): array {
	$ability = wp_get_ability( SpacePress\Wp\Abilities\Register::kebab( $GLOBALS['site']->plugin()->schema->name() ) . '/editing-describe' );
	return json_decode( wp_json_encode( $ability->execute( array( 'path' => $path ) ) ), true )['current']['saves'] ?? array();
};
$labels = static fn ( array $data ): array => array_column( $data['tsxFields'], 'label' );
$record = static function ( array $data, string $title ): ?array {
	foreach ( $data['tsxShared'] as $shared ) {
		if ( $title === $shared['title']['raw'] ) {
			return $shared;
		}
	}
	return null;
};
$save   = static fn ( array $shared, array $texts, int $page ): WP_REST_Response => $rest( 'PUT', 'sp-tsx-text/' . $shared['id'], $texts + array( '_rev' => $shared['_rev'], 'sp_page' => $page ) );
$hero   = 'components/hero.view.tsx';
$banner = 'components/closing-banner.tsx';
$story  = 'components/story.tsx';
$words  = 'lib/words.ts';
// A stored copy with the text it names.
$copied = static function ( string $content ): string {
	$block = parse_blocks( $content )[0];
	$name  = 'sp-tsx/text' === $block['blockName'] ? $block['attrs']['_spFiles'] : null;
	if ( ! is_string( $name ) ) {
		return $content;
	}
	$row = $GLOBALS['wpdb']->get_var( $GLOBALS['wpdb']->prepare( "SELECT meta_value FROM {$GLOBALS['wpdb']->postmeta} WHERE meta_key = '_sp_tsx_texts' AND meta_value LIKE %s", '%' . $name . '%' ) );

	return serialize_block( array( 'attrs' => array( '_spFiles' => null === $row ? array() : json_decode( $row, true )[1] ) ) + $block );
};
$texts  = static fn () => (int) $GLOBALS['wpdb']->get_var( "SELECT COUNT(*) FROM {$GLOBALS['wpdb']->posts} WHERE post_type = 'sp_tsx_text'" );

// Discovery.
$site->actAs( 'editor' );
$editor = get_current_user_id();
check( 'A page whose only text is in components can be edited', is_string( $route( '/' ) ) && is_string( $route( '/es/' ) ) );
eq( 'A guarded page cannot', $route( '/members/' ), null );
eq( 'Nor a page that does not opt in', $route( '/plain/' ), null );
eq( 'It opens no component either, not even one that opts in', array_column( $app['editableTsx'], 'components', 'path' )['/plain'] ?? null, array() );
eq( 'A component that does not opt in, a browser component and a guarded page\'s component are no source of text', array_keys( $app['editableTsxFiles'] ), array( 'app/mixed/page.tsx', 'app/tags/page.tsx', $banner, 'components/gate.tsx', $hero, 'components/moon.tsx', 'components/planet.tsx', 'components/q&a.tsx', 'components/rating.tsx', 'components/secret-plan.tsx', 'components/shelf.tsx', 'components/site-footer.tsx', $story, 'components/tags.tsx', 'lib/hours.ts', 'lib/near.ts', 'lib/remote.ts', $words ) );
$site->startServer();
$GLOBALS['wp_object_cache']->save(); // from here both processes share every write
$url   = $site->url();
$visit = static function ( string $path ) use ( $url ): string {
	$page = wpGet( $url . $path );
	eq( "$path is served", $page['status'], 200 );

	return $page['body'];
};
/** Reads a page, and what it tells caches. */
function wpFetch( string $url ): array {
	$cache = '';
	$ch    = curl_init( $url );
	curl_setopt_array( $ch, array( CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 30, CURLOPT_HEADERFUNCTION => static function ( $ch, string $line ) use ( &$cache ): int {
		$cache .= stripos( $line, 'cache-control:' ) === 0 ? trim( $line ) : '';
		return strlen( $line );
	} ) );
	curl_exec( $ch );
	return array( 'status' => curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ), 'cache' => $cache );
}
check( 'An unedited page can be cached', str_contains( wpFetch( $url . '/note/a/' )['cache'], 'public' ), wpFetch( $url . '/note/a/' ) );
$visit( '/' );
eq( 'Visiting a page creates no record', $texts(), 0 );

// What an editor receives.
$home   = $open( '/' );
$es     = $open( '/es/' );
$tale   = $open( '/story/' );
$first  = $read( $home );
$second = $read( $es );
$third  = $read( $tale );
$given  = array_map( static fn ( array $data ): string => (string) wp_json_encode( $data ), array( $first, $second, $third ) );
foreach ( array( 'Title one', 'Start one', 'Opening one', 'Branch one', 'Closing words', 'Card words' ) as $text ) {
	check( "The homepage editor receives: $text", str_contains( $given[0], $text ) );
}
foreach ( array( 'Title two', 'Start two', 'Opening two', 'Branch two' ) as $text ) {
	check( "The other language's text stays with its page: $text", ! str_contains( $given[0], $text ) && str_contains( $given[1], $text ) );
}
$private = array( 'Staff note', 'Story staff note', 'Members words', 'Unread one', 'Unread two', 'Never shown one', 'Never shown two', 'tone-one', 'tone-two', 'Fixed words', 'Browser words' );
foreach ( $private as $text ) {
	check( "No editor receives text the page did not show them: $text", ! str_contains( implode( $given ), $text ) );
}
$assets = static function (): string {
	do_action( 'enqueue_block_editor_assets' );
	return (string) wp_json_encode( wp_scripts()->registered['spacepress-content-blocks']->extra ?? array() );
};
$script = $assets();
foreach ( array_merge( $private, array( 'Title one', 'Closing words', 'closing-banner', '/members', 'staff_label', 'badge_label' ) ) as $text ) {
	check( "The editor's shared script names no component text: $text", ! str_contains( $script, $text ) );
}

check( 'Nor can a guess of a file and its text be checked against it', ! str_contains( $script, substr( hash( 'sha256', "$hero#text_1" ), 0, 20 ) ) && str_contains( $script, $name( $hero, 'text_1' ) ) );

// The field spec.
$field = $first['tsxFields'][ $name( $banner, 'heading_1' ) ] ?? null;
eq(
	'A shared field says where else it shows, without the guarded page',
	$field,
	array(
		'kind'       => 'text',
		'label'      => 'Heading',
		'file'       => $banner,
		'sharedName' => 'Closing banner',
		'record'     => $record( $first, 'Closing banner' )['id'],
		'sharedWith' => array( '/built/', '/plain/', '/story/' ),
		'sharedMore' => true,
	)
);
eq( 'Text of a branch no other page shows is not said to be on one', array( $first['tsxFields'][ $name( $hero, 'copy_1' ) ]['sharedWith'], isset( $first['tsxFields'][ $name( $hero, 'copy_1' ) ]['sharedMore'] ) ), array( array(), false ) );
check( 'Neither does any answer', ! str_contains( implode( $given ), 'members' ) );
$site->actAs( 'admin' );
eq( 'Someone who can open the guarded page sees it named', $read( $home )['tsxFields'][ $name( $banner, 'heading_1' ) ]['sharedWith'], array( '/built/', '/members/', '/plain/', '/story/' ) );
wp_set_current_user( $editor );
eq( 'Text of a file only one page renders is that page\'s own', array_diff_key( $third['tsxFields'][ $name( $story, 'heading_1' ) ], array( 'kind' => 1, 'label' => 1 ) ), array( 'file' => $story ) );
eq( 'And has no record', array_column( array_column( $third['tsxShared'], 'title' ), 'raw' ), array( 'Closing banner' ) );
check( 'Its text is in the page document', in_array( 'Story words', parse_blocks( $third['content']['raw'] )[0]['attrs'], true ) );
$listed = array_merge( ...array_merge( ...$first['tsxSections'] ) );
check( 'The sections list every field once, in reading order', count( $listed ) === count( array_unique( $listed ) ) && array() === array_diff( array_keys( $first['tsxFields'] ), $listed ) && array_search( $name( $hero, 'copy_1' ), $listed, true ) < array_search( $name( $banner, 'heading_1' ), $listed, true ), $first['tsxSections'] );
check( 'Punctuation is no field, and the words beside it are', in_array( 'Bold words', $record( $first, 'Closing banner' ), true ) && ! in_array( '.', $record( $first, 'Closing banner' ), true ) && ! in_array( ', ', $record( $first, 'Closing banner' ), true ) );
check( 'A prop the component uses as a key is left out of the page', ! isset( $first['tsxFields'][ $name( $banner, 'badge__badge_label_1' ) ] ) );

// A record read without a page, or by another way in.
$closing = $record( $first, 'Closing banner' );
$top     = $record( $first, 'Hero' );
$every   = array( 'Title one', 'Title two', 'Staff note', 'Unread one', 'Closing words' );
$silent  = static function ( string $label, mixed $answer ) use ( $every ): void {
	$json = $answer instanceof WP_REST_Response ? (string) wp_json_encode( $answer->get_data() ) : (string) wp_json_encode( $answer );
	foreach ( $every as $text ) {
		check( "$label holds no text: $text", ! str_contains( $json, $text ), $json );
	}
};
// Give the record an edit of a field this page never shows, so a leak has something to leak.
$other = $record( $second, 'Hero' );
eq( 'The Spanish page saves its own branch', $save( $other, array( $name( $hero, 'heading_1' ) => 'Title two secret' ), $es )->get_status(), 200 );
$every[] = 'Title two secret';
$silent( 'A read by ID', $rest( 'GET', 'sp-tsx-text/' . $top['id'], array( 'context' => 'edit' ) ) );
$silent( 'A read in view context', $rest( 'GET', 'sp-tsx-text/' . $top['id'] ) );
$silent( 'The list', $rest( 'GET', 'sp-tsx-text', array( 'context' => 'edit', 'status' => 'private' ) ) );
$silent( 'The revisions', $rest( 'GET', 'sp-tsx-text/' . $top['id'] . '/revisions', array( 'context' => 'edit' ) ) );
eq( 'A search for text finds nothing', $rest( 'GET', 'sp-tsx-text', array( 'context' => 'edit', 'status' => 'private', 'search' => 'secret' ) )->get_data(), array() );
eq( 'There are no autosaves', $rest( 'POST', 'sp-tsx-text/' . $top['id'] . '/autosaves', array( 'content' => 'x' ) )->get_status(), 404 );
$scoped = $rest( 'GET', 'sp-tsx-text/' . $top['id'], array( 'context' => 'edit', 'sp_page' => $home ) );
check( 'Named by a page, it holds what that page shows', str_contains( (string) wp_json_encode( $scoped->get_data() ), 'Title one' ) && ! str_contains( (string) wp_json_encode( $scoped->get_data() ), 'secret' ) );
$silent( 'A page that does not render the file', $rest( 'GET', 'sp-tsx-text/' . $top['id'], array( 'context' => 'edit', 'sp_page' => $tale ) ) );
require_once ABSPATH . 'wp-admin/includes/revision.php';
$history = array_values( wp_get_post_revisions( $top['id'] ) );
$silent( 'The comparison screen', wp_get_revision_ui_diff( $top['id'], end( $history )->ID, $history[0]->ID ) );

// Capabilities.
eq( 'No record is created through REST', $rest( 'POST', 'sp-tsx-text', array( 'title' => 'x', 'status' => 'private' ) )->get_status(), 403 );
eq( 'Or deleted', $rest( 'DELETE', 'sp-tsx-text/' . $top['id'], array( 'force' => true ) )->get_status(), 403 );
foreach ( array( 'subscriber', 'author' ) as $role ) {
	$site->actAs( $role );
	check( "A $role cannot read a record", $rest( 'GET', 'sp-tsx-text/' . $top['id'], array( 'context' => 'edit', 'sp_page' => $home ) )->get_status() >= 400 );
	check( "A $role cannot write one", $save( $top, array( $name( $hero, 'copy_1' ) => 'x' ), $home )->get_status() >= 400 );
}
wp_set_current_user( 0 );
check( 'Nor can a visitor', $rest( 'GET', 'sp-tsx-text/' . $top['id'] )->get_status() >= 400 );
wp_set_current_user( $editor );

// A field this editor was not given cannot be named, whatever they send.
$first = $read( $home );
$top   = $record( $first, 'Hero' );
foreach ( array( 'heading_1' => 'the other branch', 'text_1' => 'the staff note', 'copy_4' => 'unread text' ) as $key => $what ) {
	eq( "A save cannot change $what", $save( $top, array( $name( $hero, $key ) => 'x' ), $home )->get_status(), 422 );
}
$forged         = $top;
$forged['_rev'] = explode( '.', $top['_rev'] )[0] . '.' . \SpacePress\Base64Url::encode( (string) wp_json_encode( array( $name( $hero, 'text_1' ) ) ) );
eq( 'Nor by naming it in the revision', $save( $forged, array( $name( $hero, 'text_1' ) => 'x' ), $home )->get_status(), 409 );
eq( 'Nor without the page that shows it, which is what a change is checked on', $rest( 'PUT', 'sp-tsx-text/' . $top['id'], array( $name( $hero, 'copy_1' ) => 'x', '_rev' => $top['_rev'] ) )->get_status(), 409 );
eq( 'Nor through the content', $rest( 'PUT', 'sp-tsx-text/' . $top['id'], array( 'content' => 'x' ) )->get_status(), 409 );
eq( 'An unsafe address is refused', $save( $record( $first, 'Closing banner' ), array( $name( $banner, 'card_href_1' ) => "java\tscript:alert(1)" ), $home )->get_status(), 422 );

// The preview marks what can be edited and shows a draft.
$preview = static function ( int $id, array $attrs ) use ( $rest ): string {
	$block = parse_blocks( get_post( $id )->post_content )[0];
	return $rest( 'POST', 'block-renderer/' . $block['blockName'], array( 'post_id' => $id, 'context' => 'edit', 'spEdit' => 1, 'attributes' => $attrs ) )->get_data()['rendered'] ?? '';
};
$attrs   = parse_blocks( $first['content']['raw'] )[0]['attrs'];
$shared  = static fn ( array $data ): array => array_filter( array_merge( ...array_map( static fn ( array $row ): array => $row, $data['tsxShared'] ) ), static fn ( $key ): bool => str_starts_with( (string) $key, 'c_' ), ARRAY_FILTER_USE_KEY );
$html    = $preview( $home, array( $name( $hero, 'copy_1' ) => 'Draft title' ) + $attrs + $shared( $first ) );
check( 'The canvas shows a marked draft of shared text', 1 === preg_match( '~<h1>\x{2063}[^<]*\x{2062}Draft title\x{2064}</h1>~u', $html ), $html );
check( 'And the text inside a template literal', 1 === preg_match( '~<p>\x{2063}[^<]*\x{2062}Opening one\x{2064}!</p>~u', $html ), $html );
check( 'Without the hidden branches', ! str_contains( $html, 'Staff note' ) && ! str_contains( $html, 'two' ) );
check( 'A field outside the page changes nothing', ! str_contains( $preview( $home, array( $name( $hero, 'text_1' ) => 'Probe' ) + $attrs ), 'Probe' ) );

// Saving shared text.
foreach ( array( '/', '/story/', '/es/', '/mixed/', '/plain/' ) as $path ) {
	$visit( $path );
}
// A prebuilt page can't be edited, and still shows the text of a file that is edited on another page.
$prebuild = static function (): void {
	for ( $i = 0; $i < 10 && as_has_scheduled_action( \SpacePress\Render\Prebuilt::ACTION, null, 'spacepress' ); $i++ ) {
		ActionScheduler_QueueRunner::instance()->run( 'SpacePress tests' );
	}
};
$prebuilt = static fn (): bool => isset( wpHttp( $url . '/built/' )['headers']['x-spacepress-prebuilt'] );
$prebuild();
eq( 'It is served prebuilt', $prebuilt(), true );
$purged = static function ( callable $write ): array {
	\SpacePress\Wp\Purges::flush();
	$GLOBALS['test_purges'] = array();
	$write();
	\SpacePress\Wp\Purges::flush();

	return array_merge( ...$GLOBALS['test_purges'] );
};
$closing = $record( $first, 'Closing banner' );
$stale   = $record( $read( $tale ), 'Closing banner' );
$answer  = null;
$paths   = $purged( static function () use ( &$answer, $save, $closing, $name, $banner, $home ): void { $answer = $save( $closing, array( $name( $banner, 'heading_1' ) => 'Closing "edit" & <more>' ), $home ); } );
eq( 'A shared heading saves', $answer->get_status(), 200 );
eq( 'And answers with the saved text', $answer->get_data()[ $name( $banner, 'heading_1' ) ], 'Closing "edit" & <more>' );
foreach ( array( '/', '/story/', '/plain/', '/built/' ) as $path ) {
	check( "Visitors see it on $path", str_contains( $visit( $path ), '<h2>Closing &quot;edit&quot; &amp; &lt;more&gt;</h2>' ) );
	check( "Which the save purged: $path", in_array( $path, $paths, true ), $paths );
}
check( 'And no page without it is purged', ! in_array( '/mixed/', $paths, true ) && ! in_array( '/es/', $paths, true ), $paths );
$refused = $save( $stale, array( $name( $banner, 'heading_1' ) => 'From the other page' ), $tale );
eq( 'The same text edited from another page is refused', array( $refused->get_status(), $refused->get_data()['code'] ), array( 409, 'sp_stale_revision' ) );
check( 'In words that name it', str_contains( $refused->get_data()['message'], 'Closing banner has changed' ) );
$again = $answer->get_data();
eq( 'The answer\'s revision saves again', $save( $again, array( $name( $banner, 'heading_1' ) => 'Closing edit' ), $home )->get_status(), 200 );
eq( 'Another record is not made stale', $save( $record( $first, 'Words' ), array( $name( $words, 'copy_1' ) => 'Opening edit' ), $home )->get_status(), 200 );
check( 'Text in a lib file changes on the page', str_contains( $visit( '/' ), '<p>Opening edit!</p>' ) && str_contains( $visit( '/es/' ), '<p>Opening two!</p>' ) );
$broken = $save( $record( $read( $home ), 'Closing banner' ), array( $name( $banner, 'badge__badge_label_1' ) => 'Moon' ), $home );
eq( 'A prop that is only a key cannot be changed', $broken->get_status(), 422 );

// What an agent learns about these saves, from the revisions they left.
$latest = $saves( '/' );
eq( 'Saves of shared text are told by the name of its file, newest first', array_slice( array_column( $latest, 'name' ), 0, 3 ), array( 'Words', 'Closing banner', 'Closing banner' ) );
eq( 'With the text as the page shows it', $latest[1]['changes'], array( array( 'before' => 'Closing "edit" &', 'after' => 'Closing edit' ) ) );
eq( 'Each is the revision of the shared record', array( get_post( $latest[1]['id'] )->post_type, get_post( $latest[1]['id'] )->post_parent ), array( 'revision', $closing['id'] ) );
eq( 'A page that shows only one of the files learns of that one', array_values( array_unique( array_column( $saves( '/story/' ), 'name' ) ) ), array( 'Closing banner' ) );

// A failure after the post is written rolls everything back.
$before  = get_option( 'sp_words_tsx_' . hash( 'sha256', "file:$banner" ) );
$current = $record( $read( $home ), 'Closing banner' );
$fail    = static fn () => throw new RuntimeException( 'Interrupted' );
add_filter( 'rest_prepare_sp_tsx_text', $fail, 20 );
eq( 'An interrupted save fails', $save( $current, array( $name( $banner, 'heading_1' ) => 'Lost' ), $home )->get_status(), 500 );
remove_filter( 'rest_prepare_sp_tsx_text', $fail, 20 );
eq( 'Its record is unchanged', array( get_option( 'sp_words_tsx_' . hash( 'sha256', "file:$banner" ) ), str_contains( $copied( get_post( $current['id'] )->post_content ), 'Lost' ) ), array( $before, false ) );
eq( 'And the same copy can be saved', $save( $current, array( $name( $banner, 'heading_1' ) => 'Closing kept' ), $home )->get_status(), 200 );

// Text of a file that only this page renders is saved with the page.
$page_save = static fn ( int $id, array $copy, array $change ) => $rest( 'POST', "sp-tsx-pages/$id", array( 'content' => serialize_block( array_replace_recursive( parse_blocks( $copy['content']['raw'] )[0], array( 'attrs' => $change ) ) ), '_rev' => $copy['_rev'] ) );
$copy      = $read( $tale );
$stored    = get_post( $tale )->post_content;
eq( 'The page saves its own component text', $page_save( $tale, $copy, array( $name( $story, 'heading_1' ) => 'Story edit' ) )->get_status(), 200 );
check( 'Visitors see it', str_contains( $visit( '/story/' ), '<h1>Story edit</h1>' ) );
eq( 'The stored document is the one an earlier build can read', get_post( $tale )->post_content, $stored );
// Pages can wait for other services, and nobody else can save meanwhile.
$renders = array();
$placed  = static function ( mixed $value ) use ( &$renders, $site ): mixed {
	if ( in_array( 'render_with', array_column( debug_backtrace( DEBUG_BACKTRACE_IGNORE_ARGS ), 'function' ), true ) ) { // phpcs:ignore WordPress.PHP.DevelopmentFunctions.error_log_debug_backtrace -- Tells what renders.
		$renders[] = $site->connection()->inTransaction();
	}
	return $value;
};
$now = $read( $tale );
add_filter( 'alloptions', $placed );
$answer = $page_save( $tale, $now, array( $name( $story, 'heading_1' ) => 'Story next' ) );
remove_filter( 'alloptions', $placed );
check( 'A page save renders pages, but none while it holds the lock', array( false ) === array_values( array_unique( $renders ) ), $renders );
eq( 'A save and its answer say the same as a read', array( $answer->get_status(), $answer->get_data()['tsxFields'] ?? null, $answer->get_data()['content']['raw'] ?? null ), array( 200, $read( $tale )['tsxFields'], $read( $tale )['content']['raw'] ) );
eq( 'The answer can be saved again', $page_save( $tale, $answer->get_data(), array( $name( $story, 'heading_1' ) => 'Story edit' ) )->get_status(), 200 );
$bare = $rest( 'POST', "sp-tsx-pages/$tale", array( 'title' => 'Other' ) );
eq( 'A save without content answers with a copy that can be saved', array( $bare->get_status(), $page_save( $tale, $bare->get_data(), array( $name( $story, 'heading_1' ) => 'Story edit' ) )->get_status() ), array( 200, 200 ) );
foreach ( array( 'without the revision' => array(), 'with the revision' => array( '_rev' => $read( $tale )['_rev'] ) ) as $how => $given ) {
	$renders = array();
	add_filter( 'alloptions', $placed );
	$bare = $rest( 'POST', "sp-tsx-pages/$tale", array( 'title' => 'Other' ) + $given );
	remove_filter( 'alloptions', $placed );
	eq( "Nor does one without content, $how", array( $bare->get_status(), array_values( array_unique( $renders ) ) ), array( 200, array( false ) ) );
}
eq( 'One with another revision is refused', $rest( 'POST', "sp-tsx-pages/$tale", array( 'title' => 'Other', '_rev' => 'x' ) )->get_status(), 409 );
eq( 'A stale copy is refused', $page_save( $tale, $copy, array( $name( $story, 'heading_1' ) => 'Late' ) )->get_status(), 409 );
$lost  = $read( $tale );
$block = parse_blocks( $lost['content']['raw'] )[0];
unset( $block['attrs'][ $name( $story, 'heading_1' ) ] );
eq( 'A save that lost a text is refused, never filled in', $rest( 'POST', "sp-tsx-pages/$tale", array( 'content' => serialize_block( $block ), '_rev' => $lost['_rev'] ) )->get_status(), 422 );
$copy = $read( $tale );
eq( 'An ordinary save keeps the text', array( $page_save( $tale, $copy, array() )->get_status(), str_contains( $visit( '/story/' ), 'Story edit' ) ), array( 200, true ) );
$revisions = $rest( 'GET', "sp-tsx-pages/$tale/revisions", array( 'context' => 'edit' ) )->get_data();
check( 'The history shows both texts', str_contains( (string) wp_json_encode( $revisions ), 'Story edit' ) && str_contains( (string) wp_json_encode( end( $revisions ) ), 'Story words' ) );
wp_restore_post_revision( end( $revisions )['id'] );
check( 'A restore brings the earlier text back', str_contains( $visit( '/story/' ), '<h1>Story words</h1>' ) );

// Text in the page's own document that only an administrator's page shows.
$site->actAs( 'admin' );
eq( 'An administrator edits the staff note', $page_save( $tale, $read( $tale ), array( $name( $story, 'text_1' ) => 'Story staff secret' ) )->get_status(), 200 );
wp_set_current_user( $editor );
$copy = $read( $tale );
$all  = (string) wp_json_encode( array( $copy, $rest( 'GET', "sp-tsx-pages/$tale" )->get_data(), $rest( 'GET', "sp-tsx-pages/$tale/revisions", array( 'context' => 'edit' ) )->get_data() ) );
check( 'An editor reads it neither in the page nor in its history', ! str_contains( $all, 'secret' ) && ! str_contains( $all, 'Story staff note' ), $all );
eq( 'A search of page documents does not find it', $rest( 'GET', 'sp-tsx-pages', array( 'context' => 'edit', 'status' => 'private', 'search' => 'secret' ) )->get_data(), array() );
$page_history = array_values( wp_get_post_revisions( $tale ) );
check( 'Nor does the comparison screen show it', ! str_contains( (string) wp_json_encode( wp_get_revision_ui_diff( $tale, end( $page_history )->ID, $page_history[0]->ID ) ), 'secret' ) );
require_once ABSPATH . 'wp-admin/includes/export.php';
$written = static function (): string {
	ob_start();
	@export_wp( array( 'content' => 'all' ) ); // phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- It sends headers.
	return (string) ob_get_clean();
};
$export  = $written();
check( 'Nor does the export file', str_contains( $export, '<wp:post_type><![CDATA[sp_tsx_page]]>' ) && ! str_contains( $export, 'secret' ) && ! str_contains( $export, $story ), $export );
eq( 'An editor\'s save keeps what they cannot see', array( $page_save( $tale, $copy, array( $name( $story, 'heading_1' ) => 'Story kept' ) )->get_status(), EditableTsx::text( "file:$story", 'text_1', 'Story staff note' ) ), array( 200, 'Story staff secret' ) );
try {
	EditableTsx::changes( 0, false, 50, true );
	check( 'Nor can they export it', false );
} catch ( \SpacePress\HttpError $error ) {
	eq( 'Nor can they export it', array( $error->errorCode, str_contains( $error->getMessage(), 'secret' ) ), array( 'component_text_hidden', false ) );
}
// A host can have a CLI of its own.
$told = static function ( callable $ask ): string {
	try {
		$ask();
	} catch ( \SpacePress\HttpError $error ) {
		return $error->getMessage();
	}
	return '';
};
$as_host = static function ( mixed $command, callable $ask ) use ( $told ): string {
	$name = static fn (): mixed => $command;
	add_filter( 'sp_sync_command', $name );
	try {
		return $told( $ask );
	} finally {
		remove_filter( 'sp_sync_command', $name );
	}
};
$export_all = static fn () => EditableTsx::changes( 0, false, 50, true );
$no_page    = 'This site has pending edits to text that no page shows this account. Run spacepress sync as an administrator.';
eq( 'They are told which command to run', $told( $export_all ), $no_page );
eq( 'Which is the host\'s own', $as_host( 'host pull --pages', $export_all ), str_replace( 'spacepress sync', 'host pull --pages', $no_page ) );
eq( 'And stays the usual one when the host gives none', array( $as_host( '', $export_all ), $as_host( null, $export_all ) ), array( $no_page, $no_page ) );
$site->actAs( 'admin' );
eq( 'The administrator takes it back', $page_save( $tale, $read( $tale ), array( $name( $story, 'text_1' ) => 'Story staff note' ) )->get_status(), 200 );
eq( 'A deliberate revert is exported too', (array) array_column( EditableTsx::changes()['records'], null, 'file' )[ $story ]['overrides'], array( 'heading_1' => 'Story kept', 'text_1' => 'Story staff note' ) );
wp_set_current_user( $editor );

// The administrator's edits above are in the history. An editor learns of none of them.
$site->actAs( 'editor' );
foreach ( array( '/', '/es/', '/story/' ) as $path ) {
	$told = (string) wp_json_encode( $saves( $path ) );
	foreach ( $private as $text ) {
		check( "The saves of $path hold no text its editor does not receive: $text", ! str_contains( $told, $text ) );
	}
}
$site->actAs( 'admin' );

// Restoring a record.
$history = array_values( wp_get_post_revisions( $current['id'], array( 'order' => 'ASC' ) ) );
wp_restore_post_revision( $history[0]->ID );
check( 'A record can be restored to the text in the code', str_contains( $visit( '/' ), '<h2>Closing words</h2>' ) );

// Sync.
$changes = static fn ( bool $components = true ): array => array_column( EditableTsx::changes( 0, false, 50, $components )['records'], null, 'file' );
$site->actAs( 'admin' );
$pending = $changes();
eq( 'Only edited fields are exported, by file', array( (array) $pending[ $words ]['overrides'], $pending[ $words ]['kind'], $pending[ $words ]['base'] ), array( array( 'copy_1' => 'Opening edit' ), 'tsx-file', $app['editableTsxFiles'][ $words ]['sourceHash'] ) );
try {
	// It pulls the pages it knows first, then follows the cursor.
	$known = EditableTsx::changes( 0, false, 50, false );
	eq( 'An earlier CLI gets only page records', array_diff( array_column( $known['records'], 'kind' ), array( 'tsx' ) ), array() );
	EditableTsx::changes( $known['next'], false, 50, false );
	check( 'An earlier CLI is stopped', false );
} catch ( \SpacePress\HttpError $error ) {
	eq( 'An earlier CLI is stopped', $error->errorCode, 'tsx_sync_required' );
}
$export_old = static fn () => EditableTsx::changes( $known['next'], false, 50, false );
eq( 'With what to do', $told( $export_old ), 'This site has pending edits to text in component files. Update the SpacePress CLI and run spacepress sync before pushing.' );
eq( 'In the host\'s words', $as_host( 'host pull --pages', $export_old ), 'This site has pending edits to text in component files. Update your CLI first, then run host pull --pages before pushing.' );
wp_set_current_user( $editor );
update_option( 'sp_words_tsx_' . hash( 'sha256', "file:$story" ), array( 'overrides' => array( 'heading_1' => 'Story kept' ) ) + get_option( 'sp_words_tsx_' . hash( 'sha256', "file:$story" ) ), true );
check( 'An editor exports what their pages show', isset( $changes()[ $words ], $changes()[ $story ] ) );

// A public render reads its options without a query per file.
wp_cache_flush();
wp_load_alloptions();
$queries = $GLOBALS['wpdb']->num_queries;
EditableTsx::text( "file:$banner", 'heading_1', 'Closing words' );
EditableTsx::text( 'file:components/site-footer.tsx', 'text_1', 'Footer words' );
EditableTsx::text( "file:$hero", 'heading_2', 'Branch one' );
eq( 'Text of three files costs no query', $GLOBALS['wpdb']->num_queries, $queries );

// The next build: one file changed in code. Its edits wait, and the others stay live.
$option = static fn ( string $file ): string => 'sp_words_tsx_' . hash( 'sha256', "file:$file" );
$moved  = get_option( $option( $words ) );
update_option( $option( $words ), array( 'sourceHash' => str_repeat( 'a', 64 ) ) + $moved, true );
$banner_now = $record( $read( $home ), 'Closing banner' );
eq( 'The other file still saves', $save( $banner_now, array( $name( $banner, 'heading_1' ) => 'Still live' ), $home )->get_status(), 200 );
$body = $visit( '/' );
check( 'The changed file serves its own text, and the other its edit', str_contains( $body, 'Opening one!' ) && str_contains( $body, 'Still live' ) );
// A build is a new request. This one remembers the text it read before.
$self = ( new ReflectionProperty( EditableTsx::class, 'instance' ) )->getValue();
( new ReflectionProperty( EditableTsx::class, 'values' ) )->setValue( $self, array() );
( new ReflectionProperty( EditableTsx::class, 'seen' ) )->setValue( $self, array() );
$held = $read( $home );
eq( 'The editor is told which file waits', $held['tsxHeld'], array( 'Words' ) );
check( 'Its fields cannot be edited meanwhile', ! isset( $held['tsxFields'][ $name( $words, 'copy_1' ) ] ) );
EditableTsx::ensure_post( $route( '/' ) );
$site->actAs( 'admin' );
eq( 'Nothing pending is dropped', (array) $changes()[ $words ]['overrides'], array( 'copy_1' => 'Opening edit' ) );
wp_set_current_user( $editor );
// A build that has the edit in its code ends the wait, for good.
update_option( $option( $words ), array( 'sourceHash' => str_repeat( 'a', 64 ), 'overrides' => array( 'copy_1' => 'Opening one' ) ) + $moved, true );
// Files made with the edit go too, or a rollback would serve them. This build need not prebuild anything.
$prebuild();
$old_build = dirname( \SpacePress\Render\Prebuilt::dir() ) . '/0123456789abcdef';
wp_mkdir_p( $old_build );
file_put_contents( "$old_build/index.html", 'Opening edit' );
// Only directories are builds.
$stray = dirname( $old_build ) . '/fedcba9876543210';
file_put_contents( $stray, 'x' );
// A page rendered while the edit is being marked still has it.
$late = static function () use ( $old_build ): void {
	wp_mkdir_p( $old_build );
	file_put_contents( "$old_build/index.html", 'Opening edit' );
};
add_action( 'update_option_' . $option( $words ), $late );
eq( 'Two builds have files', array( $prebuilt(), is_file( "$old_build/index.html" ) ), array( true, true ) );
$builder = new ReflectionProperty( \SpacePress\Render\Prebuilt::class, 'plugin' );
$mounted = $builder->getValue();
$builder->setValue( null, null );
EditableTsx::install();
$builder->setValue( null, $mounted );
remove_action( 'update_option_' . $option( $words ), $late );
eq( 'A stray file stays', is_file( $stray ), true );
unlink( $stray );
eq( 'Neither has any once the edit is in the code', array( $prebuilt(), is_dir( $old_build ) ), array( false, false ) );
$prebuild();
EditableTsx::install();
eq( 'Installing the same build again drops nothing', $prebuilt(), true );
eq( 'An incorporated edit is no longer pending', array( isset( $changes()[ $words ] ), get_option( $option( $words ) )['published'] ?? null ), array( false, true ) );
EditableTsx::ensure_post( $route( '/' ) );
$fresh = $record( $read( $home ), 'Words' );
eq( 'And the record opens for new edits', $save( $fresh, array( $name( $words, 'copy_1' ) => 'Opening again' ), $home )->get_status(), 200 );

// Text that only an administrator's page shows, in files that editors can open. Nothing tells an editor what it says.
$rating  = 'components/rating.tsx';
$plan    = 'components/secret-plan.tsx';
$margin  = $name( $rating, 'price__staff_label_1' );
$margin_key = 'price__staff_label_1';
$live    = static fn ( string $file, string $key ): mixed => get_option( $option( $file ) )['overrides'][ $key ] ?? null;
$note    = $name( $story, 'text_1' );
$site->actAs( 'admin' );
$one = $open( '/one/' );
eq( 'An administrator edits a prop only they see', $save( $record( $read( $one ), 'Rating' ), array( $margin => 'Zebra margin' ), $one )->get_status(), 200 );
eq( 'And a file only they see', $save( $record( $read( $one ), 'Secret plan' ), array( $name( $plan, 'text_1' ) => 'Quokka plan' ), $one )->get_status(), 200 );
eq( 'And text saved with a page', $page_save( $tale, $read( $tale ), array( $note => 'Zebra note' ) )->get_status(), 200 );
$ids = array( $record( $read( $one ), 'Rating' )['id'], $record( $read( $one ), 'Secret plan' )['id'] );
// An earlier runtime can serve this database again, and it prints and searches what is stored.
$plain = "post_content LIKE '%Zebra%' OR post_content LIKE '%Quokka%' OR post_content LIKE '%Story edit%' OR post_excerpt LIKE '%Zebra%' OR post_excerpt LIKE '%Quokka%' OR post_excerpt LIKE '%Story edit%'";
eq( 'No document and no revision holds component text itself', $GLOBALS['wpdb']->get_col( "SELECT ID FROM {$GLOBALS['wpdb']->posts} WHERE $plain" ), array() );
check( 'All three name it', str_contains( $copied( get_post( $tale )->post_excerpt ), 'Zebra note' ) && str_contains( $copied( get_post( $ids[0] )->post_content ), 'Zebra margin' ) && str_contains( $copied( get_post( $ids[1] )->post_content ), 'Quokka plan' ) );
$steps = count( wp_get_post_revisions( $tale ) );
$held  = get_post_meta( $tale, '_sp_tsx_texts' );
eq( 'The same text saved again', $page_save( $tale, $read( $tale ), array( $note => 'Zebra note' ) )->get_status(), 200 );
eq( 'Is no new step in the history', count( wp_get_post_revisions( $tale ) ), $steps );
eq( 'And no new copy', get_post_meta( $tale, '_sp_tsx_texts' ), $held );
$rows = get_post_meta( $tale, '_sp_tsx_texts' );
$open( '/story/' );
eq( 'Opening the page adds no copy', get_post_meta( $tale, '_sp_tsx_texts' ), $rows );
// A reference counts in its own document only.
$noted  = array_key_first( wp_get_post_revisions( $tale ) );
$foreign = get_post( $tale )->post_excerpt;
$stand_in = $open( '/faq/' );
$faq_text = get_post( $stand_in )->post_excerpt;
wp_update_post( wp_slash( array( 'ID' => $stand_in, 'post_excerpt' => $foreign ) ) );
$texts_of = static fn ( int $id ): ?array => ( new ReflectionMethod( EditableTsx::class, 'stored_texts' ) )->invoke( ( new ReflectionProperty( EditableTsx::class, 'instance' ) )->getValue(), $story, $foreign, $id );
eq( 'It leads to the text only from there', array( $texts_of( $tale )['text_1'] ?? null, $texts_of( $stand_in ) ), array( 'Zebra note', null ) );
eq( 'In another one it brings nothing', $copied( get_post( $stand_in )->post_excerpt ), $copied( $faq_text ) );
// Someone deletes the texts of the history.
$rows = get_post_meta( $tale, '_sp_tsx_texts' );
$seen_by_all = $visit( '/story/' );
check( 'Visitors see the live text', str_contains( $seen_by_all, '<h1>Story kept</h1>' ), $seen_by_all );
$log  = (string) ini_get( 'error_log' );
$said = $site->dir . '/copies.log';
ini_set( 'error_log', $said );
delete_post_meta( $tale, '_sp_tsx_texts' );
wp_restore_post_revision( array_key_last( wp_get_post_revisions( $tale ) ) );
eq( 'A copy that is gone changes no text', $live( $story, 'text_1' ), 'Zebra note' );
eq( 'Visitors see the same', $visit( '/story/' ), $seen_by_all );
eq( 'The page opens and saves', $page_save( $tale, $read( $tale ), array( $note => 'Zebra later' ) )->get_status(), 200 );
eq( 'With the new text', $live( $story, 'text_1' ), 'Zebra later' );
ini_set( 'error_log', $log );
$past = static fn ( string $of ): array => $rest( 'GET', "$of/revisions", array( 'context' => 'edit' ) )->get_data();
$oldest = array_key_last( wp_get_post_revisions( $tale ) );
$told = array_column( $past( "sp-tsx-pages/$tale" ), 'content', 'id' );
check( 'The editor is told that its text is gone', str_contains( $told[ $oldest ]['raw'], '"_spGone":true' ), $told[ $oldest ] );
eq( 'And can restore the rest of it', $rest( 'POST', "sp-tsx-pages/$tale", array( 'content' => $told[ $oldest ]['raw'], '_rev' => $read( $tale )['_rev'] ) )->get_status(), 200 );
eq( 'Which changes no hidden text and stores no mark', array( $live( $story, 'text_1' ), str_contains( get_post( $tale )->post_content, '_spGone' ) ), array( 'Zebra later', false ) );
check( 'One that has its text is not marked', ! str_contains( $told[ array_key_first( $told ) ]['raw'], '_spGone' ), $told );
$kept_rows = get_post_meta( $ids[0], '_sp_tsx_texts' );
$gone_of   = static fn (): array => array_unique( array_column( $rest( 'GET', "sp-tsx-text/$ids[0]/revisions", array( 'context' => 'edit', 'sp_page' => $one ) )->get_data(), 'textGone' ) );
eq( 'Shared text has its history', $gone_of(), array( false ) );
delete_post_meta( $ids[0], '_sp_tsx_texts' );
eq( 'And says so when it is gone', $gone_of(), array( true ) );
foreach ( $kept_rows as $row ) {
	add_post_meta( $ids[0], '_sp_tsx_texts', wp_slash( $row ) );
}
check( 'And the log says why', str_contains( (string) file_get_contents( $said ), "The document $tale names a copy of component text that is not in its meta" ) );
foreach ( $rows as $row ) {
	add_post_meta( $tale, '_sp_tsx_texts', wp_slash( $row ) );
}
wp_restore_post_revision( $noted );
eq( 'With them back, so is the history', $live( $story, 'text_1' ), 'Zebra note' );
// The live text can be newer than any copy, as after someone restored only the options. A revision that
// brings no text of its own keeps it: its copy is gone, or was made to another version of the file.
require_once ABSPATH . 'wp-admin/includes/post.php';
$newer = static function ( string $file, string $key, string $text ) use ( $option ): void {
	$entry = get_option( $option( $file ) );
	update_option( $option( $file ), array( 'overrides' => array( $key => $text ) + $entry['overrides'] ) + $entry, true );
};
( static function () use ( $app, $copied, $ids, $live, $margin, $margin_key, $note, $one, $page_save, $rating, $read, $record, $rest, $save, $story, $tale, $newer ): void {
	foreach ( array( 'Zebra older', 'Zebra margin' ) as $text ) {
		eq( "The shared text says $text", $save( $record( $read( $one ), 'Rating' ), array( $margin => $text ), $one )->get_status(), 200 );
	}
	eq( 'The page has an older text too', array( $page_save( $tale, $read( $tale ), array( $note => 'Zebra older' ) )->get_status(), $page_save( $tale, $read( $tale ), array( $note => 'Zebra note' ) )->get_status() ), array( 200, 200 ) );
	foreach ( array( $ids[0] => array( $rating, $margin_key, 'post_content', 'Zebra margin' ), $tale => array( $story, 'text_1', 'post_excerpt', 'Zebra note' ) ) as $document => list( $file, $key, $part, $was ) ) {
		$old = array_values( array_filter( wp_get_post_revisions( $document ), static fn ( WP_Post $copy ): bool => str_contains( $copied( $copy->$part ), 'Zebra older' ) ) );
		eq( "One revision of $file has the older text", count( $old ), 1 );
		$all = get_post_meta( $document, '_sp_tsx_texts' );
		$own = get_post( $document )->$part;
		foreach ( array( 'is gone' => null, 'is of another version' => str_repeat( 'c', 64 ) ) as $how => $version ) {
			foreach ( $all as $row ) {
				if ( str_contains( $row, 'Zebra older' ) ) {
					delete_post_meta( $document, '_sp_tsx_texts', wp_slash( $row ) );
					if ( null !== $version ) {
						add_post_meta( $document, '_sp_tsx_texts', wp_slash( str_replace( $app['editableTsxFiles'][ $file ]['sourceHash'], $version, $row ) ) );
					}
				}
			}
			$newer( $file, $key, 'Zebra newer' );
			wp_restore_post_revision( $old[0]->ID );
			eq( "Restoring a revision whose copy $how keeps the newer text of $file", $live( $file, $key ), 'Zebra newer' );
			check( "And the document of $file has it when the copy $how", str_contains( $copied( get_post( $document )->$part ), 'Zebra newer' ), $copied( get_post( $document )->$part ) );
			$newer( $file, $key, 'Zebra newest' );
			wp_restore_post_revision( wp_create_post_autosave( wp_slash( array( 'post_ID' => $document, 'post_type' => get_post_type( $document ), 'post_title' => 'x', 'post_content' => $old[0]->post_content . ' ', 'post_excerpt' => $old[0]->post_excerpt ) ) ) );
			eq( "So does an autosave that names a copy which $how", $live( $file, $key ), 'Zebra newest' );
			if ( $document === $ids[0] ) {
				$shared = $record( $read( $one ), 'Rating' );
				eq( "And a save through the API when the copy $how", array( $rest( 'POST', "sp-tsx-text/$document", array( 'content' => $old[0]->post_content, '_rev' => $shared['_rev'], 'sp_page' => $one ) )->get_status(), $live( $file, $key ) ), array( 200, 'Zebra newest' ) );
			}
			// As it was, for what follows.
			delete_post_meta( $document, '_sp_tsx_texts' );
			foreach ( $all as $row ) {
				add_post_meta( $document, '_sp_tsx_texts', wp_slash( $row ) );
			}
			$newer( $file, $key, $was );
			$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( $part => $own ), array( 'ID' => $document ) );
			clean_post_cache( $document );
		}
		// A write that hands back the copy the document has, or none, changes no text, whatever a plugin adds to it.
		$hook = 'post_content' === $part ? 'content_save_pre' : 'excerpt_save_pre';
		$adds = array(
			'nothing'          => null,
			'a line after it'  => static fn ( string $text ): string => $text . "\n",
			'a line before it' => static fn ( string $text ): string => "\n" . $text,
			'an attribute'     => static fn ( string $text ): string => str_replace( '} /-->', wp_slash( ',"' ) . 'more' . wp_slash( '":"x"' ) . '} /-->', $text ),
		);
		foreach ( $adds as $what => $add ) {
			foreach ( array( 'only a title' => array( 'post_title' => 'x' ), 'empty content' => array( $part => '' ) ) as $with => $write ) {
				$newer( $file, $key, 'Zebra newer' );
				null === $add || add_filter( $hook, $add, 5 );
				wp_update_post( array( 'ID' => $document ) + $write );
				null === $add || remove_filter( $hook, $add, 5 );
				eq( "A write with $with keeps the newer text of $file when a plugin adds $what", array( $live( $file, $key ), str_contains( $copied( get_post( $document )->$part ), 'Zebra newer' ) ), array( 'Zebra newer', true ) );
				check( "Nothing of the plugin is stored: $with, $what", ! str_contains( get_post( $document )->$part, 'more' ) );
				$newer( $file, $key, $was );
				$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( $part => $own ), array( 'ID' => $document ) );
				clean_post_cache( $document );
				delete_post_meta( $document, '_sp_tsx_texts' );
				foreach ( $all as $row ) {
					add_post_meta( $document, '_sp_tsx_texts', wp_slash( $row ) );
				}
			}
		}
		add_filter( $hook, $adds['a line after it'], 5 );
		wp_restore_post_revision( $old[0]->ID );
		remove_filter( $hook, $adds['a line after it'], 5 );
		eq( "An older text of $file still comes back then", $live( $file, $key ), 'Zebra older' );
		$newer( $file, $key, $was );
		$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( $part => $own ), array( 'ID' => $document ) );
		clean_post_cache( $document );
	}
} )();
// Someone else deletes the last revision that has a text, while it is being restored.
eq( 'A text for one revision', $page_save( $tale, $read( $tale ), array( $note => 'Zebra crossed' ) )->get_status(), 200 );
eq( 'And another after it', $page_save( $tale, $read( $tale ), array( $note => 'Zebra note' ) )->get_status(), 200 );
$crossed = array_filter( wp_get_post_revisions( $tale ), static fn ( WP_Post $old ): bool => str_contains( $copied( $old->post_excerpt ), 'Zebra crossed' ) );
eq( 'Only one has it', count( $crossed ), 1 );
$delete = static function ( array $data ) use ( &$delete, $crossed ): array {
	if ( 'sp_tsx_page' === $data['post_type'] ) {
		remove_filter( 'wp_insert_post_data', $delete, PHP_INT_MAX );
		wp_delete_post_revision( array_key_first( $crossed ) );
	}
	return $data;
};
add_filter( 'wp_insert_post_data', $delete, PHP_INT_MAX );
wp_restore_post_revision( array_key_first( $crossed ) );
eq( 'The revision is gone, and its text is back', array( get_post( array_key_first( $crossed ) ), $live( $story, 'text_1' ), str_contains( $copied( get_post( $tale )->post_excerpt ), 'Zebra crossed' ) ), array( null, 'Zebra crossed', true ) );
eq( 'And changes again', $page_save( $tale, $read( $tale ), array( $note => 'Zebra note' ) )->get_status(), 200 );
// The text goes with the last revision that has it.
eq( 'Another text', $page_save( $tale, $read( $tale ), array( $note => 'Zebra once' ) )->get_status(), 200 );
eq( 'And the first one again', $page_save( $tale, $read( $tale ), array( $note => 'Zebra note' ) )->get_status(), 200 );
$holds = static fn ( string $text ): array => array_values( array_filter( get_post_meta( $tale, '_sp_tsx_texts' ), static fn ( string $row ): bool => str_contains( $row, $text ) ) );
eq( 'Is kept for its revision', count( $holds( 'Zebra once' ) ), 1 );
foreach ( wp_get_post_revisions( $tale ) as $revision ) {
	if ( str_contains( $copied( $revision->post_excerpt ), 'Zebra once' ) ) {
		wp_delete_post_revision( $revision->ID );
	}
}
eq( 'And goes with it', array( $holds( 'Zebra once' ), count( $holds( 'Zebra note' ) ) > 0 ), array( array(), true ) );
wp_set_current_user( $editor );
$open( '/two/' );
foreach ( array( "sp-tsx-text/$ids[0]/revisions", "sp-tsx-pages/$tale/revisions" ) as $history ) {
	foreach ( array( 'Zebra', 'Quokka' ) as $word ) {
		eq( "A search of $history finds no $word", count( $rest( 'GET', $history, array( 'context' => 'edit', 'search' => $word ) )->get_data() ), 0 );
	}
}
foreach ( array( array( 'post_excerpt' ), array( 'post_content' ), array( 'post_title', 'post_excerpt', 'post_content' ) ) as $columns ) {
	foreach ( array( 'sp-tsx-pages', 'sp-tsx-text', "sp-tsx-pages/$tale/revisions" ) as $list ) {
		eq( "Nor does one of $list by " . implode( ', ', $columns ), count( $rest( 'GET', $list, array( 'context' => 'edit', 'search' => 'Zebra', 'search_columns' => $columns ) + ( str_ends_with( $list, 'revisions' ) ? array() : array( 'status' => 'private' ) ) )->get_data() ), 0 );
	}
}
$ordered = '';
$watch   = static function ( string $query ) use ( &$ordered ): string {
	$ordered = str_contains( $query, 'zebra' ) && str_contains( $query, 'ORDER BY' ) ? substr( $query, (int) strrpos( $query, 'ORDER BY' ) ) : $ordered;
	return $query;
};
add_filter( 'query', $watch );
foreach ( array( 'sp-tsx-pages', 'sp-tsx-text', "sp-tsx-pages/$tale/revisions" ) as $list ) {
	foreach ( array( 'zebra note' => array( 'orderby' => 'relevance' ), 'zebra margin' => array() ) as $words_sought => $order ) {
		$ordered = '';
		$rest( 'GET', $list, $order + array( 'context' => 'edit', 'search' => $words_sought ) + ( str_ends_with( $list, 'revisions' ) ? array() : array( 'status' => 'private' ) ) );
		check( "The order of matches in $list says nothing either", '' !== $ordered && ! str_contains( $ordered, 'LIKE' ), $ordered );
	}
}
// wp-admin's list passes on whatever its address says.
$orders = array( '', '0', 'relevance', '%72elevance', '%2572elevance', 'relevance%20', 'meta_value', 'post_excerpt', 'none', false, array(), array( 'relevance' => 'ASC' ), array( '%72elevance' => 'ASC' ), array( 'date' => 'ASC', 'relevance' => 'DESC' ) );
foreach ( array( 'sp_tsx_page', 'sp_tsx_text' ) as $type ) {
	foreach ( $orders as $at => $order ) {
		$ordered = '';
		new WP_Query( array( 'post_type' => $type, 'post_status' => 'private', 's' => "zebra note $at", 'orderby' => $order ) );
		check( "Nor does any other order of $type: " . wp_json_encode( $order ), '' !== $ordered && ! str_contains( $ordered, 'LIKE' ), $ordered );
	}
	$ordered = '';
	new WP_Query( array( 'post_type' => $type, 'post_status' => 'private', 's' => 'zebra by title', 'orderby' => 'title', 'order' => 'ASC' ) );
	check( "And $type can still be sorted", str_contains( $ordered, 'post_title ASC' ), $ordered );
}
remove_filter( 'query', $watch );
check( 'A record they see no text of is not listed', ! in_array( $ids[1], array_column( $rest( 'GET', 'sp-tsx-text', array( 'context' => 'edit', 'status' => 'private' ) )->get_data(), 'id' ), true ) );
$total = static function ( array $query ) use ( $rest ): array {
	$list = $rest( 'GET', 'sp-tsx-text', $query + array( 'context' => 'edit', 'status' => 'private' ) );
	return array( (int) $list->get_headers()['X-WP-Total'], count( $list->get_data() ) );
};
// A role that may edit and publish pages, but not open private ones.
add_role( 'helper', 'Helper', array( 'read' => true, 'edit_pages' => true, 'publish_pages' => true, 'edit_others_pages' => true, 'edit_published_pages' => true ) );
wp_set_current_user( wp_insert_user( array( 'user_login' => 'helper', 'user_pass' => 'x', 'role' => 'helper' ) ) );
$found = static fn ( string $word ): int => (int) ( $rest( 'GET', 'sp-tsx-pages', array( 'context' => 'edit', 'status' => 'private', 'search' => $word ) )->get_headers()['X-WP-Total'] ?? 0 );
eq( 'The number of matches tells them nothing about a document they cannot open', $found( 'sp-tsx' ), 0 );
$pages_of = new ReflectionProperty( EditableTsx::class, 'pages' );
$story_id = $route( '/story/' ) ?? array_search( '/story', array_column( $app['editableTsx'], 'path', 'route' ), true );
$closed   = ( new ReflectionClass( EditableTsx::class ) )->newInstanceWithoutConstructor();
$pages_of->setValue( $closed, array( $story_id => array( 'open' => false ) + $app['editableTsx'][ $story_id ] ) );
( new ReflectionProperty( EditableTsx::class, 'files' ) )->setValue( $closed, array() );
( new ReflectionProperty( EditableTsx::class, 'plugin' ) )->setValue( $closed, $site->plugin() );
$running  = new ReflectionProperty( EditableTsx::class, 'instance' );
$editing  = $running->getValue();
$own_edit = get_option( 'sp_words_tsx_' . hash( 'sha256', (string) $story_id ) );
update_option( 'sp_words_tsx_' . hash( 'sha256', (string) $story_id ), array( 'save' => 'x', 'overrides' => array( 'text_1' => 'Own edit' ) ) + $own_edit, true );
$running->setValue( null, $closed );
$got = array( count( EditableTsx::changes( 0 )['records'] ) );
wp_set_current_user( $editor );
$got[] = count( EditableTsx::changes( 0 )['records'] );
$running->setValue( null, $editing );
$export_pages = static fn () => \SpacePress\Wp\Facade::route( $site->plugin(), 'GET', '/sync/pages/export', array(), '' );
eq( 'As a CLI that knows no edits to a page\'s code', $as_host( ' host pull --pages ', $export_pages ), 'This site has pending TSX page edits. Update your CLI first, then run host pull --pages before pushing.' );
update_option( 'sp_words_tsx_' . hash( 'sha256', (string) $story_id ), $own_edit, true );
eq( 'Nor do they get the saved edits of a page that does not opt in, and an editor does', $got, array( 0, 1 ) );
check( 'An editor finds the documents they can open', $found( 'sp-tsx' ) > 0 );
$listed = $total( array() );
eq( 'Nor counted', $listed[0], $listed[1] );
eq( 'Nor found by its number', $total( array( 'include' => array( $ids[1] ) ) ), array( 0, 0 ) );
eq( 'Nor by leaving out others', $total( array( 'include' => $ids, 'exclude' => array( $ids[0] ) ) ), array( 0, 0 ) );
eq( 'One they see text of is', $total( array( 'include' => $ids ) ), array( 1, 1 ) );
eq( 'Nor is its history', $rest( 'GET', "sp-tsx-text/$ids[1]/revisions", array( 'context' => 'edit' ) )->get_status(), 403 );
$self   = ( new ReflectionProperty( EditableTsx::class, 'instance' ) )->getValue();
$judged = new ReflectionProperty( EditableTsx::class, 'judged' );
$seen   = new ReflectionProperty( EditableTsx::class, 'seen' );
$seen->setValue( $self, array() );
$judged->setValue( $self, 60.0 );
eq( 'Nor may anyone open a record when finding a page that shows it takes too long', array( current_user_can( 'edit_post', $ids[0] ), $seen->getValue( $self ) ), array( false, array() ) );
eq( 'The next request looks again', $rest( 'GET', "sp-tsx-text/$ids[0]", array( 'context' => 'edit' ) )->get_status(), 200 );
$answers = array( $read( $one ), $rest( 'GET', 'sp-tsx-text', array( 'context' => 'edit', 'status' => 'private' ) )->get_data(), $rest( 'GET', "sp-tsx-text/$ids[1]", array( 'context' => 'edit', 'sp_page' => $one ) )->get_data(), $rest( 'PUT', "sp-tsx-text/$ids[1]", array( 'title' => 'x' ) )->get_data(), EditableTsx::changes( 0, true ) );
$told    = (string) wp_json_encode( $answers );
check( 'Not even the name of the file', 1 !== preg_match( '/secret.plan|zebra|quokka|margin/i', $told ), $told );
check( 'The post list prints none of it', '' === get_the_excerpt( $tale ) );
$refusal = new WP_Error( 'refused' );
$nothing = static fn (): mixed => null;
add_filter( 'get_the_excerpt', $nothing, PHP_INT_MAX - 1 );
$plain_post = get_post( wp_insert_post( array( 'post_title' => 'Plain', 'post_status' => 'publish' ) ) );
eq( 'What another plugin put in place of a post or an excerpt passes through', array( apply_filters( 'xmlrpc_prepare_post', $refusal, get_post( $home, ARRAY_A ), array() ), apply_filters( 'get_the_excerpt', 'x', $plain_post ) ), array( $refusal, null ) );
remove_filter( 'get_the_excerpt', $nothing, PHP_INT_MAX - 1 );
// These run for every post of a site. Whatever core and plugins hand over, they answer as if they were not there.
$with = static function ( string $hook, mixed $value, callable $act ): mixed {
	$put = static fn (): mixed => $value;
	add_filter( $hook, $put, 9 );
	try {
		return $act();
	} finally {
		remove_filter( $hook, $put, 9 );
	}
};
$by_object = wp_insert_post( (object) array( 'post_title' => 'By object', 'post_status' => 'publish' ) );
$by_string = wp_insert_post( 'post_title=By string&post_status=publish' );
eq( 'A post can be saved from an object and from a query string', array( get_the_title( $by_object ), get_the_title( $by_string ) ), array( 'By object', 'By string' ) );
foreach ( array( 'post_title', array( 'post_title' ), null, false ) as $columns ) {
	$found_plain = $with( 'post_search_columns', $columns, static fn (): array => get_posts( array( 's' => 'By object', 'fields' => 'ids' ) ) );
	eq( 'A search works with the columns ' . wp_json_encode( $columns ), $found_plain, array( $by_object ) );
}
foreach ( array( $refusal, null, array( 'x' ) ) as $answer ) {
	eq( 'A revision another plugin answered for passes through', $with( 'rest_prepare_revision', $answer, static fn (): mixed => apply_filters( 'rest_prepare_revision', new WP_REST_Response(), $plain_post, new WP_REST_Request() ) ), $answer );
}
$current = $GLOBALS['post'] ?? null;
$GLOBALS['post'] = $plain_post; // Core takes no post for the current one.
foreach ( array( $by_object, $plain_post, (object) array( 'ID' => $by_object ), array( 'ID' => $by_object ), false, null ) as $given ) {
	eq( 'An excerpt can be asked for with any post', apply_filters( 'get_the_excerpt', 'Short', $given ), 'Short' );
}
$GLOBALS['post'] = $current;
foreach ( array( $plain_post, null, array( 'x' ) ) as $given ) {
	eq( 'Other hooks take what is not theirs', array( apply_filters( 'xmlrpc_prepare_post', array( 'post_content' => 'x' ), $given, array() ), apply_filters( 'block_editor_settings_all', array( 'autosave' => array() ), $given )['autosave'], apply_filters( '_wp_post_revision_field_post_content', 'x', null, $given, 'to' ) ), array( array( 'post_content' => 'x' ), array(), 'x' ) );
}
eq( 'But a stored text stays hidden, however it is asked for', array( apply_filters( 'get_the_excerpt', 'Zebra', $tale ), apply_filters( 'xmlrpc_prepare_post', array( 'post_excerpt' => 'Zebra' ), get_post( $tale ), array() ) ), array( '', array() ) );
$site->actAs( 'admin' );
eq( 'Other people\'s records keep their names', $record( $read( $one ), 'Secret plan' )['title']['raw'], 'Secret plan' );
wp_set_current_user( $editor );

// Nor can an editor change it by another way of writing a post.
$plant = static fn ( string $stored, string $was ): string => str_replace( (string) wp_json_encode( $was ), '"Planted"', $copied( $stored ), $planted ) . ( 1 === $planted ? '' : throw new RuntimeException( "No $was to replace" ) );
wp_update_post( wp_slash( array( 'ID' => $tale, 'post_excerpt' => $plant( get_post( $tale )->post_excerpt, 'Zebra note' ) ) ) );
wp_update_post( wp_slash( array( 'ID' => $ids[0], 'post_content' => $plant( get_post( $ids[0] )->post_content, 'Zebra margin' ) ) ) );
eq( 'A save outside REST changes nothing hidden', array( $live( $story, 'text_1' ), $live( $rating, $margin_key ) ), array( 'Zebra note', 'Zebra margin' ) );
foreach ( array( $tale, $ids[0] ) as $id ) {
	$old = array_values( wp_get_post_revisions( $id, array( 'order' => 'ASC' ) ) );
	wp_restore_post_revision( $old[0]->ID );
}
eq( 'Or the oldest revision', array( $live( $story, 'text_1' ), $live( $rating, $margin_key ) ), array( 'Zebra note', 'Zebra margin' ) );

// Nor through wp-admin's bulk edit, which can name any post and give it another parent.
require_once ABSPATH . 'wp-admin/includes/admin.php';
$bulk    = static fn ( int $id, array $change ): array => bulk_edit_posts( $change + array( 'post_type' => 'page', '_status' => -1, 'post' => array( $id ) ) );
$mine    = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_title' => 'Mine', 'post_author' => $editor ) );
$history = static fn ( int $id ): array => array_map( static fn ( WP_Post $post ): array => array( $post->post_parent, $post->post_content, $post->post_excerpt ), wp_get_post_revisions( $id ) );
eq( 'Bulk edit works on their own page', $bulk( $mine, array( 'post_excerpt' => 'Mine' ) )['updated'], array( $mine ) );
foreach ( array( $tale => 'excerpt', $ids[0] => 'content' ) as $id => $part ) {
	$was = $history( $id );
	$one_revision = array_key_first( array_filter( $was, static fn ( array $stored ): bool => str_contains( $copied( $stored[1] ) . $copied( $stored[2] ), 'Zebra' ) ) );
	$bulk( $one_revision, array( 'post_parent' => $mine ) );
	$bulk( $one_revision, array( $part => 'Planted' ) );
	eq( "A stored revision of $id stays where and as it is", $history( $id ), $was );
	eq( 'And the other page shows none', $rest( 'GET', "pages/$mine/revisions/$one_revision", array( 'context' => 'edit' ) )->get_status(), 404 );
	$bulk( $id, array( 'post_parent' => $mine ) );
	eq( "The document $id gets no parent", get_post( $id )->post_parent, 0 );
	// Even if it has one, the comparison screen shows nothing hidden.
	$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_parent' => $mine ), array( 'ID' => $id ) );
	clean_post_cache( $id );
	$diff = (string) wp_json_encode( wp_get_revision_ui_diff( $id, 0, $id ) );
	check( 'And the comparison screen shows none of its text', '[' === $diff[0] && ! str_contains( $diff, 'Zebra' ), $diff );
	$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_parent' => 0 ), array( 'ID' => $id ) );
	clean_post_cache( $id );
}
// Nor can a revision of their own page, or a new one, be put into that history.
foreach ( array( $tale => 'post_excerpt', $ids[0] => 'post_content' ) as $id => $part ) {
	wp_update_post( array( 'ID' => $mine, 'post_content' => "For $id" ) );
	$own     = array_key_first( wp_get_post_revisions( $mine ) );
	$was     = $history( $id );
	$planted = str_replace( 'Zebra', 'Planted', get_post( $id )->$part );
	$bulk( $own, array( 'post_parent' => $id, substr( $part, 5 ) => $planted ) );
	eq( "A revision of their own page does not join the history of $id", array( get_post( $own )->post_parent, $history( $id ) ), array( $mine, $was ) );
	$new = wp_insert_post( wp_slash( array( 'post_type' => 'revision', 'post_status' => 'inherit', 'post_parent' => $id, 'post_name' => "$id-revision-v1", 'post_title' => 'x', $part => $planted ) ) );
	check( 'And a new one holds what the document holds', ! str_contains( (string) wp_json_encode( get_post( $new ) ), 'Planted' ) && get_post( $new )->$part === get_post( $id )->$part, get_post( $new ) );
	wp_delete_post_revision( $new );
}
eq( 'All of it is still as it was', array( $live( $story, 'text_1' ), $live( $rating, $margin_key ) ), array( 'Zebra note', 'Zebra margin' ) );

// A text can contain the marks that tell which text a page shows, whole or finished by the text's own mark.
$forge = static function ( string $hidden ) use ( $name, $rating, $margin, $one, $record, $read, $save, $live, $rest, $ids, $preview, $shared ): void {
	$heading = $name( $rating, 'heading_1' );
	$typed   = $live( $rating, 'heading_1' ) ?? 'Rating words';
	$mark    = \SpacePress\Content\Blocks::mark( $hidden, array( 'kind' => 'text' ), $margin, true );
	foreach ( array( $mark, substr( $mark, 0, -strlen( "\u{2064}" ) ) ) as $forged ) {
		eq( 'A text with a mark in it saves', $save( $record( $read( $one ), 'Rating' ), array( $heading => 'Rating ' . $forged ), $one )->get_status(), 200 );
		$told = (string) wp_json_encode( array( $read( $one ), $rest( 'GET', "sp-tsx-text/$ids[0]/revisions", array( 'context' => 'edit', 'sp_page' => $one ) )->get_data() ) );
		check( 'And gets its writer no other field', ! str_contains( $told, $margin ), $told );
		$opened = $read( $one );
		$canvas = $preview( $one, parse_blocks( $opened['content']['raw'] )[0]['attrs'] + $shared( $opened ) );
		$path   = substr( \SpacePress\Content\Blocks::mark( 'x', array( 'kind' => 'url' ), $margin ), 1 + strlen( "\u{2063}" ), -strlen( "\u{2064}" ) );
		check( 'Nor binds a part of the canvas to one', str_contains( $canvas, "\u{2063}" ) && ! str_contains( $canvas, $path ), $canvas );
	}
	eq( 'And can be put right', $save( $record( $read( $one ), 'Rating' ), array( $heading => $typed ), $one )->get_status(), 200 );
};

// A copy read as an administrator is no use to someone who no longer is one.
$site->actAs( 'admin' );
$held_copy = $record( $read( $one ), 'Rating' );
$person    = wp_get_current_user();
$person->set_role( 'editor' );
$late = $save( $held_copy, array( $margin => 'Planted' ), $one )->get_status();
$person->set_role( 'administrator' );
$seen->setValue( $self, array() ); // The next request looks again.
eq( 'A copy from before a role change is refused', array( $late, $live( $rating, $margin_key ) ), array( 409, 'Zebra margin' ) );

// An emptied text says nothing by itself, so it is not one that everybody sees.
$site->actAs( 'admin' );
eq( 'An administrator empties both', array( $save( $record( $read( $one ), 'Rating' ), array( $margin => '' ), $one )->get_status(), $page_save( $tale, $read( $tale ), array( $note => '' ) )->get_status() ), array( 200, 200 ) );
wp_set_current_user( $editor );
$told = (string) wp_json_encode( array( $read( $one ), $read( $tale ), $rest( 'GET', "sp-tsx-text/$ids[0]/revisions", array( 'context' => 'edit', 'sp_page' => $one ) )->get_data(), $rest( 'GET', "sp-tsx-pages/$tale/revisions", array( 'context' => 'edit' ) )->get_data() ) );
check( 'An editor still gets neither field, nor what it said', ! str_contains( $told, $margin ) && ! str_contains( $told, $note ) && ! str_contains( $told, 'Zebra' ) && ! str_contains( $told, 'Margin words' ), $told );
$forge( '' );
$site->actAs( 'admin' );
eq( 'An administrator fills one again', $save( $record( $read( $one ), 'Rating' ), array( $margin => 'Zebra margin' ), $one )->get_status(), 200 );
wp_set_current_user( $editor );
$forge( 'Zebra margin' );
$words_field = $name( $rating, 'heading_1' );
eq( 'They can empty one they see', $save( $record( $read( $one ), 'Rating' ), array( $words_field => '' ), $one )->get_status(), 200 );
eq( 'And still get it', $record( $read( $one ), 'Rating' )[ $words_field ] ?? null, '' );
eq( 'To fill it again', $save( $record( $read( $one ), 'Rating' ), array( $words_field => 'Rating edit' ), $one )->get_status(), 200 );

// One text used in two ways.
$fields = array_column( $read( $one )['tsxFields'], 'label' );
check( 'A child used as a key leaves the other text editable', isset( $read( $one )['tsxFields'][ $words_field ], $read( $one )['tsxFields'][ $name( $rating, 'badge_label_1' ) ] ), $fields );
check( 'A prop that takes only some strings is no field', ! in_array( 'New', array_map( static fn ( array $field ): string => (string) $field['default'], $app['editableTsxFiles'][ $rating ]['fields'] ), true ) || ! isset( $read( $one )['tsxFields'][ $name( $rating, 'tag_title_1' ) ] ) );
// A type can take only some strings, at any depth. Another one would not compile after a sync.
$shelf  = 'components/shelf.tsx';
$stand  = $open( '/shelf/' );
$given  = $read( $stand );
$offers = array();
foreach ( $app['editableTsxFiles'][ $shelf ]['fields'] as $key => $field ) {
	if ( isset( $given['tsxFields'][ $name( $shelf, $key ) ] ) ) {
		$offers[] = is_string( $field['default'] ) ? $field['default'] : implode( ',', array_merge( ...array_map( 'array_values', $field['default'] ) ) );
	}
}
sort( $offers );
eq( 'Only text that can say anything is a field', $offers, array( 'Both words', 'Card row words', 'Chip words', 'Deal words', 'Info words', 'Note words', 'Plain words', 'Plan words', 'Shelf words' ) );

// Text in a constant follows it to every page, also to one whose own text stays in code.
$hours = 'lib/hours.ts';
$open_ = $name( $hours, 'copy_1' );
eq( 'A page that does not opt in is named beside the text it shows', $given['tsxFields'][ $open_ ]['sharedWith'] ?? null, array( '/awning/', '/blind/', '/call/', '/door/', '/eave/', '/window/' ) );
check( 'A page whose code hides it from them is not', ! str_contains( (string) wp_json_encode( $given ), 'hush' ) && ! empty( $given['tsxFields'][ $open_ ]['sharedMore'] ), $given['tsxFields'][ $open_ ] );
$who = get_current_user_id();
$site->actAs( 'admin' );
eq( 'Someone who gets that page sees it named', $read( $stand )['tsxFields'][ $open_ ]['sharedWith'], array( '/awning/', '/blind/', '/call/', '/door/', '/eave/', '/hush/', '/window/' ) );
wp_set_current_user( $who );
$visit( '/window/' );
eq( 'The text saves', $save( $record( $given, 'Hours' ), array( $open_ => 'Hours edit' ), $stand )->get_status(), 200 );
check( 'And changes on both', str_contains( $visit( '/shelf/' ), '<h1>Hours edit</h1>' ) && str_contains( $visit( '/window/' ), '<h1>Hours edit</h1>' ) );
check( 'Text only another page shows stays there', ! isset( $given['tsxFields'][ $name( $hours, 'copy_2' ) ] ) && str_contains( $visit( '/window/a/' ), 'Late words' ) );

$refused = $save( $record( $read( $one ), 'Rating' ), array( $name( $rating, 'badge_label_1' ) => 'Moon' ), $one );
eq( 'A text that breaks another page is refused', array( $refused->get_status(), str_contains( $refused->get_data()['message'], 'Another page' ) ), array( 422, true ) );
$visit( '/two/' );

// A page with a pattern for its path has no address to check, so it falls back to its code.
$planet = 'components/planet.tsx';
$sign   = $name( $planet, 'sign_label_1' );
$phrase = $name( $planet, 'text_1' );
check( 'Text on such a page is said to show elsewhere', ! empty( $read( $one )['tsxFields'][ $sign ]['sharedMore'] ), $read( $one )['tsxFields'][ $sign ] ?? null );
eq( 'Its text saves', $save( $record( $read( $one ), 'Planet' ), array( $phrase => 'Planet edit' ), $one )->get_status(), 200 );
check( 'And shows there', str_contains( $visit( '/note/a/' ), 'Planet edit' ) );
eq( 'Text it uses as a key saves too', $save( $record( $read( $one ), 'Planet' ), array( $sign => 'Moon' ), $one )->get_status(), 200 );
check( 'Where it is shown, it changes', str_contains( $visit( '/one/' ), '<b>Moon</b>' ) );
$note_page = $visit( '/note/a/' );
check( 'Where it is a key, visitors still get the page', str_contains( $note_page, '<i>+</i>' ) && str_contains( $note_page, 'Planet words' ), $note_page );
check( 'A cache keeps that copy for nobody', ! str_contains( wpFetch( $url . '/note/a/' )['cache'], 'public' ), wpFetch( $url . '/note/a/' ) );
eq( 'A page that redirects still does', array( wpGet( "$url/go/a/" )['status'], str_ends_with( (string) wpGet( "$url/go/a/" )['location'], '/one/' ) ), array( 302, true ) );
eq( 'And one that has nothing to show', wpGet( "$url/gone/a/" )['status'], 404 );
$region = AppRouter::instance()->liveRegion( \SpacePress\Wp\Address::of( '/live/a/' ), 'before', new \SpacePress\Viewer( null ) )['html'];
check( 'A live region says what its page says', str_contains( $region, 'Planet words' ) && str_contains( $region, 'Comet' ) && str_contains( $visit( '/live/a/' ), 'Planet words' ), $region );
foreach ( array( '/framed/a/' => 'inside', '/regions/a/' => 'first' ) as $path => $id ) {
	$region = AppRouter::instance()->liveRegion( \SpacePress\Wp\Address::of( $path ), $id, new \SpacePress\Viewer( null ) )['html'];
	check( "Also where another part of the page fails: $path", str_contains( $region, 'Planet words' ) && str_contains( $region, 'Comet' ) && str_contains( $visit( $path ), 'Planet words' ), $region );
}
$runs = 0;
$stop = static function ( Throwable $error ) use ( &$runs ): Closure {
	return static function () use ( &$runs, $error ): never {
		++$runs;
		EditableTsx::text( 'file:components/planet.tsx', 'text_1', 'Planet words' );
		throw $error;
	};
};
$ends = static function ( Closure $render ) use ( &$runs ): array {
	$runs = 0;
	try {
		return array( EditableTsx::with_edits( $render ), $runs );
	} catch ( Throwable $error ) {
		return array( $error->getMessage(), $runs );
	}
};
eq( 'A page that fails by itself runs twice, and fails as it did', $ends( $stop( new RuntimeException( 'Own fault' ) ) ), array( 'Own fault', 2 ) );
eq( 'A denied one runs once', $ends( $stop( new \SpacePress\HttpError( 403, 'no', 'Denied' ) ) ), array( 'Denied', 1 ) );
$fails = static function ( Closure $page ) use ( $ends ): bool {
	return \SpacePress\Render\Live::capture(
		'any',
		static function () use ( $page, $ends ): string {
			$ends( $page );
			return '';
		}
	)['unseen'];
};
$once  = 0;
$short = static function () use ( &$once ): string {
	EditableTsx::text( 'file:components/planet.tsx', 'text_1', 'Planet words' );
	if ( 1 === ++$once ) {
		throw new RuntimeException( 'Failed once' );
	}
	return 'shown';
};
eq( 'A region asks again after a failure that may pass, and not after a render that works', array( $fails( $short ), $fails( $short ) ), array( true, false ) );
$tries = 0;
$lost  = static function () use ( &$tries ): never {
	EditableTsx::text( 'file:components/planet.tsx', 'text_1', 'Planet words' );
	throw 1 === ++$tries ? new \SpacePress\HttpError( 404, 'not_found', 'Nothing here' ) : new \SpacePress\Wp\DbError( 'Lost connection', 2013 );
};
eq( 'A database that fails while the page renders from its code is not hidden', array( $ends( $lost )[0], $tries ), array( 'Lost connection', 2 ) );
$look = $name( 'components/moon.tsx', 'sign_label_1' );
eq( 'A text that a page looks something up by saves', $save( $record( $read( $one ), 'Moon' ), array( $look => 'Io' ), $one )->get_status(), 200 );
check( 'And hides no page', str_contains( $visit( '/lookup/a/' ), '<b>found</b>' ) );
eq( 'Until the text fits again', $save( $record( $read( $one ), 'Planet' ), array( $sign => 'Comet' ), $one )->get_status(), 200 );
check( 'Which brings the edits back', str_contains( $visit( '/note/a/' ), 'Planet edit' ) );
$region = AppRouter::instance()->liveRegion( \SpacePress\Wp\Address::of( '/framed/a/' ), 'inside', new \SpacePress\Viewer( null ) );
check( 'And to its regions', str_contains( $region['html'], 'Planet edit' ), $region );
try {
	$region = AppRouter::instance()->liveRegion( \SpacePress\Wp\Address::of( '/flaky/a/' ), 'inside', new \SpacePress\Viewer( null ) );
} catch ( Throwable $error ) {
	$region = $error::class;
}
eq( 'A layout that fails with any text fails its page and its region', array( wpGet( "$url/flaky/a/" )['status'], $region ), array( 500, \SpacePress\JsError::class ) );

// A page can make a request while it is rendered. That is no new request to spend time on.
$inside = ( new ReflectionClass( EditableTsx::class ) )->getProperty( 'instance' )->getValue();
$spent  = new ReflectionProperty( EditableTsx::class, 'judged' );
$draws  = new ReflectionProperty( EditableTsx::class, 'preview' );
$spent->setValue( $inside, 4.0 );
$draws->setValue( null, array( 'blog' => 0 ) );
$rest( 'GET', 'types' );
$draws->setValue( null, null );
eq( 'A request made by a page leaves the time limit alone', $spent->getValue( $inside ), 4.0 );
$rest( 'GET', 'types' );
eq( 'The next one starts over', $spent->getValue( $inside ), 0.0 );

// Whoever may not write HTML can still write text, and saves what others wrote as it is.
$strict = static fn ( array $caps, string $cap ): array => 'unfiltered_html' === $cap ? array( 'do_not_allow' ) : $caps;
wp_set_current_user( $editor );
add_filter( 'map_meta_cap', $strict, 10, 2 );
kses_init();
$faq    = $open( '/faq/' );
$q      = 'components/q&a.tsx';
$ask    = $name( $q, 'heading_1' );
$answer = $name( $q, 'text_1' );
$title  = array_key_first( $app['editableTsx'][ $route( '/faq/' ) ]['fields'] );
$hero_tag = array_search( 'Use <Hero> now', parse_blocks( $read( $faq )['content']['raw'] )[0]['attrs'], true );
check( 'Whoever opens a page first, its text keeps what looks like a tag', is_string( $hero_tag ) );
eq( 'Saving another text of the page', $page_save( $faq, $read( $faq ), array( $title => 'Faq edited', $answer => 'Answer edited' ) )->get_status(), 200 );
$kept = static fn (): array => array( EditableTsx::text( $route( '/faq/' ), $hero_tag, 'Use <Hero> now' ), $live( $q, 'text_2' ) ?? 'Press <Enter> key' );
eq( 'Leaves it alone', $kept(), array( 'Use <Hero> now', 'Press <Enter> key' ) );
remove_filter( 'map_meta_cap', $strict, 10 );
$site->actAs( 'admin' );
kses_init();
$tags = 'Use <Live> & "quotes" \\ here';
eq( 'An administrator writes text that looks like a tag', $page_save( $faq, $read( $faq ), array( $answer => $tags, $title => 'Page <one> & two' ) )->get_status(), 200 );
$tagged = max( array_keys( wp_get_post_revisions( $faq ) ) );
wp_set_current_user( $editor );
add_filter( 'map_meta_cap', $strict, 10, 2 );
kses_init();
foreach ( array( 'Rock < Roll', '5 > 4 && 3 <4', 'AT&T; &copy', '<3 "you" \\ \\u0026', 'a -- b --> c' ) as $plain ) {
	eq( "Text without a tag stays as typed: $plain", array( $page_save( $faq, $read( $faq ), array( $ask => $plain ) )->get_status(), $live( $q, 'heading_1' ) ), array( 200, $plain ) );
}
eq( 'And changes nothing else', array( $live( $q, 'text_1' ), EditableTsx::text( $route( '/faq/' ), $title, '' ) ), array( $tags, 'Page <one> & two' ) );
$page_save( $faq, $read( $faq ), array( $ask => 'Hi <img src=x onerror=alert(1)>', $title => '<script>go()</script>Title' ) );
check( 'But no script', ! str_contains( $live( $q, 'heading_1' ), 'onerror' ) && ! str_contains( EditableTsx::text( $route( '/faq/' ), $title, '' ), '<script' ), $live( $q, 'heading_1' ) );
$page_save( $faq, $read( $faq ), array( $ask => ' ' ) );
eq( 'A text of only spaces is an empty one, which a sync can write', $live( $q, 'heading_1' ), '' );
$guess = static function ( string $text ) use ( $q, $copied ): string {
	$id = wp_insert_post( wp_slash( array( 'post_content' => get_comment_delimited_block_content( 'sp-tsx/text', array( '_spFiles' => array( $q => array( 'texts' => array( 'text_1' => $text ) ) ) ), '' ) ) ) );
	return parse_blocks( $copied( get_post( $id )->post_content ) )[0]['attrs']['_spFiles'][ $q ]['texts']['text_1'];
};
eq( 'An ordinary post does not tell what a text says', $guess( $tags ) === $tags, false );
$page_save( $faq, $read( $faq ), array( $ask => 'Ends with <' ) );
eq( 'Nor half of a tag', $live( $q, 'heading_1' ), 'Ends with &lt;' );
$page_save( $faq, $read( $faq ), array( $ask => "\u{a0}\u{2003}" ) );
eq( 'Any other space is empty too', $live( $q, 'heading_1' ), '' );
$page_save( $faq, $read( $faq ), array( $title => 'Plain title', $answer => 'Plain answer' ) );
wp_restore_post_revision( $tagged );
eq( 'A restored revision has the text it had', array( EditableTsx::text( $route( '/faq/' ), $title, '' ), $live( $q, 'text_1' ) ), array( 'Page <one> & two', $tags ) );
wp_update_post( wp_slash( array( 'ID' => $faq, 'post_content' => str_replace( 'Page \u003cone\u003e', 'Page \u003ctwo\u003e', get_post( $faq )->post_content ) ) ) );
check( 'New text that looks like a tag is still filtered', ! str_contains( EditableTsx::text( $route( '/faq/' ), $title, '' ), '<two>' ), EditableTsx::text( $route( '/faq/' ), $title, '' ) );
remove_filter( 'map_meta_cap', $strict, 10 );
kses_init();
check( 'Text of the layout around WordPress pages is said to show elsewhere', ! empty( $read( $open( '/mixed/' ) )['tsxFields'][ $name( 'components/site-footer.tsx', 'text_1' ) ]['sharedMore'] ) );

// Text that a page passes to a component as markup or as data.
$own   = 'app/mixed/page.tsx';
$parts = array_map( static fn ( string $key ): string => $name( $own, $key ), array( 'accent' => 'text_2', 'lede' => 'slab__lede_1', 'steps' => 'tiles__steps_1' ) );
$mixed = $open( '/mixed/' );
$copy  = $read( $mixed );
$attrs = parse_blocks( $copy['content']['raw'] )[0]['attrs'];
eq( 'Markup and data in a prop are fields of the page', array( $attrs[ $parts['accent'] ] ?? null, $attrs[ $parts['lede'] ] ?? null, array_column( $attrs[ $parts['steps'] ] ?? array(), 'title' ) ), array( 'accent', 'Slab lede', array( 'Tile one', 'Tile two' ) ) );
eq( 'Which are not shared', array( isset( $copy['tsxFields'][ $parts['accent'] ]['sharedName'] ), array_column( array_column( $copy['tsxShared'], 'title' ), 'raw' ) ), array( false, array( 'Site footer' ) ) );
$order = array_merge( ...$copy['tsxSections'] );
$place = static fn ( string $key ): int|false => array_search( true, array_map( static fn ( array $line ): bool => in_array( $key, $line, true ), $order ), true );
check( 'The sidebar has them where the page shows them, a sentence together', in_array( array( $name( $own, 'text_1' ), $parts['accent'] ), $order, true ) && $place( 'heading_1' ) < $place( $parts['lede'] ) && $place( $parts['lede'] ) < $place( $parts['steps'] ), $copy['tsxSections'] );
$told = (string) wp_json_encode( $copy );
foreach ( array( 'Layoff plan', 'Fired one', 'Fired why', 'Private summary', 'Comet' ) as $text ) {
	check( "Not one that the component leaves out for them, or only tests: $text", ! str_contains( $told, $text ), $told );
}
$html = $preview( $mixed, $attrs );
check( 'The canvas marks both', 1 === preg_match( '~<mark>\x{2063}[^<]*\x{2062}accent\x{2064}</mark>~u', $html ) && 1 === preg_match( '~<b>\x{2063}[^<]*\x{2062}Tile two\x{2064}</b>~u', $html ), $html );
check( 'And the texts beside one that a component tests', 1 === preg_match( '~<p>\x{2063}[^<]*\x{2062}Fact words\x{2064}</p><p><i>\x{2063}[^<]*\x{2062}Fact rich\x{2064}</i>\x{2063}[^<]*\x{2062}Fact caption\x{2064}</p>~u', $html ), $html );
$steps   = $attrs[ $parts['steps'] ];
$steps[] = array( 'title' => 'Tile three', 'body' => 'Body three' );
eq( 'They save', $page_save( $mixed, $copy, array( $parts['accent'] => 'edited accent', $parts['steps'] => $steps ) )->get_status(), 200 );
$body = $visit( '/mixed/' );
check( 'And visitors see them', str_contains( $body, '<h2>Slab <mark>edited accent</mark></h2>' ) && str_contains( $body, '<b>Tile three</b><span>Body three</span>' ), $body );
// Code that runs in PHP opens the stored document, which has none of the component text.
EditableTsx::ensure_post( $route( '/mixed/' ) );
$block                       = parse_blocks( get_post( $mixed )->post_content )[0];
$block['attrs']['heading_1'] = 'Page from PHP';
eq( 'A PHP editor saves the page and keeps that text', array( $rest( 'POST', "sp-tsx-pages/$mixed", array( 'content' => serialize_block( $block ) ) )->get_status(), $live( $own, 'text_2' ), str_contains( $visit( '/mixed/' ), '<h1>Page from PHP</h1>' ) ), array( 200, 'edited accent', true ) );
// A component that uses a prop as a key gets it without a mark.
$signs = $open( '/signs/' );
$html  = $preview( $signs, parse_blocks( $read( $signs )['content']['raw'] )[0]['attrs'] );
check( 'A page without any component text shows, with its other texts marked', str_contains( $html, '<i>7</i>' ) && 1 === preg_match( '~<h1>\x{2063}~u', $html ), $html );
$many  = $open( '/tags/' );
$attrs = parse_blocks( $read( $many )['content']['raw'] )[0]['attrs'];
$html  = $preview( $many, $attrs );
check( 'So does one with it', str_contains( $html, '<i>7</i>' ) && 1 === preg_match( '~<h1>\x{2063}~u', $html ) && 1 === preg_match( '~<p>\x{2063}[^<]*\x{2062}Tag text 0~u', $html ), $html );
$tag_texts = array_map( static fn ( int $i ): string => "Tag text $i", array_diff( range( 0, 19 ), array( 5, 15 ) ) );
eq( 'Texts and props that no component tests are all offered', array_diff( array( 'Tags lede', 'Tags title', ...$tag_texts ), $attrs ), array() );
check( 'And those that one tests are not', ! in_array( 'sale', $attrs, true ), $attrs );
$attrs['heading_1'] = "Tags\u{2064} page";
check( 'A character that marks are made of leaves the marks of the page', 1 === preg_match( '~<p>\x{2063}[^<]*\x{2062}Tag text 0~u', $preview( $many, $attrs ) ) );
eq( 'Also once it is saved', $page_save( $many, $read( $many ), array( 'heading_1' => $attrs['heading_1'] ) )->get_status(), 200 );
check( 'It leaves the component text editable', in_array( 'Tag text 0', parse_blocks( $read( $many )['content']['raw'] )[0]['attrs'], true ) );
$secret = $name( $own, 'text_3' );
eq( 'Text that is left out cannot be written', array( $page_save( $mixed, $read( $mixed ), array( $secret => 'Planted' ) )->get_status(), $live( $own, 'text_3' ) ), array( 422, null ) );
$site->actAs( 'admin' );
$export = EditableTsx::changes( 0 )['records'];
eq( 'A sync gets them for the page file', array_column( $export, 'overrides', 'file' )[ $own ]->text_2 ?? null, 'edited accent' );
check( 'An administrator sees it', str_contains( (string) wp_json_encode( $read( $mixed ) ), 'Layoff plan in March' ) );
eq( 'And can edit it', $page_save( $mixed, $read( $mixed ), array( $secret => 'Layoff plan in May' ) )->get_status(), 200 );
wp_set_current_user( $editor );
check( 'Which tells an editor nothing', ! str_contains( (string) wp_json_encode( $read( $mixed ) ), 'May' ) );
eq( 'A build from before lists had a third kind still works', EditableTsx::list( 'none', 'x', new \SpacePress\JsArray( array( 'a' ) ) )->a, array( 'a' ) );

// What the code said at each publish is a step in the history of both kinds of document.
$count = count( wp_get_post_revisions( $ids[0] ) );
update_option( $option( $rating ), array( 'sourceHash' => str_repeat( 'b', 64 ), 'overrides' => array() ) + get_option( $option( $rating ) ), true );
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_content' => str_replace( $app['editableTsxFiles'][ $rating ]['sourceHash'], str_repeat( 'b', 64 ), $copied( get_post( $ids[0] )->post_content ) ) ), array( 'ID' => $ids[0] ) );
clean_post_cache( $ids[0] );
$open( '/one/' );
eq( 'Opening a record after a publish adds one', count( wp_get_post_revisions( $ids[0] ) ), $count + 2 );

// A page's history starts from the text it has, also when that was saved while other pages shared the file.
$heading = $option( $story );
update_option( $heading, array( 'overrides' => array( 'heading_1' => 'Edited while shared' ) ) + get_option( $heading ), true );
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_excerpt' => '' ), array( 'ID' => $tale ) );
clean_post_cache( $tale );
( new ReflectionProperty( EditableTsx::class, 'values' ) )->setValue( $self, array() );
( new ReflectionProperty( EditableTsx::class, 'seen' ) )->setValue( $self, array() );
$empty = wp_save_post_revision( $tale );
$open( '/story/' );
check( 'Opening the page records it', str_contains( $copied( get_post( $tale )->post_excerpt ), 'Edited while shared' ) );
wp_restore_post_revision( $empty );
eq( 'And a copy that says nothing about the file changes none of it', $live( $story, 'heading_1' ), 'Edited while shared' );

// A file that only this page still shows moves to its document, although its own code stays the same.
$entry = get_option( $heading );
update_option( $heading, array( 'post' => $ids[0], 'record' => $ids[0] ) + $entry, true );
( new ReflectionProperty( EditableTsx::class, 'values' ) )->setValue( $self, array() );
( new ReflectionProperty( EditableTsx::class, 'seen' ) )->setValue( $self, array() );
$site->actAs( 'admin' );
eq( 'Until then its history has the file\'s name', array_column( EditableTsx::changes( 0, true )['records'], 'title', 'file' )[ $story ], $app['editableTsxFiles'][ $story ]['name'] );
wp_set_current_user( $editor );
$open( '/story/' );
eq( 'With the edits it had', array( get_option( $heading )['post'], get_option( $heading )['overrides'] ), array( $tale, $entry['overrides'] ) );
$site->actAs( 'admin' );
$past = array_column( EditableTsx::changes( 0, true )['records'], null, 'file' )[ $story ];
eq( 'And the history is that of the page', array( $past['postId'], $past['title'] ), array( $tale, get_post( $tale )->post_title ) );
$zero = array_key_first( wp_get_post_revisions( $tale ) );
update_metadata( 'post', $zero, ( new ReflectionClassConstant( \SpacePress\Wp\RevisionVersions::class, 'KEY' ) )->getValue(), '0' );
eq( 'A version can be called 0', \SpacePress\Wp\RevisionVersions::of( $zero ), '0' );
wp_set_current_user( $editor );

// A shared file whose edits a page kept for a while: its record catches up when it is shared again.
$site->actAs( 'admin' );
$of_plan = $option( $plan );
$before  = get_option( $of_plan );
$later   = array( 'text_1' => 'Quokka kept by a page' );
update_option( $of_plan, array( 'post' => $tale, 'overrides' => $later ) + $before, true );
( new ReflectionProperty( EditableTsx::class, 'values' ) )->setValue( $self, array() );
( new ReflectionProperty( EditableTsx::class, 'seen' ) )->setValue( $self, array() );
$open( '/one/' );
eq( 'It is the same record', get_option( $of_plan )['post'], $before['record'] ?? $before['post'] );
wp_update_post( array( 'ID' => get_option( $of_plan )['post'], 'comment_status' => 'closed' ) );
eq( 'A write that changes no text keeps the later one', $live( $plan, 'text_1' ), $later['text_1'] );
check( 'Which is in its history', str_contains( implode( array_map( static fn ( WP_Post $old ): string => $copied( $old->post_content ), wp_get_post_revisions( get_option( $of_plan )['post'] ) ) ), $later['text_1'] ) );
$past = array_column( EditableTsx::changes( 0, true )['records'], null, 'file' );
eq( 'The history of shared text has its name, a page\'s the page\'s', array( $past[ $plan ]['title'], $past[ $story ]['title'] ), array( 'Secret plan', get_post( $tale )->post_title ) );
wp_set_current_user( $editor );

// A copy of the site whose saved texts an export masked shows the texts of the code.
$masked = array_filter( wp_load_alloptions(), static fn ( string $key ): bool => str_starts_with( $key, 'sp_words_tsx_' ), ARRAY_FILTER_USE_KEY );
check( 'There are saved texts to mask', array() !== $masked );
$forget_all = static function () use ( $self ): void {
	( new ReflectionProperty( EditableTsx::class, 'values' ) )->setValue( $self, array() );
	( new ReflectionProperty( EditableTsx::class, 'seen' ) )->setValue( $self, array() );
};
foreach ( array_keys( $masked ) as $key ) {
	update_option( $key, '[redacted]', true );
}
$forget_all();
check( 'Visitors get the page', str_contains( $visit( '/story/' ), '<h1>Story words</h1>' ) );
$copy_id = $open( '/story/' );
check( 'It opens for an editor', is_int( $copy_id ), $copy_id );
eq( 'And saves', array( $page_save( $copy_id, $read( $copy_id ), array( $name( $story, 'heading_1' ) => 'Story on the copy' ) )->get_status(), $live( $story, 'heading_1' ) ), array( 200, 'Story on the copy' ) );
foreach ( $masked as $key => $value ) {
	update_option( $key, maybe_unserialize( $value ), true );
}
$forget_all();

// Saved edits that are only damaged are never written over.
$of_story = $option( $story );
$whole    = (string) wp_load_alloptions()[ $of_story ];
$put_raw  = static function ( string $value, ?string $key = null ) use ( $of_story, $forget_all ): void {
	$key ??= $of_story;
	$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->options, array( 'option_value' => $value ), array( 'option_name' => $key ) );
	wp_cache_delete( $key, 'options' );
	wp_cache_delete( 'alloptions', 'options' );
	$forget_all();
};
$raw_now = static fn (): string => (string) $GLOBALS['wpdb']->get_var( $GLOBALS['wpdb']->prepare( "SELECT option_value FROM {$GLOBALS['wpdb']->options} WHERE option_name = %s", $of_story ) );
$log     = (string) ini_get( 'error_log' );
ini_set( 'error_log', $site->dir . '/damaged.log' );
foreach ( array( 'cut off' => substr( $whole, 0, -20 ), 'cut off early' => substr( $whole, 0, 12 ), 'of another length' => str_replace( 'Edited while shared', 'Edited while it was shared', $whole ), 'serialized twice' => serialize( $whole ) ) as $how => $damaged ) {
	check( "The value differs: $how", $damaged !== $whole );
	$put_raw( $damaged );
	check( "Visitors get the page with edits $how", str_contains( $visit( '/story/' ), '<h1>Story words</h1>' ) );
	try {
		$open( '/story/' );
	} catch ( \SpacePress\HttpError $error ) {
		eq( "Opening says so: $how", $error->errorCode, 'tsx_edits_unreadable' );
	}
	eq( "And keeps them: $how", $raw_now(), $damaged );
	wp_update_post( array( 'ID' => $tale, 'comment_status' => 'open' === get_post( $tale )->comment_status ? 'closed' : 'open' ) );
	eq( "So does a write of the page's document: $how", $raw_now(), $damaged );
}
$documents = static fn (): int => (int) $GLOBALS['wpdb']->get_var( "SELECT COUNT(*) FROM {$GLOBALS['wpdb']->posts} WHERE post_type IN ( 'sp_tsx_page', 'sp_tsx_text' )" );
foreach ( array( '/faq/' => 'sp_words_tsx_' . hash( 'sha256', $route( '/faq/' ) ), '/one/' => $option( $rating ) ) as $path => $key ) {
	$healthy = (string) wp_load_alloptions()[ $key ];
	$known   = $documents();
	$put_raw( substr( $healthy, 0, -20 ), $key );
	$code = null;
	try {
		$open( $path );
	} catch ( \SpacePress\HttpError $error ) {
		$code = $error->errorCode;
	}
	eq( "Opening $path with damaged edits adds no document", array( $code, $documents() ), array( 'tsx_edits_unreadable', $known ) );
	$put_raw( $healthy, $key );
}
// Edits that another tool wrote without the document they belong to.
$of_faq = 'sp_words_tsx_' . hash( 'sha256', $route( '/faq/' ) );
$owned  = (string) wp_load_alloptions()[ $of_faq ];
foreach ( array( 'no document' => array(), 'an empty one' => array( 'post' => null ), 'a word' => array( 'post' => 'none' ) ) as $how => $post ) {
	$put_raw( serialize( $post + array_diff_key( unserialize( $owned ), array( 'post' => true ) ) ), $of_faq );
	$visit( '/faq/' );
	$put_raw( $owned, $of_faq );
}
ini_set( 'error_log', $log );
check( 'The log names the option', str_contains( (string) file_get_contents( $site->dir . '/damaged.log' ), $of_story ) );
$put_raw( $whole );

// A tool gives the site another address in the whole database, or something else changes the live text.
$site->actAs( 'admin' );
$open( '/story/' );
eq( 'A text with an address', $page_save( $tale, $read( $tale ), array( $note => 'See http://old.example.test/a' ) )->get_status(), 200 );
check( 'A tool finds the address in the copy', str_contains( implode( get_post_meta( $tale, '_sp_tsx_texts' ) ), 'http://old.example.test/a' ) );
$moved_entry = get_option( $of_story );
update_option( $of_story, array( 'overrides' => array( 'text_1' => 'See http://new.example.test/a' ) + $moved_entry['overrides'] ) + $moved_entry, true );
$forget_all();
wp_update_post( array( 'ID' => $tale, 'comment_status' => 'closed' ) );
eq( 'A write that changes no text leaves the newer one', $live( $story, 'text_1' ), 'See http://new.example.test/a' );
eq( 'Nor does one of a shared record', ( static function () use ( $plan, $of_plan, $live, $forget_all ): string {
	$entry = get_option( $of_plan );
	update_option( $of_plan, array( 'overrides' => array( 'text_1' => 'Quokka newer' ) ) + $entry, true );
	$forget_all();
	wp_update_post( array( 'ID' => $entry['post'], 'comment_status' => 'open' ) );
	return $live( $plan, 'text_1' );
} )(), 'Quokka newer' );
// A document of an earlier runtime holds the texts themselves.
foreach ( array( $story => array( $tale, 'post_excerpt' ), $plan => array( get_option( $of_plan )['post'], 'post_content' ) ) as $file => list( $id, $part ) ) {
	$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( $part => $copied( get_post( $id )->$part ) ), array( 'ID' => $id ) );
	clean_post_cache( $id );
	check( "The document of $file has its text", is_array( parse_blocks( get_post( $id )->$part )[0]['attrs']['_spFiles'] ) );
	$entry = get_option( $option( $file ) );
	update_option( $option( $file ), array( 'overrides' => array( 'text_1' => 'Newer than the document' ) + $entry['overrides'] ) + $entry, true );
	$forget_all();
	wp_update_post( array( 'ID' => $id, 'comment_status' => 'open' === get_post( $id )->comment_status ? 'closed' : 'open' ) );
	eq( "A write that changes no text of $file leaves the newer one there too", $live( $file, 'text_1' ), 'Newer than the document' );
}
$as_before = static function ( string $text ) use ( $copied, $forget_all, $of_story, $tale ): void {
	$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_excerpt' => $copied( get_post( $tale )->post_excerpt ) ), array( 'ID' => $tale ) );
	clean_post_cache( $tale );
	$entry = get_option( $of_story );
	update_option( $of_story, array( 'overrides' => array_replace( $entry['overrides'], array( 'text_1' => $text ) ) ) + $entry, true );
	$forget_all();
};
foreach ( array( 'nothing' => array(), 'only a status' => array( 'status' => 'private' ), 'only a revision' => array( '_rev' => true ) ) as $sent => $body ) {
	eq( "Before a save with $sent", $page_save( $tale, $read( $tale ), array( $note => 'In the document' ) )->get_status(), 200 );
	$as_before( "Newer before $sent" );
	$body = isset( $body['_rev'] ) ? array( '_rev' => $read( $tale )['_rev'] ) : $body;
	eq( "It saves with $sent and keeps the newer text", array( $rest( 'POST', "sp-tsx-pages/$tale", $body )->get_status(), $live( $story, 'text_1' ) ), array( 200, "Newer before $sent" ) );
}
eq( 'Before a save of the older text', $page_save( $tale, $read( $tale ), array( $note => 'In the document' ) )->get_status(), 200 );
$as_before( 'Newer again' );
// Reading moves the texts out of the document. The editor can have its copy from before that.
$holds = get_post( $tale )->post_excerpt;
$copy  = $read( $tale );
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_excerpt' => $holds ), array( 'ID' => $tale ) );
clean_post_cache( $tale );
eq( 'Whoever writes the text of the document into the editor gets it', array( $page_save( $tale, $copy, array( $note => 'In the document' ) )->get_status(), $live( $story, 'text_1' ) ), array( 200, 'In the document' ) );
$page_save( $tale, $read( $tale ), array( $note => 'Zebra note' ) );
wp_set_current_user( $editor );

// A visit never loads the copies of the history.
$asked = array();
$watch_meta = static function ( string $query ) use ( &$asked ): string {
	if ( str_contains( $query, 'postmeta' ) ) {
		$asked[] = $query;
	}
	return $query;
};
wp_cache_flush();
add_filter( 'query', $watch_meta );
EditableTsx::recorded( array(), $route( '/story/' ), '/story/' );
remove_filter( 'query', $watch_meta );
eq( 'Not even to say which texts a page shows', $asked, array() );
wp_cache_flush();
$forget_all();
add_filter( 'query', $watch_meta );
$shown = EditableTsx::text( $route( '/faq/' ), $title, 'As in the code' );
remove_filter( 'query', $watch_meta );
check( 'Nor to show a text of the page itself', 'As in the code' !== $shown && array() !== get_post_meta( $faq, '_sp_tsx_texts' ), $shown );
eq( 'Which asks only whether a build published it', array_filter( $asked, static fn ( string $query ): bool => ! str_contains( $query, "meta_key = '_sp_tsx_published'" ) ), array() );

// One object with the texts of two files.
$pair = $open( '/pair/' );
$near = $name( 'lib/near.ts', 'copy_1' );
$far  = $name( 'lib/remote.ts', 'copy_1' );
eq( 'Both are edited', $page_save( $pair, $read( $pair ), array( $near => 'Near edit', $far => 'Remote edit' ) )->get_status(), 200 );
check( 'And visitors see both edits', str_contains( $visit( '/pair/' ), '<p>Near edit</p><p>Remote edit</p>' ), $visit( '/pair/' ) );

// Edits of a file that the build no longer has.
$gone = array( 'post' => 0, 'save' => 'x', 'sourceHash' => str_repeat( 'c', 64 ), 'overrides' => array( 'text_1' => 'Left behind' ), 'file' => 'components/moved.tsx' );
update_option( $option( 'components/moved.tsx' ), $gone, true );
$site->actAs( 'admin' );
$left = $changes()['components/moved.tsx'] ?? null;
eq( 'Are exported, marked as such', array( $left['gone'] ?? null, (array) ( $left['overrides'] ?? array() ) ), array( true, array( 'text_1' => 'Left behind' ) ) );
// Also by a build that has no editable page at all, to an administrator only.
$instance = new ReflectionProperty( EditableTsx::class, 'instance' );
$was      = $instance->getValue();
$schema   = new \SpacePress\Schema( array( 'name' => 'words' ) );
$plugin   = ( new ReflectionClass( \SpacePress\Wp\Plugin::class ) )->newInstanceWithoutConstructor();
( new ReflectionProperty( $plugin, 'schema' ) )->setValue( $plugin, $schema );
$instance->setValue( null, null );
// Such a build starts without the hooks of this one.
$hooks = array_map( static fn ( WP_Hook $hook ): WP_Hook => clone $hook, $GLOBALS['wp_filter'] );
foreach ( $hooks as $hook => $known ) {
	foreach ( $known->callbacks as $priority => $callbacks ) {
		foreach ( $callbacks as $callback ) {
			if ( is_array( $callback['function'] ) && $callback['function'][0] instanceof EditableTsx ) {
				remove_filter( $hook, $callback['function'], $priority );
			}
		}
	}
}
EditableTsx::register( $plugin );
$types = new ReflectionMethod( EditableTsx::class, 'register_post_type' );
$types->invoke( $instance->getValue() );
eq( 'The API says nothing of the types', array( get_post_type_object( 'sp_tsx_page' )->show_in_rest, get_post_type_object( 'sp_tsx_text' )->show_in_rest ), array( false, false ) );
$types->invoke( $was );
$left = $changes();
check( 'Also once no page can be edited, with the edits of every file', EditableTsx::can_export() && isset( $left['components/moved.tsx'], $left[ $banner ], $left[ $words ] ) && array( true ) === array_unique( array_column( $left, 'gone' ) ), $left );
$pull = static function ( bool $components, int $limit ): array {
	$after = 0;
	$sizes = array();
	$files = array();
	try {
		do {
			$part    = EditableTsx::changes( $after, false, $limit, $components );
			$sizes[] = count( $part['records'] );
			$files   = array_merge( $files, array_column( $part['records'], 'file' ) );
			$after   = $part['next'];
		} while ( null !== $after );
	} catch ( \SpacePress\HttpError $error ) {
		return array( $error->errorCode );
	}
	return array( max( $sizes ), $files );
};
eq( 'In parts of the asked size, each once', $pull( true, 2 ), array( 2, array_keys( $left ) ) );
eq( 'And an earlier CLI is told to update', $pull( false, 50 ), array( 'tsx_sync_required' ) );
wp_set_current_user( $editor );
eq( 'But not to an editor', EditableTsx::can_export(), false );
foreach ( array( $tale, $ids[0] ) as $id ) {
	$old = array_key_first( array_filter( wp_get_post_revisions( $id ), static fn ( WP_Post $post ): bool => str_contains( $copied( $post->post_content ) . $copied( $post->post_excerpt ), 'Zebra' ) ) );
	$got = (string) wp_json_encode( array( wp_get_revision_ui_diff( $id, 0, $old ), apply_filters( 'xmlrpc_prepare_post', array( 'post_content' => $copied( get_post( $old )->post_content ), 'post_excerpt' => $copied( get_post( $old )->post_excerpt ) ), get_post( $old, ARRAY_A ), array() ) ) );
	check( "Whom the build still keeps from the old text of $id", null !== $old && ! str_contains( $got, 'Zebra' ), $got );
	eq( 'And from its document', array( current_user_can( 'read_post', $id ), current_user_can( 'edit_post', $id ), current_user_can( 'delete_post', $id ) ), array( false, false, false ) );
}
$site->actAs( 'admin' );
$none = static fn ( array $options ): array => array_filter( $options, static fn ( string $name ): bool => ! str_starts_with( $name, 'sp_words_tsx_' ), ARRAY_FILTER_USE_KEY );
add_filter( 'alloptions', $none );
eq( 'And with nothing left there is nothing to export', EditableTsx::can_export(), false );
remove_filter( 'alloptions', $none );
delete_option( $option( 'components/moved.tsx' ) );
$instance->setValue( null, $was );
$GLOBALS['wp_filter'] = $hooks;

// Each revision keeps the text it had, and nobody brings back an older hidden text by naming its copy.
$site->actAs( 'admin' );
foreach ( array( 'Zebra first', 'Zebra second' ) as $text ) {
	eq( "An administrator writes: $text", $page_save( $tale, $read( $tale ), array( $note => $text ) )->get_status(), 200 );
}
$name_of = static fn ( string $content ): string => parse_blocks( $content )[0]['attrs']['_spFiles'];
$first   = null;
foreach ( get_post_meta( $tale, '_sp_tsx_texts' ) as $row ) {
	$row   = json_decode( $row, true );
	$first = 'Zebra first' === ( $row[1][ $story ]['texts']['text_1'] ?? null ) ? $row[0] : $first;
}
$named = $name_of( get_post( $tale )->post_excerpt );
$other_name = $named;
check( 'Both texts are kept, under names of their own', is_string( $first ) && $first !== $named, array( $first, $named ) );
wp_set_current_user( $editor );
$forged = str_replace( $named, $first, get_post( $tale )->post_excerpt );
wp_update_post( wp_slash( array( 'ID' => $tale, 'post_excerpt' => $forged ) ) );
eq( 'An editor who names the older one outside REST changes nothing hidden', $live( $story, 'text_1' ), 'Zebra second' );
eq( 'Nor through REST', array( $rest( 'POST', "sp-tsx-pages/$tale", array( 'excerpt' => $forged, 'content' => $read( $tale )['content']['raw'], '_rev' => $read( $tale )['_rev'] ) )->get_status(), $live( $story, 'text_1' ) ), array( 200, 'Zebra second' ) );
wp_update_post( wp_slash( array( 'ID' => $mine, 'post_excerpt' => $forged, 'post_content' => $forged ) ) );
check( 'In a page of their own it is only a name', ! str_contains( (string) wp_json_encode( $rest( 'GET', "pages/$mine", array( 'context' => 'edit' ) )->get_data() ) . get_the_excerpt( $mine ), 'Zebra' ) );
check( 'And none of it reaches them', ! str_contains( (string) wp_json_encode( array( $read( $tale ), $rest( 'GET', "sp-tsx-pages/$tale/revisions", array( 'context' => 'edit' ) )->get_data() ) ), 'Zebra' ) );
$site->actAs( 'admin' );
$of_first = array_filter( wp_get_post_revisions( $tale ), static fn ( WP_Post $old ): bool => str_contains( $old->post_excerpt, $first ) );
wp_restore_post_revision( array_key_first( $of_first ) );
eq( 'An administrator who restores that revision gets its text', $live( $story, 'text_1' ), 'Zebra first' );
// A text can hold the name of another copy.
$page_save( $tale, $read( $tale ), array( $note => 'Zebra third' ) );
$third = $name_of( get_post( $tale )->post_excerpt );
$page_save( $tale, $read( $tale ), array( $note => "It names $third" ) );
$rows   = static fn ( string $name ): int => count( array_filter( get_post_meta( $tale, '_sp_tsx_texts' ), static fn ( string $row ): bool => json_decode( $row, true )[0] === $name ) );
$fourth = $name_of( get_post( $tale )->post_excerpt );
eq( 'Both copies are there', array( $third !== $fourth, $rows( $third ), $rows( $fourth ) ), array( true, 1, 1 ) );
foreach ( wp_get_post_revisions( $tale ) as $old ) {
	if ( str_contains( $old->post_excerpt, $third ) ) {
		wp_delete_post_revision( $old->ID );
	}
}
eq( 'Only the copy without a revision goes', array( $rows( $third ), $rows( $fourth ) ), array( 0, 1 ) );
// A question that the database doesn't answer says nothing about the other revisions.
foreach ( array( 'Zebra twice', 'Zebra between', 'Zebra twice' ) as $said ) {
	eq( "The note says $said", $page_save( $tale, $read( $tale ), array( $note => $said ) )->get_status(), 200 );
}
$twice = $name_of( get_post( $tale )->post_excerpt );
$again = _wp_put_post_revision( get_post( $tale, ARRAY_A ) );
eq( 'A revision names the same copy as the document', $name_of( get_post( $again )->post_excerpt ), $twice );
$asked = 0;
$fail  = static function ( string $query ) use ( &$asked, $twice ): string {
	if ( ! str_contains( $query, 'post_parent' ) || ! str_contains( $query, 'LIKE' ) || ! str_contains( $query, $twice ) ) {
		return $query;
	}
	++$asked;
	return 'SELECT no_such_column FROM no_such_table';
};
$quiet = $GLOBALS['wpdb']->suppress_errors();
add_filter( 'query', $fail );
wp_delete_post_revision( $again );
remove_filter( 'query', $fail );
$GLOBALS['wpdb']->suppress_errors( $quiet );
eq( 'The database was asked once and failed', $asked, 1 );
eq( 'And the document still has its copy', array( $name_of( get_post( $tale )->post_excerpt ), $rows( $twice ) ), array( $twice, 1 ) );
eq( 'The note is as before', $page_save( $tale, $read( $tale ), array( $note => 'Zebra note' ) )->get_status(), 200 );
wp_set_current_user( $editor );

// Last, because core stops keeping revisions for the rest of a request that autosaves.
$site->actAs( 'admin' );
eq( 'An administrator writes the note again', $page_save( $tale, $read( $tale ), array( $note => 'Zebra note' ) )->get_status(), 200 );
wp_set_current_user( $editor );
$copy                    = $read( $tale );
$block                   = parse_blocks( $copy['content']['raw'] )[0];
$block['attrs'][ $note ] = 'Planted';
$auto                    = $rest( 'POST', "sp-tsx-pages/$tale/autosaves", array( 'content' => serialize_block( $block ) ) )->get_data()['id'];
check( 'An autosave leaves out what they were not shown', ! str_contains( $copied( get_post( $auto )->post_excerpt ), 'Planted' ) );
wp_restore_post_revision( $auto );
eq( 'Restoring it changes nothing hidden', $live( $story, 'text_1' ), 'Zebra note' );

add_filter( 'map_meta_cap', $strict, 10, 2 );
kses_init();
$copy  = $read( $faq );
$block = parse_blocks( $copy['content']['raw'] )[0];
$block['attrs'][ $title ] = 'Autosaved title';
$auto  = get_post( $rest( 'POST', "sp-tsx-pages/$faq/autosaves", array( 'content' => serialize_block( $block ) ) )->get_data()['id'] );
eq( 'An autosave keeps text that looks like a tag', array( parse_blocks( $auto->post_content )[0]['attrs'][ $hero_tag ], parse_blocks( $copied( $auto->post_excerpt ) )[0]['attrs']['_spFiles'][ $q ]['texts']['text_1'] ), array( 'Use <Hero> now', $tags ) );
wp_restore_post_revision( $auto->ID );
eq( 'And so does the page once it is restored', array( ...$kept(), $live( $q, 'text_1' ), EditableTsx::text( $route( '/faq/' ), $title, '' ) ), array( 'Use <Hero> now', 'Press <Enter> key', $tags, 'Autosaved title' ) );
// A table without room for emoji: core encodes them before the text is put back.
$site->actAs( 'admin' );
remove_filter( 'map_meta_cap', $strict, 10 );
kses_init();
$emoji = "Page <one> \u{1f600}";
$page_save( $faq, $read( $faq ), array( $title => $emoji ) );
wp_set_current_user( $editor );
add_filter( 'map_meta_cap', $strict, 10, 2 );
kses_init();
$old = static fn (): string => 'utf8mb3';
$raw = get_post( $faq )->post_content;
add_filter( 'pre_get_col_charset', $old );
$put = ( new ReflectionMethod( EditableTsx::class, 'unfiltered' ) )->invoke( $self, get_post( $faq ), 'post_content', array( 'post_content' => wp_slash( wp_encode_emoji( str_replace( '\u003cone\u003e', '', $raw ) ) ) ), array( 'post_content' => wp_slash( $raw ) ) );
remove_filter( 'pre_get_col_charset', $old );
check( 'Text that is put back holds no emoji that its table cannot', str_contains( $raw, "\u{1f600}" ) && str_contains( $put, '\u003cone\u003e' ) && ! str_contains( $put, "\u{1f600}" ), $put );
$guess = static function ( string $text ) use ( $q, $faq, $copied ): string {
	$id = wp_create_post_autosave( wp_slash( array( 'post_ID' => $faq, 'post_type' => 'sp_tsx_page', 'post_title' => 'x', 'post_excerpt' => '', 'post_content' => get_comment_delimited_block_content( 'sp-tsx/text', array( '_spFiles' => array( $q => array( 'texts' => array( 'text_1' => $text ) ) ) ), '' ) ) ) );
	return parse_blocks( $copied( get_post( $id )->post_content ) )[0]['attrs']['_spFiles'][ $q ]['texts']['text_1'];
};
eq( 'An autosave does not tell what a text says', $guess( $tags ) === $tags, false );
remove_filter( 'map_meta_cap', $strict, 10 );
kses_init();

$planted = wp_create_post_autosave( wp_slash( array( 'post_ID' => $tale, 'post_type' => 'sp_tsx_page', 'post_title' => 'x', 'post_content' => get_post( $tale )->post_content . ' ', 'post_excerpt' => $plant( get_post( $tale )->post_excerpt, 'Zebra note' ) ) ) );
check( 'Nor does one made outside REST hold it', is_int( $planted ) && $planted > 0 && ! str_contains( $copied( get_post( $planted )->post_excerpt ), 'Planted' ), $planted );
$new = _wp_put_post_revision( array( 'ID' => $tale, 'post_excerpt' => $plant( get_post( $tale )->post_excerpt, 'Zebra note' ) ) + get_post( $tale, ARRAY_A ), true );
check( 'Or a new one', ! str_contains( $copied( get_post( $new )->post_excerpt ), 'Planted' ) && str_contains( $copied( get_post( $new )->post_excerpt ), 'Zebra note' ), get_post( $new )->post_excerpt );
$new = _wp_put_post_revision( array( 'ID' => $ids[0], 'post_content' => str_replace( '"texts":[]', '"texts":{"' . $margin_key . '":"Planted"}', $copied( get_post( $ids[0] )->post_content ), $added ) ) + get_post( $ids[0], ARRAY_A ), true );
check( 'Nor one of a shared record', 1 === $added && ! str_contains( $copied( get_post( $new )->post_content ), 'Planted' ), get_post( $new )->post_content );
$site->actAs( 'admin' );
wp_restore_post_revision( $new );
eq( 'So an administrator who restores it changes nothing hidden', $live( $rating, $margin_key ) === 'Planted', false );

// Nor does an autosave bring back an older hidden text by naming its copy.
wp_set_current_user( $editor );
eq( 'As an editor who is not shown it', array( current_user_can( 'manage_options' ), str_contains( (string) wp_json_encode( $read( $tale ) ), 'Zebra' ) ), array( false, false ) );
$was    = $live( $story, 'text_1' );
$forged = str_replace( $name_of( get_post( $tale )->post_excerpt ), $other_name, get_post( $tale )->post_excerpt );
check( 'The older copy is still there to be named', str_contains( implode( get_post_meta( $tale, '_sp_tsx_texts' ) ), $other_name ) && ! str_contains( get_post( $tale )->post_excerpt, $other_name ) );
$auto = wp_create_post_autosave( wp_slash( array( 'post_ID' => $tale, 'post_type' => 'sp_tsx_page', 'post_title' => 'x', 'post_content' => get_post( $tale )->post_content . '  ', 'post_excerpt' => $forged ) ) );
check( 'Nor by an autosave', is_int( $auto ) && ! str_contains( $copied( get_post( $auto )->post_excerpt ), 'Zebra second' ), $auto );
wp_restore_post_revision( $auto );
eq( 'Which can be restored', $live( $story, 'text_1' ), $was );

// The copies of a document are gone, as after someone cleaned its meta: no autosave empties the live text.
$rows = get_post_meta( $tale, '_sp_tsx_texts' );
$was  = $live( $story, 'text_1' );
check( 'There is a hidden text and a copy of it', is_string( $was ) && '' !== $was && array() !== $rows, $was );
delete_post_meta( $tale, '_sp_tsx_texts' );
$copy = $read( $tale );
$auto = $rest( 'POST', "sp-tsx-pages/$tale/autosaves", array( 'content' => $copy['content']['raw'] ) );
eq( 'An editor autosaves', array( $auto->get_status(), $live( $story, 'text_1' ) ), array( 200, $was ) );
wp_restore_post_revision( $auto->get_data()['id'] );
eq( 'Restoring that changes no hidden text', $live( $story, 'text_1' ), $was );
delete_post_meta( $tale, '_sp_tsx_texts' );
$auto = wp_create_post_autosave( wp_slash( array( 'post_ID' => $tale, 'post_type' => 'sp_tsx_page', 'post_title' => 'x', 'post_content' => get_post( $tale )->post_content . ' ', 'post_excerpt' => get_post( $tale )->post_excerpt ) ) );
wp_restore_post_revision( $auto );
eq( 'Nor does one that names a copy that is gone', $live( $story, 'text_1' ), $was );
eq( 'And the next save has a copy again', array( $page_save( $tale, $read( $tale ), array( $name( $story, 'heading_1' ) => 'Story after' ) )->get_status(), $live( $story, 'text_1' ), str_contains( implode( get_post_meta( $tale, '_sp_tsx_texts' ) ), 'Story after' ) ), array( 200, $was, true ) );

finish( 'component_text' );
