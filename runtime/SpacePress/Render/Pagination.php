<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Html;

final class Pagination {

	private const AROUND = 2;

	public static function render( int|float $page, int|float $pages, string $param, mixed $class, mixed $label ): Html { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.classFound -- Preserve the existing PHP parameter name.
		$page  = (int) $page;
		$pages = (int) $pages;
		$class = is_string( $class ) ? $class : null;
		$label = is_string( $label ) ? $label : null;
		if ( $pages <= 1 ) {
			return Html::raw( '' );
		}
		$page  = max( 1, min( $page, $pages ) );
		$items = array();
		if ( $page > 1 ) {
			$items[] = Html::element(
				'li',
				array( 'className' => 'spacepress-pagination-prev' ),
				Markup::link(
					array(
						'href' => self::href( $param, $page - 1 ),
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
							'href'       => self::href( $param, $n ),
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
						'href' => self::href( $param, $page + 1 ),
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

	private static function href( string $param, int $n ): string {
		$uri            = (string) ( $_SERVER['REQUEST_URI'] ?? '/' );
		[$path, $query] = array_pad( explode( '?', $uri, 2 ), 2, '' );
		$kept           = array();
		foreach ( \SpacePress\QueryString::parse( $query ) as [$name, $value] ) {
			if ( $name !== $param && $name !== Forms::MARKER ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				$kept[] = rawurlencode( $name ) . '=' . rawurlencode( $value );
			}
		}
		if ( $n > 1 ) {
			$kept[] = rawurlencode( $param ) . '=' . $n;
		}

		return $path . ( array() === $kept ? '' : '?' . implode( '&', $kept ) );
	}
}
