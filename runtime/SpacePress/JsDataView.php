<?php
declare(strict_types=1);
namespace SpacePress;

/** A JavaScript DataView over a shared JsArrayBuffer. */
final class JsDataView {

	private const BIG_METHODS = array(
		'setBigUint64',
		'setBigInt64',
		'getBigUint64',
		'getBigInt64',
	);

	private const TYPES = array(
		'Int8'    => 'Int8Array',
		'Uint8'   => 'Uint8Array',
		'Int16'   => 'Int16Array',
		'Uint16'  => 'Uint16Array',
		'Int32'   => 'Int32Array',
		'Uint32'  => 'Uint32Array',
		'Float32' => 'Float32Array',
		'Float64' => 'Float64Array',
	);

	public function __construct( public readonly JsArrayBuffer $buffer, public readonly int $offset, public readonly int $length ) {}

	public static function construct( array $a ): self {
		$buffer = $a[0] ?? JsUndefined::Value;
		if ( ! $buffer instanceof JsArrayBuffer ) {
			throw new JsError( 'First argument to DataView constructor must be an ArrayBuffer', 'TypeError' ); }
		$offset = JsArrayBuffer::byteCount( $a[1] ?? JsUndefined::Value );
		$size   = $buffer->byteLength();
		if ( $offset > $size ) {
			throw new JsError( 'Start offset ' . $offset . ' is outside the bounds of the buffer', 'RangeError' ); }
		$length_arg = array_key_exists( 2, $a ) ? $a[2] : JsUndefined::Value;
		$length     = JsUndefined::Value === $length_arg ? $size - $offset : JsArrayBuffer::byteCount( $length_arg );
		if ( $offset + $length > $size ) {
			throw new JsError( 'Invalid DataView length ' . $length, 'RangeError' ); }
		return new self( $buffer, $offset, $length );
	}

	public function bytes(): string {
		return substr( $this->buffer->bytes, $this->offset, $this->length ); }

	public function get( string $key ): mixed {
		return match ( $key ) {
			'buffer' => $this->buffer, 'byteLength' => $this->length, 'byteOffset' => $this->offset,
			default => null,
		};
	}

	public static function method( string $name ): bool {
		if ( in_array( $name, self::BIG_METHODS, true ) ) {
			return true;
		}
		return (bool) preg_match( '/^(?:get|set)(?:Int8|Uint8|Int16|Uint16|Int32|Uint32|Float32|Float64)$/D', $name );
	}

	public function call( string $name, array $a ): mixed {
		$kind = self::TYPES[ substr( $name, 3 ) ] ?? null;
		if ( ! self::method( $name ) ) {
			if ( 'toString' === $name || 'valueOf' === $name ) {
				return JsBinary::call( $this, $name, $a ); }
			throw new JsError( $name . ' is not a function', 'TypeError' );
		}
		$size   = null === $kind ? 8 : JsTypedArray::KINDS[ $kind ][0];
		$index  = is_int( $a[0] ?? null ) && $a[0] >= 0 ? $a[0] : JsArrayBuffer::byteCount( $a[0] ?? JsUndefined::Value );
		$write  = str_starts_with( $name, 'set' );
		$number = 0;
		if ( $write ) {
			$value = array_key_exists( 1, $a ) ? $a[1] : JsUndefined::Value;
			// Signed and unsigned setters store the same low 64 bits.
			$number = null === $kind ? (int) (string) JsBigInt::asIntN( 64, $value, true ) : Js::toNumber( $value );
		}
		$little = Js::truthy( $a[ $write ? 2 : 1 ] ?? JsUndefined::Value );
		if ( $index + $size > $this->length ) {
			throw new JsError( 'Offset is outside the bounds of the DataView', 'RangeError' ); }
		$at = $this->offset + $index;
		if ( ! $write && null === $kind ) {
			$bits  = unpack( $little ? 'P' : 'J', $this->buffer->bytes, $at )[1];
			$value = JsBigInt::fromInt( $bits );
			return 'getBigUint64' === $name && $bits < 0 ? $value->add( JsBigInt::literal( '18446744073709551616' ) ) : $value;
		}
		if ( $write ) {
			$bytes               = null === $kind ? pack( 'P', $number ) : JsTypedArray::encode( $kind, $number );
			$this->buffer->bytes = substr_replace( $this->buffer->bytes, $little ? $bytes : strrev( $bytes ), $at, $size );
			return JsUndefined::Value;
		}
		if ( 'Uint32Array' === $kind && $little ) {
			return unpack( 'V', $this->buffer->bytes, $at )[1]; }
		if ( 'Uint8Array' === $kind ) {
			return ord( $this->buffer->bytes[ $at ] ); }
		$bytes = substr( $this->buffer->bytes, $at, $size );
		return JsTypedArray::decode( $kind, $little ? $bytes : strrev( $bytes ) );
	}
}
