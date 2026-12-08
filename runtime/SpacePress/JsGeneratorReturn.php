<?php

declare(strict_types=1);

namespace SpacePress;

final class JsGeneratorReturn extends \Exception {

	public function __construct( public readonly mixed $value ) {
		parent::__construct( 'generator return' );
	}
}
