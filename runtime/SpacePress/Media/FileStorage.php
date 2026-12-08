<?php

declare(strict_types=1);

namespace SpacePress\Media;

interface FileStorage {

	public function secret(): string;

	public function unavailable(): ?string;

	public function store( string $tmpPath, string $rel ): void; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.

	public function insert( array $row ): int;

	public function getMany( array $ids, bool $including_retired = false ): array; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.

	public function set_retired( int $id, bool $retired ): void;

	public function intact( array $row ): bool;

	public function stream( string $rel ): \Closure;

	public function apiUrl( string $route ): string; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.

	public function describe(): array;
}
