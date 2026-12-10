<?php

declare(strict_types=1);

namespace SpacePress\Sync;

use SpacePress\HttpError;

/**
 * Deterministic refusal while applying seed content (schema validation, missing reference,
 * invalid seed file, or an app hook error). The entire seed transaction has rolled back, so
 * hosts can distinguish a refused build from an uncertain crash or transient database/lock error.
 */
final class SeedRefused extends HttpError {

	public function __construct(
		string $error_code,
		string $message,
		?string $pointer = null,
		public readonly ?string $filePath = null, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Match public readonly camelCase properties.
		public readonly ?string $collection = null,
		?\Throwable $previous = null,
	) {
		parent::__construct( 422, $error_code, $message, $pointer, $previous );
	}
}
