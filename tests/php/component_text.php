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
	$serialized_saves = (string) wp_json_encode( $saves( $path ) );
	foreach ( $private as $text ) {
		check( "The saves of $path hold no text its editor does not receive: $text", ! str_contains( $serialized_saves, $text ) );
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
$is_note    = static fn ( string $query ): bool => str_starts_with( $query, 'UPDATE' ) && str_contains( $query, '( option_value' );
$note_words = static fn ( string $query ): string => $is_note( $query ) ? array( $query, $late() )[0] : $query;
add_filter( 'query', $note_words );
eq( 'Two builds have files', array( $prebuilt(), is_file( "$old_build/index.html" ) ), array( true, true ) );
$builder = new ReflectionProperty( \SpacePress\Render\Prebuilt::class, 'plugin' );
$mounted = $builder->getValue();
$builder->setValue( null, null );
EditableTsx::install();
$builder->setValue( null, $mounted );
remove_filter( 'query', $note_words );
eq( 'A stray file stays', is_file( $stray ), true );
unlink( $stray );
eq( 'Neither has any once the edit is in the code', array( $prebuilt(), is_dir( $old_build ) ), array( false, false ) );
$prebuild();
EditableTsx::install();
eq( 'Installing the same build again drops nothing', $prebuilt(), true );
eq( 'An incorporated edit is no longer pending', array( isset( $changes()[ $words ] ), get_option( $option( $words ) )['published'] ?? null ), array( false, true ) );
eq( 'Nor is its document marked, which can be a page with edits of its own', get_post_meta( $moved['post'], '_sp_tsx_published' ), array() );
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
$stray = wp_insert_post( array( 'post_type' => 'sp_tsx_text', 'post_status' => 'private', 'post_title' => 'Stray' ) );
update_post_meta( $stray, '_sp_tsx_file', $plan );
wp_update_post( array( 'ID' => $stray, 'comment_status' => 'closed' ) );
eq( 'A document that the entry does not name gets none of its text', get_post( $stray )->post_content, '' );
wp_delete_post( $stray, true );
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
// Only the entries change, so the documents stay as an export has them.
$in_posts = static fn (): array => $GLOBALS['wpdb']->get_results( "SELECT * FROM {$GLOBALS['wpdb']->posts} WHERE post_type IN ( 'sp_tsx_page', 'sp_tsx_text' )", ARRAY_A );
$was      = $in_posts();
$lost_log = (string) ini_get( 'error_log' );
ini_set( 'error_log', $site->dir . '/lost.log' );
foreach ( array_keys( $masked ) as $key ) {
	update_option( $key, '[redacted]', true );
}
$forget_all();
check( 'Visitors get the page', str_contains( $visit( '/story/' ), '<h1>Story words</h1>' ) );
$copy_id = $open( '/story/' );
eq( 'It opens for an editor, in the document it had', $copy_id, $tale );
$found_again = $read( $copy_id );
eq( 'The editor is told that the history can have older edits', $found_again['tsxOlder']['page'], true );
check( 'And finds the older text there', str_contains( implode( array_map( static fn ( array $old ): string => $old['content']['raw'], $rest( 'GET', "sp-tsx-pages/$copy_id/revisions", array( 'context' => 'edit' ) )->get_data() ) ), 'Edited while shared' ) );
check( 'Which nobody visiting is shown', ! str_contains( $visit( '/story/' ), 'Edited while shared' ) );
check( 'The log names the document', str_contains( (string) file_get_contents( $site->dir . '/lost.log' ), "Document $tale " ) );
eq( 'And saves', array( $page_save( $copy_id, $read( $copy_id ), array( $name( $story, 'heading_1' ) => 'Story on the copy' ) )->get_status(), $live( $story, 'heading_1' ) ), array( 200, 'Story on the copy' ) );
// Text that a page they can edit does not show them stays out of what they are told.
check( 'No notice names text that they are not shown', ! str_contains( (string) wp_json_encode( $found_again['tsxOlder'] ), 'Secret' ) );
$plan_as = get_option( $of_plan );
$site->actAs( 'admin' );
$open( '/one/' );
update_option( $of_plan, array( 'older' => true ) + (array) get_option( $of_plan ), true );
$forget_all();
$sees = $read( $open( '/one/' ) )['tsxOlder']['shared'];
wp_set_current_user( $editor );
$forget_all();
eq( 'Shared text with a notice is named only to who is shown it', array( in_array( 'Secret plan', $sees, true ), in_array( 'Secret plan', $read( $open( '/one/' ) )['tsxOlder']['shared'], true ) ), array( true, false ) );
update_option( $of_plan, $plan_as, true );
$forget_all();
$site->actAs( 'admin' );
$known_records = array_column( array_filter( $was, static fn ( array $row ): bool => 'sp_tsx_text' === $row['post_type'] ), 'ID' );
$again         = $read( $open( '/' ) );
check( 'Shared text keeps its record, and the editor is told', in_array( (string) $record( $again, 'Closing banner' )['id'], $known_records, true ) && in_array( 'Closing banner', $again['tsxOlder']['shared'], true ), $again['tsxOlder'] );
// A page's own text, apart from the text of its components.
$own_key  = 'sp_words_tsx_' . hash( 'sha256', $route( '/story/' ) );
update_option( $own_key, '[redacted]', true );
$forget_all();
eq( 'It opens in its document once more', $open( '/story/' ), $tale );
eq( 'A page without a text of its own has none to look for', get_option( $own_key )['older'] ?? null, null );
$marked_page = 'sp_words_tsx_' . hash( 'sha256', $route( '/faq/' ) );
$told_of     = static fn ( string $path ): array => $read( $open( $path ) )['tsxOlder'];
eq( 'One with a text has, and names no other', array( $told_of( '/faq/' ), get_option( $marked_page )['older'] ?? null ), array( array( 'page' => true, 'shared' => array() ), true ) );
update_option( $marked_page, array( 'sourceHash' => str_repeat( 'c', 64 ) ) + get_option( $marked_page ), true );
$forget_all();
$qa_key = $option( 'components/q&a.tsx' );
eq( 'So does its component', get_option( $qa_key )['older'] ?? null, true );
update_option( $qa_key, array( 'sourceHash' => str_repeat( 'c', 64 ) ) + get_option( $qa_key ), true );
$forget_all();
eq( 'Both still have after a build with other code', array( $told_of( '/faq/' )['page'], get_option( $marked_page )['older'] ?? null, get_option( $qa_key )['older'] ?? null, get_option( $qa_key )['sourceHash'] === str_repeat( 'c', 64 ) ), array( true, true, true, false ) );
$faq_doc = $open( '/faq/' );
$faq_new = preg_replace( '/("heading_1":")[^"]*/', '${1}Changed after the notice', $read( $faq_doc )['content']['raw'], 1, $faq_hits );
eq( 'Someone changes its text', array( $faq_hits, $rest( 'POST', "sp-tsx-pages/$faq_doc", array( 'content' => $faq_new, '_rev' => $read( $faq_doc )['_rev'] ) )->get_status() ), array( 1, 200 ) );
eq( 'Its own text has no notice then, but its component still does', array( $told_of( '/faq/' )['page'], get_option( $marked_page )['older'] ?? null ), array( true, null ) );
$qa = $name( 'components/q&a.tsx', 'heading_1' );
eq( 'Someone changes that too', $page_save( $faq_doc, $read( $faq_doc ), array( $qa => 'Questions after the notice' ) )->get_status(), 200 );
eq( 'Then it is over', $told_of( '/faq/' )['page'], false );
// A component that nobody edited has no older text, whatever its page's document has for others.
$rows_of = get_post_meta( $faq_doc, '_sp_tsx_texts' );
$qa_was  = get_option( $qa_key );
delete_post_meta( $faq_doc, '_sp_tsx_texts' );
add_post_meta( $faq_doc, '_sp_tsx_texts', wp_slash( wp_json_encode( array( str_repeat( 'a', 32 ), array( 'components/q&a.tsx' => array( 'source' => $qa_was['sourceHash'], 'texts' => array() ), $story => array( 'source' => 'x', 'texts' => array( 'heading_1' => 'Of another file' ) ) ) ) ) ) );
delete_option( $qa_key );
$forget_all();
eq( 'The editor is not told of text that never was', array( $told_of( '/faq/' )['page'], get_option( $qa_key )['older'] ?? null ), array( false, null ) );
delete_post_meta( $faq_doc, '_sp_tsx_texts' );
foreach ( $rows_of as $row ) {
	add_post_meta( $faq_doc, '_sp_tsx_texts', wp_slash( $row ) );
}
update_option( $qa_key, $qa_was, true );
$forget_all();
eq( 'No document was added', array_diff( array_column( $in_posts(), 'ID' ), array_column( $was, 'ID' ) ), array() );
// Where the site keeps no revisions, the document can have the only copy.
$in_history = static function ( int $id, string $text ) use ( $copied ): bool {
	foreach ( wp_get_post_revisions( $id, array( 'check_enabled' => false ) ) as $old ) {
		foreach ( array_filter( array( $old->post_content, $old->post_excerpt ) ) as $part ) {
			$attrs = str_starts_with( $part, '<!--' ) ? parse_blocks( $copied( $part ) )[0]['attrs'] : array();
			if ( str_contains( (string) json_encode( $attrs, JSON_UNESCAPED_UNICODE ), trim( (string) json_encode( $text, JSON_UNESCAPED_UNICODE ), '"' ) ) ) {
				return true;
			}
		}
	}
	return false;
};
$no_history = static function ( int $id ): void {
	foreach ( wp_get_post_revisions( $id, array( 'check_enabled' => false ) ) as $old ) {
		$GLOBALS['wpdb']->delete( $GLOBALS['wpdb']->posts, array( 'ID' => $old->ID ) );
		clean_post_cache( $old->ID );
	}
};
$only = 'Only in the document';
eq( 'Someone saves the page', $page_save( $tale, $read( $tale ), array( $name( $story, 'heading_1' ) => $only ) )->get_status(), 200 );
$no_history( $tale );
update_option( $option( $story ), '[redacted]', true );
update_option( $own_key, '[redacted]', true );
$forget_all();
add_filter( 'wp_revisions_to_keep', '__return_zero' );
eq( 'The page still opens in its document', $open( '/story/' ), $tale );
eq( 'And the text it had is in the history', array( $in_history( $tale, $only ), get_option( $option( $story ) )['older'] ?? null ), array( true, true ) );
remove_filter( 'wp_revisions_to_keep', '__return_zero' );
// A plugin can stop a revision. Then the document keeps what it has.
eq( 'Someone saves it again', $page_save( $tale, $read( $tale ), array( $name( $story, 'heading_1' ) => 'Once more' ) )->get_status(), 200 );
$no_history( $tale );
$no_revision = static fn ( mixed $empty, array $post ): bool => 'revision' === $post['post_type'];
$kept_as     = array( get_post( $tale )->post_content, get_post( $tale )->post_excerpt );
foreach ( array( 'page' => $own_key, 'component' => $option( $story ) ) as $what => $key ) {
	$saved_as = get_option( $key );
	update_option( $key, '[redacted]', true );
	$forget_all();
	add_filter( 'wp_insert_post_empty_content', $no_revision, 10, 2 );
	try {
		$refused = $open( '/story/' );
	} catch ( \SpacePress\HttpError $error ) {
		$refused = $error->errorCode;
	}
	remove_filter( 'wp_insert_post_empty_content', $no_revision, 10 );
	eq( "It does not open when no revision can be made: $what", array( $refused, get_option( $key ), get_post( $tale )->post_content, get_post( $tale )->post_excerpt ), array( 'tsx_save_failed', '[redacted]', ...$kept_as ) );
	update_option( $key, $saved_as, true );
	$forget_all();
}
// The option of a component alone, masked or deleted. One that was shared once keeps the record of that time.
$of_banner = $option( 'components/closing-banner.tsx' );
$banner_id = get_option( $of_banner )['post'];
foreach ( array( $of_banner, $option( $story ) ) as $key ) {
	update_option( $key, array_diff_key( get_option( $key ), array( 'older' => true ) ), true );
}
$forget_all();
foreach ( array( 'masked', 'deleted' ) as $how ) {
	foreach ( array( $story => $tale, 'components/closing-banner.tsx' => $banner_id ) as $file => $holder ) {
		$key      = $option( $file );
		$saved_as = get_option( $key );
		'masked' === $how ? update_option( $key, '[redacted]', true ) : delete_option( $key );
		$forget_all();
		file_put_contents( $site->dir . '/lost.log', '' );
		$says = $told_of( '/story/' );
		eq( "The editor is told when the option of a file is $how: $file", array( $says['page'], $says['shared'] ), $file === $story ? array( true, array() ) : array( false, array( 'Closing banner' ) ) );
		check( "So is the log: $how, $file", str_contains( (string) file_get_contents( $site->dir . '/lost.log' ), "Document $holder " ) );
		update_option( $key, $saved_as, true );
		$forget_all();
	}
}
wp_update_post( array( 'ID' => $banner_id, 'comment_status' => 'open' === get_post( $banner_id )->comment_status ? 'closed' : 'open' ) );
foreach ( array( 'option' => false, 'no option' => true ) as $has => $without ) {
	$saved_as = get_option( $of_banner );
	if ( $without ) {
		delete_option( $of_banner );
	}
	$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_status' => 'trash' ), array( 'ID' => $banner_id ) );
	clean_post_cache( $banner_id );
	$forget_all();
	$now_id = $record( $read( $open( '/story/' ) ), 'Closing banner' )['id'] ?? null;
	eq( "A shared record comes back from the trash, with its $has", array( $now_id, get_post_status( $banner_id ), get_option( $of_banner )['overrides'] ), array( $banner_id, 'private', $without ? array() : $saved_as['overrides'] ) );
	update_option( $of_banner, $saved_as, true );
	$forget_all();
}
wp_set_current_user( $editor );
ini_set( 'error_log', $lost_log );
foreach ( $was as $row ) {
	$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, $row, array( 'ID' => $row['ID'] ) );
	clean_post_cache( (int) $row['ID'] );
}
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
$sync_error = static function ( ?string $file = null ) use ( $story ): ?array {
	try {
		EditableTsx::changes();
	} catch ( \SpacePress\HttpError $error ) {
		return array( $error->status, $error->errorCode, str_contains( $error->getMessage(), $file ?? $story ) );
	}
	return null;
};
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
	$site->actAs( 'admin' );
	eq( "Sync stops and names the file: $how", $sync_error(), array( 409, 'tsx_edits_unreadable', true ) );
	// Someone who may sync, but is not shown every text. Other files with hidden text come first in the full list.
	wp_set_current_user( $editor );
	$error = null;
	try {
		( new ReflectionMethod( EditableTsx::class, 'component_changes' ) )->invoke( $self, $story, false );
	} catch ( \SpacePress\HttpError $error ) {
		eq( "An editor is not told which: $how", array( $error->errorCode, str_contains( $error->getMessage(), $story ) ), array( 'tsx_edits_unreadable', false ) );
	}
	check( "And is stopped: $how", null !== $error );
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
$open_code = static function ( string $path ) use ( $open ): mixed {
	try {
		return $open( $path );
	} catch ( \SpacePress\HttpError $error ) {
		return $error->errorCode;
	}
};
/** What $run answers, and whether it logged the option. */
$logged = static function ( callable $run, string $key ) use ( $site ): array {
	file_put_contents( $site->dir . '/damaged.log', '' );
	$answer = $run();
	return array( $answer, str_contains( (string) file_get_contents( $site->dir . '/damaged.log' ), $key ) );
};
// Edits that another tool wrote with a part missing or of another type.
$put_raw( $whole );
$of_faq = 'sp_words_tsx_' . hash( 'sha256', $route( '/faq/' ) );
$wrong  = array( 'missing' => null, 'empty' => array( null ), 'a word' => array( 'none' ), 'a number as text' => array( '12' ) );
foreach ( array( '/faq/' => array( $of_faq, $app['editableTsx'][ $route( '/faq/' ) ]['file'] ), '/story/' => array( $of_story, $story ), '/one/' => array( $option( $rating ), $rating ) ) as $path => $of ) {
	list( $key, $source ) = $of;
	$healthy              = (string) wp_load_alloptions()[ $key ];
	$entry                = unserialize( $healthy );
	$site->actAs( 'admin' );
	$synced  = wp_json_encode( EditableTsx::changes()['records'] );
	$past    = array_column( EditableTsx::changes( 0, true )['records'], null, 'file' );
	$edited  = $visit( $path );
	$in_code = null;
	foreach ( array( 'post', 'overrides', 'sourceHash', 'save' ) as $part ) {
		foreach ( $wrong as $how => $value ) {
			if ( in_array( $part, array( 'sourceHash', 'save' ), true ) && null !== $value && is_string( $value[0] ) ) {
				continue; // A text of another version or save, which is no damage.
			}
			$known   = $documents();
			$damaged = serialize( ( null === $value ? array() : array( $part => $value[0] ) ) + array_diff_key( $entry, array( $part => true ) ) );
			$put_raw( $damaged, $key );
			$page = $visit( $path );
			if ( 'post' === $part ) {
				eq( "$path keeps its edits when their $part is $how", $page, $edited );
			} else {
				$in_code ??= $page;
				eq( "$path shows the code when the $part of its edits is $how", $page, $in_code );
			}
			$site->actAs( 'admin' );
			if ( 'post' === $part ) {
				eq( "Sync has every edit: $path, $part $how", wp_json_encode( EditableTsx::changes()['records'] ), $synced );
				// WordPress answers for the ID 0 with this one.
				$GLOBALS['post'] = get_post( $home );
				$without         = array_column( EditableTsx::changes( 0, true )['records'], null, 'file' );
				unset( $GLOBALS['post'] );
				eq( "Its history names no other document: $path, $part $how", $without, array_diff_key( $past, array( $source => true ) ) );
			} elseif ( array() === $entry['overrides'] && 'overrides' !== $part ) {
				eq( "Sync goes on, as no edit waits: $path, $part $how", $sync_error( $source ), null );
			} else {
				eq( "Sync stops and names the file: $path, $part $how", $logged( static fn () => $sync_error( $source ), $key ), array( array( 409, 'tsx_edits_unreadable', true ), true ) );
				check( "The history is still listed: $path, $part $how", ! isset( array_column( EditableTsx::changes( 0, true )['records'], null, 'file' )[ $source ] ) );
			}
			eq( "So does the list of shared texts: $path, $part $how", $rest( 'GET', 'sp-tsx-text', array( 'context' => 'edit' ) )->get_status(), 200 );
			list( $code, $noted ) = $logged( static fn () => $open_code( $path ), $key );
			check( "The log names the option on opening $path: $part $how", $noted );
			$now = (string) $GLOBALS['wpdb']->get_var( $GLOBALS['wpdb']->prepare( "SELECT option_value FROM {$GLOBALS['wpdb']->options} WHERE option_name = %s", $key ) );
			eq( "Opening $path refuses and keeps them: $part $how", array( $code, $now, $documents() ), array( 'tsx_edits_unreadable', $damaged, $known ) );
			$put_raw( $healthy, $key );
		}
	}
	eq( "$path has its edits again", $visit( $path ), $edited );
}
// A document in the trash, deleted or never named must not take a page's edits with it.
$of_page = $route( '/faq/' );
$healthy = (string) wp_load_alloptions()[ $of_faq ];
$entry   = unserialize( $healthy );
$built   = $pages_of->getValue( $self );
// Another build of the same code, as the next request has it.
$with_build = static function ( array $pages, callable $then, ?array $files = null ) use ( $self, $site, $pages_of, $running ): mixed {
	$build = ( new ReflectionClass( EditableTsx::class ) )->newInstanceWithoutConstructor();
	$pages_of->setValue( $build, $pages );
	( new ReflectionProperty( EditableTsx::class, 'files' ) )->setValue( $build, $files ?? ( new ReflectionProperty( EditableTsx::class, 'files' ) )->getValue( $self ) );
	( new ReflectionProperty( EditableTsx::class, 'plugin' ) )->setValue( $build, $site->plugin() );
	$running->setValue( null, $build );
	try {
		return $then();
	} finally {
		$running->setValue( null, $self );
	}
};
$in_sync = static fn (): ?array => array_column( array_map( static fn ( array $record ): array => array( 'overrides' => (array) ( $record['overrides'] ?? array() ) ) + $record, EditableTsx::changes()['records'] ), 'overrides', 'route' )[ $of_page ] ?? null;
$site->actAs( 'admin' );
eq( 'The page has edits to sync', $in_sync(), $entry['overrides'] );
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_status' => 'trash' ), array( 'ID' => $entry['post'] ) );
clean_post_cache( $entry['post'] );
eq( 'Sync has the edits of a page whose document is in the trash', $in_sync(), $entry['overrides'] );
// Without its document, only the page can say who may have its edits: one that shows itself to some people is for nobody here.
$pages_at = new ReflectionProperty( \SpacePress\Wp\AppRouter::class, 'linkPages' );
$router   = \SpacePress\Wp\AppRouter::instance();
$as_built = $pages_at->getValue( $router );
$faq_at   = $built[ $of_page ]['path'];
$guarded  = $as_built;
$guarded[ $faq_at ] = array( 'guards' => array( 'staff' ) ) + ( $as_built[ $faq_at ] ?? ( new ReflectionMethod( $router, 'link_page' ) )->invoke( $router, $faq_at ) );
foreach ( array( 'an administrator' => null, 'an editor' => $editor ) as $who => $user ) {
	null === $user ? $site->actAs( 'admin' ) : wp_set_current_user( $user );
	$may = static fn (): bool => $router->can_edit_tsx( $of_page );
	// The pages alone: an editor's list stops at component text that they are not shown.
	$listed = static fn (): ?array => array_column( array_map( static fn ( array $record ): array => array( 'overrides' => (array) $record['overrides'] ) + $record, EditableTsx::changes( 0, false, count( $built ) )['records'] ), 'overrides', 'route' )[ $of_page ] ?? null;
	$pages_at->setValue( $router, $guarded );
	$with_guard = array( $may(), $listed() );
	$pages_at->setValue( $router, $as_built );
	eq( "Not the edits of a page with a guard, for $who", array( $with_guard, $may(), $listed() ), array( array( false, null ), true, $entry['overrides'] ) );
}
$site->actAs( 'admin' );
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_status' => 'private' ), array( 'ID' => $entry['post'] ) );
clean_post_cache( $entry['post'] );
foreach ( array( 'missing' => array(), 'no longer there' => array( 'post' => 99999999 ), '0' => array( 'post' => 0 ) ) as $how => $document ) {
	$put_raw( serialize( $document + array_diff_key( $entry, array( 'post' => true ) ) ), $of_faq );
	$known = $documents();
	eq( "Sync has the edits when their document is $how", $in_sync(), $entry['overrides'] );
	$refused = null;
	try {
		$refused = $open( '/faq/' );
	} catch ( \SpacePress\HttpError $error ) {
		$refused = $error->errorCode;
	}
	eq( "Opening adds no document when theirs is $how", array( is_int( $refused ), $documents() ), array( false, $known ) );
	// The next build has the text, and the one after it changes the text again.
	$next = $built;
	foreach ( $entry['overrides'] as $field => $text ) {
		$next[ $of_page ]['fields'][ $field ]['default'] = $text;
	}
	$next[ $of_page ]['sourceHash'] = str_repeat( 'a', 64 );
	$with_build( $next, static fn () => EditableTsx::install() );
	eq( "Nothing waits once the code has the edits: $how", $with_build( $next, $in_sync ), null );
	$later                           = $next;
	$later[ $of_page ]['sourceHash'] = str_repeat( 'b', 64 );
	foreach ( $entry['overrides'] as $field => $text ) {
		$later[ $of_page ]['fields'][ $field ]['default'] = is_string( $text ) ? 'Written in the code' : $text;
	}
	eq( "Nor after a later change of the code: $how", $with_build( $later, $in_sync ), null );
	eq( "And the note is no row without a document: $how", get_post_meta( 99999999, '_sp_tsx_published' ), array() );
	$put_raw( $healthy, $of_faq );
}
eq( 'The page has its edits to sync again', $in_sync(), $entry['overrides'] );
// The same for a document that is deleted after a build published its edits, whatever runtime noted that.
$with_text = $built;
foreach ( $entry['overrides'] as $field => $text ) {
	$with_text[ $of_page ]['fields'][ $field ]['default'] = $text;
}
$with_text[ $of_page ]['sourceHash'] = str_repeat( 'a', 64 );
$changed                             = $with_text;
$changed[ $of_page ]['sourceHash']   = str_repeat( 'b', 64 );
foreach ( $entry['overrides'] as $field => $text ) {
	$changed[ $of_page ]['fields'][ $field ]['default'] = is_string( $text ) ? 'Written in the code' : $text;
}
$twin = static function () use ( $of_page ): int {
	$id = wp_insert_post( array( 'post_type' => 'sp_tsx_page', 'post_status' => 'private', 'post_title' => 'Twin' ) );
	update_post_meta( $id, '_sp_tsx_route', wp_slash( $of_page ) );
	return $id;
};
/** Runs this as a request of its own, up to what WordPress does at its end. */
$request = static function ( callable $run ): mixed {
	$others = $GLOBALS['wp_filter']['shutdown'] ?? null;
	unset( $GLOBALS['wp_filter']['shutdown'] );
	try {
		$answer = $run();
		do_action( 'shutdown' );
		return $answer;
	} finally {
		unset( $GLOBALS['wp_filter']['shutdown'] );
		if ( null !== $others ) {
			$GLOBALS['wp_filter']['shutdown'] = $others;
		}
	}
};
foreach ( array( 'this runtime', 'an earlier runtime' ) as $by ) {
	$id = $twin();
	$put_raw( serialize( array( 'post' => $id ) + $entry ), $of_faq );
	if ( 'this runtime' === $by ) {
		$with_build( $with_text, static fn () => EditableTsx::install() );
		eq( 'An earlier runtime finds the note too', get_post_meta( $id, '_sp_tsx_published', true ), $entry['save'] );
		// Not every tool deletes a document through WordPress.
		$GLOBALS['wpdb']->delete( $GLOBALS['wpdb']->posts, array( 'ID' => $id ) );
		$GLOBALS['wpdb']->delete( $GLOBALS['wpdb']->postmeta, array( 'post_id' => $id ) );
		wp_cache_flush();
		$forget_all();
	} else {
		update_post_meta( $id, '_sp_tsx_published', $entry['save'] );
		$request( static fn () => wp_delete_post( $id, true ) );
	}
	eq( "Published edits don't wait again once their document is deleted, noted by $by", $with_build( $changed, $in_sync ), null );
}
// Opening a page whose edits a build published goes on from the code. What it replaces stays in the history.
$told = (string) ini_get( 'error_log' );
ini_set( 'error_log', $site->dir . '/kept.log' );
$old_text = (string) current( array_filter( $entry['overrides'], 'is_string' ) );
$opened   = static function ( array $saved ) use ( $of_faq, $put_raw, $with_build, $with_text, $open ): int|string|null {
	$put_raw( serialize( array( 'published' => true ) + $saved ), $of_faq );
	try {
		return $with_build( $with_text, static fn () => $open( '/faq/' ) );
	} catch ( \SpacePress\HttpError $error ) {
		return $error->errorCode;
	}
};
foreach ( array( 'none' => 0, 'one' => 1, 'all' => -1 ) as $limit => $number ) {
	$site_keeps = static fn (): int => $number;
	add_filter( 'wp_revisions_to_keep', $site_keeps );
	foreach ( array( 'the document has it' => true, 'only the saved edits have it' => false, 'there is no document' => null ) as $where => $has ) {
		$id = null === $has ? 0 : $twin();
		if ( null !== $has ) {
			$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_content' => $has ? get_post( $entry['post'] )->post_content : '<!-- wp:paragraph {"was":"Quagga"} /-->' ), array( 'ID' => $id ) );
			clean_post_cache( $id );
		}
		$now = $opened( array( 'post' => $id ) + $entry );
		check( "It opens when the site keeps $limit, and $where", is_int( $now ) && ( 0 === $id || $now === $id ), $now );
		eq( "The option has no edits left: $limit, $where", get_option( $of_faq )['overrides'], array() );
		check( "The history has the text: $limit, $where", $in_history( $now, $old_text ) );
		if ( false === $has ) {
			check( "And what the document had: $limit", $in_history( $now, 'Quagga' ) );
		}
		$count = count( wp_get_post_revisions( $now, array( 'check_enabled' => false ) ) );
		$opened( array( 'post' => $now ) + $entry );
		eq( "Opening it again adds none: $limit, $where", count( wp_get_post_revisions( $now, array( 'check_enabled' => false ) ) ), $count );
		foreach ( range( 1, 3 ) as $step ) {
			wp_save_post_revision( $now );
			$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_content' => "Later $step" ), array( 'ID' => $now ) );
			clean_post_cache( $now );
		}
		check( "Nor do the next saves push it out: $limit, $where", $in_history( $now, $old_text ) );
		wp_delete_post( $now, true );
	}
	remove_filter( 'wp_revisions_to_keep', $site_keeps );
}
// The older text can be the oldest revision there is, which core deletes for the next one.
$save_faq = static function ( int $id, string $text ) use ( $read, $rest ): int {
	$copy = $read( $id );
	return $rest( 'POST', "sp-tsx-pages/$id", array( 'content' => preg_replace( '/("heading_1":")[^"]*/', '${1}' . $text, $copy['content']['raw'] ), '_rev' => $copy['_rev'] ) )->get_status();
};
foreach ( array( 0, 5, 10, -1 ) as $number ) {
	$site_keeps = static fn (): int => $number;
	add_filter( 'wp_revisions_to_keep', $site_keeps );
	$id = $twin();
	$put_raw( serialize( array( 'post' => $id, 'overrides' => array(), 'sourceHash' => str_repeat( 'c', 64 ) ) + $entry ), $of_faq );
	eq( "It opens before anyone edits it: $number", $open( '/faq/' ), $id );
	$codes = array( $save_faq( $id, 'Oldest of all' ) );
	$old   = get_option( $of_faq )['overrides'];
	foreach ( range( 1, 9 ) as $step ) {
		$codes[] = $save_faq( $id, "Step $step" );
	}
	eq( "Ten saves: $number", array( array_unique( $codes ), $in_history( $id, 'Oldest of all' ) ), array( array( 200 ), true ) );
	$saved = array( 'overrides' => $old, 'published' => true, 'sourceHash' => str_repeat( 'c', 64 ) ) + get_option( $of_faq );
	$put_raw( serialize( $saved ), $of_faq );
	eq( "Someone restores the first option, and a build has its text: $number", $open( '/faq/' ), $id );
	check( "Opening does not push the text out: $number", $in_history( $id, 'Oldest of all' ) );
	eq( "Nor do five saves: $number", array( array_map( static fn ( int $step ): int => $save_faq( $id, "Later $step" ), range( 1, 5 ) ), $in_history( $id, 'Oldest of all' ) ), array( array_fill( 0, 5, 200 ), true ) );
	wp_delete_post( $id, true );
	remove_filter( 'wp_revisions_to_keep', $site_keeps );
}
// A document that is gone, or that belongs to another page, stops nobody from opening the page again.
foreach ( array( 'deleted', 'in the trash', 'of another page' ) as $how ) {
	foreach ( array( 'published' => array( 'published' => true, 'sourceHash' => str_repeat( 'c', 64 ) ), 'none' => array( 'overrides' => array() ) ) as $edits => $part ) {
		$id = $twin();
		$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_content' => get_post( $entry['post'] )->post_content ), array( 'ID' => $id ) );
		clean_post_cache( $id );
		if ( 'deleted' === $how ) {
			wp_delete_post( $id, true );
		} elseif ( 'in the trash' === $how ) {
			$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_status' => 'trash' ), array( 'ID' => $id ) );
			clean_post_cache( $id );
		} else {
			update_post_meta( $id, '_sp_tsx_route', 'elsewhere' );
		}
		$theirs = get_post( $id )?->post_content;
		$put_raw( serialize( $part + array( 'post' => $id ) + $entry ), $of_faq );
		$now = $open_code( '/faq/' );
		check( "It opens when its document is $how, with edits $edits", is_int( $now ) && ( 'in the trash' === $how ) === ( $now === $id ), $now );
		eq( "And stays open: $how, $edits", $open_code( '/faq/' ), $now );
		if ( is_int( $now ) && 'published' === $edits ) {
			check( "The published text is in the history: $how", $in_history( $now, $old_text ) );
		}
		if ( 'of another page' === $how ) {
			eq( "The other page keeps its document: $edits", get_post( $id )->post_content, $theirs );
		}
		foreach ( array_unique( array_filter( array( $id, $now ), 'is_int' ) ) as $gone ) {
			wp_delete_post( $gone, true );
		}
	}
	// Edits that wait for a sync are never replaced.
	$id = $twin();
	'deleted' === $how ? wp_delete_post( $id, true ) : ( 'in the trash' === $how ? $GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_status' => 'trash' ), array( 'ID' => $id ) ) : update_post_meta( $id, '_sp_tsx_route', 'elsewhere' ) );
	clean_post_cache( $id );
	$put_raw( serialize( array( 'post' => $id ) + $entry ), $of_faq );
	$known = $documents();
	$now   = $open_code( '/faq/' );
	eq( "Waiting edits stay when their document is $how", array( $now, get_option( $of_faq )['overrides'], $documents() ), array( 'in the trash' === $how ? $id : 'source_conflict', $entry['overrides'], $known ) );
	wp_delete_post( $id, true );
}
// A masked page whose document is in the trash.
$put_raw( '[redacted]', $of_faq );
$known = array_column( $GLOBALS['wpdb']->get_results( $GLOBALS['wpdb']->prepare( "SELECT post_id FROM {$GLOBALS['wpdb']->postmeta} WHERE meta_key = '_sp_tsx_route' AND meta_value = %s", $of_page ) ), 'post_id' );
foreach ( $known as $id ) {
	$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_status' => 'trash' ), array( 'ID' => $id ) );
	clean_post_cache( (int) $id );
}
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_modified' => '2020-01-01 00:00:00', 'post_modified_gmt' => '2020-01-01 00:00:00' ), array( 'ID' => $known[0] ) );
clean_post_cache( (int) $known[0] );
$now = $open_code( '/faq/' );
eq( 'Its revision is the newest, though its history has later dates', array_key_first( wp_get_post_revisions( $now ) ), max( array( 0, ...array_keys( wp_get_post_revisions( $now ) ) ) ) );
eq( 'It is found there too', array( in_array( (string) $now, $known, true ), get_post_status( $now ), is_int( $now ) && $in_history( $now, $old_text ), get_option( $of_faq )['older'] ?? null ), array( true, 'private', true, true ) );
foreach ( $known as $id ) {
	$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_status' => 'private' ), array( 'ID' => $id ) );
	clean_post_cache( (int) $id );
}
eq( 'Other posts keep what the site says', apply_filters( 'wp_post_revisions_to_keep', 0, get_post( $entry['post'] ) ), 0 );
// Numbers, order and emoji come back from the table in their own way.
$odd = array( 'overrides' => array_reverse( array_map( static fn ( mixed $text ): mixed => is_string( $text ) ? $text . " \u{1F600} \\ \"" : $text, $entry['overrides'] ) ) );
$id  = $twin();
check( 'Any text can be kept', $id === $opened( $odd + array( 'post' => $id ) + $entry ) && $in_history( $id, "\u{1F600}" ) );
wp_delete_post( $id, true );
$id    = $twin();
$plain = static fn ( mixed $charset, string $table ): mixed => str_ends_with( $table, 'posts' ) ? 'utf8mb3' : $charset;
add_filter( 'pre_get_col_charset', $plain, 10, 2 );
eq( 'Also where the table holds no emoji', $opened( $odd + array( 'post' => $id ) + $entry ), $id );
remove_filter( 'pre_get_col_charset', $plain );
wp_delete_post( $id, true );
// When that fails, nothing is replaced.
$id   = $twin();
$stop = static fn ( mixed $empty, array $post ): bool => 'revision' === $post['post_type'];
add_filter( 'wp_insert_post_empty_content', $stop, 10, 2 );
eq( 'Without a revision it does not open', $opened( array( 'post' => $id ) + $entry ), 'tsx_save_failed' );
eq( 'And the edits are still saved', get_option( $of_faq )['overrides'], $entry['overrides'] );
check( 'The log names the document', str_contains( (string) file_get_contents( $site->dir . '/kept.log' ), "Document $id " ) );
$known = $documents();
eq( 'Nor without a document, and no attempt leaves one', array( $opened( array( 'post' => 0 ) + $entry ), $opened( array( 'post' => 0 ) + $entry ), $documents() ), array( 'tsx_save_failed', 'tsx_save_failed', $known ) );
$as_was = get_post( $id )->post_content;
remove_filter( 'wp_insert_post_empty_content', $stop, 10 );
_wp_put_post_revision( $id );
add_filter( 'wp_insert_post_empty_content', $stop, 10, 2 );
eq( 'The document is as it was, also when only the text to keep failed', array( $opened( array( 'post' => $id ) + $entry ), get_post( $id )->post_content ), array( 'tsx_save_failed', $as_was ) );
remove_filter( 'wp_insert_post_empty_content', $stop, 10 );
// A plugin can add to every revision.
$adds = static fn ( array $data ): array => 'revision' === $data['post_type'] ? array( 'post_content' => $data['post_content'] . ' <!-- added -->' ) + $data : $data;
add_filter( 'wp_insert_post_data', $adds, 99 );
eq( 'A revision with more in it is one too', $opened( array( 'post' => $id ) + $entry ), $id );
$put_raw( '[redacted]', $of_faq );
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_content' => preg_replace( '/("heading_1":")[^"]*/', '${1}Kept page', get_post( $entry['post'] )->post_content ) ), array( 'ID' => $id ) );
clean_post_cache( $id );
$no_history( $id );
eq( 'Also of the document itself, when the edits were masked', array( $open_code( '/faq/' ), $in_history( $id, 'Kept page' ) ), array( $id, true ) );
remove_filter( 'wp_insert_post_data', $adds, 99 );
wp_delete_post( $id, true );
// An earlier runtime kept the texts of components in the document itself, not in its meta.
$specs   = ( new ReflectionProperty( EditableTsx::class, 'files' ) )->getValue( $self );
$qa_file = 'components/q&a.tsx';
$of_qa   = $option( $qa_file );
$qa_raw  = (string) wp_load_alloptions()[ $of_qa ];
$inline  = static fn ( string $file, array $texts ): string => serialize_block( array( 'blockName' => 'sp-tsx/text', 'attrs' => array( '_spFiles' => array( $file => array( 'source' => $specs[ $file ]['sourceHash'], 'texts' => $texts ) ) ), 'innerBlocks' => array(), 'innerHTML' => '', 'innerContent' => array() ) );
$as_was  = static function ( int $id, array $parts ): void {
	$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, $parts, array( 'ID' => $id ) );
	clean_post_cache( $id );
};
$count_of = static fn ( int $id ): int => count( wp_get_post_revisions( $id, array( 'check_enabled' => false ) ) );
$heron    = array( 'heading_1' => 'Heron of the earlier runtime' );
foreach ( array( 'only the page' => array( $of_faq ), 'only the component' => array( $of_qa ), 'both' => array( $of_faq, $of_qa ) ) as $lost => $keys ) {
	foreach ( array( 'masked', 'deleted' ) as $how ) {
		$id = $twin();
		$as_was( $id, array( 'post_content' => get_post( $entry['post'] )->post_content, 'post_excerpt' => $inline( $qa_file, $heron ) ) );
		$put_raw( serialize( array( 'post' => $id, 'overrides' => array() ) + $entry ), $of_faq );
		$put_raw( serialize( array( 'post' => $id, 'overrides' => $heron ) + unserialize( $qa_raw ) ), $of_qa );
		foreach ( $keys as $key ) {
			'masked' === $how ? $put_raw( '[redacted]', $key ) : delete_option( $key );
		}
		$forget_all();
		file_put_contents( $site->dir . '/kept.log', '' );
		eq( "A page of an earlier runtime opens in its document: $lost $how", $open_code( '/faq/' ), $id );
		check( "Its component text is not gone: $lost $how", $in_history( $id, $heron['heading_1'] ) || $heron === ( get_option( $of_qa )['overrides'] ?? null ) );
		if ( in_array( $of_qa, $keys, true ) ) {
			check( "The history has the component text: $lost $how", $in_history( $id, $heron['heading_1'] ) );
			eq( "The editor and the log are told: $lost $how", array( $read( $id )['tsxOlder']['page'], str_contains( (string) file_get_contents( $site->dir . '/kept.log' ), "$of_qa has no saved edits" ) ), array( true, true ) );
		}
		$many = $count_of( $id );
		$open( '/faq/' );
		eq( "Opening it again adds no revision: $lost $how", $count_of( $id ), $many );
		foreach ( array( $of_faq => $healthy, $of_qa => $qa_raw ) as $key => $value ) {
			add_option( $key, 'none', '', true );
			$put_raw( $value, $key );
		}
		wp_delete_post( $id, true );
	}
}
// Text of a component that this editor is not shown would go from the document unseen.
$id     = $twin();
$hidden = serialize_block( array( 'attrs' => array( '_spFiles' => array( $qa_file => array( 'source' => $specs[ $qa_file ]['sourceHash'], 'texts' => $heron ) ) ) ) + parse_blocks( $inline( $qa_file, $heron ) )[0] );
$as_was( $id, array( 'post_content' => get_post( $entry['post'] )->post_content, 'post_excerpt' => $hidden ) );
$put_raw( serialize( array( 'post' => $id ) + $entry ), $of_faq );
$put_raw( '[redacted]', $of_qa );
( new ReflectionMethod( EditableTsx::class, 'keep_lost_texts' ) )->invoke( $self, $id );
check( 'Text of a component that an editor is not shown is kept too', $in_history( $id, $heron['heading_1'] ) );
$put_raw( $healthy, $of_faq );
wp_delete_post( $id, true );
// A page whose text and components nobody edited has nothing to look for in its history.
$id = $twin();
$as_was( $id, array( 'post_excerpt' => $inline( $qa_file, array() ) ) );
$put_raw( serialize( array( 'post' => $id, 'overrides' => array() ) + $entry ), $of_faq );
delete_option( $of_qa );
$forget_all();
eq( 'It opens', $open_code( '/faq/' ), $id );
eq( 'A component that nobody edited has no notice', get_option( $of_qa )['older'] ?? null, null );
$put_raw( $qa_raw, $of_qa );
$put_raw( $healthy, $of_faq );
wp_delete_post( $id, true );
// The same for a shared record, and one that nobody edited.
$raw_words = (string) wp_load_alloptions()[ $option( $words ) ];
$of_words  = unserialize( $raw_words );
$shared_as = get_post( $of_words['post'] );
$at_first  = array( 'post_content' => $shared_as->post_content );
$no_history( $shared_as->ID );
$first_key = array_key_first( $specs[ $words ]['fields'] );
foreach ( array( 'edited' => array( $first_key => 'Bittern of the earlier runtime' ), 'not edited' => array() ) as $was_it => $texts_then ) {
	$no_history( $shared_as->ID );
	delete_post_meta( $shared_as->ID, '_sp_tsx_texts' );
	$as_was( $shared_as->ID, array( 'post_content' => $inline( $words, $texts_then ) ) );
	$put_raw( '[redacted]', $option( $words ) );
	check( "A shared text of an earlier runtime opens: $was_it", is_int( $open_code( '/' ) ) );
	eq( "In its record, and the notice is right: $was_it", array( get_option( $option( $words ) )['post'], ! empty( get_option( $option( $words ) )['older'] ) ), array( $shared_as->ID, array() !== $texts_then ) );
	if ( $texts_then ) {
		check( 'And its history has the text', $in_history( $shared_as->ID, 'Bittern of the earlier runtime' ) );
	}
}
// A record of another file is not this one's, whatever the entry says.
$other_id = get_option( $option( $banner ) )['post'];
$theirs   = array( get_post( $other_id )->post_content, $count_of( $other_id ) );
$put_raw( serialize( array( 'post' => $other_id, 'record' => $other_id, 'overrides' => array( $first_key => 'Curlew' ), 'published' => true, 'sourceHash' => str_repeat( 'c', 64 ) ) + $of_words ), $option( $words ) );
$known = $documents();
$add_no = static fn ( mixed $empty, array $post ): bool => 'revision' === $post['post_type'];
add_filter( 'wp_insert_post_empty_content', $add_no, 10, 2 );
eq( 'A shared text that cannot be kept leaves no record behind', array( $open_code( '/' ), $open_code( '/' ), $documents() ), array( 'tsx_save_failed', 'tsx_save_failed', $known ) );
remove_filter( 'wp_insert_post_empty_content', $add_no, 10 );
check( 'It opens once it can', is_int( $open_code( '/' ) ) );
$own_record = get_option( $option( $words ) )['post'];
eq( 'In a record of its own, and the other keeps its text and history', array( $own_record !== $other_id, $in_history( $own_record, 'Curlew' ), get_post( $other_id )->post_content, $count_of( $other_id ) ), array( true, true, ...$theirs ) );
wp_delete_post( $own_record, true );
$as_was( $shared_as->ID, $at_first );
$put_raw( $raw_words, $option( $words ) );
// Attempts that fail leave no revision, or they push out the older text.
$id = $twin();
$as_was( $id, array( 'post_content' => preg_replace( '/("heading_1":")[^"]*/', '${1}Kept through it all', get_post( $entry['post'] )->post_content ) ) );
_wp_put_post_revision( $id );
$as_was( $id, array( 'post_content' => get_post( $entry['post'] )->post_content ) );
$loses = static fn ( array $data ): array => 'revision' === $data['post_type'] ? array( 'post_content' => '' ) + $data : $data;
add_filter( 'wp_insert_post_data', $loses, 99 );
$put_raw( '[redacted]', $of_faq );
$tries = array_map( static fn (): mixed => $open_code( '/faq/' ), range( 1, 12 ) );
remove_filter( 'wp_insert_post_data', $loses, 99 );
eq( 'Twelve attempts that fail add no revision', array( array_unique( $tries ), $count_of( $id ), $in_history( $id, 'Kept through it all' ) ), array( array( 'tsx_save_failed' ), 1, true ) );
// A document in the trash is only taken when there is no other.
$thrown = $twin();
$as_was( $thrown, array( 'post_status' => 'trash' ) );
eq( 'A newer document in the trash does not hide the page\'s own', array( $open_code( '/faq/' ), get_post_status( $thrown ) ), array( $id, 'trash' ) );
$put_raw( $healthy, $of_faq );
wp_delete_post( $thrown, true );
wp_delete_post( $id, true );
// A build published the edits, and only the history has them. Autosaves don't count among its three newest.
$with_old = static fn ( int $id ): int => count( array_filter( wp_get_post_revisions( $id, array( 'check_enabled' => false ) ), static fn ( WP_Post $old ): bool => str_contains( (string) json_encode( parse_blocks( $old->post_content )[0]['attrs'] ?? array() ), trim( (string) json_encode( $old_text ), '"' ) ) ) );
$edited   = parse_blocks( get_post( $entry['post'] )->post_content )[0];
$edited   = array( 'attrs' => $entry['overrides'] + $edited['attrs'] ) + $edited;
$old_key  = array_key_first( array_filter( $entry['overrides'], 'is_string' ) );
foreach ( array( 'two newer revisions' => array( 2, false, false ), 'three newer revisions' => array( 3, false, true ), 'eight newer revisions' => array( 8, false, true ), 'four autosaves' => array( 4, true, false ) ) as $what => [ $newer, $autosaves, $again ] ) {
	$id = $twin();
	$as_was( $id, array( 'post_content' => serialize_block( $edited ) ) );
	_wp_put_post_revision( $id );
	foreach ( range( 1, $newer ) as $step ) {
		$as_was( $id, array( 'post_content' => serialize_block( array( 'attrs' => array( $old_key => "Newer $step" ) + $edited['attrs'] ) + $edited ) ) );
		_wp_put_post_revision( $id, $autosaves );
	}
	eq( "The text is kept again only when it is not among the three newest: $what", array( $with_old( $id ), $opened( array( 'post' => $id ) + $entry ), $with_old( $id ) > 1 ), array( 1, $id, $again ) );
	wp_delete_post( $id, true );
}
$put_raw( $healthy, $of_faq );
// The log names the page's document too.
$id = $twin();
$as_was( $id, array( 'post_content' => serialize_block( $edited ) ) );
$put_raw( '[redacted]', $of_faq );
file_put_contents( $site->dir . '/kept.log', '' );
$open( '/faq/' );
check( 'The log names the option and the document of a page', str_contains( (string) file_get_contents( $site->dir . '/kept.log' ), "$of_faq has no saved edits that can be used, so the text of the code shows. Document $id " ) );
wp_delete_post( $id, true );
// A document whose route differs in capitals is another page's, and an ordinary post is no document.
$put_raw( '[redacted]', $of_faq );
$known_faq = $open_code( '/faq/' );
$capitals  = $twin();
update_post_meta( $capitals, '_sp_tsx_route', wp_slash( strtoupper( $of_page ) ) );
$put_raw( '[redacted]', $of_faq );
eq( 'A route in other capitals is not this page', array( strtoupper( $of_page ) !== $of_page, $open_code( '/faq/' ) ), array( true, $known_faq ) );
wp_delete_post( $capitals, true );
$ordinary = wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'private', 'post_title' => 'Ordinary', 'post_content' => 'Its own text' ) );
update_post_meta( $ordinary, '_sp_tsx_route', wp_slash( $of_page ) );
$put_raw( serialize( array( 'post' => $ordinary, 'overrides' => array() ) + $entry ), $of_faq );
$now = $open_code( '/faq/' );
eq( 'An ordinary post is never taken for the document', array( is_int( $now ) && $now !== $ordinary, get_post( $ordinary )->post_content ), array( true, 'Its own text' ) );
wp_delete_post( $ordinary, true );
if ( is_int( $now ) && $now !== $entry['post'] ) {
	wp_delete_post( $now, true );
}
// Somebody who may not edit the document cannot take it out of the trash.
$id = $twin();
$as_was( $id, array( 'post_status' => 'trash', 'post_author' => 1 ) );
$put_raw( serialize( array( 'post' => $id ) + $entry ), $of_faq );
$who    = get_current_user_id();
$denied = static fn ( array $caps, string $cap, int $user, array $args ): array => 'edit_post' === $cap && $id === ( $args[0] ?? null ) ? array( 'do_not_allow' ) : $caps;
add_filter( 'map_meta_cap', $denied, 10, 4 );
eq( 'Who may not edit a document leaves it in the trash', array( $open_code( '/faq/' ), get_post_status( $id ) ), array( null, 'trash' ) );
remove_filter( 'map_meta_cap', $denied, 10 );
$put_raw( $healthy, $of_faq );
wp_delete_post( $id, true );
// When no revision can be made, a page that a build published doesn't lose a component's text either, and leaves no copy behind.
$id = $twin();
$as_was( $id, array( 'post_content' => serialize_block( $edited ), 'post_excerpt' => $inline( $qa_file, array() ) ) );
_wp_put_post_revision( $id );
$as_was( $id, array( 'post_excerpt' => $inline( $qa_file, $heron ) ) );
$put_raw( '[redacted]', $of_qa );
add_filter( 'wp_insert_post_empty_content', $add_no, 10, 2 );
eq( 'It does not open then', array( $opened( array( 'post' => $id ) + $entry ), get_post( $id )->post_excerpt ), array( 'tsx_save_failed', $inline( $qa_file, $heron ) ) );
$put_raw( $healthy, $of_faq );
$put_raw( serialize( array( 'post' => $id ) + $entry ), $of_faq );
$put_raw( serialize( array( 'post' => $id, 'overrides' => array( 'heading_1' => 'Only in the option' ), 'sourceHash' => str_repeat( 'c', 64 ), 'published' => true ) + unserialize( $qa_raw ) ), $of_qa );
// The document itself is in the history, so only the option's text is left to keep.
remove_filter( 'wp_insert_post_empty_content', $add_no, 10 );
_wp_put_post_revision( $id );
add_filter( 'wp_insert_post_empty_content', $add_no, 10, 2 );
$copies_of = count( get_post_meta( $id, '_sp_tsx_texts' ) );
eq( 'Nor with text that only the option has', array( $open_code( '/faq/' ), count( get_post_meta( $id, '_sp_tsx_texts' ) ) ), array( 'tsx_save_failed', $copies_of ) );
remove_filter( 'wp_insert_post_empty_content', $add_no, 10 );
// A revision with one file's text has the others' too.
$both = parse_blocks( $inline( $qa_file, array() ) )[0];
$both = array( 'attrs' => array( '_spFiles' => array( 'components/other.tsx' => array( 'source' => 'x', 'texts' => array( 'heading_1' => 'Of another file' ) ) ) ) ) + $both;
$as_was( $id, array( 'post_excerpt' => serialize_block( $both ) ) );
( new ReflectionMethod( EditableTsx::class, 'keep_file_text' ) )->invoke( $self, $qa_file, array( 'sourceHash' => str_repeat( 'c', 64 ), 'overrides' => array( 'heading_1' => 'Of this file' ) ), $id );
$together = array_filter( wp_get_post_revisions( $id ), static fn ( WP_Post $old ): bool => str_contains( $copied( $old->post_excerpt ), 'Of this file' ) && str_contains( $copied( $old->post_excerpt ), 'Of another file' ) );
eq( 'A revision with the text of one file has that of the others', count( $together ), 1 );
// JSON holds no broken UTF-8, so the text comes back changed.
( new ReflectionMethod( EditableTsx::class, 'keep_file_text' ) )->invoke( $self, $qa_file, array( 'sourceHash' => str_repeat( 'c', 64 ), 'overrides' => array( 'heading_1' => "Broken \xC3 text" ) ), $id );
check( 'Text with a broken character is kept', str_contains( implode( array_map( static fn ( WP_Post $old ): string => $copied( $old->post_excerpt ), wp_get_post_revisions( $id ) ) ), 'Broken ' ) );
$put_raw( $qa_raw, $of_qa );
$put_raw( $healthy, $of_faq );
wp_delete_post( $id, true );
// A shared record is not started over either, and keeps as many revisions.
$no_history( $shared_as->ID );
$as_was( $shared_as->ID, array( 'post_content' => $inline( $words, array( $first_key => 'Bittern' ) ) ) );
$put_raw( '[redacted]', $option( $words ) );
add_filter( 'wp_insert_post_empty_content', $add_no, 10, 2 );
eq( 'A shared text does not open when it cannot be kept', array( $open_code( '/' ), get_post( $shared_as->ID )->post_content ), array( 'tsx_save_failed', $inline( $words, array( $first_key => 'Bittern' ) ) ) );
remove_filter( 'wp_insert_post_empty_content', $add_no, 10 );
add_filter( 'wp_revisions_to_keep', '__return_zero' );
eq( 'It keeps ten revisions where the site keeps none', wp_revisions_to_keep( get_post( $shared_as->ID ) ), 10 );
remove_filter( 'wp_revisions_to_keep', '__return_zero' );
$as_was( $shared_as->ID, $at_first );
$put_raw( $raw_words, $option( $words ) );
// A file that was shared once goes on naming the record of that time.
$story_raw = (string) wp_load_alloptions()[ $option( $story ) ];
$put_raw( serialize( array( 'record' => $other_id, 'sourceHash' => str_repeat( 'c', 64 ), 'published' => true ) + unserialize( $story_raw ) ), $option( $story ) );
$open( '/story/' );
eq( 'A file that was shared once keeps the link to its record', get_option( $option( $story ) )['record'] ?? null, $other_id );
$put_raw( $story_raw, $option( $story ) );
// Emoji in the text of a component, where the table holds none.
$put_raw( serialize( array( 'overrides' => array( 'heading_1' => "Tern \u{1F600}" ), 'sourceHash' => str_repeat( 'c', 64 ), 'published' => true ) + unserialize( $qa_raw ) ), $of_qa );
add_filter( 'pre_get_col_charset', $plain, 10, 2 );
$now = $open_code( '/faq/' );
remove_filter( 'pre_get_col_charset', $plain );
check( 'An emoji in a component stops nobody', is_int( $now ) && $in_history( $now, "Tern \u{1F600}" ), $now );
$put_raw( $qa_raw, $of_qa );
$put_raw( $healthy, $of_faq );
// The same for the text of a component file, in a page's document and in a shared record.
$specs = ( new ReflectionProperty( EditableTsx::class, 'files' ) )->getValue( $self );
foreach ( array( $story => '/story/', $words => '/' ) as $file => $path ) {
	$key   = $option( $file );
	$raw   = (string) wp_load_alloptions()[ $key ];
	$alone = array( array_key_first( $specs[ $file ]['fields'] ) => 'Only in the option' );
	$open( $path );
	$saved = get_option( $key );
	$put_raw( serialize( array( 'overrides' => $alone, 'sourceHash' => str_repeat( 'c', 64 ), 'published' => true ) + $saved ), $key );
	add_filter( 'wp_revisions_to_keep', '__return_zero' );
	$open( $path );
	remove_filter( 'wp_revisions_to_keep', '__return_zero' );
	$after = get_option( $key );
	eq( "Opening goes on from the code: $file", array( $after['overrides'], $after['sourceHash'] ), array( array(), $specs[ $file ]['sourceHash'] ) );
	check( "And the history has the text: $file", $in_history( $after['post'], 'Only in the option' ) );
	$put_raw( $raw, $key );
}
ini_set( 'error_log', $told );
$put_raw( $healthy, $of_faq );
$id = $twin();
$put_raw( serialize( array( 'post' => $id ) + $entry ), $of_faq );
$request( static fn () => wp_delete_post( $id, true ) );
eq( 'Edits that no build published still wait then', $in_sync(), $entry['overrides'] );
// Someone saves while the build notes that it published the save before.
$put_raw( $healthy, $of_faq );
( new ReflectionMethod( EditableTsx::class, 'mark_published' ) )->invoke( $self, $of_page, array( 'save' => 'an earlier one' ) + $entry );
eq( 'A newer save is not marked as published', $in_sync(), $entry['overrides'] );
// A tool can change a text and keep the save.
$mark   = new ReflectionMethod( EditableTsx::class, 'mark_published' );
$first  = array_key_first( array_filter( $entry['overrides'], 'is_string' ) );
$by_tool = static fn ( string $text ): array => array( 'overrides' => array( $first => $text ) + $entry['overrides'] ) + $entry;
$put_raw( serialize( $by_tool( 'Written by a tool' ) ), $of_faq );
$mark->invoke( $self, $of_page, $entry );
eq( 'Nor is a text that a tool wrote into the same save', $in_sync(), $by_tool( 'Written by a tool' )['overrides'] );
$put_raw( $healthy, $of_faq );
$capital = static function ( string $query ) use ( $is_note, &$capital, $by_tool, $entry, $first, $of_faq ): string {
	if ( $is_note( $query ) ) {
		remove_filter( 'query', $capital );
		$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->options, array( 'option_value' => serialize( $by_tool( strtoupper( $entry['overrides'][ $first ] ) ) ) ), array( 'option_name' => $of_faq ) );
	}
	return $query;
};
add_filter( 'query', $capital );
$mark->invoke( $self, $of_page, $entry );
eq( 'Not even one that differs in capitals, just before the note', array( get_option( $of_faq ), $in_sync() ), array( $by_tool( strtoupper( $entry['overrides'][ $first ] ) ), $by_tool( strtoupper( $entry['overrides'][ $first ] ) )['overrides'] ) );
// The whole step, with the entry from before the tool in this request's cache. The document must not say it either.
$by_other = static function ( string $text ) use ( $by_tool, $of_faq ): void {
	$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->options, array( 'option_value' => serialize( $by_tool( $text ) ) ), array( 'option_name' => $of_faq ) );
};
foreach ( array( 'before' => 'Written by a tool', 'during' => strtoupper( $entry['overrides'][ $first ] ) ) as $when => $text ) {
	$put_raw( $healthy, $of_faq );
	wp_load_alloptions();
	$writes = static function ( string $query ) use ( $is_note, &$writes, $by_other, $text ): string {
		if ( $is_note( $query ) ) {
			remove_filter( 'query', $writes );
			$by_other( $text );
		}
		return $query;
	};
	'before' === $when ? $by_other( $text ) : add_filter( 'query', $writes );
	$with_build( $with_text, static fn () => EditableTsx::install() );
	$forget_all();
	eq( "A text that a tool wrote $when the note waits for a sync", array( has_filter( 'query', $writes ), $in_sync()[ $first ] ?? null ), array( false, $text ) );
	eq( "And opening does not replace it: $when", array( $with_build( $changed, static fn () => $open_code( '/faq/' ) ), get_option( $of_faq )['overrides'][ $first ] ), array( 'source_conflict', $text ) );
	eq( "Nor is the document marked: $when", get_post_meta( $entry['post'], '_sp_tsx_published' ), array() );
	// Back to a document that no build marked, whatever happened.
	delete_post_meta( $entry['post'], '_sp_tsx_published' );
}
$put_raw( $healthy . "\n", $of_faq );
$with_build( $with_text, static fn () => EditableTsx::install() );
eq( 'A line break after the value does not stop the note', get_option( $of_faq )['published'] ?? null, true );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
$put_raw( $healthy, $of_faq );
// Or between its last look and its write.
$newer  = serialize( array( 'save' => 'a newer one', 'overrides' => array_map( static fn ( mixed $text ): mixed => is_string( $text ) ? 'Newer' : $text, $entry['overrides'] ) ) + $entry );
$stored = static fn (): string => (string) $GLOBALS['wpdb']->get_var( $GLOBALS['wpdb']->prepare( "SELECT option_value FROM {$GLOBALS['wpdb']->options} WHERE option_name = %s", $of_faq ) );
$race   = static function ( string $query ) use ( $is_note, &$race, $newer, $of_faq ): string {
	if ( $is_note( $query ) ) {
		remove_filter( 'query', $race );
		$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->options, array( 'option_value' => $newer ), array( 'option_name' => $of_faq ) );
	}
	return $query;
};
add_filter( 'query', $race );
$with_build( $with_text, static fn () => EditableTsx::install() );
eq( 'The race ran', has_filter( 'query', $race ), false );
eq( 'A save stored just before the note stays as it is', $stored(), $newer );
// Another process has stored it, and this one still has the save before in its cache.
$put_raw( $healthy, $of_faq );
wp_load_alloptions();
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->options, array( 'option_value' => serialize( array( 'record' => 1 ) + $entry ) ), array( 'option_name' => $of_faq ) );
$with_build( $with_text, static fn () => EditableTsx::install() );
eq( 'The note does not depend on a cached entry', unserialize( $stored() )['published'] ?? null, true );
// The same when that process noted it, and stopped before it marked the document.
$put_raw( $healthy, $of_faq );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
wp_load_alloptions();
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->options, array( 'option_value' => serialize( array( 'published' => true ) + $entry ) ), array( 'option_name' => $of_faq ) );
$with_build( $with_text, static fn () => EditableTsx::install() );
eq( 'A note that is there already is one, for the document too', get_post_meta( $entry['post'], '_sp_tsx_published', true ), $entry['save'] );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
// Also when this request knows of it, and with a build that changed the text again.
$installs = static function (): bool {
	EditableTsx::install();
	return EditableTsx::installed();
};
foreach ( array( 'the same build' => $with_text, 'a later build' => $changed ) as $by => $pages ) {
	$put_raw( serialize( array( 'published' => true ) + $entry ), $of_faq );
	eq( "The document is still to do for $by", $with_build( $pages, static fn (): bool => EditableTsx::installed() ), false );
	eq( "And gets the note from $by", array( $with_build( $pages, $installs ), get_post_meta( $entry['post'], '_sp_tsx_published' ) ), array( true, array( $entry['save'] ) ) );
	delete_post_meta( $entry['post'], '_sp_tsx_published' );
}
// A site can be rolled back to a runtime that asks only the document.
require_once __DIR__ . '/fixtures/earlier_editable_tsx.php';
$earlier = static function ( array $pages ) use ( $site ): array {
	$class = \SpacePress\Wp\EarlierEditableTsx::class;
	$old   = ( new ReflectionClass( $class ) )->newInstanceWithoutConstructor();
	foreach ( array( 'pages' => $pages, 'plugin' => $site->plugin() ) as $part => $value ) {
		( new ReflectionProperty( $class, $part ) )->setValue( $old, $value );
	}
	( new ReflectionProperty( $class, 'instance' ) )->setValue( null, $old );
	wp_cache_flush();
	return array_column( $class::changes()['records'], 'route' );
};
$at_first = array( $of_page => $built[ $of_page ] );
$put_raw( $healthy, $of_faq );
eq( 'An earlier runtime exports edits that no build has', $earlier( $at_first ), array( $of_page ) );
$with_build( $with_text, $installs );
eq( 'And none that this one noted', $earlier( $at_first ), array() );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
eq( 'It would again after a note that stopped half way', $earlier( $at_first ), array( $of_page ) );
$with_build( $changed, $installs );
eq( 'But not once that is finished', $earlier( $at_first ), array() );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
// A plugin can refuse the note of a document for good. Only that earlier runtime would need it.
$is_managed = new ReflectionProperty( \SpacePress\Wp\Runtime::class, 'managed' );
$no_meta    = static fn ( mixed $check, int $id, string $key ): mixed => '_sp_tsx_published' === $key ? false : $check;
$as_managed = static function ( callable $run ) use ( $is_managed ): mixed {
	$is_managed->setValue( null, true );
	try {
		return $run();
	} catch ( \Throwable $error ) {
		return $error->getMessage();
	} finally {
		$is_managed->setValue( null, false );
	}
};
add_filter( 'update_post_metadata', $no_meta, 10, 3 );
$put_raw( $healthy, $of_faq );
eq( 'An installation goes on when a plugin refuses the note of the document, and logs it', $logged( static fn () => $as_managed( static fn () => $with_build( $with_text, $installs ) ), $of_faq ), array( false, true ) );
eq( 'The entry has the note', unserialize( (string) wp_load_alloptions()[ $of_faq ] )['published'] ?? null, true );
$waits_for = 'sp_tsx_note_' . substr( hash( 'sha256', $of_faq ), 0, 32 );
$with_build( $with_text, $installs );
eq( 'Visits try it again only after a while', $logged( static fn () => $with_build( $with_text, $installs ), $of_faq ), array( false, false ) );
delete_transient( $waits_for );
remove_filter( 'update_post_metadata', $no_meta, 10 );
// Prebuilt pages that can't be deleted keep the note from being written, so that is no installation.
$put_raw( $healthy, $of_faq );
$forget_all();
$closed = ( new ReflectionMethod( \SpacePress\Render\Prebuilt::class, 'root' ) )->invoke( null ) . '/0123456789abcdef/closed';
wp_mkdir_p( $closed );
chmod( $closed, 0000 );
clearstatcache();
try {
	// Root reads every directory.
	if ( ! is_readable( $closed ) ) {
		eq( 'An installation fails when a directory of prebuilt pages cannot be read', str_contains( (string) $as_managed( static fn () => $with_build( $with_text, $installs ) ), $closed ), true );
	}
} finally {
	chmod( $closed, 0700 );
}
eq( 'And writes both notes once it can', array( $as_managed( static fn () => $with_build( $with_text, $installs ) ), get_post_meta( $entry['post'], '_sp_tsx_published', true ), is_dir( $closed ) ), array( true, $entry['save'], false ) );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
// Any save is noted as it is, and a document of another page is left to that page.
foreach ( array( 'with a backslash' => array( 'save' => 'a\\b' ), 'without a save' => array( 'save' => '' ), 'of a revision' => array( 'post' => _wp_put_post_revision( $entry['post'] ) ), 'of another page' => array( 'post' => $home ) ) as $how => $part ) {
	$put_raw( serialize( $part + $entry ), $of_faq );
	eq( "An installation notes an entry $how", $as_managed( static fn () => $with_build( $with_text, $installs ) ), true );
	eq( "And no document says something else: $how", array( get_post_meta( $entry['post'], '_sp_tsx_published' ), get_post_meta( $home, '_sp_tsx_published' ) ), array( 'with a backslash' === $how ? array( 'a\\b' ) : array(), array() ) );
	delete_post_meta( $entry['post'], '_sp_tsx_published' );
}
// Another request can write the note of the entry just before this one does, and end there.
$put_raw( $healthy, $of_faq );
$by_another = static function ( string $query ) use ( &$by_another, $of_faq, $entry ): string {
	if ( str_starts_with( $query, 'UPDATE' ) && str_contains( $query, $of_faq ) ) {
		remove_filter( 'query', $by_another );
		$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->options, array( 'option_value' => serialize( array( 'published' => true ) + $entry + array( 'by' => 'another' ) ) ), array( 'option_name' => $of_faq ) );
	}
	return $query;
};
add_filter( 'query', $by_another );
$with_build( $with_text, $installs );
eq( 'The document is noted when another request noted the entry meanwhile', array( unserialize( (string) wp_load_alloptions()[ $of_faq ] )['by'] ?? null, get_post_meta( $entry['post'], '_sp_tsx_published', true ) ), array( 'another', $entry['save'] ) );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
// A stale cache may say that the document has the note.
$put_raw( $healthy, $of_faq );
update_post_meta( $entry['post'], '_sp_tsx_published', $entry['save'] );
get_post_meta( $entry['post'], '_sp_tsx_published', true );
$GLOBALS['wpdb']->delete( $GLOBALS['wpdb']->postmeta, array( 'post_id' => $entry['post'], 'meta_key' => '_sp_tsx_published' ) );
eq( 'The database is asked, not the cache', array( $as_managed( static fn () => $with_build( $with_text, $installs ) ), (int) $GLOBALS['wpdb']->get_var( $GLOBALS['wpdb']->prepare( "SELECT COUNT(*) FROM {$GLOBALS['wpdb']->postmeta} WHERE post_id = %d AND meta_key = '_sp_tsx_published'", $entry['post'] ) ) ), array( true, 1 ) );
// WordPress reads the first of several notes, as an earlier runtime does.
delete_post_meta( $entry['post'], '_sp_tsx_published' );
add_post_meta( $entry['post'], '_sp_tsx_published', $entry['save'] );
add_post_meta( $entry['post'], '_sp_tsx_published', 'a later one' );
$put_raw( serialize( array( 'published' => true ) + $entry ), $of_faq );
eq( 'The first note of a document counts', $with_build( $with_text, static fn (): bool => EditableTsx::installed() ), true );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
// Not every tool that deletes a document takes its meta along.
$left = $twin();
$GLOBALS['wpdb']->delete( $GLOBALS['wpdb']->posts, array( 'ID' => $left ) );
clean_post_cache( $left );
$put_raw( serialize( array( 'published' => true, 'post' => $left ) + $entry ), $of_faq );
eq( 'Nothing is to do for a document whose meta is all that is left', array( get_post_meta( $left, '_sp_tsx_route', true ), $with_build( $with_text, static fn (): bool => EditableTsx::installed() ) ), array( $of_page, true ) );
$GLOBALS['wpdb']->delete( $GLOBALS['wpdb']->postmeta, array( 'post_id' => $left ) );
$put_raw( serialize( array( 'published' => true ) + $entry ), $of_faq );
update_post_meta( $entry['post'], '_sp_tsx_published', $entry['save'] );
// However many pages say so, one query asks their documents.
$many_pages = $with_text;
$many_keys  = array();
foreach ( range( 1, 8 ) as $number ) {
	$many_pages[ "many-$number" ] = $with_text[ $of_page ];
	$many_keys[ $number ]         = ( new ReflectionMethod( EditableTsx::class, 'option' ) )->invoke( $self, "many-$number" );
	$document                     = wp_insert_post( array( 'post_type' => 'sp_tsx_page', 'post_status' => 'private', 'post_title' => 'Many' ) );
	update_post_meta( $document, '_sp_tsx_route', "many-$number" );
	update_post_meta( $document, '_sp_tsx_published', $entry['save'] );
	add_option( $many_keys[ $number ], array( 'published' => true, 'post' => $document ) + $entry, '', true );
}
wp_load_alloptions();
$before_many = $GLOBALS['wpdb']->num_queries;
eq( 'Nothing is to do for many pages that are noted', array( $with_build( $many_pages, static fn (): bool => EditableTsx::installed() ), $GLOBALS['wpdb']->num_queries - $before_many ), array( true, 1 ) );
foreach ( $many_keys as $key ) {
	wp_delete_post( get_option( $key )['post'], true );
	delete_option( $key );
}
delete_post_meta( $entry['post'], '_sp_tsx_published' );
$put_raw( serialize( array( 'published' => true, 'post' => 99999999 ) + $entry ), $of_faq );
eq( 'Nothing is to do for a document that is gone', $with_build( $with_text, static fn (): bool => EditableTsx::installed() ), true );
// A process that died can have left the lock of the page, and visits run this.
$put_raw( $healthy, $of_faq );
$began = microtime( true );
\SpacePress\Wp\Migrator::locked( new \SpacePress\Wp\Connection( $GLOBALS['wpdb'] ), $of_faq, static fn () => $with_build( $with_text, static fn () => EditableTsx::install() ) );
check( 'The note waits for no lock of ours', microtime( true ) - $began < 10 && true === ( unserialize( $stored() )['published'] ?? null ), $stored() );
// Nor may a visit fail when the database refuses it.
$put_raw( $healthy, $of_faq );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
$tried   = 0;
$refuse  = static function ( string $query ) use ( $is_note, &$tried ): string {
	$tried += $is_note( $query ) ? 1 : 0;
	return $is_note( $query ) ? 'UPDATE no_such_table SET a = 1' : $query;
};
$waits   = 'sp_tsx_note_' . substr( hash( 'sha256', $of_faq ), 0, 32 );
$for     = null;
$seconds = static function ( int $time ) use ( &$for ): int {
	return $for = $time;
};
// An expiry in the table can be moved to the past.
$cached = wp_using_ext_object_cache( false );
add_filter( "expiration_of_transient_$waits", $seconds );
add_filter( 'query', $refuse );
$quiet = $GLOBALS['wpdb']->suppress_errors( true );
$done  = $logged( static fn () => $with_build( $with_text, static function (): bool { EditableTsx::install(); return EditableTsx::installed(); } ), $of_faq );
eq( 'A refused note is logged and still to do', array( $done, $stored() ), array( array( false, true ), $healthy ) );
eq( 'And the build that serves the site keeps the edits, as its document does not say so either', array( get_post_meta( $entry['post'], '_sp_tsx_published' ), $in_sync() ), array( array(), $entry['overrides'] ) );
$forgotten = get_option( 'sp_prebuilt_forgotten' );
eq( 'The next visits do not try it again at once', array( $logged( static fn () => $with_build( $with_text, static function (): bool { EditableTsx::install(); return EditableTsx::installed(); } ), $of_faq ), $tried, get_option( 'sp_prebuilt_forgotten' ) ), array( array( false, false ), 1, $forgotten ) );
$GLOBALS['wpdb']->suppress_errors( $quiet );
remove_filter( 'query', $refuse );
eq( 'For five minutes', array( get_transient( $waits ), $for ), array( 1, 300 ) );
remove_filter( "expiration_of_transient_$waits", $seconds );
update_option( "_transient_timeout_$waits", time() - 1 );
eq( 'A visit after that notes it', array( $with_build( $with_text, static function (): bool { EditableTsx::install(); return EditableTsx::installed(); } ), unserialize( $stored() )['published'] ?? null, get_post_meta( $entry['post'], '_sp_tsx_published', true ) ), array( true, true, $entry['save'] ) );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
// Each part of the note can fail, and none of it is then taken for done.
$is_mark = static fn ( string $query ): bool => 1 === preg_match( '/^(INSERT|UPDATE)\b.*postmeta/s', $query ) && str_contains( $query, '_sp_tsx_published' );
$is_look = static fn ( string $query ): bool => str_starts_with( $query, 'SELECT option_value, ' );
$managed = new ReflectionProperty( \SpacePress\Wp\Runtime::class, 'managed' );
$steps   = array(
	'the option cannot be read'    => array( $is_look, null ),
	'the option is refused'        => array( $is_note, null ),
	'the document is refused'      => array( $is_mark, true ),
	'the database goes away'       => array(
		static function ( string $query ) use ( $is_note, $is_look, &$gone_away ): bool {
			$gone_away = $gone_away || $is_note( $query );
			return $gone_away && ( $is_note( $query ) || $is_look( $query ) );
		},
		null,
	),
);
$gone_away = false;
$quiet = $GLOBALS['wpdb']->suppress_errors( true );
foreach ( $steps as $how => list( $is_step, $noted ) ) {
	$break = static fn ( string $query ): string => $is_step( $query ) ? 'UPDATE no_such_table SET a = 1' : $query;
	$put_raw( $healthy, $of_faq );
	add_filter( 'query', $break );
	eq( "A visit goes on when $how, and the log says so", $logged( static fn () => $with_build( $with_text, $installs ), $of_faq ), array( false, true ) );
	eq( "What the option says when $how", unserialize( $stored() )['published'] ?? null, $noted );
	eq( "The document says nothing when $how", get_post_meta( $entry['post'], '_sp_tsx_published' ), array() );
	// The marker of that visit is still there, and an installation may not end with less than the whole note.
	$managed->setValue( null, true );
	$thrown = null;
	try {
		$with_build( $with_text, static fn () => EditableTsx::install() );
	} catch ( \Throwable $error ) {
		$thrown = $error->getMessage();
	} finally {
		$managed->setValue( null, false );
	}
	check( "An installation of a managed build fails when $how", str_contains( (string) $thrown, $of_faq ), $thrown );
	remove_filter( 'query', $break );
	$forget_all();
	$managed->setValue( null, true );
	try {
		eq( "And waits for no visit after that: $how", array( $with_build( $with_text, $installs ), get_post_meta( $entry['post'], '_sp_tsx_published', true ) ), array( true, $entry['save'] ) );
	} finally {
		$managed->setValue( null, false );
	}
	delete_transient( $waits );
	delete_post_meta( $entry['post'], '_sp_tsx_published' );
}
$GLOBALS['wpdb']->suppress_errors( $quiet );
// A page that is rendered while the note is written reads the entry without it, so the builds are forgotten before too.
$at_note  = null;
$watching = static function ( string $query ) use ( $is_note, &$at_note ): string {
	$at_note = $is_note( $query ) ? get_option( 'sp_prebuilt_forgotten' ) : $at_note;
	return $query;
};
$put_raw( $healthy, $of_faq );
$forgotten = get_option( 'sp_prebuilt_forgotten' );
add_filter( 'query', $watching );
$with_build( $with_text, $installs );
remove_filter( 'query', $watching );
check( 'Rendered pages are forgotten before the note and after it', null !== $at_note && 3 === count( array_unique( array( $forgotten, $at_note, get_option( 'sp_prebuilt_forgotten' ) ) ) ), array( $forgotten, $at_note, get_option( 'sp_prebuilt_forgotten' ) ) );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
// The database limits the size of a statement, so the note may not send the text more than once.
$sizes = array();
$sized = static function ( string $query ) use ( $is_note, &$sizes ): string {
	if ( $is_note( $query ) ) {
		$sizes[] = strlen( $query );
	}
	return $query;
};
$long = array( 'overrides' => array( $first => str_repeat( 'x', 100000 ) ) + $entry['overrides'] ) + $entry;
$put_raw( serialize( $long ), $of_faq );
add_filter( 'query', $sized );
$mark->invoke( $self, $of_page, $long );
remove_filter( 'query', $sized );
eq( 'A long text is noted in one statement of about its size', array( unserialize( $stored() )['published'] ?? null, count( $sizes ), max( $sizes ) < 110000 ), array( true, 1, true ) );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
// A database that changes nothing and reports no error has not noted it.
$idle = static fn ( string $query ): string => $is_note( $query ) ? str_replace( 'WHERE', 'WHERE 1 = 0 AND', $query ) : $query;
$put_raw( $healthy, $of_faq );
add_filter( 'query', $idle );
eq( 'Nothing written is a refused note too', $logged( static fn () => $with_build( $with_text, static function (): bool { EditableTsx::install(); return EditableTsx::installed(); } ), $of_faq ), array( false, true ) );
remove_filter( 'query', $idle );
delete_transient( $waits );
wp_using_ext_object_cache( $cached );
// Someone can delete such a document in a transaction of their own. On MariaDB a write to an option that
// changed since it began would end theirs, so the note waits for the end of the request.
$id = $twin();
$put_raw( serialize( array( 'post' => $id ) + $entry ), $of_faq );
update_post_meta( $id, '_sp_tsx_published', $entry['save'] );
$sizes = array();
add_filter( 'query', $sized );
$request(
	static function () use ( $id, &$sizes ): void {
		$GLOBALS['wpdb']->query( 'START TRANSACTION' );
		$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->options, array( 'option_value' => 'Not to be kept' ), array( 'option_name' => 'blogdescription' ) );
		wp_delete_post( $id, true );
		$GLOBALS['wpdb']->query( 'ROLLBACK' );
		eq( 'Nothing of ours is written in it', $sizes, array() );
		wp_cache_flush();
	}
);
remove_filter( 'query', $sized );
$forget_all();
eq( 'It takes back what it did, and the note is as true as before', array( get_option( 'blogdescription' ) === 'Not to be kept', get_post( $id )?->ID, get_option( $of_faq )['published'] ?? null ), array( false, $id, true ) );
add_filter( 'query', $refuse );
$quiet = $GLOBALS['wpdb']->suppress_errors( true );
$other = $twin();
$put_raw( serialize( array( 'post' => $other ) + $entry ), $of_faq );
update_post_meta( $other, '_sp_tsx_published', $entry['save'] );
eq( 'A refused note does not stop the deletion, and is logged', $logged( static fn () => $request( static fn () => wp_delete_post( $other, true ) ) instanceof WP_Post && null === get_post( $other ), $of_faq ), array( true, true ) );
$GLOBALS['wpdb']->suppress_errors( $quiet );
remove_filter( 'query', $refuse );
// Another document of the same page says nothing about the one that the entry names.
$other = $twin();
$put_raw( $healthy, $of_faq );
update_post_meta( $other, '_sp_tsx_published', $entry['save'] );
update_post_meta( $entry['post'], '_sp_tsx_published', $entry['save'] );
$request( static fn () => wp_delete_post( $other, true ) );
eq( 'Deleting another document of the page notes nothing', $stored(), $healthy );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
$other = $twin();
$put_raw( serialize( array( 'post' => $other ) + $entry ), $of_faq );
update_post_meta( $other, '_sp_tsx_published', $entry['save'] );
$request(
	static function () use ( $other ): void {
		add_action( 'shutdown', static fn () => wp_delete_post( $other, true ), 9999 );
	}
);
eq( 'A deletion at the end of the request is noted too', array( get_post( $other ), unserialize( $stored() )['published'] ?? null ), array( null, true ) );
$put_raw( serialize( array( 'post' => $id ) + $entry ), $of_faq );
$request(
	static function () use ( $id, $newer, $of_faq, $put_raw ): void {
		wp_delete_post( $id, true );
		$put_raw( $newer, $of_faq );
	}
);
eq( 'A save after the deletion is not noted', $stored(), $newer );
$put_raw( $healthy, $of_faq );
$verified = static fn (): bool => ( new ReflectionMethod( \SpacePress\Wp\InstallMarker::class, 'verified' ) )->invoke( null, $site->plugin() );
eq( 'So the install checks run again', $with_build( $with_text, $verified ), false );
eq( 'A later request notes it', $with_build( $with_text, static function (): bool { EditableTsx::install(); return EditableTsx::installed(); } ), true );
eq( 'And they are done', $with_build( $with_text, $verified ), true );
// The note adds to the entry and repairs nothing, or opening the page would lose the document's history.
foreach ( array( 'missing' => array(), 'a number as text' => array( 'post' => (string) $entry['post'] ) ) as $how => $document ) {
	$partly = $document + array_diff_key( $entry, array( 'post' => true ) );
	$put_raw( serialize( $partly ), $of_faq );
	// WordPress takes the ID 0 for its current post, and writes a revision's meta to the post itself.
	$GLOBALS['post'] = get_post( _wp_put_post_revision( $home ) );
	$with_build( $with_text, static fn () => EditableTsx::install() );
	unset( $GLOBALS['post'] );
	eq( "The note leaves the rest of the entry: post $how", unserialize( $stored() ), array( 'published' => true ) + $partly );
	eq( "And marks no other page's document: post $how", get_post_meta( $home, '_sp_tsx_published' ), array() );
	$known = $documents();
	eq( "Opening still refuses: post $how", array( $with_build( $with_text, static fn () => $open_code( '/faq/' ) ), $documents() ), array( 'tsx_edits_unreadable', $known ) );
}
$put_raw( $healthy, $of_faq );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
// On a network, the request can be on another site by the time that the note is written.
require_once ABSPATH . WPINC . '/ms-blogs.php';
$sites    = array();
$which    = static function ( string $query ) use ( $is_note, &$sites ): string {
	if ( $is_note( $query ) ) {
		$sites[] = get_current_blog_id();
	}
	return $query;
};
$own_site = get_current_blog_id();
add_filter( 'query', $which );
try {
	$site->plugin()->connection()->transaction( static function () use ( $with_build, $with_text ): void {
		$with_build( $with_text, static fn () => EditableTsx::install() );
		switch_to_blog( 2 );
	} );
} finally {
	restore_current_blog();
}
delete_post_meta( $entry['post'], '_sp_tsx_published' );
$other = $twin();
$put_raw( serialize( array( 'post' => $other ) + $entry ), $of_faq );
update_post_meta( $other, '_sp_tsx_published', $entry['save'] );
$request(
	static function () use ( $other ): void {
		wp_delete_post( $other, true );
		switch_to_blog( 2 );
	}
);
restore_current_blog();
remove_filter( 'query', $which );
eq( 'Both notes are written on the site of the entry', $sites, array( $own_site, $own_site ) );
$forget_all();
$put_raw( $healthy, $of_faq );
// The note goes with a transaction that fails.
try {
	$site->plugin()->connection()->transaction( static function () use ( $with_build, $with_text ): void {
		$with_build( $with_text, static fn () => EditableTsx::install() );
		throw new RuntimeException( 'Stop' );
	} );
} catch ( RuntimeException ) {
}
eq( 'A transaction that fails takes the note back, in the cache too', array( $stored(), wp_load_alloptions()[ $of_faq ] ), array( $healthy, $healthy ) );
// Only `true` says so.
$put_raw( serialize( $entry + array( 'published' => 'no' ) ), $of_faq );
eq( 'Another value does not', $in_sync(), $entry['overrides'] );
$with_build( $with_text, static fn () => EditableTsx::install() );
eq( 'And the build replaces it', unserialize( (string) wp_load_alloptions()[ $of_faq ] )['published'], true );
delete_post_meta( $entry['post'], '_sp_tsx_published' );
// Nothing waits in these, so nothing can be lost.
foreach ( array( 'no edits' => array( 'overrides' => array() ), 'published edits' => array( 'published' => true ) ) as $what => $part ) {
	$put_raw( serialize( $part + array_diff_key( $entry, array( 'save' => true ) ) ), $of_faq );
	eq( "Sync goes on past a damaged entry with $what", $in_sync(), null );
}
// Who may not open the page is not told about its edits, whatever state they are in.
$put_raw( substr( $healthy, 0, -20 ), $of_faq );
eq( 'An administrator is told', $sync_error( $built[ $of_page ]['file'] ), array( 409, 'tsx_edits_unreadable', true ) );
foreach ( array( '/faq/', '/two/' ) as $path ) {
	$key     = 'sp_words_tsx_' . hash( 'sha256', $route( $path ) );
	$put_raw( $healthy, $of_faq );
	$raw     = (string) wp_load_alloptions()[ $key ];
	$id      = unserialize( $raw )['post'];
	$copy    = $read( $id );
	$put_raw( substr( $raw, 0, -20 ), $key );
	eq( "Saving $path is refused as an old copy when its edits were cut off", $page_save( $id, $copy, array() )->get_status(), 409 );
	$put_raw( $raw, $key );
}
$without_right = static function ( string $right, callable $then ): mixed {
	$deny = static fn ( array $caps ): array => array( $right => false ) + $caps;
	add_filter( 'user_has_cap', $deny, PHP_INT_MAX );
	try {
		return $then();
	} finally {
		remove_filter( 'user_has_cap', $deny, PHP_INT_MAX );
	}
};
foreach ( array( 'edit_others_pages', 'edit_private_pages' ) as $right ) {
	$put_raw( substr( $healthy, 0, -20 ), $of_faq );
	eq( "Without $right nobody is told of damaged edits", $without_right( $right, $sync_error ), null );
	$put_raw( serialize( array( 'post' => 0 ) + $entry ), $of_faq );
	eq( "Nor given edits without a document, without $right", $without_right( $right, $in_sync ), null );
}
$put_raw( $healthy, $of_faq );
foreach ( array( '', 'a', 'a:', 'a:4' ) as $cut ) {
	$put_raw( $cut, $of_faq );
	$known = $documents();
	eq( "Edits that were cut down to '$cut' are not left out or replaced", array( $sync_error( $built[ $of_page ]['file'] ), $open_code( '/faq/' ), $stored(), $documents() ), array( array( 409, 'tsx_edits_unreadable', true ), 'tsx_edits_unreadable', $cut, $known ) );
}
$put_raw( $healthy, $of_faq );
// An option of another plugin can begin like ours.
update_option( 'sp_words_tsx_enabled', '', true );
eq( 'An empty option of another plugin does not stop sync', $sync_error(), null );
delete_option( 'sp_words_tsx_enabled' );
// Edits of a file that left the build. The name of the file is stored last, so a cut takes it first.
$of_gone = $option( 'components/away.tsx' );
$gone    = array( 'post' => 0, 'save' => 'x', 'sourceHash' => str_repeat( 'c', 64 ), 'overrides' => array( 'text_1' => 'Left' ), 'file' => 'components/away.tsx' );
add_option( $of_gone, $gone, '', true );
foreach ( array( 'save' => 'components/away.tsx', 'sourceHash' => 'components/away.tsx', 'overrides' => 'components/away.tsx', 'cut' => $of_gone, 'file' => $of_gone ) as $part => $named ) {
	$put_raw( 'cut' === $part ? substr( serialize( $gone ), 0, -20 ) : serialize( 'file' === $part ? array( 'file' => array( 'a' ) ) + $gone : array_diff_key( $gone, array( $part => true ) ) ), $of_gone );
	eq( "Sync stops at the edits of a file that left the build: $part", $logged( static fn () => $sync_error( $named ), $of_gone ), array( array( 409, 'tsx_edits_unreadable', true ), true ) );
	// An earlier CLI gets the pages first, and then hears why it stops.
	$first = EditableTsx::changes( 0, false, 50, false );
	check( "An earlier CLI still gets the pages: $part", in_array( $of_page, array_column( $first['records'], 'route' ), true ) && null !== $first['next'], $first );
}
$put_raw( serialize( array( 'published' => true, 'file' => array( 'a' ) ) + $gone ), $of_gone );
eq( 'But not when a build published them', $sync_error(), null );
delete_option( $of_gone );
// The same for a damaged file that the build has, before any other file stops it.
$put_raw( substr( $whole, 0, -20 ) );
$first = $with_build( $built, static fn (): array => EditableTsx::changes( 0, false, 50, false ), array( $story => ( new ReflectionProperty( EditableTsx::class, 'files' ) )->getValue( $self )[ $story ] ) );
check( 'An earlier CLI gets the pages before a damaged file too', in_array( $of_page, array_column( $first['records'], 'route' ), true ) && count( $built ) === $first['next'], $first );
$put_raw( $whole );
// After a change of the code, a shared text that cannot name its record would get a second one, and lose its history.
$of_hero = $option( $hero );
$healthy = (string) wp_load_alloptions()[ $of_hero ];
$damaged = serialize( array( 'record' => 'none', 'sourceHash' => str_repeat( 'd', 64 ), 'overrides' => array() ) + unserialize( $healthy ) );
$known   = $documents();
$put_raw( $damaged, $of_hero );
eq( 'Opening a page refuses when a shared text does not name its record', $logged( static fn () => $open_code( '/' ), $of_hero ), array( 'tsx_edits_unreadable', true ) );
eq( 'And adds none', array( (string) $GLOBALS['wpdb']->get_var( $GLOBALS['wpdb']->prepare( "SELECT option_value FROM {$GLOBALS['wpdb']->options} WHERE option_name = %s", $of_hero ) ), $documents() ), array( $damaged, $known ) );
$put_raw( $healthy, $of_hero );
ini_set( 'error_log', $log );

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

// After a rollback two edits of a file can wait. Either can hold a text that this account is not shown.
$site->actAs( 'admin' );
$kept_entry = get_option( $option( $story ) );
$both_edits = array(
	'post'       => $kept_entry['post'],
	'file'       => $story,
	'sourceHash' => $app['editableTsxFiles'][ $story ]['sourceHash'],
);
$two_edits  = static function ( array $first_edit, array $second_edit ) use ( $self, $option, $story, $both_edits, $forget_all, $editor, $site ): mixed {
	$older = array( 'save' => 'older', 'overrides' => $first_edit ) + $both_edits;
	update_option( $option( $story ), array( 'save' => 'later', 'sourceHash' => str_repeat( '8', 64 ), 'overrides' => $second_edit, 'before' => $older ) + $both_edits, true );
	$forget_all();
	$list = new ReflectionProperty( EditableTsx::class, 'in_code' );
	wp_set_current_user( $editor );
	try {
		$list->setValue( null, array() );
		return array_map( static fn ( array $record ): array => (array) $record['overrides'], ( new ReflectionMethod( EditableTsx::class, 'component_changes' ) )->invoke( $self, $story, false ) );
	} catch ( \SpacePress\HttpError $error ) {
		return $error->errorCode;
	} finally {
		$list->setValue( null, false );
		$site->actAs( 'admin' );
	}
};
eq( 'While edits of other code wait, an editor is sent to an administrator', $two_edits( array( 'heading_1' => 'Story one' ), array( 'heading_1' => 'Story two' ) ), 'component_text_hidden' );
eq( 'Also when the first of two edits has a text they are not shown', $two_edits( array( 'text_1' => 'Story staff secret' ), array( 'heading_1' => 'Story two' ) ), 'component_text_hidden' );
eq( 'And when the second has', $two_edits( array( 'heading_1' => 'Story one' ), array( 'text_1' => 'Story staff secret' ) ), 'component_text_hidden' );
update_option( $option( $story ), $kept_entry, true );
$forget_all();

// A host that keeps versions gives each one a list of the edits that its code has. One that is rolled
// back or never goes live takes its answer along, and the database says nothing about it.
$site->actAs( 'admin' );
$list_of  = new ReflectionProperty( EditableTsx::class, 'in_code' );
$files_of = new ReflectionProperty( EditableTsx::class, 'files' );
$built    = $pages_of->getValue( $self );
$at_first = $files_of->getValue( $self );
$of_qa    = $option( $q );
foreach ( array( 'a page' => array( $of_page, $of_faq, 'heading_1' ), 'a component file' => array( "file:$q", $of_qa, $name( $q, 'heading_1' ) ) ) as $what => [ $owner, $key, $attribute ] ) {
	delete_option( $of_faq );
	delete_option( $of_qa );
	$forget_all();
	$in_file = 'a page' !== $what;
	$code    = ( $in_file ? $at_first[ $q ] : $built[ $of_page ] )['fields']['heading_1']['default'];
	$source  = static function ( string $letter, string $text ) use ( $in_file, $built, $at_first, $of_page, $q ): array {
		$pages = $built;
		$files = $at_first;
		$spec  = $in_file ? $files[ $q ] : $pages[ $of_page ];
		$spec['fields']['heading_1']['default'] = $text;
		$spec['sourceHash']                     = str_repeat( $letter, 64 );
		$in_file ? $files[ $q ]                 = $spec : $pages[ $of_page ] = $spec;
		return array( $pages, $files, $text );
	};
	/** Runs this in a version: its code, and its list. */
	$in_version = static function ( array $version, callable $then ) use ( $with_build, $list_of ): mixed {
		$list_of->setValue( null, null === $version[1] ? false : array_fill_keys( $version[1], true ) );
		$running = new ReflectionProperty( EditableTsx::class, 'instance' );
		$as_was  = $GLOBALS['wp_filter'];
		try {
			return $with_build(
				$version[0][0],
				static function () use ( $then, $running, $as_was ): mixed {
					// A save goes through the hooks, which have the version that this process started with.
					foreach ( $as_was as $hook => $filters ) {
						$GLOBALS['wp_filter'][ $hook ] = clone $filters;
						foreach ( $filters->callbacks as $priority => $callbacks ) {
							foreach ( $callbacks as $id => $callback ) {
								if ( is_array( $callback['function'] ) && $callback['function'][0] instanceof EditableTsx ) {
									$GLOBALS['wp_filter'][ $hook ]->callbacks[ $priority ][ $id ]['function'][0] = $running->getValue();
								}
							}
						}
					}
					return $then();
				},
				$version[0][1]
			);
		} finally {
			$GLOBALS['wp_filter'] = $as_was;
			$list_of->setValue( null, false );
			wp_cache_flush();
		}
	};
	$install = static function ( array $code, array $before ) use ( $in_version, $forget_all ): array {
		$forget_all();
		$list = $in_version( array( $code, array() ), static function () use ( $before ): array {
			$list = EditableTsx::list_edits( $before );
			EditableTsx::install();
			return EditableTsx::installed() ? $list : array( 'still something to do' );
		} );
		return array( $code, $list );
	};
	$shows = static fn ( array $version ): string => $in_version( $version, static fn (): string => EditableTsx::text( $owner, 'heading_1', $version[0][2] ) );
	$waits = static fn ( array $version ): ?string => $in_version( $version, static function () use ( $in_file, $q, $of_page ): ?string {
		foreach ( EditableTsx::changes()['records'] as $change ) {
			if ( $in_file ? $q === ( $change['file'] ?? null ) && 'tsx-file' === $change['kind'] : $of_page === ( $change['route'] ?? null ) ) {
				return ( (array) $change['overrides'] )['heading_1'] ?? null;
			}
		}
		return null;
	} );
	$edits = static fn ( array $version, string $text ): int => $in_version( $version, static function () use ( $open, $page_save, $read, $attribute, $text ): int {
		$id = $open( '/faq/' );
		return $page_save( $id, $read( $id ), array( $attribute => $text ) )->get_status();
	} );
	$opens  = static fn ( array $version ): mixed => $in_version( $version, static fn (): mixed => $open_code( '/faq/' ) );
	$notes  = static function () use ( $key ): array {
		$entry = get_option( $key );
		$wpdb  = $GLOBALS['wpdb'];
		return array( $entry['published'] ?? null, (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$wpdb->postmeta} WHERE meta_key = '_sp_tsx_published' AND post_id = %d AND meta_value = %s", $entry['post'], $entry['save'] ) ) );
	};
	$folder = static fn ( array $version ): string => $in_version( $version, static fn (): string => ( new ReflectionMethod( \SpacePress\Render\Prebuilt::class, 'build_id' ) )->invoke( null ) );

	$one = $install( $source( '1', $code ), array() );
	eq( "An editor changes $what", array( $one[1], $edits( $one, 'First edit' ), $shows( $one ) ), array( array(), 200, 'First edit' ) );
	$first = get_option( $key )['save'];
	$two   = $install( $source( '2', 'First edit' ), $one[1] );
	eq( "The next version has the edit of $what in its code, and its list says so", array( $two[1], $shows( $two ), $waits( $two ) ), array( array( $first ), 'First edit', null ) );
	eq( "While the version before shows and syncs it: $what", array( $shows( $one ), $waits( $one ) ), array( 'First edit', 'First edit' ) );
	eq( "The database has no note about $what", $notes(), array( null, 0 ) );
	$three = $install( $source( '1', $code ), $two[1] );
	eq( "Code that takes the edit of $what back is meant", array( $three[1], $shows( $three ), $waits( $three ) ), array( array( $first ), $code, null ) );
	$again = $install( $source( '1', $code ), $one[1] );
	eq( "The first version installed again shows the edit of $what", array( $again[1], $shows( $again ) ), array( array(), 'First edit' ) );
	check( "Two versions with the same files and another list share no prebuilt pages: $what", $folder( $one ) === $folder( $again ) && $folder( $one ) !== $folder( $three ) );
	eq( "A list only has saves that the database has: $what", $install( $source( '4', 'Other code' ), array( 'gone', $first ) )[1], array( $first ) );

	// Somebody uses the editor before the rollback. The entry then keeps the edit before.
	check( "The editor opens $what on the next version", is_int( $opens( $two ) ) );
	eq( "Which leaves the edit of $what to the version before", array( $shows( $two ), $waits( $two ), $shows( $one ), $waits( $one ) ), array( 'First edit', null, 'First edit', 'First edit' ) );
	check( "There the editor opens $what too", is_int( $opens( $one ) ) );
	eq( "With the edit of $what, under the same save", array( $shows( $one ), get_option( $key )['save'], $waits( $two ) ), array( 'First edit', $first, null ) );
	eq( "An editor changes $what on the next version", array( $edits( $two, 'Second edit' ), $shows( $two ), $shows( $one ) ), array( 200, 'Second edit', 'First edit' ) );
	eq( "The version before syncs the edit of $what that visitors see, and keeps the later one from being replaced", array( $waits( $one ), $in_file ? $in_version( $one, static fn (): bool => ( new ReflectionMethod( EditableTsx::class, 'held' ) )->invoke( ( new ReflectionProperty( EditableTsx::class, 'instance' ) )->getValue(), $q ) ) : $opens( $one ) ), array( 'First edit', $in_file ? true : 'source_conflict' ) );
	$second = get_option( $key )['save'];
	$five   = $install( $source( '5', 'Second edit' ), $two[1] );
	eq( "A version with the later edit of $what lists both", array( array_diff( array( $first, $second ), $five[1] ), $shows( $five ) ), array( array(), 'Second edit' ) );

	$synced = $install( $source( '6', 'First edit' ), $one[1] );
	eq( "After that sync the later edit of $what comes next, and nobody can replace it before", array( $shows( $synced ), $waits( $synced ), $in_file || 'source_conflict' === $opens( $synced ) ), array( 'First edit', 'Second edit', true ) );
	$synced = $install( $source( '7', 'Second edit' ), $synced[1] );
	eq( "And then nothing of $what waits", array( $shows( $synced ), $waits( $synced ), is_int( $opens( $synced ) ) ), array( 'Second edit', null, true ) );

	// An edit of one text, and after the next version an edit of another. Going back leaves the first one live.
	$spec   = ( $in_file ? $at_first[ $q ] : $built[ $of_page ] )['fields'];
	$second = array_values( array_diff( array_keys( $spec ), array( 'heading_1' ) ) )[0];
	$own    = array( 'heading_1' => $attribute, $second => $in_file ? $name( $q, $second ) : $second );
	$with   = static function ( string $letter, array $texts ) use ( $source, $code, $in_file, $of_page, $q ): array {
		$made = $source( $letter, $texts['heading_1'] ?? $code );
		foreach ( $texts as $field => $text ) {
			$made[ $in_file ? 1 : 0 ][ $in_file ? $q : $of_page ]['fields'][ $field ]['default'] = $text;
		}
		return $made;
	};
	$writes = static fn ( array $version, string $field, string $text ): int => $in_version( $version, static function () use ( $open, $page_save, $read, $own, $field, $text ): int {
		$id = $open( '/faq/' );
		return $page_save( $id, $read( $id ), array( $own[ $field ] => $text ) )->get_status();
	} );
	$texts  = static fn ( array $version ): array => $in_version( $version, static fn (): array => array_map( static fn ( string $field ): string => EditableTsx::text( $owner, $field, $version[0][ $in_file ? 1 : 0 ][ $in_file ? $q : $of_page ]['fields'][ $field ]['default'] ), array( 'heading_1', $second ) ) );
	$listed = static fn ( array $version ): array => $in_version( $version, static function () use ( $in_file, $q, $of_page ): array {
		$out = array();
		foreach ( EditableTsx::changes()['records'] as $change ) {
			if ( $in_file ? $q === ( $change['file'] ?? null ) && 'tsx-file' === $change['kind'] : $of_page === ( $change['route'] ?? null ) ) {
				$out[] = array( $change['base'][0], (array) $change['overrides'] );
			}
		}
		return $out;
	} );
	$held   = static fn ( array $version ): bool => $in_file ? $in_version( $version, static fn (): bool => ( new ReflectionMethod( EditableTsx::class, 'held' ) )->invoke( ( new ReflectionProperty( EditableTsx::class, 'instance' ) )->getValue(), $q ) ) : 'source_conflict' === $opens( $version );
	delete_option( $key );
	$one = $install( $with( '1', array() ), array() );
	eq( "An editor changes one text of $what", $writes( $one, 'heading_1', 'First text' ), 200 );
	$first = get_option( $key )['save'];
	$two   = $install( $with( '2', array( 'heading_1' => 'First text' ) ), $one[1] );
	eq( "And another one after the next version: $what", array( $writes( $two, $second, 'Other text' ), $texts( $two ), $listed( $two ) ), array( 200, array( 'First text', 'Other text' ), array( array( '2', array( $second => 'Other text' ) ) ) ) );
	eq( "The version before shows the first edit of $what", $texts( $one )[0], 'First text' );
	eq( "And a sync gets both, each with the code it was made to: $what", $listed( $one ), array( array( '1', array( 'heading_1' => 'First text' ) ), array( '2', array( $second => 'Other text' ) ) ) );
	if ( ! $in_file ) {
		$first_part = $in_version( $one, static fn (): array => EditableTsx::changes( 0, false, 50, false ) );
		eq( 'An earlier CLI gets the pages before one with two records', array_intersect( array( $of_page ), array_column( $first_part['records'], 'route' ) ), array() );
		try {
			$in_version( $one, static fn (): array => EditableTsx::changes( $first_part['next'], false, 50, false ) );
			check( 'An earlier CLI is stopped at a page with two records', false );
		} catch ( \SpacePress\HttpError $error ) {
			eq( 'An earlier CLI is stopped at a page with two records', $error->errorCode, 'tsx_sync_required' );
		}
	}
	$part = $install( $with( '3', array( $second => 'Other text' ) ), $one[1] );
	eq( "Code with only the later edit of $what leaves the first one to a sync, and nobody replaces it", array( $listed( $part ), $held( $part ) ), array( array( array( '1', array( 'heading_1' => 'First text' ) ) ), true ) );
	$both = $install( $with( '4', array( 'heading_1' => 'First text', $second => 'Other text' ) ), $one[1] );
	eq( "Code with both has nothing to sync: $what", array( $listed( $both ), $held( $both ), count( $both[1] ), $texts( $both ) ), array( array(), false, 2, array( 'First text', 'Other text' ) ) );
	eq( "A build that has the first edit of $what in its list and other code does not show it", $texts( array( $with( '1', array() ), array( $first ) ) )[0], $code );
	// Edits of the same code take the place of all edits before them.
	delete_option( $key );
	$edits( $one, 'Before' );
	$opens( $two );
	$opens( $one );
	eq( "Edits taken over and changed again replace the ones before: $what", array( $edits( $one, 'After' ), $shows( $one ), $listed( $one ), isset( get_option( $key )['before'] ) ), array( 200, 'After', array( array( '1', array( 'heading_1' => 'After' ) ) ), false ) );
	if ( ! $in_file ) {
		// A request on the next version can stop after it wrote the document. Its entry was never stored.
		$as_was = get_option( $key );
		$next   = $install( $with( '2', array( 'heading_1' => 'After' ) ), $one[1] );
		$opens( $next );
		update_option( $key, $as_was, true );
		check( 'The document has the other version', str_contains( get_post( $as_was['post'] )->post_content, str_repeat( '2', 64 ) ) );
		eq( 'The page opens and saves all the same', array( $opens( $one ), $shows( $one ), get_option( $key )['save'], $edits( $one, 'Saved again' ), $shows( $one ) ), array( $as_was['post'], 'After', $as_was['save'], 200, 'Saved again' ) );
	}

	// An editor puts back the text that the first version has in its code.
	$start = static function ( array $texts ) use ( &$one, &$two, $key, $install, $with, $writes ): void {
		delete_option( $key );
		$one = $install( $with( '1', array() ), array() );
		foreach ( $texts as $field => $text ) {
			$writes( $one, $field, $text );
		}
		$two = $install( $with( '2', $texts ), $one[1] );
	};
	$start( array( 'heading_1' => 'First text' ) );
	eq( "An editor puts the first text of $what back", array( $writes( $two, 'heading_1', $code ), $texts( $two )[0] ), array( 200, $code ) );
	$again = $install( $with( '1', array() ), $one[1] );
	eq( "The first version has that text in its code, so nothing waits: $what", array( $texts( $one )[0], $listed( $one ), $held( $one ) ), array( $code, array(), false ) );
	eq( "Nor when it is installed again: $what", array( $texts( $again )[0], $listed( $again ), $held( $again ) ), array( $code, array(), false ) );
	$next = $install( $with( '5', array( $second => 'Something else' ) ), $one[1] );
	eq( "And the version after it shows the same: $what", array( $texts( $next ), $listed( $next ) ), array( array( $code, 'Something else' ), array() ) );
	check( "The editor opens $what on the first version", is_int( $opens( $one ) ) );
	eq( "Which changes nothing for either version: $what", array( $texts( $one )[0], $texts( $two )[0] ), array( $code, $code ) );
	$start( array( 'heading_1' => 'First text', $second => 'Other text' ) );
	$writes( $two, 'heading_1', $code );
	$again = $install( $with( '1', array() ), $one[1] );
	foreach ( array( 'the first version' => $one, 'the first version installed again' => $again ) as $which => $version ) {
		eq( "With one of two texts of $what put back, the other one is live and listed on $which", array( $texts( $version ), $listed( $version ) ), array( array( $code, 'Other text' ), array( array( '1', array( $second => 'Other text' ) ) ) ) );
	}
	eq( "And can be changed there: $what", array( $writes( $one, $second, 'Changed' ), $texts( $one ) ), array( 200, array( $code, 'Changed' ) ) );

	$start( array( 'heading_1' => 'First text' ) );
	$writes( $two, 'heading_1', $code );
	$writes( $two, $second, 'Other text' );
	$again = $install( $with( '1', array() ), $one[1] );
	foreach ( array( 'the first version' => $one, 'the first version installed again' => $again ) as $which => $version ) {
		eq( "A text of $what put back together with another edit is the code's on $which", array( $texts( $version )[0], array_column( $listed( $version ), 0 ), $held( $version ) ), array( $code, array( '2' ), true ) );
	}

	// The code gets the later edit of one text and not the other text. Then somebody publishes the first code on purpose.
	$start( array( 'heading_1' => 'First text', $second => 'Other text' ) );
	$writes( $two, 'heading_1', 'Later text' );
	$three = $install( $with( '3', array( 'heading_1' => 'Later text' ) ), $one[1] );
	$four  = $install( $with( '1', array() ), $three[1] );
	eq( "Code that takes a later edit of $what back does not bring back the one before it", array( $texts( $four ), $listed( $four ) ), array( array( $code, 'Other text' ), array( array( '1', array( $second => 'Other text' ) ) ) ) );

	// The name of a field counts from the top, so in other code it can be another text.
	$start( array( 'heading_1' => 'First text' ) );
	$moved = $install( $with( '3', array( 'heading_1' => 'New heading', $second => 'First text' ) ), $two[1] );
	eq( "A text under the name of an earlier one is changed: $what", $writes( $moved, 'heading_1', 'New heading, changed' ), 200 );
	eq( "The first version shows and syncs its own edit of $what", array( $texts( $one )[0], $listed( $one ), $held( $one ) ), array( 'First text', array( array( '1', array( 'heading_1' => 'First text' ) ) ), true ) );
	$next = $install( $with( '4', array( 'heading_1' => 'First text' ) ), $one[1] );
	eq( "The other edit waits for the sync after that: $what", array( $texts( $next )[0], $listed( $next ), $held( $next ) ), array( 'First text', array( array( '3', array( 'heading_1' => 'New heading, changed' ) ) ), true ) );
	$again = $install( $with( '3', array( 'heading_1' => 'New heading', $second => 'First text' ) ), $one[1] );
	eq( "A sync gets the edit of $what that visitors see", array( $texts( $again )[0], $listed( $again ) ), array( 'New heading, changed', array( array( '3', array( 'heading_1' => 'New heading, changed' ) ) ) ) );

	// Both texts are edited again in other code. Going back shows both earlier ones, so a sync needs both.
	$start( array( 'heading_1' => 'First text', $second => 'Other text' ) );
	$three = $install( $with( '3', array( 'heading_1' => 'Better', $second => 'Other text' ) ), $two[1] );
	$writes( $three, 'heading_1', 'Best' );
	$writes( $three, $second, 'Another text' );
	$again = $install( $with( '1', array() ), $one[1] );
	foreach ( array( 'the first version' => $one, 'the first version installed again' => $again ) as $which => $version ) {
		eq( "Sync lists every text of $what that visitors see on $which", array( $texts( $version ), array_map( static fn ( array $record ): array => array( $record[0], $record[1]['heading_1'] ?? null, $record[1][ $second ] ?? null ), $listed( $version ) ) ), array( array( 'First text', 'Other text' ), array( array( '1', 'First text', 'Other text' ) ) ) );
	}
	$next = $install( $with( '4', array( 'heading_1' => 'First text', $second => 'Other text' ) ), $one[1] );
	eq( "Published, they stay, and the later edits of $what wait", array( $texts( $next ), array_column( $listed( $next ), 0 ), $held( $next ) ), array( array( 'First text', 'Other text' ), array( '3' ), true ) );

	// The same text is edited on two versions.
	$start( array( 'heading_1' => 'First text' ) );
	$writes( $two, 'heading_1', 'Later text' );
	$again = $install( $with( '1', array() ), $one[1] );
	eq( "The first version installed again shows its own edit of $what, as before", array( $texts( $one )[0], $texts( $again )[0], $again[1] ), array( 'First text', 'First text', array() ) );

	// Another version was opened in between, and there the name was another text.
	$start( array( 'heading_1' => 'First text' ) );
	$moved = $install( $with( '3', array( 'heading_1' => 'New heading', $second => 'First text' ) ), $two[1] );
	$opens( $moved );
	eq( "Where the name is the same text again, putting $what back counts for the first version", array( $writes( $two, 'heading_1', $code ), $texts( $one )[0], $listed( $one ) ), array( 200, $code, array() ) );

	// Somebody only opens the editor, and then the first code is published on purpose.
	$start( array( 'heading_1' => 'First text' ) );
	$opens( $two );
	$three = $install( $with( '1', array() ), $two[1] );
	eq( "Code that takes the edit of $what back is meant, also after the editor was opened", array( $texts( $three )[0], $listed( $three ) ), array( $code, array() ) );

	if ( $in_file ) {
		// The component goes away after the rollback. Both edits are kept for whoever wrote them.
		$start( array( 'heading_1' => 'First text' ) );
		$writes( $two, $second, 'Other text' );
		$bare = array( $built, $at_first );
		unset( $bare[1][ $q ] );
		foreach ( $bare[0] as &$page ) {
			unset( $page['components'][ $q ] );
		}
		unset( $page );
		$late = get_option( $key )['save'];
		eq( 'A sync has both edits of a component that is gone', array_column( $listed( array( $bare, array() ) ), 1 ), array( array( 'heading_1' => 'First text' ), array( $second => 'Other text' ) ) );
		eq( 'But none that its code had', array_column( $listed( array( $bare, array( $late ) ) ), 1 ), array( array( 'heading_1' => 'First text' ) ) );
	}

	// The first version, one with its edit in the code, and one whose code takes the edit back.
	$again = static function () use ( &$one, &$two, &$three, &$first, $key, $install, $source, $code, $edits ): void {
		delete_option( $key );
		$one = $install( $source( '1', $code ), array() );
		$edits( $one, 'First edit' );
		$first = get_option( $key )['save'];
		$two   = $install( $source( '2', 'First edit' ), $one[1] );
		$three = $install( $source( '1', $code ), $two[1] );
	};
	$again();
	eq( "The same text saved again after code took it back is live: $what", array( $edits( $three, 'First edit' ), $shows( $three ) ), array( 200, 'First edit' ) );
	$again();
	check( "The editor opens $what after code took the edit back", is_int( $opens( $three ) ) );
	eq( "And on the first version it has the edit of $what, which can be changed", array( str_contains( (string) $in_version( $one, static fn (): string => (string) wp_json_encode( $read( $open( '/faq/' ) ) ) ), 'First edit' ), $edits( $one, 'Changed' ), $shows( $one ) ), array( true, 200, 'Changed' ) );
	$again();
	eq( "Edits made after code took one back are all there is for that code: $what", array( $writes( $three, $second, 'Other text' ), $texts( $one ), $listed( $one ) ), array( 200, array( $code, 'Other text' ), array( array( '1', array( $second => 'Other text' ) ) ) ) );
	$again();
	$edits( $two, 'Second edit' );
	$five = $install( $source( '5', 'Second edit' ), array() );
	eq( "Code with the later edit of $what settles the one it replaced", in_array( $first, $five[1], true ), true );
	$again();
	check( "Live pages see another version of $what when the list differs", $in_version( $one, static fn (): string => EditableTsx::version() ) !== $in_version( $three, static fn (): string => EditableTsx::version() ) );
	eq( "A text read before the list is written is read again: $what", $in_version( $one, static fn (): array => array( EditableTsx::text( $owner, 'heading_1', $code ), EditableTsx::list_edits( array( $first ) ), EditableTsx::text( $owner, 'heading_1', $code ) ) ), array( 'First edit', array( $first ), $code ) );
	update_option( $key, array_diff_key( get_option( $key ), array( 'sourceHash' => true ) ), true );
	$stops = static function ( array $version ) use ( $waits ): ?string {
		try {
			return $waits( $version );
		} catch ( \SpacePress\HttpError $error ) {
			return $error->errorCode;
		}
	};
	eq( "A damaged edit of $what stops a sync only where the code doesn't have it", array( $stops( $one ), $stops( $three ) ), array( 'tsx_edits_unreadable', null ) );

	// What a next edit keeps of the ones before.
	$again();
	$nine = array( 'save' => 'nine', 'sourceHash' => str_repeat( '9', 64 ), 'overrides' => array( 'heading_1' => 'Nine' ), 'post' => get_option( $key )['post'] );
	update_option( $key, array( 'published' => true, 'before' => $nine ) + get_option( $key ), true );
	check( "The editor opens $what over a noted edit", is_int( $opens( $two ) ) );
	eq( "Which is not kept in place of an earlier one: $what", get_option( $key )['before']['save'] ?? null, 'nine' );
	$again();
	check( "The editor opens $what without a list, before the note is written", is_int( $opens( array( $source( '2', 'First edit' ), null ) ) ) );
	eq( "And code that takes the edit of $what back is meant there too", $shows( array( $source( '1', $code ), null ) ), $code );
	$again();
	$writes( $two, $second, 'Other text' );
	eq( "Without a list, an earlier edit of $what waits only for its own code", array( $listed( array( $with( '3', array() ), null ) ), count( $listed( array( $with( '1', array() ), null ) ) ) ), array( array( array( '2', array( $second => 'Other text' ) ) ), 2 ) );
	$again();
	if ( $in_file ) {
		update_option( $key, array( 'post' => 0, 'before' => $nine ) + get_option( $key ), true );
		check( 'The editor opens a component whose document is gone', is_int( $opens( $one ) ) );
		eq( 'Its edit stays the same save, with the one before', array( get_option( $key )['save'], get_option( $key )['before']['save'] ?? null, $shows( $one ), $shows( $three ) ), array( $first, 'nine', 'First edit', $code ) );
	} else {
		$in_version( $two, static fn (): mixed => $request( static fn (): mixed => wp_delete_post( get_option( $key )['post'], true ) ) );
		eq( 'Deleting the document of a page writes no note for all versions', array( get_option( $key )['published'] ?? null, $shows( $one ) ), array( null, 'First edit' ) );
	}

	// Without a list the database says it, as before, and that counts for a version with one.
	delete_option( $key );
	$one = $install( $source( '1', $code ), array() );
	$edits( $one, 'First edit' );
	$two = $install( $source( '2', 'First edit' ), $one[1] );
	$edits( $two, 'Second edit' );
	$old = array( $source( '5', 'Second edit' ), null );
	$in_version( $old, static fn () => EditableTsx::install() );
	eq( "A host without lists gets the note of $what", array( $notes()[0], $shows( array( $source( '2', 'First edit' ), null ) ) ), array( true, 'First edit' ) );
	eq( "A version with a list reads it too: $what", $shows( array( $source( '2', 'First edit' ), array() ) ), 'First edit' );
}
delete_option( $of_faq );
delete_option( $of_qa );
$forget_all();
// Edits of a file that no version has any more.
update_option( $option( 'components/moved.tsx' ), array( 'save' => 'moved' ) + $gone, true );
$left = static fn ( array $list ): array => $in_version( array( array( $built, $at_first ), $list ), static fn (): array => array_intersect( array( 'components/moved.tsx' ), array_column( EditableTsx::changes()['records'], 'file' ) ) );
eq( 'Edits of a file that is gone are exported, unless the code had them', array( $left( array() ), $left( array( 'moved' ) ) ), array( array( 'components/moved.tsx' ), array() ) );
delete_option( $option( 'components/moved.tsx' ) );

finish( 'component_text' );
