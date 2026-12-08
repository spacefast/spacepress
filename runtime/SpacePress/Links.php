<?php

declare(strict_types=1);

namespace SpacePress;

interface Links {

	public function linkTable( string $join ): string; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.

	public function links( string $join, string $by, array $ids, bool $forUpdate = false ): array; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.

	public function setLinks( string $join, int|string $owner, array $targets ): void; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.

	public function unlink( string $join, string $by, int|string $id ): void;
}
