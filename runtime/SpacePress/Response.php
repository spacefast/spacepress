<?php

declare(strict_types=1);

namespace SpacePress;

/** An operation result, before either transport emits it. Streaming starts only after commit. */
final class Response {

	public readonly array $headers;

	private function __construct(
		public readonly int $status,
		public readonly mixed $data,
		public readonly string|\Closure|null $body,
		array ...$headers,
	) {
		// WordPress transports can read these directly without calling http().
		$this->headers = self::mergeHeaders( ...$headers );
	}

	public static function json( mixed $data, int $status = 200, array $headers = array() ): self {
		return new self( $status, JsUndefined::Value === $data ? null : $data, null, $headers );
	}

	/** A raw string or deferred emitter; the emitter must not perform database mutations. */
	public static function raw( string|\Closure $body, int $status = 200, array $headers = array() ): self {
		return new self( $status, null, $body, $headers );
	}

	public function withHeaders( array $headers ): self { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return new self( $this->status, $this->data, $this->body, $this->headers, $headers );
	}

	/** @return array{int, array<string, string>, string|\Closure} */
	public function http(): array {
		return array(
			$this->status,
			self::mergeHeaders( array( 'Content-Type' => null === $this->body ? 'application/json' : 'application/octet-stream' ), $this->headers ),
			$this->body ?? ( Js::jsonStringify( array( 'data' => $this->data ) ) ?? '{}' ),
		);
	}

	/** Case-insensitive names; later sets win, including explicit overrides of transport defaults. */
	public static function mergeHeaders( array ...$sets ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$out   = array();
		$names = array();
		foreach ( $sets as $headers ) {
			foreach ( $headers as $name => $value ) {
				$key = strtolower( $name );
				// Atomic forbids internal redirects, including those forwarded from upstream responses.
				if ( 'x-accel-redirect' === $key && ( ( defined( 'IS_ATOMIC' ) && IS_ATOMIC ) || defined( 'ATOMIC_SITE_ID' ) ) ) {
					continue;
				}
				unset( $out[ $names[ $key ] ?? $name ] );
				$names[ $key ] = $name;
				$out[ $name ]  = $value;
			}
		}

		return $out;
	}

	public static function emit( string|\Closure $body ): void {
		if ( $body instanceof \Closure ) {
			$body();
		} else {
			echo $body;
		}
	}
}
