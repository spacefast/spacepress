<?php

declare(strict_types=1);

namespace SpacePress;

interface Auth {

	public function resolve( array $headers ): ?array;

	public function user( int $id ): ?array;
}
