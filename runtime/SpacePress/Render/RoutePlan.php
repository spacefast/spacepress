<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Commerce\Module as Commerce;
use SpacePress\Wp\AppRouter;
use SpacePress\Wp\Plugin;

/** The compiler's cache upper bound and the fixed paths that a write can invalidate directly. */
final class RoutePlan {

	public static function publicRequest(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return in_array( $_SERVER['REQUEST_METHOD'] ?? 'GET', array( 'GET', 'HEAD' ), true )
			&& ( $_SERVER['HTTP_AUTHORIZATION'] ?? '' ) === '' && ( $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '' ) === ''
			&& ! isset( $_SERVER['PHP_AUTH_USER'] )
			&& ! isset( $_COOKIE['pll_language'] ) && ! Cache::viewerCookie()
			&& (int) get_option( 'blog_public', 1 ) >= 0 && ! get_option( 'wpcom_public_coming_soon' ) && ! get_option( 'wpcom_coming_soon' );
	}

	public static function requestAllowsSharing( Plugin $plugin ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return self::publicRequest() && ! Commerce::privateRequest( $plugin ) && ! Commerce::cartSession( $plugin );
	}

	/** @return list<string> URLs to put through the normal commit and Markdown purge handling */
	public static function urls( ?Plugin $plugin, string $key ): array {
		$paths = $plugin?->schema->app()['purgeRoutes'][ $key ] ?? array();
		return array_map( static fn ( string $path ): string => home_url( AppRouter::address( $path ) ), $paths );
	}

	/**
	 * Compute exact item URLs for a write using compiled `purgePatterns` (for dynamic single-item
	 * routes covered by `fixedPurge`), avoiding `sp__app_reads` DB tracking on single-item misses.
	 *
	 * @param array<string, mixed> $row
	 * @return list<string>
	 */
	public static function itemUrls( ?Plugin $plugin, string $collection, array $row ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		$patterns = $plugin?->schema->app()['purgePatterns'][ $collection ] ?? array();
		if ( array() === $patterns ) {
			return array();
		}
		$out = array();
		foreach ( $patterns as $entry ) {
			$pattern  = (string) ( $entry['pattern'] ?? '' );
			$bindings = is_array( $entry['bindings'] ?? null ) ? $entry['bindings'] : array();
			if ( '' === $pattern || array() === $bindings ) {
				continue;
			}
			$ok        = true;
			$param_map = array();
			foreach ( $bindings as $field => $param ) {
				$val = $row[ $field ] ?? null;
				if ( ! is_scalar( $val ) || '' === (string) $val ) {
					$ok = false;
					break;
				}
				$param_map[ (string) $param ] = rawurlencode( (string) $val );
			}
			if ( ! $ok ) {
				continue;
			}
			$resolved = (string) preg_replace_callback(
				'/:([a-zA-Z0-9_]+)/',
				static function ( array $m ) use ( $param_map, &$ok ): string {
					if ( ! isset( $param_map[ $m[1] ] ) ) {
						$ok = false;
						return $m[0];
					}
					return $param_map[ $m[1] ];
				},
				$pattern
			);
			if ( $ok && ! str_contains( $resolved, ':' ) && ! str_contains( $resolved, '*' ) ) {
				$out[] = home_url( AppRouter::address( $resolved ) );
			}
		}
		return $out;
	}

	/** Does the plan already cover every observed dependency at this exact, query-free URL? */
	public static function covers( array $plan, string $pattern, string $uri, array $reads, array $also ): bool {
		if ( ! ( $plan['fixedPurge'] ?? false ) || str_contains( $uri, '?' ) ) {
			return false;
		}
		$is_literal = ! str_contains( $pattern, ':' ) && ! str_contains( $pattern, '*' );
		if ( $is_literal ) {
			if ( $uri !== wp_parse_url( home_url( AppRouter::address( $pattern ) ), PHP_URL_PATH ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				return false;
			}
		} else {
			// For dynamic fixedPurge routes, verify `$uri` matches canonical trailing-slash address
			// AND that every dependency is strictly a `routeItem` (no globals/lists/relations/options).
			if ( user_trailingslashit( $uri ) !== $uri ) {
				return false;
			}
			foreach ( $plan['dependencies'] as $dep ) {
				if ( 'routeItem' !== ( $dep['type'] ?? null ) ) {
					return false;
				}
			}
		}
		$kinds = array();
		$other = array();
		foreach ( $plan['dependencies'] as $dep ) {
			switch ( $dep['type'] ) {
				case 'list':
				case 'count':
				case 'search':
					$kinds[ $dep['collection'] ] = true;
					break;
				case 'routeItem':
					if ( ! $is_literal ) {
						$kinds[ $dep['collection'] ] = true;
					}
					break;
				case 'relation':
					$kinds[ $dep['target'] ] = true;
					break;
				case 'global':
				case 'option':
					$other[ $dep['type'] . ':' . $dep['name'] ] = true;
					break;
			}
		}
		return array_diff_key( $reads, $kinds ) === array() && array_diff_key( array_fill_keys( $also, true ), $other ) === array();
	}
}
