<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Access;
use SpacePress\FieldAccess;
use SpacePress\HttpError;
use SpacePress\Schema;
use SpacePress\Viewer;

final class CoreAccess {

	private const META       = array( 'read_post', 'edit_post', 'publish_post', 'delete_post' );
	private const STRUCTURED = array( 'group', 'repeater', 'blocks' );
	/** Legacy/deprecated XML-RPC read methods that bypass xmlrpc_prepare_post / xmlrpc_prepare_user. */
	private const UNFILTERED_XMLRPC = array(
		'metaWeblog.getPost',
		'metaWeblog.getRecentPosts',
		'blogger.getPost',
		'blogger.getRecentPosts',
		'blogger.getUserInfo',
		'mt.getRecentPostTitles',
		'mt.getPostCategories',
		'wp.getPage',
		'wp.getPages',
		'wp.getPageList',
		'wp.getAuthors',
	);

	private static ?array $primitives = null;
	private static array $keys = array();
	private static array $scope = array();
	private static array $checked = array();
	private static array $members = array();
	private static array $readable = array();
	private static int $generation = 0;

	public static function register(): void {
		add_filter( 'map_meta_cap', array( self::class, 'mapMetaCap' ), 10, 4 );
		// Core lets `assign_terms` create a term in a flat taxonomy; SpacePress's create rule decides (ruling 29).
		add_filter( 'pre_insert_term', array( self::class, 'termCreate' ), PHP_INT_MAX, 2 );
		// Last: SCF adds its field links on the same filters at 10, registered later in the request.
		add_filter( 'rest_prepare_revision', array( self::class, 'prepareChild' ), PHP_INT_MAX, 3 );
		add_filter( 'rest_prepare_autosave', array( self::class, 'prepareChild' ), PHP_INT_MAX, 3 );
		add_filter( 'xmlrpc_methods', array( self::class, 'xmlrpcMethods' ), 100 );
		add_filter( 'xmlrpc_prepare_post', array( self::class, 'xmlrpcPost' ), PHP_INT_MAX, 3 );
		add_filter( 'xmlrpc_prepare_user', array( self::class, 'xmlrpcUser' ), PHP_INT_MAX, 3 );
		add_action( 'pre_get_posts', array( self::class, 'xmlrpcQuery' ) );
		add_action( 'pre_get_posts', array( self::class, 'adminList' ) );
		add_filter( 'acf/prepare_field', array( self::class, 'formField' ), 20 );
		add_filter( 'is_protected_meta', array( self::class, 'protectedMeta' ), 10, 3 );
		add_filter( 'edit_post_content', array( self::class, 'adminContent' ), 10, 2 );
		add_filter( 'editable_slug', array( self::class, 'adminSlug' ), 10, 2 );
		add_filter( 'wp_get_revision_ui_diff', array( self::class, 'revisionDiff' ), PHP_INT_MAX, 3 );
		foreach ( array(
			'clean_post_cache',
			'set_current_user',
			'set_user_role',
			'add_user_role',
			'remove_user_role',
			'added_user_meta',
			'updated_user_meta',
			'deleted_user_meta',
			'profile_update',
			'added_post_meta',
			'updated_post_meta',
			'deleted_post_meta',
			'set_object_terms',
		) as $hook ) {
			add_action( $hook, array( self::class, 'flush' ) );
		}
		\SpacePress\Extensions::onWritten(
			static function (): void {
				self::flush();
			}
		);
	}

	public static function flush(): void {
		self::$keys     = array();
		self::$scope    = array();
		self::$checked  = array();
		self::$members  = array();
		self::$readable = array();
		++self::$generation;
		Access::clearCache();
	}

	public static function readable( string $collection, array $ids, Viewer $viewer ): void {
		$key = self::key( $collection, 'read', $viewer );
		foreach ( $ids as $id ) {
			self::$readable[ $key ][ (int) $id ] = true;
		}
	}

	private static function key( string $collection, string $op, Viewer $viewer ): string {
		return serialize( array( $collection, $op, $viewer->user, $_COOKIE[ 'wp-postpass_' . COOKIEHASH ] ?? null ) );
	}

	public static function generation(): int {
		return self::$generation;
	}

	public static function mapMetaCap( array $caps, string $cap, int $userId, array $args ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$plugin = Plugin::instance();
		if ( null === $plugin ) {
			return $caps;
		}
		if ( in_array( $cap, self::META, true ) ) {
			$post = isset( $args[0] ) ? get_post( (int) $args[0] ) : null;
			if ( $post instanceof \WP_Post && 'revision' === $post->post_type ) {
				if ( 'delete_post' === $cap ) {
					return $caps;
				}
				$post = get_post( $post->post_parent );
			}
			$collection = $post instanceof \WP_Post ? self::collection( $post->post_type ) : null;
			if ( null === $collection ) {
				return $caps;
			}
			$allowed = self::post_allowed( $collection, $cap, $post, $userId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			// The store already checked the post's visibility, including password proof. WordPress
			// maps a published post's read to `read`, which anonymous visitors lack.
			if ( self::schema()->collection( $collection )['native'] ?? false ) {
				if ( ! $allowed ) {
					return array( 'do_not_allow' );
				}
				return 'read_post' === $cap && 'publish' === $post->post_status && $caps === array( 'read' ) ? array( 'exist' ) : $caps; // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			}

			return self::grant( $allowed );
		}
		if ( in_array( $cap, array( 'edit_term', 'delete_term', 'assign_term' ), true ) ) {
			$term     = isset( $args[0] ) ? get_term( (int) $args[0] ) : null;
			$taxonomy = $term instanceof \WP_Term ? self::taxonomyKind( $term->taxonomy ) : null;
			if ( null !== $taxonomy ) {
				return self::grant( self::term_allowed( $taxonomy, $cap, $term, $userId ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			}

			return $caps;
		}
		[$collection, $kind] = self::primitives()[ $cap ] ?? array( null, null );
		if ( null === $collection ) {
			return $caps;
		}

		return self::grant( self::type_allowed( $collection, $kind, $userId ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	private static function term_allowed( string $taxonomy, string $cap, \WP_Term $term, int $userId ): bool { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$viewer = self::viewer_for( $userId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null === $viewer || null === $viewer->user ) {
			return false;
		}

		return match ( $cap ) {
			'edit_term' => self::covers( $taxonomy, 'update', $term->term_id, $viewer ),
			'delete_term' => self::covers( $taxonomy, 'delete', $term->term_id, $viewer ),
			'assign_term' => self::type_allowed( $taxonomy, 'assign', $userId ) && self::covers( $taxonomy, 'read', $term->term_id, $viewer ), // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		};
	}

	public static function termCreate( mixed $term, mixed $taxonomy ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$plugin = Plugin::instance();
		if ( $term instanceof \WP_Error || ! is_string( $taxonomy ) || null === $plugin || $plugin->connection()->busy()
			|| get_current_user_id() === 0 || ( $kind = self::taxonomyKind( $taxonomy ) ) === null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			return $term;
		}
		$viewer = self::viewer();
		$rule   = Access::collectionRules( self::schema()->collection( $kind ) )['create'];
		if ( null === $viewer || Access::evaluate( $rule, $viewer, 'create', array( 'name' => (string) $term ) ) === false ) {
			return new \WP_Error( 'rest_cannot_create', __( 'Sorry, you are not allowed to create terms in this taxonomy.' ), array( 'status' => rest_authorization_required_code() ) );
		}

		return $term;
	}

	private static function post_allowed( string $collection, string $cap, \WP_Post $post, int $userId ): bool { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$viewer = self::viewer_for( $userId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null === $viewer || ( 'read_post' !== $cap && null === $viewer->user ) ) {
			return false;
		}
		if ( 'auto-draft' === $post->post_status ) {
			// "Add New" makes an auto-draft the editor loads and saves: its author's, under the create rule.
			return null !== $viewer->user && (int) $post->post_author === $viewer->user['id'] && self::rule_may_allow( $collection, 'create', $viewer );
		}
		$op = array(
			'read_post'    => 'read',
			'edit_post'    => 'update',
			'publish_post' => 'update',
			'delete_post'  => 'delete',
		)[ $cap ];
		if ( 'trash' === $post->post_status ) {
			$spec = self::schema()->collection( $collection );
			if ( 'delete' === $op && ( $spec['softDelete'] ?? false ) ) {
				return self::unrestricted( $collection, 'restore', $viewer ) || self::unrestricted( $collection, 'purge', $viewer );
			}

			return self::unrestricted( $collection, $op, $viewer );
		}

		return self::covers( $collection, $op, $post->ID, $viewer );
	}

	private static function type_allowed( string $collection, string $kind, int $userId ): bool { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$viewer = self::viewer_for( $userId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null === $viewer ) {
			return false;
		}
		if ( 'readAll' === $kind ) {
			return self::unrestricted( $collection, 'read', $viewer );
		}
		if ( null === $viewer->user ) {
			return false;
		}

		return match ( $kind ) {
			'assign' => array_filter(
				self::schema()->collection( $collection )['wp']['on'] ?? array(),
				static fn ( string $kind ): bool => self::rule_may_allow( $kind, 'create', $viewer ) || self::rule_may_allow( $kind, 'update', $viewer )
			) !== array(),
			'manage' => self::rule_may_allow( $collection, 'create', $viewer ) || self::rule_may_allow( $collection, 'update', $viewer ) || self::rule_may_allow( $collection, 'delete', $viewer ),
			'create' => self::rule_may_allow( $collection, 'create', $viewer ),
			'edit' => self::rule_may_allow( $collection, 'update', $viewer ) || self::rule_may_allow( $collection, 'create', $viewer ),
			'delete' => self::rule_may_allow( $collection, 'delete', $viewer ),
			'updateAll' => self::unrestricted( $collection, 'update', $viewer ),
			'deleteAll' => self::unrestricted( $collection, 'delete', $viewer ),
		};
	}

	private static function primitives(): array {
		if ( null === self::$primitives ) {
			self::$primitives = array();
			foreach ( self::post_backed() as $name => $spec ) {
				if ( $spec['native'] ?? false ) {
					continue;
				}
				$t                 = $spec['wp']['postType'];
				self::$primitives += array(
					"create_$t"           => array( $name, 'create' ),
					"edit_$t"             => array( $name, 'edit' ),
					"publish_$t"          => array( $name, 'edit' ),
					"edit_others_$t"      => array( $name, 'updateAll' ),
					"edit_published_$t"   => array( $name, 'updateAll' ),
					"edit_private_$t"     => array( $name, 'updateAll' ),
					"delete_$t"           => array( $name, 'delete' ),
					"delete_others_$t"    => array( $name, 'deleteAll' ),
					"delete_published_$t" => array( $name, 'deleteAll' ),
					"delete_private_$t"   => array( $name, 'deleteAll' ),
					"read_private_$t"     => array( $name, 'readAll' ),
				);
			}
			foreach ( self::schema()->taxonomies() as $name => $spec ) {
				$t                 = $spec['wp']['taxonomy'];
				self::$primitives += array(
					"manage_$t" => array( $name, 'manage' ),
					"edit_$t"   => array( $name, 'edit' ),
					"delete_$t" => array( $name, 'delete' ),
					"assign_$t" => array( $name, 'assign' ),
				);
			}
		}

		return self::$primitives;
	}

	private static function grant( bool $allowed ): array {
		return array( $allowed ? 'exist' : 'do_not_allow' );
	}

	private static function rule_may_allow( string $collection, string $op, Viewer $viewer ): bool {
		$rule = Access::collectionRules( self::schema()->collection( $collection ) )[ $op ];

		return isset( $rule['fn'] ) || Access::evaluate( $rule, $viewer, $op, null ) !== false;
	}

	public static function covers( string $collection, string $op, int|string $pk, Viewer $viewer ): bool {
		$key = self::key( $collection, $op, $viewer );
		$id  = (int) $pk;
		if ( 'read' === $op && isset( self::$readable[ $key ][ $id ] ) ) {
			return true;
		}
		if ( isset( self::$checked[ $key ] ) && array_key_exists( $id, self::$checked[ $key ] ) ) {
			return self::$checked[ $key ][ $id ];
		}
		if ( array_key_exists( $key, self::$keys ) ) {
			$keys = self::$keys[ $key ];
			if ( null === $keys || false === $keys || array() === $keys ) {
				return null === $keys;
			}
			if ( ! isset( self::$members[ $key ] ) ) {
				foreach ( $keys as $k ) {
					self::$members[ $key ][ (int) $k ] = true;
				}
			}

			return isset( self::$members[ $key ][ $id ] );
		}
		if ( 'read' === $op && $id > 0 ) {
			self::prime_password_cookie( $collection, $id );
		}
		$scope = self::scope( $collection, $op, $viewer );
		if ( null === $scope || false === $scope ) {
			return null === $scope;
		}
		try {
			return self::$checked[ $key ][ $id ] = ( $scope['check'] )( $pk ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Cache the per-ID check inline.
		} catch ( HttpError ) {
			self::$scope[ $key ] = false;
			self::$keys[ $key ]  = false;

			return false;
		}
	}

	private static function unrestricted( string $collection, string $op, Viewer $viewer ): bool {
		return null === self::scope( $collection, $op, $viewer );
	}

	public static function hasAny( string $collection, string $op, Viewer $viewer ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$scope = self::scope( $collection, $op, $viewer );
		if ( null === $scope || false === $scope ) {
			return null === $scope;
		}
		try {
			return ( $scope['hasAny'] )();
		} catch ( HttpError ) {
			$key                 = self::key( $collection, $op, $viewer );
			self::$scope[ $key ] = false;
			self::$keys[ $key ]  = false;

			return false;
		}
	}

	public static function postClauses( string $collection, string $op, Viewer $viewer, bool $includeBaseWhere = true ): array|null|false { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$scope = self::scope( $collection, $op, $viewer );
		if ( null === $scope || false === $scope ) {
			return $scope;
		}
		$posts = Plugin::instance()?->connection()->wpdb()->posts ?? throw new \LogicException( 'No SpacePress app' );
		try {
			return ( $scope['clauses'] )( $posts, $includeBaseWhere ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		} catch ( HttpError ) {
			$key                 = self::key( $collection, $op, $viewer );
			self::$scope[ $key ] = false;
			self::$keys[ $key ]  = false;

			return false;
		}
	}

	public static function termClauses( string $collection, string $op, Viewer $viewer, bool $includeBaseWhere = true ): array|null|false { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$scope = self::scope( $collection, $op, $viewer );
		if ( null === $scope || false === $scope ) {
			return $scope;
		}
		try {
			return ( $scope['clauses'] )( 'tt', $includeBaseWhere ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		} catch ( HttpError ) {
			$key                 = self::key( $collection, $op, $viewer );
			self::$scope[ $key ] = false;
			self::$keys[ $key ]  = false;

			return false;
		}
	}

	public static function evaluatedGuards( string $collection, string $op, Viewer $viewer ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$key = self::key( $collection, $op, $viewer );
		if ( ! array_key_exists( $key, self::$scope ) ) {
			return null;
		}
		$scope = self::$scope[ $key ];

		return is_array( $scope ) ? $scope['guards'] : ( null === $scope ? array() : null );
	}

	public static function keys( string $collection, string $op, Viewer $viewer ): array|null|false {
		$key = self::key( $collection, $op, $viewer );
		if ( array_key_exists( $key, self::$keys ) ) {
			return self::$keys[ $key ];
		}
		$scope = self::scope( $collection, $op, $viewer );
		if ( null === $scope || false === $scope ) {
			return self::$keys[ $key ] = $scope; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Cache the scope result inline.
		}
		try {
			return self::$keys[ $key ] = ( $scope['all'] )(); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Cache the materialized keys inline.
		} catch ( HttpError ) {
			self::$scope[ $key ] = false;

			return self::$keys[ $key ] = false; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Cache the denied state inline.
		}
	}

	private static function prime_password_cookie( string $collection, ?int $post_id ): void {
		if ( null === $post_id || $post_id <= 0 || ! WpPostStore::hasPostPassCookie() ) {
			return;
		}
		$store = Plugin::instance()?->db()->store();
		if ( $store instanceof CompositeStore && $store->isPostBacked( $collection ) ) {
			$store->posts->primeCookieForPost( $collection, $post_id );
		}
	}

	private static function scope( string $collection, string $op, Viewer $viewer, bool $validate = false ): array|null|false {
		$key = self::key( $collection, $op, $viewer );
		if ( array_key_exists( $key, self::$scope ) ) {
			return self::$scope[ $key ];
		}
		try {
			$access              = Plugin::instance()?->db()->prepareAccess( $collection, $op, $viewer, validate: $validate );
			self::$scope[ $key ] = $access;
			if ( null === $access ) {
				self::$keys[ $key ] = null;
			}
		} catch ( HttpError ) {
			self::$scope[ $key ] = false;
			self::$keys[ $key ]  = false;
		}

		return self::$scope[ $key ];
	}

	public static function viewer(): ?Viewer {
		return self::viewer_for( get_current_user_id() );
	}

	private static function viewer_for( int $userId ): ?Viewer { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( IdentityBridge::available() && ( \SpacePress\Identity\Plugin::authenticationError() !== null || \SpacePress\Identity\Bearer::failure() !== null ) ) {
			return null;
		}
		$user = $userId > 0 ? get_userdata( $userId ) : false; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( ! $user instanceof \WP_User ) {
			return new Viewer( null );
		}
		if ( IdentityBridge::suspended( $userId ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return null;
		}

		return new Viewer( WpAuth::map( $user ) );
	}

	public static function readDenial( string $collection, ?Viewer $viewer, ?int $post_id = null ): ?\WP_Error { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( null === $viewer ) {
			return self::error( new HttpError( 403, 'suspended', 'This account is suspended' ) );
		}
		self::prime_password_cookie( $collection, $post_id );
		if ( false === self::scope( $collection, 'read', $viewer, validate: true ) ) {
			return self::error( Access::deny( $viewer->user, "read $collection" ) );
		}

		return null;
	}

	public static function strip( mixed $response, string $collection, ?array $stored, ?Viewer $viewer ): mixed {
		if ( ! $response instanceof \WP_REST_Response || ! is_array( $data = $response->get_data() ) ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			return $response;
		}
		$spec = self::schema()->collection( $collection );
		if ( is_array( $data['meta'] ?? null ) && ! Coediting::readable( $collection, (int) ( $data['id'] ?? 0 ) ) ) {
			unset( $data['meta'][ Coediting::DOCUMENT ] );
		}
		if ( is_array( $data['meta'] ?? null ) && null !== $stored ) {
			// SpacePress values, judged on the same row: a revision's `meta` is its own snapshot, not the
			// raw postmeta core's revisions controller would read.
			$fields       = array_keys( PostMeta::fields( $spec ) );
			$data['meta'] = PostMeta::values( $collection, $stored, $fields ) + array_fill_keys( $fields, null ) + $data['meta'];
		}
		$visible = null === $viewer || null === $stored ? null : ( self::visible_fields( $stored, $collection, $viewer ) );
		$dropped = false;
		foreach ( $spec['columns'] as $col => $def ) {
			$col = (string) $col;
			if ( $col === $spec['primaryKey'] || ( $def['system'] ?? false ) || $col === ( $spec['title'] ?? null ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				continue;
			}
			$hidden = null === $visible
				? null === $viewer || FieldAccess::mayHide( $def, $viewer )
				: array_key_exists( $col, $stored ) && ( ! array_key_exists( $col, $visible ) || $visible[ $col ] !== $stored[ $col ] );
			if ( ! $hidden ) {
				continue;
			}
			$dropped = true;
			if ( PostMeta::terms( $def ) ) {
				unset( $data[ (string) ( self::schema()->collection( $def['references']['collection'] )['wp']['taxonomy'] ?? '' ) ] );
			}
			match ( $col ) {
				$spec['content'] ?? null => self::unset( $data, ( $spec['excerpt'] ?? null ) === null ? array( 'content', 'excerpt' ) : array( 'content' ) ),
				$spec['excerpt'] ?? null => self::unset( $data, array( 'excerpt' ) ),
				$spec['slug'] ?? null => self::unset( $data, array( 'slug', 'generated_slug', 'permalink_template', 'link' ) ),
				default => is_array( $data['acf'] ?? null ) ? self::unset( $data['acf'], array( $spec['wp']['metaPrefix'] . $col, $spec['wp']['metaPrefix'] . $col . '_source' ) ) : null,
			};
			if ( is_array( $data['meta'] ?? null ) ) {
				unset( $data['meta'][ $col ] );
			}
		}
		$response->set_data( $data );
		if ( $dropped ) {
			// SCF links every referenced post (embeddable): a hidden reference must not survive as one.
			foreach ( array_keys( $response->get_links() ) as $rel ) {
				if ( str_starts_with( (string) $rel, 'acf:' ) ) {
					$response->remove_link( $rel );
				}
			}
		}

		return $response;
	}

	public static function prepareChild( mixed $response, mixed $post, mixed $request ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! $post instanceof \WP_Post ) {
			return $response;
		}
		if ( $post->post_parent <= 0 ) {
			// Autosaving one's own draft updates the post itself, which core then prepares here.
			$collection = self::collection( $post->post_type );

			return null === $collection ? $response
				: self::strip( $response, $collection, Plugin::instance()?->db()->editorRow( $collection, $post->ID ), self::viewer() );
		}
		$collection = self::collection( (string) get_post_type( $post->post_parent ) );
		if ( null === $collection ) {
			return $response;
		}
		try {
			$snapshot = Plugin::instance()?->db()->revisionRow( $collection, $post->post_parent, $post->ID );
		} catch ( HttpError ) {
			$snapshot = null;
		}

		return self::strip( $response, $collection, $snapshot, self::viewer() );
	}

	/**
	 * xmlrpc_methods: disable legacy XML-RPC read methods that bypass xmlrpc_prepare_post /
	 * xmlrpc_prepare_user even when a site explicitly enables XML-RPC (`xmlrpc: true`).
	 * Modern `wp.*` methods (`wp.getPost`, `wp.getPosts`, `wp.getRevisions`, `wp.getUser`, etc.)
	 * remain available and enforce SpacePress row and field access rules.
	 *
	 * @param array<string, mixed> $methods
	 * @return array<string, mixed>
	 */
	public static function xmlrpcMethods( array $methods ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		foreach ( self::UNFILTERED_XMLRPC as $name ) {
			unset( $methods[ $name ] );
		}

		return $methods;
	}

	public static function xmlrpcQuery( \WP_Query $query ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! defined( 'XMLRPC_REQUEST' ) || ! XMLRPC_REQUEST || null === Plugin::instance() ) {
			return;
		}
		$type = $query->get( 'post_type' );
		if ( is_array( $type ) && count( $type ) === 1 ) {
			$type = reset( $type );
		}
		if ( ! is_string( $type ) || ( $collection = self::collection( $type ) ) === null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			return;
		}
		$viewer = self::viewer();
		$keys   = null === $viewer ? false : self::keys( $collection, 'read', $viewer );
		if ( is_array( $keys ) || false === $keys ) {
			$allowed  = false === $keys || array() === $keys ? array( 0 ) : array_map( 'intval', $keys );
			$existing = array_values( array_filter( array_map( 'intval', (array) $query->get( 'post__in' ) ) ) );
			if ( array() !== $existing ) {
				$allowed = array_values( array_intersect( $existing, $allowed ) );
				if ( array() === $allowed ) {
					$allowed = array( 0 );
				}
			}
			$query->set( 'post__in', $allowed );
		}
		$spec = self::schema()->collection( $collection );
		if ( $query->get( 's' ) !== '' ) {
			$content      = $spec['content'] ?? null;
			$excerpt      = $spec['excerpt'] ?? null;
			$hide_content = null !== $content && ( null === $viewer || FieldAccess::mayHide( $spec['columns'][ $content ], $viewer ) );
			$hide_excerpt = null !== $excerpt
				? ( null === $viewer || FieldAccess::mayHide( $spec['columns'][ $excerpt ], $viewer ) )
				: $hide_content;
			$cols         = array( 'post_title' );
			if ( ! $hide_excerpt ) {
				$cols[] = 'post_excerpt';
			}
			if ( ! $hide_content ) {
				$cols[] = 'post_content';
			}
			if ( count( $cols ) < 3 ) {
				$query->set( 'search_columns', $cols );
				// WordPress's relevance ORDER BY (parse_search_order) still inspects post_excerpt and
				// post_content even when search_columns excludes them; use a safe ordering instead.
				$orderby = $query->get( 'orderby' );
				if ( '' === $orderby || null === $orderby || 'relevance' === $orderby ) {
					$query->set( 'orderby', 'date' );
				}
			}
		}
		$slug = $spec['slug'] ?? null;
		if ( null !== $slug && ( null === $viewer || FieldAccess::mayHide( $spec['columns'][ $slug ], $viewer ) ) ) {
			$orderby = $query->get( 'orderby' );
			if ( self::orders_by_slug( $orderby ) ) {
				$query->set( 'orderby', 'date' );
			}
		}
	}

	private static function orders_by_slug( mixed $orderby ): bool {
		if ( is_string( $orderby ) ) {
			foreach ( preg_split( '/\s+/', trim( $orderby ) ) ?: array() as $part ) { // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep falsey fallback.
				if ( in_array( $part, array( 'name', 'post_name', 'post_name__in' ), true ) ) {
					return true;
				}
			}
			return false;
		}
		if ( is_array( $orderby ) ) {
			foreach ( array_keys( $orderby ) as $part ) {
				if ( in_array( (string) $part, array( 'name', 'post_name', 'post_name__in' ), true ) ) {
					return true;
				}
			}
		}
		return false;
	}

	public static function xmlrpcPost( mixed $prepared, mixed $post, mixed $fields ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! is_array( $prepared ) || ! is_array( $post ) ) {
			return $prepared;
		}
		$post_type   = (string) ( $post['post_type'] ?? '' );
		$is_revision = 'revision' === $post_type;
		$post_id     = (int) ( $post['ID'] ?? 0 );
		$parent_id   = $is_revision ? (int) ( $post['post_parent'] ?? 0 ) : $post_id;
		$collection  = $is_revision
			? ( $parent_id > 0 ? self::collection( (string) get_post_type( $parent_id ) ) : null )
			: self::collection( $post_type );
		if ( null === $collection ) {
			return $prepared;
		}
		$viewer = self::viewer();
		if ( null === $viewer || ( $parent_id > 0 && ! self::covers( $collection, 'read', $parent_id, $viewer ) ) ) {
			if ( ! class_exists( \IXR_Error::class, false ) && defined( 'ABSPATH' ) && defined( 'WPINC' ) && is_file( ABSPATH . WPINC . '/IXR/class-IXR-error.php' ) ) {
				require_once ABSPATH . WPINC . '/IXR/class-IXR-error.php';
			}
			if ( class_exists( \IXR_Error::class ) ) {
				return new \IXR_Error( 403, __( 'Sorry, you are not allowed to read this post.' ) );
			}

			return array();
		}
		$spec   = self::schema()->collection( $collection );
		$stored = null;
		if ( $is_revision ) {
			if ( $parent_id > 0 && $post_id > 0 ) {
				try {
					$stored = Plugin::instance()?->db()->revisionRow( $collection, $parent_id, $post_id );
				} catch ( HttpError ) {
					$stored = null;
				}
			}
		} elseif ( $post_id > 0 ) {
			$stored = Plugin::instance()?->db()->editorRow( $collection, $post_id );
		}
		$visible           = null === $stored ? null : self::visible_fields( $stored, $collection, $viewer );
		$hidden_taxonomies = array();
		$hidden_meta       = array();
		foreach ( $spec['columns'] as $col => $def ) {
			$col = (string) $col;
			if ( $col === $spec['primaryKey'] || ( $def['system'] ?? false ) || $col === ( $spec['title'] ?? null ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				continue;
			}
			$hidden = null === $visible
				? FieldAccess::mayHide( $def, $viewer )
				: array_key_exists( $col, $stored ) && ( ! array_key_exists( $col, $visible ) || $visible[ $col ] !== $stored[ $col ] );
			if ( ! $hidden ) {
				continue;
			}
			if ( PostMeta::terms( $def ) ) {
				$tax = (string) ( self::schema()->collection( $def['references']['collection'] )['wp']['taxonomy'] ?? '' );
				if ( '' !== $tax ) {
					$hidden_taxonomies[ $tax ] = true;
				}
			}
			match ( $col ) {
				$spec['content'] ?? null => self::unset( $prepared, ( $spec['excerpt'] ?? null ) === null ? array( 'post_content', 'post_excerpt' ) : array( 'post_content' ) ),
				$spec['excerpt'] ?? null => self::unset( $prepared, array( 'post_excerpt' ) ),
				$spec['slug'] ?? null => self::unset( $prepared, array( 'post_name', 'link', 'guid' ) ),
				default => $hidden_meta[] = strtolower( remove_accents( $spec['wp']['metaPrefix'] . $col ) ),
			};
		}
		if ( array() !== $hidden_taxonomies && is_array( $prepared['terms'] ?? null ) ) {
			$prepared['terms'] = array_values(
				array_filter(
					$prepared['terms'],
					static fn ( mixed $term ): bool => ! is_array( $term ) || ! isset( $hidden_taxonomies[ (string) ( $term['taxonomy'] ?? '' ) ] )
				)
			);
		}
		if ( is_array( $prepared['custom_fields'] ?? null ) ) {
			$hide_coedit = ! Coediting::readable( $collection, $parent_id );
			$coedit_key  = strtolower( remove_accents( Coediting::DOCUMENT ) );
			if ( $hide_coedit || array() !== $hidden_meta ) {
				$prepared['custom_fields'] = array_values(
					array_filter(
						$prepared['custom_fields'],
						static function ( mixed $entry ) use ( $hidden_meta, $hide_coedit, $coedit_key ): bool {
							if ( ! is_array( $entry ) || ! is_string( $entry['key'] ?? null ) ) {
								return true;
							}
							$key = strtolower( remove_accents( $entry['key'] ) );
							if ( $hide_coedit && $key === $coedit_key ) {
								return false;
							}
							foreach ( $hidden_meta as $prefix ) {
								if ( $key === $prefix || '_' . $prefix === $key || str_starts_with( $key, $prefix . '_' ) || str_starts_with( $key, '_' . $prefix . '_' ) ) {
									return false;
								}
							}

							return true;
						}
					)
				);
			}
		}

		return $prepared;
	}

	public static function xmlrpcUser( mixed $prepared, mixed $user, mixed $fields ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! is_array( $prepared ) || ! $user instanceof \WP_User ) {
			return $prepared;
		}
		$viewer = self::viewer();
		if ( null === $viewer ) {
			return array_intersect_key( $prepared, array( 'user_id' => true ) );
		}
		$collection = self::schema()->auth()['collection'] ?? null;
		if ( ! is_string( $collection ) ) {
			return $prepared;
		}
		$row = null;
		try {
			$row = Plugin::instance()?->db()->findFirst( $collection, array( 'where' => array( 'id' => (int) $user->ID ) ), $viewer );
		} catch ( HttpError ) {
			$row = null;
		}
		if ( null === $row ) {
			return array_intersect_key( $prepared, array( 'user_id' => true ) );
		}
		$spec = self::schema()->collection( $collection );
		foreach ( $spec['columns'] as $col => $def ) {
			$col = (string) $col;
			if ( $col === $spec['primaryKey'] || ( $def['system'] ?? false ) || array_key_exists( $col, $row ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				continue;
			}
			match ( $col ) {
				'email' => self::unset( $prepared, array( 'email' ) ),
				'name' => self::unset( $prepared, array( 'display_name', 'first_name', 'last_name', 'nickname' ) ),
				'role' => self::unset( $prepared, array( 'roles' ) ),
				default => self::unset( $prepared, array( $col, WpUserStore::META . $col ) ),
			};
		}

		return $prepared;
	}

	public static function queryDenial( string $collection, \WP_REST_Request $request, ?Viewer $viewer ): ?\WP_Error { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( null === $viewer ) {
			return null;
		}
		$spec   = self::schema()->collection( $collection );
		$hidden = static fn ( ?string $col ): bool => null !== $col && FieldAccess::mayHide( $spec['columns'][ $col ], $viewer );
		$probes = array(
			'slug'    => self::given( $request['slug'] ) && $hidden( $spec['slug'] ?? null ),
			'orderby' => 'slug' === $request['orderby'] && $hidden( $spec['slug'] ?? null ),
		);
		foreach ( $probes as $param => $probe ) {
			if ( $probe ) {
				return self::error( new HttpError( 403, 'forbidden', "You can't filter, sort or search by a field hidden from you", '/' . $param ) );
			}
		}

		return null;
	}

	/** A query value that was supplied ("0" counts; PHP's empty() would drop it). */
	private static function given( mixed $v ): bool {
		return is_array( $v ) ? array() !== $v : null !== $v && '' !== $v && false !== $v;
	}

	private static function unset( array &$data, array $keys ): void {
		foreach ( $keys as $k ) {
			unset( $data[ $k ] );
		}
	}

	public static function adminList( \WP_Query $query ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! is_admin() || wp_doing_ajax() || ! $query->is_main_query() || ! is_string( $type = $query->get( 'post_type' ) ) // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			|| ( $collection = self::collection( $type ) ) === null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			return;
		}
		$viewer  = self::viewer();
		$clauses = null === $viewer ? false : self::postClauses( $collection, 'read', $viewer );
		if ( false === $clauses ) {
			$query->set( 'post__in', array( 0 ) );
		} elseif ( is_array( $clauses ) ) {
			$conn   = Plugin::instance()?->connection() ?? throw new \LogicException( 'No SpacePress app' );
			$filter = static function ( array $wp_clauses, \WP_Query $q ) use ( $query, $clauses, $conn, &$filter ): array {
				if ( $q !== $query ) {
					return $wp_clauses;
				}
				remove_filter( 'posts_clauses', $filter, PHP_INT_MAX );

				return SpacePressQuery::applyPostClauses( $wp_clauses, $clauses, $conn );
			};
			add_filter( 'posts_clauses', $filter, PHP_INT_MAX, 2 );
			$mark = static function ( mixed $posts, mixed $q ) use ( $query, $collection, $viewer, &$mark ): mixed {
				if ( $q !== $query ) {
					return $posts;
				}
				remove_filter( 'the_posts', $mark, 10 );
				if ( is_array( $posts ) && \SpacePress\Extensions::constraintReadsSafe() ) {
					$ids = array_values( array_filter( array_map( static fn ( $p ): int => (int) ( $p instanceof \WP_Post ? $p->ID : $p ), $posts ) ) );
					self::readable( $collection, $ids, $viewer );
				}

				return $posts;
			};
			add_filter( 'the_posts', $mark, 10, 2 );
		}
		$content = self::schema()->collection( $collection )['content'] ?? null;
		if ( $query->get( 's' ) !== '' && null !== $content && ( null === $viewer || FieldAccess::mayHide( self::schema()->collection( $collection )['columns'][ $content ], $viewer ) ) ) {
			$query->set( 'search_columns', array( 'post_title' ) );
			$orderby = $query->get( 'orderby' );
			if ( '' === $orderby || null === $orderby || 'relevance' === $orderby ) {
				$query->set( 'orderby', 'date' );
			}
		}
	}

	public static function revisionDiff( mixed $diff, mixed $from, mixed $to ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! is_array( $diff ) || ! $to instanceof \WP_Post ) {
			return $diff;
		}
		$parent_id  = 'revision' === $to->post_type ? $to->post_parent : $to->ID;
		$collection = self::collection( (string) get_post_type( $parent_id ) );
		if ( null === $collection ) {
			return $diff;
		}
		$spec   = self::schema()->collection( $collection );
		$viewer = self::viewer();
		$hidden = array();
		foreach ( array( $from, $to ) as $side ) {
			if ( ! $side instanceof \WP_Post ) {
				continue;
			}
			$row = null;
			try {
				$row = $side->ID === $parent_id ? Plugin::instance()?->db()->editorRow( $collection, $parent_id )
					: Plugin::instance()?->db()->revisionRow( $collection, $parent_id, $side->ID );
			} catch ( HttpError ) {
			}
			foreach ( $spec['columns'] as $col => $def ) {
				$col = (string) $col;
				if ( $col === $spec['primaryKey'] || $col === ( $spec['title'] ?? null ) || ( $def['system'] ?? false ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
					continue;
				}
				if ( null === $viewer || null === $row
					? null === $viewer || FieldAccess::mayHide( $def, $viewer )
					: ! self::fully_visible( $collection, $col, $row, $viewer ) ) {
					$hidden[ $col ] = true;
				}
			}
		}
		$ids = array();
		foreach ( array_keys( $hidden ) as $col ) {
			$ids[] = $spec['wp']['metaPrefix'] . $col;
			if ( $col === ( $spec['content'] ?? null ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				array_push( $ids, 'post_content', 'post_excerpt' );
			}
			if ( $col === ( $spec['slug'] ?? null ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				$ids[] = 'post_name';
			}
		}
		$prefixes = array_map( static fn ( string $id ): string => $id . '_', $ids );

		return array_values(
			array_filter(
				$diff,
				static function ( $entry ) use ( $ids, $prefixes ): bool {
					$id = is_array( $entry ) ? (string) ( $entry['id'] ?? '' ) : '';
					foreach ( $prefixes as $p ) {
						if ( str_starts_with( $id, $p ) ) {
							return false;
						}
					}

					return ! in_array( $id, $ids, true );
				}
			)
		);
	}

	private static function visible_fields( array $row, string $collection, Viewer $viewer ): array {
		return Plugin::instance()->db()->current( static fn () => FieldAccess::strip( array( $row ), $collection, $viewer )[0] ?? array() );
	}

	private static function fully_visible( string $collection, string $col, array $row, Viewer $viewer ): bool {
		$visible = self::visible_fields( $row, $collection, $viewer );

		return ! array_key_exists( $col, $row ) || ( array_key_exists( $col, $visible ) && $visible[ $col ] === $row[ $col ] );
	}

	public static function protectedMeta( mixed $protected, mixed $key, mixed $type ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.protectedFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		if ( $protected || 'post' !== $type || ! is_string( $key ) ) {
			return $protected;
		}
		$key = strtolower( remove_accents( $key ) );
		foreach ( self::post_backed() as $spec ) {
			if ( str_starts_with( $key, $spec['wp']['metaPrefix'] ) || str_starts_with( $key, '_' . $spec['wp']['metaPrefix'] ) ) {
				return true;
			}
		}

		return $protected;
	}

	public static function adminContent( mixed $content, mixed $postId ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		return self::native_hidden( (int) $postId, 'content' ) ? '' : $content; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	public static function adminSlug( mixed $slug, mixed $post ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $post instanceof \WP_Post && self::native_hidden( $post->ID, 'slug' ) ? '' : $slug;
	}

	public static function keepHidden( string $collection, array $stored, array $data ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! is_admin() || get_current_user_id() === 0 ) {
			return $data;
		}
		$spec = self::schema()->collection( $collection );
		foreach ( array(
			'content' => 'post_content',
			'slug'    => 'post_name',
		) as $designation => $field ) {
			$col = $spec[ $designation ] ?? null;
			if ( null !== $col && self::nativeHiddenFor( $collection, $col, $stored ) && ( $data[ $field ] ?? '' ) === '' ) {
				$data[ $field ] = wp_slash( (string) ( $stored[ $col ] ?? '' ) ); // core unslashes wp_insert_post_data's result
			}
		}

		return $data;
	}

	public static function nativeHiddenFor( string $collection, string $col, ?array $stored = null ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$viewer = self::viewer();
		if ( null === $viewer || null === $stored ) {
			return null === $viewer || FieldAccess::mayHide( self::schema()->collection( $collection )['columns'][ $col ], $viewer );
		}

		return ! array_key_exists( $col, self::visible_fields( $stored, $collection, $viewer ) );
	}

	private static function native_hidden( int $postId, string $designation ): bool { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$collection = $postId > 0 ? self::collection( (string) get_post_type( $postId ) ) : null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$col        = null === $collection ? null : ( self::schema()->collection( $collection )[ $designation ] ?? null );
		if ( null === $col ) {
			return false;
		}
		return self::nativeHiddenFor( $collection, $col, Plugin::instance()?->db()->editorRow( $collection, $postId ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	public static function formField( mixed $field ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! is_array( $field ) || empty( $field['sp_top'] ) || ! is_admin() ) {
			return $field;
		}
		$post_id    = (int) ( acf_get_form_data( 'post_id' ) ?: 0 ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		$collection = $post_id > 0 ? self::collection( (string) get_post_type( $post_id ) ) : null;
		$col        = $field['spacepress']['name'] ?? null;
		if ( null === $collection || ! is_string( $col ) ) {
			return $field;
		}
		$viewer = self::viewer();
		$spec   = self::schema()->collection( $collection );
		$def    = $spec['columns'][ $col ] ?? null;
		if ( null === $def || null === $viewer ) {
			return null === $viewer ? false : $field;
		}
		$stored = Plugin::instance()?->db()->editorRow( $collection, $post_id );
		if ( null === $stored ) {
			return ! FieldAccess::mayHide( $def, $viewer ) ? $field : false;
		}
		$visible = self::visible_fields( $stored, $collection, $viewer );
		$nested = in_array( $def['type'], self::STRUCTURED, true ) && FieldAccess::mayHide( array( 'access' => array() ) + $def, $viewer );

		return ! $nested && array_key_exists( $col, $visible ) && $visible[ $col ] === $stored[ $col ] ? $field : false;
	}

	public static function mayUpdateWith( string $collection, int $pk, array $data, Viewer $viewer ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! isset( Access::collectionRules( self::schema()->collection( $collection ) )['update']['fn'] ) ) {
			return false;
		}

		return Plugin::instance()?->db()->permits( $collection, 'update', $pk, $viewer, $data ) ?? false;
	}

	/**
	 * What a core REST create/update declares: [row data (JS form), supplied columns]. Every selector
	 * SCF honours counts (meta name, field key, `_acf_field_key_map`), so no alias escapes the
	 * authorization of the saved value (EditorSave).
	 *
	 * @return array{array<string, mixed>, list<string>}
	 */
	public static function incoming( string $collection, \WP_REST_Request $request, bool $singleSelector = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$spec = self::schema()->collection( $collection );
		$data = array();
		foreach ( array(
			'title'   => $spec['title'] ?? null,
			'content' => $spec['content'] ?? null,
			'slug'    => $spec['slug'] ?? null,
			'excerpt' => $spec['excerpt'] ?? null,
		) as $param => $col ) {
			if ( null !== $col && $request->has_param( $param ) ) {
				$v            = $request->get_param( $param );
				$data[ $col ] = is_array( $v ) ? ( $v['raw'] ?? null ) : $v;
			}
		}
		if ( ( $spec['drafts'] ?? false ) && is_string( $status = $request->get_param( 'status' ) ) ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			$data['status'] = array(
				'publish' => 'published',
				'future'  => 'scheduled',
			)[ $status ] ?? 'draft';
		}
		$meta = PostMeta::input( $request );
		if ( is_array( $meta ) ) {
			foreach ( PostMeta::fields( $spec ) as $col => $def ) {
				if ( array_key_exists( $col, $meta ) ) {
					if ( $singleSelector && array_key_exists( $col, $data ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
						throw new HttpError( 403, 'forbidden', "Submit $col only once", HttpError::seg( (string) $col ) );
					}
					$raw = \SpacePress\Seam::toPhp( $meta[ $col ], $def );
					try {
						$data[ $col ] = self::sent( $def, \SpacePress\Schema::normalize( $def, $raw, (string) $col, HttpError::seg( (string) $col ) ), $raw );
					} catch ( HttpError ) {
						$data[ $col ] = $raw;
					}
				}
			}
		}
		$acf = $request->get_param( 'acf' );
		if ( is_array( $acf ) ) {
			$map = is_array( $acf['_acf_field_key_map'] ?? null ) ? $acf['_acf_field_key_map'] : array();
			foreach ( $acf as $name => $value ) {
				$name = (string) ( $map[ $name ] ?? $name );
				foreach ( $spec['columns'] as $col => $def ) {
					$key = $spec['wp']['fieldKeyPrefix'] . $col;
					if ( $name === $key || $name === $spec['wp']['metaPrefix'] . $col ) {
						if ( $singleSelector && array_key_exists( $col, $data ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
							throw new HttpError( 403, 'forbidden', "Submit $col only once", HttpError::seg( (string) $col ) );
						}
						$data[ (string) $col ] = Scf::fromScf( $def, $value, $key );
					}
				}
			}
		}

		return array( $data, array_map( 'strval', array_keys( $data ) ) );
	}

	private static function sent( array $def, mixed $norm, mixed $raw ): mixed {
		if ( 'group' !== $def['type'] || ! is_array( $norm ) || ! is_array( $raw ) || ( array() !== $raw && array_is_list( $raw ) ) ) {
			return $norm;
		}
		$out = array();
		foreach ( $raw as $key => $value ) {
			if ( array_key_exists( $key, $norm ) && isset( $def['fields'][ $key ] ) ) {
				$out[ $key ] = self::sent( $def['fields'][ $key ], $norm[ $key ], $value );
			}
		}

		return $out;
	}

	public static function error( HttpError $e ): \WP_Error {
		return new \WP_Error( $e->errorCode, $e->getMessage(), array( 'status' => $e->status ) + ( null === $e->pointer ? array() : array( 'pointer' => $e->pointer ) ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	public static function collection( string $postType ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		foreach ( self::post_backed() as $name => $spec ) {
			if ( $spec['wp']['postType'] === $postType ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				return (string) $name;
			}
		}

		return null;
	}

	public static function taxonomyKind( string $taxonomy ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		foreach ( Plugin::instance()?->schema->taxonomies() ?? array() as $name => $spec ) {
			if ( $spec['wp']['taxonomy'] === $taxonomy ) {
				return (string) $name;
			}
		}

		return null;
	}

	private static function post_backed(): array {
		$schema = Plugin::instance()?->schema;

		return null === $schema ? array() : array_filter( $schema->collections(), static fn ( array $c ) => ( $c['editor'] ?? true ) && ( $c['wp'] ?? null ) !== null );
	}

	private static function schema(): Schema {
		return Plugin::instance()?->schema ?? throw new \LogicException( 'No SpacePress app' );
	}
}
