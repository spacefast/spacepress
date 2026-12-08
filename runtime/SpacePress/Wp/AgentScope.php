<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\HttpError;
use SpacePress\Viewer;

final class AgentScope {

	public const KEY = 'sp_scope';
	public const DEFAULT = array(
		'write'     => false,
		'personal'  => false,
		'abilities' => null,
	);
	private const USER_PUBLIC = array( 'id', 'name', 'url', 'description', 'link', 'slug', 'avatar_urls', 'meta', '_links', Kinds::ROW );
	private const USERS       = '#^/wp/v2/users(/|$)#i';
	private const PASSWORDS   = '#^/wp/v2/users/[^/]+/application-passwords(/|$)#i';
	private const ACCOUNT = '#^/(spacepress-identity/v1|two-factor/[^/]+)(/|$)#i';
	private const ADMINISTRATION = '#^/wp/v2/(plugins|themes|settings|plugin-status|block-directory)(/|$)|^/wp-site-health/#i';
	private const ACCOUNT_ABILITIES = array(
		'core/get-site-info'        => true,
		'core/get-user-info'        => true,
		'core/get-environment-info' => true,
	);
	private const ADMIN_CAPS = array(
		'activate_plugins',
		'activate_plugin',
		'deactivate_plugins',
		'deactivate_plugin',
		'install_plugins',
		'delete_plugins',
		'update_plugins',
		'edit_plugins',
		'switch_themes',
		'edit_themes',
		'install_themes',
		'delete_themes',
		'update_themes',
		'update_core',
		'create_users',
		'promote_users',
		'delete_users',
		'remove_users',
	);
	private const RUNS  = '#^/(wp-abilities/v1/abilities/.+/run/?$|mcp(/|$))#i';
	private const READS = array( 'GET', 'HEAD', 'OPTIONS' );

	private static array $scopes = array();
	private static ?array $request = null;

	public static function register(): void {
		add_filter( 'rest_pre_dispatch', array( self::class, 'route' ), 0, 3 );
		add_filter( 'wp_pre_execute_ability', array( self::class, 'ability' ), 0, 4 );
		add_filter( 'map_meta_cap', array( self::class, 'capability' ), PHP_INT_MAX, 2 );
		add_filter( 'wp_get_abilities_item_include', array( self::class, 'included' ), PHP_INT_MAX, 2 );
		add_filter( 'mcp_adapter_tools_list', array( self::class, 'tools' ), PHP_INT_MAX );
		add_filter( 'rest_prepare_user', array( self::class, 'user' ), PHP_INT_MAX );
		add_filter( 'rest_prepare_comment', array( self::class, 'comment' ), PHP_INT_MAX );
		add_filter( 'rest_user_query', array( self::class, 'userQuery' ), PHP_INT_MAX );
		\SpacePress\FieldAccess::withhold(
			static fn ( array $def ): bool => self::restricted( $def ) && ! self::may( 'personal' ),
			static fn (): HttpError => self::refusal( 'personal' ),
		);
		\SpacePress\Extensions::onWrite(
			static function ( string $op, string $collection, array &$data, ?array $existing, ?Viewer $viewer, array $provided ): void {
				$schema = Plugin::instance()?->schema;
				if ( 'create' === $op && null !== $viewer && ! self::may( 'personal' ) && null !== $schema && $schema->hasCollection( $collection )
				&& array_intersect_key( $provided, self::personal( $schema->collection( $collection ) ) ) !== array() ) {
					throw self::refusal( 'personal' );
				}
			}
		);
		\SpacePress\Extensions::onWrite(
			static function ( string $op, string $collection, array &$data, ?array $existing, ?Viewer $viewer, array $provided ): void {
				$schema = Plugin::instance()?->schema;
				if ( null === $viewer || 'delete' === $op || self::current() === null || null === $schema || ! $schema->hasCollection( $collection )
				|| ( $schema->collection( $collection )['auth'] ?? false ) !== true ) {
					return;
				}
				if ( 'create' === $op ) {
					throw self::refusal( 'administration' );
				}
				if ( array_intersect_key(
					$provided,
					array(
						'email'    => true,
						'password' => true,
						'role'     => true,
					)
				) !== array() ) {
					throw self::refusal( 'account' );
				}
			}
		);
		\SpacePress\Extensions::schemaDescribe(
			static function ( array $description ): array {
				if ( ( $scope = self::current() ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
					$description['runtime']['credential'] = array( 'scope' => $scope );
				}

				return $description;
			}
		);
		self::credentials();
	}

	/**
	 * The scope of the application password that authenticated this request; null when the request is
	 * unscoped (another kind of sign-in, or a password with no scope). Core records which password it
	 * accepted, whenever in the request that happened, so no hook of SpacePress's has to be there first.
	 */
	public static function current(): ?array {
		$user = wp_get_current_user(); // core authenticates on the first call
		$uuid = function_exists( 'rest_get_authenticated_app_password' ) ? rest_get_authenticated_app_password() : null;
		if ( ! is_string( $uuid ) || ! $user->exists() ) {
			return null;
		}
		// Per user as well: the password core recorded stays set when code switches the current user.
		$key = $user->ID . ':' . $uuid;
		if ( ! array_key_exists( $key, self::$scopes ) ) {
			self::$scopes[ $key ] = self::stored( \WP_Application_Passwords::get_user_application_password( $user->ID, $uuid ) );
		}
		self::$request ??= self::$scopes[ $key ];

		return self::$scopes[ $key ] ?? self::$request;
	}

	private static function stored( mixed $item ): ?array {
		if ( ! is_array( $item ) ) {
			return null;
		}
		$earlier = BrandUpgrade::earlierScope( $item );
		if ( array_key_exists( self::KEY, $item ) ) {
			return null === $earlier ? self::normalize( $item[ self::KEY ] ) : BrandUpgrade::narrower( self::normalize( $item[ self::KEY ] ), self::normalize( $earlier ) );
		}

		return null === $earlier ? null : self::normalize( $earlier );
	}

	public static function may( string $grant ): bool {
		return ( self::current()[ $grant ] ?? true ) === true;
	}

	public static function normalize( mixed $stored ): array {
		if ( ! is_array( $stored ) ) {
			return array(
				'write'     => false,
				'personal'  => false,
				'abilities' => array(),
			);
		}
		$abilities = $stored['abilities'] ?? null;

		return array(
			'write'     => ( $stored['write'] ?? false ) === true,
			'personal'  => ( $stored['personal'] ?? false ) === true,
			'abilities' => null === $abilities ? null : array_values( array_unique( array_filter( is_array( $abilities ) ? $abilities : array(), 'is_string' ) ) ),
		);
	}

	public static function refusal( string $grant ): HttpError {
		return new HttpError(
			403,
			'scope',
			match ( $grant ) {
			'write' => 'This application password is read-only. Grant it writes (spacepress identity agent grant <user> <id> --write) or use another credential.',
			'personal' => 'This application password has no access to personal data (emails, restricted fields, account details). Grant it (spacepress identity agent grant <user> <id> --personal) or use another credential.',
			'passwords' => "A scoped application password can't read or change application passwords.",
			'administration' => "A scoped application password can't administer the site: plugins, themes, settings and other users' accounts need an unscoped credential.",
			'account' => "A scoped application password can't change the account it signs in as: its password, email and sign-in methods.",
			default => "This application password is limited to a set of abilities, and this isn't one of them.",
			}
		);
	}

	private static function error( string $grant ): \WP_Error {
		return new \WP_Error( 'sp_scope', self::refusal( $grant )->getMessage(), array( 'status' => 403 ) );
	}

	/**
	 * The same refusal as rest_pre_dispatch's answer. A response, not a WP_Error: core's batch endpoint
	 * hands this filter's result to `rest_post_dispatch` callbacks that take responses only.
	 */
	private static function refused( string $grant ): \WP_REST_Response {
		return rest_convert_error_to_response( self::error( $grant ) );
	}

	public static function authenticating( mixed $error, mixed $user, mixed $item ): void {
		if ( $error instanceof \WP_Error && is_array( $item ) && self::stored( $item ) !== null
			&& ( Runtime::plugin() === null || ( defined( 'XMLRPC_REQUEST' ) && XMLRPC_REQUEST ) ) ) {
			self::$unenforced = new \WP_Error( 'sp_scope', 'This application password is scoped by SpacePress and can be used only on the REST API of a site with an active SpacePress app.', array( 'status' => 403 ) );
			$error->merge_from( self::$unenforced );
		}
	}

	/**
	 * rest_authentication_errors, first: the refusal above can be from before the app booted, when
	 * other code makes WordPress check application passwords while plugins are still loading. The
	 * app is active now and enforces the scope, so that refusal is dropped and core resolves the
	 * user again, this time as a REST request.
	 */
	public static function booted( mixed $result ): mixed {
		$user = $GLOBALS['current_user'] ?? null;
		if ( null !== self::$unenforced && defined( 'REST_REQUEST' ) && REST_REQUEST && Runtime::plugin() !== null && ! ( $user instanceof \WP_User && $user->exists() ) ) {
			self::$unenforced        = null;
			$GLOBALS['current_user'] = null;
			rest_application_password_collect_status( null );
		}

		return $result;
	}

	/**
	 * rest_authentication_errors: the refusal above, as the request's answer. Core can resolve the user
	 * more than once in a request and keeps only its last answer, so the refusal is kept here; without
	 * this the request would go on as a visitor, which is narrower but says nothing about why.
	 */
	public static function unenforced( mixed $result ): mixed {
		if ( is_wp_error( $result ) || Runtime::plugin() !== null || ! isset( $_SERVER['PHP_AUTH_USER'], $_SERVER['PHP_AUTH_PW'] ) ) {
			return $result;
		}
		// Core skipped application passwords when it first resolved the user (at `init`, before the
		// request was known to be REST): check this one now, as core's own REST resolve would.
		if ( null === self::$unenforced && ! is_user_logged_in() ) {
			wp_authenticate_application_password( null, (string) $_SERVER['PHP_AUTH_USER'], (string) $_SERVER['PHP_AUTH_PW'] );
		}

		return self::$unenforced ?? $result;
	}

	private static ?\WP_Error $unenforced = null;

	private static function facade( array $scope, string $path, bool $read ): ?string {
		$segments = array_values( array_filter( explode( '/', $path ), static fn ( string $s ): bool => '' !== $s ) );
		$name     = $segments[0] ?? '';
		$ability = ( 'actions' === $name && count( $segments ) === 2 ) || ( count( $segments ) === 1 && isset( Plugin::instance()?->schema->globals()[ $name ] ) );

		return match ( true ) {
			$ability => null,
			null !== $scope['abilities'] && '' !== $name => 'abilities',
			! $scope['write'] && ! $read => 'write',
			! $scope['personal'] && 'auth' === $name => 'personal',
			default => null,
		};
	}

	/**
	 * rest_pre_dispatch: every REST request of a scoped credential and every internal dispatch made
	 * for it (the facade's, the batch endpoint's sub-requests, an embed). Core has already applied
	 * `_method` and `X-HTTP-Method-Override` to the method read here.
	 */
	public static function route( mixed $result, mixed $server, mixed $request ): mixed {
		$scope = self::current();
		if ( null !== $result || null === $scope || ! $request instanceof \WP_REST_Request ) {
			return $result;
		}
		$route = $request->get_route();
		if ( preg_match( '#^/(wc/v[1-4]|wc-admin|wc-analytics|wc-push-notifications|wc-telemetry)(/|$)#i', $route ) ) {
			return self::refused( 'administration' ); }
		// Woo also registers core REST controllers for its post types and taxonomies. These
		// must not bypass the app's native-store projection and whole-kind scope checks.
		if ( preg_match( '#^/wp/v2/(product|product_variation|product_cat|product_tag|product_shipping_class|shop_order|shop_order_refund)(/|$)#i', $route ) ) {
			return self::refused( 'administration' ); }
		if ( preg_match( '#^/wp-abilities/v1/abilities/woocommerce/#i', $route ) ) {
			return self::refused( 'administration' ); }
		if ( preg_match( '#^/wp-abilities/v1/abilities/(.+?)/?$#i', $route, $m ) && wp_has_ability( $m[1] )
			&& ( $grant = self::withheld( $scope, wp_get_ability( $m[1] ) ) ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			return self::refused( $grant );
		}
		$read = in_array( strtoupper( $request->get_method() ), self::READS, true );
		if ( ! Facade::dispatching() && ( $path = Facade::below( $route ) ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			$refused = self::facade( $scope, $path, $read );

			return null === $refused ? $result : self::refused( $refused );
		}
		if ( preg_match( self::PASSWORDS, $route ) && ! ( $read && preg_match( '#/application-passwords/introspect/?$#i', $route ) ) ) {
			return self::refused( 'passwords' );
		}
		if ( preg_match( self::ADMINISTRATION, $route ) ) {
			return self::refused( 'administration' );
		}
		$runs = preg_match( self::RUNS, $route ) === 1;
		if ( null !== $scope['abilities'] && ! $runs && ! self::describes( $route ) ) {
			return self::refused( 'abilities' );
		}
		if ( ! $scope['write'] && ! $read && ! $runs ) {
			return self::refused( 'write' );
		}
		if ( preg_match( self::USERS, $route ) && ! $read ) {
			foreach ( array( 'password', 'email', 'username', 'roles', 'capabilities' ) as $field ) {
				if ( $request->has_param( $field ) ) {
					return self::refused( 'account' );
				}
			}
			if ( ! $scope['personal'] ) {
				return self::refused( 'personal' );
			}
		}
		if ( preg_match( self::ACCOUNT, $route ) ) {
			return self::refused( $scope['personal'] ? 'account' : 'personal' );
		}
		if ( ! $scope['personal'] && self::probes( $request ) ) {
			return self::refused( 'personal' );
		}

		return $result;
	}

	private static function describes( string $route ): bool {
		if ( preg_match( '#^/wp-abilities/v1/abilities/(.+?)/?$#i', $route, $m ) ) {
			return self::listed( $m[1], self::current()['abilities'] ?? array() );
		}

		return preg_match( '#/application-passwords/introspect/?$#i', $route ) === 1 || ( Facade::dispatching() && Facade::path() === '' );
	}

	private static function probes( \WP_REST_Request $request ): bool {
		$route = strtolower( rtrim( $request->get_route(), '/' ) );
		$given = static fn ( mixed $v ): bool => is_array( $v ) ? array() !== $v : null !== $v && '' !== $v && false !== $v;

		return match ( $route ) {
			'/wp/v2/users' => in_array( $request['orderby'], array( 'email', 'registered_date' ), true )
				|| $given( $request['roles'] ) || $given( $request['capabilities'] ) || $given( $request['who'] ),
			// Core's comment search reads the commenter's email, URL and address.
			'/wp/v2/comments' => $given( $request['search'] ) || $given( $request['author_email'] ),
			default => false,
		};
	}

	public static function ability( mixed $pre, mixed $name, mixed $input, mixed $ability ): mixed {
		$scope = self::current();
		if ( null === $scope || ! is_string( $name ) || ! $ability instanceof \WP_Ability ) {
			return $pre;
		}
		if ( str_starts_with( $name, 'woocommerce/' ) ) {
			return self::error( 'administration' ); }
		if ( ! $scope['personal'] && self::orders( $ability ) ) {
			return self::error( 'personal' ); }
		if ( str_starts_with( $name, 'mcp-adapter/' ) ) {
			// The adapter describes any ability by name: one this credential isn't shown is not described.
			$described = 'mcp-adapter/get-ability-info' === $name && is_array( $input ) && is_string( $input['ability_name'] ?? null ) ? $input['ability_name'] : null;
			if ( null !== $described && wp_has_ability( $described ) && ( $grant = self::withheld( $scope, wp_get_ability( $described ) ) ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
				return self::error( $grant );
			}
			// The adapter's execute tool carries another ability's name, judged when that one runs. Its
			// discovery tools list every ability, which a credential limited to named ones doesn't see.
			return null !== $scope['abilities'] && 'mcp-adapter/execute-ability' !== $name ? self::error( 'abilities' ) : $pre;
		}
		if ( null !== $scope['abilities'] && ! self::listed( $name, $scope['abilities'] ) ) {
			return new \WP_Error( 'sp_scope', "This application password is limited to a set of abilities, and `$name` isn't one of them.", array( 'status' => 403 ) );
		}
		if ( ! $scope['write'] && empty( ( (array) $ability->get_meta_item( 'annotations', array() ) )['readonly'] ) ) {
			return self::error( 'write' );
		}
		if ( ! $scope['personal'] && ( str_starts_with( $name, 'spacepress-identity/' ) || isset( self::ACCOUNT_ABILITIES[ $name ] ) ) ) {
			return self::error( 'personal' );
		}

		return $pre;
	}

	private static function orders( \WP_Ability $ability ): bool {
		$kind   = ( (array) $ability->get_meta_item( 'spacepress', array() ) )['collection'] ?? null;
		$schema = Plugin::instance()?->schema;

		return is_string( $kind ) && null !== $schema && $schema->hasCollection( $kind ) && ( $schema->collection( $kind )['commerce'] ?? '' ) === 'order';
	}

	private static function withheld( array $scope, \WP_Ability $ability ): ?string {
		if ( str_starts_with( $ability->get_name(), 'woocommerce/' ) ) {
			return 'administration';
		}
		$marked = ( (array) $ability->get_meta_item( 'spacepress', array() ) )['personal'] ?? false;

		return ! $scope['personal'] && ( true === $marked || self::orders( $ability ) ) ? 'personal' : null;
	}

	public static function included( mixed $include, mixed $ability ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.includeFound -- Preserve the existing PHP parameter name.
		$scope = $include && $ability instanceof \WP_Ability ? self::current() : null;

		return null === $scope ? $include : self::withheld( $scope, $ability ) === null;
	}

	/**
	 * mcp_adapter_tools_list: a server's tools are named when it is built, not read from the filtered
	 * registry, so the same rule is applied to them here. A credential limited to named abilities is
	 * shown those tools only.
	 */
	public static function tools( mixed $tools ): mixed {
		$scope = self::current();
		if ( null === $scope || ! is_array( $tools ) ) {
			return $tools;
		}
		// The adapter names a tool after its ability, with the slash as a hyphen. Read from the registry
		// itself: wp_get_abilities() has already left out what this credential isn't shown.
		$abilities = array();
		foreach ( \WP_Abilities_Registry::get_instance()?->get_all_registered() ?? array() as $ability ) {
			$abilities[ str_replace( '/', '-', $ability->get_name() ) ][] = $ability;
		}

		return array_values(
			array_filter(
				$tools,
				static function ( mixed $tool ) use ( $scope, $abilities ): bool {
					$name = is_object( $tool ) && method_exists( $tool, 'getName' ) ? (string) $tool->getName() : ( is_array( $tool ) ? (string) ( $tool['name'] ?? '' ) : '' );
					if ( ! isset( $abilities[ $name ] ) ) {
						return null === $scope['abilities'] && ! str_starts_with( $name, 'woocommerce-' );
					}
					foreach ( $abilities[ $name ] as $ability ) {
						if ( self::withheld( $scope, $ability ) !== null || ( null !== $scope['abilities'] && ! self::listed( $ability->get_name(), $scope['abilities'] ) ) ) {
							return false;
						}
					}

					return true;
				}
			)
		);
	}

	public static function capability( mixed $caps, mixed $cap ): mixed {
		return is_string( $cap ) && in_array( $cap, self::ADMIN_CAPS, true ) && self::signedIn() !== null ? array( 'do_not_allow' ) : $caps;
	}

	/**
	 * The request's scope, for capability checks. Core asks capabilities while it is still resolving
	 * the user, so this never resolves it: it reads what core has recorded so far.
	 */
	private static function signedIn(): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( null !== self::$request ) {
			return self::$request;
		}
		$uuid = function_exists( 'rest_get_authenticated_app_password' ) ? rest_get_authenticated_app_password() : null;
		$user = $GLOBALS['current_user'] ?? null;
		if ( ! is_string( $uuid ) || ! $user instanceof \WP_User || ! $user->exists() ) {
			return null;
		}

		return self::$request = self::stored( \WP_Application_Passwords::get_user_application_password( $user->ID, $uuid ) ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
	}

	private static function listed( string $name, array $allowed ): bool {
		foreach ( $allowed as $pattern ) {
			if ( $pattern === $name || ( str_ends_with( $pattern, '/*' ) && strlen( $pattern ) > 2 && str_starts_with( $name, substr( $pattern, 0, -1 ) ) ) ) {
				return true;
			}
		}

		return false;
	}

	public static function user( mixed $response ): mixed {
		if ( self::may( 'personal' ) || ! $response instanceof \WP_REST_Response || ! is_array( $data = $response->get_data() ) ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			return $response;
		}
		$data = array_intersect_key( $data, array_flip( self::USER_PUBLIC ) );
		if ( isset( $data['meta'] ) ) {
			$users        = Plugin::instance()?->schema->auth()['collection'] ?? null;
			$spec         = null === $users ? null : Plugin::instance()->schema->collection( $users );
			$data['meta'] = null === $spec ? array() : array_intersect_key( (array) $data['meta'], array_diff_key( $spec['columns'], self::personal( $spec ) ) );
		}
		$response->set_data( $data );

		return $response;
	}

	public static function comment( mixed $response ): mixed {
		if ( ! self::may( 'personal' ) && $response instanceof \WP_REST_Response && is_array( $data = $response->get_data() ) ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			$response->set_data(
				array_diff_key(
					$data,
					array(
						'author_email'      => true,
						'author_ip'         => true,
						'author_user_agent' => true,
					)
				)
			);
		}

		return $response;
	}

	/** rest_user_query: core's user search reads email and login; without `personal` it reads names. */
	public static function userQuery( mixed $args ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! self::may( 'personal' ) && is_array( $args ) && isset( $args['search'] ) ) {
			$args['search_columns'] = array( 'display_name' );
		}

		return $args;
	}

	public static function personal( array $spec ): array {
		return array_map( static fn (): bool => true, array_filter( $spec['columns'], self::restricted( ... ) ) );
	}

	private static function restricted( array $def ): bool {
		return ( $def['type'] ?? '' ) === 'email' || isset( $def['access']['read'] );
	}

	private static bool $cookie = false;

	public static function trackCookie(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		add_action(
			'auth_cookie_valid',
			static function (): void {
				self::$cookie = true;
			}
		);
	}

	private static function credentials(): void {
		add_action(
			'wp_create_application_password',
			static function ( mixed $userId, mixed $item, mixed $password, mixed $args ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$asked = is_array( $args ) ? ( $args[ self::KEY ] ?? null ) : null;
				// Core's own Application Passwords screens create through this REST route with the browser's
				// cookie; a password another plugin creates in PHP keeps core's behaviour.
				$form = self::$cookie && wp_is_serving_rest_request()
				&& preg_match( self::PASSWORDS, (string) ( $GLOBALS['wp']->query_vars['rest_route'] ?? '' ) ) === 1;
				if ( is_array( $asked ) || $form ) {
					self::store( (int) $userId, (string) ( $item['uuid'] ?? '' ), self::normalize( ( is_array( $asked ) ? $asked : array() ) + self::DEFAULT ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				}
			},
			10,
			4
		);
		add_filter(
			'rest_pre_insert_application_password',
			static function ( mixed $prepared, mixed $request ): mixed {
				if ( is_object( $prepared ) && $request instanceof \WP_REST_Request && is_array( $request[ self::KEY ] ) ) {
					$prepared->{self::KEY} = $request[ self::KEY ];
				}

				return $prepared;
			},
			10,
			2
		);
		add_action(
			'rest_api_init',
			static function (): void {
				register_rest_field(
					'application-password',
					self::KEY,
					array(
						'get_callback'    => static function ( array $item, string $field, \WP_REST_Request $request ): ?array {
							// The stored entry: a create answers before core's own copy of the item has the scope.
							$user   = (int) ( 'me' === $request['user_id'] || null === $request['user_id'] ? get_current_user_id() : $request['user_id'] );
							$stored = \WP_Application_Passwords::get_user_application_password( $user, (string) ( $item['uuid'] ?? '' ) ) ?? $item;

							return self::stored( $stored );
						},
						'update_callback' => static function ( mixed $value, mixed $item, string $field, \WP_REST_Request $request ): bool|\WP_Error {
							if ( ! isset( $request['uuid'] ) ) {
								return true;
							}
							$user = (int) ( 'me' === $request['user_id'] ? get_current_user_id() : $request['user_id'] );

							return self::store( $user, (string) $request['uuid'], self::normalize( $value ) );
						},
						'schema'          => array(
							'description' => 'What this application password may do. A password created in wp-admin without one is read-only with no access to personal data.',
							'type'        => array( 'object', 'null' ),
							'context'     => array( 'view', 'edit', 'embed' ),
							'properties'  => array(
								'write'     => array( 'type' => 'boolean' ),
								'personal'  => array( 'type' => 'boolean' ),
								'abilities' => array(
									'type'  => array( 'array', 'null' ),
									'items' => array( 'type' => 'string' ),
								),
							),
						),
					)
				);
			}
		);
		add_action( 'wp_create_application_password_form', static fn () => self::form( 'wp_application_passwords_new_password_request' ) );
		add_action( 'wp_authorize_application_password_form', static fn () => self::form( 'wp_application_passwords_approve_app_request' ) );
		add_filter( 'manage_application-passwords-user_columns', static fn ( array $columns ): array => array_slice( $columns, 0, 1, true ) + array( self::KEY => 'Scope' ) + $columns );
		add_action(
			'manage_application-passwords-user_custom_column',
			static function ( string $column, array $item ): void {
				if ( self::KEY === $column ) {
					echo esc_html( self::describe( self::stored( $item ) ) );
				}
			},
			10,
			2
		);
		add_action(
			'manage_application-passwords-user_custom_column_js_template',
			static function ( string $column ): void {
				if ( self::KEY === $column ) {
					echo "{{ data.sp_scope ? ( data.sp_scope.write ? 'Read and write' : 'Read-only' ) + '; ' + ( data.sp_scope.personal ? 'personal data' : 'no personal data' )"
					. " + ( data.sp_scope.abilities ? '; abilities: ' + ( data.sp_scope.abilities.join( ', ' ) || 'none' ) : '' ) : 'Unscoped: everything the user can do' }}";
				}
			}
		);
	}

	public static function store( int $userId, string $uuid, ?array $scope ): bool|\WP_Error { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$passwords = \WP_Application_Passwords::get_user_application_passwords( $userId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		foreach ( $passwords as $i => $item ) {
			if ( ( $item['uuid'] ?? null ) === $uuid ) {
				$passwords[ $i ] = BrandUpgrade::withEarlierScope( $passwords[ $i ], $scope );
				unset( $passwords[ $i ][ self::KEY ] );
				if ( null !== $scope ) {
					$passwords[ $i ][ self::KEY ] = $scope;
				}
				update_user_meta( $userId, \WP_Application_Passwords::USERMETA_KEY_APPLICATION_PASSWORDS, $passwords ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.

				return true;
			}
		}

		return new \WP_Error( 'application_password_not_found', __( 'Could not find an application password with that id.' ), array( 'status' => 404 ) );
	}

	public static function cli( array $args, array $flags ): array {
		$fail = static fn ( string $detail ): \InvalidArgumentException => new \InvalidArgumentException( $detail );
		$who  = (string) ( $args[1] ?? '' );
		$user = ctype_digit( $who ) ? get_user_by( 'id', (int) $who ) : get_user_by( 'login', $who );
		if ( ! $user instanceof \WP_User ) {
			throw $fail( 'Usage: identity agent add <user> --name=<name> [--write] [--personal] [--abilities=<a,b>] | agent list <user> | agent grant <user> <id> [--write] [--personal] [--abilities=<a,b>] | agent revoke <user> <id>' );
		}
		if ( ( $flags['abilities'] ?? null ) === true || ( $flags['abilities'] ?? null ) === '' ) {
			throw $fail( '--abilities needs a list, such as --abilities=blog/posts-list,blog/posts-get; leave the flag out for every ability' );
		}
		$scope  = self::normalize(
			array(
				'write'     => ( $flags['write'] ?? false ) === true,
				'personal'  => ( $flags['personal'] ?? false ) === true,
				'abilities' => isset( $flags['abilities'] ) && is_string( $flags['abilities'] ) ? array_filter( array_map( 'trim', explode( ',', $flags['abilities'] ) ) ) : null,
			)
		);
		$public = static fn ( array $item ): array => array(
			'id'       => $item['uuid'],
			'name'     => $item['name'],
			'user'     => $user->user_login,
			'scope'    => self::stored( $item ),
			'lastUsed' => isset( $item['last_used'] ) ? gmdate( 'c', (int) $item['last_used'] ) : null,
		);
		$find   = static fn (): array => \WP_Application_Passwords::get_user_application_password( $user->ID, (string) ( $args[2] ?? '' ) )
			?? throw $fail( "No application password {$args[2]} for {$user->user_login}" );
		switch ( $args[0] ?? '' ) {
			case 'add':
				if ( ! wp_is_application_passwords_available_for_user( $user ) ) {
					throw $fail( "Application passwords are not available for {$user->user_login}" );
				}
				$created = \WP_Application_Passwords::create_new_application_password(
					$user->ID,
					array(
						'name'    => (string) ( $flags['name'] ?? '' ),
						self::KEY => $scope,
					)
				);
				if ( is_wp_error( $created ) ) {
					throw $fail( $created->get_error_message() );
				}
				self::store( $user->ID, $created[1]['uuid'], $scope );

				return array( 'password' => \WP_Application_Passwords::chunk_password( $created[0] ) ) + $public( array( self::KEY => $scope ) + $created[1] );
			case 'list':
				return array_map( $public, \WP_Application_Passwords::get_user_application_passwords( $user->ID ) );
			case 'grant':
				$item = $find();
				self::store( $user->ID, $item['uuid'], $scope );

				return $public( array( self::KEY => $scope ) + $item );
			case 'revoke':
				$item = $find();
				\WP_Application_Passwords::delete_application_password( $user->ID, $item['uuid'] );

				return array( 'revoked' => $item['uuid'] );
			default:
				throw $fail( 'Unknown agent command; use add, list, grant or revoke' );
		}
	}

	public static function describe( ?array $scope ): string {
		if ( null === $scope ) {
			return 'Unscoped: everything the user can do';
		}
		$parts = array( $scope['write'] ? 'Read and write' : 'Read-only', $scope['personal'] ? 'personal data' : 'no personal data' );
		if ( null !== $scope['abilities'] ) {
			$parts[] = 'abilities: ' . ( array() === $scope['abilities'] ? 'none' : implode( ', ', $scope['abilities'] ) );
		}

		return implode( '; ', $parts );
	}

	private static function form( string $filter ): void {
		?>
		<div class="form-field spacepress-scope">
			<p class="description">A new application password is <strong>read-only</strong> and has no access to personal data. Grant more only to an agent that needs it:</p>
			<p><label><input type="checkbox" id="spacepress-scope-write" /> Allow writes (create, update and delete as this user)</label></p>
			<p><label><input type="checkbox" id="spacepress-scope-personal" /> Allow personal data (emails, restricted fields, account details)</label></p>
			<p><label for="spacepress-scope-abilities">Limit to these abilities (optional, one per line, such as <code>blog/posts-list</code> or <code>blog/*</code>)</label><br />
				<textarea id="spacepress-scope-abilities" rows="3" class="large-text code"></textarea></p>
		</div>
		<script>
		// Core's form script loads in the footer; it asks this filter for the request when the button is pressed.
		document.addEventListener('DOMContentLoaded', function () {
			wp.hooks.addFilter(<?php echo wp_json_encode( $filter ); ?>, 'sp/scope', function (request) {
				var abilities = document.getElementById('spacepress-scope-abilities').value.split(/\s+/).filter(Boolean);
				var scope = {
					write: document.getElementById('spacepress-scope-write').checked,
					personal: document.getElementById('spacepress-scope-personal').checked
				};
				// No limit is no key: the form is sent form-encoded, where a null arrives as an empty
				// string and REST reads that as an empty list, which is "no abilities at all".
				if (abilities.length) {
					scope.abilities = abilities;
				}
				request[<?php echo wp_json_encode( self::KEY ); ?>] = scope;
				return request;
			});
		});
		</script>
		<?php
	}
}
