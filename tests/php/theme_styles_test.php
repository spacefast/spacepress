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
$theme_data = array(
	'version'  => 3,
	'settings' => array(
		'layout' => array(
			'contentSize' => '44rem',
			'wideSize'    => '80rem',
		),
		'color'  => array(
			'palette' => array(
				array(
					'slug'  => 'paper',
					'color' => '#fafafa',
					'name'  => 'Paper',
				),
			),
		),
	),
	'styles'   => array(
		'color'      => array(
			'background' => 'var:preset|color|paper',
			'text'       => '#112233',
		),
		'elements'   => array( 'link' => array( 'color' => array( 'text' => '#234567' ) ) ),
		'typography' => array(
			'fontFamily' => 'Georgia, serif',
			'fontSize'   => '1.125rem',
			'lineHeight' => '1.8',
		),
		'spacing'    => array(
			'blockGap' => '2rem',
			'padding'  => array( 'left' => '3rem' ),
		),
	),
);
$theme_filter = static function () use ( &$theme_data ): WP_Theme_JSON_Data {
	return new WP_Theme_JSON_Data( $theme_data, 'theme' );
};
add_filter( 'wp_theme_json_data_theme', $theme_filter );
$css = static function (): string {
	wp_clean_theme_json_cache();
	wp_dequeue_style( 'spacepress-theme' );
	wp_deregister_style( 'spacepress-theme' );
	\SpacePress\Wp\ThemeStyles::enqueue();
	\SpacePress\Wp\ThemeStyles::enqueue();
	$after = wp_styles()->get_data( 'spacepress-theme', 'after' );
	eq( 'the semantic sheet is enqueued once', count( $after ), 1 );

	return implode( '', $after );
};

check( 'normal WordPress pages do not enqueue app aliases', ! wp_style_is( 'spacepress-theme', 'enqueued' ) );
$before = $css();
foreach ( array(
	'--sp--color--background:var(--wp--preset--color--paper);',
	'--sp--color--foreground:#112233;',
	'--sp--color--link:#234567;',
	'--sp--font-family--body:Georgia, serif;',
	'--sp--font-size--body:1.125rem;',
	'--sp--line-height--body:1.8;',
	'--sp--spacing--block:2rem;',
	'--sp--spacing--page:3rem;',
	'--sp--width--content:44rem;',
	'--sp--width--wide:80rem;',
) as $declaration ) {
	check( 'active theme: ' . $declaration, str_contains( $before, $declaration ), $before );
}

$theme_data['styles']['elements']['link']['color']['text'] = array( 'ref' => 'styles.color.text' );
$referenced = $css();
check( 'theme references resolve against the merged styles', str_contains( $referenced, '--sp--color--link:#112233;' ), $referenced );
$theme_data['styles']['elements']['link']['color']['text'] = '#234567';
foreach ( array(
	'rgba(10,20,30,0.8)',
	'rgb(10 20 30 / 80%)',
	'hsl(120 30% 50%)',
	'oklch(60% 0.1 120)',
	'color-mix(in srgb, var(--wp--preset--color--paper), rgba(10,20,30,0.8))',
) as $color ) {
	$theme_data['styles']['color']['background'] = $color;
	$colored                                     = $css();
	check( 'CSS color functions remain usable: ' . $color, str_contains( $colored, '--sp--color--background:' . $color . ';' ), $colored );
}
foreach ( array( 'rgba(10,20,30,expression(alert(1)))', 'rgba(10,20,30,0.8);color:red', 'rgba(10,20,30,/*comment*/0.8)', 'rgba(10,20,30,0.8\\9)', 'color-mix(in srgb, url(https://example.test/x), red)' ) as $color ) {
	$theme_data['styles']['color']['background'] = $color;
	$rejected                                    = $css();
	check( 'unsafe color functions use the fallback', str_contains( $rejected, '--sp--color--background:Canvas;' ), $rejected );
}
$theme_data['styles']['color']['background'] = 'var:preset|color|paper';
eq( 'color function allowance does not leak outside alias serialization', safecss_filter_attr( '--sp--color--background:rgba(10,20,30,0.8)' ), '' );

// A Site Editor save changes the aliases without building the app again.
wp_set_current_user( 1 );
$post = WP_Theme_JSON_Resolver::get_user_data_from_wp_global_styles( wp_get_theme(), true );
wp_update_post(
	array(
		'ID'           => $post['ID'],
		'post_content' => wp_json_encode(
			array(
				'version'                     => 3,
				'isGlobalStylesUserThemeJSON' => true,
				'settings'                    => array( 'layout' => array( 'contentSize' => '52rem' ) ),
				'styles'                      => array(
					'color'      => array(
						'background' => '#ffeedc',
						'text'       => '#231100',
					),
					'elements'   => array( 'link' => array( 'color' => array( 'text' => '#006644' ) ) ),
					'typography' => array(
						'fontFamily' => 'monospace',
						'fontSize'   => '1.5rem',
					),
					'spacing'    => array( 'blockGap' => '4rem' ),
				),
			)
		),
	)
);
$after = $css();
foreach ( array(
	'--sp--color--background:#ffeedc;',
	'--sp--color--foreground:#231100;',
	'--sp--color--link:#006644;',
	'--sp--font-family--body:monospace;',
	'--sp--font-size--body:1.5rem;',
	'--sp--spacing--block:4rem;',
	'--sp--width--content:52rem;',
) as $declaration ) {
	check( 'owner styles: ' . $declaration, str_contains( $after, $declaration ), $after );
}
check( 'owner styles keep unspecified theme values', str_contains( $after, '--sp--line-height--body:1.8;' ) && str_contains( $after, '--sp--width--wide:80rem;' ), $after );

wp_update_post(
	array(
		'ID'           => $post['ID'],
		'post_content' => wp_json_encode(
			array(
				'version'                     => 3,
				'isGlobalStylesUserThemeJSON' => true,
			)
		),
	)
);
$theme_data = array(
	'version' => 3,
	'styles'  => array(
		'color'      => array( 'background' => 'red;}</style><script>injected</script>' ),
		'typography' => array( 'fontFamily' => 'serif;--injected:1' ),
	),
);
add_filter( 'wp_theme_json_data_default', static fn (): WP_Theme_JSON_Data => new WP_Theme_JSON_Data( array( 'version' => 3 ), 'default' ) );
$empty = $css();
foreach ( array( '--sp--color--background:Canvas;', '--sp--color--foreground:CanvasText;', '--sp--font-family--body:inherit;', '--sp--font-size--body:inherit;', '--sp--spacing--block:1.5rem;', '--sp--width--content:40rem;' ) as $declaration ) {
	check( 'missing or unsafe values use defaults: ' . $declaration, str_contains( $empty, $declaration ), $empty );
}
check( 'theme values cannot close the style or inject declarations', ! str_contains( $empty, '<' ) && ! str_contains( $empty, 'injected' ), $empty );

// `defineConfig({ style })`: the build's generated layer is merged into the theme origin in place of
// sp/app/theme.json, and its token sheet is inlined wherever block assets load (the site and the
// editor canvas).
$plugin = \SpacePress\Wp\Runtime::plugin();
@mkdir( $plugin->dir . '/sp/app', 0777, true );
file_put_contents(
	$plugin->dir . '/' . \SpacePress\Wp\ThemeStyles::LAYER,
	wp_json_encode(
		array(
			'version'  => 3,
			'settings' => array(
				'color'  => array(
					'palette' => array(
						array(
							'slug'  => 'primary',
							'color' => '#4f46e5',
							'name'  => 'Primary',
						),
					),
				),
				'border' => array(
					'radiusSizes' => array(
						array(
							'slug' => 'lg',
							'name' => 'LG',
							'size' => '0.75rem',
						),
					),
				),
			),
			'styles'   => array( 'color' => array( 'background' => 'var:preset|color|primary' ) ),
		)
	)
);
file_put_contents( $plugin->dir . '/' . \SpacePress\Wp\ThemeStyles::TOKENS, ':root{--primary:var(--wp--preset--color--primary);--radius:0.75rem;}' );
\SpacePress\Wp\ThemeStyles::register( $plugin );
wp_clean_theme_json_cache();
$merged  = WP_Theme_JSON_Resolver::get_merged_data()->get_settings();
$palette = array_column( $merged['color']['palette']['theme'] ?? array(), 'color', 'slug' );
eq( 'the generated palette reaches the theme origin', $palette['primary'] ?? null, '#4f46e5' );
$radius = array_column( $merged['border']['radiusSizes']['theme'] ?? array(), 'size', 'slug' );
eq( 'the generated radius sizes reach the theme origin', $radius['lg'] ?? null, '0.75rem' );
$sheet = wp_get_global_stylesheet( array( 'variables' ) );
check( 'WordPress prints the generated presets', str_contains( $sheet, '--wp--preset--color--primary: #4f46e5' ) && str_contains( $sheet, '--wp--preset--border-radius--lg: 0.75rem' ), $sheet );
do_action( 'enqueue_block_assets' );
check( 'the token sheet loads with block assets', wp_style_is( 'spacepress-theme-tokens', 'enqueued' ) );
eq( 'the token sheet is the build\'s file', implode( '', wp_styles()->get_data( 'spacepress-theme-tokens', 'after' ) ), ':root{--primary:var(--wp--preset--color--primary);--radius:0.75rem;}' );

// Gutenberg passes `WP_Theme_JSON_Data_Gutenberg` (which does not extend `WP_Theme_JSON_Data`)
// through `wp_theme_json_data_theme`; `ThemeStyles::merge()` must accept and merge it without a TypeError.
if ( ! class_exists( 'WP_Theme_JSON_Data_Gutenberg' ) ) {
	class WP_Theme_JSON_Data_Gutenberg {
		private WP_Theme_JSON $theme_json;

		/** @param array<string, mixed> $data */
		public function __construct( array $data = array( 'version' => WP_Theme_JSON::LATEST_SCHEMA ), string $origin = 'theme' ) {
			$this->theme_json = new WP_Theme_JSON( $data, $origin );
		}

		/** @param array<string, mixed> $new_data */
		public function update_with( array $new_data ): self {
			$this->theme_json->merge( new WP_Theme_JSON( $new_data, 'theme' ) );

			return $this;
		}

		/** @return array<string, mixed> */
		public function get_data(): array {
			return $this->theme_json->get_data();
		}
	}
}
remove_filter( 'wp_theme_json_data_theme', $theme_filter );
$gutenberg_theme = new WP_Theme_JSON_Data_Gutenberg( array( 'version' => 3 ), 'theme' );
check( 'Gutenberg theme data does not extend WP_Theme_JSON_Data', ! ( $gutenberg_theme instanceof WP_Theme_JSON_Data ) );
$filtered_gutenberg = apply_filters( 'wp_theme_json_data_theme', $gutenberg_theme );
check( 'wp_theme_json_data_theme returns the merged Gutenberg theme data', $filtered_gutenberg === $gutenberg_theme );
$gutenberg_palette = array_column( $filtered_gutenberg->get_data()['settings']['color']['palette'] ?? array(), 'color', 'slug' );
eq( 'Gutenberg theme data receives the generated palette', $gutenberg_palette['primary'] ?? null, '#4f46e5' );
$gutenberg_radius = array_column( $filtered_gutenberg->get_data()['settings']['border']['radiusSizes'] ?? array(), 'size', 'slug' );
eq( 'Gutenberg theme data receives the generated radius sizes', $gutenberg_radius['lg'] ?? null, '0.75rem' );
$opaque = new stdClass();
check( 'merge returns non-theme objects unchanged', \SpacePress\Wp\ThemeStyles::merge( $opaque ) === $opaque );
eq( 'merge returns non-objects unchanged', \SpacePress\Wp\ThemeStyles::merge( null ), null );

unlink( $plugin->dir . '/' . \SpacePress\Wp\ThemeStyles::LAYER );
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
