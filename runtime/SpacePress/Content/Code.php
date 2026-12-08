<?php

declare(strict_types=1);

namespace SpacePress\Content;

use SpacePress\Vendor\Highlight\Highlighter;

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
		if ( ! isset( $out['title'] ) && trim( $rest ) !== '' ) {
			$out['title'] = trim( $rest );
		}

		return $out;
	}

	private static function ranges( string $spec ): string {
		$parts = array();
		foreach ( preg_split( '/\s*,\s*/', trim( $spec ) ) ?: array() as $part ) { // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
			if ( preg_match( '/^(\d+)(?:-(\d+))?$/', $part, $m ) === 1 && (int) $m[1] > 0 && ( ! isset( $m[2] ) || (int) $m[2] >= (int) $m[1] ) ) {
				$parts[] = $part;
			}
		}

		return implode( ',', $parts );
	}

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

	public static function render( string $html, array $block ): string {
		$attrs    = $block['attrs'] ?? array();
		$class    = (string) ( $attrs['className'] ?? '' );
		$language = preg_match( '/(?:^|\s)language-(\S+)/', $class, $m ) === 1 ? strtolower( $m[1] ) : null;
		if ( preg_match( '#<code[^>]*>(.*)</code>#s', $html, $code ) !== 1 ) {
			return $html;
		}
		$source = html_entity_decode( str_replace( array( '<br>', '<br/>', '<br />' ), "\n", $code[1] ), ENT_QUOTES | ENT_HTML5, 'UTF-8' );
		$source = rtrim( $source, "\n" );
		$lines  = self::lines( self::highlight( $source, $language ) );
		$marked = self::marked( (string) ( $attrs['highlight'] ?? '' ) );
		$body   = '';
		foreach ( $lines as $n => $line ) {
			$body .= '<span class="spacepress-code-line' . ( isset( $marked[ $n + 1 ] ) ? ' spacepress-code-marked' : '' ) . '">' . $line . "</span>\n";
		}
		$title = is_string( $attrs['title'] ?? null ) && '' !== $attrs['title'] ? $attrs['title'] : null;
		self::style();
		$pre   = '<pre class="spacepress-code' . ( null !== $language ? ' language-' . esc_attr( $language ) : '' ) . '"><code>' . $body . '</code></pre>';
		$label = null !== $title ? '<figcaption class="spacepress-code-title">' . esc_html( $title ) . '</figcaption>' : '';

		return '<figure class="wp-block-code spacepress-code-block"' . ( is_string( $attrs['group'] ?? null ) && '' !== $attrs['group'] ? ' data-sp-group="' . esc_attr( $attrs['group'] ) . '" data-sp-tab="' . esc_attr( $title ?? $language ?? 'code' ) . '"' : '' ) . '>' . $label . $pre . '</figure>';
	}

	private static function highlight( string $source, ?string $language ): string {
		self::$highlighter ??= new Highlighter();
		try {
			// A language highlight.php doesn't have (`text`, a typo) throws: the code shows as written.
			return self::$highlighter->highlight( self::ALIASES[ $language ] ?? (string) $language, $source )->value;
		} catch ( \Throwable ) {
			return esc_html( $source );
		}
	}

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
