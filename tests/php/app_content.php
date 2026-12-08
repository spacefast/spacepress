<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';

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
// Let the request reach the application's 30-second lock deadline on PHP builds
// whose own request timeout includes time spent sleeping.
if (PHP_SAPI === 'cli-server' && ($_SERVER['REQUEST_URI'] ?? '') === '/news/') {
    set_time_limit(60);
}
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

function fetch( string $url, array $headers = array() ): array {
	$ch  = curl_init( $url );
	$out = array();
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 120,
			CURLOPT_HTTPHEADER     => $headers,
			CURLOPT_HEADERFUNCTION => static function ( $ch, string $line ) use ( &$out ): int {
				if ( str_contains( $line, ':' ) ) {
					[$name, $value]                       = explode( ':', $line, 2 );
					$out[ strtolower( trim( $name ) ) ][] = trim( $value );
				}
				return strlen( $line );
			},
		)
	);
	$text = (string) curl_exec( $ch );
	return array(
		'status'  => (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ),
		'headers' => $out,
		'body'    => $text,
	);
}

function page( array $r ): array {
	preg_match( '#<title>(.*?)</title>#s', $r['body'], $t );
	preg_match( '#data-wp-router-region="sp/main">(.*)</div><!-- /sp/main -->#s', $r['body'], $m );
	preg_match( '#<meta name="description" content="(.*?)">#', $r['body'], $d );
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

$sessions = array();
$session  = static function ( string $user, ?string $action = null ) use ( $site, &$sessions ): string {
	$id                  = $site->userId( $user );
	$sessions[ $user ] ??= ( static function () use ( $id ): array {
		$expires = time() + 3600;
		$token   = WP_Session_Tokens::get_instance( $id )->create( $expires );
		return array( $token, wp_generate_auth_cookie( $id, $expires, 'logged_in', $token ) );
	} )();
	[, $value]           = $sessions[ $user ];
	if ( null === $action ) {
		return 'Cookie: ' . LOGGED_IN_COOKIE . '=' . rawurlencode( $value );
	}
	$_COOKIE[ LOGGED_IN_COOKIE ] = $value;
	wp_set_current_user( $id );
	$nonce = wp_create_nonce( $action );
	wp_set_current_user( 0 );
	unset( $_COOKIE[ LOGGED_IN_COOKIE ] );
	return $nonce;
};
$cookie   = static fn ( string $user ): string => $session( $user );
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
$out['guide']           = page( fetch( "$url/guide/" ) );
$out['guide stored']    = $stored( '/guide' );
$out['guide twin']      = array( fetch( "$url/guide.md" )['status'], fetch( "$url/guide.md" )['body'], fetch( "$url/guide.md" )['headers']['content-type'][0] ?? null );
$out['guide twin link'] = null !== $out['guide twin'] ? ( fetch( "$url/guide/" )['headers']['link'] ?? array() ) : array();
$out['colophon']        = page( fetch( "$url/colophon/" ) );
$out['colophon stored'] = $stored( '/colophon' );
$out['hidden']               = page( fetch( "$url/hidden/" ) );
$out['hidden stored']        = $stored( '/hidden' );
$out['hidden as editor']     = page( fetch( "$url/hidden/", array( $cookie( 'chief' ) ) ) );
$out['hidden as subscriber'] = page( fetch( "$url/hidden/", array( $cookie( 'reader' ) ) ) )['status'];
$out['hidden twin']          = fetch( "$url/hidden.md" )['status'];
$out['hidden bare']           = fetch( "$url/hidden" )['status'];
$out['hidden twin as editor'] = fetch( "$url/hidden.md", array( $cookie( 'chief' ) ) )['status'];
$terms                   = fetch( "$url/account/terms/" );
$out['terms anonymous']  = array( $terms['status'], str_contains( $terms['headers']['location'][0] ?? '', 'wp-login.php' ) );
$out['terms subscriber'] = page( fetch( "$url/account/terms/", array( $cookie( 'reader' ) ) ) );
$out['terms stored']     = $stored( '/account/terms' );
$out['terms twin']       = fetch( "$url/account/terms.md", array( $cookie( 'reader' ) ) )['status'];
$leaks                   = $public();
$out['leaks']            = array_values( array_filter( array( 'launch is on the ninth', 'Unannounced', 'Not for visitors yet', 'house rules', 'Member terms' ), static fn ( string $needle ): bool => str_contains( $leaks, $needle ) ) );
$out['llms']             = fetch( "$url/llms.txt" )['body'];
$byId         = fetch( "$url/?page_id=" . $out['guide stored']['id'] );
$out['by id'] = array( $byId['status'], $byId['headers']['location'][0] ?? null );

$guide = (int) $out['guide stored']['id'];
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
\SpacePress\Wp\Purges::flush();
wp_cache_delete( 'test_purges', 'options' );
$out['purged']            = array_merge( ...get_option( 'test_purges', array() ) );
$out['guide edited']      = page( fetch( "$url/guide/" ) );
$out['guide edited twin'] = fetch( "$url/guide.md" )['body'];
require_once ABSPATH . 'wp-admin/includes/post.php';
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
$out['preview as editor']     = page( fetch( $preview . $session( 'chief', 'post_preview_' . $guide ), array( $cookie( 'chief' ) ) ) );
$out['preview without nonce'] = fetch( $preview . 'nope', array( $cookie( 'chief' ) ) );
$out['preview anonymous']     = fetch( $preview . $session( 'chief', 'post_preview_' . $guide ) );
foreach ( array( 'preview without nonce', 'preview anonymous' ) as $key ) {
	$out[ $key ] = array( $out[ $key ]['status'], str_contains( $out[ $key ]['body'], 'Not saved yet.' ) );
}
$edit(
	'chief',
	array(
		'ID'            => $guide,
		'post_password' => 'open sesame',
	)
);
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
$out['unpublished'] = array( page( fetch( "$url/guide/" ) )['status'], fetch( "$url/guide.md" )['status'] );
$edit(
	'chief',
	array(
		'ID'          => $guide,
		'post_status' => 'publish',
	)
);
$out['republished'] = page( fetch( "$url/guide/" ) )['status'];

$app     = glob( $site->dir . '/content/plugins/spacepress-app-*' )[0];
$install = static function ( string $wpContent ) use ( $site, $app ): void {
	$site->stopServer();
	exec( 'rm -rf ' . escapeshellarg( $app ) );
	wpCopy( $wpContent . '/plugins/' . basename( $app ), $app );
};
$install( $argv[2] );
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
$out['second guide'] = page( fetch( "$url/guide/" ) );
$out['second hidden']        = page( fetch( "$url/hidden/" ) )['status'];
$out['second hidden stored'] = $stored( '/hidden' );
$edit(
	'chief',
	array(
		'ID'           => (int) $out['second colophon stored']['id'],
		'post_content' => "<!-- wp:paragraph -->\n<p>Kept by the site.</p>\n<!-- /wp:paragraph -->",
	)
);
delete_option( 'sp_approuter_content' );
$install( $argv[3] );
$site->startServer();
$url                = $site->url();
$out['third guide'] = array( page( fetch( "$url/guide/" ) )['status'], fetch( "$url/guide.md" )['status'] );
$out['third guide stored']        = $stored( '/guide' );
$out['third colophon anonymous']  = fetch( "$url/account/colophon/" )['status'];
$out['third colophon subscriber'] = page( fetch( "$url/account/colophon/", array( $cookie( 'reader' ) ) ) );
$out['third colophon stored']     = $stored( '/account/colophon' );
$out['third old colophon'] = $stored( '/colophon' );
$leaks                     = $public();
$out['third leaks']        = array_values( array_filter( array( 'Edited in the block editor', 'Field guide, revised', 'Members only colophon' ), static fn ( string $needle ): bool => str_contains( $leaks, $needle ) ) );
$guideId = (int) $out['third guide stored']['id'];
$edit(
	'chief',
	array(
		'ID'          => $guideId,
		'post_status' => 'publish',
	)
);
wp_cache_flush();
$out['third record'] = get_option( 'sp_approuter_content' )['pages']['/guide']['status'] ?? null;
$install( $argv[4] );
$site->startServer();
$url                        = $site->url();
$out['fourth guide']        = page( fetch( "$url/guide/" ) )['status'];
$out['fourth guide stored'] = $stored( '/guide' );
$out['fourth colophon route'] = page( fetch( "$url/colophon/" ) );
$out['fourth by id'] = fetch( "$url/?page_id=$guideId&q=it%27s" )['headers']['location'][0] ?? null;
wp_cache_flush();
$out['pages'] = array_map( 'intval', $GLOBALS['wpdb']->get_col( "SELECT COUNT(*) FROM {$GLOBALS['wpdb']->postmeta} m WHERE m.meta_key = '_sp_route' AND NOT EXISTS (SELECT 1 FROM {$GLOBALS['wpdb']->postmeta} c WHERE c.post_id = m.post_id AND c.meta_key = '_sp_code_page') GROUP BY m.meta_value" ) );

echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
