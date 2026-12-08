<?php

declare(strict_types=1);

namespace SpacePress\Wp;

final class StaleRevision extends \SpacePress\HttpError {

	public function __construct( public readonly string $current, public readonly array $changed ) {
		parent::__construct( 409, 'stale_revision', 'This item changed since you read it; read it again and retry with its new _rev', '/' . Rev::FIELD );
	}

	public function details(): array {
		return array(
			Rev::FIELD => $this->current,
			'changed'  => $this->changed,
		);
	}
}
