<?php
/**
 * Taxonomy overrides for SpacePress Admin.
 *
 * @package SpacePress_Admin
 */

/**
 * Automatically ensure unique slugs when creating terms via the REST API.
 *
 * The Gutenberg data store sends the slug provided in the form straight to the REST API.
 * Core will short-circuit with a `term_exists` error before it appends a suffix, so we pre-empt
 * that behaviour by normalising the slug and letting `wp_unique_term_slug()` generate a suffix.
 *
 * @param stdClass        $prepared_term The prepared term data.
 * @param WP_REST_Request $request       The REST request.
 * @param string          $fallback_taxonomy Taxonomy fallback when the prepared term is missing taxonomy data.
 *
 * @return stdClass Filtered term data.
 */
function sp_admin_rest_taxonomy_unique_slug( stdClass $prepared_term, WP_REST_Request $request, string $fallback_taxonomy = 'category' ) {
	// Only adjust during term creation requests.
	if ( 'POST' !== $request->get_method() ) {
		return $prepared_term;
	}

	$taxonomy = property_exists( $prepared_term, 'taxonomy' )
		? (string) $prepared_term->taxonomy
		: $fallback_taxonomy;

	$raw_slug = '';
	if ( property_exists( $prepared_term, 'slug' ) && ! empty( $prepared_term->slug ) ) {
		$raw_slug = (string) $prepared_term->slug;
	} elseif ( property_exists( $prepared_term, 'name' ) ) {
		$raw_slug = (string) $prepared_term->name;
	}

	$sanitized_slug = sanitize_title( $raw_slug );
	if ( '' === $sanitized_slug ) {
		return $prepared_term;
	}

	// Always normalise the slug that will be sent to core.
	$prepared_term->slug = $sanitized_slug;

	// If the slug is already unused we can bail early.
	if ( ! get_term_by( 'slug', $prepared_term->slug, $taxonomy ) ) {
		return $prepared_term;
	}

	$parent              = property_exists( $prepared_term, 'parent' ) ? (int) $prepared_term->parent : 0;
	$prepared_term->slug = wp_unique_term_slug(
		$prepared_term->slug,
		(object) array(
			'taxonomy' => $taxonomy,
			'parent'   => $parent,
		)
	);

	return $prepared_term;
}

/**
 * Register the REST term slug filter for all public taxonomies.
 */
function sp_admin_register_rest_taxonomy_slug_filter(): void {
	$taxonomies = get_taxonomies(
		array(
			'public' => true,
		),
		'names'
	);

	foreach ( $taxonomies as $taxonomy ) {
		add_filter(
			"rest_pre_insert_{$taxonomy}",
			static function ( stdClass $prepared_term, WP_REST_Request $request ) use ( $taxonomy ) {
				return sp_admin_rest_taxonomy_unique_slug( $prepared_term, $request, $taxonomy );
			},
			10,
			2
		);
	}
}
add_action( 'rest_api_init', 'sp_admin_register_rest_taxonomy_slug_filter', 9 );
