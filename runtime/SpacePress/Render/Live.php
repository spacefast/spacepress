<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Html;

final class Live {

	private static ?array $capture = null;

	private static ?array $page = null;

	private static array $rendered = array();

	public static function region( string $id, \Closure $render ): Html {
		if ( null !== self::$capture ) {
			if ( self::$capture['found'] ) {
				return Html::raw( '' );
			}
			$html = Html::child( $render() );
			if ( self::$capture['id'] === $id ) {
				self::$capture['html']  = $html;
				self::$capture['found'] = true;
			}

			return Html::element( 'div', array( 'data-sp-live' => $id ), Html::raw( $html ) );
		}
		self::$rendered[] = $id;
		$html             = Html::child( $render() );
		if ( null === self::$page ) {
			return Html::element( 'div', array( 'data-sp-live' => $id ), Html::raw( $html ) );
		}
		try {
			$marker = bin2hex( random_bytes( 16 ) );
		} catch ( \Random\RandomException ) {
			return Html::element( 'div', array( 'data-sp-live' => $id ), Html::raw( $html ) );
		}
		self::$page['regions'][ ' data-sp-live-seed="' . $marker . '"' ] = array( $id, $html );

		return Html::element(
			'div',
			array(
				'data-sp-live'      => $id,
				'data-sp-live-seed' => $marker,
			),
			Html::raw( $html )
		);
	}

	public static function page( \SpacePress\Db $db, ?\SpacePress\Viewer $viewer, callable $render, ?array &$reads = null, ?array &$also = null ): array {
		$previous   = self::$page;
		self::$page = null === $viewer ? null : array(
			'regions' => array(),
			'notices' => array(),
		);
		try {
			[$head, $body] = Reads::during( $render, $reads, $also );
			if ( null === $viewer || array() === self::$page['regions'] ) {
				return array( $head, $body );
			}
			$url   = (string) ( $_SERVER['REQUEST_URI'] ?? '/' );
			$url   = rtrim( preg_replace( '~([?&])_flash=[0-9a-f]+(&|$)~', '$1', $url ) ?? $url, '?&' );
			$attrs = array_fill_keys( array_keys( self::$page['regions'] ), '' );
			$seeds = $attrs;
			if ( \SpacePress\Live\Module::validPageUrl( $url ) ) {
				$kinds   = array_keys( $reads );
				$notices = array_keys( self::$page['notices'] );
				foreach ( self::$page['regions'] as $attr => [$id, $html] ) {
					$seed           = \SpacePress\Live\Module::pageSeed( $db, $viewer, $url, $id, strtr( $html, $attrs ), $kinds, $notices );
					$seeds[ $attr ] = ' data-sp-live-seed="' . Html::escape( (string) json_encode( $seed, JSON_INVALID_UTF8_SUBSTITUTE | JSON_UNESCAPED_SLASHES ) ) . '"';
				}
			}

			return array( $head, strtr( $body, $seeds ) );
		} finally {
			self::$page = $previous;
		}
	}

	public static function reads( string $key ): void {
		if ( null !== self::$capture ) {
			self::$capture['extra'][ $key ] = true;
		} elseif ( null !== self::$page ) {
			self::$page['notices'][ $key ] = true;
		}
	}

	public static function used(): bool {
		return array() !== self::$rendered;
	}

	public static function captured_found(): bool {
		return null !== self::$capture && true === ( self::$capture['found'] ?? false );
	}

	public static function enqueue(): void {
		if ( array() === self::$rendered || ! function_exists( 'wp_register_script_module' ) || ! \SpacePress\Islands::registerClient() ) {
			return;
		}
		wp_register_script_module(
			'spacepress-live-region',
			plugins_url( 'sp/Render/client/live-region.js', \SpacePress\Wp\Runtime::file() ),
			array(
				array(
					'id'     => \SpacePress\Islands::CLIENT,
					'import' => 'static',
				),
				array(
					'id'     => '@wordpress/interactivity-router',
					'import' => 'dynamic',
				),
			),
			\SpacePress\Islands::runtimeVersion()
		);
		wp_enqueue_script_module( 'spacepress-live-region' );
		\SpacePress\Islands::useClient();
		// Ensure the page's router region is present if a live update inserts or re-contextualizes
		// an interactive island and needs `@wordpress/interactivity-router` to hydrate it.
		Navigation::used();
	}

	public static function unseen(): void {
		if ( null !== self::$capture ) {
			self::$capture['unseen'] = true;
		}
	}

	public static function capture( string $id, \Closure $render ): array {
		$previous      = self::$capture;
		self::$capture = array(
			'id'     => $id,
			'html'   => null,
			'reads'  => array(),
			'unseen' => false,
			'found'  => false,
			'extra'  => array(),
		);
		try {
			Reads::during( $render, $reads );
			self::$capture['reads'] = $reads;

			return array_diff_key( self::$capture, array( 'id' => true ) );
		} finally {
			self::$capture = $previous;
		}
	}
}
