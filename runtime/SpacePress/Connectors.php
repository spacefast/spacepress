<?php

declare(strict_types=1);

namespace SpacePress;

use SpacePress\Jobs\Jobs;

final class Connectors {

	public const JOB      = 'spacepress.connector';
	private const RETRIES = 8;

	public static function call( string $role, string $tool, mixed $args = null ): mixed {
		[$role, $tool, $payload] = self::request( $role, $tool, $args );
		$result                  = self::invoke( $role, $tool, $payload, array( 'mode' => 'call' ) );
		if ( $result instanceof \WP_Error ) {
			$data   = $result->get_error_data();
			$status = is_array( $data ) && is_int( $data['status'] ?? null ) ? $data['status'] : 502;
			$code   = (string) ( $result->get_error_code() ?: 'connector_error' ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
			throw new HttpError( $status, $code, $result->get_error_message() ?: 'Connector call failed.' ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		}

		return Seam::toJs( $result, array( 'type' => 'json' ) );
	}

	public static function enqueue( string $role, string $tool, mixed $args = null, array|JsObject|null $opts = null ): JsObject {
		[$role, $tool, $payload] = self::request( $role, $tool, $args );
		$opts                    = null === $opts ? array() : Seam::toPhp( $opts );
		if ( ! is_array( $opts ) ) {
			throw HttpError::invalidInput( 'Connector options must be an object.', '/opts' );
		}
		foreach ( array_keys( $opts ) as $name ) {
			if ( ! in_array( $name, array( 'key', 'delay' ), true ) ) {
				throw HttpError::invalidInput( "Unknown connector option $name.", '/opts/' . $name );
			}
		}
		$opts = array_filter( $opts, static fn ( mixed $value ): bool => null !== $value && JsUndefined::Value !== $value );
		$job  = Jobs::enqueue(
			self::JOB,
			array(
				'role' => $role,
				'tool' => $tool,
				'args' => $payload,
			),
			$opts
		);

		return new JsObject( array( 'id' => $job['id'] ) );
	}

	public static function spec(): array {
		return array(
			'input'   => array(
				'role' => array(
					'type'    => 'text',
					'notNull' => true,
				),
				'tool' => array(
					'type'    => 'text',
					'notNull' => true,
				),
				'args' => array(
					'type'    => 'json',
					'notNull' => true,
				),
			),
			'handler' => self::deliver( ... ),
			'retries' => self::RETRIES,
			'agents'  => false,
		);
	}

	public static function deliver( array $input, array $ctx ): void {
		$args = json_decode( (string) Js::jsonStringify( $input['args'] ?? null ), true );
		$role = $input['role'] ?? null;
		$tool = $input['tool'] ?? null;
		if ( ! is_string( $role ) || ! is_string( $tool ) || ! is_array( $args ) ) {
			throw new \RuntimeException( 'Queued connector call is missing' );
		}
		$result = self::invoke(
			$role,
			$tool,
			$args,
			array(
				'mode'    => 'queued',
				'jobId'   => $ctx['jobId'] ?? null,
				'attempt' => $ctx['attempt'] ?? null,
			)
		);
		if ( null === $result ) {
			throw new \RuntimeException( 'No connector answered ' . $role . ':' . $tool . ' (sp_connectors_call returned null)' );
		}
		if ( $result instanceof \WP_Error ) {
			throw new \RuntimeException( 'Connector ' . $role . ':' . $tool . ' failed: ' . ( $result->get_error_message() ?: $result->get_error_code() ) ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		}
	}

	private static function request( string $role, string $tool, mixed $args ): array {
		$role = trim( $role );
		$tool = trim( $tool );
		if ( '' === $role ) {
			throw HttpError::invalidInput( 'Connector role must be a non-empty string.', '/role' );
		}
		if ( '' === $tool ) {
			throw HttpError::invalidInput( 'Connector tool must be a non-empty string.', '/tool' );
		}
		if ( ! self::connected() ) {
			throw new HttpError( 503, 'connectors_unavailable', 'This host has not connected a connectors transport (sp_connectors_call).' );
		}
		$payload = array();
		if ( null !== $args && JsUndefined::Value !== $args ) {
			$converted = Seam::toPhp( $args );
			if ( ! is_array( $converted ) ) {
				throw HttpError::invalidInput( 'Connector arguments must be an object.', '/args' );
			}
			$payload = self::without_undefined( $converted );
		}

		return array( $role, $tool, $payload );
	}

	private static function invoke( string $role, string $tool, array $args, array $context ): mixed {
		if ( ! self::connected() ) {
			throw new HttpError( 503, 'connectors_unavailable', 'This host has not connected a connectors transport (sp_connectors_call).' );
		}

		return apply_filters( 'sp_connectors_call', null, $role, $tool, $args, $context );
	}

	private static function without_undefined( array $value ): array {
		$out = array();
		foreach ( $value as $key => $item ) {
			if ( JsUndefined::Value === $item ) {
				continue;
			}
			$out[ $key ] = is_array( $item ) ? self::without_undefined( $item ) : $item;
		}

		return array_is_list( $value ) ? array_values( $out ) : $out;
	}

	private static function connected(): bool {
		return function_exists( 'has_filter' ) && has_filter( 'sp_connectors_call' ) !== false;
	}
}
