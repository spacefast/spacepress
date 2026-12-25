<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/**
 * Where editors' notes are attached in a page's stored blocks: the note's number in a block's `metadata`,
 * and a `<mark class="wp-note">` around the words it is about. WordPress takes the marks out of what
 * visitors get. Source files, agents and comparisons of two copies get the page without either.
 */
final class NoteAnchors {

	/** The same blocks without them. A page that has none comes back byte for byte. */
	public static function without( string $blocks ): string {
		if ( str_contains( $blocks, 'wp-note' ) ) {
			$open   = array();
			$blocks = (string) preg_replace_callback(
				'#<mark\b[^>]*>|</mark>#i',
				static function ( array $tag ) use ( &$open ): string {
					if ( '</mark>' === strtolower( $tag[0] ) ) {
						return array_pop( $open ) ? '' : $tag[0];
					}
					$open[] = (bool) preg_match( '/\bclass="(?:[^"]*\s)?wp-note(?:\s[^"]*)?"/i', $tag[0] );

					return end( $open ) ? '' : $tag[0];
				},
				$blocks
			);
		}
		if ( ! str_contains( $blocks, '"noteId"' ) ) {
			return $blocks;
		}

		return (string) preg_replace_callback(
			'#<!--\s+wp:(?P<name>[a-z][a-z0-9_/-]*)\s+(?P<attrs>\{(?:(?!-->).)*\})\s+(?P<void>/)?-->#s',
			static function ( array $block ): string {
				$attrs = json_decode( $block['attrs'], true );
				if ( ! isset( $attrs['metadata']['noteId'] ) ) {
					return $block[0];
				}
				unset( $attrs['metadata']['noteId'] );
				if ( array() === $attrs['metadata'] ) {
					unset( $attrs['metadata'] );
				}

				return '<!-- wp:' . $block['name'] . ' ' . ( array() === $attrs ? '' : serialize_block_attributes( $attrs ) . ' ' ) . ( $block['void'] ?? '' ) . '-->';
			},
			$blocks
		);
	}
}
