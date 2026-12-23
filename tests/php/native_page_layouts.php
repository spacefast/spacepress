<?php

declare(strict_types=1);

/*
 * Native WordPress Pages render inside the app's React layout (tests/app_router.rs
 * `native_wordpress_pages_render_inside_react_layouts`): verifies an app's React layout wraps
 * native WordPress Pages and unrouted 404s cleanly with zero Twenty Twenty-Five header/footer,
 * and that `Editing::pages_relevant()` ignores unedited WordPress installer pages.
 *
 *   SP_WP_THEMES=1 php tests/php/native_page_layouts.php <label> <wp-content dir>
 */

require __DIR__ . '/wp.php';

function fetch_page( string $url, string $cookie = '' ): array {
	$ch    = curl_init( $url );
	$cache = '';
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_FOLLOWLOCATION => true,
			CURLOPT_MAXREDIRS      => 1,
			CURLOPT_TIMEOUT        => 30,
			CURLOPT_COOKIE         => $cookie,
			CURLOPT_HEADERFUNCTION => static function ( $ch, string $line ) use ( &$cache ): int {
				if ( str_starts_with( strtolower( $line ), 'cache-control:' ) ) {
					$cache = trim( explode( ':', $line, 2 )[1] );
				}
				return strlen( $line );
			},
		)
	);
	$body = (string) curl_exec( $ch );
	return array(
		'status' => (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ),
		'body'   => $body,
		'cache'  => $cache,
	);
}

$site = wpSite(
	$argv[1],
	array(
		'wpContent' => $argv[2],
		'users'     => array( 'reader' => 'subscriber', 'writer' => 'author' ),
		'muPlugins' => array(
			'uncached' => <<<'PHP'
<?php
add_action('sp_purge_urls', static function (array $paths): void {
    $GLOBALS['test_purged'] = array_merge($GLOBALS['test_purged'] ?? [], $paths);
});
add_shortcode('uncached', static function (): string {
    defined('DONOTCACHEPAGE') || define('DONOTCACHEPAGE', true);
    return 'Yours alone.';
});
add_action('wp_footer', static function (): void {
    is_page('late-cart') && define('DONOTCACHEPAGE', true);
});
PHP,
		),
	)
);
wp_set_current_user( 1 );

$plugin = \SpacePress\Wp\Runtime::plugin();
if ( null === $plugin ) {
	throw new RuntimeException( 'Expected SpacePress runtime plugin to be booted.' );
}

// Immediately after WP install: Sample Page (#2) and Privacy Policy (#3) are unedited starter pages.
$relevant_fresh = \SpacePress\Wp\Editing::pages_relevant( $plugin );

// Before a first save there is no permalink from which to infer the layout.
require_once dirname( __DIR__, 2 ) . '/runtime/admin/lib/inplace.php';
require_once dirname( __DIR__, 2 ) . '/runtime/admin/lib/new-from-page.php';
$canvas = static function ( int $id ): ?string {
	$request       = new WP_REST_Request( 'GET' );
	$request['id'] = $id;
	return sp_admin_page_canvas( $request )->get_data()['layout'];
};
$draft = wp_insert_post( array(
	'post_type'   => 'page',
	'post_status' => 'auto-draft',
	'post_title'  => 'Auto Draft',
) );
$draft_layout = $canvas( $draft );

// Add a custom native WordPress Page (not backed by page.md or page.tsx).
$custom_id = wp_insert_post(
	array(
		'post_type'    => 'page',
		'post_title'   => 'Legal Notice',
		'post_name'    => 'legal-notice',
		'post_status'  => 'publish',
		'post_content' => '<!-- wp:paragraph --><p>Native WordPress page content.</p><!-- /wp:paragraph -->',
	),
	true
);
if ( is_wp_error( $custom_id ) ) {
	throw new RuntimeException( $custom_id->get_error_message() );
}
$relevant_after_custom = \SpacePress\Wp\Editing::pages_relevant( $plugin );

$saved_layout = $canvas( $custom_id );
// A shortcode asks page caches to leave its page alone, as many plugins' do.
wp_insert_post(
	array(
		'post_type'    => 'page',
		'post_title'   => 'Cart like',
		'post_name'    => 'cart-like',
		'post_status'  => 'publish',
		'post_content' => '[uncached]',
	)
);
wp_insert_post(
	array(
		'post_type'   => 'page',
		'post_title'  => 'Late cart',
		'post_name'   => 'late-cart',
		'post_status' => 'publish',
	)
);
wp_insert_post(
	array(
		'post_type'     => 'page',
		'post_title'    => 'Private preview',
		'post_name'     => 'private-preview',
		'post_status'   => 'publish',
		'post_password' => 'locked',
		'post_content'  => 'Unpublished body',
		'post_excerpt'  => 'Unpublished excerpt',
	)
);
$site->actAs( null );
$site->startServer();
$url = $site->url();
require_once ABSPATH . WPINC . '/class-phpass.php';
$cookie = static fn ( string $password ): string => 'wp-postpass_' . COOKIEHASH . '=' . rawurlencode( ( new PasswordHash( 8, true ) )->HashPassword( $password ) );

// The installer's sample page: hidden while untouched, a page like any other once edited.
$sample = static function () use ( $url ): array {
	return array(
		'page'    => fetch_page( "$url/sample-page/" )['status'],
		'id'      => fetch_page( "$url/?page_id=2" )['status'],
		'twin'    => fetch_page( "$url/sample-page.md" )['status'],
		'sitemap' => str_contains( fetch_page( "$url/wp-sitemap-posts-page-1.xml" )['body'], '/sample-page/' ),
		'listed'  => str_contains( fetch_page( "$url/wp-sitemap-posts-page-1.xml" )['body'], '/legal-notice/' ),
	);
};
$sample_untouched = $sample();
// Someone's own page, imported at #2 with the installer's title, slug and dates.
$sample_text = get_post( 2 )->post_content;
$wpdb->update( $wpdb->posts, array( 'post_content' => '<!-- wp:paragraph --><p>We bake bread in Ghent.</p><!-- /wp:paragraph -->' ), array( 'ID' => 2 ) );
clean_post_cache( 2 );
$sample_imported = $sample();
$wpdb->update( $wpdb->posts, array( 'post_content' => $sample_text ), array( 'ID' => 2 ) );
clean_post_cache( 2 );
// Chosen as the posts page, it is the owner's.
update_option( 'page_for_posts', 2 );
$sample_chosen = $sample();
delete_option( 'page_for_posts' );
wp_update_post(
	array(
		'ID'           => 2,
		'post_content' => 'Edited sample.',
	)
);
$sample_edited = $sample();

$summary = static function ( array $res ): array {
	return $res + array(
		'hasThemeParts' => str_contains( $res['body'], 'wp-block-template-part' ) || str_contains( $res['body'], 'wp-block-page-list' ),
		'template'      => preg_match( '/data-sp-template="([^"]*)"/', $res['body'], $m ) === 1 ? $m[1] : null,
	);
};

// Each write purges the address the page was cached under, also one it no longer has.
$purges  = static function ( string $path, callable $write ) use ( $url ): array {
	\SpacePress\Wp\Purges::flush();
	$cache                  = fetch_page( $url . $path )['cache'];
	$GLOBALS['test_purged'] = array();
	$write();
	\SpacePress\Wp\Purges::flush();
	return array( str_starts_with( $cache, 'public' ), in_array( $path, $GLOBALS['test_purged'], true ) );
};
$publish = static fn ( string $title, array $more = array() ): int => wp_insert_post(
	$more + array(
		'post_type'    => 'page',
		'post_title'   => $title,
		'post_name'    => sanitize_title( $title ),
		'post_status'  => 'publish',
		'post_content' => "$title body",
	)
);
$parent  = $publish( 'Parent' );
$child   = $publish( 'Child', array( 'post_parent' => $parent ) );
$orphan  = $publish( 'Orphan', array( 'post_parent' => $publish( 'Leaving' ) ) );
$entry   = $publish( 'Entry', array( 'post_type' => 'post' ) );
$comment = wp_insert_comment( array( 'comment_post_ID' => $entry, 'comment_content' => 'Buy now', 'comment_approved' => 1 ) );
$fronts  = array( $publish( 'Front one' ), $publish( 'Front two' ) );
$purged  = array(
	'parent renamed' => $purges( '/parent/child/', static fn () => wp_update_post( array( 'ID' => $parent, 'post_name' => 'moved' ) ) ),
);
// A render that began before the last write can refill the old address: the next write purges it again.
$GLOBALS['test_purged'] = array();
wp_update_post( array( 'ID' => $child, 'post_status' => 'private' ) );
\SpacePress\Wp\Purges::flush();
$purged['then hidden']    = in_array( '/parent/child/', $GLOBALS['test_purged'], true );
$purged['parent deleted'] = $purges( '/leaving/orphan/', static fn () => wp_delete_post( (int) get_post( $orphan )->post_parent, true ) );
$purged['comment spam']   = $purges( (string) wp_parse_url( get_permalink( $entry ), PHP_URL_PATH ), static fn () => wp_spam_comment( $comment ) );
if ( 'layout-only' === $argv[1] ) {
	update_option( 'show_on_front', 'page' );
	update_option( 'page_on_front', $fronts[0] );
	$purges( '/', static fn () => update_option( 'page_on_front', $fronts[1] ) );
	$purged['front page'] = in_array( '/*', $GLOBALS['test_purged'], true );
	update_option( 'show_on_front', 'posts' );
}
$login = static fn ( string $user ): string => substr( wpCookieHeader( wpLoginCookie( $site->userId( $user ) ) ), strlen( 'Cookie: ' ) );
// An author previews their own draft, whatever the kind's read rule says about drafts.
$previews = array();
foreach ( array( 'notes', 'memos' ) as $kind ) {
	$type = $plugin->schema->hasCollection( $kind ) ? $plugin->schema->collection( $kind )['wp']['postType'] : null;
	if ( null !== $type ) {
		$draft             = $publish( "Draft of $kind", array( 'post_type' => $type, 'post_status' => 'draft', 'post_author' => $site->userId( 'writer' ) ) );
		$see               = static fn ( string $as ): array => array( ( $r = fetch_page( "$url/?post_type=$type&p=$draft&preview=true", $as ) )['status'], str_contains( $r['body'], "Draft of $kind body" ) );
		$previews[ $kind ] = array( 'writer' => $see( $login( 'writer' ) ), 'reader' => $see( $login( 'reader' ) ), 'visitor' => $see( '' ) );
	}
}
// The kind's read rule holds on WordPress's own address too.
$rules = array();
foreach ( array( 'Members note', 'Locked note' ) as $title ) {
	$publish( $title, array( 'post_type' => 'post', 'post_password' => 'Locked note' === $title ? 'locked' : '' ) );
	$path            = (string) wp_parse_url( get_permalink( get_page_by_path( sanitize_title( $title ), OBJECT, 'post' ) ), PHP_URL_PATH );
	$rules[ $title ] = array_map(
		static function ( string $with ) use ( $url, $path, $title ): array {
			$answer = fetch_page( $url . $path, $with );
			return array( $answer['status'], $answer['cache'], str_contains( $answer['body'], "$title body" ), str_contains( $answer['body'], 'post_password' ) );
		},
		array(
			'visitor'  => '',
			'unlocked' => $cookie( 'locked' ),
			'reader'   => $login( 'reader' ),
		)
	);
}

echo json_encode(
	array(
		'purged'                => $purged,
		'rules'                 => $rules,
		'previews'              => $previews,
		'native_cart_cookie'    => fetch_page( "$url/legal-notice/", \SpacePress\Commerce\Module::sessionCookie() . '=1' )['cache'],
		'stylesheet'            => get_stylesheet(),
		'draft_layout'          => $draft_layout,
		'saved_layout'          => $saved_layout,
		'relevant_fresh'        => $relevant_fresh,
		'relevant_after_custom' => $relevant_after_custom,
		'home'                  => $summary( fetch_page( "$url/" ) ),
		'native_slug'           => $summary( fetch_page( "$url/legal-notice/" ) ),
		'native_other_query'    => fetch_page( "$url/legal-notice/?sort=new" )['cache'],
		'native_opted_out'      => fetch_page( "$url/cart-like/" )['cache'],
		'native_opted_out_late' => fetch_page( "$url/late-cart/" )['cache'],
		'native_viewer_cookie'  => fetch_page( "$url/legal-notice/", 'comment_author_x=Ada' )['cache'],
		'native_id'             => $summary( fetch_page( "$url/?page_id=$custom_id" ) ),
		'protected'             => $summary( fetch_page( "$url/private-preview/" ) ),
		'wrong_password'        => $summary( fetch_page( "$url/private-preview/", $cookie( 'wrong' ) ) ),
		'unlocked'              => $summary( fetch_page( "$url/private-preview/", $cookie( 'locked' ) ) ),
		'sample_untouched'      => $sample_untouched,
		'sample_imported'       => $sample_imported,
		'sample_chosen'         => $sample_chosen['sitemap'],
		'sample_edited'         => $sample_edited,
		'missing'               => $summary( fetch_page( "$url/does-not-exist/" ) ),
	),
	JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT
), "\n";
$site->destroy();
