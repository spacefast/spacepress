<?php

declare(strict_types=1);

namespace SpacePress;

/** Built-in methods of text, numbers, arrays and sets that only checked JavaScript reaches ({@see JsDynamic}). */
trait JsMethods {

	/** The array `exec` and `matchAll` give for one match. */
	private static function match_result( RegExp $regexp, string $subject, string $input, array $found ): JsArray {
		[$start, $end, $captures, $groups] = $found;
		$part                              = static fn ( ?string $text ) => null === $text ? JsUndefined::Value : $regexp->text( $text );
		$result                            = new JsArray( array( $part( substr( $subject, $start, $end - $start ) ), ...array_map( $part, $captures ) ) );
		$result->p                         = array(
			'index'  => $regexp->position( $subject, $start ),
			'input'  => $input,
			'groups' => $regexp->hasNamedGroups() ? new JsObject( array_map( $part, $groups ), null, true ) : JsUndefined::Value,
		);
		return $result;
	}

	/** `text.matchAll( pattern )`: starts at the pattern's lastIndex as it is now, and never changes the pattern. */
	private static function match_all( string $source, mixed $pattern ): JsIterator {
		if ( ! $pattern instanceof RegExp ) {
			$pattern = new RegExp( JsUndefined::Value === $pattern ? '' : self::str( $pattern ), 'g' );
		} elseif ( ! $pattern->global ) {
			throw new JsError( 'String.prototype.matchAll called with a non-global RegExp argument', 'TypeError' );
		}
		$from    = max( 0, self::toInteger( self::toNumber( $pattern->lastIndex ) ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Existing RegExp property name.
		$subject = $pattern->subject( $source );
		$matches = static function () use ( $pattern, $subject, $source, $from ): \Generator {
			foreach ( $pattern->matches( $subject, $from ) as $found ) {
				yield self::match_result( $pattern, $subject, $source, $found ); }
		};
		return new JsIterator( $matches(), 'RegExp String Iterator' );
	}

	/** `text.search( pattern )`: the first match from the start, whatever the pattern's lastIndex says. */
	private static function search( string $source, mixed $pattern ): int {
		if ( ! $pattern instanceof RegExp ) {
			$pattern = new RegExp( JsUndefined::Value === $pattern ? '' : self::str( $pattern ) );
		}
		$subject = $pattern->subject( $source );
		$found   = $pattern->matchAt( $subject, 0, $pattern->sticky );
		return null === $found ? -1 : $pattern->position( $subject, $found[0] );
	}

	private static function code_point_at( string $source, mixed $position ): int|JsUndefined {
		$at    = self::toInteger( self::toNumber( $position ) );
		$units = self::ascii( $source ) ? null : self::units( $source );
		if ( $at < 0 || $at >= ( null === $units ? strlen( $source ) : intdiv( strlen( $units ), 2 ) ) ) {
			return JsUndefined::Value;
		}
		if ( null === $units ) {
			return ord( $source[ (int) $at ] );
		}
		$pair  = array_values( unpack( 'v*', substr( $units, 2 * (int) $at, 4 ) ) );
		$whole = isset( $pair[1] ) && 0xD800 === ( $pair[0] & 0xFC00 ) && 0xDC00 === ( $pair[1] & 0xFC00 );
		return $whole ? 0x10000 + ( ( $pair[0] & 0x3FF ) << 10 ) + ( $pair[1] & 0x3FF ) : $pair[0];
	}

	/**
	 * The first `$count` significant digits of a finite number that isn't negative, a tie rounded up,
	 * and the power of ten of the first one.
	 *
	 * @return array{string, int}
	 */
	private static function significant_digits( float $number, int $count ): array {
		if ( 0.0 === $number ) {
			return array( str_repeat( '0', $count ), 0 );
		}
		[$whole, $fraction] = self::exactDecimal( $number );
		$zeros              = strspn( $whole . $fraction, '0' );
		$power              = strlen( $whole ) - 1 - $zeros;
		$digits             = str_pad( substr( $whole . $fraction, $zeros ), $count + 1, '0' );
		$kept               = substr( $digits, 0, $count );
		if ( $digits[ $count ] >= '5' ) {
			$kept = self::incrementDecimal( $kept );
			if ( strlen( $kept ) > $count ) {
				$kept = substr( $kept, 0, $count );
				++$power;
			}
		}
		return array( $kept, $power );
	}

	private static function exponential( string $digits, int $power ): string {
		return $digits[0] . ( strlen( $digits ) > 1 ? '.' . substr( $digits, 1 ) : '' ) . 'e' . ( $power < 0 ? '-' : '+' ) . abs( $power );
	}

	private static function to_exponential( int|float $number, mixed $digits ): string {
		$count  = self::toInteger( self::toNumber( $digits ) );
		$number = (float) $number;
		if ( ! is_finite( $number ) ) {
			return self::numStr( $number );
		}
		if ( $count < 0 || $count > 100 ) {
			throw new JsError( 'toExponential() argument must be between 0 and 100', 'RangeError' );
		}
		$sign = $number < 0 ? '-' : '';
		if ( JsUndefined::Value === $digits && 0.0 !== $number ) {
			[$shortest, $point] = self::shortestDigits( abs( $number ) );
			return $sign . self::exponential( $shortest, $point - 1 );
		}
		return $sign . self::exponential( ...self::significant_digits( abs( $number ), (int) $count + 1 ) );
	}

	private static function to_precision( int|float $number, mixed $precision ): string {
		if ( JsUndefined::Value === $precision ) {
			return self::numStr( $number );
		}
		$count  = self::toInteger( self::toNumber( $precision ) );
		$number = (float) $number;
		if ( ! is_finite( $number ) ) {
			return self::numStr( $number );
		}
		if ( $count < 1 || $count > 100 ) {
			throw new JsError( 'toPrecision() argument must be between 1 and 100', 'RangeError' );
		}
		$count            = (int) $count;
		$sign             = $number < 0 ? '-' : '';
		[$digits, $power] = self::significant_digits( abs( $number ), $count );
		return $sign . match ( true ) {
			$power < -6 || $power >= $count => self::exponential( $digits, $power ),
			$power === $count - 1 => $digits, // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Reads as the rule does.
			$power >= 0 => substr( $digits, 0, $power + 1 ) . '.' . substr( $digits, $power + 1 ),
			default => '0.' . str_repeat( '0', -$power - 1 ) . $digits,
		};
	}

	/** `number.toString( radix )` for a number that isn't a safe integer, with the digits V8 writes (DoubleToRadixCString). */
	private static function radix_digits( float $number, int $radix ): string {
		if ( ! is_finite( $number ) ) {
			return self::numStr( $number );
		}
		$chars    = '0123456789abcdefghijklmnopqrstuvwxyz';
		$sign     = $number < 0 ? '-' : '';
		$number   = abs( $number );
		$whole    = floor( $number );
		$fraction = $number - $whole;
		// Half the distance to the next number: digits below it say nothing.
		$next  = unpack( 'E', pack( 'J', unpack( 'J', pack( 'E', $number ) )[1] + 1 ) )[1];
		$delta = max( 4.9E-324, 0.5 * ( $next - $number ) );
		$after = array();
		while ( $fraction >= $delta ) {
			$fraction *= $radix;
			$delta    *= $radix;
			$digit     = (int) $fraction;
			$after[]   = $digit;
			$fraction -= $digit;
			if ( ( $fraction > 0.5 || ( 0.5 === $fraction && 1 === $digit % 2 ) ) && $fraction + $delta > 1 ) {
				while ( array() !== $after && end( $after ) === $radix - 1 ) {
					array_pop( $after ); }
				if ( array() === $after ) {
					$whole += 1;
				} else {
					++$after[ count( $after ) - 1 ]; }
				break;
			}
		}
		$before = '';
		while ( $whole / $radix >= 9007199254740992 ) {
			$whole /= $radix;
			$before = '0' . $before;
		}
		do {
			$digit  = fmod( $whole, $radix );
			$before = $chars[ (int) $digit ] . $before;
			$whole  = ( $whole - $digit ) / $radix;
		} while ( $whole > 0 );
		return $sign . $before . ( array() === $after ? '' : '.' . implode( '', array_map( static fn ( int $digit ): string => $chars[ $digit ], $after ) ) );
	}

	private static function reduce_right( JsArray $source, \Closure $callback, mixed ...$initial ): mixed {
		$at = count( $source->a ) - 1;
		if ( array() === $initial && $at < 0 ) {
			throw new JsError( 'Reduce of empty array with no initial value', 'TypeError' );
		}
		$total = array() === $initial ? $source->a[ $at-- ] : $initial[0];
		for ( ; $at >= 0; $at-- ) {
			if ( array_key_exists( $at, $source->a ) ) {
				$total = $callback( $total, $source->a[ $at ], $at, $source ); }
		}
		return $total;
	}

	private static function to_spliced( JsArray $source, array $args ): JsArray {
		$length = count( $source->a );
		$start  = array() === $args ? 0 : self::relIndex( self::toNumber( $args[0] ), $length );
		$count  = match ( count( $args ) ) {
			0 => 0,
			1 => $length - $start,
			default => self::clampIndex( self::toNumber( $args[1] ), $length - $start ),
		};
		// Turning an argument into a number can change the list. What it lost is undefined in the copy.
		$items = self::first_items( $source, $length );
		array_splice( $items, $start, $count, array_slice( $args, 2 ) );
		return new JsArray( $items );
	}

	/** The items a list has now at its first `$length` places. */
	private static function first_items( JsArray $source, int $length ): array {
		return array_pad( array_slice( $source->a, 0, $length ), $length, JsUndefined::Value );
	}

	/** `list.with( index, value )`, whose index can change the list as it becomes a number. */
	private static function with_item( JsArray $source, mixed $index, mixed $value ): JsArray {
		$length = count( $source->a );
		$index  = self::toNumber( $index );
		return self::with( new JsArray( self::first_items( $source, $length ) ), $index, $value );
	}

	private static function copy_within( JsArray $source, mixed $target, mixed $start, mixed $end ): JsArray {
		$length = count( $source->a );
		$to     = self::relIndex( self::toNumber( $target ), $length );
		$from   = self::relIndex( self::toNumber( $start ), $length );
		$until  = JsUndefined::Value === $end ? $length : self::relIndex( self::toNumber( $end ), $length );
		$count  = min( $until - $from, $length - $to );
		if ( $count <= 0 ) {
			return $source;
		}
		self::writable( $source );
		if ( count( $source->a ) < $length ) {
			throw new JsError( 'copyWithin cannot create a sparse array after coercion', 'TypeError' );
		}
		foreach ( array_slice( $source->a, $from, $count ) as $offset => $value ) {
			$source->a[ $to + $offset ] = $value; }
		return $source;
	}

	/**
	 * What the Set methods read from their argument, in the order JavaScript reads it: its size,
	 * whether it has a value, and its keys.
	 *
	 * @return array{int|float, \Closure, \Closure}
	 */
	private static function set_record( mixed $other, string $method ): array {
		if ( $other instanceof JsSet || $other instanceof JsMap ) {
			return array( $other->size(), $other->has( ... ), $other instanceof JsSet ? $other->iterate( ... ) : $other->keysIterator( ... ) );
		}
		if ( ! self::is_object_value( $other ) ) {
			throw new JsError( "Set.prototype.$method argument must be an object", 'TypeError' );
		}
		$size = self::toNumber( self::dynamicGet( $other, 'size' ) );
		if ( is_nan( (float) $size ) ) {
			throw new JsError( 'The .size property is NaN', 'TypeError' );
		}
		$size = self::toInteger( $size );
		if ( $size < 0 ) {
			throw new JsError( "'" . self::numStr( $size ) . "' is an invalid size", 'RangeError' );
		}
		$has  = self::callback( self::dynamicGet( $other, 'has' ) );
		$keys = self::callback( self::dynamicGet( $other, 'keys' ) );
		return array(
			$size,
			static fn ( mixed $value ): bool => self::truthy( self::dynamicInvoke( $has, $other, new JsArray( array( $value ) ) ) ),
			static fn (): \Generator => self::set_record_keys( self::dynamicInvoke( $keys, $other, new JsArray() ) ),
		);
	}

	/** Leaving the loop early closes the iterator. */
	private static function set_record_keys( mixed $iterator ): \Generator {
		if ( ! self::is_object_value( $iterator ) ) {
			throw new JsError( 'Result of the keys method is not an object', 'TypeError' );
		}
		$next  = self::dynamicGet( $iterator, 'next' );
		$given = false;
		try {
			while ( true ) {
				$given = false;
				$step  = self::dynamicInvoke( $next, $iterator, new JsArray() );
				if ( ! self::is_object_value( $step ) ) {
					throw new JsError( 'Iterator result ' . self::thrownDescription( $step ) . ' is not an object', 'TypeError' );
				}
				if ( self::truthy( self::dynamicGet( $step, 'done' ) ) ) {
					return;
				}
				$value = self::dynamicGet( $step, 'value' );
				$given = true;
				yield $value;
			}
		} finally {
			if ( $given ) {
				$return = self::dynamicGet( $iterator, 'return' );
				if ( ! self::isNullish( $return ) ) {
					self::dynamicInvoke( $return, $iterator, new JsArray() ); }
			}
		}
	}

	private static function set_method( JsSet $set, string $method, mixed $other ): JsSet|bool {
		[$size, $has, $keys] = self::set_record( $other, $method );
		$smaller             = $set->size() <= $size;
		if ( 'isSubsetOf' === $method && ! $smaller || 'isSupersetOf' === $method && $set->size() < $size ) {
			return false;
		}
		if ( 'isSubsetOf' === $method || 'isDisjointFrom' === $method && $smaller ) {
			foreach ( $set->iterate() as $value ) {
				if ( $has( $value ) !== ( 'isSubsetOf' === $method ) ) {
					return false; }
			}
			return true;
		}
		if ( 'isSupersetOf' === $method || 'isDisjointFrom' === $method ) {
			foreach ( $keys() as $value ) {
				if ( $set->has( $value ) !== ( 'isSupersetOf' === $method ) ) {
					return false; }
			}
			return true;
		}
		$made = new JsSet();
		if ( 'intersection' === $method ) {
			foreach ( $smaller ? $set->iterate() : $keys() as $value ) {
				if ( $smaller ? $has( $value ) : $set->has( $value ) ) {
					$made->add( $value ); }
			}
			return $made;
		}
		foreach ( $set->values() as $value ) {
			$made->add( $value ); }
		if ( 'difference' === $method && $smaller ) {
			foreach ( $set->iterate() as $value ) {
				if ( $has( $value ) ) {
					$made->delete( $value ); }
			}
			return $made;
		}
		foreach ( $keys() as $value ) {
			if ( 'union' === $method || 'symmetricDifference' === $method && ! $set->has( $value ) ) {
				$made->add( $value );
			} else {
				$made->delete( $value ); }
		}
		return $made;
	}

	/** `Object.groupBy` and `Map.groupBy`. */
	private static function group_by( string $owner, mixed $items, mixed $callback ): JsObject|JsMap {
		if ( self::isNullish( $items ) ) {
			throw new JsError( "$owner.groupBy called on null or undefined", 'TypeError' );
		}
		$callback = self::callback( $callback );
		$groups   = new JsMap();
		$at       = 0;
		foreach ( self::dynamicIterator( $items ) as $item ) {
			$key = $callback( $item, $at++ );
			if ( 'Object' === $owner && ! $key instanceof JsSymbol ) {
				$key = self::key( $key ); }
			if ( ! $groups->has( $key ) ) {
				$groups->set( $key, new JsArray() ); }
			$groups->get( $key )->a[] = $item;
		}
		if ( 'Map' === $owner ) {
			return $groups;
		}
		$made = new JsObject( array(), null, true );
		foreach ( $groups->entries() as [$key, $group] ) {
			if ( $key instanceof JsSymbol ) {
				$made->define_symbol( $key, $group );
			} else {
				$made->p[ $key ] = $group; }
		}
		return $made;
	}

	private static function array_from_async( mixed $source, mixed $mapper, mixed $receiver ): JsPromise {
		return JsJobs::async(
			static function () use ( $source, $mapper, $receiver ): JsArray {
				$callback = JsUndefined::Value === $mapper ? null : self::callback( $mapper, $receiver );
				self::requirePresent( $source );
				$mapped = static fn ( mixed $value, int $at ): mixed => null === $callback ? $value : JsJobs::await( $callback( $value, $at ) );
				$made   = new JsArray();
				if ( ! self::has_native_iterator( $source ) && null === JsIter::wellKnownMethod( $source, 'asyncIterator' ) && null === JsIter::wellKnownMethod( $source, 'iterator' ) ) {
					$length = self::array_from_length( self::toNumber( self::dynamicGet( $source, 'length' ) ) );
					for ( $at = 0; $at < $length; $at++ ) {
						$made->a[] = $mapped( JsJobs::await( self::dynamicGet( $source, (string) $at ) ), $at ); }
					return $made;
				}
				$iterator = JsIter::openAsync( $source );
				try {
					for ( $at = 0; $iterator->step(); $at++ ) {
						$made->a[] = $mapped( $iterator->value, $at ); }
				} catch ( \Throwable $error ) {
					$iterator->abrupt();
					throw $error;
				}
				return $made;
			}
		);
	}

	/** Own keys as `Reflect.ownKeys` lists them: text first, then symbols. */
	private static function own_property_keys( mixed $target ): JsArray {
		if ( $target instanceof JsPrototype ) {
			throw new JsError( 'Reflect.ownKeys on a prototype is not supported', 'TypeError' ); }
		if ( $target instanceof JsObject ) {
			$keys = array_map( 'strval', self::ownKeys( $target->hidden + $target->p ) );
			foreach ( $target->symbols as [$symbol] ) {
				$keys[] = $symbol; }
			return new JsArray( $keys );
		}
		if ( $target instanceof JsError ) {
			return $target->own_keys( false );
		}
		if ( $target instanceof JsArray ) {
			$keys   = array_map( 'strval', array_keys( $target->a ) );
			$keys[] = 'length';
			foreach ( $target->p as $key => $_ ) {
				$keys[] = (string) $key;
			}
			return new JsArray( $keys );
		}
		throw new JsError( 'Reflect.ownKeys needs an object', 'TypeError' );
	}

	private static function own_property_names( mixed $value ): JsArray {
		if ( self::isNullish( $value ) ) {
			throw new JsError( 'Cannot convert undefined or null to object', 'TypeError' );
		}
		if ( is_string( $value ) ) {
			return new JsArray( array( ...self::dynamicKeys( $value )->a, 'length' ) );
		}
		if ( ! self::is_object_value( $value ) ) {
			return new JsArray();
		}
		return new JsArray( array_values( array_filter( self::own_property_keys( $value )->a, 'is_string' ) ) );
	}

	private static function bind( \Closure|JsClass|JsConstructor $target, mixed $receiver, array $first ): \Closure {
		$function                 = static fn ( ...$later ) => self::dynamicInvoke( $target, $receiver, new JsArray( array_merge( $first, $later ) ) );
		self::$bound            ??= new \WeakMap();
		self::$bound[ $function ] = array( $target, $first );
		return $function;
	}

	/** A compiled function whose PHP parameters are only `...$args`, with the length it has in JavaScript. */
	public static function with_length( \Closure $callback, int $length ): \Closure {
		self::$function_lengths            ??= new \WeakMap();
		self::$function_lengths[ $callback ] = $length;
		return $callback;
	}

	private static function function_length( \Closure $callback ): int {
		if ( isset( self::$bound[ $callback ] ) ) {
			[$target, $first] = self::$bound[ $callback ];
			return max( 0, self::toInteger( self::toNumber( self::dynamicGet( $target, 'length' ) ) ) - count( $first ) );
		}
		$method = self::$receiver_methods[ $callback ] ?? $callback;
		if ( isset( self::$function_lengths[ $method ] ) ) {
			return self::$function_lengths[ $method ];
		}
		$reflection = new \ReflectionFunction( $method );
		if ( in_array( $reflection->getClosureScopeClass()?->name, array( JsJobs::class, JsGenerator::class, JsAsyncGenerator::class ), true ) ) {
			// asyncFunction() and the generators' function() keep the compiled function they start.
			$body = $reflection->getClosureUsedVariables()['body'] ?? null;
			if ( $body instanceof \Closure ) {
				return self::parameter_count( $body, $method !== $callback );
			}
		}
		// Compiled functions belong to no class; the runtime's own function values do.
		if ( null !== $reflection->getClosureScopeClass() || $reflection->isInternal() ) {
			throw new JsError( 'The length of a built-in function is not supported', 'TypeError' );
		}
		return self::parameter_count( $method, $method !== $callback );
	}

	/** The parameters before the first one with a default or the rest. `$receiver`: the first PHP parameter is `this`. */
	public static function parameter_count( \Closure $callback, bool $receiver ): int {
		$count = 0;
		foreach ( array_slice( ( new \ReflectionFunction( $callback ) )->getParameters(), $receiver ? 1 : 0 ) as $parameter ) {
			if ( $parameter->isVariadic()
				|| $parameter->isDefaultValueAvailable() && str_ends_with( (string) $parameter->getDefaultValueConstantName(), '::OMITTED' ) ) {
				break;
			}
			++$count;
		}
		return $count;
	}

	/** `JSON.stringify( value, names )`: objects at every depth give only those properties, in that order. */
	private static function json_picked( mixed $value, JsArray $names, int|float|string|null $space ): ?string {
		$only = array();
		foreach ( $names->a as $name ) {
			if ( is_string( $name ) || is_int( $name ) || is_float( $name ) ) {
				$only[ 'k' . self::str( $name ) ] = self::str( $name ); }
		}
		$gap = is_string( $space ) ? self::slice( $space, 0, 10 ) : str_repeat( ' ', (int) min( 10, max( 0, self::toInteger( $space ?? 0 ) ) ) );
		return self::json_picked_value( $value, '', array_values( $only ), $gap, '', new \SplObjectStorage() );
	}

	/** @param list<string> $only */
	private static function json_picked_value( mixed $value, string $key, array $only, string $gap, string $indent, \SplObjectStorage $open ): ?string {
		$value = $value instanceof JsObject && ( $value->p['toJSON'] ?? null ) instanceof \Closure
			? self::dynamicMethod( $value, 'toJSON' )( $key )
			: self::jsonClassValue( $value, $key );
		if ( ! self::is_object_value( $value ) || 'function' === self::typeOf( $value ) || $value instanceof JsDate || $value instanceof JsUrl ) {
			return self::jsonStringify( $value );
		}
		if ( $value instanceof JsTypedArray && $value->node_buffer ) {
			throw new JsError( 'JSON.stringify with a list of names is not supported for a Buffer', 'TypeError' );
		}
		if ( $open->offsetExists( $value ) ) {
			throw new JsError( 'Converting circular structure to JSON', 'TypeError' );
		}
		$open->offsetSet( $value );
		$inner = $indent . $gap;
		$parts = array();
		if ( $value instanceof JsArray ) {
			foreach ( $value->a as $at => $item ) {
				$parts[] = self::json_picked_value( $item, (string) $at, $only, $gap, $inner, $open ) ?? 'null'; }
		} else {
			foreach ( $only as $name ) {
				$text = self::json_picked_value( self::dynamicGet( $value, $name ), $name, $only, $gap, $inner, $open );
				if ( null !== $text ) {
					$parts[] = self::jsonStringify( $name ) . ( '' === $gap ? ':' : ': ' ) . $text; }
			}
		}
		$open->offsetUnset( $value );
		[$start, $end] = $value instanceof JsArray ? array( '[', ']' ) : array( '{', '}' );
		if ( '' === $gap || array() === $parts ) {
			return $start . implode( ',', $parts ) . $end;
		}
		return $start . "\n" . $inner . implode( ",\n" . $inner, $parts ) . "\n" . $indent . $end;
	}

	/**
	 * `JSON.parse( text, reviver )`: the reviver sees the innermost values first, and can change what holds them, so
	 * each value is read when its turn comes. An item it answers `undefined` for would leave a hole in its list.
	 */
	private static function json_revived( JsObject|JsArray $holder, string $key, \Closure $reviver ): mixed {
		$value = self::dynamicGet( $holder, $key );
		if ( $value instanceof JsArray || $value instanceof JsObject ) {
			$names = $value instanceof JsArray ? array_keys( $value->a ) : self::ownKeys( $value->p );
			foreach ( $names as $name ) {
				self::revive_into( $value, $name, self::json_revived( $value, (string) $name, $reviver ) );
			}
		} elseif ( self::is_object_value( $value ) && array() !== self::dynamicKeys( $value )->a ) {
			throw new JsError( 'A JSON.parse reviver put a value in place that SpacePress can\'t go through', 'TypeError' );
		}
		return self::dynamicInvoke( $reviver, $holder, new JsArray( array( $key, $value ) ) );
	}

	/** Refuses a reviver that asks for the source text, JavaScript's third argument, which isn't kept here. */
	private static function takes_two( \Closure $reviver ): bool {
		if ( isset( self::$bound[ $reviver ] ) || self::function_length( $reviver ) < 3 ) {
			return true;
		}
		throw new JsError( 'A JSON.parse reviver gets a name and a value here, and not the source text', 'TypeError' );
	}

	/** Puts what the reviver answered in place. JavaScript leaves what is frozen or has a getter as it is, and says nothing. */
	private static function revive_into( JsObject|JsArray $holder, int|string $name, mixed $made ): void {
		if ( $holder instanceof JsArray ) {
			if ( $holder->frozen ) {
				return; }
			$length = count( $holder->a );
			if ( JsUndefined::Value === $made ? $name < $length : $name > $length ) {
				throw new JsError( 'This JSON.parse reviver leaves a hole in a list, and SpacePress lists have none. Answer null, or filter the list afterwards', 'RangeError' );
			}
			if ( JsUndefined::Value !== $made ) {
				$holder->a[ $name ] = $made; }
			return;
		}
		if ( $holder->is_frozen() || is_array( $holder->hidden[ $name ] ?? null ) ) {
			return; }
		unset( $holder->hidden[ $name ] );
		if ( JsUndefined::Value === $made ) {
			unset( $holder->p[ $name ] );
		} else {
			$holder->p[ $name ] = $made; }
	}
}
