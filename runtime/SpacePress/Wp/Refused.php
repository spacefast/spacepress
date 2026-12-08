<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\HttpError;

final class Refused extends \RuntimeException {

	public function __construct( public readonly HttpError $error ) {
		parent::__construct( $error->getMessage() );
	}
}
