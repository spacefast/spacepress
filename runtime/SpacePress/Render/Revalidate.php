<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Fetch;
use SpacePress\JsJobs;
use SpacePress\Seam;
use SpacePress\Viewer;
use SpacePress\Wp\AppRouter;
use SpacePress\Wp\LockBusy;
use SpacePress\Wp\Runtime;

/**
 * `revalidated()` from "spacepress/server" (docs/decisions/2026-12-23-revalidate.md): the answer a page
 * keeps between requests, as Next.js keeps getStaticProps's.
 *
 * An answer is an option that isn't autoloaded. A page is always given the one it has. Once that is out
 * of date, the request schedules a single WP-Cron event, which runs the page again for its loader. The
 * new answer replaces the old one and purges the page's URL when it differs. A loader that throws keeps
 * the old answer and is tried again after RETRY.
 *
 * A new build brings its own answers, so one kept for another build counts as missing and is replaced.
 *
 * Paths the build didn't list share SLOTS options, so visitors can't make the site store more than
 * that: two paths with the same slot take turns, and the one that lost it is loaded on its next request.
 */
final class Revalidate {

	public const ACTION = 'sp_revalidate';
	/** Answers kept for paths the build didn't list, on the whole site. */
	public const SLOTS = 1000;
	/** The largest answer kept for such a path, in bytes. A larger one is loaded for each request. */
	public const MAX_BYTES = 131072;
	/** Seconds before a failed refresh is tried again: the answer's own window within these, as in Next.js. */
	private const RETRY = array( 3, 30 );
	/** Option names are `sp_static_<hash of the path>`, or `sp_static_u<slot>` for an unlisted path. */
	private const PREFIX = 'sp_static_';

	/** Refreshes waiting at once. WordPress reads all of its cron events on every request. */
	public const WAITING = 100;

	/** The option this process refreshes, and whether its page asked for the answer. */
	private static ?string $refreshing = null;
	private static bool $reached       = false;

	public static function register(): void {
		if ( function_exists( 'add_action' ) ) {
			add_action( self::ACTION, self::refresh( ... ), 10, 2 );
		}
	}

	/**
	 * @param mixed             $page { path, build, seconds }
	 * @param \Closure(): mixed $load gives the answer: JSON text with a `revalidate` field
	 * @return ?string the kept answer, or null when the build's own is the latest
	 */
	public static function answer( mixed $page, \Closure $load ): ?string {
		$page    = Seam::toPhp( $page );
		$path    = '/' . trim( (string) $page['path'], '/' );
		$build   = (int) $page['build'];
		$seconds = (int) $page['seconds'];
		if ( $seconds < 0 ) {
			return null;
		}
		// A prebuilt file would outlive the answer in it.
		Prebuilt::unrecorded( 'revalidated' );
		$listed = $seconds > 0;
		$name   = self::PREFIX . ( $listed ? md5( $path ) : 'u' . ( crc32( $path ) % self::SLOTS ) );
		$kept   = get_option( $name );
		// Another path can have the slot.
		if ( ! is_array( $kept ) || ( $kept['path'] ?? null ) !== $path || ( $kept['build'] ?? null ) !== $build ) {
			$kept = $listed ? array(
				'build'   => $build,
				'path'    => $path,
				'answer'  => null,
				'seconds' => $seconds,
				'until'   => intdiv( $build, 1000 ) + $seconds,
			) : null;
		}
		$old = null !== $kept && null !== $kept['until'] && $kept['until'] <= time();
		if ( $name === self::$refreshing ) {
			self::$reached = true;
			$kept          = $old ? self::reload( $name, $kept, $listed, $load ) : $kept;
		} elseif ( $old && self::waiting() < self::WAITING ) {
			// An unlisted path is read from its option, so there is at most one event for each option.
			wp_schedule_single_event( time(), self::ACTION, array( $name, $listed ? $path : '' ) );
		}
		$kept ??= self::keep( $name, null, $build, $path, $listed, self::load( $load ) );
		if ( null !== $kept['until'] ) {
			Cache::limit( $kept['until'] );
		}

		return $kept['answer'];
	}

	/** WP-Cron: runs the page an out-of-date answer belongs to, in one process at a time. */
	public static function refresh( string $name, string $path = '' ): void {
		$plugin = Runtime::plugin();
		if ( null === $plugin || null !== $plugin->unavailable() || ! str_starts_with( $name, self::PREFIX ) ) {
			return; // The next request for the page schedules this again.
		}
		$plugin->app();
		$connection = $plugin->connection();
		try {
			$connection->locked(
				$connection->siteLockName( 'sp:revalidate:', $name ),
				0,
				static function () use ( $name, $path ): void {
					wp_cache_delete( $name, 'options' ); // Another process may have refreshed it since.
					$path = '' === $path ? (string) ( ( (array) get_option( $name ) )['path'] ?? '' ) : $path;
					if ( '' === $path ) {
						return;
					}
					self::$refreshing = $name;
					self::$reached    = false;
					try {
						Fetch::inJob( static fn () => AppRouter::instance()?->visit( self::encoded( $path ) ) );
					} finally {
						self::$refreshing = null;
					}
					if ( ! self::$reached ) {
						error_log( "SpacePress: $path keeps its last data, because the page stopped before loading it. A signed-out visitor must be able to open it, layouts included." );
					}
				}
			);
		} catch ( LockBusy ) {
			return; // It is being refreshed right now.
		}
	}

	/**
	 * @param array{build: int, path: string, answer: ?string, seconds: int, until: ?int} $kept
	 * @return array{build: int, path: string, answer: ?string, seconds: int, until: ?int}
	 */
	private static function reload( string $name, array $kept, bool $listed, \Closure $load ): array {
		try {
			return self::keep( $name, $kept, $kept['build'], $kept['path'], $listed, self::load( $load ) );
		} catch ( \Throwable $error ) {
			error_log( 'SpacePress: ' . $kept['path'] . ' keeps its last data, because loading it again failed: ' . $error->getMessage() );
			$kept['until'] = time() + min( max( $kept['seconds'], self::RETRY[0] ), self::RETRY[1] );
			update_option( $name, $kept, false );
			return $kept;
		}
	}

	private static function waiting(): int {
		return array_sum( array_map( static fn ( mixed $hooks ): int => is_array( $hooks ) ? count( $hooks[ self::ACTION ] ?? array() ) : 0, _get_cron_array() ) );
	}

	/**
	 * The answer as any signed-out visitor would get it, whoever asked first. WordPress has one current user,
	 * so the loader finishes here: another one that overlapped it would put the visitor back in the middle.
	 */
	private static function load( \Closure $load ): string {
		return (string) AppRouter::signed_out( static fn (): mixed => Seam::asViewer( new Viewer( null ), static fn (): mixed => JsJobs::run( $load, array() ) ) );
	}

	/**
	 * @param ?array{build: int, path: string, answer: ?string, seconds: int, until: ?int} $before
	 * @return array{build: int, path: string, answer: string, seconds: int, until: ?int}
	 */
	private static function keep( string $name, ?array $before, int $build, string $path, bool $listed, string $answer ): array {
		$said    = json_decode( $answer, true, 512, JSON_THROW_ON_ERROR );
		$seconds = max( 0, (int) ( $said['revalidate'] ?? 0 ) );
		$kept    = array(
			'build'   => $build,
			'path'    => $path,
			'answer'  => $answer,
			'seconds' => $seconds,
			'until'   => 0 === $seconds ? null : time() + $seconds,
		);
		if ( $listed || ( 'notFound' !== ( $said['kind'] ?? null ) && strlen( $answer ) <= self::MAX_BYTES ) ) {
			if ( ! update_option( $name, $kept, false ) && get_option( $name ) !== $kept ) {
				error_log( "SpacePress: could not store the data of $path" );
			}
		} elseif ( null !== $before ) {
			delete_option( $name ); // Made-up addresses that don't exist must not push real pages out.
		}
		if ( null !== $before && $before['answer'] !== $answer ) {
			Cache::pageWritten( self::encoded( $path ) );
		}

		return $kept;
	}

	/** A path as browsers send it: the characters a path may hold stay as they are. */
	private static function encoded( string $path ): string {
		return preg_replace_callback( '~%(?:2[1467-9A-C]|3[ABD]|40)~', static fn ( array $m ): string => rawurldecode( $m[0] ), implode( '/', array_map( 'rawurlencode', explode( '/', $path ) ) ) );
	}
}
