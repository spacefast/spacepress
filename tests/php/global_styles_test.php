<?php

declare(strict_types=1);

/*
 * WordPress's global styles are defaults: on a page the app renders they load before a plugin's late
 * styles and the app's own, so the app's rules win at equal specificity. Read from pages over HTTP.
 */

putenv( 'SP_WP_THEMES=1' ); // the served site renders pages

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$pages  = array( 'plain', 'blocks' );
$layout = array(
	'layouts'  => array(),
	'styles'   => array( 'site-0123abcd.css' ),
	'guards'   => array(),
	'error'    => null,
	'preloads' => array(),
);
$routes = array();
$files  = array();
foreach ( $pages as $name ) {
	$routes[] = $layout + array(
		'id'      => $name,
		'pattern' => "/$name",
		'page'    => "app/$name/page.tsx",
		'handler' => null,
		'kind'    => null,
	);

	$files[ "app/$name/page.tsx" ] = array(
		'component' => "{$name}_page",
		'metadata'  => null,
		'guard'     => null,
		'signature' => null,
		'search'    => null,
		'methods'   => array(),
	);
}
$site = wpSite(
	'global-styles',
	array(
		'schema'    => array(
			'name'        => 'shop',
			'collections' => array(),
			'app'         => array(
				'routes'      => $routes,
				'routeIndex'  => array(
					'literal'         => array(
						'/plain'  => 0,
						'/blocks' => 1,
					),
					'dynamic'         => array(),
					'dynamicSpecs'    => array(),
					'dynamicByPrefix' => array(),
					'dynamicWildcard' => array(),
				),
				'pageLayout'  => $layout,
				'purgeRoutes' => array(),
				'reserved'    => array( 'wp-admin', 'wp-json' ),
				'files'       => $files,
			),
		),
		'functions' => <<<'PHP'
use SpacePress\Html;

function plain_page(): Html { return Html::raw( '<p>Hello</p>' ); }
function blocks_page(): Html {
	return Html::raw( \do_blocks( '<!-- wp:buttons --><div class="wp-block-buttons"><!-- wp:button --><div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="/plain/">Go</a></div><!-- /wp:button --></div><!-- /wp:buttons -->' ) );
}
PHP,
		'muPlugins' => array(
			'styles' => <<<'PHP'
<?php
add_action( 'wp_head', static function (): void {
	wp_register_style( 'late-plugin', false, array(), null );
	wp_enqueue_style( 'late-plugin' );
	wp_add_inline_style( 'late-plugin', '.late{color:red}' );
}, 5 );
// A site that loads every block's styles: WordPress prints the global ones in the head itself.
if ( isset( $_SERVER['HTTP_X_TEST_ALL_BLOCKS'] ) ) {
	add_filter( 'should_load_block_assets_on_demand', '__return_false', PHP_INT_MAX );
}
PHP,
		),
	)
);
$assets = $site->plugin()->dir . '/' . \SpacePress\Assets::DIR;
if ( ! is_dir( $assets ) ) {
	mkdir( $assets, 0777, true );
}
file_put_contents( $assets . 'site-0123abcd.css', 'body{padding:24px}' );
wp_set_current_user( 1 );
wp_insert_post(
	array(
		'post_type'    => 'page',
		'post_title'   => 'Notes',
		'post_name'    => 'notes',
		'post_status'  => 'publish',
		'post_content' => '<!-- wp:paragraph --><p>Hello</p><!-- /wp:paragraph -->',
	)
);
$site->actAs( null );
$site->startServer();
$url    = $site->url();
$styles = array( 'global-styles-inline-css', 'late-plugin-inline-css', 'spacepress-app-site-0123abcd-css-inline-css' );
foreach ( array( '/plain/', '/blocks/', '/notes/' ) as $path ) {
	foreach ( array(
		''                      => array(),
		' with every block\'s styles' => array( 'X-Test-All-Blocks: 1' ),
	) as $which => $headers ) {
		$page = wpHttp( $url . $path, headers: $headers );
		eq( "$path answers$which", $page['status'], 200 );
		[$head, $body] = explode( '</head>', $page['body'], 2 );
		preg_match_all( '/<style id=["\']([^"\']+)["\']/', $head, $ids );
		eq( "$path loads the global styles before the others$which", array_values( array_intersect( $ids[1], $styles ) ), $styles );
		check( "$path has them in the head only$which", ! str_contains( $body, 'global-styles-inline-css' ) );
		preg_match( '/<style id=["\']global-styles-inline-css["\'][^>]*>(.*?)<\/style>/s', $head, $css );
		eq( "$path has them once$which", substr_count( $css[1] ?? '', ':where(body)' ), 1 );
	}
}

finish( 'global_styles' );
