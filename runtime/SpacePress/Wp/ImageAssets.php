<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Assets;
use SpacePress\Render\ImageRenderer;

/** Resolve only image files shipped with the active app. Card markup never initiates a network request. */
final class ImageAssets {

	public static function spec( Plugin $plugin, string $html ): array {
		$spec = array(
			'html'   => $html,
			'width'  => 1200,
			'height' => 630,
		);
		$tags = new \WP_HTML_Tag_Processor( $html );
		$left = ImageRenderer::INPUT_LIMIT - strlen( $html );
		while ( $tags->next_tag( 'IMG' ) ) {
			$src = $tags->get_attribute( 'src' );
			if ( ! is_string( $src ) || isset( $spec['images'][ $src ] ) ) {
				continue;
			}
			$file = basename( $src );
			if ( ! preg_match( '/\A[a-zA-Z0-9._-]+\.(?:png|svg|jpe?g|webp)\z/i', $file ) || Assets::url( $file ) !== $src || $left <= 0 ) {
				throw new \UnexpectedValueException( 'Import the image file in the card template.' );
			}
			$bytes = file_get_contents( $plugin->dir . '/' . Assets::DIR . $file, false, null, 0, $left + 1 );
			if ( false === $bytes || strlen( $bytes ) > $left ) {
				throw new \UnexpectedValueException( 'Card asset unavailable or too large.' );
			}
			$spec['images'][ $src ] = base64_encode( $bytes );
			$left                  -= strlen( $spec['images'][ $src ] );
		}
		return $spec;
	}
}
