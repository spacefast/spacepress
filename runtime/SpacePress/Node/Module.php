<?php
declare(strict_types=1);
namespace SpacePress\Node;

use SpacePress\Js;
use SpacePress\JsArray;
use SpacePress\JsError;
use SpacePress\JsUndefined;

final class Module implements Dispatch {

	private const MODULES = array(
		'crypto'         => array( Crypto::class, KeyObject::class, Sign::class, Cipher::class ),
		'webcrypto'      => array( Subtle::class ),
		'buffer'         => array( Buffer::class ),
		'path'           => array( Path::class ),
		'querystring'    => array( QueryString::class ),
		'string_decoder' => array( StringDecoder::class ),
		'util'           => array( Util::class ),
		'events'         => array( Events::class ),
		'zlib'           => array( Zlib::class ),
		'spacepress/server.bytes' => array( \SpacePress\ServerBytes::class ),
	);

	private static array $modules = array();
	private static array $members = array();
	private static array $methods = array();

	private function __construct( public readonly string $name ) {}

	public static function get( string $name ): self {
		if ( ! isset( self::$modules[ $name ] ) ) {
			if ( ! isset( self::MODULES[ $name ] ) ) {
				throw JsError::node( "No such built-in module: node:$name", 'Error', 'ERR_UNKNOWN_BUILTIN_MODULE' );
			}
			self::$modules[ $name ] = new self( $name );
			foreach ( self::MODULES[ $name ] as $class ) {
				self::register( $name, $class::exports() );
			}
		}
		return self::$modules[ $name ];
	}

	public static function register( string $name, array $members ): void {
		self::$members[ $name ] = ( self::$members[ $name ] ?? array() ) + $members;
	}

	public function member( string $key ): mixed {
		return array_key_exists( $key, self::$members[ $this->name ] ) ? self::$members[ $this->name ][ $key ] : JsUndefined::Value;
	}

	public function call( string $key, array $args ): mixed {
		$member = $this->member( $key );
		if ( ! $member instanceof \Closure ) {
			if ( 'toString' === $key || 'valueOf' === $key ) {
				return self::inherited( $this, $key ); }
			throw new JsError( "$this->name.$key is not a function", 'TypeError' );
		}
		return $member( ...$args );
	}

	public function read( string $key ): mixed {
		return $this->member( $key ); }

	public function invoke( string $name, array $args ): mixed {
		return $this->call( $name, $args ); }

	public function keys(): array {
		return array_keys( self::$members[ $this->name ] ); }

	public static function method( string $key, \Closure $call ): \Closure {
		if ( ! isset( self::$methods[ $key ] ) ) {
			$invoke                = static fn ( mixed $this_arg, JsArray $args ): mixed => $call( $this_arg, $args->a );
			self::$methods[ $key ] = Js::dynamicMethodFunction( static fn ( ...$args ) => $invoke( JsUndefined::Value, new JsArray( $args ) ), $invoke );
		}
		return self::$methods[ $key ];
	}

	public static function inherited( object $receiver, string $name ): mixed {
		return match ( $name ) {
			'toString' => Js::dynamicObjectTag( $receiver ),
			'valueOf' => $receiver,
			default => throw new JsError( $name . ' is not a function', 'TypeError' ),
		};
	}
}
