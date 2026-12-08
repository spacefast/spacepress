<?php

declare(strict_types=1);

namespace SpacePress;

final class SqlPredicate {

	public function __construct( public readonly string $sql, public readonly array $params = array() ) {
	}
}
