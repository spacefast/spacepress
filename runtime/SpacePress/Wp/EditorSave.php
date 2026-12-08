<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Access;
use SpacePress\FieldAccess;
use SpacePress\HttpError;
use SpacePress\Viewer;

final class EditorSave {

	private static array $stack = array();
	private static int $seq     = 0;
	private static array $system = array();

	public static function asSystem( callable $fn, ?string $postType = null, ?int $postId = null ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP naming conventions.
		self::$system[] = array(
			'postType'   => $postType, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			'postId'     => $postId, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			'claimed'    => false,
			'stackDepth' => count( self::$stack ),
		);
		try {
			return $fn();
		} finally {
			array_pop( self::$system );
		}
	}

	public static function isSystem(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$n = count( self::$system );
		return $n > 0 && count( self::$stack ) === self::$system[ $n - 1 ]['stackDepth'];
	}

	private static function system_matches( string $postType, ?int $postId, bool $require_unclaimed ): bool { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$n = count( self::$system );
		if ( 0 === $n ) {
			return false;
		}
		$frame = self::$system[ $n - 1 ];
		if ( count( self::$stack ) !== $frame['stackDepth'] ) {
			return false;
		}
		if ( $require_unclaimed && $frame['claimed'] ) {
			return false;
		}
		if ( null !== $frame['postType'] && $frame['postType'] !== $postType ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return false;
		}
		if ( null !== $frame['postId'] && $frame['postId'] !== $postId ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return false;
		}

		return true;
	}

	private static function claim_system( string $postType, ?int $postId ): bool { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( ! self::system_matches( $postType, $postId, true ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return false;
		}
		self::$system[ count( self::$system ) - 1 ]['claimed'] = true;

		return true;
	}

	public static function uniqueSlug( mixed $override, string $slug, ?int $postId, string $status, string $postType ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$postId ??= 0; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$plugin   = Plugin::instance();
		if ( null === $plugin || self::busy() || self::system_matches( $postType, $postId > 0 ? $postId : null, 0 === $postId ) || get_current_user_id() === 0 // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			|| ( $collection = CoreAccess::collection( $postType ) ) === null // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Keep the assignment and its test together. Preserve the existing PHP variable name.
			|| ( $column = $plugin->schema->collection( $collection )['slug'] ?? null ) === null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			return $override;
		}
		try {
			$viewer   = CoreAccess::viewer() ?? throw new HttpError( 403, 'suspended', 'This account is suspended' );
			$before   = $postId > 0 ? $plugin->db()->editorRow( $collection, $postId ) : null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$top      = self::top();
			$wrapped  = null !== $top && $top['collection'] === $collection && $top['postId'] === $postId; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$form     = is_admin() && (int) ( $_POST['post_ID'] ?? 0 ) === $postId // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				&& in_array( $_POST['action'] ?? null, array( 'editpost', 'inline-save' ), true );
			$supplied = $wrapped ? $top['supplied'] : self::formData( $collection )[1];
			if ( null !== $before && ( $wrapped || $form ) && ! in_array( $column, $supplied, true )
				&& in_array( get_post_status( $postId ), array( 'publish', 'future', 'private' ), true ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				return (string) ( $before[ $column ] ?? '' );
			}
			$publishing = null !== $before && ! in_array( get_post_status( $postId ), array( 'publish', 'future', 'private' ), true ) // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				&& in_array( $status, array( 'publish', 'future', 'private' ), true );
			$plugin->db()->requireUniqueVisibility( $collection, array( $column => $slug ), $viewer, $publishing, $before );
			if ( ! $publishing && $plugin->db()->unchangedReadableUnique( $collection, $column, $slug, $before, $viewer ) ) {
				return $slug;
			}
		} catch ( HttpError $e ) {
			if ( null === self::top() && is_admin() ) {
				wp_die(
					esc_html( $e->getMessage() ),
					'',
					array(
						'response'  => $e->status,
						'code'      => $e->errorCode, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
						'back_link' => true,
					)
				);
			}
			self::fail( $e );
		}

		return $override;
	}

	public static function rest( string $collection, ?int $postId, \WP_REST_Request $request, callable $save ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$plugin = Plugin::instance() ?? throw new \LogicException( 'No SpacePress app' );
		$before = null === $postId ? null : $plugin->db()->editorRow( $collection, $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		try {
			[$declared, $supplied] = CoreAccess::incoming( $collection, $request, singleSelector: true );
			$viewer                = CoreAccess::viewer() ?? throw new HttpError( 403, 'suspended', 'This account is suspended' );
			$plugin->db()->requireUniqueVisibility( $collection, $declared, $viewer, null === $before, $before );
			$plugin->db()->validateWriteReferences( $collection, $declared, $viewer );
			self::check_core_fields( $collection, $request, $declared, $before, $viewer );
		} catch ( HttpError $e ) {
			if ( $plugin->connection()->inTransaction() ) {
				throw $e;
			}

			return CoreAccess::error( $e );
		}
		if ( $plugin->connection()->inTransaction() ) {
			$depth = count( self::$stack );
			self::push_joined(
				$plugin->connection(),
				self::scope( 'rest', $collection, $postId, $before, $declared, $supplied, nested: true, transactional: false ) // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			);
			try {
				$result = $save();
				if ( is_wp_error( $result ) ) {
					throw new HttpError( (int) ( $result->get_error_data()['status'] ?? 500 ), (string) $result->get_error_code(), $result->get_error_message() );
				}
				if ( count( self::$stack ) > $depth + 1 ) {
					throw new \RuntimeException( 'Cannot commit: a joined editor save did not complete validation' );
				}
				if ( ! ( self::top()['checked'] ?? true ) ) {
					self::authorize();
				}

				return $result;
			} catch ( Refused $e ) {
				self::abort_nested( $e->error );
				throw $e->error;
			} catch ( \Throwable $e ) {
				self::abort_nested( $e );
				throw $e;
			} finally {
				while ( count( self::$stack ) > $depth ) {
					array_pop( self::$stack );
				}
			}
		}
		self::open( 'rest', $collection, $postId, $before, $declared, $supplied ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		try {
			$result         = $save();
			$nested_failure = self::$stack[0]['failed'] ?? null;
			if ( null !== $nested_failure ) {
				throw $nested_failure;
			}
			if ( ! is_wp_error( $result ) && count( self::$stack ) > 1 ) {
				throw new \RuntimeException( 'Cannot commit: a joined editor save did not complete validation' );
			}
			if ( ! is_wp_error( $result ) && ! ( self::top()['checked'] ?? true ) ) {
				self::authorize();
			}
		} catch ( Refused $e ) {
			self::rollback();

			return CoreAccess::error( $e->error );
		} catch ( HttpError | \SpacePress\JsError $e ) {
			self::rollback();
			$problem = \SpacePress\App::problem( $e );

			return CoreAccess::error( new HttpError( $problem['status'], $problem['code'], $problem['detail'], $problem['pointer'] ?? null ) );
		} catch ( \Throwable $e ) {
			self::rollback();
			throw $e;
		}
		is_wp_error( $result ) ? self::rollback() : self::commit();

		return $result;
	}

	private static function check_core_fields( string $collection, \WP_REST_Request $request, array $declared, ?array $before, ?Viewer $viewer = null ): void {
		self::check_columns( $collection, $declared, $before, array_map( 'strval', array_keys( $declared ) ), $viewer );
	}

	private static function check_columns( string $collection, array $values, ?array $before, array $supplied = array(), ?Viewer $viewer = null ): void {
		$spec   = Plugin::instance()?->schema->collection( $collection ) ?? array();
		$core   = array_filter( array( $spec['title'] ?? null, $spec['content'] ?? null, $spec['slug'] ?? null, $spec['excerpt'] ?? null ) );
		$values = array_intersect_key( $values, array_flip( $core ) );
		if ( array() === $values ) {
			return;
		}
		$ctx = array(
			'data' => $values + ( $before ?? array() ),
			'user' => $viewer?->user,
		);
		foreach ( $values as $col => $value ) {
			$col = (string) $col;
			$def = $spec['columns'][ $col ];
			// WordPress leaves post_name empty on drafts and post_content/post_title empty when omitted
			// on direct wp_insert_post calls: skip validating empty core columns on creates that weren't
			// supplied unless the column is required (notNull). Direct updates that explicitly clear a
			// column still run Schema::checkRules().
			if ( null === $before && '' === $value && ! in_array( $col, $supplied, true ) ) {
				if ( $col === ( $spec['slug'] ?? null ) || ! ( $def['notNull'] ?? false ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
					continue;
				}
			}
			$norm = \SpacePress\Schema::normalize( $def, $value, $col, HttpError::seg( $col ) );
			\SpacePress\Schema::checkRules( $def, $norm, $col, HttpError::seg( $col ), $ctx, $spec['columns'] );
		}
	}

	private static function check_fields( string $collection, array $values, array $row, ?Viewer $viewer = null ): void {
		$spec = Plugin::instance()?->schema->collection( $collection ) ?? array();
		$core = array_flip( array_filter( array( $spec['primaryKey'] ?? null, $spec['title'] ?? null, $spec['content'] ?? null, $spec['slug'] ?? null, $spec['excerpt'] ?? null ) ) );
		$ctx  = array(
			'data' => $row,
			'user' => $viewer?->user,
		);
		foreach ( $values as $col => $value ) {
			$col = (string) $col;
			$def = $spec['columns'][ $col ] ?? null;
			if ( null === $def || isset( $core[ $col ] ) || ( $def['system'] ?? false ) ) {
				continue;
			}
			$norm = \SpacePress\Schema::normalize( $def, $value, $col, HttpError::seg( $col ) );
			\SpacePress\Schema::checkRules( $def, $norm, $col, HttpError::seg( $col ), $ctx, $spec['columns'] );
		}
	}

	public static function begin( mixed $data, mixed $postarr, mixed $unsanitized = null, mixed $update = false ): mixed {
		$plugin = Plugin::instance();
		if ( ! is_array( $data ) || null === $plugin || $plugin->connection()->busy() ) {
			return $data;
		}
		$post_type = (string) ( $data['post_type'] ?? '' );
		$id        = $update && is_array( $postarr ) ? (int) ( $postarr['ID'] ?? 0 ) : 0;
		if ( self::claim_system( $post_type, $id > 0 ? $id : null ) ) {
			return $data;
		}
		$collection = CoreAccess::collection( $post_type );
		if ( null === $collection ) {
			return $data;
		}
		$top = self::top();
		if ( null !== $top && in_array( $top['owner'], array( 'rest', 'restore' ), true ) && ! $top['claimed'] && $collection === $top['collection']
			&& ( ( ! $update && null === $top['postId'] ) || ( $update && $id === $top['postId'] ) ) ) {
			self::$stack[ count( self::$stack ) - 1 ]['claimed'] = true;

			return $data;
		}
		$before = $id > 0 ? $plugin->db()->editorRow( $collection, $id ) : null;
		if ( null !== $before ) {
			$data = CoreAccess::keepHidden( $collection, $before, $data );
		}
		[$declared, $supplied] = self::formData( $collection );
		if ( $plugin->connection()->inTransaction() ) {
			self::push_joined(
				$plugin->connection(),
				self::scope( 'core', $collection, $id > 0 ? $id : null, $before, $declared, $supplied, nested: true, transactional: false )
			);
		} else {
			self::open( 'core', $collection, $id > 0 ? $id : null, $before, $declared, $supplied );
		}
		if ( $id > 0 ) {
			$plugin->connection()->touchPost( $id );
		}
		if ( $id > 0 && get_post_status( $id ) === 'trash' ) {
			self::$stack[ count( self::$stack ) - 1 ]['checked'] = true;
		}

		return $data;
	}

	/** transition_post_status: an insert learns its post id before status/save hooks can run nested writes. */
	public static function transitioned( mixed $newStatus, mixed $oldStatus, mixed $post ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve readable parameter names.
		if ( 'new' === $oldStatus && $post instanceof \WP_Post ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve readable parameter name.
			self::claim_insert_id( $post->ID, $post->post_type );
		}
	}

	/** wp_insert_post: fallback ID capture for inserts that skip transition_post_status. */
	public static function inserted( mixed $postId, mixed $post = null, mixed $update = false ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( ! $update ) {
			$type = $post instanceof \WP_Post ? $post->post_type : (string) get_post_type( (int) $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			self::claim_insert_id( (int) $postId, $type ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
	}

	private static function claim_insert_id( int $postId, string $postType ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve readable parameter names.
		$top = self::top();
		if ( null === $top || ! $top['claimed'] || null !== $top['postId'] || self::busy() || self::isSystem()
			|| CoreAccess::collection( $postType ) !== $top['collection'] ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve readable parameter name.
			return;
		}
		self::$stack[ count( self::$stack ) - 1 ]['postId'] = $postId; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve readable parameter name.
		Plugin::instance()?->connection()->touchPost( $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve readable parameter name.
	}

	public static function check( mixed $post ): void {
		$top = self::top();
		if ( null === $top || ! self::owns( $post ) ) {
			return;
		}
		self::die_if_failed( $top );
		if ( 'restore' !== $top['owner'] && ! $top['checked'] ) {
			self::authorize_or_die();
		}
	}

	public static function end( mixed $post ): void {
		$top = self::top();
		if ( null !== $top && 'core' === $top['owner'] && self::owns( $post ) ) {
			self::die_if_failed( $top );
			if ( ! $top['checked'] ) {
				self::authorize_or_die();
			}
			Purges::collect( (int) ( $post instanceof \WP_Post ? $post->ID : $post ) );
			self::commit();
		}
	}

	public static function beginDelete( mixed $postId ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$plugin = Plugin::instance();
		$top    = self::top();
		if ( null !== $top && 'delete' === $top['owner'] && $top['postId'] === (int) $postId ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			self::$stack[ count( self::$stack ) - 1 ]['prepared'] = false;
			return;
		}
		$post_type = (string) get_post_type( (int) $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null === $plugin || self::busy() || self::claim_system( $post_type, (int) $postId ) || $plugin->connection()->inTransaction() // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			|| ( $collection = CoreAccess::collection( $post_type ) ) === null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			return;
		}
		self::open( 'delete', $collection, (int) $postId, null, null, array() ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		self::$stack[ count( self::$stack ) - 1 ]['checked'] = true;
	}

	/**
	 * Open a delete's transaction before core starts it (`pre_delete_post`), for a delete whose
	 * before half must be able to decline it; false when another save is open.
	 */
	public static function prepareDelete( string $collection, int $postId ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$plugin = Plugin::instance();
		$top    = self::top();
		if ( null !== $top && 'delete' === $top['owner'] && ( $top['prepared'] ?? false ) ) {
			self::rollback(); // a prepared delete that never started: a later pre_delete_post declined it
		}
		$post_type = (string) get_post_type( $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null === $plugin || self::busy() || self::system_matches( $post_type, $postId, true ) || $plugin->connection()->inTransaction() ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return false;
		}
		self::open( 'delete', $collection, $postId, null, null, array() ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		self::$stack[ count( self::$stack ) - 1 ]['checked']  = true;
		self::$stack[ count( self::$stack ) - 1 ]['prepared'] = true;

		return true;
	}

	public static function abandonDelete(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$top = self::top();
		if ( null !== $top && 'delete' === $top['owner'] ) {
			self::rollback();
		}
	}

	/** A prepared delete core never started (a later pre_delete_post declined it) rolls back. */
	public static function abandonPrepared(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$top = self::top();
		if ( null !== $top && 'delete' === $top['owner'] && ( $top['prepared'] ?? false ) ) {
			self::rollback();
		}
	}

	public static function endDelete( mixed $postId ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$top = self::top();
		if ( null !== $top && 'delete' === $top['owner'] && $top['postId'] === (int) $postId ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			self::die_if_failed( $top );
			self::commit();
		}
	}

	/** wp-admin's revision.php checks its nonce, then restores: the save opens here. */
	public static function beginRestore( mixed $action, mixed $result ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$plugin = Plugin::instance();
		if ( null === $plugin || false === $result || ! is_string( $action ) || ! str_starts_with( $action, 'restore-post_' )
			|| $plugin->connection()->inTransaction() ) {
			return;
		}
		$revision_id = (int) substr( $action, strlen( 'restore-post_' ) );
		$revision    = wp_get_post_revision( $revision_id );
		$collection  = $revision instanceof \WP_Post ? CoreAccess::collection( (string) get_post_type( $revision->post_parent ) ) : null;
		if ( null !== $collection ) {
			self::open( 'restore', $collection, $revision->post_parent, $plugin->db()->editorRow( $collection, $revision->post_parent ), null, array() );
		}
	}

	public static function is_open(): bool {
		return array() !== self::$stack;
	}

	public static function endRestore( mixed $postId ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$top = self::top();
		if ( null !== $top && 'restore' === $top['owner'] && $top['postId'] === (int) $postId ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			self::die_if_failed( $top );
			$plugin = Plugin::instance();
			if ( null !== $plugin ) {
				try {
					$plugin->post_meta_shadow()->sync_post( $top['collection'], (int) $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				} catch ( HttpError | DbError $e ) {
					self::fail( $e );
				}
			}
			self::authorize_or_die();
			self::commit();
		}
	}

	public static function shutdown(): void {
		if ( array() !== self::$stack ) {
			self::rollback();
		}
	}

	public static function fail( \Throwable $e ): never {
		$top = self::top();
		if ( null === $top || 'rest' === $top['owner'] || $top['nested'] ) {
			if ( null !== $top ) {
				if ( $top['nested'] ) {
					self::abort_nested( $e );
				} else {
					Plugin::instance()?->connection()->markRollbackOnly();
					if ( isset( self::$stack[0] ) && ! isset( self::$stack[0]['failed'] ) ) {
						self::$stack[0]['failed'] = $e;
					}
				}
			}
			throw $e;
		}
		if ( 'delete' === $top['owner'] && defined( 'REST_REQUEST' ) && REST_REQUEST ) {
			self::rollback();
			throw $e;
		}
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
		throw $e; // a wp_die handler that returns
	}

	private static function authorize_or_die(): void {
		$top = self::top();
		try {
			self::authorize();
		} catch ( Refused $e ) {
			if ( null !== $top && 'rest' === $top['owner'] ) {
				throw $e;
			}
			if ( null !== $top && $top['nested'] ) {
				self::abort_nested( $e->error );
				throw $e->error;
			}
			self::rollback();
			wp_die(
				esc_html( $e->error->getMessage() ),
				'',
				array(
					'response'  => $e->error->status,
					'code'      => $e->error->errorCode,
					'back_link' => true,
				)
			);
		}
	}

	/**
	 * Ensure a refused nested save can never be committed by its enclosing transaction, even if a
	 * hook (such as `pre_post_update` or `save_post`) catches and swallows the thrown exception.
	 *
	 * Keeps the outer transaction open in rollback-only mode while retaining the outer scope and its
	 * recorded failure so any remaining WordPress writes stay inside the transaction and roll back
	 * cleanly at the outer save boundary (`check()`/`end()`/`rest()`) or at `shutdown()`.
	 */
	private static function abort_nested( \Throwable $error ): void {
		$top    = self::top();
		$plugin = Plugin::instance();
		if ( null !== $top && null !== $top['postId'] ) {
			$plugin?->connection()->touchPost( $top['postId'] );
		}
		$plugin?->connection()->markRollbackOnly();
		if ( isset( self::$stack[0] ) && ! isset( self::$stack[0]['failed'] ) ) {
			self::$stack[0]['failed'] = $error;
		}
		if ( null !== $top && $top['nested'] && 'rest' !== $top['owner'] ) {
			array_pop( self::$stack );
		}
	}

	private static function die_if_failed( array $top ): void {
		$error = $top['failed'] ?? null;
		if ( ! $error instanceof \Throwable ) {
			return;
		}
		if ( 'rest' === $top['owner'] ) {
			throw $error;
		}
		if ( $top['nested'] ) {
			self::abort_nested( $error );
			throw $error;
		}
		self::rollback();
		$problem = \SpacePress\App::problem( $error );
		wp_die(
			esc_html( $problem['detail'] ),
			'',
			array(
				'response'  => $problem['status'],
				'code'      => $problem['code'],
				'back_link' => true,
			)
		);
		throw $error;
	}

	private static function authorize(): void {
		Plugin::instance()?->db()->current( self::authorize_in_context( ... ) );
	}

	private static function authorize_in_context(): void {
		$top = self::top();
		if ( null === $top ) {
			return;
		}
		self::$stack[ count( self::$stack ) - 1 ]['checked'] = true;

		$plugin = Plugin::instance();
		if ( null === $top['postId'] || null === $plugin ) {
			return;
		}
		['collection' => $collection, 'postId' => $id, 'before' => $before] = $top;
		$after = $plugin->db()->editorRow( $collection, $id );
		if ( null === $after ) {
			return;
		}
		$signedIn  = get_current_user_id() !== 0; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$viewer    = $signedIn // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			? ( CoreAccess::viewer() ?? throw new Refused( new HttpError( 403, 'suspended', 'This account is suspended' ) ) )
			: null;
		$spec      = $plugin->schema->collection( $collection );
		$generated = array_flip( array( ...$plugin->editorFilled( $id ), $spec['primaryKey'] ) );
		$rules     = Access::collectionRules( $spec );
		try {
			if ( null === $before ) {
				$cols = array_filter(
					array_diff_key( $after, $generated ),
					static fn ( $v, $col ) => in_array( $col, $top['supplied'], true )
					|| ( null !== $v && ! ( isset( $spec['columns'][ $col ]['default']['value'] ) && $v === $spec['columns'][ $col ]['default']['value'] ) ),
					ARRAY_FILTER_USE_BOTH
				);
				self::check_columns( $collection, $cols, null, $top['supplied'], $viewer );
				self::check_fields( $collection, $cols, $after, $viewer );
				$plugin->db()->validateWriteReferences( $collection, $after, $viewer );
				if ( $signedIn ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					$data = $after;
					FieldAccess::checkWrite( 'create', $collection, $data, null, $viewer, $cols );
					Access::require( $rules['create'], $viewer, 'create', $after, "create $collection rows", $spec['columns'] );
				}

				return;
			}
			$changed = array_keys( array_filter( array_diff_key( $after, $generated ), static fn ( $v, $col ) => ! \SpacePress\Js::sameJson( $v, $before[ $col ] ?? null ), ARRAY_FILTER_USE_BOTH ) );
			$patch   = array_intersect_key( $after, array_flip( array( ...$changed, ...$top['supplied'] ) ) );
			$written = array_intersect_key( $patch, array_flip( $changed ) );
			self::check_columns( $collection, $written, $before, $top['supplied'], $viewer );
			self::check_fields( $collection, $written, $after, $viewer );
			$plugin->db()->validateWriteReferences( $collection, $patch, $viewer );
			if ( $signedIn ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$supplied = 'restore' === $top['owner'] ? $patch : self::group_patch( $spec['columns'], $patch, $before, $top['declared'] ?? array() );
				$data     = $patch;
				FieldAccess::checkWrite( 'update', $collection, $data, $before, $viewer, $supplied, stored: true );
				$r = Access::evaluate( $rules['update'], $viewer, 'update', $patch, $spec['columns'], $collection );
				if ( false === $r || ( is_array( $r ) && ! in_array( serialize( $r ), $top['covers'], true ) ) ) {
					throw Access::deny( $viewer->user, "update $collection rows" );
				}
			}
		} catch ( HttpError $e ) {
			throw new Refused( $e );
		}
	}

	private static function group_patch( array $fields, array $patch, array $before, array $declared ): array {
		foreach ( $patch as $name => $value ) {
			if ( ( $fields[ $name ]['type'] ?? null ) !== 'group' || ! is_array( $value ) ) {
				continue;
			}
			if ( array_key_exists( $name, $declared ) && ! is_array( $declared[ $name ] ) ) {
				$patch[ $name ] = $declared[ $name ];
				continue;
			}
			$old            = is_array( $before[ $name ] ?? null ) ? $before[ $name ] : array();
			$sent           = is_array( $declared[ $name ] ?? null ) ? $declared[ $name ] : array();
			$children       = array_filter(
				$value,
				static fn ( $v, $key ) => array_key_exists( $key, $sent )
				|| ! \SpacePress\Js::sameJson( $v, $old[ $key ] ?? null ),
				ARRAY_FILTER_USE_BOTH
			);
			$patch[ $name ] = self::group_patch( $fields[ $name ]['fields'] ?? array(), $children, $old, $sent );
		}

		return $patch;
	}

	private static function formData( string $collection ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ( ! is_admin() && ! wp_doing_ajax() ) || get_current_user_id() === 0 ) {
			return array( null, array() );
		}
		$spec = Plugin::instance()?->schema->collection( $collection ) ?? array();
		$data = array();
		foreach ( is_array( $_POST['acf'] ?? null ) ? wp_unslash( $_POST['acf'] ) : array() as $key => $value ) {
			foreach ( $spec['columns'] ?? array() as $col => $def ) {
				if ( $key === $spec['wp']['fieldKeyPrefix'] . $col ) {
					$data[ (string) $col ] = Scf::fromScf( $def, $value, (string) $key );
				}
			}
		}
		foreach ( array(
			'post_title' => 'title',
			'content'    => 'content',
			'post_name'  => 'slug',
		) as $param => $designation ) {
			$col = $spec[ $designation ] ?? null;
			if ( null !== $col && isset( $_POST[ $param ] ) && ! ( '' === $_POST[ $param ] && CoreAccess::nativeHiddenFor( $collection, $col ) ) ) {
				$data[ $col ] = wp_unslash( $_POST[ $param ] );
			}
		}

		return array( array() === $data ? null : $data, array_map( 'strval', array_keys( $data ) ) );
	}

	private static function open( string $owner, string $collection, ?int $postId, ?array $before, ?array $declared, array $supplied ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$scope = self::scope( $owner, $collection, $postId, $before, $declared, $supplied, nested: false, transactional: true ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		Plugin::instance()?->connection()->begin();
		self::$stack[] = $scope;
	}

	/**
	 * Push a scope that joined an already-open transaction and register commit/rollback guards with
	 * the transaction owner so an unfinished save (e.g. `wp_update_post(..., false, false)` that
	 * omits `wp_after_insert_post`) can never commit without reaching validation.
	 */
	private static function push_joined( Connection $connection, array $scope ): void {
		self::$stack[] = $scope;
		$scope_id      = $scope['id'];
		$connection->beforeCommit(
			static function () use ( $scope_id ): void {
				foreach ( self::$stack as $s ) {
					if ( $s['id'] === $scope_id ) {
						throw new \RuntimeException( 'Cannot commit: a joined editor save did not complete validation' );
					}
				}
			}
		);
		$connection->onRollback(
			static function () use ( $scope_id ): void {
				self::$stack = array_values(
					array_filter( self::$stack, static fn ( array $s ): bool => $s['id'] !== $scope_id )
				);
			}
		);
	}

	private static function scope( string $owner, string $collection, ?int $postId, ?array $before, ?array $declared, array $supplied, bool $nested = false, bool $transactional = true ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$plugin = Plugin::instance() ?? throw new \LogicException( 'No SpacePress app' );
		return $plugin->db()->current( fn (): array => self::scope_in_context( $owner, $collection, $postId, $before, $declared, $supplied, $nested, $transactional ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	private static function scope_in_context( string $owner, string $collection, ?int $postId, ?array $before, ?array $declared, array $supplied, bool $nested, bool $transactional ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$plugin = Plugin::instance() ?? throw new \LogicException( 'No SpacePress app' );
		$covers = array();
		$viewer = null === $before || get_current_user_id() === 0 ? null : CoreAccess::viewer();
		if ( null !== $viewer && null !== $postId ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$plugin->app();
			$rule = Access::collectionRules( $plugin->schema->collection( $collection ) )['update'];
			foreach ( null === $declared ? array( null ) : array( null, $declared ) as $data ) {
				$r = Access::evaluate( $rule, $viewer, 'update', $data, $plugin->schema->collection( $collection )['columns'], $collection );
				if ( is_array( $r ) && $plugin->db()->permits( $collection, 'update', $postId, $viewer, $data ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					$covers[] = serialize( $r );
				}
			}
		}

		return array(
			'id'            => ++self::$seq,
			'owner'         => $owner,
			'collection'    => $collection,
			'postId'        => $postId, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			'before'        => $before,
			'covers'        => $covers,
			'declared'      => $declared,
			'supplied'      => 'restore' === $owner ? array_keys( $plugin->schema->collection( $collection )['columns'] ) : array_values( array_unique( $supplied ) ),
			'checked'       => false,
			'claimed'       => 'core' === $owner,
			'nested'        => $nested,
			'transactional' => $transactional,
		);
	}

	private static function commit(): void {
		$scope = array_pop( self::$stack );
		if ( null === $scope || ! $scope['transactional'] ) {
			return;
		}
		$postId = $scope['postId'] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		try {
			Plugin::instance()?->connection()->commit();
		} catch ( \Throwable $e ) {
			self::forget( null === $postId ? array() : array( $postId ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			throw $e;
		}
	}

	private static function rollback(): void {
		$postIds     = array_values( array_filter( array_map( static fn ( array $s ): ?int => $s['postId'] ?? null, self::$stack ), static fn ( ?int $id ): bool => null !== $id ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		self::$stack = array();
		try {
			Plugin::instance()?->connection()->rollback();
		} finally {
			self::forget( $postIds ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
	}

	private static function forget( array $postIds ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		foreach ( array_unique( $postIds ) as $postId ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			clean_post_cache( $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
		CoreAccess::flush();
	}

	private static function top(): ?array {
		$n = count( self::$stack );

		return 0 === $n ? null : self::$stack[ $n - 1 ];
	}

	private static function owns( mixed $post ): bool {
		$top = self::top();
		$id  = $post instanceof \WP_Post ? $post->ID : (int) $post;

		return null !== $top && ! self::busy() && $top['postId'] === $id;
	}

	private static function busy(): bool {
		return Plugin::instance()?->connection()->busy() ?? false;
	}
}
