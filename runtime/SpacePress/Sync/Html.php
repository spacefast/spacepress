<?php

declare(strict_types=1);

namespace SpacePress\Sync;

use SpacePress\HttpError;

/**
 * The `.html` escape hatch (§5.2): push stores the HTML as-is (one classic block); pull drops the block
 * delimiters, which is lossless only when every block is static, i.e. its saved markup holds its whole
 * output. A dynamic block (`<!-- wp:latest-posts /-->`) renders on the server from attributes alone and
 * would vanish, so it is refused by name.
 */
final class Html {

	/** Core blocks whose saved markup is their whole output (WordPress 7.1). */
	private const STATIC_CORE = array(
		'core/paragraph',
		'core/heading',
		'core/list',
		'core/list-item',
		'core/quote',
		'core/pullquote',
		'core/code',
		'core/preformatted',
		'core/verse',
		'core/image',
		'core/gallery',
		'core/table',
		'core/separator',
		'core/spacer',
		'core/group',
		'core/columns',
		'core/column',
		'core/buttons',
		'core/button',
		'core/cover',
		'core/media-text',
		'core/html',
		'core/freeform',
		'core/details',
		'core/audio',
		'core/video',
		'core/file',
	);

	public static function strip( string $blocks ): string {
		if ( trim( $blocks ) === '' ) {
			return '';
		}
		Blocks::boot();
		$html = '';
		foreach ( Blocks::parse( $blocks ) as $block ) {
			self::require_static( $block );
			$html .= Blocks::innerHtml( $block );
		}

		return trim( $html );
	}

	public static function fromHtml( string $html ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return str_replace( array( "\r\n", "\r" ), "\n", $html );
	}

	/**
	 * A rich-text body that a writer sent as HTML or plain text, as the native blocks the editor would
	 * store, so sync can write it as Markdown (one classic block can't be). Null when the body is block
	 * markup already, or when blocks can't carry it exactly: an attribute, element or comment that
	 * Markdown drops, or text that Markdown would read as syntax. The caller then stores the body as sent.
	 *
	 * Plain text reads as WordPress reads a classic post (wpautop): a blank line starts a paragraph.
	 * The blocks come from the sync path (HTML → Markdown → blocks) and are kept only when they read as
	 * the same elements, attributes and text as the body.
	 */
	public static function toBlocks( string $body ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match the Markdown::toBlocks() name.
		Blocks::boot();
		if ( '' === trim( $body ) || has_blocks( $body ) ) {
			return null;
		}
		$html    = wpautop( self::fromHtml( $body ) );
		$reading = self::reading( $html, false );
		if ( null === $reading ) {
			return null;
		}
		try {
			$blocks = Markdown::toBlocks( HtmlMarkdown::convert( $html ) . "\n" );
			$saved  = '';
			foreach ( Blocks::parse( $blocks ) as $block ) {
				if ( null === $block['blockName'] && '' !== trim( (string) $block['innerHTML'] ) ) {
					return null;
				}
				$saved .= Blocks::innerHtml( $block );
			}
			$converted = self::reading( $saved, true );
		} catch ( \Throwable ) {
			return null;
		}

		return $converted === $reading ? $blocks : null;
	}

	/**
	 * A write's fields with the kind's rich-text content field as blocks (toBlocks()), for the API's
	 * writes. Unchanged without WordPress, or when the write doesn't set a rich-text content field.
	 *
	 * @param array<string, mixed> $spec
	 * @param array<string, mixed> $data
	 * @return array<string, mixed>
	 */
	public static function contentBlocks( array $spec, array $data ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match the toBlocks() name.
		$content = $spec['content'] ?? null;
		if ( ! function_exists( 'parse_blocks' ) || ! is_string( $content ) || 'richText' !== ( $spec['columns'][ $content ]['type'] ?? null )
			|| ! is_string( $data[ $content ] ?? null ) ) {
			return $data;
		}
		$data[ $content ] = self::toBlocks( $data[ $content ] ) ?? $data[ $content ];

		return $data;
	}

	/** Elements that the editor treats as one spelling of another. */
	private const SPELLING = array(
		'B' => 'STRONG',
		'I' => 'EM',
	);

	/** Elements Markdown carries, with the attributes it keeps for each. */
	private const MARKDOWN_HTML = array(
		'P'          => array(),
		'H1'         => array(),
		'H2'         => array(),
		'H3'         => array(),
		'H4'         => array(),
		'H5'         => array(),
		'H6'         => array(),
		'UL'         => array(),
		'OL'         => array(),
		'LI'         => array(),
		'BLOCKQUOTE' => array(),
		'PRE'        => array(),
		'CODE'       => array( 'class' ),
		'STRONG'     => array(),
		'B'          => array(),
		'EM'         => array(),
		'I'          => array(),
		'A'          => array( 'href' ),
		'IMG'        => array( 'src', 'alt' ),
		'HR'         => array(),
		'TABLE'      => array(),
		'THEAD'      => array(),
		'TBODY'      => array(),
		'TR'         => array(),
		'TH'         => array(),
		'TD'         => array(),
	);

	/**
	 * HTML as a reader gets it, for toBlocks() to compare: each element with the attributes Markdown
	 * keeps, and the text between them with its whitespace collapsed (kept in code, where a `<br>` is a
	 * newline). `<b>` and `<i>` read as `<strong>` and `<em>`. Null when the HTML holds anything else.
	 * For blocks ($converted), the wrapper and classes that the block markup adds are left out, except a
	 * code block's `language-*` class.
	 *
	 * @return ?list<string>
	 */
	private static function reading( string $html, bool $converted ): ?array {
		$tags     = new \WP_HTML_Tag_Processor( $html );
		$key      = array();
		$text     = '';
		$pre      = 0;
		$code     = 0;
		$language = null;
		// Only HTML whitespace collapses. A non-breaking space stays, and inline code keeps its edges.
		$flush = static function () use ( &$key, &$text, &$pre, &$code ): void {
			if ( $pre > 0 ) {
				// The editor ends each code line with a break, the last one too. One final newline is
				// that break. A second one is a blank line, which the comparison must keep.
				$text = str_ends_with( $text, "\n" ) ? substr( $text, 0, -1 ) : $text;
			} else {
				$text = (string) preg_replace( '/[ \t\n\r\f]+/', ' ', $text );
				$text = $code > 0 ? $text : trim( $text, ' ' );
			}
			if ( '' !== $text ) {
				$key[] = '#' . $text;
			}
			$text = '';
		};
		while ( $tags->next_token() ) {
			$type = $tags->get_token_type();
			if ( '#text' === $type ) {
				$text .= $tags->get_modifiable_text();
				continue;
			}
			if ( '#tag' !== $type ) {
				return null;
			}
			$name = (string) $tags->get_tag();
			if ( 'BR' === $name && $pre > 0 ) {
				if ( array() !== ( $tags->get_attribute_names_with_prefix( '' ) ?? array() ) ) {
					return null;
				}
				$text .= "\n";
				continue;
			}
			if ( $converted && 'FIGURE' === $name ) {
				continue;
			}
			if ( ! isset( self::MARKDOWN_HTML[ $name ] ) ) {
				return null;
			}
			$flush();
			$closer = $tags->is_tag_closer();
			if ( 'PRE' === $name ) {
				$pre += $closer ? -1 : 1;
			}
			if ( 'CODE' === $name ) {
				$code += $closer ? -1 : 1;
			}
			$token      = ( $closer ? '/' : '' ) . ( self::SPELLING[ $name ] ?? $name );
			$attributes = $closer ? array() : ( $tags->get_attribute_names_with_prefix( '' ) ?? array() );
			sort( $attributes );
			// The editor writes a code block's language on its `<pre>`; HTML writes it on the `<code>`.
			if ( $converted && 'PRE' === $name && ! $closer ) {
				$language = preg_match( '/(?:^|\s)(language-[A-Za-z0-9_+-]+)(?:\s|$)/', (string) $tags->get_attribute( 'class' ), $match ) ? $match[1] : null;
			}
			if ( $converted && 'CODE' === $name && ! $closer && $pre > 0 && null !== $language ) {
				$token .= ' class=' . (string) wp_json_encode( $language );
			}
			foreach ( $attributes as $attribute ) {
				$value = $tags->get_attribute( $attribute );
				if ( 'class' === $attribute && $converted ) {
					continue;
				}
				if ( ! in_array( $attribute, self::MARKDOWN_HTML[ $name ], true )
					|| ( 'class' === $attribute && ! preg_match( '/^language-[A-Za-z0-9_+-]+$/', (string) $value ) ) ) {
					return null;
				}
				$token .= ' ' . $attribute . '=' . (string) wp_json_encode( $value );
			}
			$key[] = $token;
		}
		$flush();

		return $key;
	}

	/**
	 * A block is static when its saved markup is its whole output. WordPress knows from the block
	 * registry (a block without a render callback); without WordPress only core blocks known to save
	 * their full output count, and anything else is refused rather than guessed.
	 */
	private static function require_static( array $block ): void {
		$name = $block['blockName'] ?? null;
		if ( is_string( $name ) && ! self::isStatic( $name ) ) {
			throw new HttpError( 422, 'not_representable', "$name renders on the server and can't be written as HTML" );
		}
		foreach ( $block['innerBlocks'] ?? array() as $inner ) {
			self::require_static( $inner );
		}
	}

	private static function isStatic( string $name ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( class_exists( \WP_Block_Type_Registry::class ) ) {
			$type = \WP_Block_Type_Registry::get_instance()->get_registered( $name );

			return null !== $type && ! $type->is_dynamic();
		}

		return in_array( $name, self::STATIC_CORE, true );
	}
}
