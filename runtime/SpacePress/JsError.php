<?php

declare(strict_types=1);

namespace SpacePress;

class JsError extends \Exception {

	public ?JsArray $errors = null;

	public ?string $node_code = null;

	public ?string $errorCode = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Match HttpError::$errorCode.

	public ?int $httpStatus = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Match JsError camelCase properties.

	public static function node( string $message, string $name, string $code ): self {
		$error            = new self( $message, $name );
		$error->node_code = $code;
		return $error;
	}

	public static function host( int $status, string $code, string $message, string $name = 'TypeError' ): self {
		$error             = new self( $message, $name );
		$error->errorCode  = $code; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Match HttpError::$errorCode.
		$error->httpStatus = $status; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Match JsError camelCase properties.
		return $error;
	}

	public function __construct( string $message, public readonly string $jsName = 'Error', public bool $hasMessage = true ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		parent::__construct( $message );
	}

	/** `delete error.message`: reads fall back to Error.prototype.message, the empty string. */
	public function deleteMessage(): void {
		$this->message    = '';
		$this->hasMessage = false; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	public function __serialize(): array {
		return array( $this->getMessage(), $this->jsName, $this->hasMessage, $this->node_code, $this->errorCode, $this->httpStatus ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	public function __unserialize( array $data ): void {
		$this->__construct( $data[0], $data[1], $data[2] );
		$this->node_code  = $data[3] ?? null;
		$this->errorCode  = $data[4] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Match HttpError::$errorCode.
		$this->httpStatus = $data[5] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Match JsError camelCase properties.
	}
}
