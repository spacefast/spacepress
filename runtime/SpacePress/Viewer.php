<?php

declare(strict_types=1);

namespace SpacePress;

final class Viewer {

	public function __construct( public readonly ?array $user ) {
	}
}
