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
add_filter(
	'wp_theme_json_data_theme',
	static function () use ( &$theme_data ): WP_Theme_JSON_Data {
		return new WP_Theme_JSON_Data( $theme_data, 'theme' );
	}
);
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

// `defineConfig({ theme })`: the build's generated layer is merged into the theme origin in place of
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
unlink( $plugin->dir . '/' . \SpacePress\Wp\ThemeStyles::LAYER );
unlink( $plugin->dir . '/' . \SpacePress\Wp\ThemeStyles::TOKENS );

$site->destroy();
finish( 'theme_styles' );
