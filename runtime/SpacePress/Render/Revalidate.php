<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\App;
use SpacePress\Fetch;
use SpacePress\JsJobs;
use SpacePress\JsObject;
use SpacePress\Seam;
use SpacePress\Viewer;
use SpacePress\Wp\AppRouter;
use SpacePress\Wp\LockBusy;
use SpacePress\Wp\Runtime;

/**
 * The answers pages keep between requests, as Next.js keeps getStaticProps's
 * (docs/decisions/2026-12-23-revalidate.md). A page an import wrote exports `kept`: `until` says when the
 * build's own answer is out of date, and `load` gives the next one. Both get the address's params and
 * nothing else, and the compiler refuses code in them that could see the visitor.
 *
 * An answer is an option that isn't autoloaded. The router asks for it before the page renders. A visit
 * is always given the one there is. Once that is out of date, the visit schedules a single WP-Cron event
 * for this address and build. The new answer replaces the old one and purges the page's URL when it
 * differs. When it can't be loaded, the old one stays and is tried again after RETRY.
 *
 * An answer another build kept counts as missing.
 *
 * Addresses the build didn't list share SLOTS options, so visitors can't make the site store more than
 * that: two addresses with the same slot take turns. Ones that don't exist or fail have slots of their own.
 */
final class Revalidate {

	public const ACTION = 'sp_revalidate';
	/** Answers kept for addresses the build didn't list, on the whole site, and as many that don't exist. */
	public const SLOTS = 1000;
	/** The largest answer kept for such an address, with the address, in bytes. A larger one is loaded for each request. */
	public const MAX_BYTES = 131072;
	/** The longest such address. WordPress reads its waiting events, which hold it, on every request. */
	public const MAX_PATH = 1000;
	/** Seconds an address that doesn't exist is remembered, at most. */
	public const MISSING = 60;
	/** Seconds an address whose loader failed is remembered. Its visitors get the error without asking again. */
	public const FAILED = 10;
	/** Refreshes waiting at once. */
	public const WAITING = 100;
	/** Seconds before a failed refresh is tried again: the answer's own window within these, as in Next.js. */
	private const RETRY = array( 3, 30 );
	/** Seconds a first visit waits for another one that is loading the same address. */
	private const WAIT = 5;
	/** Option names are this and the path's hash, or `u<slot>` for an unlisted path and `n<slot>` for one not found or failed. */
	private const PREFIX = 'sp_static_';

	public static function register(): void {
		if ( function_exists( 'add_action' ) ) {
			add_action( self::ACTION, self::refresh( ... ), 10, 2 );
		}
	}

	/**
	 * The answer kept for the page at $path, or null while the build's own is the latest.
	 *
	 * @param array{until: string, load: string} $code  the page's compiled functions
	 * @param JsObject                           $input what they get: `{ params }`
	 * @param string                             $path  below the home URL, as browsers send it
	 * @param bool                               $visit someone asked for this page, so an old answer is refreshed
	 */
	public static function answer( array $code, JsObject $input, string $path, bool $visit ): ?string {
		$path  = '/' . trim( (string) preg_replace( '#/+#', '/', rawurldecode( $path ) ), '/' );
		$until = self::until( $code, $input );
		if ( $until < 0 ) {
			return null;
		}
		$kept = self::stored( $path, $until );
		if ( null === $kept ) {
			$kept = self::first( $code, $input, $path );
		} elseif ( $visit && self::old( $kept ) && self::waiting() < self::WAITING ) {
			// WordPress drops an event that is already waiting.
			wp_schedule_single_event( time(), self::ACTION, array( self::build(), $path ) );
		}
		if ( isset( $kept['failed'] ) ) {
			throw new \RuntimeException( "$path could not be loaded a moment ago, and is not asked for again yet" );
		}
		if ( $visit && null !== $kept['until'] ) {
			Cache::limit( $kept['until'] );
		}

		return $kept['answer'];
	}

	/** WP-Cron: loads the next answer for one address of one build, in one process at a time. */
	public static function refresh( string $build, string $path ): void {
		$plugin = Runtime::plugin();
		if ( null === $plugin || null !== $plugin->unavailable() || self::build() !== $build ) {
			return;
		}
		$page = AppRouter::instance()?->kept_page( \SpacePress\Wp\Address::of( self::encoded( $path ) ) );
		if ( null === $page ) {
			return;
		}
		$plugin->app();
		[$code, $input, $open] = $page;
		try {
			$connection = $plugin->connection();
			$connection->locked(
				self::lock( $path ),
				0,
				static function () use ( $code, $input, $open, $path ): void {
					$until = self::until( $code, $input );
					$kept  = $until < 0 ? null : self::stored( $path, $until, true );
					if ( null === $kept || ! self::old( $kept ) ) {
						return; // Another process refreshed it, or another address has the slot.
					}
					try {
						if ( ! $open() ) {
							throw new \RuntimeException( 'a signed-out visitor may not open the page' );
						}
						self::keep( $kept, $path, $until > 0, Fetch::inJob( static fn (): string => self::load( $code, $input ) ) );
					} catch ( \Throwable $error ) {
						error_log( "SpacePress: $path keeps its last data, because loading it again failed: " . $error->getMessage() );
						$kept['until'] = time() + min( max( $kept['seconds'], self::RETRY[0] ), self::RETRY[1] );
						update_option( self::name( $path, $until > 0 ), $kept, false );
					}
				}
			);
		} catch ( LockBusy ) {
			return; // It is being refreshed right now.
		} catch ( \Throwable $error ) {
			error_log( "SpacePress: could not refresh $path: " . $error->getMessage() ); // The run's other events go on.
		}
	}

	/**
	 * An unlisted path's first answer. Simultaneous visits wait for the first of them.
	 *
	 * @throws \Throwable What the loader throws.
	 */
	private static function first( array $code, JsObject $input, string $path ): array {
		$ran  = false;
		$load = static function () use ( $code, $input, $path, &$ran ): array {
			$ran = true;
			try {
				return self::keep( null, $path, false, self::load( $code, $input ) );
			} catch ( \Throwable $error ) {
				$failed = array(
					'build'  => self::build(),
					'path'   => md5( $path ),
					'failed' => true,
					'until'  => time() + self::FAILED,
				);
				update_option( self::missing( $path ), $failed, false );
				throw $error;
			}
		};
		try {
			return Runtime::plugin()->connection()->locked( self::lock( $path ), self::WAIT, static fn (): array => self::stored( $path, 0, true ) ?? $load() );
		} catch ( \Throwable $error ) {
			if ( $ran ) {
				throw $error;
			}
			$error instanceof LockBusy || error_log( "SpacePress: could not lock $path: " . $error->getMessage() );
		}

		return $load();
	}

	/**
	 * @param int  $until  when the build's answer is out of date, or 0 for a path it didn't list
	 * @param bool $latest past this process's cache, which was filled before it waited for the lock
	 * @return ?array{build: string, path: string, answer: ?string, seconds: int, until: ?int}
	 */
	private static function stored( string $path, int $until, bool $latest = false ): ?array {
		$read = $latest ? self::latest( ... ) : 'get_option';
		$kept = $read( self::name( $path, $until > 0 ) );
		if ( is_array( $kept ) && ( $kept['path'] ?? null ) === $path && ( $kept['build'] ?? null ) === self::build() ) {
			return $kept;
		}
		if ( $until > 0 ) {
			return array(
				'build'   => self::build(),
				'path'    => $path,
				'answer'  => null,
				'seconds' => self::RETRY[1],
				'until'   => $until,
			);
		}
		$missing = $read( self::missing( $path ) );

		return is_array( $missing ) && ( $missing['path'] ?? null ) === md5( $path ) && ( $missing['build'] ?? null ) === self::build() && ! self::old( $missing ) ? $missing : null;
	}

	private static function latest( string $name ): mixed {
		global $wpdb;
		// phpcs:ignore WordPress.DB.DirectDatabaseQuery -- WordPress reads an option from its cache once it has asked for it.
		$value = $wpdb->get_var( $wpdb->prepare( "SELECT option_value FROM $wpdb->options WHERE option_name = %s", $name ) );

		return null === $value ? false : maybe_unserialize( $value );
	}

	/**
	 * @param ?array{build: string, path: string, answer: ?string, seconds: int, until: ?int} $before
	 * @return array{build: string, path: string, answer: string, seconds: int, until: ?int}
	 */
	private static function keep( ?array $before, string $path, bool $listed, string $answer ): array {
		$said    = json_decode( $answer, true, 512, JSON_THROW_ON_ERROR );
		$seconds = max( 0, (int) ( $said['revalidate'] ?? 0 ) );
		$name    = self::name( $path, $listed );
		$kept    = array(
			'build'   => self::build(),
			'path'    => $path,
			'answer'  => $answer,
			'seconds' => $seconds,
			'until'   => 0 === $seconds ? null : time() + $seconds,
		);
		$missing = ! $listed && 'notFound' === ( $said['kind'] ?? null );
		if ( ! $missing && ( $listed || ( strlen( $path ) <= self::MAX_PATH && strlen( $path ) + strlen( $answer ) <= self::MAX_BYTES ) ) ) {
			if ( ! update_option( $name, $kept, false ) && get_option( $name ) !== $kept ) {
				error_log( "SpacePress: could not store the data of $path" );
			}
		} elseif ( null !== $before ) {
			delete_option( $name );
		}
		if ( $missing && strlen( $answer ) <= 1024 ) {
			// Apart from the answers, so made-up addresses can't push those out.
			$kept['until'] = time() + min( 0 === $seconds ? self::MISSING : $seconds, self::MISSING );
			update_option( self::missing( $path ), array( 'path' => md5( $path ) ) + $kept, false );
		}
		if ( null !== $before && $before['answer'] !== $answer ) {
			Cache::pageWritten( self::encoded( $path ) );
		}

		return $kept;
	}

	/** The answer any signed-out visitor would get. Nothing else runs meanwhile: the page hasn't started. */
	private static function load( array $code, JsObject $input ): string {
		return (string) AppRouter::signed_out( static fn (): mixed => self::call( $code['load'], $input ) );
	}

	private static function until( array $code, JsObject $input ): int {
		return (int) self::call( $code['until'], $input );
	}

	private static function call( string $name, JsObject $input ): mixed {
		App::ensureFunction( $name );
		$function = '\\SpacePressApp\\' . $name;

		return Seam::asViewer( new Viewer( null ), static fn (): mixed => JsJobs::run( $function( ... ), array( $input ) ) );
	}

	/** Changes with the build's compiled code and with each run of data/build.mjs. */
	private static function build(): string {
		return (string) ( Runtime::plugin()?->schema->app()['keptRevision'] ?? '' );
	}

	private static function old( array $kept ): bool {
		return null !== $kept['until'] && $kept['until'] <= time();
	}

	private static function name( string $path, bool $listed ): string {
		return self::PREFIX . ( $listed ? md5( $path ) : 'u' . self::slot( $path ) );
	}

	private static function missing( string $path ): string {
		return self::PREFIX . 'n' . self::slot( $path );
	}

	private static function slot( string $path ): int {
		return crc32( $path ) % self::SLOTS;
	}

	private static function lock( string $path ): string {
		return Runtime::plugin()->connection()->siteLockName( 'sp:revalidate:', $path );
	}

	private static function waiting(): int {
		return array_sum( array_map( static fn ( mixed $hooks ): int => is_array( $hooks ) ? count( $hooks[ self::ACTION ] ?? array() ) : 0, _get_cron_array() ) );
	}

	/** A path as browsers send it: the characters a path may hold stay as they are. */
	private static function encoded( string $path ): string {
		return preg_replace_callback( '~%(?:2[1467-9A-C]|3[ABD]|40)~', static fn ( array $m ): string => rawurldecode( $m[0] ), implode( '/', array_map( 'rawurlencode', explode( '/', $path ) ) ) );
	}
}
