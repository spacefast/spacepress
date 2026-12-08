<?php

declare(strict_types=1);

namespace SpacePress;

final class JsThrow extends JsError {

	public function __construct( public readonly mixed $value ) {
		parent::__construct( 'Uncaught ' . Js::thrownDescription( $value ), 'Error' );
	}
}
