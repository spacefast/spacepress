<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';

$site = wpSite(
	'guard-boundaries',
	array(
		'wpContent' => $argv[1],
		'muPlugins' => array(
			'cache' => <<<'PHP'
<?php
function batcache_cancel(): void { header('X-Test-Batcache-Cancel: yes'); }
add_filter('login_url', static function (string $login, string $back): string {
    return isset($_SERVER['HTTP_X_TEST_SPLIT_SIGN_IN'])
        ? add_query_arg('redirect_to', urlencode($back), 'https://auth.example.test/login')
        : $login;
}, 10, 2);
PHP,
		),
	)
);
wp_set_current_user( 1 );
$db = \SpacePress\db();
$db->insert(
	'notes',
	array(
		'title'  => 'Renamed note',
		'slug'   => 'old-note',
		'status' => 'published',
	)
);
$id = (int) $db->findFirst( 'notes', array( 'where' => array( 'slug' => 'old-note' ) ) )['id'];
$db->update( 'notes', array( 'slug' => 'new-note' ), array( 'id' => $id ) );
$site->actAs( null );
$site->startServer();
$url = $site->url();

$html = (string) file_get_contents( "$url/links/" );
$doc  = new DOMDocument();
$doc->loadHTML( $html, LIBXML_NOERROR | LIBXML_NOWARNING );
$links = array();
$names = array();
foreach ( ( new DOMXPath( $doc ) )->query( '//main//a' ) as $link ) {
	$links[ trim( $link->textContent ) ] = array(
		$link->getAttribute( 'href' ),
		$link->hasAttribute( 'data-wp-on--click' ),
		$link->hasAttribute( 'data-wp-on--mouseenter' ),
	);
	if ( $link->hasAttribute( 'aria-label' ) ) {
		$names[ trim( $link->textContent ) ] = $link->getAttribute( 'aria-label' );
	}
	if ( $link->hasAttribute( 'reloaddocument' ) || $link->hasAttribute( 'target' ) ) {
		throw new RuntimeException( 'Unexpected link attribute: ' . $doc->saveHTML( $link ) );
	}
}
$expected = array(
	'Search'         => array( "$url/?s=drives", false, false ),
	'Post'           => array( "$url/?p=1#article", false, false ),
	'Feed'           => array( "$url/?feed=rss2", false, false ),
	'App'            => array( add_query_arg( 'redirect_to', urlencode( "$url/?view=compact#section" ), "$url/wp-login.php" ), false, false ),
	'Reload'         => array( '/links/?view=compact#section', false, false ),
	'Reload home'    => array( '/', false, false ),
	'Navigate'       => array( "$url/links/", true, true ),
	'Guarded reload' => array( add_query_arg( 'redirect_to', urlencode( "$url/?view=compact#section" ), "$url/wp-login.php" ), false, false ),
);
if ( $links !== $expected ) {
	throw new RuntimeException( 'Unexpected home links: ' . json_encode( $links, JSON_THROW_ON_ERROR ) );
}
if ( array( 'Feed' => 'Subscribe to the feed' ) !== $names ) {
	throw new RuntimeException( 'Unexpected accessible link names: ' . json_encode( $names, JSON_THROW_ON_ERROR ) );
}

$ch      = curl_init( "$url/notes/old-note/" );
$headers = array();
curl_setopt_array(
	$ch,
	array(
		CURLOPT_RETURNTRANSFER => true,
		CURLOPT_TIMEOUT        => 30,
		CURLOPT_HEADERFUNCTION => static function ( $ch, string $line ) use ( &$headers ): int {
			if ( str_starts_with( $line, 'HTTP/' ) ) {
				$headers = array();
			} elseif ( str_contains( $line, ':' ) ) {
				[$name, $value]                   = explode( ':', $line, 2 );
				$headers[ strtolower( $name ) ][] = trim( $value );
			}
			return strlen( $line );
		},
	)
);
$response   = curl_exec( $ch );
$directives = array_map( 'trim', explode( ',', strtolower( implode( ',', $headers['cache-control'] ?? array() ) ) ) );
if ( false === $response || curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ) !== 301
	|| ( $headers['location'] ?? array() ) !== array( "$url/notes/new-note/" )
	|| ! in_array( 'private', $directives, true )
	|| ! in_array( 'no-store', $directives, true )
	|| ( $headers['x-test-batcache-cancel'] ?? array() ) !== array( 'yes' ) ) {
	throw new RuntimeException( 'Unexpected guarded redirect: ' . json_encode( $headers ) );
}
// A whole batch of newer posts may have no eligible twin. The older public post and its
// archive must still be discoverable. Use the site's guarded kind route for those permalinks.
curl_setopt_array(
	$ch,
	array(
		CURLOPT_URL        => "$url/?view=compact",
		CURLOPT_HTTPHEADER => array( 'X-Test-Split-Sign-In: yes' ),
	)
);
$expectedSignIn = add_query_arg( 'redirect_to', urlencode( "$url/?view=compact" ), 'https://auth.example.test/login' );
if ( curl_exec( $ch ) === false || curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ) !== 302 || ( $headers['location'] ?? array() ) !== array( $expectedSignIn ) ) {
	throw new RuntimeException( 'Guard lost the configured sign-in host or return URL: ' . json_encode( $headers ) );
}

$public  = wp_insert_post(
	array(
		'post_type'   => 'post',
		'post_status' => 'publish',
		'post_title'  => 'Public directory record',
		'post_date'   => '2020-01-01 12:00:00',
	)
);
$archive = wp_insert_post(
	array(
		'post_type'   => 'page',
		'post_status' => 'publish',
		'post_title'  => 'Directory archive',
	)
);
update_option( 'show_on_front', 'page' );
update_option( 'page_for_posts', $archive );
// Filler posts: the category counts are recounted once at the end, not after each insert.
wp_defer_term_counting( true );
for ( $i = 0; $i < \SpacePress\Wp\MarkdownTwins::LLMS_LIMIT; ++$i ) {
	wp_insert_post(
		array(
			'post_type'   => 'post',
			'post_status' => 'publish',
			'post_title'  => "Hidden record $i",
		)
	);
}
wp_defer_term_counting( false );
$guardedPosts = static fn ( string $url, WP_Post $post ): string =>
	str_starts_with( $post->post_title, 'Hidden record' ) ? home_url( '/notes/' . $post->post_name . '/' ) : $url;
add_filter( 'post_link', $guardedPosts, 10, 2 );
$llms         = \SpacePress\Wp\MarkdownTwins::llms();
if ( ! str_contains( $llms, '[Public directory record]' ) || ! str_contains( $llms, '[All Posts]' ) || str_contains( $llms, 'Hidden record' ) ) {
	throw new RuntimeException( 'llms.txt lost an eligible post or exposed a guarded entry.' );
}

add_filter( 'pre_option_permalink_structure', static fn () => '', PHP_INT_MAX );
$plain = \SpacePress\Wp\MarkdownTwins::twin( get_permalink( $public ) );
$llms  = \SpacePress\Wp\MarkdownTwins::llms();
if ( ! str_contains( $plain, '?p=' . $public ) || ! str_contains( $llms, "[Public directory record]($plain)" ) || str_contains( $llms, 'the home page is' ) ) {
	throw new RuntimeException( 'Plain-permalink posts must remain discoverable while the actual home stays guarded.' );
}
// Even when guards reject every candidate, discovery bounds the work per post type.
wp_defer_term_counting( true );
for ( $i = 100; $i < 301; ++$i ) {
	wp_insert_post(
		array(
			'post_type'   => 'post',
			'post_status' => 'publish',
			'post_title'  => "Hidden record $i",
		)
	);
}
wp_defer_term_counting( false );
$batches = array();
add_action(
	'pre_get_posts',
	static function ( WP_Query $query ) use ( &$batches ): void {
		if ( $query->get( 'post_type' ) === 'post' && $query->get( 'posts_per_page' ) === 100 ) {
			$batches[] = $query->get( 'paged' );
		}
	}
);
$llms = \SpacePress\Wp\MarkdownTwins::llms();
if ( $batches !== array( 1, 2, 3 ) || str_contains( $llms, 'Hidden record' ) || str_contains( $llms, '[Public directory record]' ) ) {
	throw new RuntimeException( 'Guarded listings must stop after three batches: ' . json_encode( $batches ) );
}
$site->destroy();
