<?php
declare(strict_types=1);
namespace SpacePress;

final class Timers {

	private static array $pending          = array();
	private static int $next               = 1;
	private static int|float $waited       = 0;
	private static int|float|null $virtual = null;

	public static function set( \Closure $callback, mixed $delay, array $args = array(), string $site = '', bool $internal = false ): int {
		$ms = Js::toNumber( $delay );
		$ms = is_nan( (float) $ms ) || $ms < 0 ? 0 : $ms;
		if ( $ms > 2147483647 ) {
			$ms = 1; }
		$ms = max( 1, (int) floor( $ms ) );
		$id = self::$next++;
		$viewer               = Seam::viewer();
		$bound                = static fn ( mixed ...$args ): mixed => Seam::asViewer( $viewer, static fn () => $callback( ...$args ) );
		self::$pending[ $id ] = array(
			'due'      => self::clock() + $ms,
			'seq'      => $id,
			'callback' => $bound,
			'args'     => $args,
			'site'     => $site,
			'internal' => $internal,
		);
		return $id;
	}

	public static function clear( mixed $id ): JsUndefined {
		if ( $id instanceof JsTimeout ) {
			$id = $id->id; }
		if ( is_int( $id ) || is_float( $id ) && floor( $id ) === $id ) {
			unset( self::$pending[ (int) $id ] ); }
		return JsUndefined::Value;
	}

	public static function handle( int $id ): JsTimeout {
		return new JsTimeout( $id ); }

	public static function pending(): int {
		return count( self::$pending ); }

	// phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match existing Timers camelCase methods.
	public static function nextWaitMs(): ?float {
		if ( array() === self::$pending ) {
			return null;
		}
		$due = null;
		foreach ( self::$pending as $timer ) {
			if ( null === $due || $timer['due'] < $due ) {
				$due = $timer['due'];
			}
		}
		return max( 0.0, (float) ( $due - self::clock() ) );
	}

	// phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match existing Timers camelCase methods.
	public static function remainingBudgetMs(): float {
		return max( 0.0, (float) ( self::budget() - self::$waited ) );
	}

	// phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match existing Timers camelCase methods.
	public static function chargeWait( float $ms ): void {
		if ( $ms <= 0.0 ) {
			return;
		}
		$budget = self::budget();
		if ( self::$waited + $ms > $budget ) {
			throw new JsError( 'Timer wait of ' . round( $ms, 2 ) . 'ms exceeds the request budget of ' . $budget . 'ms', 'RangeError' );
		}
		self::$waited += $ms;
	}

	// phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match existing Timers camelCase methods.
	public static function runDue(): bool {
		if ( array() === self::$pending ) {
			return false;
		}
		$id = null;
		foreach ( self::$pending as $candidate => $timer ) {
			if ( null === $id || $timer['due'] < self::$pending[ $id ]['due'] ) {
				$id = $candidate;
			}
		}
		if ( self::$pending[ $id ]['due'] > self::clock() ) {
			return false;
		}
		$timer = self::$pending[ $id ];
		unset( self::$pending[ $id ] );
		( $timer['callback'] )( ...$timer['args'] );
		return true;
	}

	public static function runNext(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( array() === self::$pending ) {
			return false; }
		$id = null;
		foreach ( self::$pending as $candidate => $timer ) {
			if ( null === $id || $timer['due'] < self::$pending[ $id ]['due'] ) {
				$id = $candidate; }
		}
		$timer = self::$pending[ $id ];
		unset( self::$pending[ $id ] );
		$wait = $timer['due'] - self::clock();
		if ( $wait > 0 ) {
			if ( self::$waited + $wait > self::budget() ) {
				throw new JsError( 'Timer wait of ' . $wait . 'ms exceeds the request budget of ' . self::budget() . 'ms', 'RangeError' );
			}
			self::$waited += $wait;
			if ( self::pinned() ) {
				self::$virtual = $timer['due'];
			} else {
				usleep( (int) ( $wait * 1000 ) ); }
		}
		( $timer['callback'] )( ...$timer['args'] );
		return true;
	}

	/** Handler end: a pending user timer would fire after the response in Node; PHP ends first. */
	public static function assertNonePending(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		foreach ( self::$pending as $id => $timer ) {
			if ( ! $timer['internal'] ) {
				self::reset();
				throw new JsError( 'A setTimeout callback is still pending when the handler returns' . ( '' === $timer['site'] ? '' : ' (' . $timer['site'] . ')' ) . '; await it or clearTimeout it first', 'Error' );
			}
		}
		self::reset();
	}

	public static function run( \Closure $handler ): mixed {
		if ( self::$depth++ > 0 ) {
			try {
				return $handler();
			} finally {
				--self::$depth; }
		}
		self::reset();
		try {
			$result = $handler();
		} catch ( \Throwable $e ) {
			--self::$depth;
			self::reset();
			throw $e;
		}
		--self::$depth;
		self::assertNonePending();
		return $result;
	}

	private static int $depth = 0;

	public static function reset(): void {
		self::$pending = array();
		self::$waited  = 0;
		self::$virtual = null;
	}

	public static function clock(): int|float {
		return null !== self::$virtual && self::pinned() ? max( self::$virtual, Js::now() ) : Js::now();
	}

	private static function pinned(): bool {
		$pinned = getenv( 'SP_NOW' );
		return false !== $pinned && '' !== $pinned;
	}

	private static function budget(): int|float {
		$configured = getenv( 'SP_TIMER_BUDGET_MS' );
		$budget     = false !== $configured && preg_match( '/^\d+$/D', $configured ) ? (int) $configured : 30000;
		$limit      = (int) ini_get( 'max_execution_time' );
		if ( $limit > 0 ) {
			$elapsed = isset( $_SERVER['REQUEST_TIME_FLOAT'] ) ? ( microtime( true ) - (float) $_SERVER['REQUEST_TIME_FLOAT'] ) * 1000 : 0;
			$budget  = min( $budget, max( 0, $limit * 1000 - $elapsed - 1000 ) );
		}
		return $budget;
	}
}
