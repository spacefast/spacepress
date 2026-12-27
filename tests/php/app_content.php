<?php

declare(strict_types=1);

/*
 * `page.md` routes on WordPress over HTTP (tests/app_router.rs `page_md_is_a_wordpress_page`): the
 * app-router fixture as built, then two later builds of it (files changed, removed, added, and
 * taken away from visitors) installed over it in turn. Prints one JSON object: label => observed.
 *
 *   SP_WP_THEMES=1 php tests/php/app_content.php <wp-content dir> <second build's> <third build's> <fourth build's>
 */

require __DIR__ . '/wp.php';

// A must-use plugin stands in for the host: it records each `sp_purge_urls` announcement.
$site = wpSite(
	'app-content',
	array(
		'wpContent' => $argv[1],
		'users'     => array(
			'reader' => 'subscriber',
			'chief'  => 'editor',
		),
		'muPlugins' => array(
			'secret' => "<?php define('APPROUTER_HOOK_SECRET', 'hook-secret');",
			'host'   => <<<'PHP'
<?php
add_action('sp_purge_urls', static function (array $paths): void {
    $seen = get_option('test_purges', []);
    $seen[] = $paths;
    update_option('test_purges', $seen, false);
});
PHP,
		),
	)
);
$site->actAs( null );
$site->startServer();
$url = $site->url();

// Long enough to see a request out-wait the application's 30-second lock deadline.
function fetch( string $url, array $headers = array() ): array {
	return wpHttp( $url, headers: $headers, timeout: 120 );
}

/** The router region's contents, the document title and the headers that matter. */
function page( array $r ): array {
	preg_match( '#<title>(.*?)</title>#s', $r['body'], $t );
	preg_match( '#data-wp-router-region="sp/main">(.*)</div><!-- /sp/main -->#s', $r['body'], $m );
	preg_match( '#<meta data-sp-description name="description" content="(.*?)">#', $r['body'], $d );
	preg_match( '#<link rel="canonical" href="(.*?)">#', $r['body'], $c );
	return array(
		'status'      => $r['status'],
		'title'       => html_entity_decode( $t[1] ?? '', ENT_QUOTES ),
		'body'        => $m[1] ?? null,
		'description' => $d[1] ?? null,
		'canonical'   => $c[1] ?? null,
		'cache'       => $r['headers']['cache-control'][0] ?? null,
		'location'    => $r['headers']['location'][0] ?? null,
	);
}

// One session per user: the logged-in cookie, and nonces minted for the same session token.
$sessions = array();
$session  = static function ( string $user, ?string $action = null ) use ( $site, &$sessions ): string {
	$id                  = $site->userId( $user );
	$sessions[ $user ] ??= wpLoginCookie( $id );
	return null === $action ? wpCookieHeader( $sessions[ $user ] ) : wpNonce( $id, $sessions[ $user ], $action );
};
/** The stored Page of a route, read fresh (the server process writes it). */
$stored = static function ( string $route ): ?array {
	wp_cache_flush();
	$found = get_posts(
		array(
			'post_type'   => 'page',
			'post_status' => array( 'publish', 'draft', 'private', 'trash' ),
			'meta_key'    => '_sp_route',
			'meta_value'  => $route,
			'numberposts' => -1,
		)
	);
	// The database may ignore capitals.
	$found = array_values( array_filter( $found, static fn ( \WP_Post $p ): bool => get_post_meta( $p->ID, '_sp_route', true ) === $route ) );
	if ( count( $found ) !== 1 ) {
		return array( 'count' => count( $found ) );
	}
	$p = $found[0];
	return array(
		'id'      => $p->ID,
		'type'    => $p->post_type,
		'status'  => $p->post_status,
		'title'   => $p->post_title,
		'slug'    => $p->post_name,
		'excerpt' => $p->post_excerpt,
		'content' => $p->post_content,
		'link'    => get_permalink( $p ),
	);
};
$edit   = static function ( string $as, array $post ) use ( $site ): void {
	$site->actAs( $as );
	$id = wp_update_post( wp_slash( $post ), true );
	$site->actAs( null );
	if ( $id instanceof WP_Error ) {
		throw new RuntimeException( $id->get_error_message() );
	}
};
/** Everything WordPress itself publishes about Pages to anonymous visitors. */
$public = static fn (): string => implode(
	"\n",
	array_map(
		static fn ( string $path ): string => fetch( $url . $path )['body'],
		array(
			'/wp-json/wp/v2/pages?per_page=100',
			'/wp-json/wp/v2/search?search=launch',
			'/wp-json/wp/v2/search?search=house',
			'/wp-sitemap-posts-page-1.xml',
			'/feed/',
			'/llms.txt',
		)
	)
);

$out = array();
// ---- the first build: each page.md is a Page, rendered inside the route's layouts.
$out['guide']           = page( fetch( "$url/guide/" ) );
$out['guide stored']    = $stored( '/guide' );
$twin                   = fetch( "$url/guide.md" );
$out['guide twin']      = array( $twin['status'], $twin['body'], $twin['headers']['content-type'][0] ?? null );
$out['guide twin link'] = fetch( "$url/guide/" )['headers']['link'] ?? array();
$out['colophon']        = page( fetch( "$url/colophon/" ) );
$out['colophon stored'] = $stored( '/colophon' );
// A draft: the Page exists for its editors, and no anonymous surface shows it.
$out['hidden']               = page( fetch( "$url/hidden/" ) );
$out['hidden stored']        = $stored( '/hidden' );
$out['hidden as editor']     = page( fetch( "$url/hidden/", array( $session( 'chief' ) ) ) );
$out['hidden as subscriber'] = page( fetch( "$url/hidden/", array( $session( 'reader' ) ) ) )['status'];
$out['hidden twin']          = fetch( "$url/hidden.md" )['status'];
// The bare spelling of a draft page.md is the same 404, not a redirect that says it exists.
$out['hidden bare']           = fetch( "$url/hidden" )['status'];
$out['hidden twin as editor'] = fetch( "$url/hidden.md", array( $session( 'chief' ) ) )['status'];
// A page under a layout guard: stored private, shown to whoever the guard admits.
$terms                   = fetch( "$url/account/terms/" );
$out['terms anonymous']  = array( $terms['status'], str_contains( $terms['headers']['location'][0] ?? '', 'wp-login.php' ) );
$out['terms subscriber'] = page( fetch( "$url/account/terms/", array( $session( 'reader' ) ) ) );
$out['terms stored']     = $stored( '/account/terms' );
$out['terms twin']       = fetch( "$url/account/terms.md", array( $session( 'reader' ) ) )['status'];
$leaks                   = $public();
$out['leaks']            = array_values( array_filter( array( 'launch is on the ninth', 'Unannounced', 'Not for visitors yet', 'house rules', 'Member terms' ), static fn ( string $needle ): bool => str_contains( $leaks, $needle ) ) );
$out['llms']             = fetch( "$url/llms.txt" )['body'];
// WordPress's own address for the Page goes to the route.
$byId         = fetch( "$url/?page_id=" . $out['guide stored']['id'] );
$out['by id'] = array( $byId['status'], $byId['headers']['location'][0] ?? null );

// A copy is a native draft. Its layout follows the app, its body and permalink belong to the copy.
$duplicate = static function ( string $user, int $id, string $slug ) use ( $site ): WP_REST_Response {
	$site->actAs( $user );
	$request = new WP_REST_Request( 'POST', "/spacepress-admin/v1/pages/$id/copy" );
	$request->set_body_params( array( 'title' => 'Second guide', 'slug' => $slug, 'status' => 'publish' ) );
	$response = rest_do_request( $request );
	$site->actAs( null );
	return $response;
};
$source = $out['guide stored'];
$out['copy denied'] = $duplicate( 'reader', $source['id'], 'second-guide' )->get_status();
$out['copy protected'] = $duplicate( 'chief', $out['terms stored']['id'], 'copied-terms' )->get_status();
$out['copy collision'] = $duplicate( 'chief', $source['id'], 'notes' )->get_status();
$draft = $duplicate( 'chief', $source['id'], 'second-guide' );
if ( 201 !== $draft->get_status() ) {
	throw new RuntimeException( wp_json_encode( $draft->get_data() ) );
}
$copy = get_post( $draft->get_data()['id'] );
$out['copy draft'] = array(
	$copy->post_status,
	$copy->post_name,
	$copy->post_content === $source['content'],
	metadata_exists( 'post', $copy->ID, '_sp_route' ),
	fetch( "$url/second-guide/" )['status'],
);
$edit( 'chief', array( 'ID' => $copy->ID, 'post_status' => 'publish', 'post_content' => '<!-- wp:paragraph --><p>My new guide.</p><!-- /wp:paragraph -->' ) );
$out['copy public'] = page( fetch( "$url/second-guide/" ) );
$out['copy original'] = $stored( '/guide' ) === $source;
\SpacePress\Wp\Purges::flush();

// Simulate a build recorded before page sync added file hashes, then upgrade unchanged.
$legacy = get_option( 'sp_approuter_content' );
$initial_hash = $legacy['pages']['/guide']['sourceHash'];
unset( $legacy['pages']['/guide']['sourceHash'] );
$legacy['builds'] = array();
update_option( 'sp_approuter_content', $legacy );
\SpacePress\Wp\ContentPages::install();
$out['upgrade source'] = $initial_hash && $initial_hash === ( get_option( 'sp_approuter_content' )['pages']['/guide']['sourceHash'] ?? null );

$history = static function ( ?string $user = 'chief', int $after = 0 ) use ( $url, $session ): array|int {
	$headers  = null === $user ? array() : array( $session( $user ), 'X-WP-Nonce: ' . $session( $user, 'wp_rest' ) );
	$response = fetch( "$url/wp-json/spacepress/v1/sync/pages/history?after=$after", $headers );
	return json_decode( $response['body'], true )['data'] ?? $response['status'];
};
$out['history unchanged'] = $history();

// ---- an editor changes the Page in wp-admin: the route shows it, and its cached copies are purged.
$guide = (int) $out['guide stored']['id'];
// The first autosave is a private working copy. It cannot replace the original in revision history.
require_once ABSPATH . 'wp-admin/includes/post.php';
$site->actAs( 'chief' );
$GLOBALS['SPACEFAST_SPACEPRESS_CONTEXT']['version_id'] = 'build-A';
$autosave = wp_create_post_autosave(
	array(
		'post_ID'      => $guide,
		'post_type'    => 'page',
		'post_title'   => 'Field guide',
		'post_content' => '<!-- wp:paragraph --><p>First autosave.</p><!-- /wp:paragraph -->',
	)
);
if ( ! is_int( $autosave ) || wp_is_post_autosave( $autosave ) !== $guide ) {
	throw new RuntimeException( 'The first edit did not autosave.' );
}
// Literal Markdown inside a serialized group would become a paragraph on the next build.
$literal = "<!-- wp:group -->\n<div class=\"wp-block-group\">\n\n**Literal**\n\n</div>\n<!-- /wp:group -->";
$edit( 'chief', array( 'ID' => $guide, 'post_content' => $literal ) );
unset( $GLOBALS['SPACEFAST_SPACEPRESS_CONTEXT']['version_id'] );
if ( get_post_meta( $guide, '_sp_spacefast_version', true ) || get_post_meta( $autosave, '_sp_spacefast_version', true ) ) {
	throw new RuntimeException( 'Only saved revisions carry the serving build.' );
}
$originals = array_filter(
	wp_get_post_revisions( $guide ),
	static fn ( WP_Post $revision ): bool => ! wp_is_post_autosave( $revision ) && $revision->post_content === $source['content']
);
if ( 1 !== count( $originals ) ) {
	throw new RuntimeException( 'The first save after an autosave must preserve the original document once.' );
}
$site->actAs( 'chief' );
try {
	\SpacePress\Wp\ContentPages::changes( array() );
	throw new RuntimeException( 'Export accepted a group that would change on rebuild.' );
} catch ( \SpacePress\HttpError $e ) {
	if ( 422 !== $e->status || 'not_representable' !== $e->errorCode ) {
		throw $e;
	}
}
// A page that cannot be exported still has revision history. The first autosave is private.
$out['history unsupported'] = $history();
$out['history original']    = reset( $originals )->ID;
$out['history autosave']    = $autosave;
$out['history denied']      = array( $history( null ), $history( 'reader' ) );
$out['history offset']      = array( $history( 'chief', -1 ), $history( 'chief', 50 ) );

// A pull may already have written the editor's last change to page.md. An explicit
// restore is another edit even when it brings back exactly what this build seeded.
$site->actAs( 'chief' );
if ( wp_restore_post_revision( $out['history original'] ) !== $guide ) {
	throw new RuntimeException( 'Could not restore the first saved guide.' );
}
$restored = \SpacePress\Wp\ContentPages::changes( array() )['records'];
if ( 1 !== count( $restored ) || $restored[0]['base'] !== $initial_hash
	|| true !== ( $restored[0]['restored'] ?? null ) || hash( 'sha256', $restored[0]['source'] ) === $initial_hash
	|| ! str_contains( $restored[0]['source'], 'one per walk' ) || str_contains( $restored[0]['source'], 'Literal' ) ) {
	throw new RuntimeException( 'A sync missed the restored guide.' );
}

// A leading editor H1 equal to the Page title must survive title extraction, along with grid settings.
$blocks = <<<'HTML'
<!-- wp:heading {"level":1} --><h1 class="wp-block-heading">Field guide</h1><!-- /wp:heading -->

<!-- wp:group {"layout":{"type":"grid","columnCount":3,"isManualPlacement":true}} -->
<div class="wp-block-group"><!-- wp:paragraph --><p>Grid child</p><!-- /wp:paragraph --></div>
<!-- /wp:group -->
HTML;
$edit( 'chief', array( 'ID' => $guide, 'post_content' => $blocks ) );
$site->actAs( 'chief' );
$exported = \SpacePress\Wp\ContentPages::changes( array() )['records'][0];
if ( isset( $exported['restored'] ) ) {
	throw new RuntimeException( 'An edit after a restore is a new change.' );
}
$body = explode( "\n---\n\n", $exported['source'], 2 )[1];
if ( str_starts_with( $body, '# ' ) || \SpacePress\Sync\Markdown::key( \SpacePress\Sync\Markdown::toBlocks( $body ) ) !== \SpacePress\Sync\Markdown::key( $blocks ) ) {
	throw new RuntimeException( 'Export changed the leading heading or grid settings.' );
}
$site->actAs( null );
// More changes than the history preview can hold, including ties in the same second.
foreach ( array( 'First edit', 'Second edit', 'Third edit' ) as $title ) {
	$edit( 'chief', array( 'ID' => $guide, 'post_title' => $title ) );
}
\SpacePress\Wp\Purges::flush();
delete_option( 'test_purges' );
$edit(
	'chief',
	array(
		'ID'           => $guide,
		'post_title'   => 'Field guide, revised',
		'post_excerpt' => 'Edited on the site.',
		'post_content' => "<!-- wp:paragraph -->\n<p>Edited in the block editor.</p>\n<!-- /wp:paragraph -->",
	)
);
\SpacePress\Wp\Purges::flush(); // a wp-admin save announces when its request ends
wp_cache_delete( 'test_purges', 'options' );
$out['purged']            = array_merge( ...get_option( 'test_purges', array() ) );
$out['guide edited']      = page( fetch( "$url/guide/" ) );
$out['guide edited twin'] = fetch( "$url/guide.md" )['body'];
// Their unsaved changes show to them from the editor's Preview link, and to nobody else.
$site->actAs( 'chief' );
wp_create_post_autosave(
	array(
		'post_ID'      => $guide,
		'post_type'    => 'page',
		'post_title'   => 'Field guide, revised',
		'post_excerpt' => 'Edited on the site.',
		'post_content' => "<!-- wp:paragraph -->\n<p>Not saved yet.</p>\n<!-- /wp:paragraph -->",
	)
);
$site->actAs( null );
$preview                      = "$url/guide/?preview=true&preview_id=$guide&preview_nonce=";
$out['preview as editor']     = page( fetch( $preview . $session( 'chief', 'post_preview_' . $guide ), array( $session( 'chief' ) ) ) );
$out['preview without nonce'] = fetch( $preview . 'nope', array( $session( 'chief' ) ) );
$out['preview anonymous']     = fetch( $preview . $session( 'chief', 'post_preview_' . $guide ) );
foreach ( array( 'preview without nonce', 'preview anonymous' ) as $key ) {
	$out[ $key ] = array( $out[ $key ]['status'], str_contains( $out[ $key ]['body'], 'Not saved yet.' ) );
}
$saved = array_filter( wp_get_post_revisions( $guide ), static fn ( WP_Post $post ): bool => ! wp_is_post_autosave( $post ) );
$out['history dates'] = array_values(
	array_map(
		static fn ( WP_Post $post ): array => array(
			'id'   => $post->ID,
			'date' => get_post_time( 'Y-m-d\TH:i:s.000\Z', true, $post ),
		),
		array_slice( $saved, 0, 5 )
	)
);
$out['history saved'] = $history();
$out['history modified'] = get_post_modified_time( 'Y-m-d\TH:i:s.000\Z', true, $guide );
// A password locks the body for every visitor; unpublishing takes the page away.
$edit(
	'chief',
	array(
		'ID'            => $guide,
		'post_password' => 'open sesame',
	)
);
$out['history locked'] = $history();
$out['locked']      = page( fetch( "$url/guide/" ) );
$out['locked twin'] = fetch( "$url/guide.md" )['body'];
require_once ABSPATH . WPINC . '/class-phpass.php';
$out['locked with cookie'] = page( fetch( "$url/guide/", array( 'Cookie: wp-postpass_' . COOKIEHASH . '=' . rawurlencode( ( new PasswordHash( 8, true ) )->HashPassword( 'open sesame' ) ) ) ) )['body'];
$edit(
	'chief',
	array(
		'ID'            => $guide,
		'post_password' => '',
		'post_status'   => 'draft',
	)
);
$out['history draft'] = $history();
$out['unpublished'] = array( page( fetch( "$url/guide/" ) )['status'], fetch( "$url/guide.md" )['status'] );
$edit(
	'chief',
	array(
		'ID'          => $guide,
		'post_status' => 'publish',
	)
);
$out['republished'] = page( fetch( "$url/guide/" ) )['status'];

// ---- the second build, installed over the first: files changed, one removed, one added.
$app     = glob( $site->dir . '/content/plugins/spacepress-app-*' )[0];
$install = static function ( string $wpContent ) use ( $site, $app ): void {
	$site->stopServer();
	exec( 'rm -rf ' . escapeshellarg( $app ) );
	wpCopy( $wpContent . '/plugins/' . basename( $app ), $app );
};
$install( $argv[2] );
// Storing a build's file versions happens once, under one site-wide lock. A second process
// (tests/php/app_content_lock.php) starts storing this build and stops in the middle of its first
// write, holding the lock. A request that arrives now must not store anything: it waits for the
// lock, gives up, and serves what the site has. Then the second process finishes.
$holder        = proc_open(
	array( PHP_BINARY, '-d', 'memory_limit=512M', __DIR__ . '/app_content_lock.php', $site->dir ),
	array(
		0 => array( 'pipe', 'r' ),
		1 => array( 'pipe', 'w' ),
	),
	$pipes
);
$out['holder'] = array( trim( (string) fgets( $pipes[1] ) ) );
$site->startServer();
$url                 = $site->url();
$during              = fetch( "$url/news/" );
$out['while locked'] = array(
	'news'            => $during['status'],
	'news stored'     => $stored( '/news' ),
	'colophon stored' => $stored( '/colophon' )['content'] ?? null,
);
fwrite( $pipes[0], "continue\n" );
$out['holder'][]               = trim( (string) fgets( $pipes[1] ) );
$out['holder'][]               = proc_close( $holder );
$out['second colophon']        = page( fetch( "$url/colophon/" ) );
$out['second colophon stored'] = $stored( '/colophon' );
$out['second news']            = page( fetch( "$url/news/" ) );
$out['second news stored']     = $stored( '/news' );
// The editor's version wins over a changed file.
$out['second guide'] = page( fetch( "$url/guide/" ) );
// A removed page.md leaves its Page on the site, and its URL is no longer the app's.
$out['second hidden']        = page( fetch( "$url/hidden/" ) )['status'];
$out['second hidden stored'] = $stored( '/hidden' );
// ---- the third build takes two pages away from visitors: the guide becomes a draft, and the
// colophon moves under the account layout's guard. The site has lost its record of the Pages.
$edit(
	'chief',
	array(
		'ID'           => (int) $out['second colophon stored']['id'],
		'post_content' => "<!-- wp:paragraph -->\n<p>Kept by the site.</p>\n<!-- /wp:paragraph -->",
	)
);
// A Page of an address that differs only in capitals belongs to another route, with other readers.
$other = wp_insert_post(
	array(
		'post_type'    => 'page',
		'post_status'  => 'private',
		'post_title'   => 'Staff colophon',
		'post_content' => 'For staff.',
		'meta_input'   => array( '_sp_route' => '/account/Colophon' ),
	)
);
delete_option( 'sp_approuter_content' );
$install( $argv[3] );
$site->startServer();
$url                = $site->url();
$out['third guide'] = array( page( fetch( "$url/guide/" ) )['status'], fetch( "$url/guide.md" )['status'] );
wp_delete_post( $other, true );
// The editor's text is still the Page's; only its status followed the file.
$out['third guide stored']        = $stored( '/guide' );
$out['third colophon anonymous']  = fetch( "$url/account/colophon/" )['status'];
$out['third colophon subscriber'] = page( fetch( "$url/account/colophon/", array( $session( 'reader' ) ) ) );
$out['third colophon stored']     = $stored( '/account/colophon' );
// The route moved, so its Page is a new one; the old one stays where WordPress has it.
$out['third old colophon'] = $stored( '/colophon' );
$leaks                     = $public();
$out['third leaks']        = array_values( array_filter( array( 'Edited in the block editor', 'Field guide, revised', 'Members only colophon' ), static fn ( string $needle ): bool => str_contains( $leaks, $needle ) ) );
// The third build keeps hidden's draft-to-publish story: an editor published the draft guide
// page by hand after the file said draft, and the next file change must not unpublish it again.
$guideId = (int) $out['third guide stored']['id'];
$edit(
	'chief',
	array(
		'ID'          => $guideId,
		'post_status' => 'publish',
	)
);
wp_cache_flush();
$export = fetch( "$url/wp-json/spacepress/v1/sync/pages/export", array( $session( 'chief' ), 'X-WP-Nonce: ' . $session( 'chief', 'wp_rest' ) ) );
$out['published draft'] = json_decode( $export['body'], true )['data']['records'] ?? $export['status'];
$out['third record'] = get_option( 'sp_approuter_content' )['pages']['/guide']['status'] ?? null;
// Two pages are edited, then their folders change in capitals and move under a guard.
$renamed = array();
foreach ( array( 'news' => '/news', 'bulletin' => 'id:site.bulletin' ) as $name => $key ) {
	$renamed[ $name ] = array( 'before' => $stored( $key ) );
	$edit(
		'chief',
		array(
			'ID'           => (int) $renamed[ $name ]['before']['id'],
			'post_content' => "<!-- wp:paragraph -->\n<p>Edited $name.</p>\n<!-- /wp:paragraph -->",
		)
	);
}
$install( $argv[4] );
$site->startServer();
$url                        = $site->url();
$out['fourth guide']        = page( fetch( "$url/guide/" ) )['status'];
$out['fourth guide stored'] = $stored( '/guide' );
foreach ( array( 'news' => '/News', 'bulletin' => 'id:site.bulletin' ) as $name => $key ) {
	$shows     = static fn ( string $path, array $headers = array() ): bool => str_contains( fetch( $url . $path, $headers )['body'], "Edited $name." );
	$path      = '/' . ucfirst( $name );
	$own       = fetch( "$url$path/", array( $session( 'reader' ) ) );
	$anonymous = array();
	foreach ( array( "/$name/", "$path/", "$path.md", '/wp-json/wp/v2/pages?search=Edited', "/wp-json/wp/v2/search?search=$name", '/llms.txt', '/?page_id=' . $renamed[ $name ]['before']['id'] ) as $at ) {
		$anonymous[ $at ] = $shows( $at );
	}
	$renamed[ $name ] += array(
		'after'      => $stored( $key ),
		'old'        => $stored( "/$name" ),
		'subscriber' => array( page( $own )['status'], str_contains( $own['body'], "Edited $name." ) ),
		'anonymous'  => $anonymous,
	);
}
$out['renamed'] = $renamed;
// WordPress's own address for a page.md Page never takes over a route the app serves: the
// colophon's old Page has the slug `colophon`, and /colophon is now a page.tsx route.
$out['fourth colophon route'] = page( fetch( "$url/colophon/" ) );
// A query string through WordPress's own address arrives unslashed at the route.
$out['fourth by id'] = fetch( "$url/?page_id=$guideId&q=it%27s" )['headers']['location'][0] ?? null;
wp_cache_flush();
// page.md Pages only: static page.tsx routes have code-owned Pages of their own (RoutePages).
$out['pages'] = array_values( array_count_values( $GLOBALS['wpdb']->get_col( "SELECT m.meta_value FROM {$GLOBALS['wpdb']->postmeta} m WHERE m.meta_key = '_sp_route' AND NOT EXISTS (SELECT 1 FROM {$GLOBALS['wpdb']->postmeta} c WHERE c.post_id = m.post_id AND c.meta_key = '_sp_code_page')" ) ) );

echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
