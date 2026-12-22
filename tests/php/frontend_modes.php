<?php

declare(strict_types=1);

/*
 * Front-end modes on WordPress over HTTP (tests/app_router.rs `frontend_modes_on_wordpress`): one
 * build of tests/fixtures/frontend-modes (a variant: theme default, sp/app/, `frontend: false`
 * or an external URL), installed with every plugin active and the theme front end on.
 * Prints one JSON object: label => observed.
 *
 *   SP_WP_THEMES=1 php tests/php/frontend_modes.php <wp-content dir>
 */

require __DIR__ . '/wp.php';

// A must-use plugin stands in for the host's purge listener.
$site = wpSite(
	'modes',
	array(
		'wpContent' => $argv[1],
		'muPlugins' => array(
			'host' => <<<'PHP'
<?php
add_action('sp_purge_urls', static function (array $paths): void {
    update_option('test_purges', [...get_option('test_purges', []), ...$paths], false);
});
PHP,
		),
	)
);
wp_set_current_user( 1 );
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Hello note',
		'slug'   => 'hello-note',
		'body'   => '<!-- wp:paragraph --><p>Body text.</p><!-- /wp:paragraph -->',
		'status' => 'published',
	)
);
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Draft note',
		'slug'   => 'draft-note',
		'status' => 'draft',
	)
);
\SpacePress\db()->insert(
	'journal',
	array(
		'title'       => 'Day one',
		'slug'        => 'day-one',
		'status'      => 'published',
		'publishedAt' => '2026-03-04T10:00:00.000Z',
	)
);
$noteId = (int) ( \SpacePress\db()->findFirst( 'notes', array( 'where' => array( 'slug' => 'hello-note' ) ) )['id'] );
// For the sitemap: rows a visitor may not read, in every way a rule can say so.
\SpacePress\db()->insert(
	'drafts',
	array(
		'title'  => 'Desk only',
		'slug'   => 'desk-only',
		'status' => 'published',
	)
);
\SpacePress\db()->insert(
	'briefs',
	array(
		'title'  => 'Open brief',
		'slug'   => 'open-brief',
		'status' => 'published',
	)
);
\SpacePress\db()->insert(
	'briefs',
	array(
		'title'     => 'Embargoed brief',
		'slug'      => 'embargoed-brief',
		'embargoed' => true,
		'status'    => 'published',
	)
);
\SpacePress\db()->insert(
	'briefs',
	array(
		'title'  => 'Draft brief',
		'slug'   => 'draft-brief',
		'status' => 'draft',
	)
);
\SpacePress\db()->insert(
	'memos',
	array(
		'title'  => 'A memo',
		'status' => 'published',
	)
);
\SpacePress\db()->insert(
	'cases',
	array(
		'title'  => 'Confidential case',
		'slug'   => 'confidential-case',
		'status' => 'published',
	)
);
\SpacePress\db()->insert(
	'vault',
	array(
		'title'  => 'Vault item',
		'slug'   => 'vault-item',
		'status' => 'published',
	)
);
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Locked note',
		'slug'   => 'locked-note',
		'status' => 'published',
	)
);
wp_update_post(
	array(
		'ID'            => (int) \SpacePress\db()->findFirst( 'notes', array( 'where' => array( 'slug' => 'locked-note' ) ) )['id'],
		'post_password' => 'secret',
	)
);
wp_insert_post(
	array(
		'post_type'   => 'post',
		'post_status' => 'draft',
		'post_title'  => 'Core draft',
		'post_name'   => 'core-draft',
	)
);
wp_insert_post(
	array(
		'post_type'   => 'post',
		'post_status' => 'private',
		'post_title'  => 'Core private',
		'post_name'   => 'core-private',
	)
);
wp_insert_post(
	array(
		'post_type'     => 'post',
		'post_status'   => 'publish',
		'post_title'    => 'Core locked',
		'post_name'     => 'core-locked',
		'post_password' => 'secret',
	)
);
// Two authors with a published post each; only the editor's user row is a visitor's to read.
wp_insert_post(
	array(
		'post_type'   => 'post',
		'post_status' => 'publish',
		'post_title'  => 'By the editor',
		'post_name'   => 'by-the-editor',
		'post_author' => $site->userId( 'editor' ),
	)
);
\SpacePress\db()->update( 'members', array( 'listed' => true ), array( 'id' => $site->userId( 'editor' ) ) );
// Those core writes ran outside a transaction, so their purge waits for the end of the request;
// this process is many requests long, so end that one here.
\SpacePress\Wp\Purges::flush();
$site->actAs( null );
$testBrowser = getenv( 'SP_TEST_BROWSER' ) === '1';
// Chromium requests several WordPress scripts at once. Give its fixture parallel HTTP workers.
$site->startServer( $testBrowser ? 4 : 1 );
$url = $site->url();

function fetch( string $url, string $method = 'GET', array $headers = array() ): array {
	$r = wpHttp( $url, $method, $headers );
	return array(
		'status'   => $r['status'],
		'location' => $r['headers']['location'][0] ?? null,
		'body'     => $r['body'],
	);
}

$strip = static fn ( ?string $u ): ?string => null === $u ? null : str_replace( $url, '', $u );
$got   = static fn ( string $path ) => fetch( $url . $path );
$note1 = $got( '/notes/hello-note/' );
// Who rendered a page: the silent fallback theme (`spacepress-default`, without the app router),
// or the app router (its router region and module).
$rendered = static function ( array $r ): array {
	return array(
		'status' => $r['status'],
		'theme'  => str_contains( $r['body'], 'wp-theme-spacepress-default' ),
		'router' => str_contains( $r['body'], 'data-wp-router-region' ) || str_contains( $r['body'], 'sp/Render/client/router.js' ),
	);
};
$hello    = $got( '/hello-world/' );
$home     = $got( '/' );
$missing  = $got( '/no-such-page/' );
$moved    = $got( '/journal/2025/day-one/' );
$about    = $got( '/about/' );
$byP      = $got( '/?p=1' );
$out      = array(
	'home rendered'        => $rendered( $home ),
	'note rendered'        => $rendered( $note1 ),
	'post rendered'        => $rendered( $hello ),
	'post body'            => str_contains( $hello['body'], 'Welcome to WordPress' ),
	'missing rendered'     => $rendered( $missing ),
	'missing by wordpress' => str_contains( $missing['body'], 'class="error404' ),
	// A page with parameters and no metadata: a 200 with the site's name, not WordPress's 404.
	'dynamic'              => ( static function ( array $r ): array {
		preg_match( '#<title>(.*?)</title>#s', $r['body'], $t );
		preg_match( '#<body class="([^"]*)"#', $r['body'], $b );
		return array(
			'status'   => $r['status'],
			'title'    => html_entity_decode( $t[1] ?? '', ENT_QUOTES ),
			'error404' => str_contains( ' ' . ( $b[1] ?? '' ) . ' ', ' error404 ' ),
			'page'     => str_contains( $r['body'], 'Thing 42' ),
		);
	} )( $got( '/things/42/' ) ),
	'site name'            => get_bloginfo( 'name' ),
	// WordPress's own title on its 404, whoever rendered it.
	'missing title'        => preg_match( '#<title>(.*?)</title>#s', $missing['body'], $t ) === 1 ? html_entity_decode( $t[1], ENT_QUOTES ) : null,
	'note status'          => $note1['status'],
	'note by theme'        => str_contains( $note1['body'], 'wp-block-post-title' ) || str_contains( $note1['body'], 'Hello note' ),
	'note by app'          => str_contains( $note1['body'], 'class="app-note"' ),
	'note body'            => str_contains( $note1['body'], 'Body text.</p>' ),
	'draft'                => $got( '/notes/draft-note/' )['status'],
	'missing note'         => $got( '/notes/nope/' )['status'],
	'journal'              => $got( '/journal/2026/day-one/' )['status'],
	'journal wrong year'   => array( $moved['status'], $strip( $moved['location'] ) ),
	'permalink'            => $strip( get_permalink( $noteId ) ),
	'about'                => array( $about['status'], str_contains( $about['body'], 'class="app-about"' ) ),
	'post'                 => array( $byP['status'], $strip( $byP['location'] ) ),
	'home'                 => $home['status'],
	'rest'                 => $got( '/wp-json/' )['status'],
	'rest note'            => $got( '/wp-json/wp/v2/sp_notes/' . $noteId )['status'],
	'feed'                 => $got( '/feed/' )['status'],
);
// Authors: the users kind's read rule shows a visitor the editor's row only, so the editor is a public
// author (archive, `?author=<id>`, oEmbed) and the admin, who also has a published post, is not.
$editorId       = $site->userId( 'editor' );
$embed          = static function ( string $path ) use ( $got, $url, $strip ): array {
	$data = (array) json_decode( $got( '/wp-json/oembed/1.0/embed?url=' . rawurlencode( $url . $path ) )['body'], true );
	return array( ( $data['author_name'] ?? null ) === get_bloginfo( 'name' ), $strip( $data['author_url'] ?? null ) );
};
$byId           = $got( '/?author=' . $editorId );
$out['authors'] = array(
	'listed'         => $got( '/author/editor/' )['status'],
	'unlisted'       => $got( '/author/admin/' )['status'],
	'unknown'        => $got( '/author/nobody/' )['status'],
	'listed by id'   => array( $byId['status'], $strip( $byId['location'] ) ),
	'unlisted by id' => $got( '/?author=1' )['status'],
	'both ids'       => $got( '/?author=1,' . $editorId )['status'],
	'listed embed'   => $embed( '/by-the-editor/' ),
	'unlisted embed' => $embed( '/hello-world/' ),
	'core route'     => array( $got( '/wp-json/wp/v2/users/' . $editorId )['status'], $got( '/wp-json/wp/v2/users' )['status'] ),
	// SpacePress's API serves the kind by its rule: a visitor lists and reads the listed user only.
	'api list'       => array_column( (array) ( json_decode( $got( '/wp-json/spacepress/v1/members' )['body'], true )['data'] ?? array() ), 'id' ) === array( $editorId ),
	'api listed'     => $got( '/wp-json/spacepress/v1/members/' . $editorId )['status'],
	'api unlisted'   => $got( '/wp-json/spacepress/v1/members/1' )['status'],
	'api missing'    => $got( '/wp-json/spacepress/v1/members/99999999' )['status'],
);
/** The paths a write purges: $write runs as the admin, and the purges it fires are read back. */
$purgedBy = static function ( callable $write ) use ( $site ): array {
	delete_option( 'test_purges' );
	wp_set_current_user( 1 );
	$write();
	$site->actAs( null );
	wp_cache_delete( 'test_purges', 'options' );
	return get_option( 'test_purges', array() );
};
// A write to a user's row purges their archive: whether it answers depends on that row.
$out['authors']['purged']         = in_array( '/author/editor/', $purgedBy( static fn () => \SpacePress\db()->update( 'members', array( 'listed' => false ), array( 'id' => $editorId ) ) ), true );
$out['authors']['unlisted after'] = $got( '/author/editor/' )['status'];
wp_set_current_user( 1 );
\SpacePress\db()->update( 'members', array( 'listed' => true ), array( 'id' => $editorId ) );
$site->actAs( null );
// A slug change: the old URL 301s to the new one, and both URLs (with twins) are purged.
$purged                = $purgedBy( static fn () => \SpacePress\db()->update( 'notes', array( 'slug' => 'renamed-note' ), array( 'id' => $noteId ) ) );
$old                   = $got( '/notes/hello-note/' );
$out['renamed']        = array( $old['status'], $strip( $old['location'] ) );
$out['renamed purges'] = array_values( array_intersect( array( '/notes/hello-note/', '/notes/hello-note.md', '/notes/renamed-note/', '/notes/renamed-note.md' ), $purged ) );
$out['new url']        = $got( '/notes/renamed-note/' )['status'];
// The sitemap, as a crawler reads it: the index, then every file it names. Core renders the XML.
$locs   = static function ( string $xml ): array {
	$doc = simplexml_load_string( $xml, 'SimpleXMLElement', LIBXML_NOERROR | LIBXML_NOWARNING );
	$out = array();
	foreach ( false === $doc ? array() : $doc->children() as $entry ) {
		$out[] = (string) $entry->loc;
	}
	return $out;
};
$index  = $got( '/wp-sitemap.xml' );
$files  = $locs( $index['body'] );
$listed = array();
foreach ( $files as $file ) {
	$listed[ $strip( $file ) ] = array_map( $strip, $locs( fetch( $file )['body'] ) );
}
$out['sitemap'] = array(
	'status'               => $index['status'],
	'files'                => array_map( $strip, $files ),
	'urls'                 => $listed,
	'robots'               => (bool) preg_match( '#^Sitemap: .*/wp-sitemap\.xml$#m', $got( '/robots.txt' )['body'] ),
	'unknown kind'         => $got( '/wp-sitemap-spacepress-memos-1.xml' )['status'],
	'past the end'         => $got( '/wp-sitemap-spacepress-notes-2.xml' )['status'],
	// An editor's own request lists what a visitor sees: the sitemap is one document for everyone.
	'as editor'            => array_map( $strip, $locs( fetch( "$url/wp-sitemap-spacepress-briefs-1.xml", headers: array( 'Cookie: ' . $site->loginCookie( 'editor' ) ) )['body'] ) ),
	// A visitor who has entered a post's password still gets the document everyone gets.
	'with a post password' => ( static function () use ( $url, $locs, $strip ): array {
		require_once ABSPATH . WPINC . '/class-phpass.php';
		$cookie = 'Cookie: wp-postpass_' . COOKIEHASH . '=' . rawurlencode( ( new PasswordHash( 8, true ) )->HashPassword( 'secret' ) );
		$out    = array();
		foreach ( array( '/wp-sitemap-spacepress-notes-1.xml', '/wp-sitemap-posts-post-1.xml' ) as $file ) {
			$out[ $file ] = array_map( $strip, $locs( fetch( $url . $file, headers: array( $cookie ) )['body'] ) );
		}
		return $out;
	} )(),
);
// Core's home entry is dated from the newest post the sitemap lists, not from a protected one: make
// the protected post the newest change on the site.
global $wpdb;
$wpdb->update(
	$wpdb->posts,
	array(
		'post_modified_gmt' => gmdate( 'Y-m-d H:i:s', time() + 86400 ),
		'post_modified'     => gmdate( 'Y-m-d H:i:s', time() + 86400 ),
	),
	array( 'post_name' => 'core-locked' )
);
clean_post_cache( (int) $wpdb->get_var( "SELECT ID FROM {$wpdb->posts} WHERE post_name = 'core-locked'" ) );
// The `lastmod` of one entry in one file.
$dated = static function ( string $file, string $path ) use ( $got, $url ): ?string {
	$found = preg_match( '#<loc>' . preg_quote( $url . $path, '#' ) . '</loc>(?:<lastmod>([^<]*)</lastmod>)?#', $got( $file )['body'], $m );
	return 1 === $found ? ( $m[1] ?? null ) : 'not listed';
};
$note_dated = static function ( array $fields ) use ( $noteId, $dated, $purgedBy ): ?string {
	$purgedBy( static fn () => \SpacePress\db()->update( 'notes', $fields, array( 'id' => $noteId ) ) );
	return $dated( '/wp-sitemap-spacepress-notes-1.xml', '/notes/renamed-note/' );
};
$out['sitemap dates'] = array(
	'about'   => $dated( '/wp-sitemap-spacepress-app-pages-1.xml', '/about/' ),
	'thing'   => $dated( '/wp-sitemap-spacepress-app-pages-1.xml', '/things/7/' ),
	// `checked` comes first and only editors read it: its date is never shown.
	'written' => $note_dated( array( 'checked' => '2026-12-01', 'written' => '2026-10-01' ) ),
	'revised' => $note_dated( array( 'revised' => '2026-10-20' ) ),
	'neither' => str_contains( (string) $note_dated( array( 'written' => null, 'revised' => null ) ), 'T' ),
);
$out['sitemap']['home lastmod']       = ( static function () use ( $got ): ?string {
	$doc = simplexml_load_string( $got( '/wp-sitemap-posts-page-1.xml' )['body'], 'SimpleXMLElement', LIBXML_NOERROR | LIBXML_NOWARNING );
	foreach ( false === $doc ? array() : $doc->children() as $entry ) {
		if ( str_ends_with( (string) $entry->loc, '/' ) && substr_count( parse_url( (string) $entry->loc, PHP_URL_PATH ) ?? '/', '/' ) === 1 ) {
			return (string) $entry->lastmod;
		}
	}
	return null;
} )();
$out['sitemap']['newest public post'] = (string) wp_date(
	DATE_W3C,
	(int) strtotime(
		get_posts(
			array(
				'post_status'  => 'publish',
				'has_password' => false,
				'numberposts'  => 1,
				'orderby'      => 'modified',
			)
		)[0]->post_modified_gmt . ' UTC'
	)
);
// A write purges the sitemap files that list the item, with its other URLs.
$sitemaps                 = static fn ( array $paths ): array => array_values( array_filter( $paths, static fn ( string $p ): bool => str_contains( $p, 'wp-sitemap' ) ) );
$out['sitemap']['purged'] = $sitemaps( $purgedBy( static fn () => \SpacePress\db()->update( 'briefs', array( 'title' => 'Open brief, revised' ), array( 'slug' => 'open-brief' ) ) ) );
// A write that only changes who may read a row (the field the rule filters on) purges the kind's
// files too, and the next sitemap no longer lists the row.
$out['sitemap']['purged by a field']   = $sitemaps( $purgedBy( static fn () => \SpacePress\db()->update( 'briefs', array( 'embargoed' => true ), array( 'slug' => 'open-brief' ) ) ) );
$briefs                                = fetch( "$url/wp-sitemap-spacepress-briefs-1.xml" );
$out['sitemap']['briefs after']        = array_map( $strip, $locs( $briefs['body'] ) );
$out['sitemap']['briefs status after'] = $briefs['status'];
// `publicAuthors: true` with a users kind: every author is in the sitemap, as WordPress ships it.
$schemaFile = \SpacePress\Wp\Runtime::plugin()->dir . '/sp/app/schema.php';
$schemaPhp  = (string) file_get_contents( $schemaFile );
// Inserted after the `'admin'` line, whatever its value (#377 turned SpacePress Admin on by default).
file_put_contents( $schemaFile, preg_replace( "/^    'admin' => (true|false),\n/m", "\$0    'publicAuthors' => true,\n", $schemaPhp, 1 ) );
$everyone = array_map( $strip, $locs( fetch( "$url/wp-sitemap-users-1.xml" )['body'] ) );
sort( $everyone );
$out['authors']['public sitemap'] = $everyone;
file_put_contents( $schemaFile, $schemaPhp );
// wp-admin and sign-in in a browser, in this mode (SP_TEST_BROWSER=1; the Rust test sets it
// when the browser test's packages are installed).
if ( $testBrowser ) {
	$script       = dirname( __DIR__ ) . '/differential/client/admin-login.mjs';
	$browser      = shell_exec( 'node ' . escapeshellarg( $script ) . ' ' . escapeshellarg( $url ) . ' 2>&1' );
	$out['admin'] = json_decode( (string) $browser, true ) ?? array( 'raw' => $browser );
}
echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
