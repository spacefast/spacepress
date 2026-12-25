<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Html;
use SpacePress\Js;

/**
 * The markup components of "spacepress/app" (docs/decisions/2026-11-08-tsx-to-php.md, "Raw HTML"):
 * `<Content>` runs a post body through `the_content`, `<Html>` places author literals as they are
 * and runs anything else through `wp_kses_post`, and `<Link>` is an `<a>` the router region can
 * take over (rendering.md §4.3).
 */
final class Markup {

	/**
	 * Active `<Content components={{ ... }} />` override stacks.
	 * Each frame holds its block overrides, optional scoped post ID, deferred HTML placeholders,
	 * and whether inner block extraction is currently running.
	 *
	 * @var list<array{components: array<string, callable>, post_id: ?int, placeholders: array<string, string>, in_extract: bool}>
	 */
	private static array $component_stack = array();

	/** Per-process nonce for inert override placeholders, preventing author collisions. */
	private static ?string $placeholder_nonce = null;

	/** Monotonic placeholder sequence counter. */
	private static int $placeholder_seq = 0;

	/** Whether the active `<Content>` render overrides `$block_name`. */
	public static function overridesBlock( string $block_name ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches camelCase API.
		$top = array_key_last( self::$component_stack );
		return null !== $top && isset( self::$component_stack[ $top ]['components'][ $block_name ] );
	}

	/** Post ID explicitly scoped for the active `<Content>` render, if any. */
	public static function activePostId(): ?int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches camelCase API.
		$top = array_key_last( self::$component_stack );
		return null !== $top ? self::$component_stack[ $top ]['post_id'] : null;
	}

	/**
	 * `<Content value components? for?>`: runs a post body through `the_content`, optionally scoping
	 * WordPress post context to `$post_id` and overriding how matching blocks render for the duration
	 * of this call only (re-entrant safe).
	 *
	 * @param ?array<string, callable> $components
	 */
	public static function content( mixed $value, ?array $components = null, mixed $post_id = null ): Html {
		if ( Js::isNullish( $value ) ) {
			return Html::raw( '' );
		}
		$target_post_id = is_int( $post_id )
			? $post_id
			: ( is_numeric( $post_id ) ? (int) $post_id : \SpacePress\Content\Nav::id( $post_id ) );
		if ( null !== $target_post_id && $target_post_id <= 0 ) {
			$target_post_id = null;
		}
		$has_overrides = is_array( $components ) && array() !== $components;
		if ( ! $has_overrides && array() === self::$component_stack && null === $target_post_id ) {
			return Html::raw( (string) apply_filters( 'the_content', (string) $value ) );
		}
		$was_empty               = array() === self::$component_stack;
		self::$component_stack[] = array(
			'components'   => $has_overrides ? $components : array(),
			'post_id'      => $target_post_id,
			'placeholders' => array(),
			'in_extract'   => false,
		);
		if ( $was_empty ) {
			add_filter( 'render_block', array( self::class, 'filter_block' ), 10, 3 );
		}

		$scoped_post = false;
		$previous    = null;
		try {
			if ( null !== $target_post_id && function_exists( 'get_post' ) ) {
				$subject = get_post( $target_post_id );
				if ( $subject instanceof \WP_Post ) {
					global $post;
					$previous    = $post ?? null;
					$post        = $subject;
					$scoped_post = true;
					if ( function_exists( 'setup_postdata' ) ) {
						setup_postdata( $subject );
					}
				}
			}

			$html = (string) apply_filters( 'the_content', (string) $value );
			$top  = array_key_last( self::$component_stack );
			if ( null !== $top && array() !== self::$component_stack[ $top ]['placeholders'] ) {
				$html = strtr( $html, self::$component_stack[ $top ]['placeholders'] );
			}
			return Html::raw( $html );
		} finally {
			if ( $scoped_post ) {
				global $post;
				if ( $previous instanceof \WP_Post ) {
					$post = $previous;
					if ( function_exists( 'setup_postdata' ) ) {
						setup_postdata( $previous );
					}
				} else {
					if ( function_exists( 'wp_reset_postdata' ) ) {
						wp_reset_postdata();
					}
					$post = $previous;
				}
			}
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
		if ( '' === $block_name || ! isset( self::$component_stack[ $top ]['components'][ $block_name ] ) ) {
			return $block_content;
		}
		if ( 'core/footnotes' === $block_name ) {
			$post_id = \SpacePress\Content\Document::resolve_block_post_id( $instance );
			if ( $post_id > 0 && function_exists( 'post_password_required' ) && post_password_required( $post_id ) ) {
				return '';
			}
		}
		$renderer     = self::$component_stack[ $top ]['components'][ $block_name ];
		$prev_extract = self::$component_stack[ $top ]['in_extract'];
		// Keep active overrides enabled while extracting inner blocks (e.g. `core/code` inside an
		// overridden `core/accordion`), returning real HTML rather than deferred placeholders.
		self::$component_stack[ $top ]['in_extract'] = true;
		try {
			$props = \SpacePress\Content\Document::extractBlockProps( $block_name, $block, $block_content, $instance );
		} finally {
			self::$component_stack[ $top ]['in_extract'] = $prev_extract;
		}
		// Pause outer overrides while executing the component callback so nested `<Content>` calls
		// do not inherit outer overrides or infinitely recurse.
		self::$component_stack[] = array(
			'components'   => array(),
			'post_id'      => null,
			'placeholders' => array(),
			'in_extract'   => false,
		);
		try {
			// The blocks inside this one are rendered already, so nobody could tell them what is around them.
			$rendered = \SpacePress\Islands::around( null, static fn (): string => Html::child( Html::component( \Closure::fromCallable( $renderer ), $props ) ) );
		} finally {
			array_pop( self::$component_stack );
		}
		if ( $prev_extract ) {
			return $rendered;
		}
		self::$placeholder_nonce ??= bin2hex( random_bytes( 8 ) );
		$token                     = '<!--sp-block-override:' . self::$placeholder_nonce . ':' . ( ++self::$placeholder_seq ) . '-->';
		self::$component_stack[ $top ]['placeholders'][ $token ] = $rendered;

		return $token;
	}

	public static function trusted( mixed $value ): Html {
		return Html::raw( Js::isNullish( $value ) ? '' : (string) $value );
	}

	public static function kses( mixed $value ): Html {
		return Html::raw( Js::isNullish( $value ) ? '' : wp_kses_post( (string) $value ) );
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
			// A link written as a path stays one, so it stays on the visitor's host, including in a preview.
			$props['href'] = str_starts_with( $href, '/' )
				? set_url_scheme( $absolute_href, 'relative' )
				: $absolute_href;
			$address       = \SpacePress\Wp\Address::of( explode( '#', $local, 2 )[0] );
			$router        = \SpacePress\Wp\AppRouter::instance();
			if ( '/' === $address->path && \SpacePress\Wp\AppRouter::wordPressHomeQuery( $address ) ) {
				$router = null;
			}
			if ( is_bool( $requireAuth ) ? $requireAuth : $router?->linkRequiresLogin( $address ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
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
			$template = true === $reload_document ? null : $router?->linkTemplateFor( $address );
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
		if ( ! isset( $props['decoding'] ) || Js::isNullish( $props['decoding'] ) ) {
			$props['decoding'] = 'async';
		}
		if ( $priority ) {
			$props['loading']       = 'eager';
			$props['fetchpriority'] = 'high';
		} elseif ( ! isset( $props['loading'] ) || Js::isNullish( $props['loading'] ) ) {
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
}
