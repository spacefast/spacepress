<?php
declare(strict_types=1);
namespace SpacePress;

/** A built-in iterator (Map/Set `keys()`, `values()`, `entries()`, `matchAll()`), backed by a live PHP Generator. */
final class JsIterator {

	private bool $started = false;
	private bool $closed  = false;
	private bool $running = false;

	/** `$under` is the iterator a helper such as `map()` reads: closing the helper closes it too. */
	public function __construct( private \Generator $source, public readonly string $tag, private readonly ?self $under = null ) {}

	/** Remaining values; the iterator is consumed, as in JavaScript. */
	public function rest(): \Generator {
		$ended = false;
		try {
			while ( true ) {
				$step = $this->step();
				if ( null === $step ) {
					$ended = true;
					return; }
				yield $step[0];
			}
		} finally {
			if ( ! $ended ) {
				$this->close(); }
		}
	}

	/** Only helpers have a `return` method: the collections' own iterators go on after an early exit. */
	private function close(): void {
		if ( null !== $this->under && ! $this->closed ) {
			$this->closed = true;
			$this->under->close();
		}
	}

	/** @return array{0: mixed}|null */
	private function step(): ?array {
		if ( $this->closed ) {
			return null; }
		if ( $this->running ) {
			throw new JsError( 'Generator is already running', 'TypeError' ); }
		$this->running = true;
		try {
			if ( $this->started ) {
				$this->source->next();
			}
			$this->started = true;
			return $this->source->valid() ? array( $this->source->current() ) : null;
		} finally {
			$this->running = false; }
	}

	/** Only helpers can be stopped: the collections' own iterators have no `return`. */
	public function has_return(): bool {
		return null !== $this->under;
	}

	public function next(): JsObject {
		$step = $this->step();
		return null === $step ? JsGenerator::result( JsUndefined::Value, true ) : JsGenerator::result( $step[0], false );
	}

	/** The methods of `Iterator.prototype`. */
	public function call( string $name, array $args ): mixed {
		$given = array_key_exists( 0, $args ) ? $args[0] : JsUndefined::Value;
		switch ( $name ) {
			case 'next':
				return $this->next();
			case 'return':
				if ( null === $this->under ) {
					break; }
				if ( $this->running ) {
					throw new JsError( 'Generator is already running', 'TypeError' ); }
				// What the helper was reading stops first, such as the list `flatMap` is in the middle of.
				$open = ! $this->closed && ( ! $this->started || $this->source->valid() );
				if ( $open ) {
					$this->source = self::nothing();
					$this->close();
				}
				return JsGenerator::result( JsUndefined::Value, true );
			case 'toArray':
				return new JsArray( iterator_to_array( $this->rest(), false ) );
			case 'take':
			case 'drop':
				$limit = Js::toNumber( $given );
				if ( is_nan( (float) $limit ) || Js::toInteger( $limit ) < 0 ) {
					throw new JsError( Js::str( $given ) . ' must be positive', 'RangeError' );
				}
				return new self( $this->limited( Js::toInteger( $limit ), 'take' === $name ), 'Iterator Helper', $this );
			case 'map':
			case 'filter':
			case 'flatMap':
				return new self( $this->mapped( $name, Js::callback( $given ) ), 'Iterator Helper', $this );
			case 'reduce':
				$callback = Js::callback( $given );
				$at       = 0;
				if ( count( $args ) < 2 ) {
					$first = $this->step() ?? throw new JsError( 'Reduce of a done iterator with no initial value', 'TypeError' );
					$total = $first[0];
					$at    = 1;
				} else {
					$total = $args[1]; }
				foreach ( $this->rest() as $value ) {
					$total = $callback( $total, $value, $at++ ); }
				return $total;
			case 'forEach':
			case 'some':
			case 'every':
			case 'find':
				$callback = Js::callback( $given );
				$at       = 0;
				foreach ( $this->rest() as $value ) {
					$answer = $callback( $value, $at++ );
					if ( 'forEach' !== $name && Js::truthy( $answer ) !== ( 'every' === $name ) ) {
						return 'find' === $name ? $value : 'some' === $name; }
				}
				return 'some' === $name || 'every' === $name ? 'every' === $name : JsUndefined::Value;
		}
		throw new JsError( $name . ' is not a function', 'TypeError' );
	}

	private static function nothing(): \Generator {
		yield from array();
	}

	private function limited( int|float $limit, bool $take ): \Generator {
		if ( ! $take ) {
			for ( ; $limit > 0; $limit-- ) {
				if ( null === $this->step() ) {
					return; }
			}
			yield from $this->rest();
			return;
		}
		for ( ; $limit > 0; $limit-- ) {
			$step = $this->step();
			if ( null === $step ) {
				return; }
			yield $step[0];
		}
		$this->close();
	}

	private function mapped( string $name, \Closure $callback ): \Generator {
		$at = 0;
		foreach ( $this->rest() as $value ) {
			$answer = $callback( $value, $at++ );
			if ( 'flatMap' === $name ) {
				if ( ! Js::is_object_value( $answer ) ) {
					throw new JsError( 'Iterator.prototype.flatMap called on non-object', 'TypeError' ); }
				foreach ( Js::dynamicIterator( $answer ) as $item ) {
					yield $item; }
			} elseif ( 'map' === $name ) {
				yield $answer;
			} elseif ( Js::truthy( $answer ) ) {
				yield $value; }
		}
	}
}
