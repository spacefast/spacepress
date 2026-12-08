<?php

declare(strict_types=1);

namespace SpacePress;

final class Dialect {

	public function __construct(
		public readonly string $name,
		/* phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name. */ public readonly string $quoteOpen,
		public readonly string $quoteClose, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		public readonly string $likeFn, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		/* phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name. */ public readonly bool $windowFunctions,
		/** MySQL only: the case-insensitive collation for ilike ('utf8mb4_0900_ai_ci' MySQL 8, 'utf8mb4_unicode_ci' MariaDB). */
		public readonly string $ciCollation = 'utf8mb4_0900_ai_ci', // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		/** `LIMIT` with no bound: MySQL's maximum row count, or the translator's largest signed integer. */
		public readonly string $noLimit = '18446744073709551615', // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		public readonly bool $translated = false,
	) {
	}

	public static function mysql( string $ciCollation = 'utf8mb4_0900_ai_ci' ): self { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		return new self( 'mysql', '`', '`', "%s LIKE ? COLLATE %s ESCAPE '\\\\'", true, $ciCollation ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	/**
	 * MySQL as the SQLite Database Integration plugin translates it (WordPress Playground, the fast
	 * suites, sites without a MySQL server): the same statements, except where the translator
	 * differs. `LIKE ... COLLATE ... ESCAPE` isn't accepted, so `like` is `LIKE BINARY` and `ilike` a
	 * plain (case-insensitive) `LIKE`; the unbounded LIMIT is SQLite's largest signed integer; and
	 * `DATE_FORMAT` seconds come out wrong, so dates are reshaped with string functions.
	 */
	public static function mysqlOnSqlite(): self { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return new self( 'mysql', '`', '`', '%s LIKE %s?', true, '', '9223372036854775807', true );
	}

	public function like( string $expr, bool $ci ): string {
		if ( $this->translated && $ci ) {
			// SQLite's LIKE folds ASCII only; SP_ILIKE (registered by Wp\Connection) folds Unicode as
			// the MySQL collations do.
			return "SP_ILIKE($expr, ?)";
		}
		$arg = match ( true ) {
			$this->translated => 'BINARY ',
			default => $ci ? $this->ciCollation : 'utf8mb4_bin', // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		};

		return sprintf( $this->likeFn, $expr, $arg ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	public function isoTimestamp( string $expr ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->translated
			? "CONCAT(REPLACE($expr, ' ', 'T'), '.000Z')"
			: "DATE_FORMAT($expr, '%Y-%m-%dT%H:%i:%s.000Z')";
	}

	public function isoDate( string $expr ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->translated
			? "CONCAT(SUBSTR($expr, 1, 4), '-', SUBSTR($expr, 5, 2), '-', SUBSTR($expr, 7, 2))"
			: "DATE_FORMAT(STR_TO_DATE($expr, '%Y%m%d'), '%Y-%m-%d')";
	}

	public function quote( string $ident ): string {
		return $this->quoteOpen . str_replace( $this->quoteClose, $this->quoteClose . $this->quoteClose, $ident ) . $this->quoteClose; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	public function writeLock(): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->translated ? '' : ' FOR UPDATE';
	}
}
