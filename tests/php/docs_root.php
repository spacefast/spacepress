<?php

declare(strict_types=1);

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

$page = static fn ( string $path ): array => array_intersect_key(
	get( "$url$path" ),
	array(
		'status'   => 1,
		'h1'       => 1,
		'location' => 1,
	)
);

foreach ( array( '/', '/getting-started/', '/reference/', '/reference/config/', '/playground/', '/roadmap/', '/reference/nothing/', '/nothing/', '/config/' ) as $path ) {
	$out['pages'][ $path ] = $page( $path );
}
$config           = get_page_by_path( 'reference/config', OBJECT, \SpacePress\Wp\Runtime::plugin()->schema->collection( 'docs' )['wp']['postType'] );
$out['permalink'] = parse_url( (string) get_permalink( $config ), PHP_URL_PATH );
$doc              = get( "$url/getting-started/" )['body'];
preg_match_all( '#<ul class="tree">(.*?)</ul>#s', $doc, $tree );
preg_match_all( '#href="([^"]+)"#', $tree[1][0] ?? '', $links );
$out['tree'] = array_map( static fn ( string $h ): ?string => parse_url( $h, PHP_URL_PATH ), $links[1] );
preg_match( '#href="([^"]+)"[^>]*rel="next"#', $doc, $next );
$out['next'] = isset( $next[1] ) ? parse_url( $next[1], PHP_URL_PATH ) : null;
foreach ( array( '/wp-login.php', '/feed/', '/llms.txt', '/robots.txt', '/getting-started.md', '/reference/config.md' ) as $path ) {
	$out['wordpress'][ $path ] = get( "$url$path" )['status'];
}
$out['twin'] = str_contains( get( "$url/reference/config.md" )['body'], 'Every option.' );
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
preg_match_all( '#<loc>([^<]+)</loc>#', get( "$url/wp-sitemap-spacepress-docs-1.xml" )['body'], $locs );
$out['sitemap'] = array_map( static fn ( string $u ): ?string => parse_url( $u, PHP_URL_PATH ), $locs[1] );

foreach ( array( '/members', '/members/', '/Members', '/members.md', '/drafts/child', '/drafts/child/', '/drafts/child.md', '/drafts/index.md', '/drafts.md', '/roadmap.md', '/reference%2Fconfig', '/reference%2Fconfig.md', '/drafts%2Fchild.md' ) as $path ) {
	$r                      = get( "$url$path" );
	$out['hidden'][ $path ] = array( $r['status'], str_contains( $r['body'], 'members-only text' ) || str_contains( $r['body'], 'under a draft' ) || str_contains( $r['body'], 'Every option' ) );
}
$auth                      = get_page_by_path( 'auth', OBJECT, \SpacePress\Wp\Runtime::plugin()->schema->collection( 'docs' )['wp']['postType'] );
$out['reserved permalink'] = $auth instanceof WP_Post ? get_permalink( $auth ) : 'missing';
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
$out['post to a page'] = get( "$url/about/", 'POST' )['status'];
$out['bare'] = $page( '/reference/config' );
$out['case'] = array( get( "$url/Reference/Config" )['status'], get( "$url/Reference/Config" )['location'] );
$router                = \SpacePress\Wp\AppRouter::instance();
$out['link templates'] = array(
	'/about/'           => $router?->templateFor( '/about/' ),
	'/reference/config' => $router?->templateFor( '/reference/config' ),
	'/playground'       => $router?->templateFor( '/playground' ),
);
$site->destroy();
echo json_encode( $out, JSON_UNESCAPED_SLASHES ), "\n";
