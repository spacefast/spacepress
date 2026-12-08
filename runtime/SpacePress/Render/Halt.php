<?php

declare(strict_types=1);

namespace SpacePress\Render;

final class Halt extends \RuntimeException {

	private function __construct( public readonly int $status, public readonly ?string $location ) {
		parent::__construct( null === $location ? 'not found' : "redirect to $location" );
	}

	public static function notFound(): never {
		throw new self( 404, null );
	}

	public static function notFoundSignal(): self {
		return new self( 404, null );
	}

	public static function redirect( string $url, int $status ): never {
		if ( ! \SpacePress\Html::safeUrl( $url ) ) {
			throw new \SpacePress\JsError( "redirect() can't go to \"$url\": use a path or an http(s) URL", 'Error' );
		}
		throw new self( $status, $url );
	}
}
