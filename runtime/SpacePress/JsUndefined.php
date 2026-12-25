<?php
declare(strict_types=1);
namespace SpacePress;

enum JsUndefined {

	case Value;

	/** The same value, as the default of a parameter that has one in JavaScript: `length` stops counting there. */
	public const OMITTED = self::Value;
}
