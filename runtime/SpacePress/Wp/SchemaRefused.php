<?php

declare(strict_types=1);

namespace SpacePress\Wp;

final class SchemaRefused extends \SpacePress\HttpError {

	public function __construct( public readonly array $refusals ) {
		parent::__construct(
			409,
			'schema_refused',
			implode(
				' ',
				array_map(
					static fn ( array $r ): string => $r['message'] . ' ' . $r['fix'],
					$refusals,
				)
			)
		);
	}

	public function drops(): array {
		return array_values(
			array_map(
				static fn ( array $r ): string => $r['drop'],
				array_filter( $this->refusals, static fn ( array $r ): bool => isset( $r['drop'] ) ),
			)
		);
	}
}
