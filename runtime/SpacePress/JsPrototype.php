<?php
declare(strict_types=1);
namespace SpacePress;

final class JsPrototype {

	public function __construct( public readonly ?JsClass $class ) {} // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.classFound -- Preserve the existing PHP parameter name.

	public static function object_prototype(): self {
		static $prototype;
		return $prototype ??= new self( null );
	}
}
