<?php

declare(strict_types=1);

namespace SpacePress\Wp;

final class PostsController extends \WP_REST_Posts_Controller {

	private string $collection;
	private ?array $projectedPage = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	public function __construct( $post_type ) {
		parent::__construct( $post_type );
		$this->collection = CoreAccess::collection( $post_type ) ?? throw new \LogicException( "$post_type is not a SpacePress post type" );
		$this->meta       = new PostMeta( $post_type, $this->collection );
	}

	public function get_collection_params() {
		return parent::get_collection_params() + array(
			'where'   => array(
				'description' => 'A SpacePress filter, as JSON: `{"seats":{"gte":10}}`.',
				'type'        => 'string',
			),
			'orderBy' => array(
				'description' => 'SpacePress fields to sort by, comma-separated; `-field` sorts descending.',
				'type'        => 'string',
			),
			'with'    => array(
				'description' => 'Relations to attach under `with`: `author,comments` or a JSON object.',
				'type'        => 'string',
			),
		) + ( ( Plugin::instance()?->schema->collection( $this->collection )['localized'] ?? false )
			? array(
				'locale' => array(
					'description' => 'A SpacePress locale, or `*`: that locale\'s rows, else each translation group\'s fallback.',
					'type'        => 'string',
				),
			)
			: array() );
	}

	public function get_items_permissions_check( $request ) {
		return $this->read_request(
			$request,
			fn () => CoreAccess::readDenial( $this->collection, CoreAccess::viewer() )
			?? CoreAccess::queryDenial( $this->collection, $request, CoreAccess::viewer() )
			?? parent::get_items_permissions_check( $request )
		);
	}

	public function get_items( $request ) {
		$facade = Facade::dispatching();
		$batch = ( $facade || $request->has_param( '_fields' ) ) && $request->get_method() === 'GET'
			&& \SpacePress\Extensions::constraintReadsSafe() && ! \SpacePress\Locale\Module::localized( $this->collection );
		if ( ( ! $facade && ! $batch ) || ( $viewer = CoreAccess::viewer() ) === null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			return $this->read_request( $request, fn () => $this->read_items( $request ) );
		}
		$previous            = $this->projectedPage; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		$this->projectedPage = $batch ? array( // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			'request'    => $request,
			'ids'        => array(),
			'rows'       => array(),
			'generation' => -1,
		) : null;
		$prefetch            = function ( mixed $posts, mixed $query ) use ( $viewer, $facade ): mixed {
			if ( is_array( $posts ) && $query instanceof \WP_Query && $query->get( 'post_type' ) === $this->post_type ) {
				$ids = array_map( static fn ( $p ) => (int) ( $p instanceof \WP_Post ? $p->ID : $p ), $posts );
				if ( $facade ) {
					Facade::prefetch( $this->collection, $ids, $viewer );
				}
				if ( null !== $this->projectedPage && -1 === $this->projectedPage['generation'] && count( $ids ) > 1 && count( $ids ) <= 100 ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
					$this->projectedPage['ids'] = $ids; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				}
			}
			return $posts;
		};
		add_filter( 'the_posts', $prefetch, 10, 2 );
		try {
			return $this->read_request( $request, fn () => $this->read_items( $request ) );
		} finally {
			remove_filter( 'the_posts', $prefetch, 10 );
			$this->projectedPage = $previous; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
	}

	private function read_items( \WP_REST_Request $request ) {
		$viewer = CoreAccess::viewer() ?? throw new \LogicException( 'checked' );
		if ( ! \SpacePress\Extensions::constraintReadsSafe() ) {
			return $this->read_items_filtered( $request, $viewer );
		}
		$conn = Plugin::instance()?->connection() ?? throw new \LogicException( 'No SpacePress app' );
		try {
			$sp_query = SpacePressQuery::clauses( $this->collection, $request, $viewer, $conn->wpdb()->posts, searched: $searched );
		} catch ( \SpacePress\HttpError $e ) {
			return CoreAccess::error( $e );
		}
		$access_clauses = null;
		if ( null === $sp_query ) {
			$access_clauses = CoreAccess::postClauses( $this->collection, 'read', $viewer );
			if ( false === $access_clauses ) {
				return CoreAccess::error( \SpacePress\Access::deny( $viewer->user, "read {$this->collection}" ) );
			}
		}
		if ( null === $sp_query && null === $access_clauses ) {
			return SpacePressQuery::attach( $this->collection, $request, $viewer, parent::get_items( $request ) );
		}
		// Rows SpacePress's query selected already passed its read rule and draft visibility: core's own
		// status filter (published only, for most viewers) must not drop them again.
		// Only a `status` the caller sent counts: core's own default (`publish`) is not a request.
		$sent       = $request->get_query_params() + $request->get_body_params();
		$statuses   = null !== $sp_query && ! isset( $sent['status'] ) ? array( 'post_status' => array( 'publish', 'future', 'draft', 'pending', 'private' ) ) : array();
		$token      = SpacePressQuery::token();
		$query_fn   = static function ( array $args, mixed $req = null ) use ( $request, $statuses, $searched, $token ): array {
			if ( $req !== $request ) {
				return $args;
			}
			$args                    = $searched ? SpacePressQuery::coreArgs( $args ) : $args;
			$args['sp_clause_token'] = $token;

			return $statuses + $args;
		};
		$clauses_fn = static function ( array $clauses, \WP_Query $q ) use ( $token, $sp_query, $access_clauses, $conn ): array {
			if ( $q->get( 'sp_clause_token' ) !== $token ) {
				return $clauses;
			}
			if ( null !== $sp_query ) {
				$clauses = SpacePressQuery::applyPostClauses( $clauses, $sp_query, $conn );
			}
			if ( null !== $access_clauses ) {
				$clauses = SpacePressQuery::applyPostClauses( $clauses, $access_clauses, $conn );
			}

			return $clauses;
		};
		$mark_fn    = function ( mixed $posts, mixed $q ) use ( $token, $viewer ): mixed {
			if ( $q instanceof \WP_Query && $q->get( 'sp_clause_token' ) === $token && is_array( $posts ) && \SpacePress\Extensions::constraintReadsSafe() ) {
				$ids = array_values( array_filter( array_map( static fn ( $p ): int => (int) ( $p instanceof \WP_Post ? $p->ID : $p ), $posts ) ) );
				CoreAccess::readable( $this->collection, $ids, $viewer );
			}

			return $posts;
		};
		add_filter( "rest_{$this->post_type}_query", $query_fn, PHP_INT_MAX, 2 );
		add_filter( 'posts_clauses', $clauses_fn, PHP_INT_MAX, 2 );
		add_filter( 'the_posts', $mark_fn, 5, 2 );
		try {
			return SpacePressQuery::attach( $this->collection, $request, $viewer, parent::get_items( $request ) );
		} finally {
			remove_filter( "rest_{$this->post_type}_query", $query_fn, PHP_INT_MAX );
			remove_filter( 'posts_clauses', $clauses_fn, PHP_INT_MAX );
			remove_filter( 'the_posts', $mark_fn, 5 );
		}
	}

	private function read_items_filtered( \WP_REST_Request $request, \SpacePress\Viewer $viewer ) {
		try {
			$query = SpacePressQuery::keys( $this->collection, $request, $viewer, searched: $searched, force: true, has_sp_params: $has_sp_params );
		} catch ( \SpacePress\HttpError $e ) {
			return CoreAccess::error( $e );
		}
		$keys = CoreAccess::keys( $this->collection, 'read', $viewer );
		if ( false === $keys ) {
			return CoreAccess::error( \SpacePress\Access::deny( $viewer->user, "read {$this->collection}" ) );
		}
		$keys     = null === $keys ? null : array_map( 'intval', $keys );
		$keys     = null === $keys ? $query : array_values( array_intersect( $query ?? array(), $keys ) );
		$ordered  = $has_sp_params && null !== $request['orderBy'];
		$sent     = $request->get_query_params() + $request->get_body_params();
		$statuses = $has_sp_params && ! isset( $sent['status'] ) ? array( 'post_status' => array( 'publish', 'future', 'draft', 'pending', 'private' ) ) : array();
		$limit    = static function ( array $args, mixed $req = null ) use ( $request, $keys, $ordered, $statuses, $searched ): array {
			if ( $req !== $request ) {
				return $args;
			}
			$in   = ! empty( $args['post__in'] ) ? array_values( array_intersect( $keys, array_map( 'intval', (array) $args['post__in'] ) ) ) : $keys;
			$args = $searched ? SpacePressQuery::coreArgs( $args ) : $args;

			return array( 'post__in' => array() === $in ? array( 0 ) : $in ) + ( $ordered ? array( 'orderby' => 'post__in' ) : array() ) + $statuses + $args;
		};
		add_filter( "rest_{$this->post_type}_query", $limit, PHP_INT_MAX, 2 );
		try {
			return SpacePressQuery::attach( $this->collection, $request, $viewer, parent::get_items( $request ) );
		} finally {
			remove_filter( "rest_{$this->post_type}_query", $limit, PHP_INT_MAX );
		}
	}

	public function get_item_permissions_check( $request ) {
		return $this->read_request( $request, fn () => $this->read_item_permissions( $request ) );
	}

	private function read_item_permissions( \WP_REST_Request $request ) {
		$viewer  = CoreAccess::viewer();
		$post_id = is_numeric( $request['id'] ) && (int) $request['id'] > 0 ? (int) $request['id'] : null;
		if ( ( $denied = CoreAccess::readDenial( $this->collection, $viewer, $post_id ) ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			return $denied;
		}
		$post = $this->get_post( $request['id'] );
		if ( $post instanceof \WP_Post && 'trash' === $post->post_status && Facade::dispatching() ) {
			return new \WP_Error( 'rest_post_invalid_id', __( 'Invalid post ID.' ), array( 'status' => 404 ) );
		}
		if ( $post instanceof \WP_Post && ! empty( $request->get_query_params()['password'] ) ) {
			$native = parent::get_item_permissions_check( $request );
			if ( is_wp_error( $native ) && $native->get_error_code() === 'rest_post_incorrect_password' ) {
				$readable = $this->read_request(
					$request,
					fn () => CoreAccess::covers( $this->collection, 'read', $post->ID, $viewer ),
					$post->post_password,
				);
				if ( $readable ) {
					return $native;
				}
			}
		}
		if ( $post instanceof \WP_Post && 'auto-draft' !== $post->post_status && 'trash' !== $post->post_status
			&& ! CoreAccess::covers( $this->collection, 'read', $post->ID, $viewer ) ) {
			return new \WP_Error( 'rest_post_invalid_id', __( 'Invalid post ID.' ), array( 'status' => 404 ) );
		}

		return parent::get_item_permissions_check( $request );
	}

	public function get_item( $request ) {
		return $this->read_request(
			$request,
			function () use ( $request ) {
				$viewer = CoreAccess::viewer();

				return null === $viewer ? parent::get_item( $request ) : SpacePressQuery::attach( $this->collection, $request, $viewer, parent::get_item( $request ) );
			}
		);
	}

	private function read_request( \WP_REST_Request $request, callable $read, ?string $password_proof = null ): mixed {
		$password = $password_proof ?? $request['password'];
		$viewer   = CoreAccess::viewer();
		$store    = Plugin::instance()?->db()->store();
		if ( null === $viewer || ! $store instanceof CompositeStore ) {
			return $read();
		}
		$password = in_array( $request->get_method(), array( 'GET', 'HEAD' ), true ) && is_string( $password ) && '' !== $password ? $password : null;

		return $store->posts->withReadPassword( $this->collection, $viewer, $password, $read );
	}

	public function check_read_permission( $post ) {
		return parent::check_read_permission( $post ) && current_user_can( 'read_post', $post->ID );
	}

	/**
	 * The API reshapes each item into SpacePress's row and never reads core's `_links` (HAL links; for a
	 * post, one revisions query per item). Its own dispatches leave them out; core's clients keep them.
	 */
	public function get_fields_for_response( $request ) {
		$fields = parent::get_fields_for_response( $request );

		return Facade::dispatching() ? array_values( array_diff( $fields, array( '_links' ) ) ) : $fields;
	}

	private function stored_row( int $id, \WP_REST_Request $request ): ?array {
		$db = Plugin::instance()?->db();
		if ( null !== $this->projectedPage && $this->projectedPage['request'] === $request ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			$page = &$this->projectedPage; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			if ( $page['generation'] !== CoreAccess::generation() ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				$page['rows'] = array();
			}
			if ( array() !== $page['ids'] && in_array( $id, $page['ids'], true ) ) {
				$ids                = $page['ids'];
				$page['ids']        = array();
				$page['generation'] = CoreAccess::generation();
				$page['rows']       = $db?->editorRows( $this->collection, $ids ) ?? array();
			}
			if ( $page['generation'] === CoreAccess::generation() && isset( $page['rows'][ $id ] ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				return $page['rows'][ $id ];
			}
		}
		return $db?->editorRow( $this->collection, $id );
	}

	public function prepare_item_for_response( $item, $request ) {
		$stored   = $this->stored_row( (int) $item->ID, $request );
		$response = $this->meta instanceof PostMeta ? $this->meta->with( (int) $item->ID, $stored, fn () => parent::prepare_item_for_response( $item, $request ) )
			: parent::prepare_item_for_response( $item, $request );
		if ( Facade::dispatching() && $response instanceof \WP_REST_Response && is_array( $data = $response->get_data() ) && ( $viewer = CoreAccess::viewer() ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			$data[ Kinds::ROW ] = Facade::spRow( $this->collection, (int) $item->ID, $viewer );
			$response->set_data( $data );
		}

		return CoreAccess::strip( $response, $this->collection, $stored, CoreAccess::viewer() );
	}

	/**
	 * An update rule that is a function may refuse without data and allow this request's data: core's
	 * `edit_post` (which also guards revisions and wp-admin) stays the strict answer, and only this
	 * update is admitted when the rule, given the data it declares, may allow it. EditorSave then
	 * authorizes what was actually saved, against the row as it was.
	 */
	public function update_item_permissions_check( $request ) {
		$allowed = parent::update_item_permissions_check( $request );
		if ( ! is_wp_error( $allowed ) || $allowed->get_error_code() !== 'rest_cannot_edit'
			|| ( Plugin::instance()?->schema->collection( $this->collection )['native'] ?? false ) ) {
			return $allowed;
		}
		$post   = $this->get_post( $request['id'] );
		$viewer = CoreAccess::viewer();
		if ( ! $post instanceof \WP_Post || null === $viewer || null === $viewer->user || ! in_array( $post->post_status, array( 'publish', 'future', 'draft', 'pending', 'private' ), true )
			|| ! CoreAccess::mayUpdateWith( $this->collection, $post->ID, CoreAccess::incoming( $this->collection, $request )[0], $viewer ) ) {
			return $allowed;
		}

		return true;
	}

	public function create_item( $request ) {
		$localized = (bool) ( Plugin::instance()?->schema->collection( $this->collection )['localized'] ?? false );
		if ( Facade::dispatching() || ( $localized && ( $request->has_param( 'locale' ) || $request->has_param( 'translationOf' ) ) ) ) {
			return $this->sp_write( $request, null );
		}

		return EditorSave::rest( $this->collection, null, $request, fn () => $this->save( $request, fn () => parent::create_item( $request ) ) );
	}

	private function sp_write( \WP_REST_Request $request, ?int $id ): mixed {
		$plugin = Plugin::instance() ?? throw new \LogicException( 'No SpacePress app' );
		$spec   = $plugin->schema->collection( $this->collection );
		$data   = array();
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
		$sent = $request->get_json_params() ?? $request->get_body_params();
		if ( is_string( $status = $sent['status'] ?? null ) ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			$data['status'] = array(
				'publish' => 'published',
				'future'  => 'scheduled',
			)[ $status ] ?? $status;
		}
		if ( array_key_exists( 'date_gmt', (array) $sent ) ) {
			$date                = $sent['date_gmt'];
			$data['publishedAt'] = is_string( $date ) && '' !== $date ? substr( $date, 0, 19 ) . '.000Z' : null;
		}
		$meta = PostMeta::input( $request );
		if ( is_array( $meta ) ) {
			$data += array_intersect_key( $meta, PostMeta::fields( $spec ) );
		}
		$body = (string) $request->get_body();
		try {
			$decoded = trim( $body ) === '' ? null : \SpacePress\Seam::container( \SpacePress\Js::decodeJson( $body ) );
		} catch ( \JsonException ) {
			$decoded = null;
		}
		$extra = is_array( $decoded ) ? \SpacePress\Seam::container( $decoded['spacepress'] ?? null ) : null;
		$data += is_array( $extra ) ? $extra : array();
		foreach ( array( 'locale', 'translationOf' ) as $param ) {
			if ( array_key_exists( $param, (array) $sent ) ) {
				$data[ $param ] = $sent[ $param ];
			}
		}
		try {
			$viewer = CoreAccess::viewer() ?? throw new \SpacePress\HttpError( 403, 'suspended', 'This account is suspended' );
			$db     = $plugin->db();
			$pk     = $spec['primaryKey'];
			$row    = $db->transaction(
				function () use ( $db, $viewer, $data, $id, $pk, $request ) {
					$previous = $db->actor();
					$db->setActor( $viewer->user );
					try {
						$row = null === $id
						? $db->insert( $this->collection, $data, true, $viewer )[0]
						: ( $db->update( $this->collection, $data, array( $pk => $id ), true, $viewer )[0] ?? throw \SpacePress\HttpError::notFound( "No {$this->collection} row with $pk $id" ) );
					} finally {
						$db->setActor( $previous );
					}
					// The rest of core's create_item/update_item after its save, in the same transaction:
					// `rest_insert_{type}`, the registered REST fields, `rest_after_insert_{type}`. Other
					// plugins hooked there see the API's writes as they see core's.
					clean_post_cache( (int) $row[ $pk ] );
					$post = get_post( (int) $row[ $pk ] ) ?: throw new \LogicException( "Post {$row[$pk]} vanished" ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
					$this->core_fields( $post, $request );
					do_action( "rest_insert_{$this->post_type}", $post, $request, null === $id );
					$meta   = PostMeta::input( $request );
					$others = is_array( $meta ) ? array_diff_key( $meta, PostMeta::fields( Plugin::instance()?->schema->collection( $this->collection ) ?? array() ) ) : array();
					if ( array() !== $others && null !== $this->meta ) {
						$done = $this->meta->update_value( $others, $post->ID );
						if ( is_wp_error( $done ) ) {
							throw new \SpacePress\HttpError( (int) ( $done->get_error_data()['status'] ?? 400 ), 'invalid_input', $done->get_error_message() );
						}
					}
					$fields = $this->update_additional_fields_for_object( $post, $request );
					if ( is_wp_error( $fields ) ) {
						throw new \SpacePress\HttpError( (int) ( $fields->get_error_data()['status'] ?? 400 ), 'invalid_input', $fields->get_error_message() );
					}
					$post = get_post( (int) $row[ $pk ] );
					do_action( "rest_after_insert_{$this->post_type}", $post, $request, null === $id );

					return $row;
				}
			);
		} catch ( \SpacePress\HttpError | \SpacePress\JsError $e ) {
			$problem = \SpacePress\App::problem( $e );

			return CoreAccess::error( new \SpacePress\HttpError( $problem['status'], $problem['code'], $problem['detail'], $problem['pointer'] ?? null ) );
		}
		clean_post_cache( (int) $row[ $pk ] );
		$response = rest_ensure_response( $this->prepare_item_for_response( get_post( (int) $row[ $pk ] ), $request ) );
		$response->set_status( null === $id ? 201 : 200 );

		return $response;
	}

	private function core_fields( \WP_Post $post, \WP_REST_Request $request ): void {
		$postarr = array();
		if ( $request->has_param( 'author' ) && (int) $request['author'] !== (int) $post->post_author ) {
			$type = get_post_type_object( $this->post_type );
			if ( (int) $request['author'] !== get_current_user_id() && ! current_user_can( $type->cap->edit_others_posts ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				throw new \SpacePress\HttpError( 403, 'forbidden', 'You may not set another author', '/author' );
			}
			$postarr['post_author'] = (int) $request['author'];
		}
		if ( $request->has_param( 'menu_order' ) ) {
			$postarr['menu_order'] = (int) $request['menu_order'];
		}
		if ( array() !== $postarr ) {
			$done = wp_update_post( array( 'ID' => $post->ID ) + $postarr, true );
			if ( is_wp_error( $done ) ) {
				throw new \SpacePress\HttpError( 400, 'invalid_input', $done->get_error_message() );
			}
		}
		if ( $request->has_param( 'featured_media' ) ) {
			0 !== (int) $request['featured_media'] ? set_post_thumbnail( $post->ID, (int) $request['featured_media'] ) : delete_post_thumbnail( $post->ID );
		}
		if ( $request->has_param( 'template' ) ) {
			$this->handle_template( $request['template'], $post->ID, true );
		}
		foreach ( wp_list_filter( get_object_taxonomies( $this->post_type, 'objects' ), array( 'show_in_rest' => true ) ) as $taxonomy ) {
			$base = ! empty( $taxonomy->rest_base ) ? $taxonomy->rest_base : $taxonomy->name;
			if ( ! isset( $request[ $base ] ) ) {
				continue;
			}
			$terms = wp_set_object_terms( $post->ID, $request[ $base ], $taxonomy->name );
			if ( is_wp_error( $terms ) ) {
				throw new \SpacePress\HttpError( 400, 'invalid_input', $terms->get_error_message() );
			}
		}
	}

	public function delete_item_permissions_check( $request ) {
		$post = $this->get_post( $request['id'] );
		if ( is_wp_error( $post ) ) {
			return $post;
		}
		$plugin  = Plugin::instance();
		$spec    = $plugin?->schema->hasCollection( $this->collection ) ? $plugin->schema->collection( $this->collection ) : null;
		$forcing = ! empty( $request['force'] ) || 'trash' === $post->post_status;
		if ( null !== $spec && ( $spec['softDelete'] ?? false ) && $forcing && ! Facade::dispatching() ) {
			$viewer  = CoreAccess::viewer();
			$store   = $plugin->db()->store();
			$check   = fn (): bool => null !== $viewer && $plugin->db()->permits( $this->collection, 'purge', $post->ID, $viewer );
			$allowed = $store instanceof CompositeStore ? $store->posts->withTrash( $check ) : $check();
			if ( ! $allowed ) {
				return CoreAccess::error( \SpacePress\Access::deny( $viewer?->user, "purge {$this->collection} rows" ) );
			}
		}

		return parent::delete_item_permissions_check( $request );
	}

	public function delete_item( $request ) {
		if ( Plugin::instance()?->connection()->inTransaction() ) {
			return parent::delete_item( $request );
		}
		try {
			return parent::delete_item( $request );
		} catch ( \SpacePress\HttpError | \SpacePress\JsError $e ) {
			$problem = \SpacePress\App::problem( $e );

			return CoreAccess::error( new \SpacePress\HttpError( $problem['status'], $problem['code'], $problem['detail'], $problem['pointer'] ?? null ) );
		}
	}

	public function update_item( $request ) {
		if ( Facade::dispatching() ) {
			$post = $this->get_post( $request['id'] );
			if ( ! $post instanceof \WP_Post ) {
				return $post;
			}

			return $this->sp_write( $request, $post->ID );
		}
		$post    = $this->get_post( $request['id'] );
		$post_id = $post instanceof \WP_Post ? $post->ID : null;

		return EditorSave::rest( $this->collection, $post_id, $request, fn () => $this->save( $request, fn () => parent::update_item( $request ) ) );
	}

	private function save( \WP_REST_Request $request, callable $save ): mixed {
		return $this->meta instanceof PostMeta ? $this->meta->saving( $request, $save ) : $save();
	}
}
