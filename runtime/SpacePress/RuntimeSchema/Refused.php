<?php

declare(strict_types=1);

namespace SpacePress\RuntimeSchema;

final class Refused extends \SpacePress\HttpError {

	public function __construct( string $code, string $message, public readonly ?string $diagnostic = null, ?string $pointer = null, int $status = 422 ) {
		parent::__construct( $status, $code, $message, $pointer );
	}

	public static function rule( string $diagnostic, string $at, string $message ): self {
		return new self( 'schema_invalid', "$at: $message", $diagnostic );
	}

	public function verdict(): string {
		return $this->diagnostic ?? $this->errorCode; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}
}
