<?php

declare(strict_types=1);

/*
 * WordPress's global styles are defaults: on a page the app renders they load before a plugin's late
 * styles and the app's own, so the app's rules win at equal specificity. What a plugin takes away stays
 * away, and what a late block adds is still printed. Read from pages over HTTP.
 */

putenv( 'SP_WP_THEMES=1' ); // the served site renders pages

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$pages  = array( 'plain', 'blocks', 'quote' );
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
						'/quote'  => 2,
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
function quote_page(): Html { return Html::raw( \test_quote() ); }
PHP,
		'muPlugins' => array(
			'styles' => <<<'PHP'
<?php
add_action( 'wp_head', static function (): void {
	wp_register_style( 'late-plugin', false, array(), null );
	wp_enqueue_style( 'late-plugin' );
	wp_add_inline_style( 'late-plugin', '.late{color:red}' );
}, 5 );
// A block with global styles of its own, which WordPress adds only to a page that has the block.
add_filter( 'wp_theme_json_data_default', static fn ( WP_Theme_JSON_Data $data ): WP_Theme_JSON_Data => $data->update_with(
	array(
		'version' => 3,
		'styles'  => array( 'blocks' => array( 'core/quote' => array( 'color' => array( 'text' => '#123456' ) ) ) ),
	)
) );
function test_quote(): string {
	return do_blocks( '<!-- wp:quote --><blockquote class="wp-block-quote"><p>Quote</p></blockquote><!-- /wp:quote -->' );
}
// What a plugin does to them: `X-Test-Plugin: <what>`.
$plugin  = $_SERVER['HTTP_X_TEST_PLUGIN'] ?? '';
$dequeue = static fn () => wp_dequeue_style( 'global-styles' );
if ( 'late block' === $plugin ) {
	add_action( 'wp_body_open', static function (): void {
		echo test_quote();
	} );
} elseif ( 'adds as the footer prints' === $plugin ) {
	// Registered in the footer, for just before WordPress prints its scripts and styles (10).
	add_action( 'wp_footer', static function (): void {
		add_action( 'wp_print_footer_scripts', static fn () => wp_add_inline_style( 'global-styles', '.added{color: #123456}' ), 9 );
	} );
} elseif ( str_starts_with( $plugin, 'adds on ' ) ) {
	add_action( substr( $plugin, 8 ), static fn () => wp_add_inline_style( 'global-styles', '.added{color: #123456}' ), 5 );
} elseif ( 'deregisters' === $plugin ) {
	// Added after WordPress's own at this priority, which prints the head's styles.
	add_action( 'wp_head', static fn () => wp_deregister_style( 'global-styles' ), 8 );
} elseif ( 'removes' === $plugin ) {
	add_action( 'init', static function (): void {
		remove_action( 'wp_enqueue_scripts', 'wp_enqueue_global_styles' );
		remove_action( 'wp_footer', 'wp_enqueue_global_styles', 1 );
	} );
} elseif ( '' !== $plugin ) {
	add_action( $plugin, $dequeue, 20 );
}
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

// How often the page prints the global styles and the quote's own, in the head and after it.
$printed = static function ( string $path, string $plugin, bool $all = false ) use ( $url ): array {
	$page = wpHttp( $url . $path, headers: array( "X-Test-Plugin: $plugin", ...( $all ? array( 'X-Test-All-Blocks: 1' ) : array() ) ) )['body'];
	preg_match_all( '/<style[^>]*\bid=["\']([^"\']+)["\']/', $page, $ids );
	eq( "$path has no two styles with one id: $plugin" . ( $all ? ', every block' : '' ), array_values( array_diff_assoc( $ids[1], array_unique( $ids[1] ) ) ), array() );

	return array_map(
		static fn ( string $part ): array => array( substr_count( $part, ':where(body)' ), substr_count( $part, 'color: #123456' ) ),
		explode( '</head>', $page, 2 )
	);
};
// Every block's styles on: WordPress enqueues them with every plugin's styles, where a plugin can dequeue them.
eq( 'a plugin dequeues them', $printed( '/plain/', 'wp_enqueue_scripts', true ), array( array( 0, 0 ), array( 0, 0 ) ) );
eq( 'also while styles are printed', $printed( '/plain/', 'wp_print_styles', true ), array( array( 0, 0 ), array( 0, 0 ) ) );
eq( 'a late block finds its styles there', $printed( '/plain/', 'late block', true ), array( array( 1, 1 ), array( 0, 0 ) ) );
// On demand, WordPress enqueues them in the footer: a dequeue before that takes nothing away.
eq( 'on demand, an early dequeue comes before them', $printed( '/plain/', 'wp_enqueue_scripts' ), array( array( 1, 0 ), array( 0, 0 ) ) );
eq( 'one while the head prints leaves the footer\'s', $printed( '/plain/', 'wp_print_styles' ), array( array( 0, 0 ), array( 1, 0 ) ) );
eq( 'a plugin removes them', $printed( '/plain/', 'removes' ), array( array( 0, 0 ), array( 0, 0 ) ) );
// A block the head knew nothing of, and one it did.
eq( 'a late block\'s styles are printed once', $printed( '/plain/', 'late block' ), array( array( 1, 0 ), array( 0, 1 ) ) );
eq( 'and not again for a block the page has', $printed( '/quote/', 'late block' ), array( array( 1, 1 ), array( 0, 0 ) ) );
eq( 'nor when a plugin deregisters them once printed', $printed( '/plain/', 'deregisters' ), array( array( 1, 0 ), array( 0, 0 ) ) );
// A plugin's own CSS, added to them after the head: printed once too.
foreach ( array( 'wp_body_open', 'wp_footer' ) as $hook ) {
	eq( "what a plugin adds on $hook is printed", $printed( '/plain/', "adds on $hook" ), array( array( 1, 0 ), array( 0, 1 ) ) );
}
eq( 'and what it adds as the footer prints', $printed( '/plain/', 'adds as the footer prints' ), array( array( 1, 0 ), array( 0, 1 ) ) );

finish( 'global_styles' );
