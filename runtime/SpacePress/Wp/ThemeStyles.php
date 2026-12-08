<?php

declare(strict_types=1);

namespace SpacePress\Wp;

final class ThemeStyles {

	public const FILE = 'sp/app/theme.json';
	public const LAYER = 'sp/app/theme-preset.json';
	public const TOKENS         = 'sp/app/theme.css';
	private const HANDLE        = 'spacepress-theme';
	private const TOKENS_HANDLE = 'spacepress-theme-tokens';

	private static ?array $data = null;

	private static ?array $layer = null;

	private static ?string $tokens = null;

	private static function read( string $file ): ?array {
		if ( ! is_readable( $file ) ) {
			return null;
		}
		$data = json_decode( (string) file_get_contents( $file ), true );

		return is_array( $data ) ? $data : null;
	}

	public static function register( Plugin $plugin ): void {
		self::$data  = self::read( $plugin->dir . '/' . self::FILE );
		self::$layer = self::read( $plugin->dir . '/' . self::LAYER ) ?? self::$data;
		if ( null !== self::$layer ) {
			add_filter( 'wp_theme_json_data_theme', array( self::class, 'merge' ) );
		}
		$tokens = $plugin->dir . '/' . self::TOKENS;
		if ( is_readable( $tokens ) ) {
			self::$tokens = $tokens;
			// `enqueue_block_assets` runs on the site and inside the block editor's canvas, so both
			// render with the same variables. App pages also add it with their own styles (`enqueue`).
			add_action( 'enqueue_block_assets', array( self::class, 'tokens' ) );
		}
		$fonts = $plugin->schema->login_fonts();
		if ( array() !== $fonts ) {
			add_action( 'login_enqueue_scripts', static fn () => self::login( $fonts ) );
		}
		$command = static fn () => Runtime::command( 'styles', self::wpCli( ... ) );
		if ( defined( 'WP_CLI' ) && WP_CLI ) {
			did_action( 'sp_runtime_loaded' ) ? $command() : add_action( 'sp_runtime_loaded', $command );
		}
	}

	public static function tokens(): void {
		if ( null === self::$tokens || wp_style_is( self::TOKENS_HANDLE, 'enqueued' ) ) {
			return;
		}
		$css = (string) file_get_contents( self::$tokens );
		wp_register_style( self::TOKENS_HANDLE, false, array(), null );
		wp_enqueue_style( self::TOKENS_HANDLE );
		wp_add_inline_style( self::TOKENS_HANDLE, $css );
	}

	public static function login( array $fonts ): void {
		self::tokens();
		foreach ( (array) ( $fonts['stylesheets'] ?? array() ) as $i => $url ) {
			if ( is_string( $url ) && str_starts_with( $url, 'https://fonts-api.wp.com/css2?' ) ) {
				wp_enqueue_style( 'spacepress-login-font-' . $i, $url, array(), null );
			}
		}
		$families = (array) ( $fonts['families'] ?? array() );
		$css      = '';
		foreach ( array(
			'sans'    => 'body.login',
			'heading' => 'body.login h1',
		) as $slot => $selector ) {
			$family = $families[ $slot ] ?? null;
			if ( is_string( $family ) && '' !== $family && strpbrk( $family, ';{}<>\\' ) === false ) {
				$css .= $selector . '{font-family:' . $family . ';}';
			}
		}
		if ( '' !== $css ) {
			wp_register_style( 'spacepress-login', false, array(), null );
			wp_enqueue_style( 'spacepress-login' );
			wp_add_inline_style( 'spacepress-login', $css );
		}
	}

	public static function merge( \WP_Theme_JSON_Data $theme ): \WP_Theme_JSON_Data {
		return null === self::$layer ? $theme : $theme->update_with( self::$layer );
	}

	public static function enqueue(): void {
		self::tokens();
		if ( wp_style_is( self::HANDLE, 'enqueued' ) ) {
			return;
		}
		$styles = array(
			'color--background' => array( array( 'color', 'background' ), 'Canvas' ),
			'color--foreground' => array( array( 'color', 'text' ), 'CanvasText' ),
			'color--link'       => array( array( 'elements', 'link', 'color', 'text' ), 'var(--sp--color--foreground)' ),
			'font-family--body' => array( array( 'typography', 'fontFamily' ), 'inherit' ),
			'font-size--body'   => array( array( 'typography', 'fontSize' ), 'inherit' ),
			'line-height--body' => array( array( 'typography', 'lineHeight' ), 'inherit' ),
			'spacing--block'    => array( array( 'spacing', 'blockGap' ), '1.5rem' ),
			'spacing--page'     => array( array( 'spacing', 'padding', 'left' ), '1.25rem' ),
		);
		$theme  = \WP_Theme_JSON_Resolver::get_merged_data();
		$data   = $theme->get_raw_data();
		$layout = $theme->get_settings()['layout'] ?? array();
		$css    = '';
		foreach ( $styles as $name => [$path, $fallback] ) {
			$value = _wp_array_get( $data['styles'] ?? array(), $path );
			if ( is_array( $value ) && is_string( $value['ref'] ?? null ) ) {
				$value = _wp_array_get( $data, explode( '.', $value['ref'] ) );
			}
			if ( 'spacing--block' === $name && is_array( $value ) ) {
				$value = $value['top'] ?? null;
			}
			$css .= self::declaration( '--sp--' . $name, $value, $fallback );
		}
		foreach ( array(
			'content' => '40rem',
			'wide'    => '64rem',
		) as $name => $fallback ) {
			$css .= self::declaration( '--sp--width--' . $name, $layout[ $name . 'Size' ] ?? null, $fallback );
		}
		wp_register_style( self::HANDLE, false, array(), null );
		wp_enqueue_style( self::HANDLE );
		wp_add_inline_style( self::HANDLE, 'body.spacepress-app{' . $css . '}' );
	}

	private static function declaration( string $name, mixed $value, string $fallback ): string {
		if ( is_int( $value ) || is_float( $value ) ) {
			$value = (string) $value;
		}
		$css = '';
		if ( is_string( $value ) && '' !== $value && strpbrk( $value, ';{}<>\\&=' ) === false && ! str_contains( $value, '/*' ) ) {
			// Core's custom-property filter omits color functions. Allow only those functions
			// for this declaration, retaining its remaining checks and sanitized output.
			$colors = static function ( bool $allowed, string $test ) use ( $name ): bool {
				if ( $allowed || ! str_starts_with( $name, '--sp--color--' ) || ! str_starts_with( $test, $name . ':' ) ) {
					return $allowed;
				}
				$test = preg_replace( '/\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|light-dark)\((?:[^()]|(?R))*\)/i', '', $test );

				return null !== $test && strpbrk( $test, '\\(&=}' ) === false && ! str_contains( $test, '/*' );
			};
			add_filter( 'safecss_filter_attr_allow_css', $colors, 0, 2 );
			try {
				$css = safecss_filter_attr( $name . ':' . $value );
			} finally {
				remove_filter( 'safecss_filter_attr_allow_css', $colors, 0 );
			}
		}

		return ( '' === $css ? $name . ':' . $fallback : $css ) . ';';
	}

	public static function export(): array {
		$tree = new \WP_Theme_JSON( self::$data ?? array( 'version' => \WP_Theme_JSON::LATEST_SCHEMA ), 'theme' );
		$tree->merge( \WP_Theme_JSON_Resolver::get_user_data() );
		$data = $tree->get_data();
		$out  = array( 'version' => $data['version'] ?? \WP_Theme_JSON::LATEST_SCHEMA );
		foreach ( array( 'settings', 'styles' ) as $key ) {
			if ( isset( $data[ $key ] ) && is_array( $data[ $key ] ) && array() !== $data[ $key ] ) {
				$out[ $key ] = $data[ $key ];
			}
		}

		return $out;
	}

	public static function wpCli( array $args, array $flags ): int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		try {
			if ( ( $args[0] ?? '' ) !== 'export' ) {
				throw new \SpacePress\HttpError( 400, 'invalid_command', 'Usage: wp spacepress styles export' );
			}
			[$code, $out] = array( 0, array( 'data' => self::export() ) );
		} catch ( \Throwable $e ) {
			[$code, $out] = array( 1, array( 'error' => \SpacePress\App::problem( $e ) ) );
		}
		\WP_CLI::line( (string) wp_json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) );

		return $code;
	}
}
