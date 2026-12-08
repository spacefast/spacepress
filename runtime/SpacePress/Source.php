<?php

declare(strict_types=1);

namespace SpacePress;

final class Source {

	public function __construct(
		public readonly string $table,
		public readonly string $baseWhere, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		public readonly array $columns,
	) {
	}

	public static function plain( Dialect $d, string $quotedTable, array $columnSpecs, bool $textBooleans = false ): self { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$refs = array();
		foreach ( $columnSpecs as $name => $col ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$physical      = (string) ( $col['column'] ?? $name );
			$expr          = '{a}.' . $d->quote( $physical );
			$cmp           = $textBooleans && 'boolean' === $col['type'] // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				? "CASE CAST($expr AS CHAR) WHEN 'true' THEN '1' WHEN 'false' THEN '0' ELSE CAST($expr AS CHAR) END"
				: '';
			$refs[ $name ] = new ColumnRef( $expr, '', $cmp, ColumnRef::kindFor( $col['type'] ) );
		}

		return new self( $quotedTable, '', $refs ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}
}
