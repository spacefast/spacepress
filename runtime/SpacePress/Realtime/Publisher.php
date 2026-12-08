<?php

declare(strict_types=1);

namespace SpacePress\Realtime;

interface Publisher {

	public function publish( array $notice ): void;
}
