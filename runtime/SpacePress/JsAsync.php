<?php

declare(strict_types=1);

namespace SpacePress;

trait JsAsync {

	public static function thrownValue( JsError $error ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $error instanceof JsThrow ? $error->value : $error;
	}

	public static function throwable( mixed $value ): JsError {
		return $value instanceof JsError ? $value : new JsThrow( $value );
	}

	public static function caughtError( JsError $error ): JsError|JsObject { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( $error instanceof JsThrow ) {
			if ( self::isError( $error->value ) ) {
				return $error->value; }
			throw new JsError( 'A non-Error value was thrown into typed code: ' . self::thrownDescription( $error->value ), 'TypeError' );
		}
		return $error;
	}

	public static function thrownDescription( mixed $value ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return match ( true ) {
			is_string( $value ) => $value,
			null === $value, JsUndefined::Value === $value, is_bool( $value ), is_int( $value ), is_float( $value ) => self::str( $value ),
			default => self::dynamicObjectTag( $value ),
		};
	}

	public static function invokeWithReceiver( mixed $function, mixed $receiver, array $args ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.functionFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		return self::dynamicInvoke( $function, $receiver, new JsArray( $args ) );
	}
}
