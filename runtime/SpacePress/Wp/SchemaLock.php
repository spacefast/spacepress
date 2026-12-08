<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Schema;

final class SchemaLock {

	private const PREFIX       = 'sp_';
	private const GROUP_PREFIX = 'group_sp_';
	private const FIELD_PREFIX = 'field_sp_';
	private const ROLES = array(
		'sp_guest' => array(
			'name'         => 'Guest',
			'capabilities' => array( 'read' => true ),
		),
	);
	private const FORMS = array( 'acf_field_group', 'acf_post_type', 'acf_taxonomy', 'acf_ui_options_page' );

	private static array $post_types = array();
	private static array $options_pages = array();
	private static array $user_meta = array();
	private static array $options = array();
	private static ?string $ability_refused = null;
	private static int $abilities           = 0;

	public static function apply( Schema $schema ): void {
		foreach ( $schema->collections() as $spec ) {
			if ( isset( $spec['wp']['postType'] ) && ! ( $spec['native'] ?? false ) ) {
				self::$post_types[ self::norm( $spec['wp']['postType'] ) ] = true;
			}
		}
		self::$options_pages = array( 'spacepress-' . $schema->name() => true );
		foreach ( $schema->globals() as $global ) {
			self::$options_pages[ self::norm( $global['wp']['menuSlug'] ) ] = true;
			self::$options_pages[ self::norm( $global['wp']['postId'] ) ]   = true;
			foreach ( array_keys( $global['fields'] ) as $field ) {
				// SCF keeps a value as `<postId>_<field>` and its field key as `_<postId>_<field>`.
				self::$options[ self::norm( $global['wp']['postId'] . '_' . $field ) ] = true;
			}
		}
		$users = $schema->auth()['collection'] ?? null;
		foreach ( null === $users ? array() : array_keys( $schema->collection( $users )['columns'] ) as $col ) {
			self::$user_meta[ self::norm( WpUserStore::META . $col ) ] = true;
		}
		add_filter( 'wp_insert_post_empty_content', array( self::class, 'saving' ), PHP_INT_MAX, 2 );
		add_filter( 'wp_pre_execute_ability', array( self::class, 'ability' ), 10, 3 );
		add_action(
			'wp_before_execute_ability',
			static function ( string $name ): void {
				self::$abilities += str_starts_with( $name, 'scf/' ) ? 1 : 0;
			}
		);
		add_filter( 'wp_ability_execute_result', array( self::class, 'abilityResult' ), PHP_INT_MAX, 2 );
		add_action( 'admin_init', array( self::class, 'admin' ), 0 );
		foreach ( array( 'field_groups', 'post_types', 'taxonomies', 'ui_options_pages' ) as $plural ) {
			add_filter( "acf/load_$plural", array( self::class, 'load' ), 10 );
		}
		add_filter( 'acf/location/rule_match', array( self::class, 'matchRule' ), PHP_INT_MAX, 4 );
		add_filter( 'acf/pre_update_value', array( self::class, 'value' ), 0, 4 );
		add_filter( 'pre_update_option', array( self::class, 'option' ), PHP_INT_MAX, 3 );
	}

	public static function message( string $what ): string {
		return "Refused: $what belongs to the app's schema, which SpacePress builds from spacepress.config.ts. Change it there and deploy the app; it can't be changed on the site.";
	}

	/**
	 * wp_insert_post_empty_content: every save of an SCF object, before WordPress writes it. Judged:
	 * the object as it will be stored (SCF keeps the key as the post name and its settings serialized
	 * in the content), and every SCF form the request carries. Moving an object to the trash or turning
	 * it off is how a site removes one, and stays open.
	 *
	 * @param array<string, mixed> $post slashed, as wp_insert_post received it
	 */
	public static function saving( mixed $empty, mixed $post ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.emptyFound -- Preserve the existing PHP parameter name.
		$type = is_array( $post ) ? (string) ( $post['post_type'] ?? '' ) : '';
		if ( ! str_starts_with( $type, 'acf-' ) || in_array( $post['post_status'] ?? '', array( 'trash', 'acf-disabled' ), true ) || self::trusted() ) {
			return $empty;
		}
		$problem = self::problem(
			self::object(
				wp_unslash( (string) ( $post['post_name'] ?? '' ) ),
				wp_unslash( (string) ( $post['post_content'] ?? '' ) ),
				(int) ( $post['post_parent'] ?? 0 ),
			)
		) ?? self::forms();
		if ( null === $problem ) {
			return $empty;
		}
		if ( self::$abilities > 0 ) {
			self::$ability_refused ??= $problem;

			return true;
		}
		self::refuse( $problem );
	}

	private static function forms(): ?string {
		foreach ( self::FORMS as $form ) {
			if ( is_array( $_POST[ $form ] ?? null ) && ( $problem = self::problem( wp_unslash( $_POST[ $form ] ) ) ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
				return $problem;
			}
		}

		return is_array( $_POST['acf_fields'] ?? null ) ? self::problem( array( 'fields' => wp_unslash( $_POST['acf_fields'] ) ) ) : null;
	}

	/**
	 * An SCF object as it is stored: its key is the post name, its settings the serialized content, and
	 * a field's parent is the group or field post above it. Content is decoded as data only.
	 *
	 * @return array<string, mixed>
	 */
	private static function object( string $key, string $content, int $parent ): array { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.parentFound -- Preserve the existing PHP parameter name.
		$settings = is_serialized( $content ) ? @unserialize( trim( $content ), array( 'allowed_classes' => false ) ) : null;

		return array(
			'key'    => $key,
			'parent' => $parent > 0 ? get_post( $parent )?->post_name : null,
		) + ( is_array( $settings ) ? $settings : array() );
	}

	/**
	 * admin_init, before SCF acts on a wp-admin request: its import tool (which saves a group's fields
	 * before the group), and its list screen's duplicate (which copies fields before the group).
	 */
	public static function admin(): void {
		if ( self::trusted() || ! current_user_can( (string) ( function_exists( 'acf_get_setting' ) ? acf_get_setting( 'capability' ) : 'manage_options' ) ) ) {
			return;
		}
		$file = $_FILES['acf_import_file']['tmp_name'] ?? null;
		if ( ( $_GET['page'] ?? null ) === 'acf-tools' && is_string( $file ) && is_uploaded_file( $file ) && wp_verify_nonce( (string) ( $_POST['_acf_nonce'] ?? '' ), 'import' ) ) {
			$json = json_decode( (string) file_get_contents( $file ), true );
			if ( is_array( $json ) ) {
				self::refuse( self::problem( isset( $json['key'] ) ? $json : array( 'fields' => $json ) ) );
			}
		}
		$ids = isset( $_GET['acfduplicate'] ) ? array( $_GET['acfduplicate'] )
			: ( in_array( 'acfduplicate', array( $_GET['action'] ?? null, $_GET['action2'] ?? null ), true ) ? (array) ( $_GET['post'] ?? array() ) : array() );
		foreach ( $ids as $id ) {
			$stored = is_numeric( $id ) ? get_post( (int) $id ) : null;
			if ( $stored instanceof \WP_Post && str_starts_with( $stored->post_type, 'acf-' ) ) {
				self::refuse( self::problem( self::object( $stored->post_name, $stored->post_content, (int) $stored->post_parent ) ) );
			}
		}
	}

	public static function ability( mixed $pre, mixed $name, mixed $input ): mixed {
		if ( ! is_string( $name ) || ! preg_match( '#^scf/(?!get-|list-|export-|delete-|trash-)#', $name ) || ! is_array( $input ) || self::trusted() ) {
			return $pre;
		}
		$problem = self::problem( $input + array( 'key' => $input['identifier'] ?? null ) );
		$id      = $input['ID'] ?? $input['identifier'] ?? null;
		if ( null === $problem && ( is_int( $id ) || is_string( $id ) ) && '' !== $id ) {
			$types = array_values( array_filter( get_post_types(), static fn ( string $type ): bool => str_starts_with( $type, 'acf-' ) ) );
			$post  = is_numeric( $id ) ? get_post( (int) $id ) : ( get_posts(
				array(
					'name'        => $id,
					'post_type'   => $types,
					'post_status' => 'any',
					'numberposts' => 1,
				)
			)[0] ?? null );
			if ( $post instanceof \WP_Post && in_array( $post->post_type, $types, true ) ) {
				$problem = self::problem( array_diff_key( self::object( $post->post_name, $post->post_content, (int) $post->post_parent ), $input ) );
			}
		}

		return null === $problem ? $pre : self::error( $problem );
	}

	public static function abilityResult( mixed $result, mixed $name ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! is_string( $name ) || ! str_starts_with( $name, 'scf/' ) ) {
			return $result;
		}
		self::$abilities       = max( 0, self::$abilities - 1 );
		$refused               = self::$ability_refused;
		self::$ability_refused = null;

		return null === $refused ? $result : self::error( $refused );
	}

	private static function error( string $problem ): \WP_Error {
		return new \WP_Error( 'sp_schema_locked', self::message( $problem ), array( 'status' => 403 ) );
	}

	private static function problem( array $object ): ?string { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.objectFound -- Preserve the existing PHP parameter name.
		foreach ( array( 'key', 'parent' ) as $key ) {
			$name = self::norm( $object[ $key ] ?? null );
			if ( str_starts_with( $name, self::GROUP_PREFIX ) || str_starts_with( $name, self::FIELD_PREFIX ) ) {
				return "the field or field group $name";
			}
		}
		foreach ( array(
			'post_type' => 'post type',
			'taxonomy'  => 'taxonomy',
		) as $key => $label ) {
			if ( str_starts_with( $name = self::norm( $object[ $key ] ?? null ), self::PREFIX ) ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
				return "the $label $name";
			}
		}
		foreach ( (array) ( $object['object_type'] ?? array() ) as $type ) {
			if ( self::sp_type( $type ) ) {
				return 'the list of taxonomies of ' . self::norm( $type );
			}
		}
		foreach ( array( 'menu_slug', 'post_id' ) as $key ) {
			if ( isset( self::$options_pages[ $name = self::norm( $object[ $key ] ?? null ) ] ) ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
				return "the options page $name";
			}
		}
		foreach ( is_array( $object['location'] ?? null ) ? $object['location'] : array() as $rules ) {
			foreach ( is_array( $rules ) ? $rules : array() as $rule ) {
				$param = is_array( $rule ) ? (string) ( $rule['param'] ?? '' ) : '';
				$value = is_array( $rule ) ? ( $rule['value'] ?? null ) : null;
				if ( ( 'post_type' === $param && self::sp_type( $value ) ) || ( 'options_page' === $param && isset( self::$options_pages[ self::norm( $value ) ] ) ) ) {
					return 'the field list of ' . self::norm( $value );
				}
			}
		}
		foreach ( array( 'fields', 'sub_fields', 'layouts' ) as $nested ) {
			foreach ( is_array( $object[ $nested ] ?? null ) ? $object[ $nested ] : array() as $child ) {
				if ( is_array( $child ) && ( $problem = self::problem( $child ) ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
					return $problem;
				}
			}
		}

		return null;
	}

	public static function load( mixed $posts ): mixed {
		return is_array( $posts )
			? array_values( array_filter( $posts, static fn ( mixed $post ): bool => ! is_array( $post ) || empty( $post['ID'] ) || self::problem( $post ) === null ) )
			: $posts;
	}

	public static function matchRule( mixed $match, mixed $rule, mixed $screen, mixed $group ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.matchFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		if ( ! $match || ! is_array( $group ) || empty( $group['ID'] ) || ! is_array( $screen ) ) {
			return $match;
		}
		$type = $screen['post_type'] ?? ( is_numeric( $screen['post_id'] ?? null ) ? get_post_type( (int) $screen['post_id'] ) : null );

		return self::sp_type( $type ) || isset( self::$options_pages[ self::norm( $screen['options_page'] ?? null ) ] ) ? false : $match;
	}

	/**
	 * acf/pre_update_value: SCF saves every field a form or call posts, wherever its group applies. A
	 * value written through a field SpacePress didn't register is skipped when it lands on a SpacePress kind's
	 * post, a global's options page, or one of the user meta and option names SpacePress's own fields write;
	 * the rest of the save goes on. SpacePress's own fields are SCF's local fields.
	 */
	public static function value( mixed $check, mixed $value, mixed $postId, mixed $field ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null !== $check || ! is_array( $field ) || self::trusted() || ( isset( $field['key'] ) && acf_is_local_field( (string) $field['key'] ) ) ) {
			return $check;
		}
		$target = acf_decode_post_id( $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$first  = match ( $target['type'] ) {
			'post' => self::sp_type( get_post_type( (int) $target['id'] ) ),
			'user' => self::protected_user_meta( $field['name'] ?? null ),
			'option' => isset( self::$options_pages[ self::norm( $target['id'] ) ] ) || isset( self::$options[ self::norm( $target['id'] . '_' . ( $field['name'] ?? '' ) ) ] ),
			default => false,
		};

		return $first ? false : $check;
	}

	private static function protected_user_meta( mixed $name ): bool {
		$name = self::norm( $name );

		return isset( self::$user_meta[ $name ] ) || $name === self::norm( WpUserStore::ROLE_META ); // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
	}

	public static function option( mixed $value, mixed $option, mixed $old ): mixed {
		if ( ! is_string( $option ) || self::trusted() ) {
			return $value;
		}
		if ( $option === $GLOBALS['wpdb']->get_blog_prefix() . 'user_roles' ) {
			return self::roles( $value, $old );
		}
		if ( ( $GLOBALS['pagenow'] ?? null ) === 'options.php' && ( $_POST['option_page'] ?? 'options' ) === 'options' && str_starts_with( self::norm( $option ), self::PREFIX ) ) {
			self::notify( self::message( "the option $option" ) );

			return $old;
		}

		return $value;
	}

	private static function roles( mixed $roles, mixed $old ): mixed {
		if ( ! is_array( $old ) ) {
			return $roles;
		}
		if ( ! is_array( $roles ) ) {
			self::notify( self::message( 'the roles of this site' ) );

			return $old;
		}
		$corrected = array();
		foreach ( self::ROLES as $name => $definition ) {
			$keep = $old[ $name ] ?? ( isset( $roles[ $name ] ) ? $definition : null );
			// phpcs:ignore Universal.Operators.StrictComparisons.LooseNotEqual -- The order of role settings is immaterial.
			if ( ( $roles[ $name ] ?? null ) != $keep ) {
				$corrected[ $name ] = $keep;
			}
		}
		foreach ( $roles as $name => $role ) {
			$before = (array) ( $old[ $name ]['capabilities'] ?? array() );
			$caps   = is_array( $role ) ? (array) ( $role['capabilities'] ?? array() ) : array();
			$kept   = array_filter( $caps, static fn ( $granted, $cap ): bool => ! self::sp_capability( (string) $cap ) || ( $before[ $cap ] ?? null ) === $granted, ARRAY_FILTER_USE_BOTH )
				+ array_filter( $before, static fn ( $cap ): bool => self::sp_capability( (string) $cap ), ARRAY_FILTER_USE_KEY );
			// phpcs:ignore Universal.Operators.StrictComparisons.LooseNotEqual -- Capability order is immaterial.
			if ( ! array_key_exists( $name, $corrected ) && is_array( $role ) && $kept != $caps ) {
				$corrected[ $name ] = array( 'capabilities' => $kept ) + $role;
			}
		}
		if ( array() === $corrected ) {
			return $roles;
		}
		self::notify( self::message( 'the role ' . preg_replace( '/[^A-Za-z0-9_ ,-]/', '', implode( ', ', array_keys( $corrected ) ) ) ) );
		$wp = wp_roles();
		foreach ( $corrected as $name => $role ) {
			if ( null === $role ) {
				unset( $roles[ $name ], $wp->roles[ $name ], $wp->role_names[ $name ], $wp->role_objects[ $name ] );
				continue;
			}
			$roles[ $name ]            = $wp->roles[ $name ] = $role; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
			$wp->role_names[ $name ]   = (string) ( $role['name'] ?? $name );
			$wp->role_objects[ $name ] = new \WP_Role( (string) $name, (array) ( $role['capabilities'] ?? array() ) );
		}

		return $roles;
	}

	private static function sp_capability( string $cap ): bool {
		$cap = self::norm( $cap );
		foreach ( self::$post_types as $type => $_ ) {
			if ( str_ends_with( $cap, "_$type" ) || str_ends_with( $cap, "_{$type}_item" ) ) {
				return true;
			}
		}

		return false;
	}

	private static function notify( string $message ): void {
		if ( ! headers_sent() ) {
			header( 'SpacePress-Schema-Lock: ' . $message );
		}
		if ( function_exists( 'add_settings_error' ) ) {
			add_settings_error( 'general', 'sp_schema_locked', $message );
		}
	}

	private static function trusted(): bool {
		return defined( 'WP_CLI' ) && WP_CLI;
	}

	private static function refuse( ?string $problem ): void {
		if ( null === $problem ) {
			return;
		}
		if ( wp_is_serving_rest_request() ) {
			wp_send_json(
				array(
					'code'    => 'sp_schema_locked',
					'message' => self::message( $problem ),
					'data'    => array( 'status' => 403 ),
				),
				403
			);
		}
		wp_die(
			esc_html( self::message( $problem ) ),
			'SpacePress',
			array(
				'response'  => 403,
				'back_link' => true,
			)
		);
	}

	private static function sp_type( mixed $type ): bool {
		$type = self::norm( $type );

		return '' !== $type && ( isset( self::$post_types[ $type ] ) || str_starts_with( $type, self::PREFIX ) );
	}

	/**
	 * A name as WordPress stores it and MariaDB matches it: `sanitize_key` (post types, meta and option
	 * lookups lower-case and strip), after `remove_accents` (`sanitize_title` on keys, and the
	 * database's accent-insensitive collation).
	 */
	private static function norm( mixed $name ): string {
		return is_scalar( $name ) ? sanitize_key( remove_accents( (string) $name ) ) : '';
	}
}
