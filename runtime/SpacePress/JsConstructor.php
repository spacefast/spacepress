<?php
declare(strict_types=1);
namespace SpacePress;

final class JsConstructor {

	private static array $all = array();

	private function __construct( public readonly string $name ) {}

	public static function of( string $name ): self {
		return self::$all[ $name ] ??= new self( $name ); }
}
