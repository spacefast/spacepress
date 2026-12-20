<?php

declare(strict_types=1);

namespace SpacePress\Identity;

final class Failure extends \RuntimeException {

	public function __construct(
		public readonly string $kind,
		string $message,
		public readonly int $status = 400,
	) {
		parent::__construct( $message );
	}
	/** The same refusal as a WordPress error, its status as the REST response's. */
	public function wpError(): \WP_Error { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match Identity camelCase helper naming.
		return new \WP_Error( $this->kind, $this->getMessage(), array( 'status' => $this->status ) );
	}
}
