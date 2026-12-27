<?php

declare(strict_types=1);

/*
 * Docs at the site root (tests/app_router.rs `docs_at_the_site_root`): tests/fixtures/docs-root as
 * built, a hierarchical kind with `url: "/:path"`, seeded from the records a hosted compile wrote,
 * served by php -S. Prints one JSON object.
 *
 *   SP_WP_THEMES=1 php tests/php/docs_root.php <wp-content dir> <seed records dir>
 */

require __DIR__ . '/wp.php';

$site        = wpSite( 'docs-root', array( 'wpContent' => $argv[1] ) );
$out         = array();
$out['seed'] = \SpacePress\Sync\Seed::run( \SpacePress\Wp\Runtime::plugin(), $argv[2] );
$site->startServer();
$url = $site->url();

function get( string $url, string $method = 'GET' ): array {
	$ch = curl_init( $url );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 60,
			CURLOPT_HEADER         => true,
			CURLOPT_CUSTOMREQUEST  => $method,
		)
	);
	$raw    = (string) curl_exec( $ch );
	$size   = (int) curl_getinfo( $ch, CURLINFO_HEADER_SIZE );
	$status = (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE );
	preg_match( '/^location:\s*(\S+)/mi', substr( $raw, 0, $size ), $location );
	$body = substr( $raw, $size );
	preg_match( '#<h1>(.*?)</h1>#s', $body, $h1 );
	return array(
		'status'   => $status,
		'h1'       => $h1[1] ?? null,
		'location' => isset( $location[1] ) ? parse_url( $location[1], PHP_URL_PATH ) : null,
		'body'     => $body,
	);
}

$shown = static fn ( array $r ): array => array_intersect_key(
	$r,
	array(
		'status'   => 1,
		'h1'       => 1,
		'location' => 1,
	)
);

// The kind's items at their paths, and the app's own pages beside them.
$seen = array();
foreach ( array( '/', '/getting-started/', '/reference/', '/reference/config/', '/playground/', '/roadmap/', '/reference/nothing/', '/nothing/', '/config/' ) as $path ) {
	$seen[ $path ]         = get( "$url$path" );
	$out['pages'][ $path ] = $shown( $seen[ $path ] );
}
// Links WordPress builds follow the pattern, and the tree and pager use them.
$config           = get_page_by_path( 'reference/config', OBJECT, \SpacePress\Wp\Runtime::plugin()->schema->collection( 'docs' )['wp']['postType'] );
$out['permalink'] = parse_url( (string) get_permalink( $config ), PHP_URL_PATH );
$doc              = $seen['/getting-started/']['body'];
preg_match_all( '#<ul class="tree">(.*?)</ul>#s', $doc, $tree );
preg_match_all( '#href="([^"]+)"#', $tree[1][0] ?? '', $links );
$out['tree'] = array_map( static fn ( string $h ): ?string => parse_url( $h, PHP_URL_PATH ), $links[1] );
preg_match( '#href="([^"]+)"[^>]*rel="next"#', $doc, $next );
$out['next'] = isset( $next[1] ) ? parse_url( $next[1], PHP_URL_PATH ) : null;
// WordPress's own addresses and SpacePress's are untouched by a kind at the root (the sign-in page
// answers itself rather than redirecting since #411).
foreach ( array( '/wp-login.php', '/feed/', '/llms.txt', '/robots.txt', '/getting-started.md', '/reference/config.md' ) as $path ) {
	$seen[ $path ]             = get( "$url$path" );
	$out['wordpress'][ $path ] = $seen[ $path ]['status'];
}
$out['twin'] = str_contains( $seen['/reference/config.md']['body'], 'Every option.' );
// A WordPress Page and post keep their own addresses: the kind takes only paths it has an item at.
wp_insert_post(
	array(
		'post_type'    => 'page',
		'post_status'  => 'publish',
		'post_title'   => 'About',
		'post_name'    => 'about',
		'post_content' => 'About us.',
	)
);
wp_insert_post(
	array(
		'post_type'    => 'post',
		'post_status'  => 'publish',
		'post_title'   => 'News',
		'post_name'    => 'news',
		'post_content' => 'News.',
	)
);
foreach ( array( '/about/', '/news/', '/about.md', '/news.md' ) as $path ) {
	$r                               = get( "$url$path" );
	$out['wordpress pages'][ $path ] = array( $r['status'], str_contains( $r['body'], str_starts_with( $path, '/about' ) ? 'About us.' : 'News.' ) );
}
// WordPress's sitemap lists the items at their root paths.
preg_match_all( '#<loc>([^<]+)</loc>#', get( "$url/wp-sitemap-spacepress-docs-1.xml" )['body'], $locs );
$out['sitemap'] = array_map( static fn ( string $u ): ?string => parse_url( $u, PHP_URL_PATH ), $locs[1] );

// What a visitor may not read stays unread, as a page, a twin, through %2F or in the sitemap: a
// members-only item, a published item under a draft, and either with its `/` written as %2F.
foreach ( array( '/members', '/members/', '/Members', '/members.md', '/drafts/child', '/drafts/child/', '/drafts/child.md', '/drafts/index.md', '/drafts.md', '/roadmap.md', '/reference%2Fconfig', '/reference%2Fconfig.md', '/drafts%2Fchild.md' ) as $path ) {
	$r                      = get( "$url$path" );
	$out['hidden'][ $path ] = array( $r['status'], str_contains( $r['body'], 'members-only text' ) || str_contains( $r['body'], 'under a draft' ) || str_contains( $r['body'], 'Every option' ) );
}
// An item under a segment WordPress or SpacePress owns has no URL.
$auth                      = get_page_by_path( 'auth', OBJECT, \SpacePress\Wp\Runtime::plugin()->schema->collection( 'docs' )['wp']['postType'] );
$out['reserved permalink'] = $auth instanceof WP_Post ? get_permalink( $auth ) : 'missing';
// The same path as a Page: WordPress keeps its Page; the item at that path is not reached there.
wp_insert_post(
	array(
		'post_type'    => 'page',
		'post_status'  => 'publish',
		'post_title'   => 'Getting started page',
		'post_name'    => 'getting-started',
		'post_content' => 'The Page wins.',
	)
);
$r                = get( "$url/getting-started/" );
$out['page wins'] = array( $r['status'], str_contains( $r['body'], 'The Page wins.' ), str_contains( $r['body'], 'Install it.' ) );
// A form posting back to a WordPress Page isn't refused by the app's catch-all.
$out['post to a page'] = get( "$url/about/", 'POST' )['status'];
// Another case of a path redirects to the item's own.
// The bare spelling of an item's path redirects to its one address (#462).
$out['bare'] = $shown( get( "$url/reference/config" ) );
$case        = get( "$url/Reference/Config" );
$out['case'] = array( $case['status'], $case['location'] );
// <Link> names no template for a path under the root kind's catch-all: WordPress may answer it (a
// Page), so the router loads it rather than swap a region that isn't there. The app's own pages say theirs.
$router                = \SpacePress\Wp\AppRouter::instance();
$out['link templates'] = array(
	'/about/'           => $router?->templateFor( \SpacePress\Wp\Address::of( '/about/' ) ),
	'/reference/config' => $router?->templateFor( \SpacePress\Wp\Address::of( '/reference/config' ) ),
	'/playground'       => $router?->templateFor( \SpacePress\Wp\Address::of( '/playground' ) ),
);
$site->destroy();
echo json_encode( $out, JSON_UNESCAPED_SLASHES ), "\n";
