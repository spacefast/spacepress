<?php

declare(strict_types=1);

namespace SpacePress\Content;

use SpacePress\Vendor\Highlight\Highlighter;

/**
 * Code blocks (docs/decisions/2026-11-13-code-blocks.md): core's `core/code`, with a title,
 * highlighted lines and a tab group, highlighted when the page renders, in PHP, with no JavaScript.
 *
 * In Markdown the fence carries the options: ```` ```ts title="spacepress.config.ts" {2,4-5} group="setup" ````.
 * They are stored as attributes on core's block (`title`, `highlight`, `group`) and written back to
 * the fence by `spacepress sync`. At render, `render_block_core/code` replaces the block's code with
 * highlighted HTML; consecutive blocks sharing a `group` render as one set of tabs.
 */
final class Code {

	/** Fence spellings for a language highlight.php names differently, or reads badly (JSX). */
	private const ALIASES = array(
		'ts'      => 'typescript',
		'tsx'     => 'javascript',
		'jsx'     => 'javascript',
		'js'      => 'javascript',
		'sh'      => 'bash',
		'shell'   => 'bash',
		'zsh'     => 'bash',
		'console' => 'bash',
		'yml'     => 'yaml',
		'html'    => 'xml',
		'svg'     => 'xml',
		'md'      => 'markdown',
		'rs'      => 'rust',
		'py'      => 'python',
	);

	private static ?Highlighter $highlighter = null;

	/** Nesting depth for {@see without_highlight()}: skips syntax highlighting while scanning headings. */
	private static int $suppress = 0;

	/**
	 * Bounded request cache of rendered code lines, keyed by language, marks and source.
	 *
	 * @var array<string, string>
	 */
	private static array $cache = array();

	/** @var array<string, true> Newly highlighted blocks awaiting the final response policy. */
	private static array $pending = array();

	private const CACHE_GROUP = 'spacepress_code';
	private const CACHE_MAX   = 256;
	private const CACHE_BYTES = 262144;
	private const CACHE_TTL   = 86400;

	/** Run `$scan` without syntax-highlighting `core/code` blocks or enqueuing `code.css`. */
	public static function without_highlight( callable $scan ): mixed {
		++self::$suppress;
		try {
			return $scan();
		} finally {
			--self::$suppress;
		}
	}

	/**
	 * The options of every fence in a Markdown document, in order: a list with one entry per
	 * code fence, each the attributes its info string sets beyond the language.
	 *
	 * @return list<array{title?: string, highlight?: string, group?: string}>
	 */
	public static function fences( string $markdown ): array {
		$out  = array();
		$open = null;
		foreach ( explode( "\n", $markdown ) as $line ) {
			$next = self::fence( $line, $open );
			if ( null === $open && null !== $next ) {
				$out[] = self::options( trim( substr( ltrim( $line ), strlen( $next ) ) ) );
			}
			$open = $next;
		}

		return $out;
	}

	/**
	 * The code fence open after $line, given the one open before it (CommonMark): a run of three
	 * or more ` or ~ indented at most three spaces opens one (a ` fence's info string has no `);
	 * the same character, at least as long and with nothing after it, closes it.
	 */
	public static function fence( string $line, ?string $open ): ?string {
		if ( null === $open ) {
			return 1 === preg_match( '/^ {0,3}(`{3,}|~{3,})(.*)$/', $line, $m ) && ! str_contains( '`' === $m[1][0] ? $m[2] : '', '`' ) ? $m[1] : null;
		}

		return 1 === preg_match( '/^ {0,3}(`{3,}|~{3,})\s*$/', $line, $m ) && $m[1][0] === $open[0] && strlen( $m[1] ) >= strlen( $open ) ? null : $open;
	}

	/** `ts title="a.ts" {1,3-4} group="install"` → the attributes after the language. */
	private static function options( string $info ): array {
		$rest = trim( (string) preg_replace( '/^\S+/', '', $info, 1 ) );
		$out  = array();
		if ( preg_match( '/\btitle="([^"]*)"/', $rest, $m ) === 1 ) {
			$out['title'] = $m[1];
			$rest         = str_replace( $m[0], '', $rest );
		}
		if ( preg_match( '/\bgroup="([^"]*)"/', $rest, $m ) === 1 ) {
			$out['group'] = $m[1];
			$rest         = str_replace( $m[0], '', $rest );
		}
		if ( preg_match( '/\{([\d,\s-]+)\}/', $rest, $m ) === 1 ) {
			$ranges = self::ranges( $m[1] );
			if ( '' !== $ranges ) {
				$out['highlight'] = $ranges;
			}
			$rest = str_replace( $m[0], '', $rest );
		}
		// Any other words are the title, as other docs tools read them: ```ts spacepress.config.ts
		if ( ! isset( $out['title'] ) && trim( $rest ) !== '' ) {
			$out['title'] = trim( $rest );
		}

		return $out;
	}

	/** `1, 3-4` → `1,3-4`, ignoring anything that isn't a line number or range. */
	private static function ranges( string $spec ): string {
		$parts = array();
		foreach ( preg_split( '/\s*,\s*/', trim( $spec ) ) ?: array() as $part ) { // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
			if ( preg_match( '/^(\d+)(?:-(\d+))?$/', $part, $m ) === 1 && (int) $m[1] > 0 && ( ! isset( $m[2] ) || (int) $m[2] >= (int) $m[1] ) ) {
				$parts[] = $part;
			}
		}

		return implode( ',', $parts );
	}

	/** The attributes back as a fence's info string after its language (`title="…" {1,3} group="…"`). */
	public static function info( array $attrs ): string {
		$out = array();
		if ( is_string( $attrs['title'] ?? null ) && '' !== $attrs['title'] ) {
			$out[] = 'title="' . str_replace( '"', '', $attrs['title'] ) . '"';
		}
		if ( is_string( $attrs['highlight'] ?? null ) && '' !== $attrs['highlight'] ) {
			$out[] = '{' . $attrs['highlight'] . '}';
		}
		if ( is_string( $attrs['group'] ?? null ) && '' !== $attrs['group'] ) {
			$out[] = 'group="' . str_replace( '"', '', $attrs['group'] ) . '"';
		}

		return implode( ' ', $out );
	}

	/**
	 * Stored blocks with each code block's fence options added, in document order: the toolkit
	 * reads only a fence's language, so its other words are attached here.
	 *
	 * @param list<array> $blocks
	 * @param list<array> $fences from fences()
	 * @return list<array>
	 */
	public static function attach( array $blocks, array &$fences ): array {
		foreach ( $blocks as $i => $block ) {
			if ( ( $block['blockName'] ?? null ) === 'core/code' ) {
				$options = array_shift( $fences ) ?? array();
				if ( array() !== $options ) {
					$blocks[ $i ]['attrs'] = ( $block['attrs'] ?? array() ) + $options;
				}
			}
			if ( ( $block['innerBlocks'] ?? array() ) !== array() ) {
				$blocks[ $i ]['innerBlocks'] = self::attach( $block['innerBlocks'], $fences );
			}
		}

		return $blocks;
	}

	// ------------------------------------------------------------------ rendering

	/**
	 * Extracts the normalized language slug from block attributes or rendered `<pre>`/`<code>` classes.
	 */
	private static function extract_language( array $attrs, string $markup ): string {
		if ( is_string( $attrs['language'] ?? null ) && '' !== trim( $attrs['language'] ) ) {
			return strtolower( trim( $attrs['language'] ) );
		}
		$class = is_string( $attrs['className'] ?? null ) ? $attrs['className'] : '';
		if ( preg_match( '/(?:^|\s)language-(\S+)/', $class, $m ) === 1 ) {
			return strtolower( $m[1] );
		}
		if ( '' !== $markup ) {
			if ( class_exists( \WP_HTML_Tag_Processor::class ) ) {
				$tags = new \WP_HTML_Tag_Processor( $markup );
				while ( $tags->next_tag() ) {
					$tag = $tags->get_tag();
					if ( 'PRE' !== $tag && 'CODE' !== $tag ) {
						continue;
					}
					$tag_class = $tags->get_attribute( 'class' );
					if ( is_string( $tag_class ) && preg_match( '/(?:^|\s)language-(\S+)/', $tag_class, $m ) === 1 ) {
						return strtolower( $m[1] );
					}
				}
			} elseif ( preg_match( '/\bclass=["\'][^"\']*(?:^|\s)language-([^\s"\']+)/', $markup, $m ) === 1 ) {
				return strtolower( $m[1] );
			}
		}

		return '';
	}

	/**
	 * Extracts structured code block properties (`code`, `language`, and optional `title`, `highlight`, `group`).
	 *
	 * @return array{code: string, language: string, title?: string, highlight?: string, group?: string}
	 */
	public static function parse( array $block, ?string $html = null ): array {
		$attrs    = is_array( $block['attrs'] ?? null ) ? $block['attrs'] : array();
		$markup   = null !== $html ? $html : ( is_string( $block['innerHTML'] ?? null ) ? $block['innerHTML'] : '' );
		$language = self::extract_language( $attrs, $markup );
		$source   = '';
		if ( preg_match( '#<code[^>]*>(.*?)</code>#s', $markup, $code ) === 1 ) {
			$source = html_entity_decode( str_replace( array( '<br>', '<br/>', '<br />' ), "\n", $code[1] ), ENT_QUOTES | ENT_HTML5, 'UTF-8' );
			$source = rtrim( $source, "\n" );
		}
		$out = array(
			'code'     => $source,
			'language' => $language,
		);
		foreach ( array( 'title', 'highlight', 'group' ) as $key ) {
			if ( is_string( $attrs[ $key ] ?? null ) && '' !== $attrs[ $key ] ) {
				$out[ $key ] = $attrs[ $key ];
			}
		}

		return $out;
	}

	/** `render_block_core/code`: the block's code, highlighted, with its title and marked lines. */
	public static function render( string $html, array $block ): string {
		if ( self::$suppress > 0 || \SpacePress\Render\Markup::overridesBlock( 'core/code' ) ) {
			return $html;
		}
		$attrs = is_array( $block['attrs'] ?? null ) ? $block['attrs'] : array();
		if ( preg_match( '#<code[^>]*>(.*?)</code>#s', $html, $code ) !== 1 ) {
			return $html;
		}
		$lang     = self::extract_language( $attrs, $html );
		$language = '' !== $lang ? $lang : null;
		$source   = html_entity_decode( str_replace( array( '<br>', '<br/>', '<br />' ), "\n", $code[1] ), ENT_QUOTES | ENT_HTML5, 'UTF-8' );
		$source   = rtrim( $source, "\n" );
		$body     = self::highlight( $source, $language, (string) ( $attrs['highlight'] ?? '' ) );
		$title    = is_string( $attrs['title'] ?? null ) && '' !== $attrs['title'] ? $attrs['title'] : null;
		self::style();
		$pre   = '<pre class="spacepress-code' . ( null !== $language ? ' language-' . esc_attr( $language ) : '' ) . '"><code>' . $body . '</code></pre>';
		$label = null !== $title ? '<figcaption class="spacepress-code-title">' . esc_html( $title ) . '</figcaption>' : '';

		return '<figure class="wp-block-code spacepress-code-block"' . ( is_string( $attrs['group'] ?? null ) && '' !== $attrs['group'] ? ' data-sp-group="' . esc_attr( $attrs['group'] ) . '" data-sp-tab="' . esc_attr( $title ?? $language ?? 'code' ) . '"' : '' ) . '>' . $label . $pre . '</figure>';
	}

	/** Only persist blocks actually emitted in a public response. A nested render may have produced other code. */
	public static function cache_public_blocks( string $html ): void {
		foreach ( self::$pending as $key => $_ ) {
			$body = self::$cache[ $key ];
			if ( str_contains( $html, '<code>' . $body . '</code>' ) ) {
				wp_cache_set( $key, $body, self::CACHE_GROUP, self::CACHE_TTL );
			}
		}
		self::$pending = array();
	}

	private static function highlight( string $source, ?string $language, string $ranges ): string {
		$normalized = null === $language ? '' : ( self::ALIASES[ $language ] ?? $language );
		if ( '' === $normalized ) {
			return self::code_lines( esc_html( $source ), $ranges );
		}
		$key = 'v2:' . hash( 'xxh128', $normalized . "\0" . $ranges . "\0" . $source );
		if ( isset( self::$cache[ $key ] ) ) {
			return self::$cache[ $key ];
		}
		$cached = function_exists( 'wp_cache_get' ) ? wp_cache_get( $key, self::CACHE_GROUP ) : false;
		if ( is_string( $cached ) ) {
			$result = $cached;
		} else {
			self::$highlighter ??= new Highlighter();
			try {
				$tokens = self::$highlighter->highlight( $normalized, $source )->value;
			} catch ( \Throwable ) {
				// Unknown language. WordPress filters esc_html per request, so never cache this fallback.
				return self::code_lines( esc_html( $source ), $ranges );
			}
			$result = self::code_lines( $tokens, $ranges );
		}
		if ( count( self::$cache ) < self::CACHE_MAX && strlen( $result ) <= self::CACHE_BYTES ) {
			self::$cache[ $key ] = $result;
			if ( ! is_string( $cached ) && function_exists( 'wp_cache_set' ) ) {
				self::$pending[ $key ] = true;
			}
		}

		return $result;
	}

	private static function code_lines( string $tokens, string $ranges ): string {
		$marked = self::marked( $ranges );
		$body   = '';
		foreach ( self::lines( $tokens ) as $n => $line ) {
			$body .= '<span class="spacepress-code-line' . ( isset( $marked[ $n + 1 ] ) ? ' spacepress-code-marked' : '' ) . '">' . $line . "</span>\n";
		}
		return $body;
	}

	/**
	 * Highlighted HTML split into lines, each with its spans closed at the line's end and reopened
	 * on the next, so a line can carry its own class.
	 *
	 * @return list<string>
	 */
	private static function lines( string $html ): array {
		$out  = array();
		$open = array();
		$line = '';
		foreach ( preg_split( '/(<span[^>]*>|<\/span>|\n)/', $html, -1, PREG_SPLIT_DELIM_CAPTURE | PREG_SPLIT_NO_EMPTY ) ?: array() as $part ) { // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
			if ( "\n" === $part ) {
				$out[] = $line . str_repeat( '</span>', count( $open ) );
				$line  = implode( '', $open );
			} elseif ( str_starts_with( $part, '<span' ) ) {
				$open[] = $part;
				$line  .= $part;
			} elseif ( '</span>' === $part ) {
				array_pop( $open );
				$line .= $part;
			} else {
				$line .= $part;
			}
		}
		$out[] = $line . str_repeat( '</span>', count( $open ) );

		return $out;
	}

	/** @return array<int, true> line numbers from `1,3-4` */
	private static function marked( string $ranges ): array {
		$out = array();
		foreach ( explode( ',', $ranges ) as $range ) {
			if ( preg_match( '/^(\d+)(?:-(\d+))?$/', trim( $range ), $m ) === 1 ) {
				for ( $n = (int) $m[1], $end = (int) ( $m[2] ?? $m[1] ); $n <= $end && $n - (int) $m[1] < 10000; $n++ ) {
					$out[ $n ] = true;
				}
			}
		}

		return $out;
	}

	/**
	 * `render_block` for the whole content: consecutive code blocks with one `group` become one set
	 * of tabs, switched by radio inputs and CSS, so it reads without JavaScript.
	 */
	public static function groups( string $html ): string {
		if ( ! str_contains( $html, 'data-sp-group="' ) ) {
			return $html;
		}
		static $n = 0;

		return (string) preg_replace_callback(
			'/(?:<figure class="wp-block-code spacepress-code-block" data-sp-group="([^"]*)" data-sp-tab="[^"]*">.*?<\/figure>\s*)(?:<figure class="wp-block-code spacepress-code-block" data-sp-group="\1" data-sp-tab="[^"]*">.*?<\/figure>\s*)+/s',
			static function ( array $m ) use ( &$n ): string {
				$n++;
				preg_match_all( '/<figure class="wp-block-code spacepress-code-block" data-sp-group="[^"]*" data-sp-tab="([^"]*)">(.*?)<\/figure>/s', $m[0], $tabs, PREG_SET_ORDER );
				$name = 'spacepress-code-group-' . $n;
				$out  = '<div class="spacepress-code-group" role="group" aria-label="' . esc_attr( html_entity_decode( $m[1], ENT_QUOTES ) ) . '">';
				foreach ( $tabs as $i => $tab ) {
					$id   = $name . '-' . $i;
					$out .= '<input type="radio" class="spacepress-code-tab-input" name="' . $name . '" id="' . $id . '"' . ( 0 === $i ? ' checked' : '' ) . '>'
						. '<label class="spacepress-code-tab" for="' . $id . '">' . $tab[1] . '</label>';
				}
				foreach ( $tabs as $tab ) {
					$out .= '<figure class="wp-block-code spacepress-code-block spacepress-code-panel">' . $tab[2] . '</figure>';
				}

				return $out . '</div>';
			},
			$html,
		);
	}

	/** The stylesheet: Atom One Light and Atom One Dark by colour scheme, tabs and marked lines. */
	private static function style(): void {
		static $done = false;
		if ( $done || ! function_exists( 'wp_register_style' ) ) {
			return;
		}
		$done = true;
		wp_register_style( 'spacepress-code', plugins_url( 'sp/Content/client/code.css', \SpacePress\Wp\Runtime::file() ), array(), null );
		wp_enqueue_style( 'spacepress-code' );
	}
}
