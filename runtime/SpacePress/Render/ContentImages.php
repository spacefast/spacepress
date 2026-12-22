<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Assets;
use SpacePress\Wp\Plugin;
use SpacePress\Wp\PublicFiles;

/**
 * Sizes for the app's own pictures in content. Markdown and most blocks write `<img src alt>`, so the
 * text below jumps when the picture loads. A picture that is an imported asset or a file in `public/`
 * gets its `width` and `height`; an author's own size, media uploads and other sites' pictures stay
 * as written.
 *
 * WordPress lazy-loads a sized picture outside its own loop. The first content of a page may open with
 * its cover, which a visitor sees at once, so that one picture is loaded eagerly.
 */
final class ContentImages {
	/** What may stand around a picture that opens the content. */
	private const WRAPPERS = array( 'FIGURE', 'PICTURE', 'SOURCE', 'DIV', 'P', 'A' );

	private static bool $opened = false;

	/** Before WordPress adds loading attributes (`wp_filter_content_tags`, 12), after blocks render (9). */
	public static function register( Plugin $plugin ): void {
		add_filter( 'the_content', static fn ( mixed $html ): mixed => is_string( $html ) ? self::size( $plugin, $html ) : $html, 11 );
	}

	/** Each page rendered in this process has its own first content. */
	public static function reset(): void {
		self::$opened = false;
	}

	private static function size( Plugin $plugin, string $html ): string {
		// An excerpt made from content keeps no pictures, and is not what the page opens with.
		if ( is_feed() || doing_filter( 'get_the_excerpt' ) || '' === trim( $html ) ) {
			return $html;
		}
		$opening      = ! self::$opened;
		self::$opened = true;
		if ( false === stripos( $html, '<img' ) ) {
			return $html;
		}
		$tags = new \WP_HTML_Tag_Processor( $html );
		while ( $tags->next_token() ) {
			$name = $tags->get_token_name();
			if ( '#text' === $name ) {
				$opening = $opening && '' === trim( $tags->get_modifiable_text() );
			} elseif ( 'IMG' === $name ) {
				$src = $tags->get_attribute( 'src' );
				if ( is_string( $src ) && null === $tags->get_attribute( 'width' ) && null === $tags->get_attribute( 'height' ) ) {
					$size = Assets::metaForUrl( $src ) ?? PublicFiles::image_size( $plugin, $src );
					if ( null !== $size ) {
						$tags->set_attribute( 'width', (string) $size['width'] );
						$tags->set_attribute( 'height', (string) $size['height'] );
						if ( $opening && null === $tags->get_attribute( 'loading' ) ) {
							$tags->set_attribute( 'loading', 'eager' );
						}
					}
				}
				$opening = false;
			} elseif ( '#comment' !== $name && ! in_array( $name, self::WRAPPERS, true ) ) {
				$opening = false;
			}
		}

		return $tags->get_updated_html();
	}
}
