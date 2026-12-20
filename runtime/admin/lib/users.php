<?php
/**
 * Users: one `wp_users` table holding two kinds of account.
 *
 * - App users: the app's own accounts (password, email code, passkey, the app's OpenID providers,
 *   a host's sign-in for an end user). The admin edits them as WordPress users.
 * - Space members: rows a host keeps for the people of its Space, marked with the
 *   `_spacefast_principal_kind` user meta. Their name, avatar, role and membership are the host's;
 *   the admin shows them and links to the host, and refuses local credential, role and delete changes.
 *
 * The two are never merged by email: a member and an app user with the same address stay two rows.
 *
 * @package SpacePress_Admin
 */

/** The user meta a host stamps on the rows it keeps for its members. */
const SP_ADMIN_MEMBER_META = '_spacefast_principal_kind';

/** The member's avatar, as the host last synced it. */
const SP_ADMIN_MEMBER_AVATAR_META = '_spacefast_principal_avatar_url';

/**
 * The host's name, as the Users screen and its refusals show it ("Managed by %s"): the
 * `SP_HOST_LABEL` constant, then the `sp_host_label` filter. Empty when the host names itself
 * nowhere, and the screen says "the host".
 *
 * @return string
 */
function sp_admin_host_label() {
	$label = defined( 'SP_HOST_LABEL' ) && is_string( SP_HOST_LABEL ) ? SP_HOST_LABEL : '';
	/**
	 * The name of the host that keeps this Space's members (`Acme Cloud`), for display.
	 *
	 * @param string $label Default `SP_HOST_LABEL`, or empty.
	 */
	$label = apply_filters( 'sp_host_label', $label );
	return is_string( $label ) ? trim( wp_strip_all_tags( $label ) ) : '';
}

/**
 * A refusal that names the host: `$named` with the label, or `$unnamed` when the host has none.
 *
 * @param string $named   Translated text with one `%s` for the host's name.
 * @param string $unnamed Translated text for a host with no name.
 * @return string
 */
function sp_admin_host_text( $named, $unnamed ) {
	$label = sp_admin_host_label();
	return '' === $label ? $unnamed : sprintf( $named, $label );
}

/**
 * Why a member can't be deleted or acted on here.
 *
 * @return string
 */
function sp_admin_member_managed_text() {
	return sp_admin_host_text(
		/* translators: %s: the host that keeps the Space's members. */
		__( 'Space members are managed in %s.', 'spacepress-admin' ),
		__( 'Space members are managed by the host.', 'spacepress-admin' )
	);
}

/**
 * Why a member's email, password and role can't change here.
 *
 * @return string
 */
function sp_admin_member_credentials_text() {
	return sp_admin_host_text(
		/* translators: %s: the host that keeps the Space's members. */
		__( 'This Space member signs in with %s; its email, password and role are managed there.', 'spacepress-admin' ),
		__( 'This Space member signs in through the host; its email, password and role are managed there.', 'spacepress-admin' )
	);
}

/**
 * Whether a user is a Space member the host keeps.
 *
 * @param int $user_id User ID.
 * @return bool
 */
function sp_admin_is_member( $user_id ) {
	$user_id = (int) $user_id;
	return $user_id > 0 && '' !== (string) get_user_meta( $user_id, SP_ADMIN_MEMBER_META, true );
}

/**
 * Whether the site has any Space member, for the Users screen's tab.
 *
 * @return bool
 */
function sp_admin_has_members() {
	$cached = wp_cache_get( 'has_members', 'sp_admin_users', false, $found );
	if ( $found && is_string( $cached ) ) {
		return '1' === $cached;
	}
	$has_members = array() !== get_users(
		array(
			'meta_key'    => SP_ADMIN_MEMBER_META, // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_key -- one indexed lookup, one row.
			'number'      => 1,
			'fields'      => 'ID',
			'count_total' => false,
		)
	);
	wp_cache_set( 'has_members', $has_members ? '1' : '0', 'sp_admin_users', HOUR_IN_SECONDS );
	return $has_members;
}

/**
 * Invalidate the cached `sp_admin_has_members()` result when member marker meta changes.
 *
 * @param mixed  $meta_id  Meta ID(s).
 * @param int    $user_id  User ID.
 * @param string $meta_key Meta key.
 */
function sp_admin_invalidate_has_members_cache( $meta_id, $user_id, $meta_key ) {
	if ( SP_ADMIN_MEMBER_META === $meta_key ) {
		wp_cache_delete( 'has_members', 'sp_admin_users' );
	}
}
add_action( 'added_user_meta', 'sp_admin_invalidate_has_members_cache', 10, 3 );
add_action( 'updated_user_meta', 'sp_admin_invalidate_has_members_cache', 10, 3 );
add_action( 'deleted_user_meta', 'sp_admin_invalidate_has_members_cache', 10, 3 );
add_action(
	'deleted_user',
	static function () {
		wp_cache_delete( 'has_members', 'sp_admin_users' );
	}
);

/**
 * The identity account status of a user, or null without SpacePress Identity.
 *
 * @param int $user_id User ID.
 * @return string|null
 */
function sp_admin_user_status( $user_id ) {
	if ( ! class_exists( '\\SpacePress\\Identity\\Users' ) || ! isset( \SpacePress\Identity\Plugin::$accounts ) ) {
		return null;
	}
	$uid      = (int) $user_id;
	$statuses = sp_admin_rest_user_batch(
		'statuses',
		static function ( $ids ) {
			try {
				return \SpacePress\Identity\Plugin::$accounts->statuses( $ids );
			} catch ( \Throwable $e ) {
				return null;
			}
		}
	);
	if ( is_array( $statuses ) && array_key_exists( $uid, $statuses ) ) {
		return $statuses[ $uid ];
	}
	try {
		return \SpacePress\Identity\Users::status( $uid );
	} catch ( \Throwable $e ) {
		return null;
	}
}

/**
 * An absolute HTTPS URL the page may link or load, or null. Only shown, never fetched by the server.
 *
 * @param mixed $url Candidate URL.
 * @return string|null
 */
function sp_admin_https_url( $url ) {
	if ( ! is_string( $url ) || 'https' !== wp_parse_url( $url, PHP_URL_SCHEME ) || '' === (string) wp_parse_url( $url, PHP_URL_HOST ) ) {
		return null;
	}
	$clean = esc_url_raw( $url, array( 'https' ) );
	return '' === $clean ? null : $clean;
}

/**
 * What the Users screen shows about an account: `sp_account` on `/wp/v2/users`.
 *
 * @param int $user_id User ID.
 * @return array{type: string, status: string|null, managed_by: string|null, role: string|null, manage_url: string|null, can_manage: bool}
 */
function sp_admin_user_account( $user_id ) {
	$user_id = (int) $user_id;
	$member  = sp_admin_is_member( $user_id );
	$status  = $user_id > 0 ? sp_admin_user_status( $user_id ) : null;
	if ( ! $member ) {
		// Core omits roles in view context. Keep them private on action responses too.
		$user  = $user_id > 0 && ( get_current_user_id() === $user_id || current_user_can( 'list_users' ) ) ? get_userdata( $user_id ) : false;
		$roles = $user ? array_intersect_key( wp_roles()->get_names(), array_flip( $user->roles ) ) : array();
		return array(
			'type'       => 'app',
			'status'     => $status,
			'managed_by' => null,
			'role'       => $roles ? implode( ', ', array_map( 'translate_user_role', $roles ) ) : null,
			'manage_url' => null,
			'can_manage' => $user && get_current_user_id() !== $user_id && current_user_can( 'edit_user', $user_id ),
		);
	}
	/**
	 * The member's role in its Space, as the host names it (`Manager`, `Editor`), for display.
	 *
	 * @param string|null $role    Null: the screen shows the WordPress roles.
	 * @param int         $user_id The member's user ID.
	 */
	$role = apply_filters( 'sp_member_role', null, $user_id );
	/**
	 * Where the host manages this Space's members, for the screen's link back.
	 *
	 * @param string|null $url     Null: no link.
	 * @param int         $user_id The member's user ID.
	 */
	$url   = apply_filters( 'sp_members_url', null, $user_id );
	$label = sp_admin_host_label();
	return array(
		'type'       => 'member',
		'status'     => $status,
		'managed_by' => '' === $label ? null : $label,
		'role'       => is_string( $role ) && '' !== $role ? $role : null,
		'manage_url' => sp_admin_https_url( $url ),
		'can_manage' => false,
	);
}

add_action(
	'rest_api_init',
	static function () {
		register_rest_field(
			'user',
			'sp_account',
			array(
				// Only for those who may list users, and for one's own account: whether someone is a member,
				// their Space role and suspension are not public.
				'get_callback' => static function ( $user ) {
					$id = (int) ( $user['id'] ?? 0 );
					return $id > 0 && empty( $user['is_invite'] ) && ( current_user_can( 'list_users' ) || get_current_user_id() === $id )
						? sp_admin_user_account( $id )
						: null;
				},
				'schema'       => array(
					'description' => __( 'Whether this is an app user or a Space member, and its account status.', 'spacepress-admin' ),
					'type'        => 'object',
					'context'     => array( 'view', 'edit' ),
					'readonly'    => true,
				),
			)
		);
		// In edit context core drops every user the viewer cannot edit after pagination.
		// Let the directory request email explicitly in view context without losing those rows.
		register_rest_field(
			'user',
			'sp_directory_email',
			array(
				'get_callback' => static function ( $user, $field, $request ) {
					$id = (int) ( $user['id'] ?? 0 );
					if ( $id <= 0 || ! empty( $user['is_invite'] ) || ! in_array( $field, wp_parse_list( $request['_fields'] ?? array() ), true )
						|| ! current_user_can( 'list_users' ) || ! current_user_can( 'edit_users' )
						|| ! current_user_can( 'edit_user', $id ) || sp_admin_is_member( $id ) ) {
						return null;
					}
					$profile = get_userdata( $id );
					return $profile ? $profile->user_email : null;
				},
				'schema'       => array(
					'description' => __( 'Email of an editable app user in the People directory.', 'spacepress-admin' ),
					'type'        => array( 'string', 'null' ),
					'context'     => array( 'view' ),
					'readonly'    => true,
				),
			)
		);
	}
);

/**
 * A member's avatar is the one the host synced, over HTTPS; everyone else keeps WordPress's.
 *
 * @param array $args        Avatar data.
 * @param mixed $id_or_email The user, as WordPress passes it.
 * @return array
 */
function sp_admin_member_avatar( $args, $id_or_email ) {
	if ( $id_or_email instanceof WP_User ) {
		$user_id = $id_or_email->ID;
	} elseif ( is_numeric( $id_or_email ) ) {
		$user_id = (int) $id_or_email;
	} elseif ( $id_or_email instanceof WP_Post ) {
		$user_id = (int) $id_or_email->post_author;
	} elseif ( $id_or_email instanceof WP_Comment ) {
		$user_id = (int) $id_or_email->user_id;
	} elseif ( is_string( $id_or_email ) && is_email( $id_or_email ) ) {
		$user    = get_user_by( 'email', $id_or_email );
		$user_id = $user ? $user->ID : 0;
	} else {
		return $args;
	}
	if ( ! sp_admin_is_member( $user_id ) ) {
		return $args;
	}
	$url = sp_admin_https_url( get_user_meta( $user_id, SP_ADMIN_MEMBER_AVATAR_META, true ) );
	if ( null !== $url ) {
		$args['url']          = $url;
		$args['found_avatar'] = true;
	}
	return $args;
}
add_filter( 'pre_get_avatar_data', 'sp_admin_member_avatar', 10, 2 );

/**
 * A member's WordPress login is the host's synthetic key: the API names it by its display name.
 *
 * @param WP_REST_Response $response The user's response.
 * @param WP_User          $user     The user.
 * @return WP_REST_Response
 */
function sp_admin_member_rest_user( $response, $user ) {
	if ( $user instanceof WP_User && sp_admin_is_member( $user->ID ) && isset( $response->data['username'] ) ) {
		$response->data['username'] = $user->display_name;
	}
	return $response;
}
add_filter( 'rest_prepare_user', 'sp_admin_member_rest_user', 10, 2 );

/**
 * Local writes to a member: its credentials, role and existence are the host's. Display fields stay
 * editable.
 *
 * @param mixed           $response The response so far.
 * @param array           $handler  The route handler.
 * @param WP_REST_Request $request  The request.
 * @return mixed
 */
function sp_admin_member_rest_guard( $response, $handler, $request ) {
	if ( ! $request instanceof WP_REST_Request || is_wp_error( $response )
		|| preg_match( '#\A/wp/v2/users/(\d+|me)\z#i', $request->get_route(), $match ) !== 1 ) {
		return $response;
	}
	$user_id = 'me' === strtolower( $match[1] ) ? get_current_user_id() : (int) $match[1];
	// Core answers a caller who may not edit this user, as it does for any user: no hint who is a member.
	if ( ! sp_admin_is_member( $user_id ) || ! current_user_can( 'edit_user', $user_id ) ) {
		return $response;
	}
	$method = $request->get_method();
	if ( 'DELETE' === $method ) {
		return new WP_Error( 'sp_member_managed', sp_admin_member_managed_text(), array( 'status' => 409 ) );
	}
	if ( in_array( $method, array( 'POST', 'PUT', 'PATCH' ), true ) ) {
		foreach ( array( 'password', 'email', 'username', 'roles' ) as $field ) {
			if ( null !== $request->get_param( $field ) ) {
				return new WP_Error( 'sp_member_managed', sp_admin_member_credentials_text(), array( 'status' => 409 ) );
			}
		}
	}
	return $response;
}
add_filter( 'rest_request_before_callbacks', 'sp_admin_member_rest_guard', 10, 3 );

/**
 * Beyond the REST API, a member gets no local credential either: no password reset email, no
 * application password, and the classic profile screen refuses its email, password and role.
 *
 * @param bool|WP_Error $allow   Whether the reset is allowed.
 * @param int           $user_id User ID.
 * @return bool|WP_Error
 */
function sp_admin_member_password_reset( $allow, $user_id ) {
	return sp_admin_is_member( (int) $user_id )
		? new WP_Error(
			'sp_member_managed',
			sp_admin_host_text(
				/* translators: %s: the host that keeps the Space's members. */
				__( 'This Space member signs in with %s.', 'spacepress-admin' ),
				__( 'This Space member signs in through the host.', 'spacepress-admin' )
			)
		)
		: $allow;
}
add_filter( 'allow_password_reset', 'sp_admin_member_password_reset', 10, 2 );

add_filter(
	'wp_is_application_passwords_available_for_user',
	static fn ( $available, $user ) => $available && ! ( $user instanceof WP_User && sp_admin_is_member( $user->ID ) ),
	10,
	2
);

/**
 * The classic profile screen (user-edit.php, profile.php) for a member.
 *
 * @param WP_Error $errors Errors so far.
 * @param bool     $update Whether an existing user is being updated.
 * @param stdClass $user   The submitted user.
 */
function sp_admin_member_profile_errors( $errors, $update, $user ) {
	if ( ! $update || empty( $user->ID ) || ! sp_admin_is_member( (int) $user->ID ) ) {
		return;
	}
	$stored = get_userdata( (int) $user->ID );
	$role   = isset( $user->role ) && $stored && ! in_array( $user->role, $stored->roles, true );
	if ( ! empty( $user->user_pass ) || $role || ( $stored && isset( $user->user_email ) && $user->user_email !== $stored->user_email ) ) {
		$errors->add( 'sp_member_managed', sp_admin_member_credentials_text() );
	}
}
add_action( 'user_profile_update_errors', 'sp_admin_member_profile_errors', 10, 3 );

/**
 * `account_type=app|member` on the users collection.
 *
 * @param array $params Collection parameters.
 * @return array
 */
function sp_admin_user_collection_params( $params ) {
	$params['account_type'] = array(
		'description' => __( 'Only app users, or only Space members.', 'spacepress-admin' ),
		'type'        => 'string',
		'enum'        => array( 'app', 'member' ),
	);
	return $params;
}
add_filter( 'rest_user_collection_params', 'sp_admin_user_collection_params' );

/**
 * @param array           $args    WP_User_Query arguments.
 * @param WP_REST_Request $request The request.
 * @return array
 */
function sp_admin_user_account_query( $args, $request ) {
	$type = $request->get_param( 'account_type' );
	if ( ! in_array( $type, array( 'app', 'member' ), true ) || ! current_user_can( 'list_users' ) ) {
		return $args;
	}
	$args['meta_query']   = isset( $args['meta_query'] ) && is_array( $args['meta_query'] ) ? $args['meta_query'] : array(); // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_query
	$args['meta_query'][] = array(
		'key'     => SP_ADMIN_MEMBER_META,
		'compare' => 'member' === $type ? 'EXISTS' : 'NOT EXISTS',
	);
	return $args;
}
add_filter( 'rest_user_query', 'sp_admin_user_account_query', 10, 2 );

/**
 * `POST /spacepress-admin/v1/users/<id>/<action>`: `suspend`, `restore`, `sign-out` (every session,
 * with SpacePress Identity) and `password-reset` (WordPress's reset email). App users only; an
 * administrator cannot act on their own account.
 */
function sp_admin_register_user_actions() {
	register_rest_route(
		'spacepress-admin/v1',
		'/users/(?P<id>\d+)/(?P<action>suspend|restore|sign-out|password-reset)',
		array(
			'methods'             => 'POST',
			'permission_callback' => static fn ( WP_REST_Request $request ) => current_user_can( 'edit_user', (int) $request['id'] ),
			'callback'            => 'sp_admin_user_action',
			'args'                => array(
				'id' => array(
					'type'     => 'integer',
					'required' => true,
				),
			),
		)
	);
}
add_action( 'rest_api_init', 'sp_admin_register_user_actions' );

/**
 * @param WP_REST_Request $request The request.
 * @return array|WP_Error
 */
function sp_admin_user_action( WP_REST_Request $request ) {
	$user_id = (int) $request['id'];
	$action  = (string) $request['action'];
	$user    = get_userdata( $user_id );
	if ( ! $user ) {
		return new WP_Error( 'rest_user_invalid_id', __( 'Invalid user ID.', 'spacepress-admin' ), array( 'status' => 404 ) );
	}
	if ( sp_admin_is_member( $user_id ) ) {
		return new WP_Error( 'sp_member_managed', sp_admin_member_managed_text(), array( 'status' => 409 ) );
	}
	if ( get_current_user_id() === $user_id && 'password-reset' !== $action ) {
		return new WP_Error( 'sp_self_action', __( 'Ask another administrator to do this for your own account.', 'spacepress-admin' ), array( 'status' => 409 ) );
	}
	if ( 'password-reset' === $action ) {
		$sent = retrieve_password( $user->user_login );
		return is_wp_error( $sent ) ? $sent : array( 'sent' => true );
	}
	if ( ! class_exists( '\\SpacePress\\Identity\\Users' ) ) {
		return new WP_Error( 'sp_identity_unavailable', __( 'Suspension and sign-out need SpacePress Identity.', 'spacepress-admin' ), array( 'status' => 501 ) );
	}
	try {
		if ( 'sign-out' === $action ) {
			\SpacePress\Identity\Users::revoke( $user_id );
		} else {
			\SpacePress\Identity\Users::suspend( $user_id, 'suspend' === $action );
		}
	} catch ( \SpacePress\Identity\Failure $e ) {
		return new WP_Error( $e->kind, $e->getMessage(), array( 'status' => $e->status ) );
	}
	return sp_admin_user_account( $user_id );
}

/**
 * The query carried inside the route in `p` (`admin.php?page=spacepress-admin&p=/users?embed=1`).
 *
 * @return array
 */
function sp_admin_route_query() {
	// phpcs:disable WordPress.Security.NonceVerification.Recommended,WordPress.Security.ValidatedSanitizedInput -- read-only hints; callers compare or validate every value.
	if ( ! is_string( $_GET['p'] ?? null ) ) {
		return array();
	}
	parse_str( (string) wp_parse_url( wp_unslash( $_GET['p'] ), PHP_URL_QUERY ), $route_query );
	// phpcs:enable
	return $route_query;
}

/**
 * Embed mode: `/wp-admin/new/<route>?embed=1[&theme=light|dark]` renders the admin without its
 * sidebar for a host page that frames it. Read from the request, or from the route's own query
 * when the request came in the query form (`admin.php?page=spacepress-admin&p=/users?embed=1`).
 *
 * @return array{embed: bool, theme: string|null}
 */
function sp_admin_embed_request() {
	$query = $_GET + sp_admin_route_query(); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- a page render; compared against fixed values, never printed.
	$theme = is_string( $query['theme'] ?? null ) && in_array( $query['theme'], array( 'light', 'dark' ), true ) ? $query['theme'] : null;
	return array(
		'embed' => '1' === ( $query['embed'] ?? null ),
		'theme' => $theme,
	);
}

/**
 * Normalize a path into canonical segments (resolving `.`, `..`, and repeated slashes)
 * so admin-prefix checks run against the same destination path a browser will request.
 *
 * @param string $pathname Path component starting with `/`.
 * @return string
 */
function sp_admin_canonicalize_path( $pathname ) {
	$segments = array();
	foreach ( explode( '/', $pathname ) as $segment ) {
		if ( '' === $segment || '.' === $segment ) {
			continue;
		}
		if ( '..' === $segment ) {
			array_pop( $segments );
			continue;
		}
		$segments[] = $segment;
	}
	return '/' . implode( '/', $segments );
}

/**
 * Whether a canonical path falls inside a configured admin prefix (exact or child).
 *
 * @param string $canonical Canonical path starting with `/`.
 * @param string $prefix    Prefix path starting with `/`.
 * @return bool
 */
function sp_admin_path_within_prefix( $canonical, $prefix ) {
	$norm = rtrim( strtolower( sp_admin_canonicalize_path( rawurldecode( $prefix ) ) ), '/' );
	if ( '' === $norm ) {
		return false;
	}
	$lower = strtolower( $canonical );
	return $lower === $norm || str_starts_with( $lower, $norm . '/' );
}

/**
 * Validate a relative live-site return path passed via `?return=/posts/hello`.
 * Rejects protocol-relative URLs, backslashes, control/whitespace characters,
 * traversal segments, invalid percent encodings, and configured admin/mount paths.
 *
 * @param mixed $raw Raw return path candidate.
 * @return string|null
 */
function sp_admin_sanitize_return_path( $raw ) {
	if ( ! is_string( $raw ) ) {
		return null;
	}
	$value = trim( $raw );
	if ( '' === $value || strlen( $value ) > 1024 || '/' !== $value[0] || str_starts_with( $value, '//' ) ) {
		return null;
	}
	if ( 1 === preg_match( '/[\\\\\x00-\x20\x7f]/', $value ) ) {
		return null;
	}
	$raw_pathname = preg_split( '/[?#]/', $value, 2 )[0];
	// Reject malformed percent-encodings so PHP and JS agree on path decoding.
	if ( 1 === preg_match( '/%(?![0-9a-fA-F]{2})/', $raw_pathname ) ) {
		return null;
	}
	$decoded = rawurldecode( $raw_pathname );
	// Decoding leaves literal `.` and `/` alone, so a raw `..` segment is still one after it.
	if (
		1 === preg_match( '#(?:^|/)\.\.(?:/|$)#', $decoded )
		|| 1 === preg_match( '/[\\\\\x00-\x20\x7f]/', $decoded )
	) {
		return null;
	}
	$canonical = sp_admin_canonicalize_path( $decoded );
	foreach ( array( '/wp-admin', wp_parse_url( admin_url(), PHP_URL_PATH ), wp_parse_url( sp_admin_url( '/' ), PHP_URL_PATH ) ) as $prefix ) {
		if ( is_string( $prefix ) && '' !== $prefix && sp_admin_path_within_prefix( $canonical, $prefix ) ) {
			return null;
		}
	}
	return $value;
}

/**
 * Live-site return path from `?return=<relative-path>` (or nested inside `p`).
 *
 * @return string|null
 */
function sp_admin_return_path_request() {
	// phpcs:disable WordPress.Security.NonceVerification.Recommended,WordPress.Security.ValidatedSanitizedInput -- read-only return hint validated by sp_admin_sanitize_return_path.
	$raw = is_string( $_GET['return'] ?? null ) ? wp_unslash( $_GET['return'] ) : null;
	// phpcs:enable
	if ( null === $raw ) {
		$raw = sp_admin_route_query()['return'] ?? null;
	}
	return sp_admin_sanitize_return_path( $raw );
}

/**
 * Validate and normalize an editor-target banner descriptor passed via `sp_admin_boot_context`.
 *
 * Accepts either a shorthand target kind (`'preview'`, `'draft'`, `'live'`) or an array with:
 * - `kind`: `'preview' | 'draft' | 'live'`
 * - `label`: optional short heading (defaults to `Editing Preview` / `Editing Draft` / `Editing Live`)
 * - `detail`: optional secondary status copy (null or `''` hides it; omitted uses a default for preview/draft)
 *
 * @param mixed $raw Raw editor target value.
 * @return array{kind: string, label: string, detail: ?string}|null
 */
function sp_admin_sanitize_editor_target( $raw ) {
	if ( is_string( $raw ) ) {
		$raw = array( 'kind' => $raw );
	}
	if ( ! is_array( $raw ) ) {
		return null;
	}
	$kind = is_string( $raw['kind'] ?? null ) ? strtolower( trim( $raw['kind'] ) ) : '';
	if ( ! in_array( $kind, array( 'preview', 'draft', 'live' ), true ) ) {
		return null;
	}
	$default_labels  = array(
		'preview' => __( 'Editing Preview', 'spacepress-admin' ),
		'draft'   => __( 'Editing Draft', 'spacepress-admin' ),
		'live'    => __( 'Editing Live', 'spacepress-admin' ),
	);
	$default_details = array(
		'preview' => __( 'Changes stay in this preview.', 'spacepress-admin' ),
		'draft'   => __( 'Changes stay in this draft.', 'spacepress-admin' ),
		'live'    => null,
	);

	$clean = static function ( $value, int $max_length ): ?string {
		if ( ! is_string( $value ) ) {
			return null;
		}
		$text = trim( (string) preg_replace( '/[\x00-\x1F\x7F]+/', ' ', $value ) );
		if ( '' === $text ) {
			return null;
		}
		return function_exists( 'mb_substr' ) ? mb_substr( $text, 0, $max_length, 'UTF-8' ) : substr( $text, 0, $max_length );
	};

	$label = $clean( $raw['label'] ?? null, 120 ) ?? $default_labels[ $kind ];
	if ( array_key_exists( 'detail', $raw ) ) {
		$detail = $clean( $raw['detail'], 240 );
	} else {
		$detail = $default_details[ $kind ];
	}

	return array(
		'kind'   => $kind,
		'label'  => $label,
		'detail' => $detail,
	);
}

/**
 * The origins that may frame the admin, as a CSP `frame-ancestors` source list. On a site the host
 * manages, its own policy decides and this is empty unless it adds to it.
 *
 * @return string[]
 */
function sp_admin_frame_ancestors() {
	$managed = \SpacePress\Wp\Runtime::managed();
	/**
	 * The frame-ancestors sources for SpacePress Admin's page (`'self'`, `https://my.example.com`).
	 * An empty list sends no policy.
	 *
	 * @param string[] $sources Default `'self'`; none on a managed site.
	 */
	$sources = apply_filters( 'sp_admin_frame_ancestors', $managed ? array() : array( "'self'" ) );
	return array_values( array_filter( (array) $sources, static fn ( $source ) => is_string( $source ) && preg_match( '#\A[^\s;,]+\z#', $source ) === 1 ) );
}

/**
 * Framing for the admin page: one policy, `Content-Security-Policy: frame-ancestors`, never a
 * conflicting `X-Frame-Options`.
 */
function sp_admin_send_frame_headers() {
	remove_action( 'admin_init', 'send_frame_options_header' );
	if ( headers_sent() ) {
		return;
	}
	header_remove( 'X-Frame-Options' );
	$sources = sp_admin_frame_ancestors();
	if ( array() !== $sources ) {
		header( 'Content-Security-Policy: frame-ancestors ' . implode( ' ', $sources ) );
	}
}
