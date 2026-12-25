<?php

declare(strict_types=1);

namespace SpacePress;

/**
 * A WHATWG `Headers`: case-insensitive names, repeated names joined with ", ", iteration in sorted
 * name order. Each `set-cookie` stays a value of its own, as a comma can be part of one. Response headers are
 * immutable, as in fetch.
 */
final class FetchHeaders implements \JsonSerializable, \Stringable {

	/** @var array<string, string> lowercase name => combined value */
	private array $values = array();

	/** @var list<string> the `set-cookie` values, which `$values` has joined */
	private array $cookies = array();

	/** @var ?list<int|string> Sorted names, invalidated when names are added or removed. */
	private ?array $ordered_names = null;

	/**
	 * What fetch() received in the headers that describe the body before it was decoded, until the app sets its own.
	 *
	 * @var array<string, string>
	 */
	private array $wire = array();

	/** Generated PHP can use null for omitted headers. Explicit JavaScript null is invalid. */
	public static function construct( mixed $init = JsUndefined::Value ): self {
		if ( null === $init ) {
			throw new JsError( 'Headers constructor: expected an object, pairs or Headers', 'TypeError' );
		}
		return new self( $init );
	}

	public function __construct( mixed $init = null, private readonly bool $immutable = false ) {
		if ( null === $init || JsUndefined::Value === $init ) {
			return;
		}
		if ( $init instanceof self ) {
			$this->values  = $init->values;
			$this->cookies = $init->cookies;
			$this->wire    = $init->wire;
			return;
		}
		if ( $init instanceof JsMap ) {
			foreach ( $init->iterate() as [$name, $value] ) {
				$this->append( $name, $value );
			}
			return;
		}
		if ( is_object( $init ) && Js::has_native_iterator( $init ) ) {
			foreach ( Js::dynamicIterator( $init ) as $pair ) {
				if ( ! $pair instanceof JsArray && is_object( $pair ) ) {
					$pair = Js::dynamicIterable( $pair );
				}
				// Key conversion can change the second element before it is read.
				$name  = $pair instanceof JsArray && $pair->a ? Js::str( $pair->a[0] ) : null;
				$value = null !== $name && array_key_exists( 1, $pair->a ) ? Js::str( $pair->a[1] ) : null;
				if ( null === $value || count( $pair->a ) > 2 ) {
					throw new JsError( 'Headers constructor: expected name/value pair to be length 2', 'TypeError' );
				}
				$this->append( $name, $value );
			}
			return;
		}
		$pairs = $init instanceof JsObject ? $init->p : ( is_array( $init ) ? $init : null );
		if ( null === $pairs ) {
			throw new JsError( 'Headers constructor: expected an object, pairs or Headers', 'TypeError' );
		}
		foreach ( $pairs as $name => $value ) {
			$this->append( (string) $name, $value );
		}
	}

	/** @param array<string, string> $values lowercase names, already validated */
	public static function received( array $values ): self {
		$headers         = new self( immutable: true );
		$headers->values = $values;
		if ( isset( $values['set-cookie'] ) ) {
			$headers->cookies = array( $values['set-cookie'] );
		}
		$headers->wire   = array_intersect_key( $values, array_flip( array( 'content-encoding', 'content-length' ) ) );

		return $headers;
	}

	public function get( mixed $name ): ?string {
		return $this->values[ self::name( $name ) ] ?? null;
	}

	public function has( mixed $name ): bool {
		return isset( $this->values[ self::name( $name ) ] );
	}

	public function set( mixed $name, mixed $value ): void {
		$this->guard();
		$name  = self::name( $name );
		$value = self::value( $value );
		if ( ! isset( $this->values[ $name ] ) ) {
			$this->ordered_names = null;
		}
		$this->values[ $name ] = $value;
		if ( 'set-cookie' === $name ) {
			$this->cookies = array( $value );
		}
		unset( $this->wire[ $name ] );
	}

	public function append( mixed $name, mixed $value ): void {
		$this->guard();
		$name  = self::name( $name );
		$value = self::value( $value );
		if ( ! isset( $this->values[ $name ] ) ) {
			$this->ordered_names = null;
		}
		$this->values[ $name ] = isset( $this->values[ $name ] ) ? $this->values[ $name ] . ', ' . $value : $value;
		if ( 'set-cookie' === $name ) {
			$this->cookies[] = $value;
		}
	}

	public function delete( mixed $name ): void {
		$this->guard();
		$name = self::name( $name );
		if ( isset( $this->values[ $name ] ) ) {
			unset( $this->values[ $name ], $this->wire[ $name ] );
			$this->ordered_names = null;
			if ( 'set-cookie' === $name ) {
				$this->cookies = array();
			}
		}
	}

	/** `getSetCookie()` */
	public function get_set_cookie(): JsArray {
		return new JsArray( $this->cookies );
	}

	/** `forEach((value, name, headers) => ...)`, sorted by name. */
	public function forEach( \Closure $f ): void {
		foreach ( $this->pairs() as [$name, $value] ) {
			$f( $value, $name, $this );
		}
	}

	/** @return array<string, string> lowercase names in sorted order */
	public function sorted(): array {
		$values = $this->values;
		ksort( $values, SORT_STRING );

		return $values;
	}

	/** The headers a route sends with the decoded body. Of a received value the app appended to, only its own part is true. */
	public function for_route(): array {
		$values = $this->sorted();
		foreach ( $this->wire as $name => $received ) {
			$own = substr( $values[ $name ], strlen( $received ) + strlen( ', ' ) );
			if ( '' === $own ) {
				unset( $values[ $name ] );
			} else {
				$values[ $name ] = $own;
			}
		}

		return $values;
	}

	/**
	 * What iterating gives. Each step reads the current sorted list, since the loop can change the headers.
	 *
	 * @return \Generator<int, array{string, string}>
	 */
	public function pairs(): \Generator {
		for ( $i = 0; ; ++$i ) {
			if ( null === $this->ordered_names ) {
				$this->ordered_names = array_keys( $this->values );
				sort( $this->ordered_names, SORT_STRING );
			}
			$at   = array_search( 'set-cookie', $this->ordered_names, true );
			$more = false === $at ? 0 : max( 0, count( $this->cookies ) - 1 );
			$step = false === $at || $i < $at ? $i : max( $at, $i - $more );
			if ( ! isset( $this->ordered_names[ $step ] ) ) {
				return;
			}
			$name = $this->ordered_names[ $step ];
			yield array( (string) $name, 'set-cookie' === $name ? $this->cookies[ $i - $at ] : $this->values[ $name ] );
		}
	}

	public function entries_iterator(): \Generator {
		return $this->each( 'entries' );
	}

	/** What `keys()`, `values()` or `entries()` goes through. */
	public function each( string $what ): \Generator {
		foreach ( $this->pairs() as $pair ) {
			yield 'entries' === $what ? new JsArray( $pair ) : $pair[ 'keys' === $what ? 0 : 1 ];
		}
	}

	public function jsonSerialize(): \stdClass {
		return new \stdClass();
	}

	public function __toString(): string {
		return '[object Headers]';
	}

	private function guard(): void {
		if ( $this->immutable ) {
			throw new JsError( 'immutable', 'TypeError' );
		}
	}

	private static function name( mixed $name ): string {
		$name = is_string( $name ) ? $name : Js::str( $name );
		if ( preg_match( '/\A[!#$%&\'*+.^_`|~0-9A-Za-z-]+\z/', $name ) !== 1 ) {
			throw new JsError( "Headers: invalid header name \"$name\"", 'TypeError' );
		}

		return strtolower( $name );
	}

	/** Leading and trailing HTTP whitespace is removed; CR, LF and NUL are refused. */
	private static function value( mixed $value ): string {
		$value = is_string( $value ) ? $value : Js::str( $value );
		if ( 0 !== preg_match( '/[^\x00-\x{00FF}]/u', $value ) ) {
			throw new JsError( 'Headers: value must be a ByteString', 'TypeError' );
		}
		$value = trim( $value, " \t\n\r" );
		if ( strpbrk( $value, "\r\n\0" ) !== false ) {
			throw new JsError( 'Headers: invalid header value', 'TypeError' );
		}

		return $value;
	}
}
