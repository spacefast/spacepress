<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Assets;
use SpacePress\Render\ImageRenderer;

/** Resolve only local image and font files shipped with the app or installed in WordPress. Card rendering never initiates a network request. */
final class ImageAssets {

	/** Candidates collected per site (stat calls only); a card loads only the families it names ({@see spec()}). */
	private const MAX_FONTS = 256;

	/** Bytes of font files one card render may load (`crate::fonts::MAX_CARD_FONT_BYTES`). */
	private const MAX_CARD_FONT_BYTES = 8 * 1024 * 1024;

	/**
	 * Collect local font files from the compiled app bundle (`imageFonts`) and WordPress's
	 * native Font Library (`wp_get_font_dir()`). Paths are strictly confined to those directories.
	 *
	 * @return list<array{path: string, family?: string, weight?: float, style?: string, stamp: string}>
	 */
	public static function fonts( Plugin $plugin ): array {
		$out           = array();
		$seen          = array();
		$app           = $plugin->schema->app();
		$assets_dir    = realpath( $plugin->dir . '/' . Assets::DIR );
		$assets_prefix = is_string( $assets_dir ) && '' !== $assets_dir
			? rtrim( $assets_dir, '/\\' ) . DIRECTORY_SEPARATOR
			: '';
		if ( '' !== $assets_prefix ) {
			foreach ( (array) ( $app['imageFonts'] ?? array() ) as $entry ) {
				if ( count( $out ) >= self::MAX_FONTS ) {
					break;
				}
				if ( ! is_array( $entry ) ) {
					continue;
				}
				$file = $entry['file'] ?? null;
				if ( ! is_string( $file ) || preg_match( '/\A[a-zA-Z0-9._-]+\.(?:woff2|ttf|otf)\z/i', $file ) !== 1 ) {
					continue;
				}
				$real = realpath( $assets_dir . DIRECTORY_SEPARATOR . $file );
				if ( false === $real || ! str_starts_with( $real, $assets_prefix ) || isset( $seen[ $real ] ) || ! is_file( $real ) ) {
					continue;
				}
				$seen[ $real ] = true;
				$item          = array(
					'path'  => $real,
					'stamp' => (string) ( $entry['hash'] ?? '' ),
				);
				if ( is_string( $entry['family'] ?? null ) && '' !== $entry['family'] ) {
					$item['family'] = $entry['family'];
				}
				$weight = self::static_weight( $entry['weight'] ?? null );
				if ( null !== $weight ) {
					$item['weight'] = $weight;
				}
				if ( in_array( $entry['style'] ?? null, array( 'normal', 'italic' ), true ) ) {
					$item['style'] = $entry['style'];
				}
				$out[] = $item;
			}
		}
		if ( count( $out ) < self::MAX_FONTS && function_exists( 'wp_get_font_dir' ) && class_exists( '\WP_Theme_JSON_Resolver' ) ) {
			$font_dir = wp_get_font_dir();
			$base_dir = is_string( $font_dir['basedir'] ?? null ) ? realpath( $font_dir['basedir'] ) : false;
			$base_url = is_string( $font_dir['baseurl'] ?? null ) ? rtrim( $font_dir['baseurl'], '/' ) : '';
			if ( is_string( $base_dir ) && '' !== $base_dir && '' !== $base_url ) {
				$prefix   = rtrim( $base_dir, '/\\' ) . DIRECTORY_SEPARATOR;
				$settings = \WP_Theme_JSON_Resolver::get_merged_data( 'custom' )->get_settings();
				$custom   = $settings['typography']['fontFamilies']['custom'] ?? array();
				foreach ( (array) $custom as $family_entry ) {
					if ( count( $out ) >= self::MAX_FONTS ) {
						break;
					}
					if ( ! is_array( $family_entry ) ) {
						continue;
					}
					$fallback = is_string( $family_entry['name'] ?? null ) ? $family_entry['name'] : '';
					foreach ( (array) ( $family_entry['fontFace'] ?? array() ) as $face ) {
						if ( count( $out ) >= self::MAX_FONTS ) {
							break;
						}
						if ( ! is_array( $face ) ) {
							continue;
						}
						$family = is_string( $face['fontFamily'] ?? null ) ? trim( $face['fontFamily'], " \t\n\r\0\x0B'\"" ) : $fallback;
						$srcs   = is_array( $face['src'] ?? null ) ? $face['src'] : array( $face['src'] ?? null );
						foreach ( $srcs as $src ) {
							if ( count( $out ) >= self::MAX_FONTS ) {
								break;
							}
							if ( ! is_string( $src ) || ! str_starts_with( $src, $base_url . '/' ) ) {
								continue;
							}
							$rel = rawurldecode( (string) preg_replace( '/[?#].*\z/', '', substr( $src, strlen( $base_url ) + 1 ) ) );
							if ( preg_match( '/\.(?:woff2|ttf|otf)\z/i', $rel ) !== 1 || str_contains( $rel, '..' ) ) {
								continue;
							}
							$real = realpath( $base_dir . DIRECTORY_SEPARATOR . $rel );
							if ( false === $real || ! str_starts_with( $real, $prefix ) || isset( $seen[ $real ] ) || ! is_file( $real ) ) {
								continue;
							}
							$stat = @stat( $real ); // phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Font file may vanish concurrently.
							if ( ! is_array( $stat ) ) {
								continue;
							}
							$seen[ $real ] = true;
							$item          = array(
								'path'  => $real,
								'stamp' => $stat['size'] . ':' . $stat['mtime'],
							);
							if ( '' !== $family ) {
								$item['family'] = $family;
							}
							$weight = self::static_weight( $face['fontWeight'] ?? null );
							if ( null !== $weight ) {
								$item['weight'] = $weight;
							}
							if ( in_array( $face['fontStyle'] ?? null, array( 'normal', 'italic' ), true ) ) {
								$item['style'] = $face['fontStyle'];
							}
							$out[] = $item;
						}
					}
				}
			}
		}
		return $out;
	}

	/** Fingerprint of active local fonts so Font Library updates invalidate cached PNGs. */
	public static function fonts_revision( array $fonts ): string {
		if ( array() === $fonts ) {
			return '';
		}
		return ':fonts-' . substr( hash( 'sha256', json_encode( $fonts, JSON_THROW_ON_ERROR ) ), 0, 12 );
	}

	/** Static numeric weight for FontOverride; variable ranges leave weight null so Takumi reads the wght axis. */
	private static function static_weight( mixed $weight ): ?float {
		if ( is_int( $weight ) || is_float( $weight ) ) {
			$num = (float) $weight;
			return ( is_finite( $num ) && $num >= 1.0 && $num <= 1000.0 ) ? $num : null;
		}
		if ( is_string( $weight ) ) {
			$trimmed = trim( $weight );
			if ( 'normal' === strtolower( $trimmed ) ) {
				return 400.0;
			}
			if ( 'bold' === strtolower( $trimmed ) ) {
				return 700.0;
			}
			if ( preg_match( '/\A(?:[1-9]\d{0,2}|1000)\z/', $trimmed ) === 1 ) {
				return (float) $trimmed;
			}
		}
		return null;
	}

	/**
	 * The fonts of the families the card's markup names in a `font-family` or `font` declaration
	 * (as `crate::og::named` does at build time): the renderer draws everything else with its own
	 * Inter, so no other face is read. At most {@see MAX_CARD_FONT_BYTES} of them.
	 *
	 * @param list<array{path: string, family?: string, weight?: float, style?: string, stamp?: string}> $fonts
	 * @return list<array{path: string, family?: string, weight?: float, style?: string, stamp?: string}>
	 */
	private static function named( string $html, array $fonts ): array {
		if ( array() === $fonts ) {
			return array();
		}
		$families = array();
		$tags     = new \WP_HTML_Tag_Processor( $html );
		while ( $tags->next_tag() ) {
			$style = $tags->get_attribute( 'style' );
			if ( ! is_string( $style ) || preg_match_all( '/(?:^|;)\s*(font(?:-family)?)\s*:([^;]*)/i', $style, $found, PREG_SET_ORDER ) < 1 ) {
				continue;
			}
			foreach ( $found as [, $property, $stack ] ) {
				if ( 'font' === strtolower( $property ) ) {
					$stack = self::shorthand_families( $stack );
				}
				// Commas inside a quoted name belong to the name, as `crate::fonts::stack_families` reads them.
				preg_match_all( '/\s*("[^"]*"|\'[^\']*\'|[^,]+)\s*(?:,|\z)/', $stack, $names );
				foreach ( $names[1] as $name ) {
					$families[ strtolower( trim( $name, " \t\n\r\0\x0B'\"" ) ) ] = true;
				}
			}
		}
		$out   = array();
		$total = 0;
		foreach ( $fonts as $font ) {
			if ( ! isset( $families[ strtolower( $font['family'] ?? '' ) ] ) ) {
				continue;
			}
			$size = @filesize( $font['path'] ); // phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Font file may vanish concurrently.
			if ( false === $size || $total + $size > self::MAX_CARD_FONT_BYTES ) {
				continue;
			}
			$total += $size;
			$out[]  = $font;
		}
		return $out;
	}

	/** The family list of a CSS `font` shorthand: what follows its size (as `crate::og::shorthand_families`). */
	private static function shorthand_families( string $font ): string {
		$rest = ltrim( $font );
		while ( preg_match( '/\A(\S+)\s+(.*)\z/s', $rest, $m ) === 1 ) {
			$size = explode( '/', $m[1] )[0];
			if ( preg_match( '/\A[\d.]+[a-z%]+\z/i', $size ) === 1 || in_array( strtolower( $size ), array( 'xx-small', 'x-small', 'small', 'medium', 'large', 'x-large', 'xx-large', 'xxx-large', 'smaller', 'larger' ), true ) ) {
				return $m[2];
			}
			$rest = $m[2];
		}
		return $font;
	}

	/**
	 * @param list<array{path: string, family?: string, weight?: float, style?: string, stamp?: string}> $fonts
	 */
	public static function spec( Plugin $plugin, string $html, array $fonts = array() ): array {
		$spec = array(
			'html'   => $html,
			'width'  => 1200,
			'height' => 630,
		);
		$fonts = self::named( $html, $fonts );
		if ( array() !== $fonts ) {
			$spec['fonts'] = array_map(
				static function ( array $font ): array {
					unset( $font['stamp'] );
					return $font;
				},
				$fonts
			);
		}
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
