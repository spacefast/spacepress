<?php

declare(strict_types=1);

namespace SpacePress;

/**
 * A JavaScript async generator object (ECMA-262 §27.6). Requests queue in order
 * (AsyncGeneratorRequest records); each resumption of the PHP Generator body runs on a Fiber,
 * so `await` inside the body suspends that resumption only.
 */
final class JsAsyncGenerator {

	private const START           = 0;
	private const YIELD           = 1;
	private const EXECUTING       = 2;
	private const AWAITING_RETURN = 3;
	private const COMPLETED       = 4;

	private int $state             = self::START;
	private bool $generatorStarted = false; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	/** @var list<array{string, mixed, JsPromise}> */
	private array $queue = array();

	public function __construct( private readonly \Generator $generator ) {}

	public static function function( \Closure $body ): \Closure {
		return static fn ( mixed ...$args ): JsAsyncGenerator => new self( $body( ...$args ) );
	}

	public function call( string $method, array $args ): JsPromise {
		if ( ! in_array( $method, array( 'next', 'return', 'throw' ), true ) ) {
			throw new JsError( $method . ' is not a function', 'TypeError' );
		}
		$promise       = new JsPromise();
		$this->queue[] = array( $method, array_key_exists( 0, $args ) ? $args[0] : JsUndefined::Value, $promise );
		$this->drain();
		return $promise;
	}

	/** AsyncGeneratorResumeNext / AsyncGeneratorDrainQueue. */
	private function drain(): void {
		while ( array() !== $this->queue && self::EXECUTING !== $this->state && self::AWAITING_RETURN !== $this->state ) {
			[$kind, $value, $promise] = $this->queue[0];
			if ( self::START === $this->state && 'next' !== $kind ) {
				$this->state = self::COMPLETED;
			}
			if ( self::COMPLETED === $this->state ) {
				if ( 'return' === $kind ) {
					$this->state = self::AWAITING_RETURN;
					JsPromise::from( $value )->then(
						fn ( $result ): JsUndefined => $this->finish( JsGenerator::result( $result, true ), false ),
						fn ( $reason ): JsUndefined => $this->finish( $reason, true ),
						false
					);
					return;
				}
				'next' === $kind ? $this->complete( JsGenerator::result( JsUndefined::Value, true ), false ) : $this->complete( $value, true );
				continue;
			}
			$this->state = self::EXECUTING;
			JsJobs::async( fn () => $this->resume( $kind, $value ) );
		}
	}

	/** The body is done: settle the head request with $value, then serve the queued ones. */
	private function finish( mixed $value, bool $rejected ): JsUndefined {
		$this->state = self::COMPLETED;
		$this->complete( $value, $rejected );
		$this->drain();
		return JsUndefined::Value;
	}

	private function complete( mixed $value, bool $rejected ): void {
		[, , $promise] = array_shift( $this->queue );
		$rejected ? $promise->reject( $value ) : $promise->resolve( $value );
	}

	/** One resumption, on its own Fiber: run the body to its next `yield`, `return` or throw. */
	private function resume( string $kind, mixed $value ): JsUndefined {
		try {
			if ( 'next' === $kind ) {
				if ( $this->generatorStarted ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
					$this->generator->send( $value );
				} else {
					$this->generatorStarted = true; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
					$this->generator->current();
				}
			} elseif ( 'throw' === $kind ) {
				$this->generator->throw( Js::throwable( $value ) );
			} else {
				// AsyncGeneratorUnwrapYieldResumption: a return value is awaited inside the body.
				try {
					$signal = new JsGeneratorReturn( JsJobs::await( $value ) );
				} catch ( JsError $error ) {
					$signal = $error;
				}
				$this->generator->throw( $signal );
			}
		} catch ( JsGeneratorReturn $returned ) {
			return $this->finish( JsGenerator::result( $returned->value, true ), false );
		} catch ( JsError $error ) {
			return $this->finish( Js::thrownValue( $error ), true );
		}
		if ( $this->generator->valid() ) {
			$this->state = self::YIELD;
			$this->complete( JsGenerator::result( $this->generator->current(), false ), false );
		} else {
			// Still executing while the return value is awaited, so no other request completes first.
			try {
				$result = JsJobs::await( $this->generator->getReturn() );
			} catch ( JsError $error ) {
				return $this->finish( Js::thrownValue( $error ), true );
			}
			return $this->finish( JsGenerator::result( $result, true ), false );
		}
		$this->drain();
		return JsUndefined::Value;
	}
}
