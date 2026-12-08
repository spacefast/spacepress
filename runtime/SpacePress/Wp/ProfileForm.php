<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Access;
use SpacePress\FieldAccess;
use SpacePress\HttpError;
use SpacePress\Js;
use SpacePress\Schema;

final class ProfileForm {

	private const STRUCTURED = array( 'group', 'repeater', 'blocks' );

	private static ?array $open = null;

	public static function register(): void {
		Scf::fieldFilter(
			static function ( array $field, array $def, string $col, array $spec ): array {
				if ( str_starts_with( $field['key'], 'field_sp_member_' ) ) {
					$field['required'] = 0;
					if ( ! isset( $spec['columns'] ) && array_key_exists( 'value', $def['default'] ?? array() ) ) {
						$default                = self::to_form( $def, $def['default']['value'] );
						$field['default_value'] = Scf::toScf( $def, Schema::store( $def, $default ), (string) $field['key'] );
					}
				}

				return $field;
			}
		);
		add_action( 'personal_options_update', array( self::class, 'begin' ), 0 );
		add_action( 'edit_user_profile_update', array( self::class, 'begin' ), 0 );
		// Core rejected the user (edit_user returns before profile_update): nothing of the save stays open.
		add_action( 'user_profile_update_errors', array( self::class, 'rejected' ), PHP_INT_MAX, 1 );
		add_action( 'profile_update', array( self::class, 'end' ), 1000, 1 );
		add_filter( 'acf/pre_load_value', array( self::class, 'load' ), 20, 3 );
		add_filter( 'acf/pre_update_value', array( self::class, 'update' ), 5, 4 );
		add_filter( 'acf/prepare_field', array( self::class, 'prepare' ), 20 );
		add_filter( 'acf/pre_load_reference', array( self::class, 'reference' ), 10, 3 );
		register_shutdown_function( array( self::class, 'shutdown' ) );
	}

	public static function load( mixed $value, mixed $postId, mixed $field ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null !== $value || ( $ctx = self::member( $postId, $field ) ) === null || ! $ctx['structured'] ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Keep the assignment and its test together. Preserve the existing PHP variable name.
			return $value;
		}
		[$collection, $id, $def, $col] = array( $ctx['collection'], $ctx['id'], $ctx['def'], $ctx['col'] );
		$row                           = self::plugin()->db()->editorRow( $collection, $id );
		$js                            = $row[ $col ] ?? null;
		if ( null === $js ) {
			return array();
		}
		$js = self::to_form( $def, $js );

		return Scf::toScf( $def, Schema::store( $def, $js ), (string) $field['key'] ) ?? array();
	}

	public static function reference( mixed $reference, mixed $name, mixed $postId ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null !== $reference || ! is_string( $name ) || ! str_starts_with( $name, WpUserStore::META )
			|| ! is_string( $postId ) || ! preg_match( '/^user_\d+$/D', $postId ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return $reference;
		}
		$collection = Plugin::instance()?->schema->auth()['collection'] ?? null;
		$col        = substr( $name, strlen( WpUserStore::META ) );
		$def        = null === $collection ? null : ( Plugin::instance()->schema->collection( $collection )['columns'][ $col ] ?? null );

		return is_array( $def ) && WpUserStore::onProfile( $col, $def ) ? 'field_sp_member_' . $col : $reference;
	}

	public static function prepare( mixed $field ): mixed {
		if ( ! is_array( $field ) || empty( $field['sp_member'] ) || ! function_exists( 'acf_get_form_data' ) ) {
			return $field;
		}
		$form_id    = acf_get_form_data( 'post_id' );
		$id         = is_string( $form_id ) && preg_match( '/^user_(\d+)$/D', $form_id, $m ) ? (int) $m[1] : 0;
		$def        = $field['spacepress'] ?? array();
		$structured = in_array( $def['type'] ?? '', self::STRUCTURED, true );
		$plugin     = Plugin::instance();
		$collection = $plugin?->schema->auth()['collection'] ?? null;
		if ( null === $plugin || null === $collection ) {
			return $field;
		}
		$stored = $id > 0 ? $plugin->db()->editorRow( $collection, $id ) : null;
		if ( null === $stored ) {
			return $structured ? false : $field;
		}
		$viewer = CoreAccess::viewer();
		if ( null === $viewer ) {
			return false;
		}
		return self::readable( $collection, $id, $stored, (string) $def['name'], $def, $viewer ) ? $field : false;
	}

	private static function readable( string $collection, int $id, ?array $stored, string $col, array $def, \SpacePress\Viewer $viewer ): bool {
		return self::plugin()->db()->current( fn () => self::readable_in_context( $collection, $id, $stored, $col, $def, $viewer ) );
	}

	private static function readable_in_context( string $collection, int $id, ?array $stored, string $col, array $def, \SpacePress\Viewer $viewer ): bool {
		if ( null === $stored || ! self::plugin()->db()->permits( $collection, 'read', $id, $viewer ) ) {
			return false;
		}
		$visible = FieldAccess::strip( array( $stored ), $collection, $viewer )[0] ?? array();
		$nested  = in_array( $def['type'], self::STRUCTURED, true ) && FieldAccess::mayHide( array( 'access' => array() ) + $def, $viewer );

		return ! $nested && array_key_exists( $col, $visible ) && $visible[ $col ] === ( $stored[ $col ] ?? null ); // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
	}

	/** personal_options_update / edit_user_profile_update: open the save before core updates the user. */
	public static function begin( mixed $userId ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$plugin = Plugin::instance();
		if ( null === $plugin || ( $plugin->schema->auth()['collection'] ?? null ) === null ) {
			return;
		}
		if ( $plugin->unavailable() !== null || $plugin->connection()->busy() || $plugin->connection()->inTransaction() ) {
			wp_die(
				esc_html( Plugin::UNAVAILABLE ),
				'SpacePress',
				array(
					'response'  => 503,
					'back_link' => true,
				)
			);
		}
		$plugin->connection()->begin();
		self::$open = array(
			'user'   => (int) $userId, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			'patch'  => array(),
			'viewer' => null,
		);
		if ( function_exists( 'acf_get_instance' ) ) {
			acf_get_instance( 'ACF_Form_User' )->save_user( (int) $userId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
		self::authorize();
	}

	public static function update( mixed $check, mixed $value, mixed $postId, mixed $field ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null !== $check || Scf::$io > 0 || ( $ctx = self::member( $postId, $field ) ) === null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Keep the assignment and its test together. Preserve the existing PHP variable name.
			return $check;
		}
		$open = null !== self::$open && self::$open['user'] === $ctx['id'];
		if ( ! $open && ! $ctx['structured'] ) {
			return $check;
		}
		if ( ! $open && doing_action( 'user_register' ) ) {
			return true;
		}
		$js = $ctx['structured']
			? self::incoming( $ctx, wp_unslash( $value ), $field, $open )
			: Scf::fromScf( $ctx['def'], wp_unslash( Scf::updateValue( $value, $postId, $field ) ), (string) $field['key'] ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( $open ) {
			self::$open['patch'][ $ctx['col'] ] = $js;

			return true;
		}
		self::plugin()->db()->update( $ctx['collection'], array( $ctx['col'] => $js ), array( 'id' => $ctx['id'] ) );
		acf_flush_value_cache( $postId, (string) $field['name'] ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.

		return true;
	}

	public static function validationValue( mixed $raw, array $field ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$post_id = acf_get_form_data( 'post_id' ) ?: ( $_POST['_acf_post_id'] ?? null ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		$ctx     = self::member( $post_id, $field );

		return null !== $ctx && $ctx['structured']
			? self::incoming( $ctx, $raw, $field, true, true )
			: Scf::fromScf( $field['spacepress'], $raw, (string) $field['key'], true );
	}

	private static function incoming( array $ctx, mixed $raw, array $field, bool $form, bool $strict = false ): mixed {
		return self::plugin()->db()->current( fn () => self::incoming_in_context( $ctx, $raw, $field, $form, $strict ) );
	}

	private static function incoming_in_context( array $ctx, mixed $raw, array $field, bool $form, bool $strict = false ): mixed {
		$row      = self::plugin()->db()->editorRow( $ctx['collection'], $ctx['id'] );
		$viewer   = $form ? CoreAccess::viewer() : null;
		$rendered = null !== $viewer && self::readable( $ctx['collection'], $ctx['id'], $row, $ctx['col'], $ctx['def'], $viewer );
		return self::from_form(
			$ctx['def'],
			Scf::fromScf( $ctx['def'], $raw, (string) $field['key'], $strict ),
			$rendered || ! $form ? ( $row[ $ctx['col'] ] ?? null ) : null,
			$rendered ? $viewer : null,
			$raw,
			(string) $field['key']
		);
	}

	private static function authorize(): void {
		self::plugin()->db()->current( self::authorize_in_context( ... ) );
	}

	private static function authorize_in_context(): void {
		$plugin     = self::plugin();
		$collection = (string) $plugin->schema->auth()['collection'];
		$id         = self::$open['user'];
		try {
			$viewer = CoreAccess::viewer() ?? throw new HttpError( 403, 'suspended', 'This account is suspended' );
			$patch  = self::changed( $collection, $id, self::$open['patch'], $viewer );
			if ( array() !== $patch ) {
				if ( ! $plugin->db()->permits( $collection, 'update', $id, $viewer, $patch ) ) {
					throw Access::deny( $viewer->user, "update $collection rows" );
				}
				FieldAccess::checkWrite( 'update', $collection, $patch, $plugin->db()->editorRow( $collection, $id ), $viewer, $patch );
			}
			self::$open['patch']  = $patch;
			self::$open['viewer'] = $viewer;
		} catch ( \Throwable $e ) {
			self::fail( $e );
		}
	}

	public static function end( mixed $userId ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$plugin = self::plugin();
		if ( null === self::$open || self::$open['user'] !== (int) $userId || $plugin->connection()->busy() ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return;
		}
		$id         = self::$open['user'];
		$patch      = self::$open['patch'];
		$collection = (string) $plugin->schema->auth()['collection'];
		try {
			if ( array() !== $patch ) {
				$previous = $plugin->db()->actor();
				$plugin->db()->setActor( self::$open['viewer']->user );
				try {
					$rows = $plugin->db()->update( $collection, $patch, array( 'id' => $id ), true, errorViewer: self::$open['viewer'] );
				} finally {
					$plugin->db()->setActor( $previous );
				}
				if ( array() === $rows ) {
					throw new HttpError( 404, 'not_found', 'The member no longer exists' );
				}
				foreach ( array_keys( $patch ) as $col ) {
					acf_flush_value_cache( "user_$id", WpUserStore::META . $col );
				}
			}
			self::$open = null;
			try {
				$plugin->connection()->commit();
			} finally {
				self::forget( $id );
			}
		} catch ( \Throwable $e ) {
			self::fail( $e );
		}
	}

	private static function fail( \Throwable $e ): void {
		self::rollback();
		$problem = \SpacePress\App::problem( $e );
		wp_die(
			esc_html( $problem['detail'] ),
			'',
			array(
				'response'  => $problem['status'],
				'code'      => $problem['code'],
				'back_link' => true,
			)
		);
	}

	public static function rejected( mixed $errors ): void {
		if ( null !== self::$open && $errors instanceof \WP_Error && $errors->has_errors() ) {
			self::rollback();
		}
	}

	public static function shutdown(): void {
		if ( null !== self::$open ) {
			self::rollback();
		}
	}

	private static function rollback(): void {
		$id         = self::$open['user'] ?? 0;
		self::$open = null;
		try {
			self::plugin()->connection()->rollback();
		} finally {
			self::forget( $id );
		}
	}

	private static function forget( int $id ): void {
		clean_user_cache( $id );
		wp_cache_delete( $id, 'user_meta' );
		CoreAccess::flush();
	}

	private static function changed( string $collection, int $id, array $staged, \SpacePress\Viewer $viewer ): array {
		$before  = self::plugin()->db()->editorRow( $collection, $id );
		$columns = self::plugin()->schema->collection( $collection )['columns'];
		$patch   = array();
		foreach ( $staged as $col => $js ) {
			$col = (string) $col;
			$def = $columns[ $col ];
			if ( ! self::readable( $collection, $id, $before, $col, $def, $viewer ) ) {
				$patch[ $col ] = $js;
				continue;
			}
			try {
				$posted = self::canonical( $def, Schema::normalize( $def, $js, $col, HttpError::seg( $col ) ) );
			} catch ( HttpError ) {
				$patch[ $col ] = $js;
				continue;
			}
			if ( Js::jsonStringify( $posted ) !== Js::jsonStringify( self::canonical( $def, $before[ $col ] ?? null ) ) ) {
				$patch[ $col ] = $js;
			}
		}

		return $patch;
	}

	private static function canonical( array $def, mixed $v ): mixed {
		$item = static function ( array $fields, array $obj ): array {
			foreach ( $fields as $name => $sub ) {
				if ( array_key_exists( $name, $obj ) ) {
					$obj[ $name ] = self::canonical( $sub, $obj[ $name ] );
				}
			}

			return $obj;
		};

		return match ( true ) {
			'boolean' === $def['type'] && null === $v => false,
			! is_array( $v ) => $v,
			'group' === $def['type'] => self::is_unset_group( $def['fields'] ?? array(), $item( $def['fields'] ?? array(), $v ) ) ? null : $item( $def['fields'] ?? array(), $v ),
			'repeater' === $def['type'] => array() === $v ? null : array_map( static fn ( $row ) => is_array( $row ) ? $item( $def['fields'] ?? array(), $row ) : $row, $v ),
			'blocks' === $def['type'] => array() === $v ? null : array_map( static fn ( $row ) => is_array( $row ) ? $item( $def['layouts'][ $row['layout'] ?? '' ] ?? array(), $row ) : $row, $v ),
			default => $v,
		};
	}

	private static function is_unset_group( array $fields, array $obj ): bool {
		foreach ( $fields as $name => $sub ) {
			$value = $obj[ $name ] ?? null;
			if ( null !== $value && ! self::is_default( $sub, $value ) ) {
				return false;
			}
		}

		return true;
	}

	private static function from_form( array $def, mixed $posted, mixed $stored, ?\SpacePress\Viewer $viewer, mixed $raw, string $key, mixed $baseline = null ): mixed {
		$item     = static function ( array $fields, mixed $obj, mixed $before, mixed $input, string $prefix, mixed $defaults = null ) use ( $viewer ): mixed {
			if ( ! is_array( $obj ) ) {
				return $obj;
			}
			$before = is_array( $before ) ? $before : null;
			foreach ( $fields as $name => $sub ) {
				if ( ! array_key_exists( $name, $obj ) ) {
					if ( null !== $viewer && null !== $before && array_key_exists( $name, $before ) ) {
						$obj[ $name ] = $before[ $name ];
					}
					continue;
				}
				$reference    = null === $before ? ( $defaults[ $name ] ?? $sub['default']['value'] ?? null ) : null;
				$obj[ $name ] = self::from_form(
					$sub,
					$obj[ $name ],
					$before[ $name ] ?? null,
					$viewer,
					is_array( $input ) ? ( $input[ $prefix . $name ] ?? $input[ $name ] ?? null ) : null,
					$prefix . $name,
					$reference
				);
				if ( null !== $viewer && null === $before && isset( $sub['default'] )
					&& ! array_key_exists( 'value', $sub['default'] )
					&& self::canonical( $sub, $obj[ $name ] ) === self::canonical( $sub, null ) ) {
					unset( $obj[ $name ] );
					continue;
				}
				if ( null !== $viewer && null === $before
					&& FieldAccess::unwritable( 'update', $sub, $viewer ) && self::is_default( $sub, $obj[ $name ] ) ) {
					unset( $obj[ $name ] );
					continue;
				}
				if ( null !== $viewer && null !== $before && array_key_exists( $name, $before ) && null === $before[ $name ]
					&& ( ( 'boolean' === $sub['type'] && false === $obj[ $name ] )
						|| ( in_array( $sub['type'], self::STRUCTURED, true ) && ! ( $sub['notNull'] ?? false ) && self::canonical( $sub, $obj[ $name ] ) === null ) ) ) {
					$obj[ $name ] = null;
				}
			}

			return $obj;
		};
		$defaults = $baseline ?? $def['default']['value'] ?? null;
		$old      = is_array( $stored ) && array_is_list( $stored ) ? $stored : array();
		$inputs   = is_array( $raw ) ? array_filter( $raw, static fn ( $k ) => 'acfcloneindex' !== $k, ARRAY_FILTER_USE_KEY ) : array();
		$keys     = array_keys( $inputs );
		$inputs   = array_values( $inputs );
		$row      = static function ( mixed $value, int $i ) use ( $def, $old, $defaults, $viewer, $keys, $inputs, $key, $item ): mixed {
			// The rendered row key names its saved index even after a deletion or a drag. New rows
			// have generated keys; SCF prefixes the key again on a rejected form. Trusted code uses
			// ordinary list positions.
			$index     = null === $viewer ? $i : ( preg_match( '/^(?:row-)+(\d+)$/D', (string) ( $keys[ $i ] ?? '' ), $m ) ? (int) $m[1] : null );
			$before    = null === $index ? null : ( $old[ $index ] ?? null );
			$reference = null === $index || ! is_array( $defaults ) ? null : ( $defaults[ $index ] ?? null );
			if ( 'blocks' === $def['type'] ) {
				$layout = is_array( $value ) ? ( $value['layout'] ?? '' ) : '';

				return $item(
					$def['layouts'][ $layout ] ?? array(),
					$value,
					( $before['layout'] ?? null ) === $layout ? $before : null,
					$inputs[ $i ] ?? null,
					$key . '_' . $layout . '_',
					( $reference['layout'] ?? null ) === $layout ? $reference : null
				);
			}

			return $item( $def['fields'] ?? array(), $value, $before, $inputs[ $i ] ?? null, $key . '_', $reference );
		};

		if ( 'group' === $def['type'] ) {
			$value = $item( $def['fields'] ?? array(), $posted, $stored, $raw, $key . '_', $defaults );

			return null !== $viewer && null === $stored && ! ( $def['notNull'] ?? false ) && self::canonical( $def, $value ) === null ? null : $value;
		}

		return match ( $def['type'] ?? '' ) {
			'timestamp' => self::wall_to_utc( $posted, $stored ?? $baseline ),
			'repeater', 'blocks' => match ( true ) {
				null === $posted => null === $stored && ! ( $def['notNull'] ?? false ) ? null : array(),
				! is_array( $posted ) => $posted,
				default => array_map( $row, $posted, array_keys( $posted ) ),
			},
			default => $posted,
		};
	}

	private static function wall_to_utc( mixed $posted, mixed $stored ): mixed {
		$wall = self::wall( $posted, '/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}:\d{2})\.000Z$/D' );
		if ( null === $wall ) {
			return $posted;
		}
		if ( is_string( $stored ) && self::utc_to_wall( $stored ) === str_replace( ' ', 'T', $wall ) . '.000Z' ) {
			return $stored;
		}

		return str_replace( ' ', 'T', get_gmt_from_date( $wall, 'Y-m-d H:i:s' ) ) . '.000Z';
	}

	private static function utc_to_wall( mixed $stored ): mixed {
		$wall = self::wall( $stored, '/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}:\d{2})(?:\.\d{1,3})?Z$/D' );

		return null === $wall ? $stored : str_replace( ' ', 'T', get_date_from_gmt( $wall, 'Y-m-d H:i:s' ) ) . '.000Z';
	}

	private static function wall( mixed $v, string $pattern ): ?string {
		if ( ! is_string( $v ) || ! preg_match( $pattern, $v, $m ) ) {
			return null;
		}
		$at = \DateTimeImmutable::createFromFormat( '!Y-m-d H:i:s', "$m[1] $m[2]", new \DateTimeZone( 'UTC' ) );

		return false !== $at && $at->format( 'Y-m-d H:i:s' ) === "$m[1] $m[2]" ? "$m[1] $m[2]" : null;
	}

	private static function to_form( array $def, mixed $v ): mixed {
		$item = static function ( array $fields, mixed $obj ): mixed {
			if ( ! is_array( $obj ) ) {
				return $obj;
			}
			foreach ( $fields as $name => $sub ) {
				if ( array_key_exists( $name, $obj ) ) {
					$obj[ $name ] = self::to_form( $sub, $obj[ $name ] );
				}
			}

			return $obj;
		};

		return match ( $def['type'] ?? '' ) {
			'timestamp' => self::utc_to_wall( $v ),
			'group' => $item( $def['fields'] ?? array(), $v ),
			'repeater' => is_array( $v ) ? array_map( static fn ( $row ) => $item( $def['fields'] ?? array(), $row ), $v ) : $v,
			'blocks' => is_array( $v ) ? array_map( static fn ( $row ) => is_array( $row ) ? $item( $def['layouts'][ $row['layout'] ?? '' ] ?? array(), $row ) : $row, $v ) : $v,
			default => $v,
		};
	}

	private static function is_default( array $def, mixed $v ): bool {
		if ( isset( $def['default'] ) && ! array_key_exists( 'value', $def['default'] ) ) {
			return false;
		}
		$default = $def['default']['value'] ?? null;
		try {
			$norm = Schema::normalize( array( 'notNull' => false ) + $def, $v, (string) ( $def['name'] ?? '' ), '' );
		} catch ( HttpError ) {
			return false;
		}

		return Js::jsonStringify( self::canonical( $def, $norm ) ) === Js::jsonStringify( self::canonical( $def, $default ) );
	}

	private static function member( mixed $postId, mixed $field ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( ! is_array( $field ) || empty( $field['sp_member'] ) || ! is_string( $postId ) || ! preg_match( '/^user_(\d+)$/D', $postId, $m ) || 0 === (int) $m[1] ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return null;
		}
		$collection = Plugin::instance()?->schema->auth()['collection'] ?? null;
		$def        = $field['spacepress'] ?? null;
		if ( null === $collection || ! is_array( $def ) ) {
			return null;
		}

		return array(
			'collection' => (string) $collection,
			'id'         => (int) $m[1],
			'col'        => (string) $def['name'],
			'def'        => $def,
			'structured' => in_array( $def['type'], self::STRUCTURED, true ),
		);
	}

	private static function plugin(): Plugin {
		return Plugin::instance() ?? throw new \LogicException( 'No SpacePress app' );
	}
}
