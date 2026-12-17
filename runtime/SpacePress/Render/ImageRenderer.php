<?php

declare(strict_types=1);

namespace SpacePress\Render;

/** The native renderer receives a bounded JSON document on stdin and returns just the PNG. */
final class ImageRenderer {

	public const INPUT_LIMIT  = 2 * 1024 * 1024;
	public const OUTPUT_LIMIT = 4 * 1024 * 1024;

	public static function render( array $spec ): ?string {
		$input = json_encode( $spec, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE );
		if ( ! is_string( $input ) || strlen( $input ) > self::INPUT_LIMIT ) {
			return null;
		}
		$output = apply_filters( 'sp_render_image', null, $spec );
		if ( null !== $output ) {
			return is_string( $output ) ? $output : null;
		}
		if ( ! defined( 'SP_IMAGE_BINARY' ) || ! is_string( SP_IMAGE_BINARY ) || '' === SP_IMAGE_BINARY || ! function_exists( 'proc_open' ) ) {
			return null;
		}
		return 'Windows' === PHP_OS_FAMILY ? self::run_files( $input ) : self::run( $input );
	}

	/**
	 * Only the host can select the executable. No app or request data goes into
	 * the argument list or environment. Studio may hide the binary from stat().
	 *
	 * @return resource|false
	 */
	private static function start( array $descriptors, array &$pipes ) {
		return proc_open(
			array( SP_IMAGE_BINARY, 'render-image' ),
			$descriptors,
			$pipes,
			null,
			array(),
			array( 'bypass_shell' => true )
		);
	}

	/**
	 * Windows cannot select() on process pipes. Hand the child private, self-cleaning
	 * file handles instead. Limit the result while it runs and again on the final read.
	 */
	private static function run_files( string $input ): ?string {
		$stdin   = tmpfile();
		$stdout  = tmpfile();
		$process = null;
		try {
			if ( false === $stdin || false === $stdout || strlen( $input ) !== fwrite( $stdin, $input ) || ! rewind( $stdin ) ) {
				return null;
			}
			$null    = 'Windows' === PHP_OS_FAMILY ? 'NUL' : '/dev/null';
			$pipes   = array();
			$process = self::start( array( $stdin, $stdout, array( 'file', $null, 'wb' ) ), $pipes );
			if ( ! is_resource( $process ) ) {
				return null;
			}
			$deadline = hrtime( true ) + 10_000_000_000;
			while ( hrtime( true ) < $deadline ) {
				$status = proc_get_status( $process );
				$stat   = fstat( $stdout );
				if ( false === $stat || $stat['size'] > self::OUTPUT_LIMIT ) {
					return null;
				}
				if ( ! $status['running'] ) {
					if ( 0 !== $status['exitcode'] || ! rewind( $stdout ) ) {
						return null;
					}
					$bytes = stream_get_contents( $stdout, self::OUTPUT_LIMIT + 1 );
					return is_string( $bytes ) && strlen( $bytes ) <= self::OUTPUT_LIMIT ? $bytes : null;
				}
				usleep( 1000 );
			}
			return null;
		} finally {
			if ( is_resource( $process ) ) {
				if ( proc_get_status( $process )['running'] ) {
					proc_terminate( $process, 9 );
				}
				proc_close( $process );
			}
			foreach ( array( $stdin, $stdout ) as $file ) {
				if ( is_resource( $file ) ) {
					fclose( $file );
				}
			}
		}
	}

	/**
	 * Drain both outputs while writing stdin. The request and the PNG can each exceed the
	 * kernel's pipe buffer. Keep the deadline even if the child closes its pipes before exit.
	 */
	private static function run( string $input ): ?string {
		$pipes   = array();
		$process = self::start( array( array( 'pipe', 'r' ), array( 'pipe', 'w' ), array( 'pipe', 'w' ) ), $pipes );
		if ( ! is_resource( $process ) ) {
			return null;
		}
		$deadline = hrtime( true ) + 10_000_000_000;
		$output   = '';
		$offset   = 0;
		try {
			foreach ( $pipes as $pipe ) {
				if ( ! stream_set_blocking( $pipe, false ) ) {
					return null;
				}
			}
			while ( array() !== $pipes && hrtime( true ) < $deadline ) {
				$read = $pipes;
				unset( $read[0] );
				$write  = isset( $pipes[0] ) ? array( $pipes[0] ) : array();
				$except = null;
				// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A signal can interrupt select. Retry within the original deadline.
				if ( false === @stream_select( $read, $write, $except, 0, 100000 ) ) {
					continue;
				}
				if ( array() !== $write ) {
					// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A rejected spec can close the child's stdin early.
					$sent = @fwrite( $pipes[0], substr( $input, $offset, 65536 ) );
					if ( false === $sent ) {
						return null;
					}
					$offset += $sent;
					if ( strlen( $input ) === $offset ) {
						fclose( $pipes[0] );
						unset( $pipes[0] );
					}
				}
				foreach ( $read as $index => $pipe ) {
					$chunk = fread( $pipe, 65536 );
					if ( false === $chunk ) {
						return null;
					}
					if ( 1 === $index ) {
						$output .= $chunk;
						if ( strlen( $output ) > self::OUTPUT_LIMIT ) {
							return null;
						}
					}
					if ( feof( $pipe ) ) {
						fclose( $pipe );
						unset( $pipes[ $index ] );
					}
				}
			}
			while ( array() === $pipes && hrtime( true ) < $deadline ) {
				$status = proc_get_status( $process );
				if ( ! $status['running'] ) {
					return 0 === $status['exitcode'] ? $output : null;
				}
				usleep( 1000 );
			}
			return null;
		} finally {
			foreach ( $pipes as $pipe ) {
				fclose( $pipe );
			}
			if ( proc_get_status( $process )['running'] ) {
				proc_terminate( $process, 9 );
			}
			proc_close( $process );
		}
	}
}
