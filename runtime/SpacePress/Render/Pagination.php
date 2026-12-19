<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Html;

/**
 * `<Pagination page pages param? />` (rendering.md §4.5): numbered links to the other pages of a
 * listing, as a `<nav>` that works without JavaScript and navigates inside the router region with
 * it (each link is a `<Link>`).
 *
 * - Each link is this page's URL with only `param` (default `page`) changed; the other query
 *   arguments stay. Page 1 drops the argument, so it has one URL, unless the page's `search`
 *   declares `param` with a default that is another page: there the bare URL is that page, and
 *   page 1 is named.
 * - The current page is `aria-current="page"` and not a link; Previous and Next carry `rel` and
 *   are absent at the ends rather than dead links.
 * - Many pages collapse to the first, the last and two either side of the current one, with an
 *   ellipsis between, so the list stays short at any count.
 */
final class Pagination {

	/** Pages shown either side of the current one before collapsing. */
	private const AROUND = 2;

	/** @var array<string, array<string, mixed>> the `search` fields the page being rendered declares ({@see declared()}) */
	private static array $fields = array();

	/**
	 * Sets the `search` fields of the page being rendered, and returns the ones set before.
	 *
	 * @param array<string, array<string, mixed>> $fields
	 * @return array<string, array<string, mixed>>
	 */
	public static function declared( array $fields ): array {
		$before       = self::$fields;
		self::$fields = $fields;

		return $before;
	}

	/** Whether this page's URL without `$param` shows a page other than the first. */
	private static function elsewhere( string $param ): bool {
		if ( ! isset( self::$fields[ $param ] ) ) {
			return false;
		}
		try {
			$unnamed = \SpacePress\Schema::normalizeFields( array( $param => self::$fields[ $param ] ), array(), '' )[ $param ] ?? null;
		} catch ( \SpacePress\HttpError ) {
			return false;
		}

		return is_int( $unnamed ) && 1 !== $unnamed;
	}

	public static function render( int|float $page, int|float $pages, string $param, mixed $class, mixed $label ): Html { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.classFound -- Preserve the existing PHP parameter name.
		$page  = (int) $page;
		$pages = (int) $pages;
		$class = is_string( $class ) ? $class : null;
		$label = is_string( $label ) ? $label : null;
		if ( $pages <= 1 ) {
			return Html::raw( '' );
		}
		$page  = max( 1, min( $page, $pages ) );
		$href  = self::href( $param );
		$items = array();
		if ( $page > 1 ) {
			$items[] = Html::element(
				'li',
				array( 'className' => 'spacepress-pagination-prev' ),
				Markup::link(
					array(
						'href' => $href( $page - 1 ),
						'rel'  => 'prev',
					),
					__( 'Previous' )
				)
			);
		}
		$last = 0;
		foreach ( self::shown( $page, $pages ) as $n ) {
			if ( $last > 0 && $n > $last + 1 ) {
				$items[] = Html::element(
					'li',
					array(
						'className'   => 'spacepress-pagination-gap',
						'aria-hidden' => 'true',
					),
					'…'
				);
			}
			$items[] = $n === $page
				? Html::element( 'li', array(), Html::element( 'span', array( 'aria-current' => 'page' ), (string) $n ) )
				: Html::element(
					'li',
					array(),
					Markup::link(
						array(
							'href'       => $href( $n ),
							/* translators: %d: Page number. */
							'aria-label' => sprintf( __( 'Page %d' ), $n ),
						),
						(string) $n
					)
				);
			$last    = $n;
		}
		if ( $page < $pages ) {
			$items[] = Html::element(
				'li',
				array( 'className' => 'spacepress-pagination-next' ),
				Markup::link(
					array(
						'href' => $href( $page + 1 ),
						'rel'  => 'next',
					),
					__( 'Next' )
				)
			);
		}

		return Html::element(
			'nav',
			array(
				'className'  => trim( 'spacepress-pagination ' . ( $class ?? '' ) ),
				'aria-label' => $label ?? __( 'Pagination' ),
			),
			Html::element( 'ol', array(), ...$items )
		);
	}

	/** @return list<int> the page numbers shown, ascending */
	private static function shown( int $page, int $pages ): array {
		$shown = array( 1, $pages );
		for ( $n = $page - self::AROUND; $n <= $page + self::AROUND; $n++ ) {
			if ( $n >= 1 && $n <= $pages ) {
				$shown[] = $n;
			}
		}
		$shown = array_values( array_unique( $shown ) );
		sort( $shown );

		return $shown;
	}

	/**
	 * Links to this page's path and query with `$param` set to a page number (dropped for page 1
	 * when the bare URL is page 1). The request's path and other arguments are read once.
	 *
	 * @return \Closure(int): string
	 */
	private static function href( string $param ): \Closure {
		$uri            = (string) ( $_SERVER['REQUEST_URI'] ?? '/' );
		[$path, $query] = array_pad( explode( '?', $uri, 2 ), 2, '' );
		// `<Link>` takes a path below the home URL, and the request's has the home path in front.
		$home = \SpacePress\Wp\AppRouter::homePath();
		if ( '' !== $home && ( $path === $home || str_starts_with( $path, $home . '/' ) ) ) {
			$path = substr( $path, strlen( $home ) );
			$path = '' === $path ? '/' : $path;
		}
		$kept = array();
		foreach ( \SpacePress\QueryString::parse( $query ) as [$name, $value] ) {
			// A form's flash marker is this visitor's alone: never carried into another URL.
			if ( $name !== $param && $name !== Forms::MARKER ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				$kept[] = rawurlencode( $name ) . '=' . rawurlencode( $value );
			}
		}
		$named = self::elsewhere( $param );

		return static function ( int $n ) use ( $path, $kept, $named, $param ): string {
			if ( $n > 1 || $named ) {
				$kept[] = rawurlencode( $param ) . '=' . $n;
			}

			return $path . ( array() === $kept ? '' : '?' . implode( '&', $kept ) );
		};
	}
}
