<?php

declare(strict_types=1);

namespace SpacePress\Content;

use SpacePress\JsArray;
use SpacePress\JsObject;
use SpacePress\Render\Markup;
use SpacePress\Seam;

/**
 * Typed document query helpers (`blocks()` and `footnotes()` from `"spacepress/app"`) and
 * structured core block prop extractors shared with `<Content value={...} components={{ ... }} />`.
 */
final class Document {

	/**
	 * `blocks(item, "core/accordion" | "core/code" | "namespace/name")`: walks nested blocks
	 * recursively and returns typed entries for every block matching `$block_name`.
	 */
	public static function blocks( mixed $row, string $column, string $block_name ): JsArray {
		$content = self::content_string( $row, $column );
		if ( '' === $content ) {
			return new JsArray( array() );
		}
		$matches = self::walk_blocks( self::parse( $content ), $block_name );
		$out     = array();
		foreach ( $matches as $block ) {
			$out[] = match ( $block_name ) {
				'core/accordion' => self::to_accordion_object( self::extractAccordion( $block, true ) ),
				'core/code'      => new JsObject( self::extractCode( $block ) ),
				default          => self::to_generic_object( self::extractGeneric( $block, null, true ) ),
			};
		}

		return new JsArray( $out );
	}

	/**
	 * `blocks(item, Component)`: walks nested blocks recursively for a registered SpacePress
	 * component block (`<app>/<kebab-name>`) and returns typed props (plus `innerHtml` when
	 * the component accepts `children`).
	 */
	public static function componentBlocks( mixed $row, string $column, string $block_name ): JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches JS camelCase export convention.
		$content = self::content_string( $row, $column );
		if ( '' === $content ) {
			return new JsArray( array() );
		}
		$matches = self::walk_blocks( self::parse( $content ), $block_name );
		$spec    = Blocks::all()[ $block_name ] ?? null;
		$out     = array();
		foreach ( $matches as $block ) {
			$attrs = is_array( $block['attrs'] ?? null ) ? $block['attrs'] : array();
			if ( is_array( $spec ) ) {
				$props = Blocks::extractProps( $spec, $attrs );
				if ( ! empty( $spec['children'] ) ) {
					$props['innerHtml'] = self::sanitize_html( self::block_inner_html( $block, true ) );
				}
			} else {
				$props     = self::to_js_map( $attrs );
				$has_inner = ( ! empty( $block['innerBlocks'] ) && is_array( $block['innerBlocks'] ) )
					|| ( is_string( $block['innerHTML'] ?? null ) && '' !== trim( $block['innerHTML'] ) );
				if ( $has_inner ) {
					$props['innerHtml'] = self::sanitize_html( self::block_inner_html( $block, true ) );
				}
			}
			$out[] = new JsObject( $props );
		}

		return new JsArray( $out );
	}

	/**
	 * `footnotes(item)`: reads WordPress's native `footnotes` post meta for `$row` and returns
	 * `{ id: string, content: string }[]`. Returns `[]` if the item's content field was stripped
	 * by field-level read access or if the post is password-protected.
	 */
	public static function footnotes( mixed $row, ?string $column = null, string $primary_key = 'id' ): JsArray {
		$row = Seam::container( $row );
		if ( ! is_array( $row ) ) {
			return new JsArray( array() );
		}
		if ( null !== $column && ! is_string( $row[ $column ] ?? null ) ) {
			return new JsArray( array() );
		}
		$id = is_numeric( $row[ $primary_key ] ?? null ) ? (int) $row[ $primary_key ] : 0;
		if ( $id <= 0 ) {
			return new JsArray( array() );
		}
		if ( function_exists( 'post_password_required' ) && post_password_required( $id ) ) {
			return new JsArray( array() );
		}
		$items = array();
		foreach ( self::footnotesById( $id ) as $entry ) {
			$items[] = new JsObject( $entry );
		}

		return new JsArray( $items );
	}

	/**
	 * Reads and sanitizes native WordPress `footnotes` post meta by post ID.
	 *
	 * @return list<array{id: string, content: string}>
	 */
	public static function footnotesById( int $post_id ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches JS camelCase export convention.
		if ( $post_id <= 0 || ! function_exists( 'get_post_meta' ) ) {
			return array();
		}
		$raw = get_post_meta( $post_id, 'footnotes', true );
		if ( ! is_string( $raw ) || '' === trim( $raw ) ) {
			return array();
		}
		$decoded = json_decode( $raw, true );
		if ( ! is_array( $decoded ) ) {
			return array();
		}
		$out = array();
		foreach ( $decoded as $entry ) {
			if ( ! is_array( $entry ) || ! is_string( $entry['id'] ?? null ) || ! is_string( $entry['content'] ?? null ) ) {
				continue;
			}
			$out[] = array(
				'id'      => $entry['id'],
				'content' => self::sanitize_html( $entry['content'] ),
			);
		}

		return $out;
	}

	/**
	 * Builds the structured `JsObject` props passed to a `<Content components={{ ... }} />`
	 * override component when `$block_name` renders.
	 */
	public static function extractBlockProps( string $block_name, array $block, string $rendered_html, mixed $instance = null ): JsObject { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches JS camelCase export convention.
		if ( 'core/code' === $block_name ) {
			$props         = self::extractCode( $block, $rendered_html );
			$props['html'] = self::sanitize_html( $rendered_html );
			return new JsObject( $props );
		}
		if ( 'core/footnotes' === $block_name ) {
			$post_id = self::resolve_block_post_id( $instance );
			$items   = array();
			foreach ( self::extractFootnotes( $post_id, $rendered_html ) as $entry ) {
				$items[] = new JsObject( $entry );
			}
			return new JsObject(
				array(
					'items' => new JsArray( $items ),
					'html'  => self::sanitize_html( $rendered_html ),
				)
			);
		}
		if ( 'core/accordion' === $block_name ) {
			$items = array();
			foreach ( self::extractAccordion( $block, false ) as $entry ) {
				$items[] = new JsObject( $entry );
			}
			return new JsObject(
				array(
					'items' => new JsArray( $items ),
					'html'  => self::sanitize_html( $rendered_html ),
				)
			);
		}
		if ( 'core/quote' === $block_name ) {
			return new JsObject( self::extractQuote( $block, $rendered_html ) );
		}
		if ( 'core/table' === $block_name ) {
			return new JsObject( self::extractTable( $block, $rendered_html ) );
		}
		$generic         = self::extractGeneric( $block, $rendered_html, false );
		$generic['html'] = self::sanitize_html( $rendered_html );
		return self::to_generic_object( $generic );
	}

	/**
	 * Extracts structured `core/code` props (`code`, `language`, optional `title`, `highlight`, `group`).
	 *
	 * @return array{code: string, language: string, title?: string, highlight?: string, group?: string}
	 */
	public static function extractCode( array $block, ?string $rendered_html = null ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches JS camelCase export convention.
		return Code::parse( $block, $rendered_html );
	}

	/**
	 * Extracts structured items from a `core/accordion` block (`core/accordion-item` →
	 * `core/accordion-heading` + `core/accordion-panel`).
	 *
	 * @return list<array{id: string, heading: string, content: string}>
	 */
	public static function extractAccordion( array $block, bool $without_highlight = true ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches JS camelCase export convention.
		$items = array();
		$seen  = array();
		$inner = is_array( $block['innerBlocks'] ?? null ) ? $block['innerBlocks'] : array();
		foreach ( $inner as $child ) {
			if ( ! is_array( $child ) || 'core/accordion-item' !== ( $child['blockName'] ?? null ) ) {
				continue;
			}
			$item_attrs = is_array( $child['attrs'] ?? null ) ? $child['attrs'] : array();
			$id         = is_string( $item_attrs['anchor'] ?? null ) && '' !== trim( $item_attrs['anchor'] ) ? trim( $item_attrs['anchor'] ) : '';
			$heading    = '';
			$content    = '';
			$parts      = is_array( $child['innerBlocks'] ?? null ) ? $child['innerBlocks'] : array();
			foreach ( $parts as $part ) {
				if ( ! is_array( $part ) ) {
					continue;
				}
				$part_name = $part['blockName'] ?? null;
				if ( 'core/accordion-heading' === $part_name ) {
					[$heading_text, $heading_id] = self::extract_accordion_heading( $part );
					$heading                     = $heading_text;
					if ( '' === $id && '' !== $heading_id ) {
						$id = $heading_id;
					}
				} elseif ( 'core/accordion-panel' === $part_name ) {
					$content = self::extract_accordion_panel( $part, $without_highlight );
				}
			}
			if ( '' === $id ) {
				$base = Nav::slug( $heading );
				$id   = $base;
				for ( $n = 1; isset( $seen[ $id ] ); $n++ ) {
					$id = $base . '-' . $n;
				}
			}
			$seen[ $id ] = true;
			$items[]     = array(
				'id'      => $id,
				'heading' => $heading,
				'content' => $content,
			);
		}

		return $items;
	}

	/**
	 * Extracts footnotes from post meta, falling back to balanced `<li id="...">` parsing on rendered HTML.
	 *
	 * @return list<array{id: string, content: string}>
	 */
	public static function extractFootnotes( int $post_id, ?string $rendered_html = null ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches JS camelCase export convention.
		$items = self::footnotesById( $post_id );
		if ( array() !== $items || null === $rendered_html || '' === trim( $rendered_html ) ) {
			return $items;
		}

		return self::parse_footnote_list_html( $rendered_html );
	}

	/**
	 * Extracts structured `core/quote` props (`html` and optional plain-text `citation`).
	 *
	 * @return array{html: string, citation?: string}
	 */
	public static function extractQuote( array $block, string $rendered_html ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches JS camelCase export convention.
		$out    = array( 'html' => self::sanitize_html( $rendered_html ) );
		$source = '' !== $rendered_html ? $rendered_html : ( is_string( $block['innerHTML'] ?? null ) ? $block['innerHTML'] : '' );
		if ( preg_match( '/<cite\b[^>]*>(.*?)<\/cite>/si', $source, $m ) === 1 ) {
			$citation = trim( (string) preg_replace( '/\s+/u', ' ', html_entity_decode( self::strip_tags_plain( $m[1] ), ENT_QUOTES | ENT_HTML5, 'UTF-8' ) ) );
			if ( '' !== $citation ) {
				$out['citation'] = $citation;
			}
		}

		return $out;
	}

	/**
	 * Extracts structured `core/table` props (`html` and optional plain-text `caption`).
	 *
	 * @return array{html: string, caption?: string}
	 */
	public static function extractTable( array $block, string $rendered_html ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches JS camelCase export convention.
		$out    = array( 'html' => self::sanitize_html( $rendered_html ) );
		$source = '' !== $rendered_html ? $rendered_html : ( is_string( $block['innerHTML'] ?? null ) ? $block['innerHTML'] : '' );
		if ( preg_match( '/<figcaption\b[^>]*>(.*?)<\/figcaption>/si', $source, $m ) === 1 ) {
			$caption = trim( (string) preg_replace( '/\s+/u', ' ', html_entity_decode( self::strip_tags_plain( $m[1] ), ENT_QUOTES | ENT_HTML5, 'UTF-8' ) ) );
			if ( '' !== $caption ) {
				$out['caption'] = $caption;
			}
		}

		return $out;
	}

	/**
	 * Extracts generic `{ name, attrs, innerHtml }` fields for any parsed block.
	 *
	 * @return array{name: string, attrs: array<string, mixed>, innerHtml: string}
	 */
	public static function extractGeneric( array $block, ?string $rendered_html = null, bool $without_highlight = true ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Matches JS camelCase export convention.
		$inner = self::block_inner_html( $block, $without_highlight );
		if ( '' === $inner && null !== $rendered_html ) {
			$inner = trim( $rendered_html );
		}
		if ( $without_highlight ) {
			$inner = self::sanitize_html( $inner );
		}

		return array(
			'name'      => is_string( $block['blockName'] ?? null ) ? $block['blockName'] : '',
			'attrs'     => is_array( $block['attrs'] ?? null ) ? $block['attrs'] : array(),
			'innerHtml' => $inner,
		);
	}

	/**
	 * Resolves the post ID associated with the active `<Content>` render, rendered `WP_Block` instance,
	 * or current global post.
	 */
	public static function resolve_block_post_id( mixed $instance ): int {
		$active = Markup::activePostId();
		if ( null !== $active && $active > 0 ) {
			return $active;
		}
		if ( $instance instanceof \WP_Block && is_numeric( $instance->context['postId'] ?? null ) ) {
			return (int) $instance->context['postId'];
		}
		if ( function_exists( 'get_the_ID' ) ) {
			$id = get_the_ID();
			if ( is_int( $id ) && $id > 0 ) {
				return $id;
			}
		}

		return 0;
	}

	/**
	 * Walks parsed blocks recursively in document order, collecting every block matching `$target`.
	 *
	 * @param list<array<string, mixed>> $blocks
	 * @return list<array<string, mixed>>
	 */
	public static function walk_blocks( array $blocks, string $target ): array {
		$found = array();
		foreach ( $blocks as $block ) {
			if ( ! is_array( $block ) ) {
				continue;
			}
			if ( ( $block['blockName'] ?? null ) === $target ) {
				$found[] = $block;
			}
			if ( ! empty( $block['innerBlocks'] ) && is_array( $block['innerBlocks'] ) ) {
				foreach ( self::walk_blocks( $block['innerBlocks'], $target ) as $nested ) {
					$found[] = $nested;
				}
			}
		}

		return $found;
	}

	/**
	 * Parses top-level `<li id="...">` elements from rendered `core/footnotes` HTML using `DOMDocument`,
	 * preserving nested lists and attributes containing `>` without truncation.
	 *
	 * @return list<array{id: string, content: string}>
	 */
	private static function parse_footnote_list_html( string $html ): array {
		if ( ! class_exists( \DOMDocument::class ) ) {
			return array();
		}
		$prev = libxml_use_internal_errors( true );
		$doc  = new \DOMDocument();
		$doc->loadHTML( '<!DOCTYPE html><html><head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"></head><body>' . $html . '</body></html>', LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD | LIBXML_NONET );
		libxml_clear_errors();
		libxml_use_internal_errors( $prev );

		$body = $doc->getElementsByTagName( 'body' )->item( 0 );
		if ( ! $body instanceof \DOMElement ) {
			return array();
		}

		// phpcs:disable WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Native PHP DOMNode/DOMElement properties.
		$list_items = array();
		foreach ( $body->getElementsByTagName( 'ol' ) as $ol ) {
			if ( ! $ol instanceof \DOMElement ) {
				continue;
			}
			foreach ( $ol->childNodes as $child ) {
				if ( $child instanceof \DOMElement && 'li' === strtolower( $child->tagName ) && $child->hasAttribute( 'id' ) ) {
					$list_items[] = $child;
				}
			}
			if ( array() !== $list_items ) {
				break;
			}
		}
		if ( array() === $list_items ) {
			foreach ( $body->childNodes as $child ) {
				if ( $child instanceof \DOMElement && 'li' === strtolower( $child->tagName ) && $child->hasAttribute( 'id' ) ) {
					$list_items[] = $child;
				}
			}
		}

		$out = array();
		foreach ( $list_items as $li ) {
			$id = trim( $li->getAttribute( 'id' ) );
			if ( '' === $id ) {
				continue;
			}
			// Remove trailing WordPress back-reference link (`<a href="#<id>-link">↩︎</a>`).
			$backref = '#' . $id . '-link';
			for ( $node = $li->lastChild; null !== $node; $node = $node->previousSibling ) {
				if ( $node instanceof \DOMText && '' === trim( $node->wholeText ) ) {
					continue;
				}
				if ( $node instanceof \DOMElement && 'a' === strtolower( $node->tagName ) && $backref === $node->getAttribute( 'href' ) ) {
					$li->removeChild( $node );
				}
				break;
			}
			$inner = '';
			foreach ( $li->childNodes as $part ) {
				$inner .= $doc->saveHTML( $part );
			}
			$out[] = array(
				'id'      => $id,
				'content' => self::sanitize_html( trim( $inner ) ),
			);
		}
		// phpcs:enable WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase

		return $out;
	}

	/**
	 * Extracts the raw block markup string from a collection row's richText column.
	 */
	private static function content_string( mixed $row, string $column ): string {
		$row = Seam::container( $row );
		return is_array( $row ) && is_string( $row[ $column ] ?? null ) ? $row[ $column ] : '';
	}

	/**
	 * Parses WordPress block markup using core's `parse_blocks()`.
	 *
	 * @return list<array<string, mixed>>
	 */
	private static function parse( string $content ): array {
		if ( '' === trim( $content ) || ! function_exists( 'parse_blocks' ) ) {
			return array();
		}

		return parse_blocks( $content );
	}

	/**
	 * Extracts `[heading_text, anchor_id]` from a `core/accordion-heading` block.
	 *
	 * @return array{0: string, 1: string}
	 */
	private static function extract_accordion_heading( array $block ): array {
		$attrs = is_array( $block['attrs'] ?? null ) ? $block['attrs'] : array();
		$html  = is_string( $block['innerHTML'] ?? null ) ? $block['innerHTML'] : '';
		$id    = is_string( $attrs['anchor'] ?? null ) && '' !== trim( $attrs['anchor'] ) ? trim( $attrs['anchor'] ) : '';
		$title = '';

		if ( '' !== $html && class_exists( \WP_HTML_Processor::class ) ) {
			$doc = \WP_HTML_Processor::create_fragment( $html );
			if ( null !== $doc ) {
				$in_title    = false;
				$title_depth = 0;
				while ( $doc->next_token() ) {
					$type = $doc->get_token_type();
					if ( '#tag' === $type && ! $doc->is_tag_closer() ) {
						if ( '' === $id ) {
							$attr_id = $doc->get_attribute( 'id' );
							if ( is_string( $attr_id ) && '' !== trim( $attr_id ) ) {
								$id = trim( $attr_id );
							}
						}
						if ( ! $in_title && $doc->has_class( 'wp-block-accordion-heading__toggle-title' ) ) {
							$in_title    = true;
							$title_depth = $doc->get_current_depth();
						}
					} elseif ( '#tag' === $type && $doc->is_tag_closer() && $in_title && $doc->get_current_depth() < $title_depth ) {
						$in_title = false;
					} elseif ( '#text' === $type && $in_title ) {
						$title .= $doc->get_modifiable_text();
					}
				}
			}
		}

		if ( '' === trim( $title ) && '' !== $html ) {
			$no_script = (string) preg_replace( '#<(script|style)\b[^>]*>.*?</\1>#si', '', $html );
			if ( preg_match( '/<span\b[^>]*\bwp-block-accordion-heading__toggle-title\b[^>]*>(.*?)<\/span>/si', $no_script, $m ) === 1 ) {
				$title = self::strip_tags_plain( $m[1] );
			} else {
				$cleaned = (string) preg_replace( '/<span\b[^>]*\bwp-block-accordion-heading__toggle-icon\b[^>]*>.*?<\/span>/si', '', $no_script );
				$title   = self::strip_tags_plain( $cleaned );
			}
			$title = html_entity_decode( $title, ENT_QUOTES | ENT_HTML5, 'UTF-8' );
		}
		if ( '' === trim( $title ) && is_string( $attrs['title'] ?? null ) ) {
			$title = html_entity_decode( self::strip_tags_plain( $attrs['title'] ), ENT_QUOTES | ENT_HTML5, 'UTF-8' );
		}
		$title = trim( (string) preg_replace( '/\s+/u', ' ', $title ) );

		return array( $title, $id );
	}

	/**
	 * Extracts the inner HTML of a `core/accordion-panel` block (excluding its outer wrapper div).
	 */
	private static function extract_accordion_panel( array $block, bool $without_highlight ): string {
		if ( ! empty( $block['innerBlocks'] ) && is_array( $block['innerBlocks'] ) ) {
			$rendered = self::render_inner_blocks( $block['innerBlocks'], $without_highlight );
			return $without_highlight ? self::sanitize_html( $rendered ) : $rendered;
		}
		$html = is_string( $block['innerHTML'] ?? null ) ? trim( $block['innerHTML'] ) : '';
		if ( '' === $html ) {
			return '';
		}
		if ( preg_match( '/\A<div\b[^>]*\bwp-block-accordion-panel\b[^>]*>(.*)<\/div>\z/si', $html, $m ) === 1 ) {
			$html = trim( $m[1] );
		}

		return self::sanitize_html( $html );
	}

	/**
	 * Renders a block's inner content: inner blocks if present, else trimmed `innerHTML`.
	 */
	private static function block_inner_html( array $block, bool $without_highlight ): string {
		if ( ! empty( $block['innerBlocks'] ) && is_array( $block['innerBlocks'] ) ) {
			return self::render_inner_blocks( $block['innerBlocks'], $without_highlight );
		}

		return is_string( $block['innerHTML'] ?? null ) ? trim( $block['innerHTML'] ) : '';
	}

	/**
	 * Renders a list of parsed inner blocks to HTML.
	 *
	 * @param list<array<string, mixed>> $inner_blocks
	 */
	private static function render_inner_blocks( array $inner_blocks, bool $without_highlight ): string {
		if ( function_exists( 'render_block' ) ) {
			$render = static function () use ( $inner_blocks ): string {
				$parts = array();
				foreach ( $inner_blocks as $inner ) {
					if ( ! is_array( $inner ) ) {
						continue;
					}
					$rendered = trim( (string) render_block( $inner ) );
					if ( '' !== $rendered ) {
						$parts[] = $rendered;
					}
				}
				return implode( "\n", $parts );
			};

			return $without_highlight ? Code::without_highlight( $render ) : $render();
		}

		$parts = array();
		foreach ( $inner_blocks as $inner ) {
			if ( ! is_array( $inner ) ) {
				continue;
			}
			$piece = self::block_inner_html( $inner, $without_highlight );
			if ( '' !== $piece ) {
				$parts[] = $piece;
			}
		}

		return implode( "\n", $parts );
	}

	/** Sanitizes user-authored HTML with `wp_kses_post` when WordPress is loaded. */
	private static function sanitize_html( string $html ): string {
		return function_exists( 'wp_kses_post' ) ? wp_kses_post( $html ) : $html;
	}

	/** Strips HTML tags (and `<script>`/`<style>` contents), using `wp_strip_all_tags` when available. */
	private static function strip_tags_plain( string $html ): string {
		if ( function_exists( 'wp_strip_all_tags' ) ) {
			return wp_strip_all_tags( $html );
		}
		$cleaned = (string) preg_replace( '#<(script|style)\b[^>]*>.*?</\1>#si', '', $html );
		return strip_tags( $cleaned ); // phpcs:ignore WordPress.WP.AlternativeFunctions.strip_tags_strip_tags -- Fallback when WordPress is not loaded.
	}

	/** @param list<array{id: string, heading: string, content: string}> $items */
	private static function to_accordion_object( array $items ): JsObject {
		$wrapped = array();
		foreach ( $items as $item ) {
			$wrapped[] = new JsObject( $item );
		}

		return new JsObject(
			array(
				'items' => new JsArray( $wrapped ),
			)
		);
	}

	/** @param array{name: string, attrs: array<string, mixed>, innerHtml: string, html?: string} $data */
	private static function to_generic_object( array $data ): JsObject {
		$props = array(
			'name'      => $data['name'],
			'attrs'     => new JsObject( self::to_js_map( $data['attrs'] ) ),
			'innerHtml' => $data['innerHtml'],
		);
		if ( array_key_exists( 'html', $data ) ) {
			$props['html'] = $data['html'];
		}

		return new JsObject( $props );
	}

	/**
	 * Converts an associative PHP array to a map suitable for `new JsObject(...)`.
	 *
	 * @param array<mixed> $map
	 * @return array<string, mixed>
	 */
	private static function to_js_map( array $map ): array {
		$out = array();
		foreach ( $map as $key => $value ) {
			$out[ (string) $key ] = self::to_js_value( $value );
		}

		return $out;
	}

	/** Recursively converts PHP arrays into `JsArray` (lists) or `JsObject` (maps). */
	private static function to_js_value( mixed $value ): mixed {
		if ( ! is_array( $value ) ) {
			return $value;
		}
		if ( array_is_list( $value ) ) {
			return new JsArray( array_map( array( self::class, 'to_js_value' ), $value ) );
		}

		return new JsObject( self::to_js_map( $value ) );
	}
}
