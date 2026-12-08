<?php
declare(strict_types=1);
namespace SpacePress\Node;

interface Dispatch {

	public function read( string $key ): mixed;

	public function invoke( string $name, array $args ): mixed;
}
