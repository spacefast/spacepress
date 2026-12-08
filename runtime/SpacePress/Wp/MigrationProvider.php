<?php

declare(strict_types=1);

namespace SpacePress\Wp;

interface MigrationProvider {

	public function id(): string;

	public function cliOnly(): bool; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.

	public function describe(): string;
}
