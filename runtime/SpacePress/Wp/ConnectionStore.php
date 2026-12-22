<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Dialect;

/**
 * The Store methods a WordPress-backed store answers straight from its connection: transactions,
 * after-commit callbacks, system statements and the SQL dialect. The class has `$db` and `$dialect`.
 * A store that keeps revisions or scheduled rows, or whose storage shows unique values, overrides the
 * answers here. `readGuards` has none: each store states its own visibility.
 */
trait ConnectionStore {

	public function afterCommit( callable $fn ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Store interface method name. Preserve the existing PHP parameter name.
		$this->db->afterCommit( $fn );
	}

	public function applySystemStatements( array $statements ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Store interface method name.
		$this->db->applySystemStatements( $statements );
	}

	public function transaction( callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		return $this->db->transaction( $fn );
	}

	public function dialect(): Dialect {
		return $this->dialect;
	}

	public function showsUnique( string $collection, string $column, \SpacePress\Viewer $viewer ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Store interface method name.
		return false;
	}

	public function revisions( string $collection, int|string $pk ): array {
		return array();
	}

	public function revisionWrite( string $collection, int|string $pk, array $encodedRow, ?int $userId, array $meta = array() ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Store interface method name. Preserve the existing PHP variable name.
	}

	public function revision( string $collection, int|string $pk, int $revisionId, bool $byVersion = false ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		return null;
	}

	public function promoteDue( string $collection, string $nowIso ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Store interface method name. Preserve the existing PHP variable name.
		return array();
	}
}
