<?php
/**
 * Hierarchical sorting for taxonomy terms in REST API.
 *
 * Adapts Gutenberg's Gutenberg_Hierarchical_Sort (for posts) to work with
 * taxonomy terms, enabling tree-ordered responses with level metadata for
 * DataViews em-dash indentation.
 *
 * @package SpacePress_Admin
 */

/**
 * Sort terms by parent-child hierarchy, producing a flat list with level info.
 *
 * Accepts either an array of term objects (with term_id and parent properties)
 * or an `id=>parent` associative map returned by `get_terms( [ 'fields' => 'id=>parent' ] )`.
 *
 * @param array $terms Term objects or term_id => parent_id map.
 * @return array{term_ids: int[], levels: array<int, int>} Sorted IDs and level map.
 */
function sp_admin_sort_terms_hierarchically( array $terms ): array {
	$top_level  = array();
	$children   = array();
	$parent_map = array();

	foreach ( $terms as $key => $term ) {
		if ( is_object( $term ) ) {
			$term_id   = (int) $term->term_id;
			$parent_id = (int) $term->parent;
		} else {
			$term_id   = (int) $key;
			$parent_id = (int) $term;
		}
		$parent_map[ $term_id ] = $parent_id;
		if ( 0 === $parent_id ) {
			$top_level[] = $term_id;
		} else {
			$children[ $parent_id ][] = $term_id;
		}
	}

	$ids    = array();
	$levels = array();
	$seen   = array();
	sp_admin_add_hierarchical_term_ids( $ids, $levels, 0, $top_level, $children, $seen );

	// Process orphans whose parents weren't in the initial set (or formed a cycle).
	if ( ! empty( $children ) ) {
		foreach ( $children as $parent_id => $child_ids ) {
			$level    = 0;
			$ancestor = (int) $parent_id;
			$visited  = array();
			while ( 0 !== $ancestor && ! isset( $visited[ $ancestor ] ) ) {
				$visited[ $ancestor ] = true;
				++$level;
				if ( isset( $parent_map[ $ancestor ] ) ) {
					$ancestor = $parent_map[ $ancestor ];
				} else {
					$parent_term = get_term( $ancestor );
					$ancestor    = ( $parent_term && ! is_wp_error( $parent_term ) ) ? (int) $parent_term->parent : 0;
				}
			}
			sp_admin_add_hierarchical_term_ids( $ids, $levels, $level, $child_ids, $children, $seen );
		}
	}

	return array(
		'term_ids' => $ids,
		'levels'   => $levels,
	);
}

/**
 * Recursively add term IDs in tree order.
 *
 * @param int[]             $ids        Accumulated sorted IDs (by reference).
 * @param array<int, int>   $levels     Level map keyed by term ID (by reference).
 * @param int               $level      Current depth.
 * @param int[]             $to_process IDs to process at this level.
 * @param array<int, int[]> $children   Children map (by reference, entries removed after processing).
 * @param array<int, true>  $seen       Visited term IDs for O(1) deduplication (by reference).
 */
function sp_admin_add_hierarchical_term_ids( array &$ids, array &$levels, int $level, array $to_process, array &$children, array &$seen = array() ): void {
	foreach ( $to_process as $id ) {
		if ( isset( $seen[ $id ] ) ) {
			continue;
		}
		$seen[ $id ]   = true;
		$ids[]         = $id;
		$levels[ $id ] = $level;

		if ( isset( $children[ $id ] ) ) {
			$child_ids = $children[ $id ];
			unset( $children[ $id ] );
			sp_admin_add_hierarchical_term_ids( $ids, $levels, $level + 1, $child_ids, $children, $seen );
		}
	}
}

/**
 * Register orderby_hierarchy support for all hierarchical taxonomies.
 */
function sp_admin_register_taxonomy_hierarchy_support(): void {
	$taxonomies = get_taxonomies( array( 'hierarchical' => true ), 'names' );

	foreach ( $taxonomies as $taxonomy ) {
		// Register the query param.
		add_filter(
			"rest_{$taxonomy}_collection_params",
			'sp_admin_add_orderby_hierarchy_param'
		);

		// Intercept the term query to sort hierarchically.
		add_filter(
			"rest_{$taxonomy}_query",
			'sp_admin_intercept_hierarchy_query',
			10,
			2
		);

		// Add level to each term in the response.
		add_filter(
			"rest_prepare_{$taxonomy}",
			'sp_admin_add_term_level_to_response',
			10,
			3
		);
	}
}
add_action( 'rest_api_init', 'sp_admin_register_taxonomy_hierarchy_support' );

/**
 * Add orderby_hierarchy boolean param to taxonomy collection params.
 *
 * @param array $params Existing collection params.
 * @return array Modified params.
 */
function sp_admin_add_orderby_hierarchy_param( array $params ): array {
	$params['orderby_hierarchy'] = array(
		'description' => __( 'Sort terms by hierarchy.', 'spacepress-admin' ),
		'type'        => 'boolean',
		'default'     => false,
	);
	return $params;
}

/**
 * Stored hierarchy data for the current request, keyed by taxonomy.
 *
 * @var array<string, array{term_ids: int[], levels: array<int, int>}>
 */
global $sp_admin_taxonomy_hierarchy;
$sp_admin_taxonomy_hierarchy = array();

/**
 * Intercept term query when orderby_hierarchy is requested.
 *
 * Fetches all terms, sorts them hierarchically, then constrains the query
 * to the sorted IDs so pagination works correctly.
 *
 * @param array           $args    Term query args.
 * @param WP_REST_Request $request The REST request.
 * @return array Modified args.
 */
function sp_admin_intercept_hierarchy_query( array $args, WP_REST_Request $request ): array {
	if ( empty( $request['orderby_hierarchy'] ) ) {
		return $args;
	}

	global $sp_admin_taxonomy_hierarchy;

	$taxonomy = $args['taxonomy'] ?? '';
	if ( empty( $taxonomy ) || ! is_string( $taxonomy ) ) {
		return $args;
	}

	$hide_empty             = ! empty( $args['hide_empty'] );
	$is_spacepress_taxonomy = class_exists( '\\SpacePress\\Wp\\CoreAccess' )
		&& null !== \SpacePress\Wp\CoreAccess::taxonomyKind( $taxonomy );
	$lang_param             = $args['lang'] ?? $request['lang'] ?? null;
	$pll_lang               = function_exists( 'pll_current_language' ) ? pll_current_language() : '';
	$has_lang               = ! empty( $lang_param ) || ( is_string( $pll_lang ) && '' !== $pll_lang );
	$skip_cache             = $has_lang || $is_spacepress_taxonomy;
	$last_changed           = wp_cache_get_last_changed( 'terms' );
	$cache_key              = "hierarchy:{$taxonomy}:" . ( $hide_empty ? '1' : '0' ) . ":{$last_changed}";
	$found                  = false;
	$result                 = $skip_cache ? false : wp_cache_get( $cache_key, 'sp_admin_taxonomy_hierarchy', false, $found );

	if ( ! $found || ! is_array( $result ) ) {
		// Fetch lightweight id=>parent map to build the complete hierarchy tree.
		$all_terms = get_terms(
			array(
				'taxonomy'   => $taxonomy,
				'hide_empty' => $hide_empty,
				'fields'     => 'id=>parent',
				'number'     => 0,
			)
		);

		if ( is_wp_error( $all_terms ) || empty( $all_terms ) ) {
			return $args;
		}

		$result = sp_admin_sort_terms_hierarchically( $all_terms );
		if ( ! $skip_cache ) {
			wp_cache_set( $cache_key, $result, 'sp_admin_taxonomy_hierarchy', HOUR_IN_SECONDS );
		}
	}

	// Store for later use in response filter.
	$sp_admin_taxonomy_hierarchy[ $taxonomy ] = $result;

	if ( empty( $result['term_ids'] ) ) {
		return $args;
	}

	$narrowing_keys        = array( 'search', 'include', 'exclude', 'exclude_tree', 'slug', 'name', 'post', 'object_ids', 'meta_query', 'child_of', 'lang' );
	$has_narrowing_filters = $is_spacepress_taxonomy
		|| $has_lang
		|| ! empty( $request['where'] )
		|| isset( $args['parent'] );
	if ( ! $has_narrowing_filters ) {
		foreach ( $narrowing_keys as $key ) {
			if ( ! empty( $args[ $key ] ) || ! empty( $request[ $key ] ) ) {
				$has_narrowing_filters = true;
				break;
			}
		}
	}

	if ( ! $has_narrowing_filters && isset( $args['number'] ) && (int) $args['number'] > 0 ) {
		$offset     = max( 0, (int) ( $args['offset'] ?? 0 ) );
		$number     = (int) $args['number'];
		$total      = count( $result['term_ids'] );
		$page_ids   = array_slice( $result['term_ids'], $offset, $number );
		$count_hook = null;
		$cleanup    = null;

		$count_hook = static function ( $terms, $query ) use ( $taxonomy, $total, &$count_hook, &$cleanup ) {
			$taxonomies = (array) ( $query->query_vars['taxonomy'] ?? array() );
			if ( 'count' === ( $query->query_vars['fields'] ?? '' ) && in_array( $taxonomy, $taxonomies, true ) ) {
				remove_filter( 'terms_pre_query', $count_hook, 10 );
				if ( null !== $cleanup ) {
					remove_filter( 'rest_request_after_callbacks', $cleanup, 99 );
					remove_filter( 'rest_post_dispatch', $cleanup, 99 );
				}
				return (string) $total;
			}
			return $terms;
		};
		$cleanup    = static function ( $response ) use ( &$count_hook, &$cleanup ) {
			remove_filter( 'terms_pre_query', $count_hook, 10 );
			remove_filter( 'rest_request_after_callbacks', $cleanup, 99 );
			remove_filter( 'rest_post_dispatch', $cleanup, 99 );
			return $response;
		};
		add_filter( 'terms_pre_query', $count_hook, 10, 2 );
		add_filter( 'rest_request_after_callbacks', $cleanup, 99 );
		add_filter( 'rest_post_dispatch', $cleanup, 99 );

		// Slice in PHP so SQL IN/FIELD only processes the requested page of IDs.
		$args['include'] = ! empty( $page_ids ) ? $page_ids : array( 0 );
		$args['orderby'] = 'include';
		$args['offset']  = 0;

		return $args;
	}

	// Narrowing filters present: preserve caller include intersection when specified.
	if ( ! empty( $args['include'] ) ) {
		$allowed         = array_flip( array_map( 'intval', (array) $args['include'] ) );
		$filtered_ids    = array_values( array_filter( $result['term_ids'], static fn ( int $id ): bool => isset( $allowed[ $id ] ) ) );
		$args['include'] = ! empty( $filtered_ids ) ? $filtered_ids : array( 0 );
	} else {
		$args['include'] = $result['term_ids'];
	}
	$args['orderby'] = 'include';

	return $args;
}

/**
 * Add level field to term REST response when hierarchy sorting is active.
 *
 * @param WP_REST_Response $response The response object.
 * @param WP_Term          $term     The term object.
 * @param WP_REST_Request  $request  The request object.
 * @return WP_REST_Response Modified response.
 */
function sp_admin_add_term_level_to_response( WP_REST_Response $response, WP_Term $term, WP_REST_Request $request ): WP_REST_Response {
	if ( empty( $request['orderby_hierarchy'] ) ) {
		return $response;
	}

	global $sp_admin_taxonomy_hierarchy;

	$taxonomy = $term->taxonomy;
	$levels   = $sp_admin_taxonomy_hierarchy[ $taxonomy ]['levels'] ?? array();

	$response->data['level'] = $levels[ $term->term_id ] ?? 0;

	return $response;
}
