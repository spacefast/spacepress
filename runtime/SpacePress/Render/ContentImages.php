<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Assets;
use SpacePress\Wp\Plugin;
use SpacePress\Wp\PublicFiles;

/**
 * Keeps room for the app's own pictures in content. Markdown and most blocks write `<img src alt>`, so
 * the text below jumps when the picture loads. On a page the app router renders, a picture that is an
 * imported asset or a file in `public/` gets its `width` and `height`; an author's own size, a
 * `<picture>`, media uploads and other sites' pictures stay as written.
 *
 * The attributes only tell the browser the picture's shape. {@see STYLE} undoes the size they would
 * also set, so a picture is displayed exactly as large as without them, and the browser can keep its
 * place wherever the site's CSS gives it a width. With only a `max-width`, it can't.
 */
final class ContentImages {
	/**
	 * Printed first in `<head>`: the first cascade layer is the weakest, so any rule of the site wins,
	 * layered or not, and only the attributes' own size loses.
	 */
	public const STYLE = '<style id="spacepress-content-images">@layer spacepress-content-images{img[data-sp-shape]{width:auto;height:auto}}</style>';

	private static bool $active = false;

	/** After WordPress adds loading attributes (`wp_filter_content_tags`, 12): it lazy-loads sized pictures. */
	public static function register( Plugin $plugin ): void {
		add_filter( 'the_content', static fn ( mixed $html ): mixed => self::$active && is_string( $html ) ? self::shape( $plugin, $html ) : $html, 13 );
	}

	/** Whether content rendered from here on is for a page that prints {@see STYLE}; answers what it was. */
	public static function active( bool $active ): bool {
		$was          = self::$active;
		self::$active = $active;

		return $was;
	}

	private static function shape( Plugin $plugin, string $html ): string {
		if ( false === stripos( $html, '<img' ) ) {
			return $html;
		}
		$tags    = new \WP_HTML_Tag_Processor( $html );
		$picture = false;
		while ( $tags->next_tag( array( 'tag_closers' => 'visit' ) ) ) {
			// The browser may show another file of a `<picture>`, with a size of its own.
			if ( 'PICTURE' === $tags->get_tag() ) {
				$picture = ! $tags->is_tag_closer();
			}
			if ( $picture || 'IMG' !== $tags->get_tag() || $tags->is_tag_closer() ) {
				continue;
			}
			$src = $tags->get_attribute( 'src' );
			if ( ! is_string( $src ) || null !== $tags->get_attribute( 'width' ) || null !== $tags->get_attribute( 'height' ) ) {
				continue;
			}
			$size = Assets::metaForUrl( $src ) ?? PublicFiles::image_size( $plugin, $src );
			if ( null !== $size ) {
				$tags->set_attribute( 'width', (string) $size['width'] );
				$tags->set_attribute( 'height', (string) $size['height'] );
				$tags->set_attribute( 'data-sp-shape', '' );
			}
		}

		return $tags->get_updated_html();
	}
}
