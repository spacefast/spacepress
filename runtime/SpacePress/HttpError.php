<?php

declare(strict_types=1);

namespace SpacePress;

/** An error that maps directly onto an RFC 9457 problem response. */
class HttpError extends \Exception {

	public function __construct(
		public readonly int $status,
		public readonly string $errorCode, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		string $message,
		public readonly ?string $pointer = null,
		?\Throwable $previous = null,
		/** @var list<string> every field of the unique index a `unique_violation` is about, when they are known */
		public readonly array $fields = array(),
	) {
		parent::__construct( $message, 0, $previous );
	}

	public static function invalidInput( string $message, ?string $pointer = null ): self {
		return new self( 422, 'invalid_input', $message, $pointer );
	}

	public static function invalidQuery( string $message, ?string $pointer = null ): self {
		return new self( 400, 'invalid_query', $message, $pointer );
	}

	public static function notFound( string $message ): self {
		return new self( 404, 'not_found', $message );
	}

	/** The viewer's account is suspended (or its identity failed to resolve). */
	public static function suspended(): self {
		return new self( 403, 'suspended', 'This account is suspended' );
	}

	/** RFC 6901 pointer segment. */
	public static function seg( string|int $key ): string {
		return '/' . strtr(
			(string) $key,
			array(
				'~' => '~0',
				'/' => '~1',
			)
		);
	}
}
