<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Html;
use SpacePress\JsUndefined;

/**
 * The markup components of "spacepress/app" (docs/decisions/2026-11-08-tsx-to-php.md, "Raw HTML"):
 * `<Content>` runs a post body through `the_content`, `<Html>` places author literals as they are
 * and runs anything else through `wp_kses_post`, and `<Link>` is an `<a>` the router region can
 * take over (rendering.md §4.3).
 */
final class Markup {

	/**
	 * Active `<Content components={{ ... }} />` override stacks.
	 * Each frame maps canonical block name (`core/code`, …) => callable renderer.
	 * An empty frame pauses outer overrides while rendering nested content or executing an override callback.
	 *
	 * @var list<array<string, callable>>
	 */
	private static array $component_stack = array();

	/** Whether the active `<Content>` render overrides `$block_name`. */
	public static function overridesBlock( string $block_name ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches camelCase API.
		$top = array_key_last( self::$component_stack );
		return null !== $top && isset( self::$component_stack[ $top ][ $block_name ] );
	}

	/**
	 * `<Content value components?>`: runs a post body through `the_content`, optionally overriding
	 * how matching blocks render for the duration of this call only (re-entrant safe).
	 *
	 * @param ?array<string, callable> $components
	 */
	public static function content( mixed $value, ?array $components = null ): Html {
		if ( self::nullish( $value ) ) {
			return Html::raw( '' );
		}
		if ( ( null === $components || array() === $components ) && array() === self::$component_stack ) {
			return Html::raw( (string) apply_filters( 'the_content', (string) $value ) );
		}
		$was_empty               = array() === self::$component_stack;
		self::$component_stack[] = is_array( $components ) ? $components : array();
		if ( $was_empty ) {
			add_filter( 'render_block', array( self::class, 'filter_block' ), 10, 3 );
		}
		try {
			return Html::raw( (string) apply_filters( 'the_content', (string) $value ) );
		} finally {
			array_pop( self::$component_stack );
			if ( array() === self::$component_stack ) {
				remove_filter( 'render_block', array( self::class, 'filter_block' ), 10 );
			}
		}
	}

	/**
	 * Scoped `render_block` filter active only while a `<Content components={{ ... }} />` render runs.
	 */
	public static function filter_block( string $block_content, array $block, mixed $instance = null ): string {
		$top = array_key_last( self::$component_stack );
		if ( null === $top ) {
			return $block_content;
		}
		$block_name = is_string( $block['blockName'] ?? null ) ? $block['blockName'] : '';
		if ( '' === $block_name || ! isset( self::$component_stack[ $top ][ $block_name ] ) ) {
			return $block_content;
		}
		if ( 'core/footnotes' === $block_name ) {
			$post_id = \SpacePress\Content\Document::resolve_block_post_id( $instance );
			if ( $post_id > 0 && function_exists( 'post_password_required' ) && post_password_required( $post_id ) ) {
				return '';
			}
		}
		$renderer = self::$component_stack[ $top ][ $block_name ];
		// Pause active overrides while extracting inner blocks and executing the override component,
		// preventing infinite recursion or unintended inheritance by nested renders.
		self::$component_stack[] = array();
		try {
			$props = \SpacePress\Content\Document::extractBlockProps( $block_name, $block, $block_content, $instance );
			return Html::child( Html::component( \Closure::fromCallable( $renderer ), $props ) );
		} finally {
			array_pop( self::$component_stack );
		}
	}

	public static function trusted( mixed $value ): Html {
		return Html::raw( self::nullish( $value ) ? '' : (string) $value );
	}

	public static function kses( mixed $value ): Html {
		return Html::raw( self::nullish( $value ) ? '' : wp_kses_post( (string) $value ) );
	}

	/**
	 * `<Link href prefetch? reloadDocument?>children</Link>`: an `<a>` with React's attribute rules. A same-site
	 * URL gets `data-wp-on--click` for the router region's navigation once the router store is
	 * on the page unless `reloadDocument` is true. A path a `sp/app/` page serves is
	 * written as that page's one address (`/docs/intro/` under `/%postname%/`, AppRouter::href),
	 * so following it is never a redirect.
	 *
	 * @param array<string, mixed> $props
	 */
	public static function link( array $props, mixed $children ): Html {
		$prefetch        = $props['prefetch'] ?? false;
		$reload_document = $props['reloadDocument'] ?? false;
		$requireAuth     = $props['requireAuth'] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		unset( $props['prefetch'], $props['reloadDocument'], $props['requireAuth'] );
		$href  = $props['href'] ?? null;
		$local = is_string( $href ) ? self::local_href( $href ) : null;
		if ( null !== $local ) {
			$absolute_href = home_url( \SpacePress\Wp\AppRouter::href( $local ) );
			// A root-relative document link stays on the visitor's host, including in a preview.
			$props['href'] = true === $reload_document && str_starts_with( $href, '/' )
				? set_url_scheme( $absolute_href, 'relative' )
				: $absolute_href;
			$path          = (string) ( wp_parse_url( $local, PHP_URL_PATH ) ?? '/' );
			$router        = \SpacePress\Wp\AppRouter::instance();
			if ( '/' === $path && \SpacePress\Wp\AppRouter::wordPressHomeQuery( $local ) ) {
				$router = null;
			}
			if ( is_bool( $requireAuth ) ? $requireAuth : $router?->linkRequiresLogin( $path ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				// Static HTML can be opened by anyone. An inferred guard will run at the destination.
				if ( Prebuilt::prerendering() ) {
					if ( true === $requireAuth ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
						Prebuilt::viewerCall( 'Link requireAuth' );
					}
					return Html::element( 'a', $props, $children );
				}
				if ( ! is_user_logged_in() ) {
					$props['href'] = wp_login_url( $absolute_href );
					return Html::element( 'a', $props, $children );
				}
			}
			$template = true === $reload_document ? null : $router?->linkTemplateFor( $path );
			if ( null !== $template ) {
				Navigation::used();
				$props['data-wp-interactive'] = Navigation::NAMESPACE;
				$props['data-wp-on--click']   = 'actions.navigate';
				$props['data-sp-template']    = $template;
				if ( true === $prefetch ) {
					$props['data-wp-init---sp-prefetch'] = 'callbacks.preparePrefetch';
					$props['data-wp-on--mouseenter']     = 'actions.prefetch';
				}
			}
		}
		return Html::element( 'a', $props, $children );
	}

	/**
	 * `<Image src alt width? height? sizes? priority? loading? decoding? className? id? style? />`:
	 * renders an `<img>` with intrinsic dimensions from imported asset metadata or WordPress media
	 * objects, lazy loading and async decoding by default, responsive `srcset` from WordPress media
	 * sizes, and automatic `<link rel="preload" as="image">` + `fetchpriority="high"` when `priority` is true.
	 *
	 * @param array<string, mixed> $props
	 */
	public static function image( array $props ): Html {
		$priority = ( $props['priority'] ?? false ) === true;
		unset( $props['priority'] );
		$src    = $props['src'] ?? null;
		$width  = $props['width'] ?? null;
		$height = $props['height'] ?? null;
		$srcSet = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.

		if ( $src instanceof \SpacePress\JsObject ) {
			$map = $src->p;
			$url = is_string( $map['src'] ?? null ) ? $map['src'] : ( is_string( $map['url'] ?? null ) ? $map['url'] : '' );
			if ( null === $width && isset( $map['width'] ) && is_numeric( $map['width'] ) ) {
				$width = (int) $map['width'];
			}
			if ( null === $height && isset( $map['height'] ) && is_numeric( $map['height'] ) ) {
				$height = (int) $map['height'];
			}
			// WordPress media objects carry responsive `sizes` variants ({ name => { url, width } }).
			$variants = $map['sizes'] ?? null;
			if ( $variants instanceof \SpacePress\JsObject ) {
				$variants = $variants->p;
			}
			if ( is_array( $variants ) ) {
				$candidates = array();
				foreach ( $variants as $variant ) {
					$v = $variant instanceof \SpacePress\JsObject ? $variant->p : ( is_array( $variant ) ? $variant : null );
					if ( is_array( $v ) && is_string( $v['url'] ?? null ) && isset( $v['width'] ) && is_numeric( $v['width'] ) && (int) $v['width'] > 0 ) {
						$candidates[ (int) $v['width'] ] = $v['url'] . ' ' . (int) $v['width'] . 'w';
					}
				}
				if ( '' !== $url && is_numeric( $width ) && (int) $width > 0 ) {
					$candidates[ (int) $width ] = $url . ' ' . (int) $width . 'w';
				}
				if ( count( $candidates ) > 1 ) {
					ksort( $candidates );
					$srcSet = implode( ', ', $candidates ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				}
			}
			$src = $url;
		}

		if ( is_string( $src ) && ( null === $width || null === $height ) ) {
			$meta = \SpacePress\Assets::metaForUrl( $src );
			if ( null !== $meta ) {
				$width  ??= $meta['width'];
				$height ??= $meta['height'];
			}
		}

		$props['src'] = is_string( $src ) ? $src : '';
		if ( null !== $width ) {
			$props['width'] = $width;
		}
		if ( null !== $height ) {
			$props['height'] = $height;
		}
		if ( null !== $srcSet ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$props['srcSet'] = $srcSet; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
		if ( ! isset( $props['decoding'] ) || self::nullish( $props['decoding'] ) ) {
			$props['decoding'] = 'async';
		}
		if ( $priority ) {
			$props['loading']       = 'eager';
			$props['fetchpriority'] = 'high';
		} elseif ( ! isset( $props['loading'] ) || self::nullish( $props['loading'] ) ) {
			$props['loading'] = 'lazy';
		}

		return Html::element( 'img', $props );
	}

	/** A path below this site's home URL, including a same-site absolute URL's query and fragment. */
	private static function local_href( string $href ): ?string {
		if ( str_starts_with( $href, '/' ) && ! str_starts_with( $href, '//' ) ) {
			return $href;
		}
		$url         = wp_parse_url( $href );
		$home        = wp_parse_url( home_url( '/' ) );
		$scheme      = strtolower( $url['scheme'] ?? '' );
		$home_scheme = strtolower( $home['scheme'] );
		if ( ! is_array( $url ) || isset( $url['user'] ) || isset( $url['pass'] )
			|| $scheme !== $home_scheme
			|| strtolower( $url['host'] ?? '' ) !== strtolower( $home['host'] )
			|| ( $url['port'] ?? ( 'https' === $scheme ? 443 : 80 ) ) !== ( $home['port'] ?? ( 'https' === $home_scheme ? 443 : 80 ) ) ) {
			return null;
		}
		$path = $url['path'] ?? '/';
		$base = rtrim( $home['path'] ?? '', '/' );
		if ( '' !== $base && $path !== $base && ! str_starts_with( $path, $base . '/' ) ) {
			return null;
		}
		return ( substr( $path, strlen( $base ) ) ?: '/' ) . substr( $href, strcspn( $href, '?#' ) ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
	}

	private static function nullish( mixed $value ): bool {
		return null === $value || JsUndefined::Value === $value;
	}
}
