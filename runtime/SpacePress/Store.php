<?php

declare(strict_types=1);

namespace SpacePress;

interface Store {

	public function transaction( callable $fn ): mixed; // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.

	public function afterCommit( callable $fn ): void; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.

	public function applySystemStatements( array $statements ): void; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.

	public function select( string $collection, array $q ): array;

	public function insert( string $collection, array $values ): int|string;

	public function update( string $collection, int|string $pk, array $values ): void;

	public function delete( string $collection, int|string $pk ): void;

	public function dialect(): Dialect;

	public function source( string $collection ): Source;

	public function readGuards( string $collection, Viewer $viewer, bool $forSelect = false ): array; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.

	public function showsUnique( string $collection, string $column, Viewer $viewer ): bool; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.

	public function globalRead( string $name ): ?array; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.

	public function globalWrite( string $name, array $values ): void; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.

	public function revisions( string $collection, int|string $pk ): array;

	public function revisionWrite( string $collection, int|string $pk, array $encodedRow, ?int $userId, array $meta = array() ): void; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.

	public function revision( string $collection, int|string $pk, int $revisionId, bool $byVersion = false ): ?array; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.

	public function promoteDue( string $collection, string $nowIso ): array; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.

	public function mapError( \Throwable $e ): \Throwable; // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
}
