<?php

declare(strict_types=1);

namespace SpacePress;

final class Assets {

	public const DIR = 'sp/app/assets/';

	public const INLINE_LIMIT = 4096;

	private static array $preloads = array();

	private static bool $preload_hooked = false;

	public static function url( string $file ): string {
		$plugin = Wp\Runtime::plugin();
		return null === $plugin ? '' : $plugin->url( self::DIR . $file );
	}

	public static function is_plugin_url( string $url ): bool {
		$plugin = Wp\Runtime::plugin();
		if ( null === $plugin ) {
			return false;
		}
		$base = rtrim( $plugin->url( '' ), '/' ) . '/';
		return str_starts_with( $url, $base );
	}

	public static function metaForUrl( string $url ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$plugin = Wp\Runtime::plugin();
		if ( null === $plugin ) {
			return null;
		}
		$meta = $plugin->schema->assetsMeta();
		if ( array() === $meta ) {
			return null;
		}
		$base = $plugin->url( self::DIR );
		if ( ! str_starts_with( $url, $base ) ) {
			return null;
		}
		$file = substr( $url, strlen( $base ) );
		$cut  = strcspn( $file, '?#' );
		$file = substr( $file, 0, $cut );
		return $meta[ $file ] ?? null;
	}

	public static function preloadImage( string $href, ?string $srcSet = null, ?string $sizes = null ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		if ( '' === $href || str_starts_with( $href, 'data:' ) ) {
			return;
		}
		foreach ( self::$preloads as $existing ) {
			if ( 'image' === $existing['as'] && $existing['href'] === $href ) {
				return;
			}
		}
		$entry = array(
			'href'          => $href,
			'as'            => 'image',
			'fetchpriority' => 'high',
		);
		if ( null !== $srcSet && '' !== $srcSet ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$entry['imagesrcset'] = $srcSet; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
		if ( null !== $sizes && '' !== $sizes ) {
			$entry['imagesizes'] = $sizes;
		}
		self::$preloads[] = $entry;
		self::hook_preloads();
	}

	public static function enqueue( array $files, array $preloads = array() ): void {
		foreach ( $preloads as $font ) {
			$file = $font['file'] ?? '';
			$type = $font['type'] ?? '';
			if ( ! is_string( $file ) || '' === $file || ! is_string( $type ) || '' === $type ) {
				continue;
			}
			$href = self::url( $file );
			if ( '' === $href ) {
				continue;
			}
			$seen = false;
			foreach ( self::$preloads as $existing ) {
				if ( 'font' === $existing['as'] && $existing['href'] === $href ) {
					$seen = true;
					break;
				}
			}
			if ( ! $seen ) {
				self::$preloads[] = array(
					'href'        => $href,
					'as'          => 'font',
					'type'        => $type,
					'crossorigin' => true,
				);
			}
		}
		if ( array() !== self::$preloads ) {
			self::hook_preloads();
		}
		if ( ! did_action( 'wp_print_styles' ) ) {
			// Include theme styles queued during wp_head before WordPress prints the queue.
			add_action( 'wp_print_styles', static fn () => self::enqueue( $files ), PHP_INT_MAX );
			return;
		}
		Wp\ThemeStyles::enqueue();
		$plugin = Wp\Runtime::plugin();
		$limit = apply_filters( 'sp_inline_stylesheet_limit', self::INLINE_LIMIT );
		$limit = is_int( $limit ) ? max( 0, $limit ) : self::INLINE_LIMIT;
		foreach ( $files as $file ) {
			$handle = 'spacepress-app-' . sanitize_key( str_replace( '.', '-', $file ) );
			if ( str_starts_with( $file, '/spacepress-styles/' ) || str_starts_with( $file, '/typedpress-styles/assets/' ) ) {
				$href = null !== $plugin ? Wp\PublicFiles::url( $plugin, $file ) : null;
				wp_enqueue_style( $handle, $href ?? home_url( $file ), array(), null );
				continue;
			}
			$disk = null !== $plugin ? $plugin->dir . '/' . self::DIR . $file : null;
			if ( $limit > 0 && null !== $disk && is_file( $disk ) && ( $size = @filesize( $disk ) ) !== false && $size <= $limit ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
				$css = (string) @file_get_contents( $disk );
				if ( stripos( $css, '@import' ) === false ) {
					$css = self::resolve_inline_urls( $css );
					wp_register_style( $handle, false, array(), null );
					wp_enqueue_style( $handle );
					wp_add_inline_style( $handle, $css );
					continue;
				}
			}
			wp_enqueue_style( $handle, self::url( $file ), array(), null );
		}
	}

	private static function resolve_inline_urls( string $css ): string {
		if ( ! str_contains( $css, './' ) ) {
			return $css;
		}
		return (string) preg_replace_callback(
			'/url\(\s*(["\']?)\.\/([^)"\'\s]+)\1\s*\)/i',
			static function ( array $m ): string {
				$quote  = $m[1];
				$raw    = $m[2];
				$cut    = strcspn( $raw, '?#' );
				$file   = substr( $raw, 0, $cut );
				$suffix = substr( $raw, $cut );
				return 'url(' . $quote . self::url( $file ) . $suffix . $quote . ')';
			},
			$css,
		);
	}

	private static function hook_preloads(): void {
		if ( self::$preload_hooked || ! function_exists( 'add_action' ) ) {
			return;
		}
		self::$preload_hooked = true;
		add_action(
			'wp_head',
			static function (): void {
				foreach ( self::$preloads as $p ) {
					$attrs = 'rel="preload" href="' . esc_url( $p['href'] ) . '" as="' . esc_attr( $p['as'] ) . '"';
					if ( isset( $p['type'] ) ) {
						$attrs .= ' type="' . esc_attr( $p['type'] ) . '"';
					}
					if ( ! empty( $p['crossorigin'] ) ) {
						$attrs .= ' crossorigin="anonymous"';
					}
					if ( isset( $p['fetchpriority'] ) ) {
						$attrs .= ' fetchpriority="' . esc_attr( $p['fetchpriority'] ) . '"';
					}
					if ( isset( $p['imagesrcset'] ) ) {
						$attrs .= ' imagesrcset="' . esc_attr( $p['imagesrcset'] ) . '"';
					}
					if ( isset( $p['imagesizes'] ) ) {
						$attrs .= ' imagesizes="' . esc_attr( $p['imagesizes'] ) . '"';
					}
					echo '<link ' . $attrs . ">\n";
				}
			},
			2
		);
	}
}
