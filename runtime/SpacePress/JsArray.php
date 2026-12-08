<?php
declare(strict_types=1);
namespace SpacePress;
final class JsArray {

	public array $p = array();
	public bool $frozen = false;

	public function __construct( public array $a = array() ) {}
}
