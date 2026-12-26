<?php

declare(strict_types=1);

namespace SpacePress;

/**
 * Rendered HTML from a compiled TSX component (docs/decisions/2026-11-08-tsx-to-php.md).
 *
 * A value of this class is markup the renderer has already escaped. Everything else that reaches
 * an element (strings, numbers, request data) goes through child() or attributes(), which follow
 * react-dom/server 19's rules byte for byte, so a page renders the same HTML here as React renders
 * under Node.
 *
 * Rendering is deferred, as in React: building `<Card note={n} />` evaluates its props, but Card
 * runs only when the element is placed in output that is itself rendered. Children a component
 * never places never run, and an element placed twice renders twice.
 */
final class Html {

	/** HTML void elements: no children and no closing tag. */
	private const VOID = array(
		'area'     => true,
		'base'     => true,
		'br'       => true,
		'col'      => true,
		'embed'    => true,
		'hr'       => true,
		'img'      => true,
		'input'    => true,
		'keygen'   => true,
		'link'     => true,
		'meta'     => true,
		'param'    => true,
		'source'   => true,
		'track'    => true,
		'wbr'      => true,
		'menuitem' => true,
	);

	/** Elements whose content isn't escaped text (the compiler's `RAW_TEXT_TAGS`): never filled from a value. */
	private const RAW_TEXT = array( 'script', 'style', 'textarea', 'title', 'iframe', 'noscript', 'template', 'xmp', 'noembed', 'noframes', 'plaintext', 'object', 'embed' );

	/** React's prop → attribute renames (react-dom-server `aliases`, plus its own cases). */
	private const ALIASES = array(
		'className'                  => 'class',
		'htmlFor'                    => 'for',
		'tabIndex'                   => 'tabindex',
		'acceptCharset'              => 'accept-charset',
		'httpEquiv'                  => 'http-equiv',
		'crossOrigin'                => 'crossorigin',
		'accentHeight'               => 'accent-height',
		'alignmentBaseline'          => 'alignment-baseline',
		'arabicForm'                 => 'arabic-form',
		'baselineShift'              => 'baseline-shift',
		'capHeight'                  => 'cap-height',
		'clipPath'                   => 'clip-path',
		'clipRule'                   => 'clip-rule',
		'colorInterpolation'         => 'color-interpolation',
		'colorInterpolationFilters'  => 'color-interpolation-filters',
		'colorProfile'               => 'color-profile',
		'colorRendering'             => 'color-rendering',
		'dominantBaseline'           => 'dominant-baseline',
		'enableBackground'           => 'enable-background',
		'fillOpacity'                => 'fill-opacity',
		'fillRule'                   => 'fill-rule',
		'floodColor'                 => 'flood-color',
		'floodOpacity'               => 'flood-opacity',
		'fontFamily'                 => 'font-family',
		'fontSize'                   => 'font-size',
		'fontSizeAdjust'             => 'font-size-adjust',
		'fontStretch'                => 'font-stretch',
		'fontStyle'                  => 'font-style',
		'fontVariant'                => 'font-variant',
		'fontWeight'                 => 'font-weight',
		'glyphName'                  => 'glyph-name',
		'glyphOrientationHorizontal' => 'glyph-orientation-horizontal',
		'glyphOrientationVertical'   => 'glyph-orientation-vertical',
		'horizAdvX'                  => 'horiz-adv-x',
		'horizOriginX'               => 'horiz-origin-x',
		'imageRendering'             => 'image-rendering',
		'letterSpacing'              => 'letter-spacing',
		'lightingColor'              => 'lighting-color',
		'markerEnd'                  => 'marker-end',
		'markerMid'                  => 'marker-mid',
		'markerStart'                => 'marker-start',
		'overlinePosition'           => 'overline-position',
		'overlineThickness'          => 'overline-thickness',
		'paintOrder'                 => 'paint-order',
		'panose-1'                   => 'panose-1',
		'pointerEvents'              => 'pointer-events',
		'renderingIntent'            => 'rendering-intent',
		'shapeRendering'             => 'shape-rendering',
		'stopColor'                  => 'stop-color',
		'stopOpacity'                => 'stop-opacity',
		'strikethroughPosition'      => 'strikethrough-position',
		'strikethroughThickness'     => 'strikethrough-thickness',
		'strokeDasharray'            => 'stroke-dasharray',
		'strokeDashoffset'           => 'stroke-dashoffset',
		'strokeLinecap'              => 'stroke-linecap',
		'strokeLinejoin'             => 'stroke-linejoin',
		'strokeMiterlimit'           => 'stroke-miterlimit',
		'strokeOpacity'              => 'stroke-opacity',
		'strokeWidth'                => 'stroke-width',
		'textAnchor'                 => 'text-anchor',
		'textDecoration'             => 'text-decoration',
		'textRendering'              => 'text-rendering',
		'transformOrigin'            => 'transform-origin',
		'underlinePosition'          => 'underline-position',
		'underlineThickness'         => 'underline-thickness',
		'unicodeBidi'                => 'unicode-bidi',
		'unicodeRange'               => 'unicode-range',
		'unitsPerEm'                 => 'units-per-em',
		'vAlphabetic'                => 'v-alphabetic',
		'vHanging'                   => 'v-hanging',
		'vIdeographic'               => 'v-ideographic',
		'vMathematical'              => 'v-mathematical',
		'vectorEffect'               => 'vector-effect',
		'vertAdvY'                   => 'vert-adv-y',
		'vertOriginX'                => 'vert-origin-x',
		'vertOriginY'                => 'vert-origin-y',
		'wordSpacing'                => 'word-spacing',
		'writingMode'                => 'writing-mode',
		'xmlnsXlink'                 => 'xmlns:xlink',
		'xHeight'                    => 'x-height',
		'xlinkActuate'               => 'xlink:actuate',
		'xlinkArcrole'               => 'xlink:arcrole',
		'xlinkRole'                  => 'xlink:role',
		'xlinkShow'                  => 'xlink:show',
		'xlinkTitle'                 => 'xlink:title',
		'xlinkType'                  => 'xlink:type',
		'xmlBase'                    => 'xml:base',
		'xmlLang'                    => 'xml:lang',
		'xmlSpace'                   => 'xml:space',
	);

	/** Present (`name=""`) when truthy, absent otherwise. */
	private const BOOLEAN = array(
		'allowFullScreen'         => true,
		'async'                   => true,
		'autoPlay'                => true,
		'controls'                => true,
		'default'                 => true,
		'defer'                   => true,
		'disabled'                => true,
		'disablePictureInPicture' => true,
		'disableRemotePlayback'   => true,
		'formNoValidate'          => true,
		'hidden'                  => true,
		'inert'                   => true,
		'loop'                    => true,
		'noModule'                => true,
		'noValidate'              => true,
		'open'                    => true,
		'playsInline'             => true,
		'readOnly'                => true,
		'required'                => true,
		'reversed'                => true,
		'scoped'                  => true,
		'seamless'                => true,
		'itemScope'               => true,
	);

	/** Booleans React prints as the string `true`/`false`. */
	private const BOOLEANISH = array(
		'contentEditable'           => true,
		'spellCheck'                => true,
		'draggable'                 => true,
		'value'                     => true,
		'autoReverse'               => true,
		'externalResourcesRequired' => true,
		'focusable'                 => true,
		'preserveAlpha'             => true,
	);

	/**
	 * Attributes a browser loads or navigates to, by lowercased name with any `xlink:` prefix
	 * removed: SpacePress's URL policy decides whether a value survives.
	 */
	private const URL = array(
		'href'        => true,
		'src'         => true,
		'action'      => true,
		'formaction'  => true,
		'xlinkhref'   => true,
		'data'        => true,
		'ping'        => true,
		'poster'      => true,
		'background'  => true,
		'cite'        => true,
		'codebase'    => true,
		'longdesc'    => true,
		'manifest'    => true,
		'srcset'      => true,
		'imagesrcset' => true,
		'icon'        => true,
		'profile'     => true,
		'usemap'      => true,
		'lowsrc'      => true,
		'dynsrc'      => true,
		'archive'     => true,
		'classid'     => true,
	);

	/** Attributes whose value is HTML or script: never written from request data. */
	private const DANGEROUS = array( 'srcdoc' => true );

	/** CSS properties whose numbers take no `px` (react-dom-server `unitlessNumbers`). */
	private const UNITLESS = array(
		'animationIterationCount'       => true,
		'aspectRatio'                   => true,
		'borderImageOutset'             => true,
		'borderImageSlice'              => true,
		'borderImageWidth'              => true,
		'boxFlex'                       => true,
		'boxFlexGroup'                  => true,
		'boxOrdinalGroup'               => true,
		'columnCount'                   => true,
		'columns'                       => true,
		'flex'                          => true,
		'flexGrow'                      => true,
		'flexPositive'                  => true,
		'flexShrink'                    => true,
		'flexNegative'                  => true,
		'flexOrder'                     => true,
		'gridArea'                      => true,
		'gridRow'                       => true,
		'gridRowEnd'                    => true,
		'gridRowSpan'                   => true,
		'gridRowStart'                  => true,
		'gridColumn'                    => true,
		'gridColumnEnd'                 => true,
		'gridColumnSpan'                => true,
		'gridColumnStart'               => true,
		'fontWeight'                    => true,
		'lineClamp'                     => true,
		'lineHeight'                    => true,
		'opacity'                       => true,
		'order'                         => true,
		'orphans'                       => true,
		'scale'                         => true,
		'tabSize'                       => true,
		'widows'                        => true,
		'zIndex'                        => true,
		'zoom'                          => true,
		'fillOpacity'                   => true,
		'floodOpacity'                  => true,
		'stopOpacity'                   => true,
		'strokeDasharray'               => true,
		'strokeDashoffset'              => true,
		'strokeMiterlimit'              => true,
		'strokeOpacity'                 => true,
		'strokeWidth'                   => true,
		'MozAnimationIterationCount'    => true,
		'MozBoxFlex'                    => true,
		'MozBoxFlexGroup'               => true,
		'MozLineClamp'                  => true,
		'msAnimationIterationCount'     => true,
		'msFlex'                        => true,
		'msZoom'                        => true,
		'msFlexGrow'                    => true,
		'msFlexNegative'                => true,
		'msFlexOrder'                   => true,
		'msFlexPositive'                => true,
		'msFlexShrink'                  => true,
		'msGridColumn'                  => true,
		'msGridColumnSpan'              => true,
		'msGridRow'                     => true,
		'msGridRowSpan'                 => true,
		'WebkitAnimationIterationCount' => true,
		'WebkitBoxFlex'                 => true,
		'WebKitBoxFlexGroup'            => true,
		'WebkitBoxOrdinalGroup'         => true,
		'WebkitColumnCount'             => true,
		'WebkitColumns'                 => true,
		'WebkitFlex'                    => true,
		'WebkitFlexGrow'                => true,
		'WebkitFlexPositive'            => true,
		'WebkitFlexShrink'              => true,
		'WebkitLineClamp'               => true,
	);

	/** Active `<select>` value/defaultValue while rendering its descendant `<option>` elements. */
	private static mixed $select_value = null;

	/** @param string|\Closure(): string $body */
	private function __construct( private readonly string|\Closure $body ) {}

	/** The markup, rendering everything below it now. */
	public function html(): string {
		return is_string( $this->body ) ? $this->body : ( $this->body )();
	}

	/** Markup the compiler produced from literal JSX, escaped at build time. */
	public static function raw( string $html ): self {
		return new self( $html );
	}

	/**
	 * An element or component with the author's `key`. Placed in a `<Live>` region it says which record it
	 * is about (`data-wp-key`, which {@see Render\Live::region()} makes of this), so an update moves a
	 * row whole: WordPress's router and client/live-region.js both match elements by it. Hashed, because
	 * an author may key by something the page doesn't show, like an email address. Elsewhere it is
	 * dropped, as React drops it.
	 */
	public static function keyed( mixed $element, mixed $key ): self {
		return new self(
			static function () use ( $element, $key ): string {
				$html = self::child( $element );
				if ( ! Render\Live::rendering() || Js::isNullish( $key ) || 1 !== preg_match( '~^<[a-zA-Z][^\s/>]*(?=([^>]*))~', $html, $tag ) || str_contains( $tag[1], ' data-wp-key="' ) || str_contains( $tag[1], Render\Live::ROW_KEY ) ) {
					return $html;
				}

				return $tag[0] . Render\Live::ROW_KEY . substr( hash_hmac( 'sha256', 'live-key|' . Js::str( $key ), function_exists( 'wp_salt' ) ? wp_salt( 'nonce' ) : '' ), 0, 16 ) . '"' . substr( $html, strlen( $tag[0] ) );
			}
		);
	}

	/** `<Component {...props} />`: the props are already evaluated; the component runs when placed. */
	public static function component( \Closure $component, mixed $props ): self {
		return new self( static fn (): string => JsJobs::runComponent( $component, $props ) );
	}

	/**
	 * `<Component {...props} />` for a component proven at compile time to never suspend or
	 * enqueue promise jobs: runs directly without `JsJobs::runComponent` queue/Fiber checks.
	 */
	public static function syncComponent( \Closure $component, mixed $props ): self { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches existing Html camelCase naming.
		return new self( static fn (): string => self::child( $component( $props ) ) );
	}

	/** `<Component {...props} />` for a component from a JavaScript package, which can hold any value. */
	public static function dynamicComponent( mixed $component, mixed $props ): self { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches existing Html camelCase naming.
		return self::component( static fn ( mixed $props ): mixed => Js::dynamicCall( $component, new JsArray( array( $props ) ) ), $props );
	}

	/**
	 * A JSON-LD `<script>`. In JSON a `<` stands only inside a string, where `\u003C` says the same, so
	 * no value can close the element or open a comment.
	 *
	 * @param array<string, mixed> $attributes
	 */
	public static function jsonLd( array $attributes, mixed $json ): self { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches existing Html camelCase naming.
		$text = Js::isNullish( $json ) ? '' : str_replace( '<', '\u003C', Js::str( $json ) );
		return new self( '<script' . self::attributes( $attributes, false, 'script' ) . '>' . $text . '</script>' );
	}

	/** Replacement map for {@see self::escape()}. */
	private const ESCAPE = array(
		'&' => '&amp;',
		'<' => '&lt;',
		'>' => '&gt;',
		'"' => '&quot;',
		"'" => '&#x27;',
	);

	/** `&`, `<`, `>`, `"` and `'`, spelled as react-dom/server spells them. */
	public static function escape( string $text ): string {
		return strpbrk( $text, "&<>\"'" ) === false ? $text : strtr( $text, self::ESCAPE );
	}

	/**
	 * One child, rendered as React renders it: null, undefined and booleans render nothing, numbers
	 * print as JavaScript prints them, strings are escaped, arrays concatenate, and rendered HTML
	 * (or the lazy children Closure) is placed as it is.
	 */
	public static function child( mixed $value ): string {
		if ( $value instanceof self ) {
			return $value->html();
		}
		if ( is_string( $value ) ) {
			return self::escape( $value );
		}
		if ( null === $value || JsUndefined::Value === $value || is_bool( $value ) ) {
			return '';
		}
		if ( $value instanceof JsArray ) {
			$out = '';
			foreach ( $value->a as $item ) {
				if ( $item instanceof self ) {
					$out .= $item->html();
				} elseif ( is_string( $item ) ) {
					$out .= self::escape( $item );
				} elseif ( null !== $item && JsUndefined::Value !== $item && ! is_bool( $item ) ) {
					$out .= self::child( $item );
				}
			}
			return $out;
		}
		if ( is_int( $value ) || is_float( $value ) ) {
			return Js::numStr( $value );
		}
		if ( $value instanceof JsBigInt ) {
			return (string) $value;
		}
		throw new JsError(
			'Objects are not valid as a React child (found: ' . Js::str( $value ) . '). If you meant to render a collection of children, use an array instead.',
			'Error',
		);
	}

	/** Typed fast path for a string-like JSX child, falling back to {@see self::child()} for any leaked value. */
	public static function text( mixed $value ): string {
		if ( is_string( $value ) ) {
			return self::escape( $value );
		}
		if ( null === $value || JsUndefined::Value === $value || is_bool( $value ) ) {
			return '';
		}
		return self::child( $value );
	}

	/** Typed fast path for a numeric/scalar JSX child, falling back to {@see self::child()} for any leaked value. */
	public static function scalar( mixed $value ): string {
		if ( is_int( $value ) || is_float( $value ) ) {
			return Js::numStr( $value );
		}
		if ( is_string( $value ) ) {
			return self::escape( $value );
		}
		if ( null === $value || JsUndefined::Value === $value || is_bool( $value ) ) {
			return '';
		}
		return self::child( $value );
	}

	/** Single-attribute fast path for a statically verified HTML/SVG attribute name. */
	public static function attr( string $name, mixed $value, bool $allow_bool = false ): string {
		if ( is_string( $value ) ) {
			return ' ' . $name . '="' . self::escape( $value ) . '"';
		}
		if ( null === $value || JsUndefined::Value === $value || $value instanceof \Closure ) {
			return '';
		}
		if ( is_bool( $value ) ) {
			return $allow_bool ? ' ' . $name . '="' . ( $value ? 'true' : 'false' ) . '"' : '';
		}
		if ( is_int( $value ) || is_float( $value ) ) {
			return ' ' . $name . '="' . Js::numStr( $value ) . '"';
		}
		return ' ' . $name . '="' . self::escape( Js::str( $value ) ) . '"';
	}

	/** Single-attribute fast path for a statically verified URL attribute name. */
	public static function url_attr( string $name, mixed $value, bool $drop_empty = false, string $data_media_tag = '' ): string {
		if ( is_string( $value ) ) {
			$url = $value;
		} elseif ( null === $value || JsUndefined::Value === $value || is_bool( $value ) || $value instanceof \Closure ) {
			return '';
		} else {
			$url = Js::str( $value );
		}
		if ( $drop_empty && '' === $url ) {
			return '';
		}
		if ( ! self::safeUrl( $url ) && ( '' === $data_media_tag || ! self::safe_data_media_url( $data_media_tag, 'src', $url ) ) ) {
			return '';
		}
		return ' ' . $name . '="' . self::escape( $url ) . '"';
	}

	/** Single-attribute fast path for a statically verified boolean attribute name. */
	public static function bool_attr( string $name, mixed $value ): string {
		if ( is_bool( $value ) ) {
			return $value ? ' ' . $name . '=""' : '';
		}
		if ( null === $value || JsUndefined::Value === $value || $value instanceof \Closure ) {
			return '';
		}
		return Js::truthy( $value ) ? ' ' . $name . '=""' : '';
	}

	/** Single-attribute fast path for React's overloaded boolean attributes (`capture`, `download`). */
	public static function overloaded_bool_attr( string $name, mixed $value ): string {
		if ( is_string( $value ) ) {
			return ' ' . $name . '="' . self::escape( $value ) . '"';
		}
		if ( true === $value ) {
			return ' ' . $name . '=""';
		}
		if ( false === $value || null === $value || JsUndefined::Value === $value || $value instanceof \Closure ) {
			return '';
		}
		if ( is_int( $value ) || is_float( $value ) ) {
			return ' ' . $name . '="' . Js::numStr( $value ) . '"';
		}
		return ' ' . $name . '="' . self::escape( Js::str( $value ) ) . '"';
	}

	/** Single-attribute fast path for a dynamic `style` attribute (already narrowed via {@see self::styleOf()}). */
	public static function style_attr( mixed $value ): string {
		if ( null === $value || JsUndefined::Value === $value || $value instanceof \Closure ) {
			return '';
		}
		return self::style( $value );
	}

	/** Children, concatenated when placed. */
	public static function children( mixed ...$values ): self {
		return new self(
			static function () use ( $values ): string {
				$out = '';
				foreach ( $values as $value ) {
					$out .= self::child( $value );
				}
				return $out;
			}
		);
	}

	/**
	 * Compiler-escaped literal markup around each child, with one more literal than children.
	 * As with children(), only placement renders the evaluated child values.
	 *
	 * @param list<string> $literals
	 */
	public static function template( array $literals, mixed ...$children ): self {
		return new self(
			static function () use ( $literals, $children ): string {
				$out = $literals[0];
				foreach ( $children as $i => $child ) {
					$out .= self::child( $child );
					$out .= $literals[ $i + 1 ];
				}
				return $out;
			}
		);
	}

	/**
	 * Interleaved pre-escaped markup strings (even indices) and lazy child values (odd indices).
	 * Preserves left-to-right argument evaluation order when dynamic markup follows a lazy slot.
	 */
	public static function tpl( mixed ...$parts ): self {
		return new self(
			static function () use ( $parts ): string {
				$out = (string) ( $parts[0] ?? '' );
				$n   = count( $parts );
				for ( $i = 1; $i < $n; $i += 2 ) {
					$out .= self::child( $parts[ $i ] );
					if ( $i + 1 < $n ) {
						$out .= $parts[ $i + 1 ];
					}
				}
				return $out;
			}
		);
	}

	/**
	 * Use small candidates only when the image has a slot to fit. Otherwise browsers
	 * assume 100vw and an icon's extra markup would usually select the original.
	 *
	 * @param array<string, mixed> $attributes
	 * @param array{width: int, variants?: array<int, string>} $meta
	 */
	private static function image_candidates( array &$attributes, array $meta ): void {
		// A static srcset would override later changes to a bound src.
		if ( empty( $meta['variants'] ) || array_key_exists( 'data-wp-bind--src', $attributes ) || array_key_exists( 'srcSet', $attributes ) || array_key_exists( 'srcset', $attributes ) ) {
			return;
		}
		if ( $meta['width'] <= 480 && Js::isNullish( $attributes['sizes'] ?? null ) ) {
			$slot = $attributes['width'] ?? null;
			if ( array_key_exists( 'data-wp-bind--width', $attributes ) || ! is_numeric( $slot ) || (int) $slot < 1 || (int) $slot > array_key_last( $meta['variants'] ) ) {
				return;
			}
			$attributes['sizes'] = (int) $slot . 'px';
		}
		$candidates = array();
		foreach ( $meta['variants'] as $width => $file ) {
			$candidates[] = Assets::url( $file ) . ' ' . $width . 'w';
		}
		$candidates[]         = $attributes['src'] . ' ' . $meta['width'] . 'w';
		$attributes['srcSet'] = implode( ', ', $candidates );
	}

	/**
	 * An intrinsic element: `$attributes` are the props in source order (spreads already applied
	 * by the caller), `$children` the rendered children. Tags with React's own rules (input,
	 * textarea, select, option, pre) are handled here; anything React would hoist or preload
	 * (`<title>`, `<link>`, `<meta>` outside `<head>`, image preloads) is refused at build time.
	 *
	 * @param array<string, mixed> $attributes
	 */
	public static function element( string $tag, array $attributes, mixed ...$children ): self {
		$custom = str_contains( $tag, '-' ) && ! in_array( $tag, array( 'annotation-xml', 'color-profile', 'font-face', 'font-face-src', 'font-face-uri', 'font-face-format', 'font-face-name', 'missing-glyph' ), true );
		$open   = '<' . $tag;
		// `<code {...props} />`: the element's own content comes from the props, as in React. Text in the
		// raw-text elements can't be escaped, so those take only what is written between their tags.
		if ( array() === $children && ! Js::isNullish( $attributes['children'] ?? null ) && ! isset( self::VOID[ $tag ] ) && ! in_array( $tag, self::RAW_TEXT, true ) ) {
			$children = array( $attributes['children'] );
		}
		// React writes form-submission attributes after the others, in a fixed order.
		$late = match ( $tag ) {
			'input', 'button' => array( 'name', 'formAction', 'formEncType', 'formMethod', 'formTarget' ),
			'form' => array( 'action', 'encType', 'method', 'target' ),
			default => array(),
		};
		if ( array() !== $late ) {
			$after = array();
			foreach ( $late as $name ) {
				if ( array_key_exists( $name, $attributes ) ) {
					$after[ $name ] = $attributes[ $name ];
					unset( $attributes[ $name ] );
				}
			}
			$attributes += $after;
		}
		if ( 'input' === $tag ) {
			$checked = self::first( $attributes, 'checked', 'defaultChecked' );
			$value   = self::first( $attributes, 'value', 'defaultValue' );
			unset( $attributes['checked'], $attributes['defaultChecked'], $attributes['value'], $attributes['defaultValue'] );
			$open .= self::attributes( $attributes, false, $tag );
			if ( Js::truthy( $checked ) ) {
				$open .= ' checked=""';
			}
			if ( ! Js::isNullish( $value ) ) {
				$open .= self::attribute( 'value', $value, $tag );
			}
			return new self( $open . '/>' );
		}
		if ( 'textarea' === $tag ) {
			if ( array() !== $children ) {
				throw new JsError( 'Use the `defaultValue` or `value` props instead of setting children on <textarea>.', 'Error' );
			}
			$value = self::first( $attributes, 'value', 'defaultValue' );
			unset( $attributes['value'], $attributes['defaultValue'] );
			$open .= self::attributes( $attributes, false, $tag ) . '>';
			$text  = Js::isNullish( $value ) ? '' : self::escape( Js::str( $value ) );
			// The HTML parser drops a leading newline, so React doubles it.
			return new self( $open . ( str_starts_with( $text, "\n" ) ? "\n" : '' ) . $text . '</textarea>' );
		}
		if ( 'select' === $tag ) {
			$select_value = self::first( $attributes, 'value', 'defaultValue' );
			unset( $attributes['value'], $attributes['defaultValue'] );
			$open  .= self::attributes( $attributes, false, $tag );
			$active = Js::isNullish( $select_value ) ? null : $select_value;
			return new self(
				static function () use ( $open, $children, $active ): string {
					$previous           = self::$select_value;
					self::$select_value = $active;
					try {
						$body = '';
						foreach ( $children as $child ) {
							$body .= self::child( $child );
						}
					} finally {
						self::$select_value = $previous;
					}
					return $open . '>' . $body . '</select>';
				}
			);
		}
		if ( 'option' === $tag ) {
			$raw_value = $attributes['value'] ?? null;
			$selected  = $attributes['selected'] ?? null;
			unset( $attributes['selected'] );
			$open .= self::attributes( $attributes, false, $tag );
			return new self(
				static function () use ( $open, $children, $raw_value, $selected ): string {
					$body = '';
					foreach ( $children as $child ) {
						$body .= self::child( $child );
					}
					if ( null !== self::$select_value ) {
						$value       = ! Js::isNullish( $raw_value ) ? Js::str( $raw_value ) : self::option_text( $children );
						$is_selected = self::select_matches( self::$select_value, $value );
					} else {
						$is_selected = Js::truthy( $selected );
					}
					return $open . ( $is_selected ? ' selected=""' : '' ) . '>' . $body . '</option>';
				}
			);
		}
		if ( 'img' === $tag && is_string( $attributes['src'] ?? null ) && class_exists( Assets::class, false ) ) {
			$src  = $attributes['src'];
			$meta = Assets::metaForUrl( $src );
			if ( null !== $meta ) {
				if ( ! array_key_exists( 'width', $attributes ) && ! array_key_exists( 'height', $attributes ) ) {
					$attributes['width']  = $meta['width'];
					$attributes['height'] = $meta['height'];
				}
				self::image_candidates( $attributes, $meta );
			}
			$fp = $attributes['fetchPriority'] ?? $attributes['fetchpriority'] ?? null;
			if ( is_string( $fp ) && strtolower( $fp ) === 'high' ) {
				$srcSet = is_string( $attributes['srcSet'] ?? $attributes['srcset'] ?? null ) ? ( $attributes['srcSet'] ?? $attributes['srcset'] ) : null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$sizes  = is_string( $attributes['sizes'] ?? null ) ? $attributes['sizes'] : null;
				Assets::preloadImage( $src, $srcSet, $sizes ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			}
		}
		$open .= self::attributes( $attributes, $custom, $tag );
		if ( isset( self::VOID[ $tag ] ) ) {
			return new self( $open . '/>' );
		}
		// The HTML parser drops a leading newline in <pre> and <listing>, so React doubles it, but
		// only when the element's one child is a string.
		$leading = ( 'pre' === $tag || 'listing' === $tag ) && count( $children ) === 1 && is_string( $children[0] ) && str_starts_with( $children[0], "\n" );
		return new self(
			static function () use ( $open, $tag, $children, $leading ): string {
				$body = $leading ? "\n" : '';
				foreach ( $children as $child ) {
					$body .= self::child( $child );
				}
				return $open . '>' . $body . '</' . $tag . '>';
			}
		);
	}

	/** @param array<string, mixed> $attributes */
	private static function attributes( array $attributes, bool $custom, string $tag ): string {
		$out = '';
		foreach ( $attributes as $name => $value ) {
			$name = (string) $name;
			if ( 'children' === $name || 'key' === $name || 'ref' === $name || 'suppressContentEditableWarning' === $name || 'suppressHydrationWarning' === $name ) {
				continue;
			}
			// SpacePress's own checks run first, on the name the browser will see, whatever React does.
			$written = $custom ? ( 'className' === $name ? 'class' : $name ) : ( self::ALIASES[ $name ] ?? ( 'xlinkHref' === $name ? 'xlink:href' : $name ) );
			if ( ! self::safe_name( $written ) ) {
				continue;
			}
			$folded = strtolower( $written );
			$folded = str_starts_with( $folded, 'xlink:' ) ? 'xlink' . substr( $folded, 6 ) : $folded;
			// Event handlers never reach server HTML.
			if ( strlen( $folded ) > 2 && str_starts_with( $folded, 'on' ) ) {
				continue;
			}
			if ( isset( self::DANGEROUS[ $folded ] ) ) {
				continue;
			}
			$url = isset( self::URL[ $folded ] ) || ( str_starts_with( $folded, 'xlink' ) && isset( self::URL[ substr( $folded, 5 ) ] ) );
			if ( $url && ! Js::isNullish( $value ) && ! is_bool( $value ) && ! $value instanceof \Closure ) {
				$url_str = Js::str( $value );
				if ( ! self::safeUrl( $url_str ) && ! self::safe_data_media_url( $tag, $folded, $url_str ) ) {
					continue;
				}
			}
			// JSON uses double quotes for every key and string. Single-quote the
			// hydration payload so those bytes survive without an entity per quote.
			if ( ( 'data-wp-context' === $name || 'data-sp-props' === $name ) && is_string( $value ) ) {
				$out .= ' ' . $name . "='" . strtr(
					$value,
					array(
						'&' => '&amp;',
						'<' => '&lt;',
						'>' => '&gt;',
						"'" => '&#x27;',
					)
				) . "'";
				continue;
			}
			$out .= $custom ? self::custom_attribute( $name, $value ) : self::attribute( $name, $value, $tag );
		}
		return $out;
	}

	/** React's `flattenOptionChildren`: text from primitive and literal-text children only. */
	private static function option_text( array $children ): string {
		$out = '';
		foreach ( $children as $child ) {
			if ( null === $child || JsUndefined::Value === $child || is_bool( $child ) ) {
				continue;
			}
			if ( is_string( $child ) ) {
				$out .= $child;
			} elseif ( is_int( $child ) || is_float( $child ) || $child instanceof JsBigInt ) {
				$out .= Js::str( $child );
			} elseif ( $child instanceof JsArray ) {
				$out .= self::option_text( $child->a );
			} elseif ( $child instanceof self && is_string( $child->body ) && ! str_contains( $child->body, '<' ) ) {
				$out .= self::unescape( $child->body );
			} else {
				$out .= '[object Object]';
			}
		}
		return $out;
	}

	/** Inverse of escape(): recovers an `<option>`'s text value from its rendered children. */
	private static function unescape( string $html ): string {
		return strtr(
			$html,
			array(
				'&amp;'  => '&',
				'&lt;'   => '<',
				'&gt;'   => '>',
				'&quot;' => '"',
				'&#x27;' => "'",
			)
		);
	}

	/** Whether an `<option>`'s value matches the enclosing `<select>`'s value/defaultValue. */
	private static function select_matches( mixed $selected_value, string $option_value ): bool {
		$items = $selected_value instanceof JsArray ? $selected_value->a : ( is_array( $selected_value ) ? $selected_value : null );
		if ( null !== $items ) {
			foreach ( $items as $item ) {
				if ( Js::str( $item ) === $option_value ) {
					return true;
				}
			}
			return false;
		}
		return Js::str( $selected_value ) === $option_value;
	}

	/** The first of two attributes that isn't null or undefined, as React picks `value` over `defaultValue`. */
	private static function first( array $attributes, string $name, string $fallback ): mixed {
		$value = $attributes[ $name ] ?? null;
		return Js::isNullish( $value ) ? ( $attributes[ $fallback ] ?? null ) : $value;
	}

	/** One attribute of an HTML or SVG element, by react-dom-server's `pushAttribute`. */
	private static function attribute( string $name, mixed $value, string $tag ): string {
		if ( Js::isNullish( $value ) || $value instanceof \Closure ) {
			return '';
		}
		// The browser reads `STYLE` and `Style` as `style`: every spelling goes through `style()`.
		if ( strtolower( $name ) === 'style' ) {
			return self::style( $value );
		}
		if ( 'href' === $name || 'src' === $name || 'action' === $name || 'formAction' === $name || 'xlinkHref' === $name ) {
			if ( is_bool( $value ) ) {
				return '';
			}
			$url = Js::str( $value );
			// React keeps an empty `href` only on <a>, and drops an empty `src` and `href` elsewhere.
			if ( '' === $url && ( 'src' === $name || ( 'href' === $name && 'a' !== $tag ) ) ) {
				return '';
			}
			return ' ' . ( 'xlinkHref' === $name ? 'xlink:href' : $name ) . '="' . self::escape( $url ) . '"';
		}
		if ( 'defaultValue' === $name || 'defaultChecked' === $name || 'innerHTML' === $name ) {
			return '';
		}
		if ( 'autoFocus' === $name || 'multiple' === $name || 'muted' === $name ) {
			return Js::truthy( $value ) ? ' ' . strtolower( $name ) . '=""' : '';
		}
		if ( isset( self::BOOLEAN[ $name ] ) ) {
			return Js::truthy( $value ) ? ' ' . $name . '=""' : '';
		}
		if ( isset( self::BOOLEANISH[ $name ] ) ) {
			return ' ' . $name . '="' . self::escape( Js::str( $value ) ) . '"';
		}
		if ( 'capture' === $name || 'download' === $name ) {
			return match ( true ) {
				true === $value => ' ' . $name . '=""',
				false === $value => '',
				default => ' ' . $name . '="' . self::escape( Js::str( $value ) ) . '"',
			};
		}
		if ( 'cols' === $name || 'rows' === $name || 'size' === $name || 'span' === $name ) {
			$n = Js::toNumber( $value );
			return is_nan( (float) $n ) || $n < 1 ? '' : ' ' . $name . '="' . self::escape( Js::str( $value ) ) . '"';
		}
		if ( 'rowSpan' === $name || 'start' === $name ) {
			return is_nan( (float) Js::toNumber( $value ) ) ? '' : ' ' . $name . '="' . self::escape( Js::str( $value ) ) . '"';
		}
		// React drops other props starting with `on`.
		if ( strlen( $name ) > 2 && strtolower( substr( $name, 0, 2 ) ) === 'on' ) {
			return '';
		}
		$name = self::ALIASES[ $name ] ?? $name;
		if ( is_bool( $value ) ) {
			$prefix = strtolower( substr( $name, 0, 5 ) );
			if ( 'data-' !== $prefix && 'aria-' !== $prefix ) {
				return '';
			}
		}
		return ' ' . $name . '="' . self::escape( Js::str( $value ) ) . '"';
	}

	/** An attribute of a custom element (a tag with a dash): props pass through by name. */
	private static function custom_attribute( string $name, mixed $value ): string {
		if ( Js::isNullish( $value ) || false === $value || $value instanceof \Closure ) {
			return '';
		}
		if ( strtolower( $name ) === 'style' ) {
			return self::style( $value );
		}
		if ( $value instanceof JsObject || $value instanceof JsArray ) {
			return '';
		}
		return ' ' . ( 'className' === $name ? 'class' : $name ) . '="' . ( true === $value ? '' : self::escape( Js::str( $value ) ) ) . '"';
	}

	/**
	 * `style={{ … }}` limited to the property names the compiler saw in the style's type, so data
	 * that carries extra keys (decoded JSON, a row) can't add properties.
	 *
	 * @param list<string> $names
	 */
	// phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the method name used by compiled PHP.
	public static function styleOf( mixed $style, array $names ): mixed {
		// The compiler admits only objects; anything else (a string from data) renders nothing.
		if ( ! $style instanceof JsObject ) {
			return JsUndefined::Value;
		}
		return new JsObject( array_intersect_key( $style->p, array_flip( $names ) ) );
	}

	/** `style={{ … }}`, by react-dom-server's `pushStyleAttribute`. */
	private static function style( mixed $style ): string {
		if ( ! $style instanceof JsObject ) {
			throw new JsError( 'The `style` prop expects a mapping from style properties to values, not a string.', 'Error' );
		}
		// CSS names by property name: the same few repeat on every styled element.
		static $css_names = array();
		$parts            = array();
		foreach ( $style->p as $name => $value ) {
			$name = (string) $name;
			if ( Js::isNullish( $value ) || is_bool( $value ) || '' === $value ) {
				continue;
			}
			// A property name is an identifier or a custom property; anything else could close the
			// declaration or the attribute.
			if ( preg_match( '/^(--)?[a-zA-Z][a-zA-Z0-9-]*\z/', $name ) !== 1 ) {
				continue;
			}
			if ( str_starts_with( $name, '--' ) ) {
				$raw = trim( Js::str( $value ) );
				if ( str_contains( $raw, ';' ) || stripos( $raw, 'url(' ) !== false || str_contains( $raw, '\\' ) ) {
					continue;
				}
				$parts[] = self::escape( $name ) . ':' . self::escape( $raw );
				continue;
			}
			$css = $css_names[ $name ] ??= (string) preg_replace( '/^ms-/', '-ms-', self::escape( strtolower( (string) preg_replace( '/([A-Z])/', '-$1', $name ) ) ) );
			if ( is_int( $value ) || is_float( $value ) ) {
				$text = ( 0.0 === (float) $value || isset( self::UNITLESS[ $name ] ) ) ? Js::str( $value ) : Js::str( $value ) . 'px';
			} else {
				$raw = trim( Js::str( $value ) );
				// A value can't add declarations or leave the attribute: the compiler fixes the
				// property names, so a `;` (React warns about it) or `url(` from data is dropped.
				if ( str_contains( $raw, ';' ) || stripos( $raw, 'url(' ) !== false || stripos( $raw, 'expression(' ) !== false || str_contains( $raw, '\\' ) ) {
					continue;
				}
				$text = self::escape( $raw );
			}
			$parts[] = $css . ':' . $text;
		}
		return array() === $parts ? '' : ' style="' . implode( ';', $parts ) . '"';
	}

	/** React's VALID_ATTRIBUTE_NAME_REGEX. */
	private static function safe_name( string $name ): bool {
		// An all-ASCII name (nearly every one) needs only the regex's ASCII ranges.
		if ( strspn( $name, ':ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz-.0123456789' ) === strlen( $name ) ) {
			return '' !== $name && strspn( $name, ':ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz', 0, 1 ) === 1;
		}
		return preg_match( '/^[:A-Z_a-z\x{00C0}-\x{00D6}\x{00D8}-\x{00F6}\x{00F8}-\x{02FF}\x{0370}-\x{037D}\x{037F}-\x{1FFF}\x{200C}-\x{200D}\x{2070}-\x{218F}\x{2C00}-\x{2FEF}\x{3001}-\x{D7FF}\x{F900}-\x{FDCF}\x{FDF0}-\x{FFFD}][:A-Z_a-z\x{00C0}-\x{00D6}\x{00D8}-\x{00F6}\x{00F8}-\x{02FF}\x{0370}-\x{037D}\x{037F}-\x{1FFF}\x{200C}-\x{200D}\x{2070}-\x{218F}\x{2C00}-\x{2FEF}\x{3001}-\x{D7FF}\x{F900}-\x{FDCF}\x{FDF0}-\x{FFFD}\-.0-9\x{00B7}\x{0300}-\x{036F}\x{203F}-\x{2040}]*\z/u', $name ) === 1;
	}

	/**
	 * SpacePress's URL policy: http(s) and mailto URLs, and URLs without a scheme (`/a`, `?page=2`,
	 * `posts/1`, `#top`). Any other scheme, and a protocol-relative `//host`, drops the attribute.
	 * The compiler refuses a literal that fails this check.
	 */
	public static function safeUrl( string $url ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$url = self::browser_url( $url );
		if ( str_starts_with( $url, '//' ) || str_starts_with( $url, '/\\' ) || str_starts_with( $url, '\\' ) ) {
			return false;
		}
		// A scheme is what comes before the first `:`, if no `/`, `?` or `#` comes first.
		$colon = strpos( $url, ':' );
		if ( false === $colon || strcspn( $url, '/?#' ) < $colon ) {
			return true;
		}
		return in_array( strtolower( substr( $url, 0, $colon ) ), array( 'http', 'https', 'mailto' ), true );
	}

	/** The URL as a browser reads it: leading and trailing C0 controls and spaces, and tabs and newlines anywhere, ignored. */
	private static function browser_url( string $url ): string {
		$url = trim( $url, "\x00..\x20" );

		return strpbrk( $url, "\t\n\r" ) === false ? $url : str_replace( array( "\t", "\n", "\r" ), '', $url );
	}

	/**
	 * Strictly base64-encoded media `data:` URIs (from `?inline` asset imports) on `src` of media
	 * elements only. Never allowed on navigation/frame/script attributes or with non-media MIME types.
	 */
	private static function safe_data_media_url( string $tag, string $attr, string $url ): bool {
		if ( 'src' !== $attr ) {
			return false;
		}
		$clean   = self::browser_url( $url );
		$pattern = match ( $tag ) {
			'img' => '#^data:image/(?:png|jpe?g|gif|webp|avif|svg\+xml|x-icon|vnd\.microsoft\.icon|bmp);base64,[A-Za-z0-9+/=]+\z#i',
			'audio' => '#^data:audio/(?:mpeg|ogg|wav|webm|aac|flac);base64,[A-Za-z0-9+/=]+\z#i',
			'video' => '#^data:video/(?:mp4|webm|ogg);base64,[A-Za-z0-9+/=]+\z#i',
			'source' => '#^data:(?:image/(?:png|jpe?g|gif|webp|avif|svg\+xml|x-icon|vnd\.microsoft\.icon|bmp)|audio/(?:mpeg|ogg|wav|webm|aac|flac)|video/(?:mp4|webm|ogg));base64,[A-Za-z0-9+/=]+\z#i',
			default => null,
		};
		return null !== $pattern && preg_match( $pattern, $clean ) === 1;
	}
}
