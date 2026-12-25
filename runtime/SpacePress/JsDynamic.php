<?php
declare(strict_types=1);
namespace SpacePress;

/** Checked operations for imported JavaScript; authored TypeScript keeps its static contracts. */
trait JsDynamic {

	private static ?\WeakMap $function_properties = null;
	/** The compiled method behind each function value {@see receiverFunction()} makes. */
	private static ?\WeakMap $receiver_methods = null;

	/** The function behind each bound one, and the arguments given with it. */
	private static ?\WeakMap $bound = null;
	/** The `length` of functions whose PHP parameters don't show it. */
	private static ?\WeakMap $function_lengths = null;
	/** Methods that Node 22 doesn't have either: code that asks whether they are there goes on without. */
	private const NEWER = array( 'map.getOrInsert', 'map.getOrInsertComputed', 'date.toTemporalInstant' );

	public static function set_function_properties( \Closure $callback, array $properties ): void {
		self::$function_properties            ??= new \WeakMap();
		self::$function_properties[ $callback ] = $properties;
	}

	private static array $dynamicNamespaces          = array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	private static array $dynamicMethods             = array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	private static ?\WeakMap $dynamicMethodReceivers = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	public static function dynamicNamespace( string $name ): JsNamespace { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( 'Math' !== $name && 'AbortSignal' !== $name && 'Intl' !== $name ) {
			throw new JsError( 'Unsupported JavaScript namespace ' . $name, 'TypeError' ); }
		return self::$dynamicNamespaces[ $name ] ??= new JsNamespace( $name ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	private static function dynamicMethodValue( mixed $receiver, string $name ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( $receiver instanceof JsPromise || $receiver instanceof JsGenerator || $receiver instanceof JsAsyncGenerator ) {
			$methods = $receiver instanceof JsPromise ? array( 'then', 'catch', 'finally' ) : array( 'next', 'return', 'throw' );
			if ( ! in_array( $name, $methods, true ) ) {
				return JsUndefined::Value; }
			return static fn ( ...$args ) => $receiver->call( $name, $args );
		}
		if ( $receiver instanceof JsObject && ( $receiver->class?->hasMethod( $name ) ?? false ) ) {
			return $receiver->class->methodValue( $name, false );
		}
		if ( $receiver instanceof JsClass && $receiver->hasStaticMethod( $name ) ) {
			return $receiver->methodValue( $name, true );
		}
		if ( $receiver instanceof JsObject && $receiver->nullPrototype ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			return JsUndefined::Value; }
		$owner = match ( true ) {
			$receiver instanceof JsNamespace => $receiver->name,
			$receiver instanceof JsArray => 'Array', is_string( $receiver ) => 'String',
			$receiver instanceof RegExp => 'RegExp', $receiver instanceof JsDate => 'Date',
			$receiver instanceof JsError => 'Error',
			$receiver instanceof JsSet => 'Set', $receiver instanceof JsMap => 'Map', $receiver instanceof JsIterator => 'Iterator',
			$receiver instanceof JsAbortSignal => 'AbortSignal', $receiver instanceof JsAbortController => 'AbortController',
			$receiver instanceof JsUrl => 'URL', $receiver instanceof JsUrlSearchParams => 'URLSearchParams',
			$receiver instanceof JsWeakMap => 'WeakMap', $receiver instanceof JsWeakSet => 'WeakSet',
			$receiver instanceof JsSymbol => 'Symbol',
			$receiver instanceof \Closure => 'Function', is_bool( $receiver ) => 'Boolean',
			is_int( $receiver ), is_float( $receiver ) => 'Number', $receiver instanceof JsBigInt => 'BigInt',
			default => 'Object',
		};
		if ( $receiver instanceof \Closure ) {
			if ( isset( self::$function_properties[ $receiver ] ) && array_key_exists( $name, self::$function_properties[ $receiver ] ) ) {
				return self::$function_properties[ $receiver ][ $name ];
			}
			if ( 'length' === $name ) {
				return self::function_length( $receiver );
			}
			if ( in_array( $name, array( 'name', 'prototype', 'arguments', 'caller' ), true ) ) {
				throw new JsError( 'Function metadata is not supported', 'TypeError' );
			}
		}
		if ( 'valueOf' === $name && ! in_array( $owner, array( 'Number', 'String', 'Boolean', 'Date', 'BigInt' ), true )
			|| 'toString' === $name && in_array( $owner, array( 'Math', 'AbortSignal', 'Set', 'Map', 'WeakMap', 'WeakSet' ), true ) ) {
			$owner = 'Object'; }
		// Namespaces (Math, AbortSignal) expose static functions; inherited Object methods stay shared.
		$static  = $receiver instanceof JsNamespace && 'Object' !== $owner;
		$surface = $static ? $owner : match ( $owner ) {
			'RegExp' => 'regex', default => strtolower( $owner ) };
		if ( $receiver instanceof JsIterator && 'return' === $name && ! $receiver->has_return() || in_array( "$surface.$name", self::NEWER, true ) ) {
			return JsUndefined::Value; }
		if ( ! Builtins::has( $surface, $name ) && ! in_array( $name, array( 'toString', 'valueOf' ), true ) ) {
			if ( Builtins::has( 'object', $name ) ) {
				throw new JsError( 'Unsupported inherited method ' . $name, 'TypeError' ); }
			return JsUndefined::Value;
		}
		return self::builtin_method_value( $owner, $name, $static );
	}

	public static function builtin_method_value( string $owner, string $name, bool $is_static = false ): \Closure {
		$key = ( $is_static ? 'static:' : '' ) . $owner . ':' . $name;
		if ( ! isset( self::$dynamicMethods[ $key ] ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			$invoke = match ( true ) {
				'Array' === $owner && 'slice' === $name => self::dynamicBorrowedSlice( ... ),
				$is_static && Builtins::has( $owner, $name ) => static fn ( $thisArg, JsArray $args ) => self::dynamicStaticCall( $owner, $name, $args ), // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				default => static fn ( $thisArg, JsArray $args ) => self::dynamicBorrowedMethod( $owner, $thisArg, $name, $args ), // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			};
			$function                     = self::invokerFunction( $invoke );
			$length                       = BuiltinLengths::of( $key );
			self::$dynamicMethods[ $key ] = null === $length ? $function : self::with_length( $function, $length ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
		return self::$dynamicMethods[ $key ]; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	private static function dynamicBorrowedMethod( string $owner, mixed $receiver, string $name, JsArray $args ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( 'Object' === $owner && 'toString' === $name ) {
			return self::dynamicObjectTag( $receiver ); }
		if ( 'Object' === $owner && 'valueOf' === $name ) {
			self::requirePresent( $receiver );
			if ( ! is_object( $receiver ) ) {
				throw new JsError( 'Object valueOf boxing is not supported', 'TypeError' ); }
			return $receiver;
		}
		$compatible = match ( $owner ) {
			'Array' => $receiver instanceof JsArray, 'String' => is_string( $receiver ),
			'Number' => is_int( $receiver ) || is_float( $receiver ), 'Boolean' => is_bool( $receiver ),
			'BigInt' => $receiver instanceof JsBigInt,
			'RegExp' => $receiver instanceof RegExp, 'Date' => $receiver instanceof JsDate,
			'Error' => $receiver instanceof JsError,
			'Set' => $receiver instanceof JsSet, 'Map' => $receiver instanceof JsMap, 'Iterator' => $receiver instanceof JsIterator,
			'AbortSignal' => $receiver instanceof JsAbortSignal, 'AbortController' => $receiver instanceof JsAbortController,
			'URL' => $receiver instanceof JsUrl, 'URLSearchParams' => $receiver instanceof JsUrlSearchParams,
			'WeakMap' => $receiver instanceof JsWeakMap, 'WeakSet' => $receiver instanceof JsWeakSet,
			'Symbol' => $receiver instanceof JsSymbol,
			'Function' => $receiver instanceof \Closure,
			'Object' => $receiver instanceof JsObject || in_array( $name, array( 'hasOwnProperty', 'propertyIsEnumerable' ), true ),
			default => false,
		};
		if ( ! $compatible ) {
			throw new JsError( 'Borrowing methods across builtin families is not supported', 'TypeError' ); }
		return self::dynamicCallMethod( $receiver, $name, $args, true );
	}

	/** Array.prototype.slice borrowed by dense arrays or ordinary arguments. */
	private static function dynamicBorrowedSlice( mixed $receiver, JsArray $args ): JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		self::requirePresent( $receiver );
		if ( ! $receiver instanceof JsArray && ! $receiver instanceof JsArguments ) {
			throw new JsError( 'Borrowed Array.slice supports arrays and arguments only', 'TypeError' );
		}
		$length = $receiver instanceof JsArray ? count( $receiver->a )
			: (int) min( 9007199254740991, max( 0, self::toInteger( self::toNumber( $receiver->length ) ) ) );
		$start  = array_key_exists( 0, $args->a ) ? $args->a[0] : JsUndefined::Value;
		$end    = array_key_exists( 1, $args->a ) ? $args->a[1] : JsUndefined::Value;
		$from   = self::relIndex( self::toNumber( $start ), $length );
		$to     = JsUndefined::Value === $end ? $length : self::relIndex( self::toNumber( $end ), $length );
		$result = new JsArray();
		for ( $i = $from; $i < $to; $i++ ) {
			if ( ! array_key_exists( $i, $receiver->a ) ) {
				throw new JsError( 'Sparse borrowed Array.slice is not supported', 'TypeError' );
			}
			$result->a[] = self::dynamicGet( $receiver, (string) $i );
		}
		return $result;
	}

	public static function is_object_value( mixed $value ): bool {
		return is_object( $value ) && JsUndefined::Value !== $value && ! $value instanceof JsSymbol && ! $value instanceof JsBigInt;
	}

	public static function undefined(): JsUndefined {
		return JsUndefined::Value; }
	public static function isNullish( mixed $value ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return null === $value || JsUndefined::Value === $value; }

	/** The compiler uses this eager fallback only for literal values with no side effects. */
	public static function coalesce( mixed $value, mixed $fallback ): mixed {
		return self::isNullish( $value ) ? $fallback : $value;
	}
	public static function requirePresent( mixed $value ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( self::isNullish( $value ) ) {
			throw new JsError( 'Cannot read properties of null or undefined', 'TypeError' ); }
		return $value;
	}
	public static function arguments( array $values ): JsArguments {
		return new JsArguments( $values ); }

	public static function dynamicGet( mixed $value, mixed $key ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		// Typed array element reads are the hot path of byte algorithms (hashes, codecs).
		if ( is_int( $key ) && $value instanceof JsTypedArray ) {
			return $key >= 0 && $key < $value->length ? $value->at( $key ) : JsUndefined::Value; }
		if ( self::isNullish( $value ) ) {
			throw new JsError( 'Cannot read properties of null or undefined', 'TypeError' ); }
		if ( $key instanceof JsSymbol ) {
			return self::symbolGet( $value, $key ); }
		$key = self::key( $key );
		if ( $value instanceof JsSymbol ) {
			return 'description' === $key ? $value->description : self::dynamicMethodValue( $value, $key );
		}
		if ( $value instanceof JsObject ) {
			if ( '__proto__' === $key && ! $value->nullPrototype && ! array_key_exists( $key, $value->p ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				throw new JsError( 'Prototype access is not supported', 'TypeError' ); }
			if ( array_key_exists( $key, $value->p ) ) {
				return $value->p[ $key ]; }
			if ( array_key_exists( $key, $value->hidden ) ) {
				return self::hiddenValue( $value, $key ); }
			if ( 'constructor' === $key && null !== $value->class ) {
				return $value->class;
			}
			if ( null !== $value->class && ( $inherited = $value->class->readInherited( $value, $key, false ) ) !== JsClass::absent() ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
				return $inherited; }
			return self::dynamicMethodValue( $value, $key );
		}
		if ( $value instanceof JsPrototype ) {
			return self::prototypeGet( $value, $key ); }
		if ( $value instanceof JsClass && 'prototype' === $key ) {
			return $value->prototype(); }
		if ( $value instanceof JsClass ) {
			if ( $value->has( $key ) ) {
				return $value->get( $key );
			}
			if ( 'length' === $key && ! $value->hasStaticMethod( $key ) ) {
				return $value->length(); }
			return $value->hasStaticMethod( $key ) ? self::dynamicMethodValue( $value, $key ) : JsUndefined::Value;
		}
		if ( JsBinary::is( $value ) ) {
			return JsBinary::get( $value, $key ); }
		if ( $value instanceof JsConstructor ) {
			return JsBinary::constructorGet( $value, $key ); }
		if ( $value instanceof Node\Dispatch ) {
			return $value->read( $key );
		}
		if ( $value instanceof JsNamespace && 'AbortSignal' === $value->name ) {
			return in_array( $key, array( 'abort', 'any', 'timeout' ), true ) ? self::dynamicMethodValue( $value, $key ) : JsUndefined::Value;
		}
		if ( $value instanceof JsAbortSignal ) {
			return match ( $key ) {
				'aborted' => $value->aborted, 'reason' => $value->reason, 'onabort' => $value->onabort() ?? null, default => self::dynamicMethodValue( $value, $key ) };
		}
		if ( $value instanceof JsAbortController && 'signal' === $key ) {
			return $value->signal; }
		if ( $value instanceof JsReadableStream || $value instanceof JsWritableStream || $value instanceof JsTransformStream ) {
			return $value->get( $key ); }
		if ( $value instanceof FetchResponse ) {
			return match ( $key ) {
				'status' => $value->status,
				'statusText' => $value->statusText, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve existing FetchResponse property name.
				'ok' => $value->ok,
				'url' => $value->url,
				'redirected' => $value->redirected,
				'headers' => $value->headers,
				'body' => $value->body(),
				'bodyUsed' => $value->bodyUsed(),
				default => self::method_thunk( $value, $key, array( 'text', 'json', 'arrayBuffer', 'bytes', 'blob' ) ),
			};
		}
		if ( $value instanceof FetchHeaders ) {
			return self::method_thunk( $value, $key, array( 'get', 'has', 'set', 'append', 'delete', 'forEach', 'getSetCookie', 'keys', 'values', 'entries' ) );
		}
		if ( $value instanceof JsFormData ) {
			return self::method_thunk( $value, $key, array( 'append', 'set', 'delete', 'get', 'getAll', 'has', 'forEach', 'keys', 'values', 'entries' ) );
		}
		if ( $value instanceof JsNamespace && 'Intl' === $value->name ) {
			return in_array( $key, array( 'DateTimeFormat', 'NumberFormat', 'Collator', 'PluralRules' ), true )
				? JsConstructor::of( 'Intl.' . $key )
				: JsUndefined::Value;
		}
		if ( $value instanceof JsIntl ) {
			$prop = $value->get_property( $key );
			if ( JsUndefined::Value !== $prop ) {
				return $prop;
			}
			return self::dynamicMethodValue( $value, $key );
		}
		if ( $value instanceof JsNamespace && 'Math' === $value->name ) {
			return match ( $key ) {
				'PI'      => M_PI,
				'E'       => M_E,
				'LN2'     => M_LN2,
				'LN10'    => M_LN10,
				'LOG2E'   => M_LOG2E,
				'LOG10E'  => M_LOG10E,
				'SQRT1_2' => M_SQRT1_2,
				'SQRT2'   => M_SQRT2,
				'f16round' => JsUndefined::Value,
				default   => Builtins::has( 'Math', $key ) || in_array( $key, array( 'toString', 'valueOf' ), true )
					? self::dynamicMethodValue( $value, $key )
					: throw new JsError( 'Unsupported Math property ' . $key, 'TypeError' ),
			};
		}
		if ( $value instanceof JsError ) {
			return match ( $key ) {
				'name' => $value->jsName, 'message' => $value->getMessage(), 'errors' => $value->errors ?? JsUndefined::Value, 'stack' => SourceMap::format_error_stack( $value ), 'cause' => $value->cause, 'code' => $value->node_code ?? JsUndefined::Value, default => self::dynamicMethodValue( $value, $key ) }; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
		if ( $value instanceof JsArray || $value instanceof JsArguments ) {
			if ( $value instanceof JsArguments && 'callee' === $key ) {
				throw new JsError( 'Restricted arguments property', 'TypeError' ); }
			if ( 'length' === $key ) {
				return $value instanceof JsArguments ? $value->length : count( $value->a ); }
			if ( preg_match( '/^(?:0|[1-9][0-9]*)$/D', $key ) && (float) $key < 4294967295 ) {
				return array_key_exists( (int) $key, $value->a ) ? $value->a[ (int) $key ] : JsUndefined::Value;
			}
			return array_key_exists( $key, $value->p ) ? $value->p[ $key ] : self::dynamicMethodValue( $value, $key );
		}
		if ( is_string( $value ) ) {
			if ( 'length' === $key ) {
				return self::length( $value ); }
			if ( preg_match( '/^(?:0|[1-9][0-9]*)$/D', $key ) ) {
				return self::strIndex( $value, (float) $key ) ?? JsUndefined::Value; }
		}
		if ( $value instanceof RegExp ) {
			return match ( $key ) {
				'source' => $value->source, 'flags' => $value->flags, 'global' => $value->global,
				'ignoreCase' => str_contains( $value->flags, 'i' ), 'multiline' => str_contains( $value->flags, 'm' ),
				'unicode' => str_contains( $value->flags, 'u' ), 'dotAll' => str_contains( $value->flags, 's' ),
				'sticky' => $value->sticky, 'lastIndex' => $value->lastIndex, 'hasIndices', 'unicodeSets' => false, default => self::dynamicMethodValue( $value, $key ), // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			};
		}
		if ( 'size' === $key && ( $value instanceof JsSet || $value instanceof JsMap || $value instanceof JsUrlSearchParams ) ) {
			return $value->size();
		}
		if ( $value instanceof JsUrl && ( 'searchParams' === $key || in_array( $key, JsUrl::PROPERTIES, true ) ) ) {
			return $value->get( $key ); }
		return self::dynamicMethodValue( $value, $key );
	}

	/** A hidden own property; a lazy stack is formatted from the error's current name, message, and trace. */
	private static function hiddenValue( JsObject $value, string $key ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$hidden = $value->hidden[ $key ];
		if ( is_array( $hidden ) ) {
			return isset( $hidden['get'] ) ? self::dynamicInvoke( $hidden['get'], $value, new JsArray() ) : JsUndefined::Value;
		}
		if ( 'stack' === $key && $hidden instanceof \stdClass && isset( $hidden->trace ) && is_array( $hidden->trace ) ) {
			$hidden = $value->hidden['stack'] = SourceMap::format_trace_stack( self::str( $value ), $hidden->trace ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		}
		return $hidden;
	}

	/** A named optional property read; computed keys still need a lazy guard in compiled code. */
	public static function optionalDataGet( mixed $value, string $key ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return self::isNullish( $value ) ? JsUndefined::Value : self::dataGet( $value, $key );
	}

	public static function dataGet( mixed $value, mixed $key ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		// Compiled `$row->p['x'] ?? Js::dataGet( $row, 'x' )` comes here for every stored null.
		if ( $value instanceof JsObject && is_string( $key ) && array_key_exists( $key, $value->p ) ) {
			return $value->p[ $key ];
		}
		self::requirePresent( $value );
		$key = self::key( $key );
		if ( $value instanceof JsObject && ! $value->nullPrototype && ! array_key_exists( $key, $value->p ) && Builtins::has( 'object', $key ) // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			&& ( null === $value->class || $value->class->accessor( $key, false ) === null ) ) {
			throw new JsError( 'Inherited properties are not supported by typed data reads', 'TypeError' );
		}
		return self::dynamicGet( $value, $key );
	}

	public static function dynamicSet( mixed $target, mixed $key, mixed $value ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( is_int( $key ) && $target instanceof JsTypedArray ) {
			$number = self::toNumber( $value );
			if ( $key >= 0 && $key < $target->length ) {
				$target->put( $key, $number ); }
			return $value;
		}
		if ( self::isNullish( $target ) ) {
			throw new JsError( 'Cannot set properties of null or undefined', 'TypeError' ); }
		if ( $target instanceof JsPrototype ) {
			throw new JsError( null === $target->class ? 'Assigning to Object.prototype is not supported' : 'Assigning to a class prototype is not supported; use Object.defineProperty with a symbol key', 'TypeError' ); }
		if ( $key instanceof JsSymbol ) {
			if ( ! $target instanceof JsObject ) {
				throw new JsError( 'Symbol-keyed properties are only supported on plain objects', 'TypeError' ); }
			// An inherited read-only data property blocks the write (strict mode: TypeError).
			if ( ! $target->hasSymbol( $key ) && ( $target->class?->symbolReadOnly( $key ) ?? false ) ) {
				throw new JsError( 'Cannot assign to read only property ' . $key->descriptiveString(), 'TypeError' );
			}
			return $target->setSymbol( $key, $value );
		}
		$key = self::key( $key );
		if ( $target instanceof JsObject && array_key_exists( $key, $target->hidden ) ) {
			$target->require_writable();
			if ( is_array( $target->hidden[ $key ] ) ) {
				if ( ! isset( $target->hidden[ $key ]['set'] ) ) {
					throw new JsError( "Cannot set property $key of #<Object> which has only a getter", 'TypeError' ); }
				self::dynamicInvoke( $target->hidden[ $key ]['set'], $target, new JsArray( array( $value ) ) );
				return $value;
			}
			$target->hidden[ $key ] = $value;
			return $value;
		}
		if ( $target instanceof JsObject || $target instanceof JsClass ) {
			return self::set( $target, $key, $value );
		}
		if ( $target instanceof RegExp && 'lastIndex' === $key ) {
			$target->lastIndex = $value; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			return $value; }
		if ( $target instanceof JsAbortSignal && 'onabort' === $key ) {
			$target->setOnabort( $value );
			return $value; }
		if ( $target instanceof JsAbortSignal || $target instanceof JsAbortController ) {
			throw new JsError( 'Cannot assign to ' . $key . ' on an abort object', 'TypeError' ); }
		if ( $target instanceof JsUrl ) {
			$target->set( $key, $value );
			return $value; }
		if ( JsBinary::is( $target ) ) {
			return JsBinary::set( $target, $key, $value ); }
		if ( $target instanceof JsConstructor ) {
			throw new JsError( 'Cannot assign to ' . $key . ' on a built-in constructor in compiled code', 'TypeError' ); }
		if ( $target instanceof Node\Dispatch ) {
			throw new JsError( 'Cannot assign to ' . $key . ' on a built-in object in compiled code', 'TypeError' );
		}
		if ( $target instanceof JsArray ) {
			self::writable( $target ); }
		if ( $target instanceof JsArray || $target instanceof JsArguments ) {
			if ( '__proto__' === $key && ! array_key_exists( $key, $target->p ) ) {
				throw new JsError( 'Prototype mutation is not supported', 'TypeError' );
			}
			if ( 'length' === $key ) {
				if ( $target instanceof JsArguments ) {
					$target->length        = $value;
					$target->lengthDeleted = false; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
					return $value; }
				$length = self::toUint32( self::toNumber( $value ) );
				if ( (float) $length !== (float) self::toNumber( $value ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
					throw new JsError( 'Invalid array length', 'RangeError' ); }
				if ( $length > count( $target->a ) ) {
					throw new JsError( 'SpacePress arrays are dense: length cannot create holes', 'RangeError' ); }
				$target->a = array_slice( $target->a, 0, (int) $length );
				return $value;
			}
			if ( preg_match( '/^(?:0|[1-9][0-9]*)$/D', $key ) && (float) $key < 4294967295 ) {
				$index = (int) $key;
				if ( $target instanceof JsArray ) {
					return self::setAt( $target, $index, $value ); }
				$target->a[ $index ] = $value;
			} else {
				$target->p[ $key ] = $value; }
			return $value;
		}
		throw new JsError( 'Cannot create property on a primitive value', 'TypeError' );
	}

	/** Reading a symbol key: undefined when absent, unless an unmodeled inherited symbol could answer. */
	private static function symbolGet( mixed $value, JsSymbol $key ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$found = self::symbolLookup( $value, $key );
		return $found === JsClass::absent() ? JsUndefined::Value : $found; // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
	}

	/** A prototype's string-keyed method or data property. */
	private static function prototypeGet( JsPrototype $prototype, string $key ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$class = $prototype->class;
		if ( null === $class ) {
			return self::dynamicMethodValue( $prototype, $key ); }
		if ( 'constructor' === $key ) {
			return $class; }
		if ( $class->accessor( $key, false ) !== null ) {
			throw new JsError( 'Reading a class accessor through its prototype is not supported', 'TypeError' );
		}
		$inherited = $class->readInherited( $prototype, $key, false );
		if ( $inherited !== JsClass::absent() ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			return $inherited; }
		if ( Builtins::has( 'object', $key ) ) {
			throw new JsError( 'Unsupported inherited method ' . $key, 'TypeError' ); }
		return JsUndefined::Value;
	}

	/**
	 * Object literals with runtime keys or spreads: ['k', key, value] and ['s', source] in
	 * source order. Both define own data properties, so a '__proto__' key is ordinary data.
	 */
	public static function dynamicObject( array ...$parts ): JsObject { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$out = new JsObject();
		foreach ( $parts as $part ) {
			if ( 'k' === $part[0] ) {
				if ( $part[1] instanceof JsSymbol ) {
					$out->define_symbol( $part[1], $part[2] ); } else {
					$out->p[ self::key( $part[1] ) ] = $part[2]; }
					continue;
			}
			$source = $part[1];
			if ( self::isNullish( $source ) || is_bool( $source ) || is_int( $source ) || is_float( $source ) || $source instanceof JsSymbol ) {
				continue; }
			if ( is_string( $source ) ) {
				$ascii = self::ascii( $source );
				$units = $ascii ? $source : self::units( $source );
				for ( $index = 0, $length = $ascii ? strlen( $source ) : intdiv( strlen( $units ), 2 ); $index < $length; $index++ ) {
					$out->p[ $index ] = $ascii ? $source[ $index ] : self::unitSlice( $units, $index, $index + 1 ); }
				continue;
			}
			if ( $source instanceof JsObject ) {
				foreach ( self::ownKeys( $source->p ) as $key ) {
					$out->p[ $key ] = $source->p[ $key ]; }
				foreach ( $source->symbols as [$symbol, $value, $enumerable] ) {
					if ( $enumerable ) {
						$out->define_symbol( $symbol, $value ); }
				}
				continue;
			}
			if ( $source instanceof JsArray ) {
				foreach ( $source->a as $index => $item ) {
					$out->p[ $index ] = $item; }
				foreach ( self::ownKeys( $source->p ) as $key ) {
					$out->p[ $key ] = $source->p[ $key ]; }
				continue;
			}
			if ( $source instanceof JsArguments || $source instanceof \Closure ) {
				foreach ( self::dynamicKeys( $source )->a as $key ) {
					$out->p[ $key ] = self::dynamicGet( $source, $key ); }
				continue;
			}
			if ( $source instanceof JsSet || $source instanceof JsMap || $source instanceof JsWeakMap || $source instanceof JsWeakSet
				|| $source instanceof JsDate || $source instanceof RegExp || $source instanceof JsError ) {
				continue; }
			throw new JsError( 'Unsupported object spread source', 'TypeError' );
		}
		return $out;
	}

	/** `{ a, ...rest } = value` in imported JavaScript: the value's own enumerable keys except those named. */
	public static function dynamicRest( mixed $value, array $keys ): JsObject { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		self::requirePresent( $value );
		$skip = array_fill_keys( $keys, true );
		$out  = new JsObject();
		foreach ( self::dynamicKeys( $value )->a as $key ) {
			if ( ! isset( $skip[ $key ] ) ) {
				$out->p[ $key ] = self::dynamicGet( $value, $key ); }
		}
		return $out;
	}

	/**
	 * Object.defineProperty with a data descriptor. Symbol keys keep their attributes;
	 * string keys have no attribute model, so only an ordinary assignment-equivalent
	 * descriptor (writable, enumerable and configurable) is accepted for them.
	 */
	private static function dynamicDefineProperty( mixed $target, mixed $key, mixed $descriptor ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! is_object( $target ) || $target instanceof JsUndefined || $target instanceof JsSymbol ) {
			throw new JsError( 'Object.defineProperty called on non-object', 'TypeError' ); }
		$descriptor = self::read_descriptor( $descriptor );
		$flag       = static fn ( string $name ): bool => array_key_exists( $name, $descriptor->p ) && self::truthy( $descriptor->p[ $name ] );
		$accessor   = array_filter(
			array(
				'get' => $descriptor->p['get'] ?? null,
				'set' => $descriptor->p['set'] ?? null,
			),
			static fn ( mixed $part ): bool => ! self::isNullish( $part )
		);
		if ( array() !== $accessor ) {
			// Kept with the properties that nothing lists, so only one that isn't enumerable fits.
			if ( ! $target instanceof JsObject || $target->is_frozen() || $key instanceof JsSymbol || $flag( 'enumerable' ) || array_key_exists( 'value', $descriptor->p ) || array_key_exists( 'writable', $descriptor->p ) ) {
				throw new JsError( 'This accessor property descriptor is not supported', 'TypeError' );
			}
			foreach ( $accessor as $part ) {
				if ( ! $part instanceof \Closure ) {
					throw new JsError( 'Getter and setter must be functions', 'TypeError' ); }
			}
			$key = self::key( $key );
			unset( $target->p[ $key ] );
			$target->hidden[ $key ] = $accessor;
			return $target;
		}
		$value = array_key_exists( 'value', $descriptor->p ) ? $descriptor->p['value'] : JsUndefined::Value;
		// A class prototype takes symbol-keyed data (brands); its string members are its methods.
		if ( $target instanceof JsPrototype && null !== $target->class && $key instanceof JsSymbol ) {
			$target->class->defineSymbol( $key, $value, $flag( 'enumerable' ), $flag( 'writable' ), $flag( 'configurable' ) );
			return $target;
		}
		if ( ( $target instanceof JsArray && $target->frozen ) || ( $target instanceof JsObject && $target->is_frozen() ) ) {
			$key        = $key instanceof JsSymbol ? $key : self::key( $key );
			$enumerable = match ( true ) {
				$key instanceof JsSymbol => $target->symbols[ spl_object_id( $key ) ][2] ?? null,
				$target instanceof JsArray && 'length' === $key => false,
				self::hasOwn( $target, $key ) => true,
				$target instanceof JsObject && array_key_exists( $key, $target->hidden ) => false,
				default => null,
			};
			if ( null === $enumerable || $flag( 'writable' ) || $flag( 'configurable' ) || ( array_key_exists( 'enumerable', $descriptor->p ) && $flag( 'enumerable' ) !== $enumerable ) ) {
				throw new JsError( 'Cannot redefine property of a frozen object', 'TypeError' );
			}
			if ( array_key_exists( 'value', $descriptor->p ) ) {
				$current = self::dynamicGet( $target, $key );
				if ( ! self::sameValueZero( $current, $value ) || ( ( is_float( $current ) || is_float( $value ) ) && self::isNegZero( $current ) !== self::isNegZero( $value ) ) ) {
					throw new JsError( 'Cannot redefine property of a frozen object', 'TypeError' );
				}
			}
			return $target;
		}
		if ( ! $target instanceof JsObject ) {
			throw new JsError( 'Object.defineProperty is only supported on plain objects', 'TypeError' );
		}
		if ( $key instanceof JsSymbol ) {
			$id       = spl_object_id( $key );
			$existing = $target->symbols[ $id ] ?? null;
			if ( null !== $existing && ! $existing[4] ) {
				throw new JsError( 'Cannot redefine property: ' . $key->descriptiveString(), 'TypeError' ); }
			$target->symbols[ $id ] = array( $key, $value, $flag( 'enumerable' ), $flag( 'writable' ), $flag( 'configurable' ) );
			return $target;
		}
		if ( $flag( 'writable' ) && $flag( 'configurable' ) && ! $flag( 'enumerable' ) && ! array_key_exists( self::key( $key ), $target->p ) ) {
			$target->hidden[ self::key( $key ) ] = $value;
			return $target;
		}
		if ( ! $flag( 'writable' ) || ! $flag( 'enumerable' ) || ! $flag( 'configurable' ) ) {
			throw new JsError( 'Non-writable, non-enumerable or non-configurable string-keyed properties are not supported', 'TypeError' );
		}
		self::set( $target, self::key( $key ), $value );
		return $target;
	}

	public static function dynamicKeys( mixed $value ): JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( self::isNullish( $value ) ) {
			return new JsArray(); }
		if ( $value instanceof JsPrototype ) {
			throw new JsError( 'Enumerating a prototype is not supported', 'TypeError' ); }
		if ( $value instanceof JsObject ) {
			return new JsArray( array_map( 'strval', self::ownKeys( $value->p ) ) ); }
		if ( $value instanceof \Closure && isset( self::$function_properties[ $value ] ) ) {
			return new JsArray( array_map( 'strval', self::ownKeys( self::$function_properties[ $value ] ) ) );
		}
		// A class's enumerable own properties are its static fields (methods are non-enumerable).
		if ( $value instanceof JsClass ) {
			return new JsArray( array_map( 'strval', self::ownKeys( $value->statics->p ) ) ); }
		if ( $value instanceof JsArray || $value instanceof JsArguments ) {
			$properties = $value->a;
			foreach ( $value->p as $key => $item ) {
				$properties[ $key ] = $item; }
			return new JsArray( array_map( 'strval', self::ownKeys( $properties ) ) );
		}
		if ( is_string( $value ) ) {
			$length = self::length( $value );
			return new JsArray( 0 === $length ? array() : array_map( 'strval', range( 0, $length - 1 ) ) ); }
		if ( JsBinary::is( $value ) ) {
			return new JsArray( JsBinary::keys( $value ) ); }
		if ( $value instanceof Node\Module ) {
			return new JsArray( $value->keys() );
		}
		if ( $value instanceof JsConstructor || $value instanceof Node\Dispatch ) {
			return new JsArray(); }
		if ( $value instanceof JsError ) {
			return $value->own_keys( true );
		}
		if ( $value instanceof RegExp || $value instanceof JsSet || $value instanceof JsMap || $value instanceof JsIterator || $value instanceof JsAbortSignal || $value instanceof JsAbortController || $value instanceof JsTimeout || $value instanceof JsUrl || $value instanceof JsUrlSearchParams || $value instanceof JsFormData || $value instanceof FetchResponse || $value instanceof FetchHeaders || $value instanceof JsWeakMap || $value instanceof JsWeakSet || $value instanceof JsSymbol || $value instanceof JsBigInt || $value instanceof JsDate || $value instanceof JsIntl || $value instanceof JsNamespace || is_scalar( $value ) || $value instanceof \Closure ) {
			return new JsArray(); }
		throw new JsError( 'Unsupported object enumeration', 'TypeError' );
	}

	public static function dynamicForIn( mixed $value ): \Generator { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		// A class inherits its parent's static fields, which for-in visits after its own (and
		// Object.keys does not).
		if ( $value instanceof JsClass ) {
			$seen = array();
			for ( $class = $value; null !== $class; $class = $class->parent ) {
				foreach ( self::ownKeys( $class->statics->p ) as $key ) {
					$key = (string) $key;
					if ( isset( $seen[ $key ] ) ) {
						continue; }
					$seen[ $key ] = true;
					yield $key;
				}
			}
			return;
		}
		foreach ( self::dynamicKeys( $value )->a as $key ) {
			if ( ( $value instanceof JsArray || $value instanceof JsArguments )
				&& ! array_key_exists( $key, $value->a ) && ! array_key_exists( $key, $value->p ) ) {
				continue; }
			if ( $value instanceof JsObject && ! array_key_exists( $key, $value->p ) ) {
				continue; }
			yield $key;
		}
	}

	/** An array itself (read live by destructuring assignment), or any other iterable's values. */
	public static function dynamicIterableLive( mixed $value ): JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $value instanceof JsArray ? $value : self::dynamicIterable( $value );
	}

	/** The rest element of an array pattern: the elements from `$start`, read now. */
	public static function restFrom( JsArray $list, int $start ): JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.listFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		return new JsArray( array_slice( $list->a, $start ) );
	}

	public static function dynamicIterable( mixed $value ): JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return new JsArray( iterator_to_array( self::dynamicIterator( $value ), false ) );
	}

	/** Array-pattern destructuring of a JavaScript value: the first $count iterated values (all when null). */
	public static function destructure( mixed $value, ?int $count ): JsArray {
		if ( self::isNullish( $value ) ) {
			throw new JsError( 'Cannot destructure ' . self::str( $value ) . ' as it is not iterable', 'TypeError' ); }
		$out = new JsArray();
		if ( 0 === $count ) {
			JsIter::try_open_custom( $value )?->close();
			return $out; }
		foreach ( self::dynamicIterator( $value ) as $item ) {
			$out->a[] = $item;
			if ( null !== $count && count( $out->a ) >= $count ) {
				break; }
		}
		return $out;
	}

	public static function has_native_iterator( mixed $source ): bool {
		return $source instanceof JsArray || $source instanceof JsArguments || is_string( $source )
			|| $source instanceof JsSet || $source instanceof JsMap || $source instanceof JsIterator
			|| $source instanceof JsUrlSearchParams || $source instanceof JsFormData || $source instanceof FetchHeaders || $source instanceof JsTypedArray;
	}

	public static function dynamicIterator( mixed $value ): \Generator { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( $value instanceof JsArray ) {
			for ( $i = 0; $i < count( $value->a ); $i++ ) {
				yield $value->a[ $i ]; }
		} elseif ( $value instanceof JsArguments ) {
			for ( $i = 0; $i < max( 0, self::toInteger( self::toNumber( $value->length ) ) ); $i++ ) {
				yield self::dynamicGet( $value, (string) $i ); }
		} elseif ( is_string( $value ) ) {
			yield from self::from( $value )->a;
		} elseif ( $value instanceof JsSet ) {
			yield from $value->iterate();
		} elseif ( $value instanceof JsMap ) {
			yield from $value->entriesIterator();
		} elseif ( $value instanceof JsIterator ) {
			yield from $value->rest();
		} elseif ( $value instanceof JsUrlSearchParams || $value instanceof JsFormData ) {
			yield from $value->entriesIterator();
		} elseif ( $value instanceof FetchHeaders ) {
			yield from $value->entries_iterator();
		} elseif ( $value instanceof JsTypedArray ) {
			for ( $i = 0; $i < $value->length; $i++ ) {
				yield $value->at( $i ); }
		} elseif ( null !== ( $iter = JsIter::try_open_custom( $value ) ) ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Consume the selected iterator exactly once.
			// Spread and the combinators use the custom iterator protocol.
			try {
				while ( $iter->step() ) {
					yield $iter->value; }
			} finally {
				$iter->close();
			}
		} else {
			throw new JsError( 'Value is not iterable', 'TypeError' );
		}
	}

	public static function dynamicObjectTag( mixed $value ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( $value instanceof JsObject ) {
			$own = self::symbolGet( $value, JsSymbol::wellKnown( 'toStringTag' ) );
			if ( is_string( $own ) ) {
				return '[object ' . $own . ']';
			}
		}
		$tag = match ( true ) {
			JsUndefined::Value === $value => 'Undefined', null === $value => 'Null',
			is_bool( $value ) => 'Boolean', is_int( $value ), is_float( $value ) => 'Number', is_string( $value ) => 'String',
			$value instanceof JsArray => 'Array', $value instanceof JsArguments => 'Arguments', $value instanceof JsSet => 'Set',
			$value instanceof JsMap => 'Map', $value instanceof JsDate => 'Date', $value instanceof RegExp => 'RegExp',
			$value instanceof JsIntl => 'Intl.' . $value->kind,
			$value instanceof JsIterator => $value->tag,
			$value instanceof JsAbortSignal => 'AbortSignal', $value instanceof JsAbortController => 'AbortController',
			$value instanceof JsUrl => 'URL', $value instanceof JsUrlSearchParams => 'URLSearchParams',
			$value instanceof JsFormData => 'FormData', $value instanceof FetchResponse => 'Response', $value instanceof FetchHeaders => 'Headers',
			$value instanceof JsWeakMap => 'WeakMap', $value instanceof JsWeakSet => 'WeakSet', $value instanceof JsSymbol => 'Symbol',
			// AbortSignal's static methods live on its constructor.
			$value instanceof JsNamespace => 'AbortSignal' === $value->name ? 'Function' : $value->name,
			$value instanceof JsBigInt => 'BigInt', $value instanceof JsPromise => 'Promise',
			$value instanceof JsGenerator => 'Generator', $value instanceof JsAsyncGenerator => 'AsyncGenerator',
			$value instanceof JsReadableStream => 'ReadableStream', $value instanceof JsWritableStream => 'WritableStream',
			$value instanceof JsTransformStream => 'TransformStream',
			$value instanceof Node\Module => 'webcrypto' === $value->name ? 'Crypto' : 'Module',
			$value instanceof Node\Subtle => 'SubtleCrypto',
			$value instanceof Node\CryptoKey => 'CryptoKey',
			$value instanceof Node\KeyObject => 'KeyObject',
			is_object( $value ) && JsBinary::is( $value ) => JsBinary::tag( $value ),
			$value instanceof JsError => $value->is_dom_exception() ? 'DOMException' : 'Error',
			$value instanceof JsObject && $value->class?->builtinRoot() !== null => 'Error',
			$value instanceof \Closure => self::function_tag( $value ),
			$value instanceof JsClass, $value instanceof JsConstructor, $value instanceof Node\Ctor => 'Function', default => 'Object',
		};
		return '[object ' . $tag . ']';
	}

	/** Async and generator functions are told apart by what the compiler says their wrapper returns. */
	private static function function_tag( \Closure $callback ): string {
		$function = new \ReflectionFunction( self::$receiver_methods[ $callback ] ?? $callback );
		$scope    = $function->getClosureScopeClass()?->name;
		if ( ! str_starts_with( $function->getName(), 'SpacePressApp\\' ) && ! in_array( $scope, array( JsJobs::class, JsGenerator::class, JsAsyncGenerator::class ), true ) ) {
			return 'Function';
		}
		return match ( (string) $function->getReturnType() ) {
			JsPromise::class => 'AsyncFunction',
			JsGenerator::class => 'GeneratorFunction',
			JsAsyncGenerator::class => 'AsyncGeneratorFunction',
			default => 'Function',
		};
	}

	/**
	 * The callee of `receiver.name?.(...)`: read once with the receiver bound, or null when the
	 * property is null or undefined, so the call short-circuits before its arguments run.
	 */
	public static function optionalMethod( mixed $receiver, mixed $name ): ?\Closure { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$method = self::dynamicGet( $receiver, $name );
		if ( self::isNullish( $method ) ) {
			return null; }
		// Class and built-in methods dispatch with their receiver; a data property calls the value
		// read above, so a getter runs once as in JavaScript.
		$own = ( $receiver instanceof JsObject || $receiver instanceof JsArray || $receiver instanceof JsArguments )
			&& ! $name instanceof JsSymbol && array_key_exists( self::key( $name ), $receiver->p );
		if ( ! $own && ! $name instanceof JsSymbol ) {
			return self::dynamicMethod( $receiver, $name ); }
		return static fn ( ...$args ) => self::dynamicInvoke( $method, $receiver, new JsArray( $args ) );
	}

	/** Calls a function value with an explicit receiver, as `receiver.method(...args)` does. */
	public static function callWithReceiver( mixed $function, mixed $receiver, JsArray $args ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.functionFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		return self::dynamicInvoke( $function, $receiver, $args );
	}

	/**
	 * An ordinary function that reads `this`, compiled with its receiver as the first parameter.
	 * Called plainly it receives undefined (strict mode); called as a method, or through
	 * call/apply, it receives that receiver.
	 */
	public static function receiverFunction( \Closure $method ): \Closure { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$function                            = self::dynamicMethodFunction(
			static fn ( ...$args ) => $method( JsUndefined::Value, ...$args ),
			static fn ( $thisArg, JsArray $args ) => $method( $thisArg, ...$args->a ), // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		);
		self::$receiver_methods            ??= new \WeakMap();
		self::$receiver_methods[ $function ] = $method;
		return $function;
	}

	/** `value.key` for a method in $names: a function calling it on $value; undefined for any other key. */
	private static function method_thunk( object $value, string $key, array $names ): \Closure|JsUndefined {
		return in_array( $key, $names, true )
			? static fn ( mixed ...$args ) => self::dynamicCallMethod( $value, $key, new JsArray( $args ) )
			: JsUndefined::Value;
	}

	/** A function value that runs $invoke( receiver, args ): with undefined when called plainly. */
	public static function invokerFunction( \Closure $invoke ): \Closure { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match the receiver helpers' naming.
		return self::dynamicMethodFunction( static fn ( ...$args ) => $invoke( JsUndefined::Value, new JsArray( $args ) ), $invoke );
	}

	/** Registers a function value whose receiver comes from call/apply or a method call. */
	public static function dynamicMethodFunction( \Closure $function, \Closure $invoke ): \Closure { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.functionFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		self::$dynamicMethodReceivers            ??= new \WeakMap(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		self::$dynamicMethodReceivers[ $function ] = $invoke; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		return $function;
	}

	/** `value instanceof String` and the like. Nothing here makes a String, Number, Boolean or BigInt object. */
	public static function instanceOfGlobal( mixed $value, string $name ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Called by compiled PHP.
		return match ( $name ) {
			'Function' => 'function' === self::typeOf( $value ),
			'Array'    => $value instanceof JsArray,
			'Object'   => self::is_object_value( $value ) && ! ( $value instanceof JsObject && $value->nullPrototype ), // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			default    => false,
		};
	}

	/** `value instanceof constructor` where the constructor is only known at run time. */
	public static function dynamicInstanceof( mixed $value, mixed $constructor ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( $constructor instanceof JsClass ) {
			return JsClass::instanceOf( $value, $constructor ); }
		if ( $constructor instanceof JsConstructor ) {
			if ( str_starts_with( $constructor->name, 'Intl.' ) ) {
				return $value instanceof JsIntl && 'Intl.' . $value->kind === $constructor->name;
			}
			return JsBinary::instanceOf( $value, $constructor->name );
		}
		if ( $constructor instanceof Node\Ctor ) {
			return $constructor->isInstance( $value );
		}
		if ( in_array( $constructor, Builtins::ERROR_CONSTRUCTORS, true ) ) {
			return self::isError( $value, $constructor ); }
		if ( $constructor instanceof \Closure && isset( self::$bound[ $constructor ] ) ) {
			return self::dynamicInstanceof( $value, self::$bound[ $constructor ][0] );
		}
		if ( $constructor instanceof \Closure ) {
			throw new JsError( 'instanceof with plain functions is not supported', 'TypeError' ); }
		throw new JsError( "Right-hand side of 'instanceof' is not callable", 'TypeError' );
	}

	/** `value instanceof Error` (or another Builtins::ERROR_CONSTRUCTORS name) for built-in errors and Error subclasses. */
	public static function isError( mixed $value, string $name = 'Error' ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( $value instanceof JsError ) {
			return 'Error' === $name || $value->jsName === $name; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
		return $value instanceof JsObject && ( $value->class?->extendsBuiltin( $name ) ?? false );
	}

	public static function dynamicCall( mixed $function, JsArray $args ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.functionFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		if ( $function instanceof JsConstructor && in_array( $function->name, array( 'Intl.DateTimeFormat', 'Intl.NumberFormat', 'Intl.Collator' ), true ) ) {
			return JsIntl::construct( substr( $function->name, 5 ), $args->a[0] ?? JsUndefined::Value, $args->a[1] ?? JsUndefined::Value );
		}
		if ( ! $function instanceof \Closure ) {
			throw new JsError( 'Value is not a function', 'TypeError' ); }
		return $function( ...$args->a );
	}

	private static function dynamicInvoke( mixed $function, mixed $receiver, JsArray $args ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.functionFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		if ( $function instanceof \Closure && null !== self::$dynamicMethodReceivers && isset( self::$dynamicMethodReceivers[ $function ] ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			return ( self::$dynamicMethodReceivers[ $function ] )( $receiver, $args ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
		return self::dynamicCall( $function, $args );
	}

	public static function dataMethod( mixed $receiver, mixed $name ): \Closure { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$method = self::dataGet( $receiver, $name );
		return static fn ( ...$args ) => self::dynamicInvoke( $method, $receiver, new JsArray( $args ) );
	}

	/** Resolve the callee before evaluating arguments, including an own method override. */
	public static function dynamicMethod( mixed $receiver, mixed $name ): \Closure { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		// Byte views have no own properties, so their methods resolve directly (MD5's view.getUint32).
		if ( ( $receiver instanceof JsDataView || $receiver instanceof JsTypedArray ) && ! $name instanceof JsSymbol ) {
			$name = self::key( $name );
			return static fn ( ...$args ) => JsBinary::call( $receiver, $name, $args );
		}
		self::requirePresent( $receiver );
		if ( $name instanceof JsSymbol ) {
			$method = self::symbolGet( $receiver, $name );
			return static fn ( ...$args ) => self::dynamicInvoke( $method, $receiver, new JsArray( $args ) );
		}
		$name       = self::key( $name );
		$properties = match ( true ) {
			$receiver instanceof JsObject, $receiver instanceof JsArray, $receiver instanceof JsArguments => $receiver->p,
			$receiver instanceof \Closure => self::$function_properties[ $receiver ] ?? array(),
			default => array(),
		};
		if ( array_key_exists( $name, $properties ) ) {
			$method = $properties[ $name ];
			return static fn ( ...$args ) => self::dynamicInvoke( $method, $receiver, new JsArray( $args ) );
		}
		if ( $receiver instanceof JsObject && ( $receiver->class?->hasMethod( $name ) ?? false ) ) {
			$class = $receiver->class;
			return static fn ( ...$args ) => $class->invokeOn( $receiver, $name, $args, false );
		}
		if ( $receiver instanceof JsClass ) {
			if ( $receiver->has( $name ) ) {
				$method = $receiver->get( $name );
				return static fn ( ...$args ) => self::dynamicInvoke( $method, $receiver, new JsArray( $args ) );
			}
			if ( $receiver->hasStaticMethod( $name ) ) {
				return static fn ( ...$args ) => $receiver->invokeOn( $receiver, $name, $args, true );
			}
		}
		if ( $receiver instanceof JsObject && $receiver->nullPrototype ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			return static fn ( ...$args ) => self::dynamicCall( JsUndefined::Value, new JsArray( $args ) );
		}
		return static fn ( ...$args ) => self::dynamicCallMethod( $receiver, $name, new JsArray( $args ), true );
	}

	public static function dynamicCallMethod( mixed $receiver, string $name, JsArray $args, bool $builtin = false ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( self::isNullish( $receiver ) ) {
			throw new JsError( 'Cannot read properties of null or undefined', 'TypeError' ); }
		$a   = $args->a;
		$get = static fn ( int $index, mixed $default = JsUndefined::Value ): mixed => array_key_exists( $index, $a ) ? $a[ $index ] : $default; // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.defaultFound -- Preserve the existing PHP parameter name.
		if ( ! $builtin && $receiver instanceof JsObject && array_key_exists( $name, $receiver->p ) ) {
			return self::dynamicInvoke( $receiver->p[ $name ], $receiver, $args ); }
		if ( ! $builtin && $receiver instanceof JsObject && $receiver->nullPrototype ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			return self::dynamicCall( JsUndefined::Value, $args ); }
		if ( ! $builtin && ( $receiver instanceof JsArray || $receiver instanceof JsArguments ) && array_key_exists( $name, $receiver->p ) ) {
			return self::dynamicInvoke( $receiver->p[ $name ], $receiver, $args ); }
		if ( 'hasOwnProperty' === $name || 'propertyIsEnumerable' === $name ) {
			$owns = self::dynamicStaticCall( 'Object', 'hasOwn', new JsArray( array( $receiver, $get( 0 ) ) ) );
			if ( ! $owns || 'hasOwnProperty' === $name ) {
				return $owns; }
			if ( $get( 0 ) instanceof JsSymbol || ! $receiver instanceof JsObject ) {
				throw new JsError( 'propertyIsEnumerable supports text keys of plain objects', 'TypeError' ); }
			return array_key_exists( self::key( $get( 0 ) ), $receiver->p );
		}
		if ( $receiver instanceof JsBigInt ) {
			Builtins::check( 'bigint', $name, count( $a ) );
			return match ( $name ) {
				'toString'       => $receiver->toRadixArg( $get( 0 ) ),
				'toLocaleString' => self::toLocaleString( $receiver, $get( 0 ), $get( 1 ) ),
				'valueOf'        => $receiver,
				default          => throw new JsError( $name . ' is not a function', 'TypeError' ),
			};
		}
		if ( $receiver instanceof JsIntl ) {
			return $receiver->call_method( $name, $a );
		}
		if ( $receiver instanceof JsConstructor && str_starts_with( $receiver->name, 'Intl.' ) ) {
			if ( 'supportedLocalesOf' === $name ) {
				return JsIntl::supported_locales_of( substr( $receiver->name, 5 ), $get( 0 ), $get( 1 ) );
			}
			throw new JsError( $name . ' is not a function', 'TypeError' );
		}
		if ( $receiver instanceof JsPromise ) {
			Builtins::check( 'promise', $name, count( $a ) );
			return $receiver->call( $name, $a ); }
		if ( $receiver instanceof JsReadableStream || $receiver instanceof JsWritableStream ) {
			return $receiver->call( $name, $a ); }
		if ( $receiver instanceof FetchResponse ) {
			return match ( $name ) {
				'text' => $receiver->text(),
				'json' => $receiver->json(),
				'arrayBuffer' => $receiver->arrayBuffer(),
				'bytes' => $receiver->bytes(),
				'blob' => $receiver->blob(),
				default => throw new JsError( $name . ' is not a function', 'TypeError' ),
			};
		}
		if ( $receiver instanceof FetchHeaders ) {
			return match ( $name ) {
				'get' => $receiver->get( $get( 0 ) ),
				'has' => $receiver->has( $get( 0 ) ),
				'set', 'append' => $receiver->$name( $get( 0 ), $get( 1 ) ) ?? JsUndefined::Value,
				'delete' => $receiver->delete( $get( 0 ) ) ?? JsUndefined::Value,
				'forEach' => $receiver->forEach( self::callback( $get( 0 ), $get( 1 ) ) ) ?? JsUndefined::Value,
				'getSetCookie' => $receiver->get_set_cookie(),
				'keys', 'values', 'entries' => new JsIterator( $receiver->each( $name ), 'Headers Iterator' ),
				default => throw new JsError( $name . ' is not a function', 'TypeError' ),
			};
		}
		if ( $receiver instanceof JsFormData ) {
			$required = match ( $name ) {
				'append', 'set' => 2,
				'delete', 'get', 'getAll', 'has', 'forEach' => 1,
				default => 0,
			};
			if ( count( $a ) < $required ) {
				throw new JsError( "FormData.$name requires at least $required arguments", 'TypeError' );
			}
			return match ( $name ) {
				'append', 'set', 'get', 'getAll', 'has', 'delete' => $receiver->$name( ...$a ),
				'forEach' => $receiver->forEach( self::callback( $a[0], $get( 1 ) ) ),
				'keys' => new JsIterator( $receiver->keysIterator(), 'FormData Iterator' ),
				'values' => new JsIterator( $receiver->valuesIterator(), 'FormData Iterator' ),
				'entries' => new JsIterator( $receiver->entriesIterator(), 'FormData Iterator' ),
				default => throw new JsError( $name . ' is not a function', 'TypeError' ),
			};
		}
		if ( $receiver instanceof JsGenerator || $receiver instanceof JsAsyncGenerator ) {
			Builtins::check( 'generator', $name, count( $a ) );
			return $receiver->call( $name, $a ); }
		if ( JsBinary::is( $receiver ) ) {
			return JsBinary::call( $receiver, $name, $a ); }
		if ( $receiver instanceof JsConstructor && ! in_array( $name, array( 'call', 'apply', 'bind', 'toString', 'valueOf' ), true ) ) {
			return JsBinary::staticCall( $receiver->name, $name, $a ); }
		if ( $receiver instanceof Node\Dispatch ) {
			return $receiver->invoke( $name, $a );
		}
		$surface = match ( true ) {
			is_string( $receiver ) => 'string', is_int( $receiver ), is_float( $receiver ) => 'number',
			$receiver instanceof JsArray => 'array', $receiver instanceof RegExp => 'regex',
			$receiver instanceof JsDate => 'date', $receiver instanceof JsSet => 'set', $receiver instanceof JsMap => 'map', $receiver instanceof JsIterator => 'iterator',
			$receiver instanceof JsAbortSignal => 'abortsignal', $receiver instanceof JsAbortController => 'abortcontroller',
			$receiver instanceof JsUrl => 'url', $receiver instanceof JsUrlSearchParams => 'urlsearchparams',
			$receiver instanceof JsWeakMap => 'weakmap', $receiver instanceof JsWeakSet => 'weakset', $receiver instanceof JsSymbol => 'symbol',
			is_bool( $receiver ) => 'boolean', $receiver instanceof \Closure => 'function',
			default => 'object',
		};
		Builtins::check( $surface, $name, count( $a ) );
		if ( $receiver instanceof JsNamespace && Builtins::has( $receiver->name, $name ) ) {
			return self::dynamicStaticCall( $receiver->name, $name, $args ); }
		if ( 'toFixed' === $name && ( is_int( $receiver ) || is_float( $receiver ) ) ) {
			return self::toFixed( $receiver, $get( 0, 0 ) ); }
		if ( 'toPrecision' === $name && ( is_int( $receiver ) || is_float( $receiver ) ) ) {
			return self::to_precision( $receiver, $get( 0 ) ); }
		if ( 'toExponential' === $name && ( is_int( $receiver ) || is_float( $receiver ) ) ) {
			return self::to_exponential( $receiver, $get( 0 ) ); }
		if ( 'toLocaleString' === $name && ( is_int( $receiver ) || is_float( $receiver ) || $receiver instanceof JsArray ) ) {
			return self::toLocaleString( $receiver, $get( 0 ), $get( 1 ) ); }
		if ( 'toString' === $name ) {
			if ( ( is_int( $receiver ) || is_float( $receiver ) ) && $get( 0 ) !== JsUndefined::Value && ( $radix = self::toInteger( self::toNumber( $get( 0 ) ) ) ) !== 10 ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
				if ( $radix < 2 || $radix > 36 ) {
					throw new JsError( 'toString() radix must be between 2 and 36', 'RangeError' ); }
				if ( ! is_int( $receiver ) || abs( $receiver ) > 9007199254740991 ) {
					return self::radix_digits( (float) $receiver, (int) $radix ); }
				return ( $receiver < 0 ? '-' : '' ) . base_convert( (string) abs( $receiver ), 10, (int) $radix );
			}
			if ( $receiver instanceof JsArray ) {
				if ( array_key_exists( 'join', $receiver->p ) && ! $receiver->p['join'] instanceof \Closure ) {
					return self::dynamicObjectTag( $receiver ); }
				return self::dynamicCallMethod( $receiver, 'join', new JsArray() );
			}
			if ( $receiver instanceof JsSymbol ) {
				return $receiver->descriptiveString(); }
			if ( $receiver instanceof JsArguments || $receiver instanceof JsObject || $receiver instanceof JsSet || $receiver instanceof JsMap || $receiver instanceof JsWeakMap || $receiver instanceof JsWeakSet || $receiver instanceof JsNamespace ) {
				return self::dynamicObjectTag( $receiver ); }
			if ( $receiver instanceof JsUrl || $receiver instanceof JsUrlSearchParams ) {
				return $receiver->toString(); }
			return self::str( $receiver );
		}
		if ( 'valueOf' === $name ) {
			return $receiver instanceof JsDate ? $receiver->milliseconds : $receiver; }
		if ( $receiver instanceof \Closure && ( 'call' === $name || 'apply' === $name ) ) {
			$values = 'call' === $name ? array_slice( $a, 1 ) : self::dynamicApplyArguments( $get( 1 ) );
			return self::dynamicInvoke( $receiver, $get( 0 ), new JsArray( $values ) );
		}
		if ( ( $receiver instanceof \Closure || $receiver instanceof JsClass || $receiver instanceof JsConstructor ) && 'bind' === $name ) {
			return self::bind( $receiver, $get( 0 ), array_slice( $a, 1 ) );
		}
		if ( $receiver instanceof JsDate ) {
			return match ( $name ) {
				'getTime'            => $receiver->getTime(),
				'valueOf'            => $receiver->valueOf(),
				'getFullYear'        => $receiver->getFullYear(),
				'getYear'            => $receiver->getYear(),
				'getMonth'           => $receiver->getMonth(),
				'getDate'            => $receiver->getDate(),
				'getDay'             => $receiver->getDay(),
				'getHours'           => $receiver->getHours(),
				'getMinutes'         => $receiver->getMinutes(),
				'getSeconds'         => $receiver->getSeconds(),
				'getMilliseconds'    => $receiver->getMilliseconds(),
				'getTimezoneOffset'  => $receiver->getTimezoneOffset(),
				'getUTCFullYear'     => $receiver->getUTCFullYear(),
				'getUTCMonth'        => $receiver->getUTCMonth(),
				'getUTCDate'         => $receiver->getUTCDate(),
				'getUTCDay'          => $receiver->getUTCDay(),
				'getUTCHours'        => $receiver->getUTCHours(),
				'getUTCMinutes'      => $receiver->getUTCMinutes(),
				'getUTCSeconds'      => $receiver->getUTCSeconds(),
				'getUTCMilliseconds' => $receiver->getUTCMilliseconds(),
				'setTime'            => $receiver->setTime( $get( 0 ) ),
				'setMilliseconds'    => $receiver->setMilliseconds( ...$a ),
				'setSeconds'         => $receiver->setSeconds( ...$a ),
				'setMinutes'         => $receiver->setMinutes( ...$a ),
				'setHours'           => $receiver->setHours( ...$a ),
				'setDate'            => $receiver->setDate( ...$a ),
				'setMonth'           => $receiver->setMonth( ...$a ),
				'setFullYear'        => $receiver->setFullYear( ...$a ),
				'setYear'            => $receiver->setYear( $get( 0 ) ),
				'setUTCMilliseconds' => $receiver->setUTCMilliseconds( ...$a ),
				'setUTCSeconds'      => $receiver->setUTCSeconds( ...$a ),
				'setUTCMinutes'      => $receiver->setUTCMinutes( ...$a ),
				'setUTCHours'        => $receiver->setUTCHours( ...$a ),
				'setUTCDate'         => $receiver->setUTCDate( ...$a ),
				'setUTCMonth'        => $receiver->setUTCMonth( ...$a ),
				'setUTCFullYear'     => $receiver->setUTCFullYear( ...$a ),
				'toISOString'        => $receiver->toISOString(),
				'toJSON'             => $receiver->toJSON(),
				'toUTCString'        => $receiver->toUTCString(),
				'toGMTString'        => $receiver->toGMTString(),
				'toDateString'       => $receiver->toDateString(),
				'toTimeString'       => $receiver->toTimeString(),
				'toString'           => $receiver->toString(),
				'toLocaleString'     => $receiver->toLocaleString( $get( 0 ), $get( 1 ) ),
				'toLocaleDateString' => $receiver->toLocaleDateString( $get( 0 ), $get( 1 ) ),
				'toLocaleTimeString' => $receiver->toLocaleTimeString( $get( 0 ), $get( 1 ) ),
				default              => throw new JsError( $name . ' is not a function', 'TypeError' ),
			};
		}
		if ( $receiver instanceof JsSet ) {
			return match ( $name ) {
				'add' => $receiver->add( $get( 0 ) ), 'has' => $receiver->has( $get( 0 ) ), 'delete' => $receiver->delete( $get( 0 ) ),
				'clear' => self::clearCollection( $receiver ),
				'forEach' => self::collectionForEach( $receiver, self::callback( $get( 0 ), $get( 1 ) ) ),
				'values', 'keys' => new JsIterator( $receiver->valuesIterator(), 'Set Iterator' ),
				'entries' => new JsIterator( $receiver->entriesIterator(), 'Set Iterator' ),
				'union', 'intersection', 'difference', 'symmetricDifference', 'isSubsetOf', 'isSupersetOf', 'isDisjointFrom' => self::set_method( $receiver, $name, $get( 0 ) ),
				default => throw new JsError( $name . ' is not a function', 'TypeError' ),
			};
		}
		if ( $receiver instanceof JsMap ) {
			return match ( $name ) {
				'set' => $receiver->set( $get( 0 ), $get( 1 ) ), 'get' => $receiver->get( $get( 0 ) ), 'has' => $receiver->has( $get( 0 ) ),
				'delete' => $receiver->delete( $get( 0 ) ), 'clear' => self::clearCollection( $receiver ),
				'forEach' => self::collectionForEach( $receiver, self::callback( $get( 0 ), $get( 1 ) ) ),
				'keys' => new JsIterator( $receiver->keysIterator(), 'Map Iterator' ),
				'values' => new JsIterator( $receiver->valuesIterator(), 'Map Iterator' ),
				'entries' => new JsIterator( $receiver->entriesIterator(), 'Map Iterator' ),
				default => throw new JsError( $name . ' is not a function', 'TypeError' ),
			};
		}
		if ( $receiver instanceof JsAbortSignal ) {
			return match ( $name ) {
				'throwIfAborted' => $receiver->throwIfAborted(),
				'addEventListener' => $receiver->addEventListener( $get( 0 ), $get( 1 ), $get( 2 ) ),
				'removeEventListener' => $receiver->removeEventListener( $get( 0 ), $get( 1 ), $get( 2 ) ),
				default => throw new JsError( $name . ' is not a function', 'TypeError' ),
			};
		}
		if ( $receiver instanceof JsAbortController ) {
			return match ( $name ) {
				'abort' => $receiver->abort( $get( 0 ) ), default => throw new JsError( $name . ' is not a function', 'TypeError' ) };
		}
		if ( $receiver instanceof JsUrl ) {
			return match ( $name ) {
				'toString' => $receiver->toString(), 'toJSON' => $receiver->toJSON(), default => throw new JsError( $name . ' is not a function', 'TypeError' ) };
		}
		if ( $receiver instanceof JsUrlSearchParams ) {
			return match ( $name ) {
				'append' => $receiver->append( $get( 0 ), $get( 1 ) ), 'set' => $receiver->set( $get( 0 ), $get( 1 ) ),
				'delete' => $receiver->delete( $get( 0 ), $get( 1 ) ), 'has' => $receiver->has( $get( 0 ), $get( 1 ) ),
				'get' => $receiver->get( $get( 0 ) ), 'getAll' => $receiver->getAll( $get( 0 ) ), 'sort' => $receiver->sort(),
				'toString' => $receiver->toString(),
				'forEach' => $receiver->forEach( self::callback( $get( 0 ), $get( 1 ) ) ),
				'keys' => new JsIterator( $receiver->keysIterator(), 'URLSearchParams Iterator' ),
				'values' => new JsIterator( $receiver->valuesIterator(), 'URLSearchParams Iterator' ),
				'entries' => new JsIterator( $receiver->entriesIterator(), 'URLSearchParams Iterator' ),
				default => throw new JsError( $name . ' is not a function', 'TypeError' ),
			};
		}
		if ( $receiver instanceof JsIterator ) {
			return $receiver->call( $name, $a );
		}
		if ( $receiver instanceof JsArray && in_array( $name, array( 'keys', 'values', 'entries' ), true ) ) {
			return new JsIterator( self::arrayIterator( $receiver, $name ), 'Array Iterator' );
		}
		if ( $receiver instanceof JsWeakMap ) {
			return match ( $name ) {
				'set' => $receiver->set( $get( 0 ), $get( 1 ) ), 'get' => $receiver->get( $get( 0 ) ), 'has' => $receiver->has( $get( 0 ) ), 'delete' => $receiver->delete( $get( 0 ) ), default => throw new JsError( $name . ' is not a function', 'TypeError' ) };
		}
		if ( $receiver instanceof JsWeakSet ) {
			return match ( $name ) {
				'add' => $receiver->add( $get( 0 ) ), 'has' => $receiver->has( $get( 0 ) ), 'delete' => $receiver->delete( $get( 0 ) ), default => throw new JsError( $name . ' is not a function', 'TypeError' ) };
		}
		if ( $receiver instanceof RegExp ) {
			return match ( $name ) {
				'exec' => self::dynamicRegExpExec( $receiver, self::str( $get( 0 ) ) ), 'test' => $receiver->test( self::str( $get( 0 ) ) ), default => throw new JsError( $name . ' is not a function', 'TypeError' ) };
		}
		if ( is_string( $receiver ) ) {
			if ( 'replaceAll' === $name && $get( 0 ) instanceof RegExp && ! $get( 0 )->global ) {
				throw new JsError( 'replaceAll must be called with a global RegExp', 'TypeError' ); }
			return match ( $name ) {
				'toUpperCase' => mb_strtoupper( $receiver, 'UTF-8' ), 'toLowerCase' => mb_strtolower( $receiver, 'UTF-8' ),
				'trim' => self::trim( $receiver ), 'trimStart' => self::trimStart( $receiver ), 'trimEnd' => self::trimEnd( $receiver ),
				'charAt' => self::charAt( $receiver, self::toNumber( $get( 0, 0 ) ) ), 'normalize' => self::normalize( $receiver, $get( 0 ) ),
				'at' => self::strAt( $receiver, self::toNumber( $get( 0, 0 ) ) ) ?? JsUndefined::Value,
				'padStart', 'padEnd' => self::dynamicPad( $receiver, $name, $get( 0 ), $get( 1 ) ),
				'charCodeAt' => self::dynamicCharCodeAt( $receiver, self::toNumber( $get( 0, 0 ) ) ),
				'slice' => self::slice( $receiver, self::toNumber( $get( 0, 0 ) ), $get( 1 ) === JsUndefined::Value ? null : self::toNumber( $get( 1 ) ) ),
				'substr' => self::substr( $receiver, self::toNumber( $get( 0, 0 ) ), $get( 1 ) === JsUndefined::Value ? null : self::toNumber( $get( 1 ) ) ),
				'substring' => self::substring( $receiver, self::toNumber( $get( 0, 0 ) ), $get( 1 ) === JsUndefined::Value ? null : self::toNumber( $get( 1 ) ) ),
				'includes', 'startsWith', 'endsWith' => self::stringSearch( $receiver, $name, $get( 0 ), $get( 1 ) ),
				'indexOf' => self::indexOf( $receiver, self::str( $get( 0 ) ), self::toNumber( $get( 1, 0 ) ) ),
				'lastIndexOf' => count( $a ) < 2 ? self::lastIndexOf( $receiver, self::str( $get( 0 ) ) ) : self::lastIndexOf( $receiver, self::str( $get( 0 ) ), self::toNumber( $get( 1 ) ) ),
				'split' => self::dynamicSplit( $receiver, $get( 0 ), $get( 1 ) ),
				'replace', 'replaceAll' => self::{$name}( $receiver, $get( 0 ) instanceof RegExp ? $get( 0 ) : self::str( $get( 0 ) ), $get( 1 ) instanceof \Closure ? $get( 1 ) : self::str( $get( 1 ) ) ),
				'match' => self::strMatch( $receiver, $get( 0 ) instanceof RegExp ? $get( 0 ) : new RegExp( $get( 0 ) === JsUndefined::Value ? '' : self::str( $get( 0 ) ) ) ),
				'repeat' => self::repeat( $receiver, self::toNumber( $get( 0, 0 ) ) ),
				'concat' => $receiver . implode( '', array_map( self::str( ... ), $a ) ),
				'trimLeft' => self::trimStart( $receiver ), 'trimRight' => self::trimEnd( $receiver ),
				'toLocaleUpperCase', 'toLocaleLowerCase' => JsCase::convert( $receiver, $get( 0 ), 'toLocaleUpperCase' === $name ),
				'codePointAt' => self::code_point_at( $receiver, $get( 0 ) ),
				'matchAll' => self::match_all( $receiver, $get( 0 ) ),
				'search' => self::search( $receiver, $get( 0 ) ),
				// Only half an emoji given to a replace() callback isn't well formed; no other text can hold one.
				'isWellFormed' => RegExp::whole( $receiver, true ) === RegExp::whole( $receiver, false ),
				'toWellFormed' => RegExp::whole( $receiver, false ),
				'localeCompare' => JsIntl::locale_compare( $receiver, self::str( $get( 0 ) ), $get( 1 ), $get( 2 ) ),
				default => throw new JsError( $name . ' is not a function', 'TypeError' ),
			};
		}
		if ( $receiver instanceof JsArray ) {
			return match ( $name ) {
				'push', 'unshift', 'concat' => self::{$name}( $receiver, ...$a ),
				'pop', 'shift' => array() === $receiver->a ? JsUndefined::Value : self::{$name}( $receiver ),
				'reverse', 'toReversed' => self::{$name}( $receiver, ...$a ),
				'flat' => self::dynamicFlat( $receiver, $get( 0 ) ),
				'find', 'findLast' => self::dynamicArrayFind( $receiver, $name, self::callback( $get( 0 ), $get( 1 ) ) ),
				'forEach' => self::forEach( $receiver, self::callback( $get( 0 ), $get( 1 ) ) ),
				'map', 'filter', 'some', 'every', 'findIndex', 'findLastIndex', 'flatMap' => self::{$name}( $receiver, self::callback( $get( 0 ), $get( 1 ) ) ),
				'reduceRight' => self::reduce_right( $receiver, self::callback( $get( 0 ) ), ...array_slice( $a, 1, 1 ) ),
				'toSpliced' => self::to_spliced( $receiver, $a ),
				'with' => self::with_item( $receiver, $get( 0 ), $get( 1 ) ),
				'copyWithin' => self::copy_within( $receiver, $get( 0 ), $get( 1 ), $get( 2 ) ),
				'reduce' => count( $a ) < 2 ? self::reduce( $receiver, self::callback( $get( 0 ) ) ) : self::reduce( $receiver, self::callback( $get( 0 ) ), $a[1] ),
				'sort', 'toSorted' => self::{$name}( $receiver, $get( 0 ) === JsUndefined::Value ? null : self::callback( $get( 0 ) ) ),
				'fill' => self::dynamicFill( $receiver, $get( 0 ), $get( 1 ), $get( 2 ) ),
				'slice' => self::dynamicBorrowedSlice( $receiver, $args ),
				'at' => self::dynamicArrayAt( $receiver, $get( 0 ) ),
				'indexOf', 'lastIndexOf', 'includes' => self::{$name}( $receiver, $get( 0 ), ...array_slice( $a, 1, 1 ) ),
				'join' => self::join( $receiver, $get( 0 ) ),
				'splice' => self::dynamicSplice( $receiver, $args ),
				default => throw new JsError( $name . ' is not a function', 'TypeError' ),
			};
		}
		throw new JsError( $name . ' is not a function', 'TypeError' );
	}

	/**
	 * A function value about to be called. Compiled JavaScript functions are always Closures; a
	 * value typed as a function only by an assertion or parsed JSON can still be a string or an
	 * array at run time, and PHP would call the PHP function it names. Typed code wraps every
	 * function value it did not build itself in this check (src/compile.rs, `checked_function`).
	 */
	public static function callback( mixed $callback, mixed $receiver = JsUndefined::Value ): \Closure {
		if ( ! $callback instanceof \Closure ) {
			throw new JsError( 'Callback is not a function', 'TypeError' ); }
		if ( JsUndefined::Value !== $receiver ) {
			$invoke = self::$dynamicMethodReceivers[ $callback ] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Existing receiver registry.
			if ( null !== $invoke ) {
				return static fn ( ...$args ) => $invoke( $receiver, new JsArray( $args ) ); }
		}
		return $callback;
	}

	private static function dynamicPad( string $source, string $method, mixed $length, mixed $fill ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$length = self::toInteger( self::toNumber( $length ) );
		if ( $length <= self::length( $source ) ) {
			return $source; }
		return self::{$method}( $source, $length, JsUndefined::Value === $fill ? ' ' : self::str( $fill ) );
	}

	private static function dynamicArrayAt( JsArray $source, mixed $index ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$length = count( $source->a );
		$index  = self::toInteger( self::toNumber( $index ) );
		if ( $index < 0 ) {
			$index += $length; }
		return $index >= 0 && $index < $length ? self::dynamicGet( $source, (string) $index ) : JsUndefined::Value;
	}

	private static function dynamicFlat( JsArray $source, mixed $depth ): JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$length = count( $source->a );
		$depth  = JsUndefined::Value === $depth ? 1 : self::toNumber( $depth );
		return self::flat( new JsArray( array_slice( $source->a, 0, $length ) ), $depth );
	}

	private static function dynamicFill( JsArray $source, mixed $value, mixed $start, mixed $end ): JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$length = count( $source->a );
		$from   = self::relIndex( self::toNumber( $start ), $length );
		$to     = JsUndefined::Value === $end ? $length : self::relIndex( self::toNumber( $end ), $length );
		if ( $from >= $to ) {
			return $source;
		}
		self::writable( $source );
		if ( $from > count( $source->a ) ) {
			throw new JsError( 'Fill cannot create a sparse array after coercion', 'TypeError' ); }
		for ( $i = $from; $i < $to; $i++ ) {
			$source->a[ $i ] = $value; }
		return $source;
	}

	private static function dynamicSplice( JsArray $source, JsArray $args ): JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$length = count( $source->a );
		if ( array() === $args->a ) {
			self::writable( $source );
			return new JsArray(); }
		$start = self::relIndex( self::toNumber( $args->a[0] ), $length );
		$count = count( $args->a ) < 2 ? $length - $start : self::clampIndex( self::toNumber( $args->a[1] ), $length - $start );
		self::writable( $source );
		if ( count( $source->a ) < $length ) {
			throw new JsError( 'Splice cannot read a sparse array after coercion', 'TypeError' ); }
		$source->a = array_slice( $source->a, 0, $length );
		return new JsArray( array_splice( $source->a, $start, $count, array_slice( $args->a, 2 ) ) );
	}

	/** Array iterators read the live array by index, as %ArrayIteratorPrototype%.next does. */
	public static function arrayIterator( JsArray $array, string $kind ): \Generator { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.arrayFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		for ( $i = 0; $i < count( $array->a ); $i++ ) {
			yield match ( $kind ) {
				'keys' => $i, 'values' => $array->a[ $i ], default => new JsArray( array( $i, $array->a[ $i ] ) ) };
		}
	}

	private static function dynamicArrayFind( JsArray $source, string $method, \Closure $callback ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$matched = JsUndefined::Value;
		$visit   = static function ( $value, $index, $array ) use ( $callback, &$matched ): bool { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.arrayFound -- Preserve the existing PHP parameter name.
			if ( ! self::truthy( $callback( $value, $index, $array ) ) ) {
				return false; }
			$matched = $value;
			return true;
		};
		if ( 'find' === $method ) {
			self::findIndex( $source, $visit );
		} else {
			self::findLastIndex( $source, $visit ); }
		return $matched;
	}

	public static function dynamicArrayFrom( mixed $source, mixed $mapper = JsUndefined::Value, mixed $receiver = JsUndefined::Value ): JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Method name used by compiled PHP.
		$callback = JsUndefined::Value === $mapper ? null : self::callback( $mapper, $receiver );
		self::requirePresent( $source );
		if ( $source instanceof JsArray && null === $callback ) {
			return new JsArray( $source->a ); }
		$result = new JsArray();
		if ( self::has_native_iterator( $source ) ) {
			$i = 0;
			foreach ( self::dynamicIterator( $source ) as $value ) {
				$result->a[] = null === $callback ? $value : $callback( $value, $i );
				++$i;
			}
		} elseif ( null !== ( $iter = JsIter::try_open_custom( $source ) ) ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Read the iterator method once.
			try {
				for ( $i = 0; $iter->step(); $i++ ) {
					$result->a[] = null === $callback ? $iter->value : $callback( $iter->value, $i ); }
			} catch ( \Throwable $error ) {
				$iter->abrupt();
				throw $error;
			}
		} else {
			$length = self::array_from_length( self::toNumber( self::dynamicGet( $source, 'length' ) ) );
			for ( $i = 0; $i < $length; $i++ ) {
				$value       = self::dynamicGet( $source, (string) $i );
				$result->a[] = null === $callback ? $value : $callback( $value, $i ); }
		}
		return $result;
	}

	private static function dynamicApplyArguments( mixed $source ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( self::isNullish( $source ) ) {
			return array(); }
		if ( ! is_object( $source ) || $source instanceof \Closure ) {
			throw new JsError( 'apply requires an array-like data object', 'TypeError' ); }
		$length = max( 0, self::toInteger( self::toNumber( self::dynamicGet( $source, 'length' ) ) ) );
		if ( $length > 5000000 ) {
			throw new JsError( 'apply argument list is too large', 'RangeError' ); }
		$values = array();
		for ( $i = 0; $i < $length; $i++ ) {
			$values[] = self::dynamicGet( $source, (string) $i ); }
		return $values;
	}

	/** A typed string method can still receive an arbitrary value from an untyped caller. */
	public static function stringSearch( mixed $source, string $method, mixed $search, mixed $position = JsUndefined::Value ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Compiler entry point.
		if ( ! is_string( $source ) ) {
			return self::dynamicCallMethod( $source, $method, new JsArray( array_slice( func_get_args(), 2 ) ) );
		}
		if ( $search instanceof RegExp ) {
			throw new JsError( 'Search argument must not be a regular expression', 'TypeError' ); }
		$search = is_string( $search ) ? $search : self::str( $search );
		if ( JsUndefined::Value === $position ) {
			return match ( $method ) {
				'includes'   => str_contains( $source, $search ),
				'startsWith' => str_starts_with( $source, $search ),
				'endsWith'   => str_ends_with( $source, $search ),
			};
		}
		$position = is_int( $position ) ? $position : self::toNumber( $position );
		if ( '' === $search ) {
			return true;
		}
		// ASCII offsets are already byte offsets. Only transcode when units can differ.
		if ( preg_match( '/[\x80-\xff]/', $source ) ) {
			if ( 'includes' === $method ) {
				return self::indexOf( $source, $search, $position ) >= 0;
			}
			$source   = self::units( $source );
			$search   = self::units( $search );
			$position = 2 * self::clampIndex( $position, intdiv( strlen( $source ), 2 ) );
		} else {
			$position = self::clampIndex( $position, strlen( $source ) );
			if ( 'includes' === $method ) {
				return false !== strpos( $source, $search, $position );
			}
		}
		$width  = strlen( $search );
		$offset = 'endsWith' === $method ? $position - $width : $position;
		return $offset >= 0 && 0 === substr_compare( $source, $search, $offset, $width );
	}

	private static function dynamicSplit( string $source, mixed $separator, mixed $limit ): JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$limit = JsUndefined::Value === $limit ? null : self::toUint32( self::toNumber( $limit ) );
		if ( ! $separator instanceof RegExp && JsUndefined::Value !== $separator ) {
			$separator = self::str( $separator ); }
		if ( 0 === $limit ) {
			return new JsArray(); }
		if ( JsUndefined::Value === $separator ) {
			return new JsArray( array( $source ) ); }
		$result    = self::split( $source, $separator, $limit );
		$result->a = array_map( static fn ( $value ) => $value ?? JsUndefined::Value, $result->a );
		return $result;
	}

	/** `Object.create( prototype, descriptors )`. */
	private static function object_create( mixed $prototype, mixed $descriptors ): JsObject {
		if ( null !== $prototype && ! $prototype instanceof JsPrototype ) {
			throw new JsError( 'Object.create supports null, Object.prototype and the prototypes of compiled classes', 'TypeError' );
		}
		$made = new JsObject( array(), $prototype?->class, null === $prototype );
		return JsUndefined::Value === $descriptors ? $made : self::define_properties( $made, $descriptors );
	}

	/** `Object.defineProperties( target, descriptors )`. */
	private static function define_properties( mixed $made, mixed $descriptors ): mixed {
		if ( ! self::is_object_value( $made ) ) {
			throw new JsError( 'Object.defineProperties called on non-object', 'TypeError' );
		}
		if ( ! $descriptors instanceof JsObject ) {
			throw new JsError( 'Property descriptors must be given as an object', 'TypeError' );
		}
		// Every descriptor is read before the first property is made.
		$read = array();
		foreach ( self::ownKeys( $descriptors->p ) as $key ) {
			// Reading one before it can have removed this one.
			if ( array_key_exists( $key, $descriptors->p ) ) {
				$read[] = array( (string) $key, self::read_descriptor( $descriptors->p[ $key ] ) ); }
		}
		foreach ( $descriptors->symbols as [$symbol, $descriptor, $enumerable] ) {
			if ( $enumerable ) {
				$read[] = array( $symbol, self::read_descriptor( $descriptor ) ); }
		}
		foreach ( $read as [$key, $descriptor] ) {
			self::dynamicDefineProperty( $made, $key, $descriptor );
		}
		return $made;
	}

	/** A property descriptor's own copy: JavaScript reads each part, a getter or an inherited one too, in this order. */
	private static function read_descriptor( mixed $descriptor ): JsObject {
		if ( ! self::is_object_value( $descriptor ) ) {
			throw new JsError( 'Property description must be an object: ' . self::str( $descriptor ), 'TypeError' );
		}
		$parts = array();
		foreach ( array( 'enumerable', 'configurable', 'value', 'writable', 'get', 'set' ) as $part ) {
			if ( self::hasProperty( $part, $descriptor ) ) {
				$parts[ $part ] = self::dynamicGet( $descriptor, $part ); }
		}
		foreach ( array( 'get', 'set' ) as $part ) {
			if ( array_key_exists( $part, $parts ) && JsUndefined::Value !== $parts[ $part ] && 'function' !== self::typeOf( $parts[ $part ] ) ) {
				throw new JsError( 'Getter and setter must be functions', 'TypeError' ); }
		}
		if ( ( array_key_exists( 'get', $parts ) || array_key_exists( 'set', $parts ) ) && ( array_key_exists( 'value', $parts ) || array_key_exists( 'writable', $parts ) ) ) {
			throw new JsError( 'Invalid property descriptor. Cannot both specify accessors and a value or writable attribute', 'TypeError' );
		}
		return new JsObject( $parts );
	}

	/** `Object.getOwnPropertyDescriptors( value )`. */
	private static function own_descriptors( mixed $value ): JsObject {
		if ( ! $value instanceof JsObject || $value->is_frozen() ) {
			throw new JsError( 'Object.getOwnPropertyDescriptors supports plain objects and compiled class instances that are not frozen', 'TypeError' );
		}
		$data = static fn ( mixed $held, bool $enumerable, bool $writable = true, bool $configurable = true ): JsObject => new JsObject(
			array(
				'value'        => $held,
				'writable'     => $writable,
				'enumerable'   => $enumerable,
				'configurable' => $configurable,
			)
		);
		$out  = new JsObject();
		foreach ( self::ownKeys( $value->p + $value->hidden ) as $key ) {
			$held           = $value->hidden[ $key ] ?? null;
			$out->p[ $key ] = match ( true ) {
				array_key_exists( $key, $value->p ) => $data( $value->p[ $key ], true ),
				is_array( $held ) => new JsObject(
					array(
						'get'          => $held['get'] ?? JsUndefined::Value,
						'set'          => $held['set'] ?? JsUndefined::Value,
						'enumerable'   => false,
						'configurable' => false,
					)
				),
				default => $data( self::hiddenValue( $value, (string) $key ), false ),
			};
		}
		foreach ( $value->symbols as [$symbol, $held, $enumerable, $writable, $configurable] ) {
			$out->define_symbol( $symbol, $data( $held, $enumerable, $writable, $configurable ) );
		}
		return $out;
	}

	private static function get_prototype_of( mixed $value ): ?JsPrototype {
		if ( $value instanceof JsPrototype ) {
			return $value->class?->parent_prototype(); }
		if ( $value instanceof JsObject ) {
			return $value->nullPrototype ? null : $value->class?->prototype() ?? JsPrototype::object_prototype(); } // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		if ( self::isNullish( $value ) ) {
			throw new JsError( 'Cannot convert undefined or null to object', 'TypeError' ); }
		throw new JsError( 'Object.getPrototypeOf supports plain objects, compiled class instances and their prototypes', 'TypeError' );
	}

	public static function dynamicStaticCall( string $owner, string $method, JsArray $args ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		Builtins::check( $owner, $method, count( $args->a ) );
		$a = $args->a;
		if ( in_array( $owner, JsBinary::GLOBALS, true ) ) {
			return JsBinary::staticCall( $owner, $method, $a ); }
		$get = static fn ( int $i, mixed $default = JsUndefined::Value ): mixed => array_key_exists( $i, $a ) ? $a[ $i ] : $default; // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.defaultFound -- Preserve the existing PHP parameter name.
		if ( 'AbortSignal' === $owner ) {
			$arg = $get( 0 );
			return match ( $method ) {
				'abort' => JsAbortSignal::aborted( $arg ),
				'timeout' => JsAbortSignal::timeout( $arg ),
				'any' => JsAbortSignal::any(
					match ( true ) {
						$arg instanceof JsArray => $arg->a,
						self::is_object_value( $arg ) => self::dynamicIterator( $arg ),
						default => throw new JsError( 'AbortSignal.any requires an iterable object', 'TypeError' ),
					}
				),
				default => throw new JsError( 'AbortSignal.' . $method . ' is not a function', 'TypeError' ),
			};
		}
		if ( 'URL' === $owner ) {
			return match ( $method ) {
				'canParse' => JsUrl::canParse( $get( 0 ), $get( 1 ) ), 'parse' => JsUrl::parse( $get( 0 ), $get( 1 ) ), default => throw new JsError( 'URL.' . $method . ' is not a function', 'TypeError' ) };
		}
		if ( 'Array' === $owner ) {
			if ( 'isArray' === $method ) {
				return $get( 0 ) instanceof JsArray; }
			if ( 'from' === $method ) {
				return self::dynamicArrayFrom( $get( 0 ), $get( 1 ), $get( 2 ) );
			}
			if ( 'of' === $method ) {
				return new JsArray( $a ); }
			if ( 'fromAsync' === $method ) {
				return self::array_from_async( $get( 0 ), $get( 1 ), $get( 2 ) ); }
		}
		if ( 'String' === $owner && 'raw' === $method ) {
			return self::stringRaw( ...$a ); }
		if ( 'String' === $owner && 'fromCharCode' === $method ) {
			return self::fromCharCode( ...$a ); }
		if ( 'String' === $owner && 'fromCodePoint' === $method ) {
			return self::fromCodePoint( ...$a ); }
		if ( 'Reflect' === $owner && 'ownKeys' === $method ) {
			return self::own_property_keys( $get( 0 ) );
		}
		if ( 'Reflect' === $owner && 'has' === $method ) {
			if ( ! self::is_object_value( $get( 0 ) ) ) {
				throw new JsError( 'Reflect.has called on non-object', 'TypeError' ); }
			return self::hasProperty( $get( 1 ), $get( 0 ) );
		}
		if ( 'Reflect' === $owner && 'apply' === $method ) {
			if ( self::isNullish( $get( 2 ) ) ) {
				throw new JsError( 'CreateListFromArrayLike called on non-object', 'TypeError' ); }
			return self::dynamicInvoke( $get( 0 ), $get( 1 ), new JsArray( self::dynamicApplyArguments( $get( 2 ) ) ) );
		}
		if ( 'groupBy' === $method ) {
			return self::group_by( $owner, $get( 0 ), $get( 1 ) );
		}
		if ( 'Object' === $owner ) {
			$source = $get( 0 );
			if ( 'freeze' === $method ) {
				if ( $source instanceof JsArray ) {
					$source->frozen = true;
					return $source;
				}
				if ( $source instanceof JsObject ) {
					$source->freeze();
					return $source;
				}
				if ( is_scalar( $source ) || self::isNullish( $source ) || $source instanceof JsSymbol || $source instanceof JsBigInt ) {
					return $source;
				}
				throw new JsError( 'Object.freeze only supports arrays, object instances and primitives', 'TypeError' );
			}
			if ( 'isFrozen' === $method ) {
				return ! self::is_object_value( $source ) || $source instanceof JsArray && $source->frozen || $source instanceof JsObject && $source->is_frozen();
			}
			if ( 'getOwnPropertyNames' === $method ) {
				return self::own_property_names( $source );
			}
			if ( 'getOwnPropertySymbols' === $method ) {
				self::requirePresent( $source );
				return new JsArray( $source instanceof JsObject ? array_column( $source->symbols, 0 ) : array() );
			}
			if ( 'defineProperties' === $method ) {
				return self::define_properties( $source, $get( 1 ) );
			}
			if ( 'is' === $method ) {
				$other = $get( 1 );
				return self::sameValueZero( $source, $other ) && ! ( ( is_float( $source ) || is_float( $other ) ) && self::isNegZero( $source ) !== self::isNegZero( $other ) );
			}
			if ( 'create' === $method ) {
				return self::object_create( $source, $get( 1 ) );
			}
			if ( 'getOwnPropertyDescriptors' === $method ) {
				return self::own_descriptors( $source );
			}
			if ( 'getPrototypeOf' === $method ) {
				return self::get_prototype_of( $source ); }
			if ( in_array( $method, array( 'keys', 'values', 'entries' ), true ) ) {
				if ( self::isNullish( $source ) ) {
					throw new JsError( 'Cannot convert undefined or null to object', 'TypeError' ); }
				$keys = self::dynamicKeys( $source );
				if ( 'keys' === $method ) {
					return $keys; }
				return new JsArray( array_map( static fn ( $key ) => 'values' === $method ? self::dynamicGet( $source, $key ) : new JsArray( array( $key, self::dynamicGet( $source, $key ) ) ), $keys->a ) );
			}
			if ( 'defineProperty' === $method ) {
				return self::dynamicDefineProperty( $source, $get( 1 ), $get( 2 ) ); }
			if ( 'assign' === $method ) {
				// ToObject on the target; each source's own enumerable string keys, then symbols, in order.
				if ( self::isNullish( $source ) ) {
					throw new JsError( 'Cannot convert undefined or null to object', 'TypeError' ); }
				if ( ! $source instanceof JsObject && ! $source instanceof JsArray ) {
					throw new JsError( 'Object.assign in compiled code needs an object or array target', 'TypeError' );
				}
				foreach ( array_slice( $a, 1 ) as $from ) {
					if ( self::isNullish( $from ) ) {
						continue; }
					foreach ( self::dynamicKeys( $from )->a as $key ) {
						self::dynamicSet( $source, $key, self::dynamicGet( $from, $key ) );
					}
					if ( $from instanceof JsObject ) {
						foreach ( $from->symbols as [$symbol, $value, $enumerable] ) {
							if ( $enumerable ) {
								self::dynamicSet( $source, $symbol, $value ); }
						}
					}
				}
				return $source;
			}
			if ( 'hasOwn' === $method && $source instanceof JsPrototype ) {
				throw new JsError( 'Object.hasOwn on a prototype is not supported', 'TypeError' ); }
			if ( 'hasOwn' === $method && $get( 1 ) instanceof JsSymbol ) {
				self::requirePresent( $source );
				if ( $source instanceof JsObject ) {
					return $source->hasSymbol( $get( 1 ) ); }
				throw new JsError( 'Symbol-keyed properties are only supported on plain objects', 'TypeError' );
			}
			if ( 'hasOwn' === $method ) {
				self::requirePresent( $source );
				$key = self::key( $get( 1 ) );
				if ( $source instanceof \Closure && isset( self::$function_properties[ $source ] ) && array_key_exists( $key, self::$function_properties[ $source ] ) ) {
					return true;
				}
				if ( $source instanceof \Closure || $source instanceof JsClass ) {
					throw new JsError( 'Object.hasOwn on functions is not supported', 'TypeError' ); }
				if ( $source instanceof JsNamespace ) {
					if ( 'Math' === $source->name && in_array( $key, array( 'PI', 'E', 'LN2', 'LN10', 'LOG2E', 'LOG10E', 'SQRT1_2', 'SQRT2' ), true ) ) {
						return true; }
					if ( 'Intl' === $source->name && in_array( $key, array( 'DateTimeFormat', 'NumberFormat', 'Collator', 'PluralRules' ), true ) ) {
						return true; }
					if ( Builtins::has( $source->name, $key ) ) {
						return true; }
					if ( in_array( $key, array( 'toString', 'valueOf' ), true ) ) {
						return false; }
					throw new JsError( 'Unsupported ' . $source->name . ' property ' . $key, 'TypeError' );
				}
				if ( $source instanceof JsError && 'name' === $key ) {
					return 'ABORT_ERR' === $source->node_code;
				}
				if ( $source instanceof JsError && ( 'code' === $key || 'errors' === $key ) ) {
					return 'code' === $key ? null !== $source->node_code : null !== $source->errors;
				}
				if ( $source instanceof JsError ) {
					return 'stack' === $key || 'cause' === $key && JsUndefined::Value !== $source->cause || 'message' === $key && $source->hasMessage; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				}
				if ( $source instanceof JsObject && array_key_exists( $key, $source->hidden ) ) {
					return true; }
				if ( 'length' === $key && ( $source instanceof JsArray || is_string( $source ) || $source instanceof JsArguments && ! $source->lengthDeleted ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
					return true; }
				if ( 'callee' === $key && $source instanceof JsArguments || 'lastIndex' === $key && $source instanceof RegExp ) {
					return true; }
				return in_array( $key, self::dynamicKeys( $source )->a, true );
			}
			if ( 'fromEntries' === $method ) {
				return self::fromEntries( $source );
			}
		}
		if ( 'Math' === $owner ) {
			$n = array_map( self::toNumber( ... ), $a );
			$x = $n[0] ?? NAN;
			return match ( $method ) {
				'random' => self::random(), 'abs' => abs( $x ), 'floor' => self::n( floor( $x ) ), 'ceil' => self::n( ceil( $x ) ), 'trunc' => self::trunc( $x ),
				'round' => self::round( $x ),
				'min' => self::min( ...$n ), 'max' => self::max( ...$n ), 'pow' => self::pow( $x, $n[1] ?? NAN ),
				'log', 'exp', 'log2', 'log10', 'log1p', 'expm1', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh', 'cbrt' => self::mathTranscendental( $method, $x ),
				'atan2' => self::atan2( $x, $n[1] ?? NAN ),
				'hypot' => self::hypot( ...$n ),
				'imul' => self::imul( $x, $n[1] ?? 0 ),
				'clz32' => self::clz32( $x ),
				'fround' => self::n( unpack( 'g', pack( 'g', $x ) )[1] ),
				'sqrt' => sqrt( $x ), 'sign' => self::sign( $x ),
				default => throw new JsError( 'Unsupported Math method ' . $method, 'TypeError' ),
			};
		}
		if ( 'Date' === $owner ) {
			return match ( $method ) {
				'now'   => self::now(),
				'UTC'   => JsDate::utc( ...$a ),
				'parse' => JsDate::parse( self::str( $get( 0 ) ) ),
				default => throw new JsError( 'Unsupported Date method ' . $method, 'TypeError' ),
			};
		}
		if ( 'Intl' === $owner ) {
			if ( in_array( $method, array( 'DateTimeFormat', 'NumberFormat', 'Collator' ), true ) ) {
				return JsIntl::construct( $method, $get( 0 ), $get( 1 ) );
			}
			throw new JsError( 'Unsupported Intl method ' . $method, 'TypeError' );
		}
		if ( 'Number' === $owner ) {
			return match ( $method ) {
				'isFinite' => self::isFinite( $get( 0 ) ), 'isInteger' => self::isInteger( $get( 0 ) ),
				'isNaN' => is_float( $get( 0 ) ) && is_nan( $get( 0 ) ),
				'isSafeInteger' => self::isInteger( $get( 0 ) ) && abs( $get( 0 ) ) <= 9007199254740991,
				'parseFloat' => self::parseFloat( self::str( $get( 0 ) ) ), 'parseInt' => self::parseInt( self::str( $get( 0 ) ), $get( 1 ) === JsUndefined::Value ? null : self::toNumber( $get( 1 ) ) ),
				default => throw new JsError( 'Unsupported Number method ' . $method, 'TypeError' ),
			};
		}
		if ( 'JSON' === $owner ) {
			$source = $get( 0 );
			$space  = is_string( $get( 2 ) ) || is_int( $get( 2 ) ) || is_float( $get( 2 ) ) ? $get( 2 ) : null;
			if ( 'stringify' === $method && $get( 1 ) instanceof JsArray ) {
				return self::json_picked( $source, $get( 1 ), $space ) ?? JsUndefined::Value;
			}
			if ( 'stringify' === $method && $get( 1 ) instanceof \Closure ) {
				$source = self::jsonReplaced( new JsObject( array( '' => $source ) ), '', $source, $get( 1 ), new \SplObjectStorage() );
			}
			return match ( $method ) {
				'parse' => $get( 1 ) instanceof \Closure && self::takes_two( $get( 1 ) )
					? self::json_revived( new JsObject( array( '' => self::jsonParse( self::str( $source ) ) ) ), '', $get( 1 ) )
					: self::jsonParse( self::str( $source ) ),
				'stringify' => self::jsonStringify( $source, $space ) ?? JsUndefined::Value,
				default => throw new JsError( 'Unsupported JSON method ' . $method, 'TypeError' ),
			};
		}
		throw new JsError( 'Unsupported static method ' . $owner . '.' . $method, 'TypeError' );
	}

	private static function dynamicCharCodeAt( string $value, int|float $index ): int|float { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$index = self::toInteger( $index );
		if ( self::ascii( $value ) ) {
			return $index < 0 || $index >= strlen( $value ) ? NAN : ord( $value[ (int) $index ] ); }
		$units = self::units( $value );
		if ( $index < 0 || $index >= intdiv( strlen( $units ), 2 ) ) {
			return NAN; }
		return unpack( 'v', substr( $units, 2 * (int) $index, 2 ) )[1];
	}

	public static function dynamicRegExpExec( RegExp $regexp, string $value ): ?JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$subject = $regexp->subject( $value );
		$match   = $regexp->execMatch( $subject );
		if ( null === $match ) {
			return null; }
		return self::match_result( $regexp, $subject, $value, $match );
	}

	/** `Array( n )` for code that reads its places as undefined; any other argument is the one element. */
	public static function emptySlots( mixed $length ): JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Called by compiled PHP, as the helpers around it.
		if ( ! is_int( $length ) && ! is_float( $length ) ) {
			return new JsArray( array( $length ) );
		}
		if ( $length < 0 || $length > 4294967295 || floor( (float) $length ) !== (float) $length ) {
			throw new JsError( 'Invalid array length', 'RangeError' );
		}
		return new JsArray( 0 === (int) $length ? array() : array_fill( 0, (int) $length, JsUndefined::Value ) );
	}

	/** An object from a module, which stays as the build saw it. */
	public static function frozen( JsObject $value ): JsObject {
		$value->freeze();
		return $value;
	}

	/** `Object( value )`: an object as it is, or a new one for null and undefined. */
	public static function toObject( JsArray $args ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Called by compiled PHP, as the helpers around it.
		$value = $args->a[0] ?? JsUndefined::Value;
		if ( self::isNullish( $value ) ) {
			return new JsObject();
		}
		if ( ! self::is_object_value( $value ) ) {
			throw new JsError( 'Object() around text, a number, a boolean, a symbol or a bigint is not supported', 'TypeError' );
		}
		return $value;
	}

	/** `key in Object( value )`, which also answers for the objects JavaScript puts around text, numbers and booleans. */
	public static function inObject( mixed $key, mixed $value ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Called by compiled PHP, as the helpers around it.
		if ( self::is_object_value( $value ) ) {
			return self::hasProperty( $key, $value ); }
		if ( self::isNullish( $value ) ) {
			return self::hasProperty( $key, new JsObject() ); }
		if ( JsSymbol::wellKnown( 'iterator' ) === $key ) {
			return is_string( $value ); }
		throw new JsError( 'Only Symbol.iterator can be looked for in Object() around text, a number or a boolean', 'TypeError' );
	}

	/** `Array( ...args )`. */
	public static function arrayConstructor( JsArray $args ): JsArray { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Called by compiled PHP, as the helpers around it.
		if ( 1 !== count( $args->a ) ) {
			return $args;
		}
		$made = self::emptySlots( $args->a[0] );
		if ( array() !== $made->a && ( is_int( $args->a[0] ) || is_float( $args->a[0] ) ) ) {
			throw new JsError( 'A list with empty places is not supported. Use Array.from({ length: n }, () => value)', 'TypeError' );
		}
		return $made;
	}

	/** `new Name(...)` for an ordinary function: an object of its own as `this`, unless it returns another one. */
	public static function constructFunction( \Closure $function, JsArray $args ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.functionFound -- Called by compiled PHP, as the helpers around it.
		$made   = new JsObject();
		$result = self::dynamicInvoke( $function, $made, $args );
		return self::is_object_value( $result ) ? $result : $made;
	}

	/** A constructor supplied by JavaScript must be an actual constructor value. */
	public static function construct_value( mixed $constructor, JsArray $args ): mixed {
		if ( $constructor instanceof \Closure && isset( self::$bound[ $constructor ] ) ) {
			[$target, $first] = self::$bound[ $constructor ];
			return self::construct_value( $target, new JsArray( array_merge( $first, $args->a ) ) );
		}
		// Only a function that reads `this` is known not to be an arrow function.
		if ( $constructor instanceof \Closure && isset( self::$receiver_methods[ $constructor ] ) && 'Function' === self::function_tag( $constructor ) ) {
			return self::constructFunction( $constructor, $args );
		}
		if ( ! $constructor instanceof JsClass && ! $constructor instanceof Node\Ctor && ! $constructor instanceof JsConstructor ) {
			throw new JsError( 'Value is not a supported constructor', 'TypeError' );
		}
		return self::dynamicConstruct( $constructor, $args );
	}

	public static function dynamicConstruct( mixed $constructor, JsArray $args ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$a = $args->a;
		if ( $constructor instanceof JsClass ) {
			return $constructor->construct( ...$a ); }
		if ( $constructor instanceof Node\Ctor ) {
			return $constructor->construct( $a );
		}
		if ( $constructor instanceof JsConstructor ) {
			$constructor = $constructor->name; }
		if ( is_string( $constructor ) ) {
			Builtins::check( 'constructor', $constructor, count( $a ) ); }
		if ( in_array( $constructor, JsBinary::GLOBALS, true ) ) {
			return JsBinary::construct( $constructor, $a ); }
		if ( 'Promise' === $constructor ) {
			return JsPromise::construct( $a[0] ?? JsUndefined::Value ); }
		if ( 'ReadableStream' === $constructor ) {
			return new JsReadableStream( ...$a ); }
		if ( 'WritableStream' === $constructor ) {
			return new JsWritableStream( ...$a ); }
		if ( 'TransformStream' === $constructor ) {
			return new JsTransformStream( ...$a ); }
		if ( in_array( $constructor, Builtins::ERROR_CONSTRUCTORS, true ) ) {
			$message = array_key_exists( 0, $a ) ? $a[0] : JsUndefined::Value;
			$text    = JsUndefined::Value === $message ? '' : self::str( $message );
			$options = $a[1] ?? JsUndefined::Value;
			if ( ( $options instanceof JsObject || $options instanceof JsArray || $options instanceof JsArguments )
				&& ( array_key_exists( 'cause', $options->p ) || $options instanceof JsObject && ( $options->class?->hasMethod( 'cause' ) ?? false ) ) ) {
				throw new JsError( 'Error cause is not supported', 'TypeError' );
			}
			return new JsError( $text, $constructor, JsUndefined::Value !== $message );
		}
		if ( 'RegExp' === $constructor ) {
			$source = array_key_exists( 0, $a ) ? $a[0] : JsUndefined::Value;
			$flags  = array_key_exists( 1, $a ) ? $a[1] : JsUndefined::Value;
			return new RegExp( $source instanceof RegExp ? $source->source : ( JsUndefined::Value === $source ? '' : self::str( $source ) ), JsUndefined::Value === $flags ? ( $source instanceof RegExp ? $source->flags : '' ) : self::str( $flags ) );
		}
		if ( is_string( $constructor ) && str_starts_with( $constructor, 'Intl.' ) ) {
			return JsIntl::construct( substr( $constructor, 5 ), $a[0] ?? JsUndefined::Value, $a[1] ?? JsUndefined::Value );
		}
		if ( 'Date' === $constructor ) {
			if ( count( $a ) > 1 ) {
				return JsDate::from_components( ...$a ); }
			$value = array_key_exists( 0, $a ) ? $a[0] : JsUndefined::Value;
			return new JsDate( array() === $a ? self::now() : ( $value instanceof JsDate ? $value->milliseconds : self::date( $value ) ) );
		}
		if ( 'AbortController' === $constructor ) {
			return new JsAbortController(); }
		$collection = match ( $constructor ) {
			'WeakMap' => new JsWeakMap(),
			'WeakSet' => new JsWeakSet(),
			'Map'     => new JsMap(),
			'Set'     => new JsSet(),
			default   => null,
		};
		if ( null !== $collection ) {
			if ( ! self::isNullish( $a[0] ?? null ) ) {
				self::populate_collection( $collection, $a[0] ); }
			return $collection;
		}
		if ( 'URL' === $constructor ) {
			return JsUrl::construct( ...$a ); }
		if ( 'URLSearchParams' === $constructor ) {
			return JsUrlSearchParams::construct( ...$a ); }
		if ( 'FormData' === $constructor ) {
			if ( array_key_exists( 0, $a ) && JsUndefined::Value !== $a[0] ) {
				throw new JsError( 'FormData requires a supported form or no constructor argument', 'TypeError' );
			}
			return new JsFormData();
		}
		if ( 'Headers' === $constructor ) {
			return FetchHeaders::construct( ...$a );
		}
		// `Boolean` reached through a stored reference (`const o = { B: Boolean }; new o.B(x)`)
		// escapes the build-time refusal. A wrapper object is truthy even around `false`, so a
		// primitive here would diverge silently; throw the build-time message instead.
		if ( $constructor === self::booleanFunction() ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			throw new JsError( "`new Boolean(...)` creates a wrapper object, which isn't supported; call `Boolean(value)` without `new` for a primitive boolean", 'TypeError' );
		}
		throw new JsError( 'Value is not a supported constructor', 'TypeError' );
	}

	public static function dynamicRegExpCall( JsArray $args ): RegExp { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		Builtins::check( 'global', 'RegExp', count( $args->a ) );
		if ( ( $args->a[0] ?? null ) instanceof RegExp && ( ! array_key_exists( 1, $args->a ) || JsUndefined::Value === $args->a[1] ) ) {
			return $args->a[0]; }
		return self::dynamicConstruct( 'RegExp', $args );
	}

	/** ToPrimitive for callers outside this trait (BigInt conversion). */
	public static function primitive( mixed $value, string $hint = 'default' ): mixed {
		return self::dynamicPrimitive( $value, $hint );
	}

	private static function dynamicPrimitive( mixed $value, string $hint = 'default' ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( $value instanceof JsDate ) {
			return 'number' === $hint ? $value->milliseconds : $value->toString();
		}
		if ( $value instanceof JsObject || $value instanceof JsArray || $value instanceof JsArguments ) {
			foreach ( 'string' === $hint ? array( 'toString', 'valueOf' ) : array( 'valueOf', 'toString' ) as $method ) {
				if ( array_key_exists( $method, $value->p ) ) {
					if ( ! $value->p[ $method ] instanceof \Closure ) {
						continue; }
					$result = self::dynamicInvoke( $value->p[ $method ], $value, new JsArray() );
				} elseif ( $value instanceof JsObject && $value->nullPrototype ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
					continue; } elseif ( $value instanceof JsObject && null !== $value->class
					&& ( $inherited = $value->class->readInherited( $value, $method, false ) ) !== JsClass::absent() ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
										// Class methods and Error.prototype.toString come before Object.prototype's.
						if ( ! $inherited instanceof \Closure ) {
							continue; }
						$result = self::dynamicInvoke( $inherited, $value, new JsArray() );
					} else {
						$result = self::dynamicCallMethod( $value, $method, new JsArray(), true ); }
					if ( ! self::is_object_value( $result ) ) {
						return $result; }
			}
			throw new JsError( 'Cannot convert object to primitive value', 'TypeError' );
		}
		if ( is_object( $value ) && ! $value instanceof JsUndefined && ! $value instanceof JsSymbol && ! $value instanceof JsBigInt ) {
			return self::str( $value ); }
		return $value;
	}

	public static function dynamicBinary( string $operator, mixed $left, mixed $right ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		// Two strings joined and two numbers compared need no conversion.
		if ( '+' === $operator && is_string( $left ) && is_string( $right ) ) {
			return $left . $right;
		}
		if ( ( is_int( $left ) || is_float( $left ) ) && ( is_int( $right ) || is_float( $right ) ) ) {
			switch ( $operator ) {
				case '<':
					return self::n( $left ) < self::n( $right );
				case '<=':
					return self::n( $left ) <= self::n( $right );
				case '>':
					return self::n( $left ) > self::n( $right );
				case '>=':
					return self::n( $left ) >= self::n( $right );
			}
		}
		if ( '===' === $operator || '!==' === $operator ) {
			$equal = self::strictEq( $left, $right );
			return '===' === $operator ? $equal : ! $equal; }
		if ( '==' === $operator || '!=' === $operator ) {
			$equal = self::looseEq( $left, $right );
			return '==' === $operator ? $equal : ! $equal; }
		// A date is text only beside `+`. Every other operator reads its number: `pass.expires < now`.
		$hint  = '+' === $operator ? 'default' : 'number';
		$left  = self::dynamicPrimitive( $left, $hint );
		$right = self::dynamicPrimitive( $right, $hint );
		if ( $left instanceof JsBigInt || $right instanceof JsBigInt ) {
			return self::bigintBinary( $operator, $left, $right ); }
		if ( in_array( $operator, array( '&', '|', '^', '<<', '>>', '>>>' ), true ) ) {
			return self::bitwise( $operator, $left, $right ); }
		if ( '+' === $operator ) {
			return is_string( $left ) || is_string( $right ) ? self::str( $left ) . self::str( $right ) : self::add( self::toNumber( $left ), self::toNumber( $right ) );
		}
		if ( in_array( $operator, array( '<', '<=', '>', '>=' ), true ) && is_string( $left ) && is_string( $right ) ) {
			$comparison = self::stringCompare( $left, $right );
			return match ( $operator ) {
				'<' => $comparison < 0, '<=' => $comparison <= 0, '>' => $comparison > 0, '>=' => $comparison >= 0 };
		}
		$a = self::toNumber( $left );
		$b = self::toNumber( $right );
		return match ( $operator ) {
			'-' => self::sub( $a, $b ), '*' => self::mul( $a, $b ), '/' => self::n( fdiv( $a, $b ) ), '%' => self::n( fmod( $a, $b ) ), '**' => self::pow( $a, $b ),
			'<' => $a < $b, '<=' => $a <= $b, '>' => $a > $b, '>=' => $a >= $b,
			default => throw new JsError( 'Unsupported JavaScript operator ' . $operator, 'TypeError' ),
		};
	}

	/**
	 * An operator on primitives where one is a BigInt (ECMAScript 13.15.3 ApplyStringOrNumericBinaryOperator).
	 * `+` with a string concatenates; relational and equality operators compare mathematically
	 * across BigInt, number and numeric strings; everything else needs two BigInts.
	 */
	private static function bigintBinary( string $operator, mixed $left, mixed $right ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( '+' === $operator && ( is_string( $left ) || is_string( $right ) ) ) {
			return self::str( $left ) . self::str( $right ); }
		if ( in_array( $operator, array( '<', '<=', '>', '>=', '==', '!=' ), true ) ) {
			$c = self::bigintCompare( $left, $right );
			if ( '==' === $operator || '!=' === $operator ) {
				return ( 0 === $c ) === ( '==' === $operator ); }
			if ( null === $c ) {
				return false; }
			return match ( $operator ) {
				'<' => $c < 0, '<=' => $c <= 0, '>' => $c > 0, '>=' => $c >= 0 };
		}
		if ( ! $left instanceof JsBigInt || ! $right instanceof JsBigInt ) {
			throw new JsError( 'Cannot mix BigInt and other types, use explicit conversions', 'TypeError' );
		}
		return match ( $operator ) {
			'+' => $left->add( $right ), '-' => $left->sub( $right ), '*' => $left->mul( $right ),
			'/' => $left->divRem( $right )[0], '%' => $left->divRem( $right )[1], '**' => $left->pow( $right ),
			'&', '|', '^' => $left->bitwise( $operator, $right ),
			'<<' => $left->shift( $right, true ), '>>' => $left->shift( $right, false ),
			'>>>' => throw new JsError( 'BigInts have no unsigned right shift, use >> instead', 'TypeError' ),
			default => throw new JsError( 'Unsupported JavaScript operator ' . $operator, 'TypeError' ),
		};
	}

	/** Mathematical comparison of a BigInt with a BigInt, number, string or boolean; null when unordered. */
	private static function bigintCompare( mixed $a, mixed $b ): ?int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$side    = static function ( mixed $v ): JsBigInt|int|float|null {
			if ( $v instanceof JsBigInt ) {
				return $v; }
			if ( is_string( $v ) ) {
				return JsBigInt::parse( $v ); }
			if ( is_bool( $v ) || null === $v ) {
				return $v ? 1 : 0; }
			if ( is_int( $v ) || is_float( $v ) ) {
				return $v; }
			return null;
		};
		[$x, $y] = array( $side( $a ), $side( $b ) );
		if ( null === $x || null === $y ) {
			return null; }
		if ( is_float( $x ) && is_nan( $x ) || is_float( $y ) && is_nan( $y ) ) {
			return null; }
		if ( ! $x instanceof JsBigInt && ! $y instanceof JsBigInt ) {
			return $x <=> $y; }
		$flip = ! $x instanceof JsBigInt;
		if ( $flip ) {
			[$x, $y] = array( $y, $x ); }
		if ( $y instanceof JsBigInt ) {
			$c = $x->compare( $y ); } elseif ( is_infinite( (float) $y ) ) {
			$c = $y > 0 ? -1 : 1; } else {
						// Compare with the number's integer part, then its fraction.
						$whole = $y < 0 ? ceil( (float) $y ) : floor( (float) $y );
						$c     = $x->compare( JsBigInt::fromNumber( $whole ) );
				if ( 0 === $c && (float) $y !== $whole ) {
					$c = $y > $whole ? -1 : 1; }
			}
			return $flip ? -$c : $c;
	}

	public static function looseEq( mixed $a, mixed $b ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( self::isNullish( $a ) || self::isNullish( $b ) ) {
			return self::isNullish( $a ) && self::isNullish( $b ); }
		$ta = self::typeOf( $a );
		$tb = self::typeOf( $b );
		if ( $ta === $tb ) {
			return self::strictEq( $a, $b ); }
		if ( 'bigint' === $ta || 'bigint' === $tb ) {
			$other = 'bigint' === $ta ? $b : $a;
			if ( is_object( $other ) && ! $other instanceof JsBigInt ) {
				return self::looseEq( 'bigint' === $ta ? $a : self::dynamicPrimitive( $a ), 'bigint' === $ta ? self::dynamicPrimitive( $b ) : $b ); }
			return self::bigintCompare( $a, $b ) === 0;
		}
		if ( is_bool( $a ) ) {
			return self::looseEq( (int) $a, $b ); }
		if ( is_bool( $b ) ) {
			return self::looseEq( $a, (int) $b ); }
		if ( 'function' === $ta && ( 'number' === $tb || 'string' === $tb ) ) {
			return self::looseEq( self::dynamicPrimitive( $a ), $b ); }
		if ( 'function' === $tb && ( 'number' === $ta || 'string' === $ta ) ) {
			return self::looseEq( $a, self::dynamicPrimitive( $b ) ); }
		if ( ( 'number' === $ta && 'string' === $tb ) || ( 'string' === $ta && 'number' === $tb ) ) {
			return self::strictEq( self::toNumber( $a ), self::toNumber( $b ) ); }
		if ( 'object' === $ta && ( 'string' === $tb || 'number' === $tb ) ) {
			return self::looseEq( self::dynamicPrimitive( $a ), $b ); }
		if ( 'object' === $tb && ( 'string' === $ta || 'number' === $ta ) ) {
			return self::looseEq( $a, self::dynamicPrimitive( $b ) ); }
		return false;
	}
}
