<?php

declare(strict_types=1);

namespace SpacePress\Wp\Abilities;

use SpacePress\HttpError;
use SpacePress\Js;

final class Call {

	public static function run( string $name, mixed $input ): mixed {
		if ( ! function_exists( 'wp_has_ability' ) || ! wp_has_ability( $name ) ) {
			throw new HttpError( 503, 'ability_unavailable', "The ability '$name' is not registered on this site" );
		}
		$result = wp_get_ability( $name )->execute( self::wire( $input ) );
		if ( $result instanceof \WP_Error ) {
			Invoke::throw( $result );
		}

		return self::value( $result );
	}

	private static function wire( mixed $input ): mixed {
		if ( null === $input || \SpacePress\JsUndefined::Value === $input ) {
			return null;
		}
		$json = Js::jsonStringify( $input ) ?? 'null';

		return json_decode( $json, true, 512, JSON_THROW_ON_ERROR );
	}

	private static function value( mixed $result ): mixed {
		$json = wp_json_encode( $result );
		if ( false === $json ) {
			throw new HttpError( 500, 'ability_result_invalid', 'The ability returned a value that is not JSON' );
		}

		return Js::jsonParse( $json );
	}
}
