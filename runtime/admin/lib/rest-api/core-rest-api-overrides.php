<?php
/**
 * WordPress REST API extensions.
 *
 * @package SpacePress_Admin
 */

add_filter(
	'rest_post_type_collection_params',
	function ( $params ) {
		$params['default_view']    = array(
			'description' => 'Default DataViews config for the post type',
			'type'        => 'object',
			'default'     => (object) array(),
		);
		$params['quick_edit_form'] = array(
			'description' => 'Default DataForm config for the quick edit form for the post type',
			'type'        => 'object',
			'default'     => (object) array(),
		);
		return $params;
	}
);

add_filter(
	'rest_prepare_post_type',
	function ( $response, $post_type ) {
		// Only this response reads the admin's view settings, so they are built here, for the post
		// types it returns, instead of for every post type on every request.
		$args                              = sp_admin_post_type_view_settings( $post_type );
		$response->data['default_view']    = $args['default_view'] ?? null;
		$response->data['default_layouts'] = $args['default_layouts'] ?? null;
		$response->data['quick_edit_form'] = $args['quick_edit_form'] ?? null;
		if ( isset( $args['views'] ) ) {
			$response->data['views'] = $args['views'];
		}
		if ( isset( $args['import_handler'] ) ) {
			$response->data['import_handler'] = $args['import_handler'];
		}
		return $response;
	},
	10,
	2
);

/**
 * The author field can get a permission error instead of a profile for a
 * draft-only writer. Supply a label after WordPress has embedded the links,
 * without adding an ID. Gutenberg can still prefer an assignable author.
 *
 * @param mixed           $data    Response with embedded links.
 * @param WP_REST_Server  $server  REST server.
 * @param WP_REST_Request $request REST request.
 * @return mixed
 */
function sp_admin_edit_author_label( $data, $server, $request ) {
	if ( 'GET' !== $request->get_method() || 'edit' !== $request['context'] || ! isset( $request['_embed'] ) || ! is_array( $data ) ) {
		return $data;
	}

	// Both the post list and the direct editor can populate the same record.
	$label = static function ( $post ) {
		if ( ! is_array( $post ) || empty( $post['author'] ) || ! isset( $post['_links']['wp:action-assign-author'] ) ) {
			return $post;
		}
		$author = $post['_embedded']['author'][0] ?? null;
		if ( is_array( $author ) && 'rest_user_cannot_view' === ( $author['code'] ?? null ) && ! isset( $author['id'] ) && ! isset( $author['name'] ) ) {
			$post['_embedded']['author'][0]['name'] = __( 'Author unavailable', 'spacepress-admin' );
		}
		return $post;
	};
	return array_is_list( $data ) ? array_map( $label, $data ) : $label( $data );
}
add_filter( 'rest_pre_echo_response', 'sp_admin_edit_author_label', 10, 3 );

/**
 * Allow auto-draft status in WordPress REST API for all post types
 */
function sp_admin_allow_auto_draft_in_rest_api() {
	$auto_draft_filter = function ( $schema ) {
		if ( isset( $schema['properties']['status']['enum'] ) ) {
			$schema['properties']['status']['enum'][] = 'auto-draft';
		}
		return $schema;
	};

	// Get post types that should support auto-draft.
	$post_types = get_post_types(
		array(
			'show_in_rest' => true,
			'show_ui'      => true,
		),
		'objects'
	);

	foreach ( $post_types as $post_type ) {
		$supports_editor   = post_type_supports( $post_type->name, 'editor' );
		$supports_title    = post_type_supports( $post_type->name, 'title' );
		$is_wp_core_system = strpos( $post_type->name, 'wp_' ) === 0;
		$is_attachment     = 'attachment' === $post_type->name;

		// Only add auto-draft to content post types:
		// - Must support either editor or title (content editing capabilities).
		// - Exclude WordPress core system types (wp_block, wp_navigation, etc.).
		// - Exclude attachments (media files don't need auto-draft status).
		$should_support_auto_draft = ( $supports_editor || $supports_title ) &&
										! $is_wp_core_system &&
										! $is_attachment;

		if ( $should_support_auto_draft ) {
			add_filter( "rest_{$post_type->name}_item_schema", $auto_draft_filter );
		}
	}
}

add_action( 'rest_api_init', 'sp_admin_allow_auto_draft_in_rest_api' );

/**
 * Limit a collection to posts with, or without, a comment status (`comment_status`, `comment_status_exclude`).
 *
 * @param array           $args    WP_Query arguments.
 * @param WP_REST_Request $request REST request.
 * @return array
 */
function sp_admin_comment_status_query( $args, $request ) {
	if ( ! empty( $request['comment_status'] ) ) {
		$args['comment_status'] = sanitize_text_field( $request['comment_status'] );
	}

	if ( ! empty( $request['comment_status_exclude'] ) ) {
		$excluded_status        = sanitize_text_field( $request['comment_status_exclude'] );
		$args['comment_status'] = 'open' === $excluded_status ? 'closed' : 'open';
	}

	return $args;
}

/**
 * The `comment_status` and `comment_status_exclude` collection parameters.
 *
 * @param array $params Collection parameters.
 * @return array
 */
function sp_admin_comment_status_params( $params ) {
	$params['comment_status'] = array(
		'description' => 'Limit result set to posts with a specific comment status.',
		'type'        => 'string',
		'enum'        => array( 'open', 'closed' ),
	);

	$params['comment_status_exclude'] = array(
		'description' => 'Exclude posts with a specific comment status.',
		'type'        => 'string',
		'enum'        => array( 'open', 'closed' ),
	);

	return $params;
}

/**
 * Add comment_status filtering to the REST API for all post types that support comments.
 */
function sp_admin_add_comment_status_to_rest_api() {
	foreach ( get_post_types( array( 'show_in_rest' => true ) ) as $post_type ) {
		if ( post_type_supports( $post_type, 'comments' ) ) {
			add_filter( "rest_{$post_type}_query", 'sp_admin_comment_status_query', 10, 2 );
			add_filter( "rest_{$post_type}_collection_params", 'sp_admin_comment_status_params' );
		}
	}
}

add_action( 'rest_api_init', 'sp_admin_add_comment_status_to_rest_api' );

/**
 * Add a filter for the rest of the current REST request. With `$once`, it is removed after its
 * first call; it is always removed when the request's callbacks finish.
 *
 * @param string   $hook          Hook name.
 * @param callable $callback      Filter or action callback.
 * @param int      $priority      Priority.
 * @param int      $accepted_args Number of arguments the callback accepts.
 * @param bool     $once          Whether to remove the filter after its first call.
 * @return Closure Removes the filter now.
 */
function sp_admin_add_request_filter( string $hook, callable $callback, int $priority = 10, int $accepted_args = 1, bool $once = true ): Closure {
	$filter  = null;
	$cleanup = null;
	$remove  = static function () use ( $hook, $priority, &$filter, &$cleanup ): void {
		remove_filter( $hook, $filter, $priority );
		remove_filter( 'rest_request_after_callbacks', $cleanup, 99 );
		remove_filter( 'rest_post_dispatch', $cleanup, 99 );
	};
	$filter  = static function ( ...$args ) use ( $callback, $once, $remove ) {
		if ( $once ) {
			$remove();
		}
		return $callback( ...$args );
	};
	$cleanup = static function ( $response ) use ( $remove ) {
		$remove();
		return $response;
	};
	add_filter( $hook, $filter, $priority, $accepted_args );
	add_filter( 'rest_request_after_callbacks', $cleanup, 99 );
	add_filter( 'rest_post_dispatch', $cleanup, 99 );
	return $remove;
}

/**
 * Per-page data for the REST `/wp/v2/users` collection request in progress, built once for all of
 * its users so REST field callbacks (`post_count`, `sp_account`) avoid one query per user.
 *
 * `'arm'` starts a batch, which tracks the next WP_User_Query, and `'reset'` ends it. Any other key
 * returns that key's map, computed on first use as `$compute( $user_ids )` for the tracked query's
 * users; null when no query is tracked or `$compute` returns no array.
 *
 * @param string        $key     'arm', 'reset', or the map's key.
 * @param callable|null $compute Builds the map from user IDs.
 * @return array|null
 */
function sp_admin_rest_user_batch( string $key, ?callable $compute = null ): ?array {
	static $query  = null;
	static $maps   = array();
	static $disarm = null;

	if ( 'arm' === $key || 'reset' === $key ) {
		if ( null !== $disarm ) {
			$disarm();
			$disarm = null;
		}
		$query = null;
		$maps  = array();
		if ( 'arm' === $key ) {
			$disarm = sp_admin_add_request_filter(
				'pre_user_query',
				static function ( $wp_user_query ) use ( &$query ) {
					$query = $wp_user_query;
				}
			);
		}
		return null;
	}
	if ( isset( $maps[ $key ] ) ) {
		return $maps[ $key ];
	}
	if ( ! $query instanceof WP_User_Query || null === $compute ) {
		return null;
	}
	$ids = array();
	foreach ( (array) $query->get_results() as $item ) {
		$id = $item instanceof WP_User ? (int) $item->ID : (int) $item;
		if ( $id > 0 ) {
			$ids[] = $id;
		}
	}
	if ( array() === $ids ) {
		return null;
	}
	$map = $compute( array_values( array_unique( $ids ) ) );
	if ( ! is_array( $map ) ) {
		return null;
	}
	$maps[ $key ] = $map;
	return $map;
}

add_filter(
	'rest_user_query',
	static function ( $prepared_args ) {
		sp_admin_rest_user_batch( 'arm' );
		return $prepared_args;
	},
	20
);

add_filter(
	'rest_request_before_callbacks',
	static function ( $response ) {
		sp_admin_rest_user_batch( 'reset' );
		return $response;
	},
	1
);

add_filter(
	'rest_request_after_callbacks',
	static function ( $response ) {
		sp_admin_rest_user_batch( 'reset' );
		return $response;
	},
	99
);

add_filter(
	'rest_post_dispatch',
	static function ( $response ) {
		sp_admin_rest_user_batch( 'reset' );
		return $response;
	},
	99
);

/**
 * Add post_count field to user REST API
 */
function sp_admin_register_user_post_count_field() {
	register_rest_field(
		'user',
		'post_count',
		array(
			'get_callback' => function ( $user ) {
				$user_id = (int) ( $user['id'] ?? 0 );
				if ( $user_id <= 0 ) {
					return 0;
				}
				$counts = sp_admin_rest_user_batch( 'post_counts', static fn ( $ids ) => count_many_users_posts( $ids, 'post', false ) );
				if ( is_array( $counts ) && array_key_exists( $user_id, $counts ) ) {
					return (int) $counts[ $user_id ];
				}
				return (int) count_user_posts( $user_id );
			},
			'schema'       => array(
				'description' => 'Number of posts by the user.',
				'type'        => 'integer',
				'context'     => array( 'view', 'edit' ),
			),
		)
	);
}
add_action( 'rest_api_init', 'sp_admin_register_user_post_count_field' );

/**
 * Add comment count field to REST API response for posts. Don't compute it, as
 * it will be exposed by `sp_admin_prepare_comment_count_rest_field`.
 */
function sp_admin_register_comment_count_rest_field() {
	register_rest_field(
		'post',
		'comment_count',
		array(
			'schema' => array(
				'description' => __( 'Number of approved comments for this post.', 'spacepress-admin' ),
				'type'        => 'integer',
			),
		)
	);
}

/**
 * Expose `WP_Post`'s `comment_count` property in REST API response for posts.
 *
 * @param WP_REST_Response $response The response object.
 * @param WP_Post          $post     Post object.
 */
function sp_admin_prepare_comment_count_rest_field( $response, $post ) {
	$response->data['comment_count'] = (int) $post->comment_count;
	return $response;
}

add_action( 'rest_api_init', 'sp_admin_register_comment_count_rest_field' );
add_filter( 'rest_prepare_post', 'sp_admin_prepare_comment_count_rest_field', 10, 2 );

/**
 * Overrides the REST controller for the `attachments` post type.
 *
 * @param array $args Array of arguments for registering a post type.
 *                          See the register_post_type() function for accepted arguments.
 *
 * @return array Array of arguments for registering a post type.
 */
function sp_admin_override_attachments_endpoint( array $args ): array {
	$args['rest_controller_class']   = 'SpacePress_Admin_REST_Attachments_Controller';
	$args['late_route_registration'] = true;

	return $args;
}
add_filter( 'register_attachment_post_type_args', 'sp_admin_override_attachments_endpoint' );

/**
 * Get update information for a specific theme.
 *
 * @param array $theme The theme data from the REST API response.
 * @return array|null Theme update information.
 */
function sp_admin_get_theme_update_info( $theme ) {
	if ( is_multisite() || ! current_user_can( 'update_themes' ) ) {
		return null;
	}

	$stylesheet = $theme['stylesheet'] ?? '';

	if ( empty( $stylesheet ) ) {
		return null;
	}

	// Read cached theme updates only; never trigger outbound wp_update_themes() checks on REST GET.
	$themes_update = get_site_transient( 'update_themes' );

	// Check if there's an update available for this specific theme.
	if ( ! is_object( $themes_update ) || ! isset( $themes_update->response[ $stylesheet ] ) ) {
		return array(
			'has_update'      => false,
			'current_version' => $theme['version'] ?? '',
			'new_version'     => null,
			'update_url'      => null,
			'package'         => null,
		);
	}

	$update = $themes_update->response[ $stylesheet ];

	return array(
		'has_update'      => true,
		'current_version' => $theme['version'] ?? '',
		'new_version'     => $update['new_version'] ?? '',
		'update_url'      => $update['url'] ?? '',
		'package'         => $update['package'] ?? '',
	);
}

/**
 * Register the `update_info` field in the themes REST API response.
 *
 * This field provides information about available updates for themes.
 */
function sp_admin_register_theme_update_info_field() {
	register_rest_field(
		'theme',
		'update_info',
		array(
			'get_callback' => 'sp_admin_get_theme_update_info',
			'schema'       => array(
				'description' => 'Theme update information',
				'type'        => 'object',
				'context'     => array( 'view', 'edit' ),
				'readonly'    => true,
				'properties'  => array(
					'has_update'      => array(
						'type'        => 'boolean',
						'description' => 'Whether an update is available for this theme',
					),
					'new_version'     => array(
						'type'        => 'string',
						'description' => 'New version available',
					),
					'current_version' => array(
						'type'        => 'string',
						'description' => 'Current installed version',
					),
					'update_url'      => array(
						'type'        => 'string',
						'description' => 'URL for theme update information',
					),
					'package'         => array(
						'type'        => 'string',
						'description' => 'Download package URL',
					),
				),
			),
		)
	);
}

add_action( 'rest_api_init', 'sp_admin_register_theme_update_info_field' );

/**
 * Get theme auto-updates data.
 *
 * @param array $theme The theme data from the REST API response.
 * @return array Theme auto-updates data.
 */
function sp_admin_get_theme_auto_updates_data( $theme ) {
	$stylesheet = is_string( $theme['stylesheet'] ?? null ) ? $theme['stylesheet'] : '';
	$theme_obj  = '' !== $stylesheet ? wp_get_theme( $stylesheet ) : null;
	if ( ! $theme_obj || ! $theme_obj->exists() ) {
		return array(
			'enabled'   => false,
			'supported' => false,
			'forced'    => false,
		);
	}

	require_once ABSPATH . 'wp-admin/includes/theme.php';
	require_once ABSPATH . 'wp-admin/includes/update.php';

	$themes     = wp_prepare_themes_for_js( array( $theme_obj ) );
	$theme_data = is_array( $themes ) && array() !== $themes ? reset( $themes ) : null;

	if ( is_array( $theme_data ) && isset( $theme_data['autoupdate'] ) ) {
		return $theme_data['autoupdate'];
	}

	return array(
		'enabled'   => false,
		'supported' => false,
		'forced'    => false,
	);
}

/**
 * Register the `auto_updates` field in the themes REST API response.
 *
 * This field provides information about whether theme auto-updates are or can be enabled.
 */
function sp_admin_register_theme_auto_updates_field() {
	register_rest_field(
		'theme',
		'auto_updates',
		array(
			'get_callback' => 'sp_admin_get_theme_auto_updates_data',
			'schema'       => array(
				'description' => 'Theme auto-updates information',
				'type'        => 'object',
				'context'     => array( 'view', 'edit' ),
				'readonly'    => true,
				'properties'  => array(
					'enabled'   => array(
						'type'        => 'boolean',
						'description' => 'Whether auto-updates are enabled for this theme',
					),
					'supported' => array(
						'type'        => 'boolean',
						'description' => 'Whether auto-updates are supported for this theme',
					),
					'forced'    => array(
						'type'        => 'boolean',
						'description' => 'Whether auto-updates are forced for this theme',
					),
				),
			),
		)
	);
}

add_action( 'rest_api_init', 'sp_admin_register_theme_auto_updates_field' );

/**
 * Register custom collection params for user REST API to support field-specific search.
 *
 * @since 1.0.0
 *
 * @param array $params Collection parameters.
 * @return array Modified collection parameters.
 */
function sp_admin_register_user_search_collection_params( $params ) {
	$params['email_search'] = array(
		'description'       => __( 'Search users by email address (partial match).', 'spacepress-admin' ),
		'type'              => 'string',
		'sanitize_callback' => 'sanitize_text_field',
	);

	$params['email_search_not'] = array(
		'description'       => __( 'Exclude users whose email matches (partial match).', 'spacepress-admin' ),
		'type'              => 'string',
		'sanitize_callback' => 'sanitize_text_field',
	);

	$params['name_search'] = array(
		'description'       => __( 'Search users by display name (partial match).', 'spacepress-admin' ),
		'type'              => 'string',
		'sanitize_callback' => 'sanitize_text_field',
	);

	$params['name_search_not'] = array(
		'description'       => __( 'Exclude users whose display name matches (partial match).', 'spacepress-admin' ),
		'type'              => 'string',
		'sanitize_callback' => 'sanitize_text_field',
	);

	$validate_date = function ( $value ) {
		if ( ! preg_match( '/^\d{4}-\d{2}-\d{2}$/', $value ) ) {
			return new \WP_Error(
				'rest_invalid_param',
				__( 'Date must be in YYYY-MM-DD format.', 'spacepress-admin' )
			);
		}
		return true;
	};

	$params['registered_after'] = array(
		'description'       => __( 'Limit result set to users registered on or after a given date (YYYY-MM-DD).', 'spacepress-admin' ),
		'type'              => 'string',
		'sanitize_callback' => 'sanitize_text_field',
		'validate_callback' => $validate_date,
	);

	$params['registered_before'] = array(
		'description'       => __( 'Limit result set to users registered on or before a given date (YYYY-MM-DD).', 'spacepress-admin' ),
		'type'              => 'string',
		'sanitize_callback' => 'sanitize_text_field',
		'validate_callback' => $validate_date,
	);

	return $params;
}
add_filter( 'rest_user_collection_params', 'sp_admin_register_user_search_collection_params' );

/**
 * Apply field-specific search params to the user query.
 *
 * Uses a closure to capture search values and apply them as WHERE clauses
 * in the pre_user_query action, avoiding global state.
 *
 * @since 1.0.0
 *
 * @param array           $prepared_args Array of arguments for WP_User_Query.
 * @param WP_REST_Request $request       The REST request.
 * @return array Modified arguments.
 */
function sp_admin_apply_user_search_params( $prepared_args, $request ) {
	if ( ! current_user_can( 'list_users' ) ) {
		return $prepared_args;
	}

	$email_search      = $request->get_param( 'email_search' );
	$email_search_not  = $request->get_param( 'email_search_not' );
	$name_search       = $request->get_param( 'name_search' );
	$name_search_not   = $request->get_param( 'name_search_not' );
	$registered_after  = $request->get_param( 'registered_after' );
	$registered_before = $request->get_param( 'registered_before' );

	$has_field_search = $email_search || $email_search_not || $name_search || $name_search_not;
	$has_date_filter  = $registered_after || $registered_before;

	if ( $has_field_search || $has_date_filter ) {
		$search = array(
			'email'             => $email_search ? $email_search : '',
			'email_not'         => $email_search_not ? $email_search_not : '',
			'name'              => $name_search ? $name_search : '',
			'name_not'          => $name_search_not ? $name_search_not : '',
			'registered_after'  => $registered_after ? $registered_after : '',
			'registered_before' => $registered_before ? $registered_before : '',
		);

		sp_admin_add_request_filter(
			'pre_user_query',
			static function ( $query ) use ( $search ) {
				global $wpdb;

				if ( ! empty( $search['email'] ) ) {
					$term                = '%' . $wpdb->esc_like( $search['email'] ) . '%';
					$query->query_where .= $wpdb->prepare( " AND {$wpdb->users}.user_email LIKE %s", $term );
				}

				if ( ! empty( $search['email_not'] ) ) {
					$term                = '%' . $wpdb->esc_like( $search['email_not'] ) . '%';
					$query->query_where .= $wpdb->prepare( " AND {$wpdb->users}.user_email NOT LIKE %s", $term );
				}

				// Name search uses first_name and last_name usermeta to match the UI,
				// which renders names from these meta fields (with display_name as fallback).
				// Uses EXISTS/NOT EXISTS to avoid DISTINCT temporary tables and join fan-out.
				if ( ! empty( $search['name'] ) ) {
					$term                = '%' . $wpdb->esc_like( $search['name'] ) . '%';
					$query->query_where .= $wpdb->prepare(
						" AND ({$wpdb->users}.display_name LIKE %s OR EXISTS (SELECT 1 FROM {$wpdb->usermeta} AS sp_name_meta WHERE sp_name_meta.user_id = {$wpdb->users}.ID AND sp_name_meta.meta_key IN ('first_name', 'last_name') AND sp_name_meta.meta_value LIKE %s))",
						$term,
						$term
					);
				}

				if ( ! empty( $search['name_not'] ) ) {
					$term                = '%' . $wpdb->esc_like( $search['name_not'] ) . '%';
					$query->query_where .= $wpdb->prepare(
						" AND ({$wpdb->users}.display_name NOT LIKE %s AND NOT EXISTS (SELECT 1 FROM {$wpdb->usermeta} AS sp_name_not_meta WHERE sp_name_not_meta.user_id = {$wpdb->users}.ID AND sp_name_not_meta.meta_key IN ('first_name', 'last_name') AND sp_name_not_meta.meta_value LIKE %s))",
						$term,
						$term
					);
				}

				if ( ! empty( $search['registered_after'] ) ) {
					$query->query_where .= $wpdb->prepare(
						" AND {$wpdb->users}.user_registered >= %s",
						$search['registered_after'] . ' 00:00:00'
					);
				}

				if ( ! empty( $search['registered_before'] ) ) {
					$query->query_where .= $wpdb->prepare(
						" AND {$wpdb->users}.user_registered <= %s",
						$search['registered_before'] . ' 23:59:59'
					);
				}
			}
		);
	}

	return $prepared_args;
}
add_filter( 'rest_user_query', 'sp_admin_apply_user_search_params', 10, 2 );
