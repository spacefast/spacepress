<?php

declare(strict_types=1);

namespace SpacePress\Wp\Media;

use SpacePress\Media\Images;
use SpacePress\Wp\Uploads;

/**
 * Serve named sizes through an enabled Jetpack Image CDN or WP Cloud's own uploads edge.
 * Both services accept the same Photon crop rectangles.
 */
final class ImageCdn {

	private const CORE   = '\Automattic\Jetpack\Image_CDN\Image_CDN_Core';
	private const MODULE = '\Automattic\Jetpack\Image_CDN\Image_CDN';
	private const STATUS = '\Automattic\Jetpack\Status';

	private function __construct( private readonly string $url, private readonly ?int $modified = null ) {}

	public static function active( ?int $id = null ): bool {
		// During metadata generation an offload plugin may not have a URL for Jetpack yet.
		return self::jetpack() || ( null === $id ? self::wp_cloud() : null !== self::wp_cloud_attachment( $id ) );
	}

	private static function jetpack(): bool {
		return class_exists( self::CORE ) && class_exists( self::MODULE ) && ( self::MODULE )::is_enabled()
			&& ! ( class_exists( self::STATUS ) && ( new ( self::STATUS )() )->is_offline_mode() );
	}

	private static function wp_cloud(): bool {
		if ( ! defined( 'ATOMIC_SITE_ID' ) || ! preg_match( '/^[1-9][0-9]*$/D', (string) ATOMIC_SITE_ID )
			|| ( defined( 'AT_PRIVACY_MODEL' ) && 'wp_uploads' === AT_PRIVACY_MODEL )
			|| Uploads::active() || (int) get_option( 'blog_public', 1 ) < 0
			|| get_option( 'wpcom_public_coming_soon' ) || get_option( 'wpcom_coming_soon' ) ) {
			return false;
		}

		// Preview and private storage can override both the directory and its public URL.
		$uploads = wp_get_upload_dir();
		return WP_CONTENT_DIR . '/uploads' === $uploads['basedir']
			&& home_url( '/wp-content/uploads' ) === $uploads['baseurl']
			&& '/wp-content/uploads' === wp_parse_url( $uploads['baseurl'], PHP_URL_PATH );
	}

	/** Use this same decision when writing metadata and when returning a size URL. */
	public static function for_attachment( int $id, ?string $url = null, bool $native_only = false ): ?self {
		if ( self::jetpack() ) {
			return $native_only ? null : new self( $url ?? (string) wp_get_attachment_url( $id ) );
		}
		return self::wp_cloud_attachment( $id, $url );
	}

	private static function wp_cloud_attachment( int $id, ?string $url = null ): ?self {
		if ( ! self::wp_cloud() ) {
			return null;
		}

		$post = get_post( $id );
		if ( ! $post || ! is_post_publicly_viewable( $post ) || '' !== $post->post_password ) {
			return null;
		}
		if ( $post->post_parent ) {
			$parent = get_post( $post->post_parent );
			if ( ! $parent || ! is_post_publicly_viewable( $parent ) || '' !== $parent->post_password ) {
				return null;
			}
		}

		// Check the final, filtered attachment URL too. Never rewrite a signed or offloaded URL.
		$rel   = (string) get_post_meta( $id, '_wp_attached_file', true );
		$file  = WP_CONTENT_DIR . '/uploads/' . $rel;
		$url ??= (string) wp_get_attachment_url( $id );
		if ( '' === $rel || 0 !== validate_file( $rel ) || false !== strpbrk( $url, '?#' ) || home_url( '/wp-content/uploads/' . $rel ) !== $url
			|| get_attached_file( $id ) !== $file || ! is_file( $file ) || ! Images::resizable( $file, $post->post_mime_type ) ) {
			return null;
		}

		$modified = filemtime( $file );
		return false === $modified ? null : new self( $url, $modified );
	}

	/**
	 * Photon arguments for one size: `resize` + a pixel `crop` (the focal rectangle) for cover, `fit`
	 * for inside; [] when the original already fits.
	 *
	 * @return array{array<string, string>, int, int} [args, width, height]
	 */
	public static function args( int $origW, int $origH, array $size, ?array $focal ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$cover = ( $size['fit'] ?? 'inside' ) === 'cover';
		$dims  = Images::dimensions( $origW, $origH, (int) $size['width'], isset( $size['height'] ) ? (int) $size['height'] : null, $cover, $focal ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null === $dims ) {
			return array( array(), $origW, $origH ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
		[, , $x, $y, $w, $h, $sw, $sh] = $dims;

		return array(
			$cover ? array(
				'crop'   => "{$x}px,{$y}px,{$sw}px,{$sh}px",
				'resize' => "$w,$h",
			) : array( 'fit' => "$w,$h" ),
			$w,
			$h,
		);
	}

	/** @return array{url: string, width: int, height: int} */
	public function size( int $width, int $height, array $size, ?array $focal ): array {
		[$args, $w, $h] = self::args( $width, $height, $size, $focal );
		return array(
			'url'    => null === $this->modified ? self::jetpack_url( $this->url, $args ) : $this->native_url( $args ),
			'width'  => $w,
			'height' => $h,
		);
	}

	private function native_url( array $args ): string {
		// Give replaced originals a fresh URL. Sizes that already fit keep the original URL.
		return array() === $args ? $this->url : add_query_arg( $args + array( 'ver' => $this->modified ), $this->url );
	}

	/** Core matches theme thumbnails by aspect ratio alone. Keep the same focal crop at each width. */
	public function focal_sources( array $sources, string $src, array $dimensions, array $meta, ?array $focal ): array {
		$size           = array(
			'fit'    => 'cover',
			'width'  => (int) $dimensions[0],
			'height' => (int) $dimensions[1],
		);
		[$args, $w, $h] = self::args( (int) $meta['width'], (int) $meta['height'], $size, $focal );
		if ( ! isset( $args['crop'] ) || $this->native_url( $args ) !== $src ) {
			return $sources;
		}

		$sources[ $w ] = array(
			'url'        => $src,
			'descriptor' => 'w',
			'value'      => $w,
		);
		foreach ( $sources as $key => $source ) {
			$width  = (int) $source['value'];
			$height = (int) round( $h * $width / $w );
			if ( 'w' !== $source['descriptor'] || $width > $meta['width'] || $height > $meta['height'] ) {
				unset( $sources[ $key ] );
				continue;
			}
			$args['resize']         = "$width,$height";
			$sources[ $key ]['url'] = $this->native_url( $args );
		}
		return $sources;
	}

	private static function jetpack_url( string $url, array $args ): string {
		// Other `jetpack_photon_pre_args` filters may rewrite crops for their own URLs; ours keeps the focal rectangle.
		$keep = static fn ( $given, $image ) => $image === $url && is_array( $given ) ? $args + $given : $given;
		add_filter( 'jetpack_photon_pre_args', $keep, PHP_INT_MAX, 2 );
		try {
			return (string) ( self::CORE )::cdn_url( $url, $args );
		} finally {
			remove_filter( 'jetpack_photon_pre_args', $keep, PHP_INT_MAX );
		}
	}
}
