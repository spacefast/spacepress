<?php

declare(strict_types=1);

namespace SpacePress;

final class BulkUpdate {

	public array $pending;
	public array $done = array();
	public ?string $current = null;

	public function __construct(
		public readonly string $collection,
		public readonly array $spec,
		public readonly array $set,
		public readonly ?Viewer $viewer,
		array $keys,
		public readonly ?Viewer $errorViewer = null, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		public readonly bool $lock_rows = false,
	) {
		$this->pending = array_fill_keys( $keys, true );
	}
}
