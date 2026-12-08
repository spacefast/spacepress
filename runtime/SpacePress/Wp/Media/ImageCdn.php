<?php

declare(strict_types=1);

namespace SpacePress\Wp\Media;

use SpacePress\Media\Images;

final class ImageCdn {

	private const CORE   = '\Automattic\Jetpack\Image_CDN\Image_CDN_Core';
	private const MODULE = '\Automattic\Jetpack\Image_CDN\Image_CDN';
	private const STATUS = '\Automattic\Jetpack\Status';

	public static function active(): bool {
		return class_exists( self::CORE ) && class_exists( self::MODULE ) && ( self::MODULE )::is_enabled()
			&& ! ( class_exists( self::STATUS ) && ( new ( self::STATUS )() )->is_offline_mode() );
	}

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

	public static function size( string $url, int $origW, int $origH, array $size, ?array $focal ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		[$args, $w, $h] = self::args( $origW, $origH, $size, $focal ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		// Other `jetpack_photon_pre_args` filters may rewrite crops for their own URLs; ours keeps the focal rectangle.
		$keep = static fn ( $given, $image ) => $image === $url && is_array( $given ) ? $args + $given : $given;
		add_filter( 'jetpack_photon_pre_args', $keep, PHP_INT_MAX, 2 );
		try {
			$cdn = (string) ( self::CORE )::cdn_url( $url, $args );
		} finally {
			remove_filter( 'jetpack_photon_pre_args', $keep, PHP_INT_MAX );
		}

		return array(
			'url'    => $cdn,
			'width'  => $w,
			'height' => $h,
		);
	}
}
