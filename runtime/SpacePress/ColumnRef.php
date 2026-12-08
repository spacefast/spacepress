<?php

declare(strict_types=1);

namespace SpacePress;

final class ColumnRef {

	public function __construct(
		public readonly string $expr,
		public readonly string $join,
		public readonly string $cmpExpr, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		public readonly string $kind,
		public readonly string $join_key = '',
	) {
	}

	public static function kindFor( string $type ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return match ( $type ) {
			'json', 'group', 'repeater', 'blocks' => 'json',
			'mediaList', 'select' => 'serialized-list',
			default => 'scalar',
		};
	}
}
