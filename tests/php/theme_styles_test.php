<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$site       = wpSite(
	'theme-styles',
	array(
		'schema' => array(
			'name'        => 'theme-styles',
			'collections' => array(),
			// `defineConfig({ meta, style })` as the build writes them into schema.php.
			'meta'        => array(
				'title'       => 'Kitchen',
				'description' => 'Recipes and more',
				'logo'        => array(
					'kind' => 'url',
					'url'  => 'https://cdn.example.test/logo.svg',
				),
				'favicon'     => array(
					'kind' => 'url',
					'url'  => 'https://cdn.example.test/icon.svg',
				),
				'ogImage'     => array(
					'kind'  => 'asset',
					'url'   => 'sp/app/assets/meta-og-0123456789ab.png',
					'asset' => 'meta-og-0123456789ab.png',
				),
			),
			'loginFonts'  => array(
				'stylesheets' => array( 'https://fonts-api.wp.com/css2?family=Inter:wght@400;600;700&display=swap', 'https://evil.example.test/font.css' ),
				'families'    => array(
					'sans'    => "'Inter', system-ui, -apple-system, sans-serif",
					'heading' => 'Georgia, serif;}body{display:none',
				),
			),
		),
	)
);
// `defineConfig({ style })`: its runtime token sheet is inlined wherever block assets load (the
// site and the editor canvas) and when `ThemeStyles::enqueue()` runs.
$plugin = \SpacePress\Wp\Runtime::plugin();
@mkdir( $plugin->dir . '/sp/app', 0777, true );
file_put_contents( $plugin->dir . '/' . \SpacePress\Wp\ThemeStyles::TOKENS, ':root{--primary:#4f46e5;--radius:0.75rem;}' );
\SpacePress\Wp\ThemeStyles::register( $plugin );
do_action( 'enqueue_block_assets' );
check( 'the token sheet loads with block assets', wp_style_is( 'spacepress-theme-tokens', 'enqueued' ) );
eq( 'the token sheet is the build\'s file', implode( '', wp_styles()->get_data( 'spacepress-theme-tokens', 'after' ) ), ':root{--primary:#4f46e5;--radius:0.75rem;}' );

unlink( $plugin->dir . '/' . \SpacePress\Wp\ThemeStyles::TOKENS );

// `defineConfig({ meta })`: page heads start from the site's title, description and card, and a
// page's own metadata overrides them; a layout's title template doesn't wrap the site title.
update_option( 'blogname', '' );
$head = \SpacePress\Wp\AppRouter::head( array() );
eq( 'the site title is the default title', $head['title'], 'Kitchen' );
eq( 'the site description is the default description', $head['description'] ?? null, 'Recipes and more' );
check( 'the site card is the default Open Graph image', str_ends_with( (string) ( $head['openGraph']['image'] ?? '' ), '/sp/app/assets/meta-og-0123456789ab.png' ), (string) wp_json_encode( $head ) );
$head = \SpacePress\Wp\AppRouter::head(
	array(
		array( 'title' => array( 'template' => '%s · Kitchen' ) ),
		array(
			'title'       => 'Soup',
			'description' => 'Hot',
			'openGraph'   => array( 'image' => '/soup.png' ),
		),
	)
);
eq( 'a page title wins, inside the layout template', $head['title'], 'Soup · Kitchen' );
eq( 'a page description wins', $head['description'], 'Hot' );
eq( 'a page card wins', $head['openGraph']['image'], '/soup.png' );
eq( 'a template does not wrap the site title', \SpacePress\Wp\AppRouter::head( array( array( 'title' => array( 'template' => '%s · X' ) ) ) )['title'], 'Kitchen' );
update_option( 'blogname', 'Owner Name' );
update_option( 'blogdescription', 'Owner Description' );
eq( 'the configured name wins over a saved option', get_bloginfo( 'name' ), 'Kitchen' );
eq( 'the configured tagline wins over a saved option', get_bloginfo( 'description' ), 'Recipes and more' );
eq( 'and reaches page heads', \SpacePress\Wp\AppRouter::head( array() )['title'], 'Kitchen' );
eq( 'the site icon uses the config', get_site_icon_url(), 'https://cdn.example.test/icon.svg' );
ob_start();
wp_site_icon();
$icons = ob_get_clean();
check( 'WordPress emits the configured icon', str_contains( $icons, 'https://cdn.example.test/icon.svg' ), $icons );
check( 'an SVG favicon is the 32x32 browser icon', str_contains( $icons, '<link rel="icon" href="https://cdn.example.test/icon.svg" sizes="32x32" />' ), $icons );
check( 'an SVG favicon is no touch icon, larger icon or tile image', ! str_contains( $icons, 'apple-touch-icon' ) && ! str_contains( $icons, '192x192' ) && ! str_contains( $icons, 'msapplication-TileImage' ), $icons );
// A plugin's own tag for the same file stays, whichever side of SpacePress's filter it runs on.
$mask = static function ( array $tags ): array {
	$tags[] = '<link rel="mask-icon" href="' . esc_url( get_site_icon_url() ) . '" />';
	return $tags;
};
add_filter( 'site_icon_meta_tags', $mask, 5 );
ob_start();
wp_site_icon();
$icons = ob_get_clean();
remove_filter( 'site_icon_meta_tags', $mask, 5 );
check( 'a plugin tag added before SpacePress filters stays', str_contains( $icons, 'rel="mask-icon"' ), $icons );
// A PNG favicon keeps every size WordPress prints.
$meta     = new ReflectionProperty( \SpacePress\Wp\SiteMeta::class, 'meta' );
$previous = $meta->getValue();
$meta->setValue(
	null,
	array(
		'favicon' => array(
			'kind' => 'url',
			'url'  => 'https://cdn.example.test/icon.png',
		),
	) + $previous
);
ob_start();
wp_site_icon();
$icons = ob_get_clean();
$meta->setValue( null, $previous );
check( 'a PNG favicon keeps the touch icon, larger icon and tile image', str_contains( $icons, '<link rel="apple-touch-icon" href="https://cdn.example.test/icon.png" />' ) && str_contains( $icons, 'sizes="192x192"' ) && str_contains( $icons, 'msapplication-TileImage' ), $icons );
$logo = get_custom_logo();
check( 'WordPress emits the configured logo', str_contains( $logo, 'https://cdn.example.test/logo.svg' ), $logo );

// `merge: "next"`: a page's field replaces its layouts' whole, as in Next.js, where SpacePress joins them key by key.
$layers = array(
	array( 'merge' => 'next', 'title' => array( 'default' => 'Garden', 'template' => '%s | Garden' ), 'viewport' => array( 'themeColor' => '#112233', 'viewportFit' => 'cover' ), 'robots' => array( 'index' => true, 'googleBot' => array( 'max-snippet' => 50 ) ), 'openGraph' => array( 'siteName' => 'Garden', 'images' => '/a.png' ), 'other' => array( 'a' => '1' ), 'htmlClass' => 'one' ),
	array( 'title' => 'Bean', 'openGraph' => array( 'title' => 'Own' ), 'other' => array( 'b' => 2 ), 'robots' => 'noindex, nofollow', 'htmlClass' => 'two' ),
);
$head = \SpacePress\Wp\AppRouter::head( $layers, '/bean' );
$tags = \SpacePress\Wp\AppRouter::social( $head );
eq( 'the layout template wraps the title', $head['title'], 'Bean | Garden' );
eq( 'the viewport is written in Next.js\'s order', $head['viewport'], 'width=device-width, initial-scale=1, viewport-fit=cover' );
check( 'a theme color given as text is printed', substr_count( $tags, '<meta name="theme-color" content="#112233">' ) === 1, $tags );
check( 'a page\'s openGraph replaces the layout\'s', str_contains( $tags, 'property="og:title" content="Own"' ) && ! str_contains( $tags, 'og:site_name' ) && ! str_contains( $tags, 'og:image' ), $tags );
check( 'other adds up', str_contains( $tags, 'name="a" content="1"' ) && str_contains( $tags, 'name="b" content="2"' ), $tags );
eq( 'robots rules written as text stay as written', $head['robots'], array( 'rules' => 'noindex, nofollow', 'index' => false ) );
check( 'and the layout\'s googlebot rules went with its robots', ! str_contains( $tags, 'googlebot' ), $tags );
eq( 'classes of the document add up', $head['htmlClass'], 'one two' );
unset( $layers[0]['merge'] );
$joined = \SpacePress\Wp\AppRouter::head( $layers, '/bean' );
eq( 'without it, openGraph is joined key by key', $joined['openGraph']['siteName'] ?? null, 'Garden' );

// A layout's generic links and the page's canonical share one document head.
$head = \SpacePress\Wp\AppRouter::head(
	array(
		array(
			'links' => array(
				array(
					'rel'  => 'CANONICAL',
					'href' => '/old/',
				),
				array(
					'rel'      => "alternate\tCanonical",
					'href'     => '/fr/',
					'hreflang' => 'fr',
				),
				array(
					'rel'      => 'alternate',
					'href'     => '/fr/',
					'hreflang' => 'fr',
				),
			),
		),
		array( 'canonical' => '/guide/' ),
	)
);
eq( 'a page owns the canonical', $head['canonical'], '/guide/' );
eq(
	'only the non-canonical relations survive, once',
	$head['links'],
	array(
		array(
			'rel'      => 'alternate',
			'href'     => '/fr/',
			'hreflang' => 'fr',
		),
	)
);
$head = \SpacePress\Wp\AppRouter::head(
	array(
		array(
			'links' => array(
				\SpacePress\JsUndefined::Value,
				array(
					'rel'  => 'canonical',
					'href' => 'https://example.test/guide/',
				),
			),
		),
		array(
			'links' => array(
				array(
					'rel'  => 'canonical',
					'href' => 'https://example.test/page/',
				),
			),
		),
	)
);
eq( 'a link-only canonical follows page precedence', $head['canonical'] ?? null, 'https://example.test/page/' );
check( 'the social card uses that URL', str_contains( \SpacePress\Wp\AppRouter::social( $head ), 'property="og:url" content="https://example.test/page/"' ) );
// openGraph.url names the card's URL apart from the canonical (#738): a noindex page has none.
check(
	'openGraph.url prints og:url on a page without a canonical',
	str_contains( \SpacePress\Wp\AppRouter::social( array( 'openGraph' => array( 'url' => 'https://example.test/typo/' ) ) ), 'property="og:url" content="https://example.test/typo/"' )
);
$both = \SpacePress\Wp\AppRouter::social(
	array(
		'canonical' => 'https://example.test/page/',
		'openGraph' => array( 'url' => 'https://example.test/share/' ),
	)
);
eq( 'openGraph.url wins over the canonical', array( substr_count( $both, 'og:url' ), str_contains( $both, 'content="https://example.test/share/"' ) ), array( 1, true ) );
check( 'a path in openGraph.url is made absolute', (bool) preg_match( '#property="og:url" content="https?://[^"]+/typo/"#', \SpacePress\Wp\AppRouter::social( array( 'openGraph' => array( 'url' => '/typo/' ) ) ) ) );
$page_urls = json_decode( (string) file_get_contents( dirname( __DIR__ ) . '/fixtures/page-urls.json' ), true );
eq(
	'computed metadata takes the page URLs the compiler takes',
	array_map( static fn ( array $urls ): array => array_values( array_filter( $urls, \SpacePress\Wp\AppRouter::page_url( ... ) ) ), $page_urls ),
	array(
		'accepted' => $page_urls['accepted'],
		'refused'  => array(),
	)
);
eq( 'only the undefined slot remains in generic links', $head['links'], array( \SpacePress\JsUndefined::Value ) );

// `style`'s sign-in fonts: only WordPress.com's font CDN, and only single CSS values.
\SpacePress\Wp\ThemeStyles::login( \SpacePress\Wp\Runtime::plugin()->schema->login_fonts() );
check( 'the CDN font loads', wp_style_is( 'spacepress-login-font-0', 'enqueued' ) );
check( 'another host does not', ! wp_style_is( 'spacepress-login-font-1', 'registered' ) );
$login = implode( '', wp_styles()->get_data( 'spacepress-login', 'after' ) );
eq( 'the form takes the sans stack, and an unsafe stack is dropped', $login, "body.login{font-family:'Inter', system-ui, -apple-system, sans-serif;}" );

do_action( 'login_enqueue_scripts' );
$branding = implode( '', wp_styles()->get_data( 'login', 'after' ) );
check( 'the sign-in screen uses the configured logo', str_contains( $branding, 'https://cdn.example.test/logo.svg' ), $branding );

// Bundled fonts in `sp/app/theme-styles.php` emit `@font-face` rules pointing at immutable asset URLs.
file_put_contents(
	$plugin->dir . '/sp/app/theme-styles.php',
	"<?php return array('data' => null, 'layer' => null, 'tokens' => null, 'fonts' => array(array('family' => 'Geist', 'file' => 'font-geist-a1b2c3d4e5f6.woff2', 'weight' => '400 700', 'style' => 'normal', 'unicodeRange' => 'U+0000-00FF')));\n"
);
wp_dequeue_style( 'spacepress-theme-tokens' );
wp_deregister_style( 'spacepress-theme-tokens' );
\SpacePress\Wp\ThemeStyles::register( $plugin );
\SpacePress\Wp\ThemeStyles::tokens();
$font_css = implode( '', wp_styles()->get_data( 'spacepress-theme-tokens', 'after' ) );
check( 'bundled font face emits @font-face CSS', str_contains( $font_css, "@font-face{font-family:'Geist';" ) && str_contains( $font_css, 'font-geist-a1b2c3d4e5f6.woff2' ), $font_css );
eq( 'no face asks to be preloaded', \SpacePress\Wp\ThemeStyles::preloads(), array() );
check( 'no fallback faces without the build writing them', ! str_contains( $font_css, 'Fallback' ), $font_css );

// The build's fallback faces print after the bundled faces; `preload: true` faces are preload targets.
$fallback = "@font-face{font-family:'Geist Fallback';src:local('Arial'),local('ArialMT');size-adjust:107.1194%;ascent-override:90.4365%;descent-override:22.518%;line-gap-override:0%}";
$bundle   = static fn ( string $fallbacks ): string => '<?php return ' . var_export(
	array(
		'data'      => null,
		'layer'     => null,
		'tokens'    => null,
		'fonts'     => array(
			array(
				'family'  => 'Geist',
				'file'    => 'font-geist-a1b2c3d4e5f6.woff2',
				'weight'  => '400',
				'style'   => 'normal',
				'preload' => true,
			),
			array(
				'family' => 'Geist',
				'file'   => 'font-geist-bold00000000.ttf',
				'weight' => '700',
				'style'  => 'normal',
			),
		),
		'fallbacks' => $fallbacks,
	),
	true
) . ";\n";
$reload   = static function () use ( $plugin ): string {
	wp_dequeue_style( 'spacepress-theme-tokens' );
	wp_deregister_style( 'spacepress-theme-tokens' );
	\SpacePress\Wp\ThemeStyles::register( $plugin );
	\SpacePress\Wp\ThemeStyles::tokens();
	return implode( '', wp_styles()->get_data( 'spacepress-theme-tokens', 'after' ) );
};
file_put_contents( $plugin->dir . '/sp/app/theme-styles.php', $bundle( $fallback ) );
$font_css = $reload();
check( 'the fallback face follows the bundled faces', str_ends_with( $font_css, $fallback ) && str_contains( $font_css, "@font-face{font-family:'Geist';" ), $font_css );
$preloads = \SpacePress\Wp\ThemeStyles::preloads();
eq( 'only the preload: true face is a preload target', array_map( static fn ( array $p ): string => basename( $p['href'] ) . ' ' . $p['type'], $preloads ), array( 'font-geist-a1b2c3d4e5f6.woff2 font/woff2' ) );
file_put_contents( $plugin->dir . '/sp/app/theme-styles.php', $bundle( $fallback . '</style><script>x</script>' ) );
$font_css = $reload();
check( 'fallbacks that are not @font-face rules are dropped', ! str_contains( $font_css, 'Fallback' ) && ! str_contains( $font_css, '<' ), $font_css );

$site->destroy();
finish( 'theme_styles' );
