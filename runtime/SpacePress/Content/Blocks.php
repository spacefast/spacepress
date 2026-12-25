<?php

declare(strict_types=1);

namespace SpacePress\Content;

use SpacePress\Html;
use SpacePress\JsArray;
use SpacePress\JsObject;
use SpacePress\Seam;
use SpacePress\Wp\EditableTsx;
use SpacePress\Wp\Runtime;
use WP_HTML_Tag_Processor as Tags;

/**
 * Components in Markdown (docs/decisions/2026-11-13-components-in-markdown.md).
 *
 * A component discovered from a page or listed in `export const blocks` is one block in the
 * editor and one tag in a Markdown file:
 *
 *     <Callout type="warning" title="Heads up">
 *     Mind the **gap**.
 *     </Callout>
 *
 * is stored as
 *
 *     <!-- wp:<app>/callout {"type":"warning","title":"Heads up"} -->
 *     <!-- wp:paragraph --><p>Mind the <strong>gap</strong>.</p><!-- /wp:paragraph -->
 *     <!-- /wp:<app>/callout -->
 *
 * The tag's attributes are the block's attributes, typed by the component's props; what is between
 * the tags is Markdown, stored as the block's inner blocks, so the editor edits it as any content.
 * The block renders on the server through the component itself: its `children` are the inner
 * blocks, rendered. Writing the block back gives the same tag, so `spacepress sync` round-trips it.
 */
final class Blocks {

	/** Set while core's block renderer (the editor's preview) is answering. */
	private static bool $previewing = false;

	/** Set while it answers client/blocks.js, which edits the preview in place: text props are marked. */
	private static bool $marking = false;

	/** The four invisible characters a marked prop's path is spelled in, two bits each. */
	private const DIGITS = array( "\u{200B}", "\u{200C}", "\u{200D}", "\u{2060}" );

	/**
	 * Block names registered by SpacePress itself (excludes any name another plugin already owned).
	 *
	 * @var array<string, true>
	 */
	private static array $registered = array();

	/**
	 * Each nested filter invocation owns its tokens until WordPress finishes sanitizing the block.
	 *
	 * @var list<?array<string, string>>
	 */
	private static array $kses_tokens = array();

	/** @var list<array<string, array>> Rendered block specs by component, one set per nested page render. */
	private static array $style_captures = array();

	public static function begin_style_capture(): void {
		self::$style_captures[] = array();
	}

	/**
	 * Live updates replace region HTML without fetching a new document head. A later update
	 * can introduce any registered block, but only preload fonts used in the initial render.
	 *
	 * @return array{list<string>, list<array{file: string, type: string}>}
	 */
	public static function end_style_capture( array $available ): array {
		$blocks = array_pop( self::$style_captures );
		$parent = array_key_last( self::$style_captures );
		if ( null !== $parent ) {
			self::$style_captures[ $parent ] += $blocks;
		}
		$fonts = array();
		foreach ( $blocks as $spec ) {
			foreach ( $spec['preloads'] ?? array() as $font ) {
				$fonts[ $font['file'] ] = $font;
			}
		}
		return array( self::styles( \SpacePress\Render\Live::used() ? $available : $blocks ), array_values( $fonts ) );
	}

	/** @return list<string> Stylesheets in import order, shared dependencies included once. */
	public static function styles( array $blocks ): array {
		$files = array();
		foreach ( $blocks as $spec ) {
			foreach ( $spec['styles'] ?? array() as $file ) {
				$files[ $file ] = true;
			}
		}
		return array_keys( $files );
	}

	/** @return array<string, array{tag: string, component: string, attributes: array<string, array>}> by block name */
	public static function all(): array {
		return Runtime::plugin()?->schema->contentBlocks() ?? array();
	}

	/** @return ?array{string, array} the block name and spec for a tag (`Callout`) */
	private static function by_tag( string $tag ): ?array {
		foreach ( self::all() as $name => $spec ) {
			if ( $spec['tag'] === $tag ) {
				return array( $name, $spec );
			}
		}
		return null;
	}

	/**
	 * init: each component block is a dynamic block, rendered by its component. In the editor,
	 * client/blocks.js edits it on its own preview: the server renders the component with each text
	 * prop marked (self::mark), the script turns the marks into `data-sp-edit*` attributes on the
	 * elements that show them, and a click there edits the prop in place. A block with `children`
	 * holds inner blocks, edited where the component places them.
	 */
	public static function register(): void {
		$blocks = self::all() + EditableTsx::blocks();
		if ( array() === $blocks ) {
			return;
		}
		add_filter(
			'rest_request_before_callbacks',
			static function ( mixed $response, array $handler, \WP_REST_Request $request ): mixed {
				self::$previewing = str_starts_with( $request->get_route(), '/wp/v2/block-renderer/' );
				self::$marking    = self::$previewing && ! empty( $request->get_param( 'spEdit' ) ) && current_user_can( 'edit_posts' );
				return $response;
			},
			10,
			3
		);
		add_filter(
			'rest_request_after_callbacks',
			static function ( mixed $response ): mixed {
				self::$previewing = false;
				self::$marking    = false;
				return $response;
			}
		);
		add_action(
			'enqueue_block_editor_assets',
			static function () use ( $blocks ): void {
				$plugin        = Runtime::plugin();
				$react_islands = $plugin?->schema->reactIslands() ?? array();
				$specs         = array();
				foreach ( $blocks as $name => $spec ) {
					$react_ns       = is_string( $spec['reactIsland'] ?? null ) ? $spec['reactIsland'] : null;
					$specs[ $name ] = array(
						'tag'         => $spec['tag'],
						'attributes'  => self::attributes( $spec ),
						'fields'      => $spec['fields'] ?? array(),
						'required'    => $spec['required'] ?? array(),
						'sections'    => $spec['sections'] ?? array(),
						'children'    => ! empty( $spec['children'] ),
						'reactIsland' => $react_ns,
						'editableTsx' => ! empty( $spec['editableTsx'] ),
						'supports'    => self::supports( $spec ),
						'styles'      => self::style_attributes( $spec ),
					);
					if ( null !== $react_ns && null !== $plugin && is_array( $react_islands[ $react_ns ] ?? null ) ) {
						$island = $react_islands[ $react_ns ];
						if ( function_exists( 'wp_register_script_module' ) ) {
							foreach ( is_array( $island['blockScripts'] ?? null ) ? $island['blockScripts'] : array() as $src ) {
								if ( ! is_string( $src ) || '' === $src ) {
									continue;
								}
								$handle = 'spacepress-block-editor-' . substr( md5( $name . '|' . $src ), 0, 12 );
								$url    = str_starts_with( $src, '/' )
									? ( \SpacePress\Wp\PublicFiles::script_url( $plugin, $src ) ?? home_url( $src ) )
									: $src;
								wp_register_script_module( $handle, $url, array(), null );
								wp_enqueue_script_module( $handle );
							}
						}
						if ( function_exists( 'wp_enqueue_style' ) ) {
							foreach ( is_array( $island['blockLinks'] ?? null ) ? $island['blockLinks'] : array() as $link ) {
								if ( ! is_array( $link ) || 'stylesheet' !== ( $link['rel'] ?? null ) || ! is_string( $link['href'] ?? null ) ) {
									continue;
								}
								$href = str_starts_with( $link['href'], '/' )
									? ( \SpacePress\Wp\PublicFiles::url( $plugin, $link['href'] ) ?? home_url( $link['href'] ) )
									: $link['href'];
								wp_enqueue_style( 'spacepress-block-editor-css-' . substr( md5( $href ), 0, 12 ), $href, array(), null );
							}
						}
					}
				}
				wp_enqueue_script( 'spacepress-inline', plugins_url( 'sp/Content/client/inline.js', \SpacePress\Wp\Runtime::file() ), array(), null, true );
				$client = array( 'spacepress-inline' );
				if ( array() !== array_filter( array_column( $specs, 'editableTsx' ) ) ) {
					$client[] = 'spacepress-component-text';
					wp_enqueue_script( 'spacepress-component-text', plugins_url( 'sp/Content/client/shared.js', \SpacePress\Wp\Runtime::file() ), array( 'wp-api-fetch', 'wp-block-editor', 'wp-core-data', 'wp-data', 'wp-editor', 'wp-element', 'wp-hooks', 'wp-i18n', 'wp-notices', 'wp-url' ), null, true );
				}
				wp_enqueue_script( 'spacepress-content-blocks', plugins_url( 'sp/Content/client/blocks.js', \SpacePress\Wp\Runtime::file() ), array( ...$client, 'wp-api-fetch', 'wp-blocks', 'wp-block-editor', 'wp-components', 'wp-core-data', 'wp-data', 'wp-element', 'wp-hooks', 'wp-i18n', 'wp-url' ), null, true );
				wp_add_inline_script( 'spacepress-content-blocks', 'window.spContentBlocks = ' . wp_json_encode( (object) $specs, JSON_HEX_TAG ) . ';', 'before' );
			}
		);
		foreach ( $blocks as $name => $spec ) {
			if ( \WP_Block_Type_Registry::get_instance()->is_registered( $name ) ) {
				continue;
			}
			register_block_type(
				$name,
				array(
					'title'           => $spec['tag'],
					'category'        => 'design',
					'attributes'      => self::attributes( $spec ),
					'supports'        => self::supports( $spec ),
					'render_callback' => ! empty( $spec['editableTsx'] )
						? static fn ( array $attrs ): string => EditableTsx::render_block( $spec, $attrs )
						: static fn ( array $attrs, string $content ): string => self::render( $spec, $attrs, $content ),
				)
			);
			self::$registered[ $name ] = true;
		}
		self::$registered += array_fill_keys( array_keys( EditableTsx::text_block() ), true );
		if ( array() !== self::$registered ) {
			// Both KSES parsers sanitize block attributes inside wp_filter_post_kses.
			foreach ( array( 'content_save_pre', 'excerpt_save_pre', 'content_filtered_save_pre' ) as $hook ) {
				add_filter( $hook, array( self::class, 'capture_kses_attrs' ), 9 );
				add_filter( $hook, array( self::class, 'restore_kses_attrs' ), 11 );
			}
		}
	}

	/**
	 * The attributes as the editor holds them. A choice prop the component may go without gets an empty
	 * choice, so the editor's select can show and return to "not set"; a choice it needs defaults to its
	 * first value, so the select shows what is saved. An empty string is an unset prop (self::props).
	 */
	private static function attributes( array $spec ): array {
		// `required` inside object schemas is SpacePress's check of a Markdown tag (self::fits) and the
		// editor's empty values, not WordPress's: core validates registered attributes on every render
		// and would drop a block stored before a field became required.
		$attributes = array_map( array( self::class, 'without_required' ), $spec['attributes'] );
		foreach ( $attributes as $key => $attribute ) {
			if ( ! isset( $attribute['enum'] ) ) {
				continue;
			}
			if ( in_array( $key, $spec['required'] ?? array(), true ) ) {
				$attributes[ $key ]['default'] = $attribute['enum'][0];
			} else {
				$attributes[ $key ]['enum'] = array( '', ...$attribute['enum'] );
			}
		}

		return $attributes;
	}

	/**
	 * The looks that people can give a component's section, on top of its own: Gutenberg's supports, stored
	 * as in any core block. The component draws its own markup, so nothing is serialized for it and
	 * {@see styled()} puts them on its root element. A component whose own prop has one of Gutenberg's
	 * names keeps the name. An island's markup is React's, and a page's is its code's.
	 */
	private static function supports( array $spec ): array {
		$supports = $spec['supports'] ?? array( 'html' => false );
		$props    = $spec['attributes'];
		if ( isset( $props['style'] ) || ! empty( $spec['editableTsx'] ) || is_string( $spec['reactIsland'] ?? null ) ) {
			return $supports;
		}
		$own   = array( '__experimentalSkipSerialization' => true );
		$looks = array(
			'__experimentalBorder' => array( 'radius' => true ) + $own,
			'spacing'              => array(
				'padding' => true,
				'margin'  => array( 'bottom' ),
			) + $own,
			'typography'           => array( 'textAlign' => true ) + $own,
		);
		if ( ! isset( $props['backgroundColor'] ) && ! isset( $props['textColor'] ) ) {
			$looks['color'] = array(
				'background' => true,
				'text'       => true,
			) + $own;
		}

		return $supports + $looks;
	}

	/** @return list<string> The attributes Gutenberg keeps those looks in, which are no props of the component. */
	private static function style_attributes( array $spec ): array {
		$supports = self::supports( $spec );
		if ( ! isset( $supports['spacing']['__experimentalSkipSerialization'] ) ) {
			return array();
		}
		return isset( $supports['color']['__experimentalSkipSerialization'] ) ? array( 'style', 'backgroundColor', 'textColor' ) : array( 'style' );
	}

	/** The attributes that hold the looks of a block of ours. None for any other block. */
	public static function looks_of( string $block ): array {
		$spec = self::all()[ $block ] ?? null;

		return null === $spec ? array() : self::style_attributes( $spec );
	}

	/** The component's markup with the looks this block has. Without any, exactly as the component made it. */
	private static function styled( array $spec, array $attrs, string $html ): string {
		$names = self::style_attributes( $spec );
		$attrs = array_intersect_key( $attrs, array_flip( $names ) );
		$style = is_array( $attrs['style'] ?? null ) ? $attrs['style'] : array();
		if ( array() === $attrs || '' === trim( $html ) ) {
			return $html;
		}
		$given = array(
			'spacing' => array_filter(
				array(
					'padding' => $style['spacing']['padding'] ?? null,
					'margin'  => array_intersect_key( (array) ( $style['spacing']['margin'] ?? array() ), array( 'bottom' => 1 ) ),
				)
			),
			'border'  => array_filter( array( 'radius' => $style['border']['radius'] ?? null ) ),
		);
		if ( in_array( 'textColor', $names, true ) ) {
			$presets = array(
				'background' => 'backgroundColor',
				'text'       => 'textColor',
			);
			foreach ( $presets as $part => $preset ) {
				$slug                    = $attrs[ $preset ] ?? null;
				$given['color'][ $part ] = is_string( $slug ) && '' !== $slug ? 'var:preset|color|' . _wp_to_kebab_case( $slug ) : ( $style['color'][ $part ] ?? null );
			}
			$given['color'] = array_filter( $given['color'], 'is_string' );
		}
		// A stored value is one CSS value. The style engine escapes HTML, and would let one end its declaration.
		array_walk_recursive(
			$given,
			static function ( mixed &$value ): void {
				$value = is_scalar( $value ) && 1 === preg_match( '/^(?:#[0-9a-f]{3,8}|(?:rgb|hsl)a?\([0-9.,%\/ ]+\)|-?[0-9.]+(?:[a-z]{1,4}|%)?|[a-z]{3,24}|var:preset\|[a-z]+\|[a-z0-9-]+|var\(--wp--[a-z0-9-]+\))$/i', (string) $value ) ? (string) $value : null;
			}
		);
		$css   = rtrim( (string) ( wp_style_engine_get_styles( array_filter( $given ) )['css'] ?? '' ), ';' );
		$align = $style['typography']['textAlign'] ?? null;
		if ( in_array( $align, array( 'left', 'center', 'right' ), true ) ) {
			$css .= ( '' === $css ? '' : ';' ) . "text-align:$align";
		}
		if ( '' === $css ) {
			return $html;
		}
		$html = 1 === self::roots( $html ) ? $html : "<div>$html</div>";
		$tags = new Tags( $html );
		if ( ! $tags->next_tag() ) {
			return $html;
		}
		$own = $tags->get_attribute( 'style' );
		$tags->set_attribute( 'style', is_string( $own ) && '' !== trim( $own ) ? rtrim( trim( $own ), ';' ) . ';' . $css : $css );

		return $tags->get_updated_html();
	}

	/** A schema with every `required` list removed, nested ones too. */
	private static function without_required( array $schema ): array {
		unset( $schema['required'] );
		foreach ( array( 'items', 'properties' ) as $key ) {
			if ( isset( $schema[ $key ] ) && is_array( $schema[ $key ] ) ) {
				$schema[ $key ] = 'items' === $key ? self::without_required( $schema[ $key ] ) : array_map( array( self::class, 'without_required' ), $schema[ $key ] );
			}
		}

		return $schema;
	}

	/**
	 * A block's props, in the order they are stored: the attributes the component declares, without
	 * an empty string (the editor stores a cleared field as `""`), and a required choice the block
	 * doesn't store yet as its default.
	 *
	 * @return array<string, mixed>
	 */
	private static function props( array $spec, array $attrs ): array {
		$attributes = self::attributes( $spec );
		$props      = array();
		foreach ( $attrs as $key => $value ) {
			if ( isset( $attributes[ $key ] ) && null !== $value && ( '' !== $value || in_array( $key, $spec['required'] ?? array(), true ) ) ) {
				$props[ $key ] = $value;
			}
		}
		foreach ( $attributes as $key => $attribute ) {
			if ( ! array_key_exists( $key, $props ) && isset( $attribute['default'] ) ) {
				$props[ $key ] = $attribute['default'];
			}
		}

		return $props;
	}

	/**
	 * Normalized block attributes converted to JavaScript runtime values (JsObject / JsArray / scalars).
	 *
	 * @return array<string, mixed>
	 */
	public static function extractProps( array $spec, array $attrs ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches existing Blocks camelCase API.
		$props = array();
		foreach ( self::props( $spec, $attrs ) as $key => $value ) {
			$props[ $key ] = self::js( $value, $spec['attributes'][ $key ] ?? array() );
		}

		return $props;
	}

	/** A stored list or object prop as the component reads it: a JavaScript array or object, by its schema. */
	private static function js( mixed $value, array $schema ): mixed {
		if ( ! is_array( $value ) ) {
			return $value;
		}
		if ( 'array' === ( $schema['type'] ?? ( array_is_list( $value ) ? 'array' : 'object' ) ) ) {
			return new JsArray( array_map( static fn ( mixed $item ): mixed => self::js( $item, $schema['items'] ?? array() ), array_values( $value ) ) );
		}
		$object = array();
		foreach ( $value as $key => $member ) {
			$object[ (string) $key ] = self::js( $member, $schema['properties'][ $key ] ?? array() );
		}

		return new JsObject( $object );
	}

	/** Whether the current request is rendering a Gutenberg inline-editable block preview. */
	public static function marking(): bool {
		return self::$marking;
	}

	/**
	 * The editor's preview: each text, media and link prop carries its path (`title`, `tiers.0.name`)
	 * in invisible characters, which client/inline.js reads off the rendered HTML to find the element
	 * that shows it. Text is wrapped (U+2063, the path, U+2062, the text, U+2064), so the script knows
	 * where it starts and ends; a URL is followed by its mark (U+2063, the path, U+2064), so it still
	 * starts with its scheme and passes the renderer's URL checks.
	 *
	 * An empty value stays empty, because a component can test it (`title && <h2>`). `$empty_text`
	 * marks empty text too, for values known to go straight into the markup.
	 */
	public static function mark( mixed $value, array $field, string $path, bool $empty_text = false ): mixed {
		$kind = $field['kind'] ?? null;
		if ( is_string( $value ) && ( '' !== $value || ( $empty_text && 'text' === $kind ) ) && in_array( $kind, array( 'text', 'media', 'url' ), true ) ) {
			$code = '';
			foreach ( str_split( $path ) as $byte ) {
				for ( $shift = 6; $shift >= 0; $shift -= 2 ) {
					$code .= self::DIGITS[ ( ord( $byte ) >> $shift ) & 3 ];
				}
			}
			return 'text' === $kind ? "\u{2063}{$code}\u{2062}{$value}\u{2064}" : "{$value}\u{2063}{$code}\u{2064}";
		}
		if ( ! is_array( $value ) ) {
			return $value;
		}
		$out = array();
		foreach ( $value as $key => $member ) {
			$inner       = 'list' === $kind ? ( $field['item'] ?? array() ) : ( $field['fields'][ $key ] ?? array() );
			$out[ $key ] = self::mark( $member, $inner, "$path.$key", $empty_text );
		}

		return $out;
	}

	/** The path that a mark holds. */
	public static function marked_path( string $mark ): string {
		$digits = array_flip( self::DIGITS );
		$bits   = array();
		foreach ( mb_str_split( $mark, 1, 'UTF-8' ) as $char ) {
			if ( isset( $digits[ $char ] ) ) {
				$bits[] = $digits[ $char ];
			}
		}
		$path = '';
		foreach ( array_chunk( $bits, 4 ) as $byte ) {
			$path .= chr( array_reduce( $byte, static fn ( int $sum, int $bit ): int => $sum * 4 + $bit, 0 ) );
		}

		return $path;
	}

	/** Rendered HTML without the marks. */
	public static function unmark( string $html ): string {
		return (string) preg_replace( '/\x{2063}[' . implode( '', self::DIGITS ) . ']*\x{2062}?|\x{2064}/u', '', $html );
	}

	/**
	 * Rendered HTML with only the marks whose path starts with this nonce, without the nonce. Any other
	 * mark was in the page's data.
	 */
	public static function own_marks( string $html, string $nonce ): string {
		$digits = '[' . implode( '', self::DIGITS ) . ']*';
		$prefix = substr( self::mark( 'x', array( 'kind' => 'url' ), $nonce ), 1 + strlen( "\u{2063}" ), -strlen( "\u{2064}" ) );
		$open   = array();

		return (string) preg_replace_callback(
			"/\u{2063}($digits)([\u{2062}\u{2064}]?)|\u{2064}|\u{2062}/u",
			static function ( array $token ) use ( $prefix, &$open ): string {
				if ( ! isset( $token[1] ) ) {
					return "\u{2064}" === $token[0] && true === array_pop( $open ) ? $token[0] : '';
				}
				$own = '' !== $token[2] && str_starts_with( $token[1], $prefix );
				if ( "\u{2062}" === $token[2] ) {
					$open[] = $own;
				}
				return $own ? "\u{2063}" . substr( $token[1], strlen( $prefix ) ) . $token[2] : '';
			},
			$html
		);
	}

	/** Whether `$content` starts with Gutenberg's saved top-level wrapper for this exact React island. */
	private static function is_saved_react_island( string $content, string $island_namespace ): bool {
		return 1 === preg_match(
			'/\A\s*<div\b[^>]*\bdata-sp-react-island="' . preg_quote( \SpacePress\Html::escape( $island_namespace ), '/' ) . '"/',
			$content
		);
	}

	/** The component, called with the block's attributes as props and its rendered inner blocks as `children`. */
	private static function render( array $spec, array $attrs, string $content ): string {
		if ( ! empty( $spec['styles'] ) ) {
			$capture = array_key_last( self::$style_captures );
			if ( null === $capture ) {
				// A theme template may render blocks outside the app page.
				\SpacePress\Assets::enqueue( $spec['styles'], $spec['preloads'] ?? array() );
			} else {
				self::$style_captures[ $capture ][ $spec['component'] ] = $spec;
			}
		}
		// Tier 3 React 19 island block: when Gutenberg's `save()` already serialized static SSR HTML
		// into `post_content` (`data-sp-react-island="<namespace>"`), serve that HTML directly with
		// zero Node in production and enqueue the frontend hydration bundle (`hydrateRoot`).
		if ( is_string( $spec['reactIsland'] ?? null ) ) {
			\SpacePress\Islands::useReactIsland( $spec['reactIsland'] );
			if ( ! self::previewing() && self::is_saved_react_island( $content, $spec['reactIsland'] ) ) {
				return \SpacePress\Islands::keyed( $content, $spec['reactIsland'] );
			}
		}
		$plugin   = Runtime::plugin();
		$function = $plugin?->schema->components()[ $spec['component'] ] ?? null;
		if ( null === $function ) {
			return '';
		}
		$plugin->app();
		$fn   = '\\SpacePressApp\\' . $function;
		$call = static function ( bool $marked ) use ( $spec, $attrs, $content, $fn ): string {
			$props = array();
			foreach ( self::props( $spec, $attrs ) as $key => $value ) {
				$value         = $marked ? self::mark( $value, $spec['fields'][ $key ] ?? array(), (string) $key ) : $value;
				$props[ $key ] = self::js( $value, $spec['attributes'][ $key ] ?? array() );
			}
			// The editor places the block's inner blocks where the component puts its children.
			$props['children'] = Html::raw( $marked && ! empty( $spec['children'] ) ? '<div data-sp-children=""></div>' : $content );

			return Html::child( Html::component( $fn( ... ), new JsObject( $props ) ) );
		};
		try {
			$html = $call( self::$marking );
		} catch ( \Throwable $error ) {
			// A component that uses a prop as a key (`ICONS[name]`) can't read a marked value: the
			// preview renders unmarked, and its props are edited in the sidebar.
			if ( ! self::$marking ) {
				throw $error;
			}
			$html = $call( false );
		}

		// The editor's preview (core's block renderer) puts the block's own box on the output's one
		// root element. Output with none (nothing, or bare text) or several gets one, so the block
		// can still be selected.
		if ( self::previewing() && self::roots( $html ) !== 1 ) {
			$html = '<div class="spacepress-block-preview">' . ( '' !== $html ? $html : esc_html( '<' . $spec['tag'] . ' />' ) ) . '</div>';
		}

		return self::styled( $spec, $attrs, $html );
	}

	/** Whether this is the block editor asking the server to render a block for its preview. */
	private static function previewing(): bool {
		return self::$previewing;
	}

	/** How many elements the HTML has at its top level; null if it has text there too. */
	private static function roots( string $html ): ?int {
		$tags = \WP_HTML_Processor::create_fragment( $html );
		if ( null === $tags ) {
			return null;
		}
		$roots = 0;
		$top   = null;
		while ( $tags->next_token() ) {
			$depth = $tags->get_current_depth();
			$top ??= $depth;
			if ( $depth !== $top ) {
				continue;
			}
			$type = $tags->get_token_type();
			if ( '#text' === $type && trim( $tags->get_modifiable_text() ) !== '' ) {
				return null;
			}
			if ( '#tag' === $type && ! $tags->is_tag_closer() ) {
				++$roots;
			}
		}

		return $roots;
	}

	// ------------------------------------------------------------------ Markdown ⇄ blocks

	/**
	 * Markdown → Markdown with each component tag replaced by a block-literal fence the converter
	 * stores verbatim, and the Markdown between the tags converted on its own. Tags must open and
	 * close on lines of their own.
	 *
	 * @param callable(string): string $convert Markdown to stored blocks
	 */
	public static function toBlocks( string $markdown, callable $convert ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( self::all() === array() || ! preg_match( '/^ {0,3}<[A-Z]/m', $markdown ) ) {
			return $convert( $markdown );
		}
		$lines   = explode( "\n", $markdown );
		$out     = '';
		$text    = array();
		$fence   = null;
		$comment = false;
		for ( $i = 0, $n = count( $lines ); $i < $n; $i++ ) {
			$line = $lines[ $i ];
			$open = self::markup_line( $line, $fence, $comment ) ? self::open_tag( $line ) : null;
			if ( null === $open ) {
				$text[] = $line;
				continue;
			}
			[$tag, $attrs, $self_closing] = $open;
			$found                        = self::by_tag( $tag );
			if ( null === $found ) {
				throw new \SpacePress\HttpError( 422, 'invalid_input', "<$tag> isn't a block this site has; list it in its component file's `export const blocks`" );
			}
			[$name, $spec] = $found;
			$inner         = array();
			if ( ! $self_closing ) {
				$depth = 1;
				for ( $i++; $i < $n; $i++ ) {
					$markup = self::markup_line( $lines[ $i ], $fence, $comment );
					$nested = $markup ? self::open_tag( $lines[ $i ] ) : null;
					if ( null !== $nested && $nested[0] === $tag && ! $nested[2] ) {
						++$depth;
					}
					if ( $markup && 1 === preg_match( "#^ {0,3}</$tag>\\s*\$#", $lines[ $i ] ) && 0 === --$depth ) {
						break;
					}
					$inner[] = $lines[ $i ];
				}
				if ( 0 !== $depth && null !== $fence ) {
					throw new \SpacePress\HttpError( 422, 'invalid_input', "<$tag> holds a $fence code fence that is never closed: close it before </$tag>" );
				}
				if ( 0 !== $depth ) {
					throw new \SpacePress\HttpError( 422, 'invalid_input', "<$tag> is never closed: put </$tag> on a line of its own" );
				}
			}
			$out .= self::flush( $text, $convert );
			$text = array();
			$out .= self::block( $name, $spec, $attrs, self::toBlocks( implode( "\n", $inner ), $convert ) );
		}

		return $out . self::flush( $text, $convert );
	}

	/** Keep examples in comments and fenced code out of both tag and depth scans. */
	private static function markup_line( string $line, ?string &$fence, bool &$comment ): bool {
		if ( $comment || ( null === $fence && str_starts_with( ltrim( $line ), '<!--' ) ) ) {
			$comment = ! str_contains( $line, '-->' );
			return false;
		}
		$fence = Code::fence( $line, $fence );
		return null === $fence;
	}

	/** @param list<string> $lines */
	private static function flush( array $lines, callable $convert ): string {
		$markdown = implode( "\n", $lines );
		return trim( $markdown ) === '' ? '' : $convert( $markdown );
	}

	/**
	 * A line that opens a component: `<Callout type="warning">` or `<Callout ... />`, alone on its
	 * line. Attribute values are double-quoted strings, `{true}`/`{false}`, `{number}`, or a list or
	 * object as JSON: `tiers={[{"name":"Pro"}]}`.
	 *
	 * @return ?\ArrayObject{0: string, 1: array<string, mixed>, 2: bool}
	 */
	private static function open_tag( string $line ): ?\ArrayObject {
		if ( 1 !== preg_match( '/^ {0,3}<([A-Z][A-Za-z0-9]*)/', $line, $m ) ) {
			return null;
		}
		$at    = strlen( $m[0] );
		$n     = strlen( $line );
		$attrs = array();
		while ( true ) {
			$space = strspn( $line, " \t", $at );
			$at   += $space;
			if ( 1 === preg_match( '/\G(\/?)>\s*$/', $line, $end, 0, $at ) ) {
				return new \ArrayObject( array( $m[1], $attrs, '/' === $end[1] ) );
			}
			if ( 0 === $space || 1 !== preg_match( '/\G[a-z][A-Za-z0-9]*/', $line, $key, 0, $at ) ) {
				return null;
			}
			$key = $key[0];
			$at += strlen( $key );
			if ( '=' !== ( $line[ $at ] ?? '' ) ) {
				$attrs[ $key ] = true;
				continue;
			}
			++$at;
			if ( '"' === ( $line[ $at ] ?? '' ) ) {
				$close = strpos( $line, '"', $at + 1 );
				if ( false === $close ) {
					return null;
				}
				$attrs[ $key ] = html_entity_decode( substr( $line, $at + 1, $close - $at - 1 ), ENT_QUOTES | ENT_HTML5 );
				$at            = $close + 1;
				continue;
			}
			if ( '{' !== ( $line[ $at ] ?? '' ) ) {
				return null;
			}
			// The expression runs to its matching `}`: braces inside JSON strings don't count.
			$depth  = 0;
			$string = false;
			for ( $i = $at; $i < $n; $i++ ) {
				$c = $line[ $i ];
				if ( $string ) {
					$i     += '\\' === $c ? 1 : 0;
					$string = '"' !== $c;
				} elseif ( '"' === $c ) {
					$string = true;
				} elseif ( '{' === $c ) {
					++$depth;
				} elseif ( '}' === $c && 0 === --$depth ) {
					break;
				}
			}
			if ( $i >= $n ) {
				return null;
			}
			$attrs[ $key ] = self::expression( $key, trim( substr( $line, $at + 1, $i - $at - 1 ) ) );
			$at            = $i + 1;
		}
	}

	/** The value of `key={expression}`: true, false, a number, or JSON for a list or an object. */
	private static function expression( string $key, string $source ): mixed {
		if ( 'true' === $source || 'false' === $source ) {
			return 'true' === $source;
		}
		if ( is_numeric( $source ) ) {
			return 0 + $source;
		}
		$value = json_decode( $source, true );
		if ( ( '[' === ( $source[0] ?? '' ) || '{' === ( $source[0] ?? '' ) ) && is_array( $value ) ) {
			return $value;
		}
		throw new \SpacePress\HttpError( 422, 'invalid_input', "$key={{$source}} isn't a value a block holds: use \"text\", {true}, {false}, a number, or a list or object as JSON" );
	}

	/** Whether a value fits an attribute's schema (string, number, boolean, array or object, nested). */
	private static function fits( mixed $value, array $schema ): bool {
		return match ( $schema['type'] ?? null ) {
			'string' => is_string( $value ) && ( ! isset( $schema['enum'] ) || in_array( $value, $schema['enum'], true ) ),
			'boolean' => is_bool( $value ),
			'number' => is_int( $value ) || is_float( $value ),
			'array' => is_array( $value ) && array_is_list( $value ) && array_reduce( $value, static fn ( bool $ok, mixed $item ): bool => $ok && self::fits( $item, $schema['items'] ?? array() ), true ),
			'object' => is_array( $value ) && ( array() === $value || ! array_is_list( $value ) ) && array_reduce(
				array_keys( $value ),
				static fn ( bool $ok, int|string $key ): bool => $ok && isset( $schema['properties'][ $key ] ) && ( null === $value[ $key ] || self::fits( $value[ $key ], $schema['properties'][ $key ] ) ),
				true
			) && array_reduce(
				// Every field the component needs is there and set.
				(array) ( $schema['required'] ?? array() ),
				static fn ( bool $ok, mixed $key ): bool => $ok && is_string( $key ) && isset( $value[ $key ] ),
				true
			),
			default => false,
		};
	}

	/** What a schema takes, for an error: `"note" | "warning"`, `number`, `a list`. */
	private static function takes( array $schema ): string {
		return match ( true ) {
			isset( $schema['enum'] ) => implode( ' | ', array_map( static fn ( $v ) => "\"$v\"", $schema['enum'] ) ),
			'array' === ( $schema['type'] ?? null ) => 'a list of ' . self::takes( $schema['items'] ?? array() ),
			'object' === ( $schema['type'] ?? null ) => 'an object with ' . implode( ', ', array_keys( $schema['properties'] ?? array() ) ) . ( array() === ( $schema['required'] ?? array() ) ? '' : ' (' . implode( ', ', (array) $schema['required'] ) . ' required)' ),
			default => (string) ( $schema['type'] ?? 'nothing' ),
		};
	}

	/** One component block: its attributes checked against the component's props, its content inside. */
	private static function block( string $name, array $spec, array $attrs, string $inner ): string {
		$tag   = $spec['tag'];
		$looks = array_intersect_key( $attrs, array_flip( self::style_attributes( $spec ) ) );
		foreach ( $looks as $key => $value ) {
			if ( 'style' === $key ? ! is_array( $value ) : ! is_string( $value ) ) {
				throw new \SpacePress\HttpError( 422, 'invalid_input', "<$tag $key> takes " . ( 'style' === $key ? 'an object' : 'string' ) );
			}
		}
		foreach ( array_diff_key( $attrs, $looks ) as $key => $value ) {
			$type = $spec['attributes'][ $key ]['type'] ?? null;
			if ( null === $type ) {
				throw new \SpacePress\HttpError( 422, 'invalid_input', "<$tag> has no prop `$key`; it takes " . implode( ', ', array_keys( $spec['attributes'] ) ) );
			}
			if ( ! self::fits( $value, $spec['attributes'][ $key ] ) ) {
				throw new \SpacePress\HttpError( 422, 'invalid_input', "<$tag $key> takes " . self::takes( $spec['attributes'][ $key ] ) );
			}
		}
		foreach ( $spec['required'] ?? array() as $key ) {
			if ( ! array_key_exists( $key, $attrs ) ) {
				throw new \SpacePress\HttpError( 422, 'invalid_input', "<$tag> needs `$key`" );
			}
		}
		// serialize_block_attributes escapes `--`, `<`, `>` and `&`, so a value holding `} -->` can't end the comment.
		$comment = array() === $attrs ? '' : ' ' . serialize_block_attributes( $attrs );
		return "<!-- wp:$name$comment -->\n" . ( '' === $inner ? '' : rtrim( $inner, "\n" ) . "\n" ) . "<!-- /wp:$name -->\n\n";
	}

	/**
	 * Stored blocks → Markdown: each component block becomes its tag around its inner blocks'
	 * Markdown. Every other block goes through $produce.
	 *
	 * @param list<array> $blocks parsed blocks
	 * @param callable(string): string $produce stored blocks (with no component block) to Markdown
	 */
	public static function fromBlocks( array $blocks, callable $produce ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$all   = self::all();
		$out   = array();
		$run   = array();
		$flush = static function () use ( &$run, &$out, $produce ): void {
			if ( array() !== $run ) {
				$markdown = trim( $produce( \SpacePress\Sync\Blocks::serialize( $run ) ) );
				if ( '' !== $markdown ) {
					$out[] = $markdown;
				}
				$run = array();
			}
		};
		foreach ( $blocks as $block ) {
			$name = $block['blockName'] ?? null;
			if ( ! is_string( $name ) || ! isset( $all[ $name ] ) ) {
				if ( null !== $name || trim( (string) ( $block['innerHTML'] ?? '' ) ) !== '' ) {
					$run[] = $block;
				}
				continue;
			}
			$flush();
			$spec  = $all[ $name ];
			$attrs = '';
			$given = (array) ( $block['attrs'] ?? array() );
			foreach ( self::props( $spec, $given ) + array_intersect_key( $given, array_flip( self::style_attributes( $spec ) ) ) as $key => $value ) {
				$value  = self::complete( $value, $spec['attributes'][ $key ] ?? array() );
				$attrs .= ' ' . $key . match ( true ) {
					true === $value => '',
					is_bool( $value ) => '={false}',
					is_int( $value ) || is_float( $value ) => '={' . $value . '}',
					is_array( $value ) => '={' . wp_json_encode( $value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . '}',
					default => '="' . htmlspecialchars( (string) $value, ENT_QUOTES | ENT_HTML5 ) . '"',
				};
			}
			$inner = trim( self::fromBlocks( $block['innerBlocks'] ?? array(), $produce ) );
			$out[] = '' === $inner ? "<{$spec['tag']}$attrs />" : "<{$spec['tag']}$attrs>\n$inner\n</{$spec['tag']}>";
		}
		$flush();

		return array() === $out ? '' : implode( "\n\n", $out ) . "\n";
	}

	/**
	 * Parsed blocks with every component block's attributes completed ({@see complete()}), as
	 * fromBlocks writes them; other blocks unchanged.
	 *
	 * @param list<array> $blocks parsed blocks
	 * @return list<array>
	 */
	public static function completed( array $blocks ): array {
		$all = self::all();
		foreach ( $blocks as $i => $block ) {
			$spec = $all[ $block['blockName'] ?? '' ] ?? null;
			if ( null !== $spec && is_array( $block['attrs'] ?? null ) ) {
				// Gutenberg omits registered defaults from the comment.
				$block['attrs'] += self::props( $spec, array() );
				foreach ( $block['attrs'] as $key => $value ) {
					$blocks[ $i ]['attrs'][ $key ] = self::complete( $value, $spec['attributes'][ $key ] ?? array() );
				}
			}
			if ( isset( $spec['reactIsland'] ) && self::generated_wrapper( $block, $spec ) ) {
				$blocks[ $i ]['innerHTML']    = '';
				$blocks[ $i ]['innerContent'] = array_fill( 0, count( $block['innerBlocks'] ), null );
			}
			$blocks[ $i ]['innerBlocks'] = self::completed( $block['innerBlocks'] ?? array() );
		}

		return $blocks;
	}

	/** React save() caches these props as SSR or surrounds the real children with a slot. */
	private static function generated_wrapper( array $block, array $spec ): bool {
		$html = $block['innerHTML'];
		if ( ! self::is_saved_react_island( $html, $spec['reactIsland'] ) ) {
			return false;
		}
		$wrapper = new Tags( $html );
		if ( ! $wrapper->next_tag( 'DIV' ) ) {
			return false;
		}
		$props = json_decode( (string) $wrapper->get_attribute( 'data-sp-props' ), true );
		if ( ! is_array( $props ) ) {
			return false;
		}
		ksort( $props );
		ksort( $block['attrs'] );
		if ( $props !== $block['attrs'] ) {
			return false;
		}
		if ( empty( $spec['children'] ) ) {
			return empty( $block['innerBlocks'] ) && '1' === $wrapper->get_attribute( 'data-sp-ssr' ) && 1 === self::roots( $html );
		}

		return '1' === $wrapper->get_attribute( 'data-sp-has-children' ) &&
			1 === preg_match( '~^\s*<div[^>]*>\s*<sp-slot style="display:contents;?">\s*</sp-slot>\s*</div>\s*$~', $html );
	}

	/**
	 * A stored value with each required field of its objects present: a block saved before a field
	 * became required (the sidebar used to remove a cleared field) is written back with that field's
	 * empty value, as the editor now stores it, so the tag is one a Markdown file can hold.
	 */
	private static function complete( mixed $value, array $schema ): mixed {
		if ( ! is_array( $value ) ) {
			return $value;
		}
		if ( 'array' === ( $schema['type'] ?? null ) && array_is_list( $value ) ) {
			return array_map( static fn ( mixed $item ): mixed => self::complete( $item, $schema['items'] ?? array() ), $value );
		}
		if ( 'object' !== ( $schema['type'] ?? null ) ) {
			return $value;
		}
		foreach ( $value as $key => $member ) {
			$value[ $key ] = self::complete( $member, $schema['properties'][ $key ] ?? array() );
		}
		foreach ( (array) ( $schema['required'] ?? array() ) as $key ) {
			if ( is_string( $key ) && ! isset( $value[ $key ] ) ) {
				$value[ $key ] = self::blank( $schema['properties'][ $key ] ?? array() );
			}
		}

		return $value;
	}

	/** A schema's empty value, as client/inline.js `empty` makes it. */
	private static function blank( array $schema ): mixed {
		return match ( $schema['type'] ?? null ) {
			'number' => 0,
			'boolean' => false,
			'array' => array(),
			'object' => self::complete( array(), $schema ),
			default => isset( $schema['enum'] ) ? (string) ( $schema['enum'][0] ?? '' ) : '',
		};
	}

	/** Whether stored blocks hold a component block anywhere. */
	public static function has( array $blocks ): bool {
		$all = self::all();
		foreach ( $blocks as $block ) {
			if ( isset( $all[ $block['blockName'] ?? '' ] ) || self::has( $block['innerBlocks'] ?? array() ) ) {
				return true;
			}
		}
		return false;
	}

	/** Keep plain text in declared attributes of our own blocks from being escaped as HTML. */
	public static function capture_kses_attrs( mixed $content ): mixed {
		self::$kses_tokens[] = null;
		if ( ! is_string( $content ) || ! str_contains( $content, 'wp:' ) || ! has_filter( current_filter(), 'wp_filter_post_kses', 10 ) ) {
			return $content;
		}
		$has_owned = false;
		foreach ( array_keys( self::$registered ) as $name ) {
			if ( str_contains( $content, 'wp:' . $name ) ) {
				$has_owned = true;
				break;
			}
		}
		if ( ! $has_owned ) {
			return $content;
		}
		$all = self::all() + EditableTsx::blocks() + EditableTsx::text_block();
		if ( array() === $all ) {
			return $content;
		}
		$normalized = wp_unslash( $content );
		$normalized = str_contains( $normalized, '--->' )
			? (string) preg_replace_callback( '%<!--(.*?)--->%', static fn ( array $m ): string => '<!--' . rtrim( $m[1], '-' ) . '-->', $normalized )
			: $normalized;
		$tokens     = array();
		$blocks     = self::mask_kses_text( parse_blocks( $normalized ), $all, $tokens );
		if ( array() === $tokens ) {
			return $content;
		}
		self::$kses_tokens[ array_key_last( self::$kses_tokens ) ] = $tokens;
		return wp_slash( serialize_blocks( $blocks ) );
	}

	/** Restore only our tokens, leaving every other change made by WordPress intact. */
	public static function restore_kses_attrs( mixed $content ): mixed {
		$tokens = array_pop( self::$kses_tokens );
		if ( null === $tokens || ! is_string( $content ) ) {
			return $content;
		}
		// As the block serializer writes them, without the brackets and quotes around the value.
		return strtr( $content, array_map( static fn ( string $text ): string => wp_slash( substr( serialize_block_attributes( array( $text ) ), 2, -2 ) ), $tokens ) );
	}

	/**
	 * @param list<array>           $blocks
	 * @param array<string, array>  $all
	 * @param array<string, string> $tokens Token → the text it stands for.
	 * @return list<array>
	 */
	private static function mask_kses_text( array $blocks, array $all, array &$tokens ): array {
		foreach ( $blocks as $i => $block ) {
			$name = $block['blockName'] ?? null;
			if ( is_string( $name ) && isset( self::$registered[ $name ], $all[ $name ] ) && is_array( $block['attrs'] ?? null ) ) {
				foreach ( array_intersect_key( $block['attrs'], $all[ $name ]['attributes'] ?? array() ) as $key => $value ) {
					$blocks[ $i ]['attrs'][ $key ] = self::mask_text( $value, $tokens );
				}
			}
			if ( array() !== ( $block['innerBlocks'] ?? array() ) ) {
				$blocks[ $i ]['innerBlocks'] = self::mask_kses_text( $block['innerBlocks'], $all, $tokens );
			}
		}
		return $blocks;
	}

	private static function mask_text( mixed $value, array &$tokens ): mixed {
		if ( is_array( $value ) ) {
			$masked = array();
			foreach ( $value as $key => $item ) {
				$masked[ is_string( $key ) ? self::mask_text( $key, $tokens ) : $key ] = self::mask_text( $item, $tokens );
			}
			return $masked;
		}
		if ( ! is_string( $value ) || false === strpbrk( $value, '&<>' ) ) {
			return $value;
		}
		// A tag starts with `<` and one of these. Without one, every `<`, `>` and `&` is plain text. What
		// follows the value, or a control character that KSES removes, could still complete one.
		if ( 1 !== preg_match( '~<(?:[a-z/!?]|\z)|[\x00-\x08\x0b\x0c\x0e-\x1f]~i', $value ) ) {
			return self::kses_token( $value, $tokens );
		}
		// Leave named and numeric (with or without `;`) character references unmasked so `wp_kses()`
		// still catches entity-obfuscated protocols.
		return (string) preg_replace_callback(
			'/&(?![A-Za-z][A-Za-z0-9]*;|#[0-9]+;?|#[xX][0-9a-fA-F]+;?)/',
			static function () use ( &$tokens ): string {
				return self::kses_token( '&', $tokens );
			},
			$value
		);
	}

	private static function kses_token( string $text, array &$tokens ): string {
		$known = array_search( $text, $tokens, true );
		if ( false === $known ) {
			$known            = '__SP_TEXT_' . bin2hex( random_bytes( 16 ) ) . '__';
			$tokens[ $known ] = $text;
		}
		return $known;
	}
}
