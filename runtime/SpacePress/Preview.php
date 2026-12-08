<?php

declare(strict_types=1);

namespace SpacePress;

final class Preview {

	private static bool $on      = false;
	private static bool $seeding = false;

	public static function bind( bool $on ): void {
		self::$on = $on;
	}

	public static function on(): bool {
		return self::$on;
	}

	public static function seeding( callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		$was           = self::$seeding;
		self::$seeding = true;
		try {
			return $fn();
		} finally {
			self::$seeding = $was;
		}
	}

	public static function quiet(): bool {
		return self::$on && self::$seeding;
	}
}
