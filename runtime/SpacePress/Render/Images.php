<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Validator;
use SpacePress\Wp\AppRouter;
use SpacePress\Wp\Plugin;

/** Social cards are public representations. Authorize the source page even on a conditional hit. */
final class Images {

	private const PREFIX = '/__sp/og/';
	private const SUFFIX = 'image';

	/** @var array<string, string> canonical page pattern to card pattern */
	private static array $paths = array();

	public static function register( array $paths = array() ): void {
		self::$paths = $paths;
		ImageCache::register();
	}

	/** The compiler requires every parameter to occupy one segment on both sides. */
	private static function expand( string $pattern, array $params ): string {
		$segments = explode( '/', $pattern );
		foreach ( $segments as $i => $part ) {
			$segments[ $i ] = rawurlencode( str_starts_with( $part, ':' ) ? $params[ substr( $part, 1 ) ] : $part );
		}
		return implode( '/', $segments );
	}

	/** A WordPress install without any renderer keeps the site's build-time card. */
	public static function available(): bool {
		return ( defined( 'SP_IMAGE_BINARY' ) && is_string( SP_IMAGE_BINARY ) && '' !== SP_IMAGE_BINARY && function_exists( 'proc_open' ) )
			|| self::customized();
	}

	public static function customized(): bool {
		return has_filter( 'sp_image_provider' ) || has_filter( 'sp_render_image' );
	}

	/** Both paths are relative to the site's home URL. */
	public static function path( string $page ): string {
		if ( array() !== self::$paths ) {
			$app     = Plugin::instance()->schema->app();
			$match   = AppRouter::match( $app['routes'], $page, $app['routeIndex'] );
			$pattern = self::$paths[ $match['route']['pattern'] ?? '' ] ?? null;
			if ( null !== $pattern ) {
				$custom = self::expand( $pattern, $match['params'] );
				// A slug ending in a file extension can trigger a host's immutable asset policy.
				if ( ! str_contains( basename( $custom ), '.' ) ) {
					return $custom;
				}
			}
		}
		$segments = array_map( static fn ( string $segment ): string => rawurlencode( rawurldecode( $segment ) ), explode( '/', trim( $page, '/' ) ) );
		$path     = implode( '/', $segments );
		return self::PREFIX . ( '' === $path ? '' : $path . '/' ) . self::SUFFIX;
	}

	/** Return the unique home-relative source path or null for a malformed image address. */
	public static function source( string $path ): ?string {
		$standard = str_starts_with( $path, self::PREFIX ) && str_ends_with( $path, '/' . self::SUFFIX );
		if ( ! $standard && array() === self::$paths ) {
			return null;
		}
		if ( ! str_starts_with( $path, '/' ) ) {
			return null;
		}
		foreach ( explode( '/', substr( $path, 1 ) ) as $segment ) {
			$value = rawurldecode( $segment );
			if ( '' === $value || '.' === $value || '..' === $value || rawurlencode( $value ) !== $segment
				|| ! mb_check_encoding( $value, 'UTF-8' ) || preg_match( '~[\\\\/\x00-\x1f\x7f]~', $value ) ) {
				return null;
			}
		}
		if ( $standard ) {
			$page = '/' . substr( $path, strlen( self::PREFIX ), -strlen( '/' . self::SUFFIX ) );
			return self::path( $page ) === $path ? $page : null;
		}
		$source = self::custom_source( $path, self::$paths );
		return null !== $source && self::path( $source ) === $path ? $source : null;
	}

	/** Match the supplied build's routes, including during activation or rollback. */
	public static function custom_source( string $path, array $paths ): ?string {
		if ( str_contains( rawurldecode( basename( $path ) ), '.' ) ) {
			return null;
		}
		foreach ( $paths as $page => $pattern ) {
			$match = AppRouter::match( array( array( 'pattern' => $pattern ) ), $path, array( 'dynamic' => array( 0 ) ) );
			if ( null !== $match ) {
				return self::expand( $page, $match['params'] );
			}
		}
		return null;
	}

	/** A purge names root-relative paths, including the home directory. */
	public static function managed( string $path ): bool {
		if ( array() === self::$paths && ! str_contains( $path, self::PREFIX ) ) {
			return false;
		}
		$base = rtrim( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ), '/' );
		return str_starts_with( $path, $base . '/' ) && null !== self::source( substr( $path, strlen( $base ) ) );
	}

	private static function allowed( string $image, string $page, callable $allowed ): bool {
		$plugin = Plugin::instance();
		return null !== $plugin && RoutePlan::requestAllowsSharing( $plugin ) && ! is_user_logged_in()
			&& apply_filters( 'sp_image_allowed', true, $page, $image ) && $allowed()
			&& array() === preg_grep( '/^set-cookie:/i', headers_list() );
	}

	/** Derive headers from the artifact itself, including on a cache hit. */
	private static function media_type( mixed $bytes ): ?string {
		$length = is_string( $bytes ) ? strlen( $bytes ) : 0;
		if ( $length < 20 || $length > ImageRenderer::OUTPUT_LIMIT ) {
			return null;
		}
		$type = match ( true ) {
			str_starts_with( $bytes, "\x89PNG\r\n\x1a\n\x00\x00\x00\x0dIHDR" ) && str_ends_with( $bytes, "\x00\x00\x00\x00IEND\xae\x42\x60\x82" ) => IMAGETYPE_PNG,
			str_starts_with( $bytes, "\xff\xd8\xff" ) && str_ends_with( $bytes, "\xff\xd9" ) => IMAGETYPE_JPEG,
			str_starts_with( $bytes, 'RIFF' ) && substr( $bytes, 8, 7 ) === 'WEBPVP8' && unpack( 'V', $bytes, 4 )[1] === $length - 8 => IMAGETYPE_WEBP,
			default => null,
		};
		if ( null === $type ) {
			return null;
		}
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A malformed image header is a failed render.
		$info = @getimagesizefromstring( $bytes );
		return ( $info[2] ?? null ) === $type && $info[0] > 0 && $info[1] > 0 ? image_type_to_mime_type( $type ) : null;
	}

	/**
	 * A provider's callback is lazy. Hits need only the revision or TTL. A provider with
	 * neither, for example an unversioned external data source, is never cached.
	 *
	 * @return array{?callable, string, int}
	 */
	private static function provider( string $page, string $image, string $revision ): array {
		$provider = apply_filters( 'sp_image_provider', null, $page, $image );
		if ( null !== $provider ) {
			if ( ! is_array( $provider ) || array_key_exists( 'bytes', $provider ) === array_key_exists( 'render', $provider ) ) {
				throw new \UnexpectedValueException( 'Supply either image bytes or a renderer' );
			}
			if ( array_key_exists( 'bytes', $provider ) ) {
				$bytes = $provider['bytes'];
				if ( null === self::media_type( $bytes ) ) {
					throw new \UnexpectedValueException( 'Invalid image bytes' );
				}
				// Prebuilt bytes are data, never a path or callable. A replacement must evict the previous artifact.
				$provider['render'] = static fn () => $bytes;
			} elseif ( ! is_callable( $provider['render'] ) ) {
				throw new \UnexpectedValueException( 'Invalid image renderer' );
			}
		}
		$version = $provider['revision'] ?? '';
		if ( ! is_string( $version ) ) {
			throw new \UnexpectedValueException( 'Invalid image revision' );
		}
		if ( isset( $provider['bytes'] ) ) {
			$version = hash( 'sha256', $provider['bytes'] ) . ':' . $version;
		}
		$ttl = $provider['ttl'] ?? ( null === $provider || '' !== $version ? DAY_IN_SECONDS : 0 );
		$ttl = is_int( $ttl ) && '' !== $revision ? min( $ttl, DAY_IN_SECONDS ) : 0;
		$key = hash( 'sha256', json_encode( array( 'image-v2', home_url( '/' ), $image, $revision, null === $provider, isset( $provider['bytes'] ), $version, $ttl ), JSON_THROW_ON_ERROR ) );
		return array( $provider['render'] ?? null, $key, $ttl );
	}

	private static function bytes( string $image, string $page, string $revision, callable $allowed, callable $template, ?callable $exists ): ?string {
		if ( ! self::managed( $image ) || ( $_SERVER['REQUEST_URI'] ?? '' ) !== $image || ! self::allowed( $image, $page, $allowed ) ) {
			Halt::notFound();
		}
		[$render, $key, $ttl] = self::provider( $page, $image, $revision );
		$bytes                = ImageCache::remember(
			$image,
			$key,
			$ttl,
			static function () use ( $image, $page, $revision, $render, $key, $allowed, $template, $exists ): ?string {
				if ( null !== $exists && ! $exists() ) {
					Halt::notFound();
				}
				if ( null !== $render ) {
					$result = $render( $page, $image );
				} else {
					$spec = $template();
					if ( null === $spec ) {
						Halt::notFound();
					}
					$result = ImageRenderer::render( $spec );
				}
				if ( ! self::allowed( $image, $page, $allowed ) ) {
					Halt::notFound();
				}
				return null !== self::media_type( $result ) && self::provider( $page, $image, $revision )[1] === $key ? $result : null;
			}
		);
		// The host can revoke access while this request waits behind another renderer.
		if ( ! self::allowed( $image, $page, $allowed ) ) {
			Halt::notFound();
		}
		return $bytes;
	}

	/**
	 * @param callable(): bool    $allowed  Public route and item visibility, including on hits.
	 * @param callable(): ?array  $template Compiled image description for the anonymous visitor.
	 * @param ?callable(): bool   $exists   Resolve notFound and redirects inside the read capture.
	 */
	public static function serve( string $image, string $page, string $revision, callable $allowed, callable $template, ?callable $exists = null ): never {
		$status = 503;
		$bytes  = null;
		try {
			// A lagging replica could otherwise supply old content under a new cache version.
			Plugin::instance()?->connection()->pin_primary();
			$bytes = self::bytes( $image, $page, $revision, $allowed, $template, $exists );
		} catch ( Halt | \SpacePress\HttpError ) {
			$status = 404;
		} catch ( \Throwable $error ) {
			error_log( 'SpacePress image failed: ' . $error::class );
		}
		Cache::send( Cache::PRIVATE );
		header( 'X-Content-Type-Options: nosniff' );
		$type = self::media_type( $bytes );
		if ( null === $type ) {
			status_header( $status );
			exit;
		}
		$etag = Validator::bytes( $bytes );
		header( 'Content-Type: ' . $type );
		header( 'ETag: ' . $etag );
		if ( Validator::matches( $etag ) ) {
			status_header( 304 );
			exit;
		}
		status_header( 200 );
		if ( 'HEAD' !== $_SERVER['REQUEST_METHOD'] ) {
			echo $bytes;
		}
		exit;
	}
}
