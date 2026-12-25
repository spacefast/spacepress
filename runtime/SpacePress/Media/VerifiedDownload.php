<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\HttpError;
use SpacePress\Response;

/** Verify the whole object before sending a cacheable response, without keeping it in memory. */
final class VerifiedDownload {

	public const MAX_BYTES = 256 * 1024 * 1024;

	/** @param callable(callable(string): void): void $produce Streams the object into the supplied writer. */
	public static function open( int $size, string $sha256, callable $produce ): \Closure {
		if ( $size < 0 || $size > self::MAX_BYTES || ! preg_match( '/\A[a-f0-9]{64}\z/', $sha256 ) ) {
			throw self::unavailable();
		}
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A full temp volume must fail before headers, without a PHP warning in the response.
		$file = @tmpfile();
		if ( false === $file ) {
			throw self::unavailable();
		}
		try {
			$count = 0;
			$hash  = hash_init( 'sha256' );
			$produce(
				static function ( string $chunk ) use ( $file, $hash, $size, &$count ): void {
					$length = strlen( $chunk );
					$count += $length;
					// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Turn short writes and disk errors into the same safe error.
					if ( $count > $size || @fwrite( $file, $chunk ) !== $length ) {
						throw self::unavailable();
					}
					hash_update( $hash, $chunk );
				}
			);
			if ( $count !== $size || hash_final( $hash ) !== $sha256 || ! fflush( $file ) || ! rewind( $file ) ) {
				throw self::unavailable();
			}
		} catch ( \Throwable ) {
			fclose( $file );
			// Provider exceptions can contain signed URLs. Never chain them into the response.
			throw self::unavailable();
		}

		return self::stream( $file );
	}

	/**
	 * Only complete anonymous representations may seed a shared cache. Range
	 * selection happens after the same validation as an ordinary download.
	 */
	public static function response( \Closure $stream, string $method, array $request, array $headers ): Response {
		$headers['Accept-Ranges'] = 'bytes';
		if ( 'HEAD' === $method ) {
			return Response::raw( static fn () => null, 200, $headers );
		}
		$size = (int) $headers['Content-Length'];
		$tag  = $request['if-range'] ?? null;
		// If-Range requires the exact strong validator. Dates and weak tags
		// fall back to the full representation.
		if ( null !== $tag && trim( $tag ) !== $headers['ETag'] ) {
			return Response::raw( $stream, 200, $headers );
		}
		$range = self::range( $request['range'] ?? '', $size );
		if ( null === $range ) {
			return Response::raw( $stream, 200, $headers );
		}
		$headers['Cache-Control'] = 'private, no-store';
		if ( false === $range ) {
			$headers['Content-Range']  = "bytes */$size";
			$headers['Content-Length'] = '0';
			return Response::raw( static fn () => null, 416, $headers );
		}
		[ $start, $end ]           = $range;
		$length                    = $end - $start + 1;
		$headers['Content-Range']  = "bytes $start-$end/$size";
		$headers['Content-Length'] = (string) $length;
		return Response::raw( static fn () => $stream( $start, $length ), 206, $headers );
	}

	/** Same single-range semantics as Spacefast. Ignore malformed or multipart ranges. */
	public static function range( string $value, int $size ): array|false|null {
		if ( ! preg_match( '/^bytes=([0-9]*)-([0-9]*)$/iD', trim( $value ), $parts ) || ( '' === $parts[1] && '' === $parts[2] ) ) {
			return null;
		}
		if ( '' === $parts[1] ) {
			$suffix = (int) $parts[2];
			return 0 === $suffix || 0 === $size ? false : array( max( 0, $size - $suffix ), $size - 1 );
		}
		// Compare normalized decimal bounds before PHP saturates large integers.
		if ( '' !== $parts[2] ) {
			$first = ltrim( $parts[1], '0' );
			$last  = ltrim( $parts[2], '0' );
			if ( strlen( $last ) < strlen( $first ) || ( strlen( $last ) === strlen( $first ) && strcmp( $last, $first ) < 0 ) ) {
				return null;
			}
		}
		$start = (int) $parts[1];
		$end   = '' === $parts[2] ? $size - 1 : (int) $parts[2];
		return $start >= $size ? false : array( $start, min( $end, $size - 1 ) );
	}

	/** @param resource $file Open, rewound file. The response owns the descriptor. */
	public static function stream( $file ): \Closure {
		return static function ( int $start = 0, ?int $remaining = null ) use ( $file ): void {
			try {
				if ( $start > 0 && 0 !== fseek( $file, $start ) ) {
					throw self::unavailable();
				}
				// fpassthru() can hand an output buffer the entire mapped file in one write.
				while ( 0 !== $remaining && ! feof( $file ) ) {
					$chunk = fread( $file, min( 65536, $remaining ?? 65536 ) );
					if ( false === $chunk || '' === $chunk ) {
						break;
					}
					echo $chunk;
					if ( null !== $remaining ) {
						$remaining -= strlen( $chunk );
					}
				}
			} finally {
				fclose( $file );
			}
		};
	}

	public static function unavailable(): HttpError {
		return new HttpError( 502, 'download_unavailable', 'The download is unavailable.' );
	}
}
