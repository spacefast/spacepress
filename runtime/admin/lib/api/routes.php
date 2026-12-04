<?php
/**
 * SpacePress Admin SPA
 *
 * This file provides the API for registering admin routes in the SpacePress Admin SPA.
 *
 * @package SpacePress_Admin
 */

// Global storage for registered admin routes.
global $sp_admin_routes;
$sp_admin_routes = array();

/**
 * Register an admin route for the SpacePress Admin SPA.
 *
 * This function registers a route that will be available in the SpacePress Admin interface.
 * Routes consist of a path and either a content module or route configuration script (or both).
 *
 * @since 1.0.0
 *
 * @param string      $path             The route path (e.g., '/settings/general').
 * @param string|null $content_module   The module ID for the route content (JavaScript module). Can be null for route-only configurations.
 * @param string|null $route_module Optional. The script ID for route configuration (loader, beforeLoad, etc.).
 * @param bool        $before_load  Optional. Whether the route module exports a beforeLoad handler that must run at boot.
 * @param array|null  $static_data  Optional. Static route data available at boot.
 * @param int|null    $gc_time      Optional. TanStack Router gcTime (milliseconds) for loader cache eviction.
 *                                  SpacePress Admin-only: not present in Gutenberg's routing framework. Remove when migrating to Gutenberg.
 */
function sp_admin_register_admin_route( $path, $content_module, $route_module = null, $before_load = false, $static_data = null, $gc_time = null ) {
	global $sp_admin_routes;

	if ( empty( $path ) || ( empty( $content_module ) && empty( $route_module ) ) ) {
		_doing_it_wrong( __FUNCTION__, 'Route must have a "path" and at least one of "content_module" or "route_module".', '1.0.0' );
		return;
	}

	$route = array(
		'path' => $path,
	);

	if ( ! empty( $content_module ) ) {
		$route['content_module'] = $content_module;
	}

	if ( ! empty( $route_module ) ) {
		$route['route_module'] = $route_module;
	}

	if ( $before_load ) {
		$route['before_load'] = true;
	}

	if ( ! empty( $static_data ) ) {
		$route['static_data'] = $static_data;
	}

	if ( isset( $gc_time ) ) {
		$route['gc_time'] = $gc_time;
	}

	$sp_admin_routes[] = $route;
}

/**
 * Get all registered admin routes.
 *
 * @return array Array of registered admin routes.
 */
function sp_admin_get_admin_routes() {
	global $sp_admin_routes;
	return $sp_admin_routes;
}

/**
 * Determine the initial admin route path and query parameters for the current request.
 *
 * Handles both pretty URLs (`/wp-admin/new/<route>?<query>`) and the query-parameter form
 * (`admin.php?page=spacepress-admin&p=<route>` where `<route>` may itself carry `?query`).
 *
 * @param string|null $request_uri Optional request URI override for testing.
 * @param string|null $p_param     Optional `p` query parameter override for testing.
 * @return array{path: string, query: array<string, mixed>}
 */
function sp_admin_initial_route( $request_uri = null, $p_param = null ) {
	if ( null === $request_uri ) {
		// phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- parsed into path/query, never printed.
		$request_uri = wp_unslash( $_SERVER['REQUEST_URI'] ?? '' );
	}
	$below = function_exists( 'sp_admin_route_below' ) && function_exists( 'sp_admin_url' )
		? sp_admin_route_below( (string) wp_parse_url( $request_uri, PHP_URL_PATH ), sp_admin_url( '/' ) )
		: null;

	$raw_path     = '/';
	$query_string = '';
	if ( null !== $below ) {
		$raw_path     = $below;
		$query_string = (string) ( wp_parse_url( $request_uri, PHP_URL_QUERY ) ?? '' );
	} else {
		if ( null === $p_param ) {
			// phpcs:ignore WordPress.Security.NonceVerification.Recommended, WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- read-only route resolution on page render.
			$p_param = isset( $_GET['p'] ) && is_string( $_GET['p'] ) ? wp_unslash( $_GET['p'] ) : '';
		}
		if ( '' !== $p_param ) {
			$raw_path     = (string) ( wp_parse_url( $p_param, PHP_URL_PATH ) ?? '/' );
			$query_string = (string) ( wp_parse_url( $p_param, PHP_URL_QUERY ) ?? '' );
		}
	}

	$path = '/' . trim( $raw_path, '/' );
	if ( '/' !== $path ) {
		$path = rtrim( $path, '/' );
	}

	$query = array();
	if ( '' !== $query_string ) {
		parse_str( $query_string, $query );
		unset( $query['embed'], $query['theme'], $query['return'] );
	}

	return array(
		'path'  => $path,
		'query' => $query,
	);
}

/**
 * Match a normalized admin route path against registered TanStack Router route patterns.
 *
 * Prefers literal segments over `$param` wildcards (e.g. `/types/attachment/edit/$id`
 * beats `/types/$type/edit/$id` for `/types/attachment/edit/42`).
 *
 * @param array  $routes Registered routes from `sp_admin_get_admin_routes()`.
 * @param string $path   Normalized route path (e.g. `/collections/articles`).
 * @return array|null The best matching route entry, or null if none match.
 */
function sp_admin_match_route( array $routes, $path ) {
	$trimmed       = trim( (string) $path, '/' );
	$path_segments = '' === $trimmed ? array() : explode( '/', $trimmed );
	$path_count    = count( $path_segments );

	$best_route = null;
	$best_score = -1;

	foreach ( $routes as $route ) {
		if ( ! is_string( $route['path'] ?? null ) ) {
			continue;
		}
		$pattern_trimmed  = trim( $route['path'], '/' );
		$pattern_segments = '' === $pattern_trimmed ? array() : explode( '/', $pattern_trimmed );
		if ( count( $pattern_segments ) !== $path_count ) {
			continue;
		}

		$score   = 0;
		$matched = true;
		for ( $i = 0; $i < $path_count; $i++ ) {
			$segment = $pattern_segments[ $i ];
			if ( str_starts_with( $segment, '$' ) ) {
				if ( '' === $path_segments[ $i ] ) {
					$matched = false;
					break;
				}
				++$score;
			} elseif ( $segment === $path_segments[ $i ] ) {
				$score += 10;
			} else {
				$matched = false;
				break;
			}
		}

		if ( $matched && $score > $best_score ) {
			$best_score = $score;
			$best_route = $route;
		}
	}

	return $best_route;
}

/**
 * Build the REST preload path for an initial `/collections/<name>` native collection list request.
 *
 * Mirrors the default `list()` query in `@spacepress-admin/schema` so `createPreloadingMiddleware`
 * serves both the body and `X-WP-Total` header on first paint.
 *
 * @param array{path: string, query: array<string, mixed>} $initial_route Initial route from `sp_admin_initial_route()`.
 * @param array<string, array{path: string}>               $native        Native collection transport map.
 * @param string[]                                         $readable      Readable collection names for this viewer.
 * @param array|null                                       $schema        Described schema payload for this viewer.
 * @param string                                           $role          Viewer role name.
 * @return string|null REST path with query string, or null when not applicable.
 */
function sp_admin_collection_list_preload_path( array $initial_route, array $native, array $readable, $schema, $role ) {
	if ( preg_match( '#^/collections/([^/]+)$#', $initial_route['path'], $matches ) !== 1 ) {
		return null;
	}
	$collection = rawurldecode( $matches[1] );
	if ( ! isset( $native[ $collection ]['path'] ) || ! in_array( $collection, $readable, true ) ) {
		return null;
	}
	$kind = is_array( $schema ) && isset( $schema['kinds'][ $collection ] ) && is_array( $schema['kinds'][ $collection ] )
		? $schema['kinds'][ $collection ]
		: null;
	if ( null === $kind ) {
		return null;
	}

	$raw_statuses = $kind['columns']['status']['enum'] ?? null;
	$statuses     = is_array( $raw_statuses )
		? array_values( array_filter( $raw_statuses, 'is_string' ) )
		: array();
	$wp_status    = static fn ( string $s ): string => 'published' === $s ? 'publish' : ( 'scheduled' === $s ? 'future' : $s );

	$roles_rank     = array(
		'guest'      => 0,
		'subscriber' => 1,
		'author'     => 2,
		'editor'     => 3,
		'admin'      => 4,
	);
	$update_rule    = $kind['access']['update'] ?? null;
	$update_allowed = false !== $update_rule
		&& ( ! is_string( $update_rule ) || ! isset( $roles_rank[ $update_rule ] ) || ( $roles_rank[ $role ] ?? -1 ) >= $roles_rank[ $update_rule ] );
	$can_edit_role  = in_array( $role, array( 'author', 'editor', 'admin' ), true );
	$can_filter     = count( $statuses ) > 1 && $update_allowed && $can_edit_role;
	$query          = $initial_route['query'];
	$status_filter  = $can_filter && is_string( $query['status'] ?? null ) && '' !== $query['status']
		? $query['status']
		: 'all';

	$params = array( 'context' => 'view' );
	if ( 'all' !== $status_filter ) {
		$params['status'] = $wp_status( $status_filter );
	} elseif ( array() !== $statuses && $update_allowed && $can_edit_role ) {
		$params['status'] = implode( ',', array_map( $wp_status, $statuses ) );
	}

	$page               = max( 1, (int) ( $query['page'] ?? 1 ) );
	$params['per_page'] = '20';
	$params['page']     = (string) $page;
	if ( is_string( $query['search'] ?? null ) && '' !== $query['search'] ) {
		$params['search'] = $query['search'];
	}
	$pk                = is_string( $kind['primaryKey'] ?? null ) ? $kind['primaryKey'] : 'id';
	$title_col         = is_string( $kind['title'] ?? null ) ? $kind['title'] : null;
	$params['orderby'] = $pk === $title_col ? 'title' : 'id';
	$params['order']   = 'desc';

	return $native[ $collection ]['path'] . '?' . http_build_query( $params, '', '&', PHP_QUERY_RFC3986 );
}
