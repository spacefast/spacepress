<?php

declare(strict_types=1);

namespace SpacePress\Wp;

final class Locked extends \SpacePress\HttpError {

	public function __construct( public readonly int $holderId, public readonly string $holder ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		parent::__construct( 409, 'locked', ( '' === $holder ? 'Another user' : $holder ) . ' is editing this item; retry later, or send takeover: true to take over' );
	}

	public function details(): array {
		return array(
			'holder' => array(
				'id'   => $this->holderId, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				'name' => $this->holder,
			),
		);
	}
}
