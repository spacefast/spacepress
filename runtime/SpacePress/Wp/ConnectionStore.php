<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Dialect;

/**
 * The Store methods a WordPress-backed store answers straight from its connection: transactions,
 * after-commit callbacks, system statements and the SQL dialect. The class has `$db` and `$dialect`.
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
}
