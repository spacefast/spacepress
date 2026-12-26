<?php

declare(strict_types=1);

namespace SpacePress\Render;

/**
 * `notFound()` and `redirect()` from "spacepress/app": they stop the render, and the app router answers
 * with the not-found page or the redirect (docs/spec/rendering.md §2). Thrown past the author's own
 * `try`/`catch`, since compiled code catches only `SpacePress\JsError`.
 */
final class Halt extends \RuntimeException {

	private function __construct( public readonly int $status, public readonly ?string $location, public readonly ?array $matched_head = null ) {
		parent::__construct( null === $location ? 'not found' : "redirect to $location" );
	}

	public static function notFound(): never {
		throw new self( 404, null );
	}

	/** @param ?array{title:string,description:string} $matched_head What Next.js restores in the browser after the 404. */
	public static function notFoundSignal( ?array $matched_head = null ): self {
		return new self( 404, null, $matched_head );
	}

	public static function redirect( string $url, int $status ): never {
		if ( ! \SpacePress\Html::safeUrl( $url ) ) {
			throw new \SpacePress\JsError( "redirect() can't go to \"$url\": use a path or an http(s) URL", 'Error' );
		}
		throw new self( $status, $url );
	}
}
