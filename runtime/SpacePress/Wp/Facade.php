<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\HttpError;
use SpacePress\Js;

final class Facade {

	public const NAMESPACE = 'spacepress/v1';
	public const PREFIX = '/wp-json/' . self::NAMESPACE;

	public static function apiNamespace(): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$ns = defined( 'SP_API_NAMESPACE' ) && is_string( SP_API_NAMESPACE ) && SP_API_NAMESPACE !== ''
			? SP_API_NAMESPACE
			: self::NAMESPACE;
		if ( function_exists( 'apply_filters' ) ) {
			$filtered = apply_filters( 'sp_api_namespace', $ns );
			if ( is_string( $filtered ) && '' !== $filtered ) {
				$ns = $filtered;
			}
		}

		return trim( $ns, '/' );
	}

	public static function url( string $path = '' ): string {
		return rest_url( self::apiNamespace() . $path );
	}

	public static function spRow( string $collection, int $id, \SpacePress\Viewer $viewer ): ?object { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$key = $collection . "\0" . ( $viewer->user['id'] ?? 0 ) . "\0" . ( $viewer->user['role'] ?? '' );
		if ( ! isset( self::$rows[ $key ] ) || ! array_key_exists( $id, self::$rows[ $key ] ) ) {
			self::prefetch( $collection, array( $id ), $viewer );
		}
		$row = self::$rows[ $key ][ $id ] ?? null;

		return null === $row ? null : (object) PostMeta::values( $collection, $row, array_map( 'strval', array_keys( $row ) ) );
	}

	private static array $rows = array();

	public static function prefetch( string $collection, array $ids, \SpacePress\Viewer $viewer ): void {
		$key     = $collection . "\0" . ( $viewer->user['id'] ?? 0 ) . "\0" . ( $viewer->user['role'] ?? '' );
		$missing = array_values( array_diff( array_map( 'intval', $ids ), array_keys( self::$rows[ $key ] ?? array() ) ) );
		if ( array() === $missing ) {
			return;
		}
		$db  = Plugin::instance()?->db() ?? throw new \LogicException( 'No SpacePress app' );
		$pk  = $db->schema()->collection( $collection )['primaryKey'];
		$all = \SpacePress\Locale\Module::localized( $collection ) ? array( 'locale' => '*' ) : array();
		try {
			$found = $db->findMany( $collection, array( 'where' => array( $pk => array( 'in' => $missing ) ) ) + $all, $viewer );
		} catch ( HttpError ) {
			$found = array();
		}
		$byId = array_column( $found, null, $pk ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		foreach ( $missing as $id ) {
			self::$rows[ $key ][ $id ] = $byId[ $id ] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
	}

	private const LIMIT     = 50;
	private const MAX_LIMIT = 100;

	public static function register( Plugin $plugin ): void {
		add_action(
			'rest_api_init',
			static function () use ( $plugin ): void {
				$handler = array(
					'methods'             => array( 'GET', 'POST', 'PUT', 'PATCH', 'DELETE' ),
					'callback'            => static fn ( \WP_REST_Request $request ): \WP_REST_Response => self::answer( $plugin, $request ),
					'permission_callback' => '__return_true',
				);
				$namespace = self::apiNamespace();
				register_rest_route( $namespace, '/(?P<path>.+)', $handler );
				rest_get_server()->register_route( $namespace, '/' . $namespace, array( $handler ), true );
			}
		);
		add_filter( 'request', array( self::class, 'decoded' ) );
		add_filter( 'rest_authentication_errors', array( self::class, 'authenticate' ), 1 );
		add_filter( 'rest_pre_serve_request', array( self::class, 'served' ), 100, 3 );
		add_filter(
			'rest_allowed_cors_headers',
			static fn ( array $headers, mixed $request = null ): array => $request instanceof \WP_REST_Request
			&& ( self::below( (string) $request->get_route() ) !== null || preg_match( '#^/wp-abilities/v1/abilities/.+/run/?$#', (string) $request->get_route() ) === 1 )
			? array_merge( $headers, array( 'Idempotency-Key', 'SpacePress-Signature', 'Last-Event-ID', 'If-None-Match' ) ) : $headers,
			10,
			2
		);
		add_filter(
			'rest_exposed_cors_headers',
			static fn ( array $headers, mixed $request = null ): array => $request instanceof \WP_REST_Request
			&& ( self::below( (string) $request->get_route() ) !== null || preg_match( '#^/wp-abilities/v1/abilities/.+/run/?$#', (string) $request->get_route() ) === 1 )
			? array_merge( $headers, array( SyncTransport::HEADER_REVISIONS, 'X-SpacePress-Live-Token', 'ETag' ) ) : $headers,
			10,
			2
		);
	}

	private static ?array $answer = null;

	private static ?string $serving = null;

	private static function answer( Plugin $plugin, \WP_REST_Request $request ): \WP_REST_Response {
		$path          = self::below( (string) $request->get_route() ) ?? '';
		self::$serving = $path;
		try {
			if ( $plugin->unavailable() !== null ) {
				throw new HttpError( 503, 'unavailable', Plugin::UNAVAILABLE );
			}
			$sent         = implode( '/', array_map( 'rawurlencode', explode( '/', $path ) ) );
			self::$answer = self::route( $plugin, $request->get_method(), $sent, self::query(), $request->get_body() );
		} catch ( HttpError | \SpacePress\JsError $e ) {
			self::$answer = self::problem_answer( \SpacePress\App::problem( $e ) );
		}

		return new \WP_REST_Response( array(), self::$answer[0] );
	}

	public static function served( mixed $served, mixed $result, mixed $request ): mixed {
		if ( $served || ! $request instanceof \WP_REST_Request || ( $path = self::below( (string) $request->get_route() ) ) === null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			return $served;
		}
		if ( function_exists( 'batcache_cancel' ) ) {
			batcache_cancel();
		}
		$answer       = self::$answer;
		self::$answer = null;
		if ( null === $answer ) {
			if ( ! $result instanceof \WP_REST_Response || ! $result->is_error() ) {
				return $served;
			}
			$error   = $result->as_error();
			$problem = \SpacePress\App::problem( self::from_wp_error( $error, $result->get_status() ) );
			$form    = self::formAction( $request->get_method(), $path );
			$answer  = null !== $form ? \SpacePress\Render\Forms::redirect( $form, $request->get_body(), null, $problem ) : self::problem_answer( $problem );
			// Core refused an expired REST nonce: the problem keeps core's reason, so a page's client
			// can get a new nonce and send the request again.
			if ( null === $form && $error->get_error_code() === 'rest_cookie_invalid_nonce' ) {
				$answer[1]['SpacePress-Reason'] = 'rest_cookie_invalid_nonce';
			}
		}
		[$status, $headers, $body] = $answer;
		status_header( $status );
		foreach ( $headers as $name => $value ) {
			header( $name . ': ' . $value, true );
		}
		if ( $request->get_method() !== 'HEAD' ) {
			\SpacePress\Response::emit( $body );
		}

		return true;
	}

	private static function problem_answer( array $problem ): array {
		$retry = 503 === $problem['status'] ? array( 'Retry-After' => '5' ) : array();

		return array( $problem['status'], array( 'Content-Type' => 'application/problem+json' ) + $retry + self::PRIVATE, (string) Js::jsonStringify( $problem ) );
	}

	public static function route( Plugin $plugin, string $method, string $path, array $query, string $body ): array {
		$mutating = in_array( $method, array( 'POST', 'PUT', 'PATCH', 'DELETE' ), true );
		if ( $mutating ) {
			\SpacePress\Live\Versions::reset_request_bumps();
		}
		$response = self::route_dispatch( $plugin, $method, $path, $query, $body );
		if ( $mutating && $response[0] >= 200 && $response[0] < 300 && ! isset( $response[1][ SyncTransport::HEADER_REVISIONS ] ) ) {
			$bumped = SyncTransport::viewer_bumps_header( $plugin->app()->db, CoreAccess::viewer() );
			if ( null !== $bumped ) {
				$response[1][ SyncTransport::HEADER_REVISIONS ] = $bumped;
			}
		}

		return $response;
	}

	private static function route_dispatch( Plugin $plugin, string $method, string $path, array $query, string $body ): array {
		$segments = array_map( 'rawurldecode', array_values( array_filter( explode( '/', $path ), static fn ( $s ) => '' !== $s ) ) );
		$kinds    = Kinds::all( $plugin );
		$name     = $segments[0] ?? null;

		if ( null === $name ) {
			\SpacePress\App::allow( $method, array( 'GET', 'HEAD' ) );

			$plugin->app();

			return self::json( 200, array( 'data' => Kinds::describe( $plugin ) ) );
		}
		if ( 'me' === $name && count( $segments ) === 1 ) {
			\SpacePress\App::allow( $method, array( 'GET', 'HEAD' ) );
			$user = WpAuth::current();
			if ( null === $user ) {
				return self::json( 200, array( 'data' => null ) );
			}
			$row = Kinds::row( $kinds['users'], self::dispatch( 'GET', '/wp/v2/users/me', array( 'context' => 'edit' ) ) );

			return self::json( 200, array( 'data' => array_merge( is_array( $row ) ? $row : array(), $user ) ) );
		}
		if ( 'actions' === $name && count( $segments ) === 2 ) {
			return self::action( $plugin, $method, $segments[1], $query, $body );
		}
		if ( $name === \SpacePress\Live\Module::ROUTE && count( $segments ) === 1 ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			return \SpacePress\Live\Module::serve( $plugin, $method, $body );
		}
		if ( $name === \SpacePress\Live\Module::ROUTE && count( $segments ) === 2 && 'region' === $segments[1] ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			return \SpacePress\Live\Module::serve_region( $plugin, $method, $query );
		}
		if ( SyncTransport::ROUTE_SYNC === $name && count( $segments ) === 1 ) {
			return SyncTransport::serve_sync( $plugin, $method, $query, $body );
		}
		if ( SyncTransport::ROUTE_EVENTS === $name && count( $segments ) === 1 ) {
			return SyncTransport::serve_events( $plugin, $method, $query );
		}
		if ( isset( $plugin->schema->globals()[ $name ] ) && count( $segments ) === 1 ) {
			return self::global( $plugin, $method, $name, $body );
		}
		if ( \SpacePress\Extensions::routeHandler( $name ) !== null && ( 'media' !== $name || ( $segments[2] ?? null ) === 'file' ) ) {
			[$status, $headers, $out] = $plugin->app()->handle( $method, '/' . implode( '/', array_map( 'rawurlencode', $segments ) ), $query, $body, self::headers(), $_FILES, $_POST );
			$cached                   = array_filter( array_keys( $headers ), static fn ( $h ) => strtolower( (string) $h ) === 'cache-control' ) !== array();

			return array( $status, $cached ? $headers : $headers + self::PRIVATE, $out );
		}
		if ( 'settings' === $name && count( $segments ) === 1 && ! isset( $kinds['settings'] ) ) {
			return self::settings( $method, $body );
		}
		if ( 'page-fragments' === $name && count( $segments ) === 1 && ! isset( $kinds[ $name ] ) && has_filter( 'sp_public_page_fragments' ) ) {
			return self::page_fragments( $method, $query );
		}
		$kind = $kinds[ $name ] ?? throw HttpError::notFound( "Unknown kind '$name'" );
		if ( 'menus' === $kind['type'] ) {
			$details = $query['details'] ?? '';

			return self::menus( $method, $segments, '1' === $details );
		}
		$base = $kind['route'];
		if ( count( $segments ) === 1 ) {
			\SpacePress\App::allow( $method, array( 'GET', 'HEAD', 'POST' ) );
			if ( 'POST' === $method && 'media' === $kind['type'] ) {
				return self::json( 201, array( 'data' => Kinds::row( $kind, self::upload( $base ) ) ) );
			}
			self::gate( $kind, 'POST' === $method ? 'create' : 'list' );
			if ( 'POST' === $method && 'comments' === $kind['type'] && \SpacePress\Render\Forms::posted() ) {
				return self::form_submit(
					$body,
					'comments',
					static function () use ( $kind, $base, $body ): mixed {
						$fields = array(
							'on'      => array( 'type' => 'integer' ),
							'parent'  => array( 'type' => 'integer' ),
							'content' => array( 'type' => 'text' ),
						);
						$input  = self::body( \SpacePress\Render\Forms::decode( $fields, $body ) );
						$row    = Kinds::row( $kind, self::dispatch( 'POST', $base, self::context( $kind ), Kinds::input( $kind, $input, create: true ), 201 ) );

						return array(
							'id'     => $row['id'] ?? null,
							'status' => $row['status'] ?? null,
						);
					}
				);
			}
			if ( 'POST' === $method ) {
				$row = self::dispatch( 'POST', $base, self::context( $kind ), Kinds::input( $kind, self::body( $body ), create: true ), 201 );

				return self::json( 201, array( 'data' => self::rev( $kind, Kinds::row( $kind, $row ) ) ) );
			}

			return self::list( $kind, $query );
		}
		if ( in_array( $kind['type'], array( 'post', 'table' ), true ) && ( $segments[2] ?? null ) === 'revisions' && count( $segments ) <= 5 ) {
			self::gate( $kind, 'update' );

			return self::revisions( $kind, $method, self::id( $kind, $segments[1] ), array_slice( $segments, 3 ), $query, $body );
		}
		if ( 'post' === $kind['type'] && ( $segments[2] ?? null ) === 'staged' && count( $segments ) <= 4 ) {
			self::gate( $kind, 'update' );
			[$status, $data] = Staged::route( (string) $kind['name'], self::id( $kind, $segments[1] ), $method, array_slice( $segments, 3 ), $query, self::body( $body ) );

			return self::json( $status, array( 'data' => $data ) );
		}
		if ( Kinds::first( $kind ) && count( $segments ) === 3 && in_array( $segments[2], array( 'restore', 'purge' ), true ) ) {
			$id = self::id( $kind, $segments[1] );
			$op = $segments[2];
			\SpacePress\App::allow( $method, 'restore' === $op ? array( 'POST' ) : array( 'DELETE' ) );
			self::gate( $kind, 'delete' );
			$viewer = CoreAccess::viewer() ?? throw new HttpError( 403, 'suspended', 'This account is suspended' );
			$db     = $plugin->db();
			$pk     = $kind['spec']['primaryKey'];
			$row    = $db->transaction(
				static function () use ( $db, $viewer, $kind, $pk, $id, $op ): ?array {
					$previous = $db->actor();
					$db->setActor( $viewer->user );
					try {
						return 'restore' === $op
						? ( $db->restore( (string) $kind['name'], array( $pk => $id ), true, $viewer )[0] ?? null )
						: ( $db->purge( (string) $kind['name'], array( $pk => $id ), true, $viewer )[0] ?? null );
					} finally {
						$db->setActor( $previous );
					}
				}
			) ?? throw HttpError::notFound( "No {$kind['name']} row with id $id" );

			return self::json( 200, array( 'data' => self::rev( $kind, PostMeta::values( (string) $kind['name'], $row, array_map( 'strval', array_keys( $row ) ) ) ) ) );
		}
		if ( count( $segments ) !== 2 ) {
			throw HttpError::notFound( "No route for $path" );
		}
		$id = self::id( $kind, $segments[1] );
		\SpacePress\App::allow( $method, array( 'GET', 'HEAD', 'PATCH', 'DELETE' ) );
		self::gate(
			$kind,
			array(
				'PATCH'  => 'update',
				'DELETE' => 'delete',
			)[ $method ] ?? 'get'
		);
		$item = "$base/" . rawurlencode( (string) $id );
		if ( 'PATCH' === $method ) {
			[$patch, $rev, $takeover] = in_array( $kind['type'], array( 'post', 'table' ), true ) ? Rev::split( self::body( $body ) ) : array( self::body( $body ), null, false );
			$row                      = Rev::guarded(
				(string) $kind['name'],
				$id,
				$rev,
				$takeover,
				CoreAccess::viewer(),
				fn () => self::outside( $kind, 'update', $id, fn () => self::dispatch( 'POST', $item, self::context( $kind ), Kinds::input( $kind, $patch ) ), $patch ),
				$patch
			);

			return self::json( 200, array( 'data' => self::rev( $kind, Kinds::row( $kind, $row ) ) ) );
		}
		if ( 'DELETE' === $method ) {
			if ( Kinds::first( $kind ) && ( $kind['spec']['softDelete'] ?? false ) ) {
				$viewer = CoreAccess::viewer() ?? throw new HttpError( 403, 'suspended', 'This account is suspended' );
				$db     = $plugin->db();
				$pk     = $kind['spec']['primaryKey'];
				$row    = Rev::guarded(
					(string) $kind['name'],
					$id,
					$query[ Rev::FIELD ] ?? null,
					( $query[ Rev::TAKEOVER ] ?? '' ) === '1',
					$viewer,
					static fn () => $db->transaction(
						static function () use ( $db, $viewer, $kind, $pk, $id ): array {
						$previous = $db->actor();
						$db->setActor( $viewer->user );
						try {
							return $db->delete( (string) $kind['name'], array( $pk => $id ), true, $viewer )[0]
								?? throw HttpError::notFound( "No {$kind['name']} row with id $id" );
						} finally {
							$db->setActor( $previous );
						}
						}
					)
				);

				return self::json( 200, array( 'data' => PostMeta::values( (string) $kind['name'], $row, array_map( 'strval', array_keys( $row ) ) ) ) );
			}
			// Non-soft-deletable delete is permanent: core trashes posts without `force`, and refuses users without it.
			$params = match ( $kind['type'] ) {
				'post', 'wp-post', 'comments', 'media', 'term' => array( 'force' => true ),
				'users' => array(
					'force'    => true,
					'reassign' => false,
				),
				default => array(),
			};
			if ( 'media' === $kind['type'] ) {
				// The answer is the row as it was; core's own rendering of the deleted attachment
				// (its description) would read the file, which a delete never needs.
				$before = Kinds::row( $kind, self::dispatch( 'GET', $item, self::context( $kind ) ) );
				self::dispatch( 'DELETE', $item, $params + array( '_fields' => 'deleted' ) );

				return self::json( 200, array( 'data' => $before ) );
			}
			$out = Rev::guarded(
				(string) $kind['name'],
				$id,
				$query[ Rev::FIELD ] ?? null,
				( $query[ Rev::TAKEOVER ] ?? '' ) === '1',
				CoreAccess::viewer(),
				fn () => self::outside( $kind, 'delete', $id, fn () => self::dispatch( 'DELETE', $item, $params ) )
			);

			return self::json( 200, array( 'data' => Kinds::row( $kind, $out['previous'] ?? $out ) ) );
		}
		if ( 'post' === $kind['type'] && isset( $query['locale'] ) && '*' !== $query['locale'] ) {
			$member = self::dispatch(
				'GET',
				$base,
				array(
					'where'   => (string) Js::jsonStringify( array( $kind['spec']['primaryKey'] => $id ) ),
					'locale'  => $query['locale'],
					'_fields' => 'id',
				)
			);
			$item   = "$base/" . rawurlencode( (string) ( $member[0]['id'] ?? throw HttpError::notFound( "No {$kind['name']} row with id $id" ) ) );
		}
		$row = self::dispatch( 'GET', $item, self::context( $kind ) + array_intersect_key( $query, Kinds::first( $kind ) ? array( 'with' => true ) : array( 'password' => true ) ) );
		if ( Kinds::first( $kind ) && Kinds::row( $kind, $row ) === null ) {
			throw HttpError::notFound( "No {$kind['name']} row with id $id" );
		}
		if ( ( $query['format'] ?? null ) === 'md' ) {
			$markdown = Kinds::markdown( $kind, $row ) ?? throw HttpError::notFound( "{$kind['name']} has no Markdown form" );

			return array(
				200,
				array(
					'Content-Type'           => MarkdownTwins::CONTENT_TYPE,
					'X-Content-Type-Options' => 'nosniff',
				) + self::PRIVATE,
				$markdown,
			);
		}

		return self::json( 200, array( 'data' => self::rev( $kind, Kinds::row( $kind, $row ) ) ) );
	}

	private static function page_fragments( string $method, array $query ): array {
		\SpacePress\App::allow( $method, array( 'GET', 'HEAD' ) );
		if ( is_user_logged_in() ) {
			throw new HttpError( 403, 'forbidden', 'Request public page fragments anonymously' );
		}
		$context = array_intersect_key( $query, array_flip( array( 'path', 'kind', 'pageType', 'collection', 'id', 'slug' ) ) );
		foreach ( $context as $field => $value ) {
			if ( ! is_string( $value ) || strlen( $value ) > ( 'path' === $field ? 2048 : 255 ) || preg_match( '/[\x00-\x1f\x7f]/', $value ) ) {
				throw HttpError::invalidQuery( 'Invalid page context', '/' . $field );
			}
		}
		$path = $context['path'] ?? '/';
		if ( ! str_starts_with( $path, '/' ) || str_starts_with( $path, '//' ) || false !== strpbrk( $path, '?#\\' ) ) {
			throw HttpError::invalidQuery( 'Expected a root-relative URL path', '/path' );
		}
		$context['path'] = $path;
		$slots           = array(
			'head'      => '',
			'bodyStart' => '',
			'bodyEnd'   => '',
		);
		$fragments = apply_filters( 'sp_public_page_fragments', $slots, $context );
		foreach ( $slots as $name => $_empty ) {
			if ( ! is_array( $fragments ) || ! is_string( $fragments[ $name ] ?? null ) ) {
				throw new HttpError( 500, 'invalid_fragments', 'Page fragments must contain HTML strings for each placement' );
			}
			$slots[ $name ] = $fragments[ $name ];
		}

		return self::json( 200, array( 'data' => $slots ) );
	}

	private static function paging( array $query ): array {
		$limit = isset( $query['limit'] ) ? (int) $query['limit'] : self::LIMIT;
		if ( $limit < 1 || (string) $limit !== (string) ( $query['limit'] ?? $limit ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			throw HttpError::invalidQuery( 'limit must be a positive integer', '/limit' );
		}
		$offset = 0;
		if ( isset( $query['offset'] ) ) {
			if ( ! preg_match( '/^\d{1,9}$/D', (string) $query['offset'] ) ) {
				throw HttpError::invalidQuery( 'offset must be a non-negative integer', '/offset' );
			}
			$offset = (int) $query['offset'];
		}
		if ( isset( $query['cursor'] ) ) {
			$decoded = json_decode( (string) base64_decode( strtr( (string) $query['cursor'], '-_', '+/' ), true ), true );
			if ( ! is_array( $decoded ) || ! is_int( $decoded['offset'] ?? null ) || $decoded['offset'] < 1 ) {
				throw HttpError::invalidQuery( 'cursor is not one this API issued', '/cursor' );
			}
			$offset = $decoded['offset'];
		}

		return array( min( $limit, self::MAX_LIMIT ), $offset );
	}

	private static function cursor( int $next, int $total ): ?string {
		return $next < $total ? rtrim( strtr( base64_encode( (string) json_encode( array( 'offset' => $next ) ) ), '+/', '-_' ), '=' ) : null;
	}

	private static function list( array $kind, array $query ): array {
		[$limit, $offset] = self::paging( $query );
		$paging           = array( 'per_page' => $limit ) + ( $offset > 0 ? array( 'offset' => $offset ) : array() );
		if ( Kinds::first( $kind ) ) {
			$params = array_intersect_key( $query, array_flip( array( 'where', 'orderBy', 'with', 'search', 'locale', 'deleted' ) ) )
				+ array( 'where' => '{}' ) + $paging + self::context( $kind );
			if ( 'post' === $kind['type'] && isset( $query['deleted'] ) && 'exclude' !== $query['deleted'] ) {
				// Soft-deleted post reads go straight through SpacePress's pipeline (core's WP_Query hides trash).
				$plugin = Plugin::instance() ?? throw new \LogicException( 'No SpacePress app' );
				$viewer = CoreAccess::viewer() ?? throw new HttpError( 403, 'suspended', 'This account is suspended' );
				$db     = $plugin->db();
				$opts   = \SpacePress\App::listOptions( array_intersect_key( $query, array_flip( array( 'where', 'orderBy', 'with', 'search', 'locale', 'deleted' ) ) ) );
				$read   = static function () use ( $db, $kind, $opts, $viewer, $limit, $offset ): array {
					$total = $db->count(
						(string) $kind['name'],
						$opts['where'] ?? null,
						$viewer,
						array_intersect_key(
							$opts,
							array(
								'locale'  => true,
								'search'  => true,
								'deleted' => true,
							)
						)
					);
					$rows  = $db->findMany(
						(string) $kind['name'],
						array(
							'limit'  => $limit,
							'offset' => $offset,
						) + $opts,
						$viewer
					);
					$rows  = array_map( static fn ( array $r ) => PostMeta::values( (string) $kind['name'], $r, array_map( 'strval', array_keys( $r ) ) ), $rows );
					$rows  = Rev::attachAll( (string) $kind['name'], $rows );

					return array( $total, $rows );
				};

				[$total, $rows] = Rev::enabled( $kind['spec'] ) ? $db->snapshot( $read ) : $read();

				return self::json(
					200,
					array(
						'data'   => $rows,
						'cursor' => self::cursor( $offset + $limit, $total ),
						'total'  => $total,
					)
				);
			}
			if ( isset( $query['status'] ) ) {
				$where           = Js::decodeJson( (string) $params['where'] );
				$params['where'] = (string) Js::jsonStringify( array( 'AND' => array( $where, array( 'status' => (string) $query['status'] ) ) ) );
			}
		} else {
			$params = array_diff_key(
				$query,
				array(
					'limit'    => 1,
					'offset'   => 1,
					'cursor'   => 1,
					'format'   => 1,
					'per_page' => 1,
					'page'     => 1,
					'context'  => 1,
				)
			)
				+ $paging + self::context( $kind );
		}
		$response = self::run( self::request( 'GET', $kind['route'], $params ) );
		$rows     = self::unwrap( $response );
		$total    = $response->get_headers()['X-WP-Total'] ?? null;
		$cursor   = self::cursor( $offset + $limit, (int) $total );

		$rows = array_values( array_filter( Kinds::rows( $kind, $rows ), static fn ( $r ) => null !== $r ) );
		$rows = in_array( $kind['type'], array( 'post', 'table' ), true ) ? Rev::attachAll( (string) $kind['name'], $rows ) : $rows;

		return self::json(
			200,
			array(
				'data'   => $rows,
				'cursor' => $cursor,
			)
			+ ( null !== $total && 'users' !== $kind['type'] ? array( 'total' => (int) $total ) : array() )
		);
	}

	private static function action( Plugin $plugin, string $method, string $name, array $query, string $body ): array {
		$action = $plugin->schema->actions()[ $name ] ?? throw HttpError::notFound( "Unknown action '$name'" );
		if ( ( $action['signature'] ?? null ) !== null ) {
			\SpacePress\App::allow( $method, array( 'POST' ) );

			return $plugin->app()->handle( 'POST', '/actions/' . rawurlencode( $name ), array(), $body, self::headers() );
		}
		\SpacePress\App::allow( $method, ( $action['readonly'] ?? false ) ? array( 'GET', 'HEAD', 'POST' ) : array( 'POST' ) );
		if ( 'POST' === $method && \SpacePress\Render\Forms::posted() ) {
			return self::form( $plugin, $action, $name, $body );
		}
		// No arguments is the empty object, not the empty list an empty PHP array encodes as.
		$given = 'POST' === $method ? array() : self::query_input( $query );
		$input = 'POST' === $method ? $body : ( array() === $given ? '{}' : (string) Js::jsonStringify( $given ) );

		self::$passed             = array();
		[$status, $headers, $out] = self::json( 200, array( 'data' => self::ability( $plugin, Abilities\Register::kebab( $name ), $input, "Unknown action '$name'" ) ) );

		return array( $status, self::$passed + $headers, $out );
	}

	private static function form( Plugin $plugin, array $action, string $name, string $body ): array {
		return self::form_submit(
			$body,
			$name,
			static function () use ( $plugin, $action, $name, $body ): mixed {
				$input        = \SpacePress\Render\Forms::decode( (array) ( $action['input'] ?? array() ), $body );
				self::$passed = array();

				return self::ability( $plugin, Abilities\Register::kebab( $name ), $input, "Unknown action '$name'" );
			}
		);
	}

	private static function form_submit( string $body, string $flash, \Closure $run ): array {
		try {
			$origin = $_SERVER['HTTP_ORIGIN'] ?? null;
			$site   = wp_parse_url( home_url( '/' ) );
			if ( is_string( $origin ) && 'null' !== $origin
				&& strtolower( $origin ) !== strtolower( ( $site['scheme'] ?? 'https' ) . '://' . ( $site['host'] ?? '' ) . ( isset( $site['port'] ) ? ':' . $site['port'] : '' ) ) ) {
				throw new HttpError( 403, 'forbidden', 'A form posts here only from this site\'s own pages' );
			}

			return \SpacePress\Render\Forms::redirect( $flash, $body, $run(), null );
		} catch ( HttpError | \SpacePress\JsError $e ) {
			return \SpacePress\Render\Forms::redirect( $flash, $body, null, \SpacePress\App::problem( $e ) );
		}
	}

	private static function formAction( string $method, string $path ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$segments = array_values( array_filter( explode( '/', $path ), static fn ( $s ) => '' !== $s ) );
		if ( 'POST' !== $method || ! \SpacePress\Render\Forms::posted() ) {
			return null;
		}
		if ( count( $segments ) === 1 && 'comments' === $segments[0] ) {
			return 'comments';
		}

		return count( $segments ) === 2 && 'actions' === $segments[0] ? rawurldecode( $segments[1] ) : null;
	}

	private static function global( Plugin $plugin, string $method, string $name, string $body ): array {
		\SpacePress\App::allow( $method, array( 'GET', 'HEAD', 'PATCH' ) );
		$op = 'PATCH' === $method ? 'update' : 'get';

		return self::json( 200, array( 'data' => self::ability( $plugin, 'global-' . Abilities\Register::kebab( $name ) . '-' . $op, 'update' === $op ? $body : '{}', "Unknown global '$name'" ) ) );
	}

	private static function ability( Plugin $plugin, string $ability, string $input, string $missing ): mixed {
		$name   = Abilities\Register::kebab( $plugin->schema->name() ) . '/' . $ability;
		$object = wp_get_ability( $name ) ?? throw HttpError::notFound( $missing );
		self::body( $input );
		$annotations = (array) $object->get_meta_item( 'annotations', array() );
		$method      = ! empty( $annotations['readonly'] ) ? 'GET' : ( ! empty( $annotations['destructive'] ) && ! empty( $annotations['idempotent'] ) ? 'DELETE' : 'POST' );
		$request     = new \WP_REST_Request( $method, '/wp-abilities/v1/abilities/' . $name . '/run' );
		if ( 'POST' === $method ) {
			$request->set_header( 'content-type', 'application/json' );
			$request->set_body( '{"input":' . ( trim( $input ) === '' ? '{}' : $input ) . '}' );
		} else {
			$request->set_query_params( array( 'input' => json_decode( trim( $input ) === '' ? '{}' : $input, true ) ) );
		}
		foreach ( array( 'idempotency-key' ) as $header ) {
			$value = $_SERVER[ 'HTTP_' . strtoupper( str_replace( '-', '_', $header ) ) ] ?? null;
			if ( is_string( $value ) ) {
				$request->set_header( $header, $value );
			}
		}
		$previous      = self::$running;
		self::$running = $name;
		try {
			$response = Abilities\Register::withSentInput( $name, $input, static fn () => self::run( $request ) );
		} finally {
			self::$running = $previous;
		}
		$data         = self::unwrap( $response );
		self::$passed = array_intersect_key(
			$response->get_headers(),
			array(
				'Idempotent-Replayed'           => true,
				SyncTransport::HEADER_REVISIONS => true,
			)
		);

		return $data;
	}

	private static ?string $running = null;

	public static function running(): ?string {
		return self::$running;
	}

	private static array $passed = array();

	private static function dispatch( string $method, string $route, array $params, mixed $body = null, int $expect = 200 ): mixed {
		return self::unwrap( self::run( self::request( $method, $route, $params, $body ) ), $expect );
	}

	private static int $depth = 0;

	public static function dispatching(): bool {
		return self::$depth > 0;
	}

	private static array $dispatches = array();

	/**
	 * True while the facade's innermost core dispatch reads or deletes a media item on core's media
	 * route: rendering one needs its path, never its bytes. Any other dispatch (an action's run, a
	 * post read that embeds media) may use the file.
	 */
	public static function mediaWithoutBytes(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		[$method, $route] = array() === self::$dispatches ? array( null, '' ) : self::$dispatches[ count( self::$dispatches ) - 1 ];

		return in_array( $method, array( 'GET', 'HEAD', 'DELETE' ), true ) && preg_match( '#^/wp/v2/media(?:/\d+)?/?$#', $route ) === 1;
	}

	private static function run( \WP_REST_Request $request ): \WP_REST_Response {
		self::$rows = array();
		++self::$depth;
		self::$dispatches[] = array( $request->get_method(), (string) $request->get_route() );
		try {
			return rest_do_request( $request );
		} finally {
			self::$rows = array();
			array_pop( self::$dispatches );
			--self::$depth;
		}
	}

	private static function request( string $method, string $route, array $params, mixed $body = null ): \WP_REST_Request {
		$request = new \WP_REST_Request( $method, $route );
		if ( 'GET' === $method || 'DELETE' === $method || null === $body ) {
			$request->set_query_params( $params );
		} else {
			$request->set_query_params( $params );
			$request->set_header( 'content-type', 'application/json' );
			$request->set_body( (string) Js::jsonStringify( $body ) );
		}
		foreach ( array( 'idempotency-key' ) as $header ) {
			$value = $_SERVER[ 'HTTP_' . strtoupper( str_replace( '-', '_', $header ) ) ] ?? null;
			if ( is_string( $value ) ) {
				$request->set_header( $header, $value );
			}
		}

		return $request;
	}

	private static function unwrap( \WP_REST_Response $response, int $expect = 200 ): mixed {
		$data = rest_get_server()->response_to_data( $response, false );
		if ( $response->is_error() || $response->get_status() >= 400 ) {
			$error = $response->as_error();
			throw self::from_wp_error( $error, $response->get_status() );
		}

		return $data;
	}

	private static function from_wp_error( \WP_Error $error, int $status ): HttpError {
		$data   = $error->get_error_data();
		$status = is_array( $data ) && is_int( $data['status'] ?? null ) ? $data['status'] : $status;
		$wp     = (string) $error->get_error_code();
		$code   = str_starts_with( $wp, 'sp_' ) ? substr( $wp, strlen( 'sp_' ) ) : $wp;
		$denied = get_current_user_id() === 0 ? 'unauthenticated' : 'forbidden';
		$code   = match ( $code ) {
			'rest_forbidden', 'rest_cannot_create', 'rest_cannot_edit', 'rest_cannot_delete', 'rest_cannot_read', 'rest_forbidden_context',
			'rest_cannot_create_user', 'rest_user_cannot_delete', 'rest_user_cannot_view', 'rest_cannot_edit_roles',
			'rest_ability_cannot_execute' => $denied,
			'rest_post_invalid_id', 'rest_user_invalid_id', 'rest_no_route', 'rest_ability_not_found', 'rest_revision_parent_id_mismatch',
			'rest_term_invalid', 'rest_comment_invalid_id', 'rest_menu_location_invalid' => 'not_found',
			'rest_invalid_param', 'rest_missing_callback_param' => 'invalid_input',
			'rest_invalid_json' => 'invalid_json',
			'rest_no_route_method', 'rest_ability_invalid_method' => 'method_not_allowed',
			default => ! str_starts_with( $code, 'rest_' ) ? $code : match ( $status ) {
				401, 403 => $denied,
				404 => 'not_found',
				405 => 'method_not_allowed',
				400 => 'invalid_input',
				default => $code,
			},
		};
		if ( 'unauthenticated' === $code ) {
			$status = 401;
		}
		$pointer = is_array( $data ) && is_string( $data['pointer'] ?? null ) ? $data['pointer'] : null;
		$pointer ??= match ( $wp ) {
			'rest_cannot_edit_roles', 'rest_user_invalid_role' => '/role',
			default => null,
		};

		return new HttpError( $status, $code, $error->get_error_message(), $pointer );
	}

	public static function path(): ?string {
		if ( null !== self::$serving ) {
			return self::$serving;
		}
		$route = $GLOBALS['wp']->query_vars['rest_route'] ?? null;

		return is_string( $route ) && defined( 'REST_REQUEST' ) && REST_REQUEST ? self::below( untrailingslashit( $route ) ) : null;
	}

	/**
	 * `request`: the API's route as the caller wrote it, decoded once however it was sent. WordPress
	 * keeps a route it took from the path (`/wp-json/spacepress/v1/…`) percent-encoded as sent, so
	 * that one is decoded here. PHP has decoded `?rest_route=/spacepress/v1/…`, and WordPress then
	 * added its slashes to it, which come off here. Core, the scope check and the API then all read
	 * the same route for both spellings.
	 *
	 * @param array<string, mixed> $vars
	 * @return array<string, mixed>
	 */
	public static function decoded( array $vars ): array {
		$route = $vars['rest_route'] ?? null;
		if ( ! is_string( $route ) ) {
			return $vars;
		}
		if ( isset( $_GET['rest_route'] ) || isset( $_POST['rest_route'] ) ) {
			$decoded = wp_unslash( $route );
		} elseif ( str_ends_with( (string) ( $GLOBALS['wp']->request ?? '' ), ltrim( $route, '/' ) ) ) {
			// WordPress matched its rewrite rule on the path as sent (it also tries the decoded path,
			// whose route needs no decoding).
			$decoded = rawurldecode( $route );
		} else {
			return $vars;
		}
		if ( self::below( $decoded ) !== null ) {
			$vars['rest_route'] = $decoded;
		}

		return $vars;
	}

	/**
	 * rest_authentication_errors, before core reads what an application password did (priority 90):
	 * resolve the API's user now. WordPress first resolves the user before it knows the request is
	 * REST (at `init`; while plugins load under Polylang), so without application passwords, and its
	 * REST server drops that visitor. Left alone, the next resolve is core's cookie check at priority
	 * 100, after the outcome was read, and a refused password (wrong, suspended, out of scope) would
	 * go on as a visitor instead of answering its error. The same holds on core's ability run route
	 * (`/wp-abilities/v1/abilities/<name>/run`), where the typed client runs the app's operations.
	 * Other REST routes keep core's order.
	 */
	public static function authenticate( mixed $result ): mixed {
		$route = $GLOBALS['wp']->query_vars['rest_route'] ?? null;
		$runs  = is_string( $route ) && defined( 'REST_REQUEST' ) && REST_REQUEST && preg_match( '#^/wp-abilities/v1/abilities/.+/run/?$#', $route ) === 1;
		if ( ( self::path() !== null || $runs ) && isset( $_SERVER['PHP_AUTH_USER'], $_SERVER['PHP_AUTH_PW'] ) ) {
			wp_get_current_user();
		}

		return $result;
	}

	public static function below( string $route ): ?string {
		$prefix = '/' . self::apiNamespace();
		if ( strcasecmp( $route, $prefix ) === 0 ) {
			return '';
		}

		return strncasecmp( $route, $prefix . '/', strlen( $prefix ) + 1 ) === 0 ? substr( $route, strlen( $prefix ) ) : null;
	}

	private static function query(): array {
		$out = array();
		foreach ( explode( '&', (string) ( $_SERVER['QUERY_STRING'] ?? '' ) ) as $pair ) {
			if ( '' === $pair ) {
				continue;
			}
			[$k, $v]                = array_pad( explode( '=', $pair, 2 ), 2, '' );
			$out[ urldecode( $k ) ] = urldecode( $v );
		}
		unset( $out['_locale'], $out['_wpnonce'], $out['_method'], $out['rest_route'] );

		return $out;
	}

	private static function query_input( array $query ): array {
		if ( isset( $query['input'] ) ) {
			return self::body( (string) $query['input'] );
		}

		return $query;
	}

	private static function body( string $body ): array {
		if ( trim( $body ) === '' ) {
			return array();
		}
		try {
			$decoded = \SpacePress\Seam::container( Js::decodeJson( $body ) );
		} catch ( \JsonException $e ) {
			throw new HttpError( 400, 'invalid_json', 'Request body is not valid JSON: ' . $e->getMessage() );
		}
		if ( ! is_array( $decoded ) || ( array() !== $decoded && array_is_list( $decoded ) ) ) {
			throw HttpError::invalidInput( 'Body must be a JSON object', '' );
		}

		return $decoded;
	}

	private static function rev( array $kind, mixed $row ): mixed {
		return in_array( $kind['type'], array( 'post', 'table' ), true ) ? Rev::attach( (string) $kind['name'], $row ) : $row;
	}

	private static function outside( array $kind, string $op, int|string $id, callable $dispatch, array $data = array() ): mixed {
		try {
			return $dispatch();
		} catch ( HttpError $e ) {
			$viewer = CoreAccess::viewer();
			if ( 'post' !== $kind['type'] || ! in_array( $e->status, array( 401, 403 ), true ) || null !== $e->pointer || null === $viewer ) {
				throw $e;
			}
			$spec = $kind['spec'];
			$rule = \SpacePress\Access::collectionRules( $spec )[ $op ];
			if ( \SpacePress\Access::evaluate( $rule, $viewer, $op, 'update' === $op ? $data : null, $spec['columns'], (string) $kind['name'] ) === false
				|| CoreAccess::covers( (string) $kind['name'], $op, $id, $viewer ) ) {
				throw $e;
			}
			throw HttpError::notFound( "No {$kind['name']} row with id $id" );
		}
	}

	private static function gate( array $kind, string $op ): void {
		if ( Kinds::first( $kind ) && ! ( $kind['spec']['api'][ $op ] ?? false ) ) {
			throw new HttpError( 405, 'method_not_allowed', "The $op operation is disabled for {$kind['name']}" );
		}
	}

	private static function id( array $kind, string $raw ): int|string {
		if ( str_starts_with( $raw, 'slug:' ) && in_array( $kind['type'], array( 'post', 'wp-post', 'term' ), true ) ) {
			$rows = self::dispatch(
				'GET',
				$kind['route'],
				( 'post' === $kind['type']
				? array( 'where' => (string) Js::jsonStringify( array( $kind['spec']['slug'] ?? 'slug' => substr( $raw, 5 ) ) ) )
				: array( 'slug' => substr( $raw, 5 ) ) ) + array( '_fields' => 'id' )
			);

			return (int) ( $rows[0]['id'] ?? throw HttpError::notFound( "No {$kind['name']} with slug " . substr( $raw, 5 ) ) );
		}

		return preg_match( '/^\d{1,18}$/D', $raw ) ? (int) $raw : $raw;
	}

	private static function context( array $kind ): array {
		// Media: SpacePress's own row answers (WpMedia, through Kinds::row), so core is asked for the item's
		// id and alt only: its full attachment rendering reads the file, which no API read needs.
		return array( 'context' => 'view' ) + ( 'media' === $kind['type'] ? array( '_fields' => 'id,alt_text,caption,author,sp_focal' ) : array() );
	}

	private static function revisions( array $kind, string $method, int|string $id, array $rest, array $query = array(), string $body = '' ): array {
		$collection = (string) $kind['name'];
		$spec       = $kind['spec'];
		if ( ! ( $spec['revisions'] ?? false ) ) {
			throw HttpError::notFound( "$collection keeps no revisions" );
		}
		$viewer = CoreAccess::viewer();
		$route  = "{$kind['route']}/" . rawurlencode( (string) $id ) . '/revisions';
		$db     = Plugin::instance()?->db() ?? throw new \LogicException( 'No SpacePress app' );
		$hidden = static function ( callable $dispatch ) use ( $collection, $id ): mixed {
			try {
				return $dispatch();
			} catch ( HttpError $e ) {
				throw in_array( $e->status, array( 401, 403 ), true ) ? HttpError::notFound( "No $collection row $id" ) : $e;
			}
		};
		if ( null === $viewer ) {
			throw HttpError::notFound( "No $collection row $id" );
		}
		$formatUser = static function ( ?int $uid ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			if ( null === $uid || $uid <= 0 ) {
				return null;
			}
			$user = get_userdata( $uid );

			return $user instanceof \WP_User ? array(
				'id'   => (int) $user->ID,
				'name' => (string) $user->display_name,
			) : null;
		};
		if ( 'table' === $kind['type'] ) {
			if ( array() === $rest ) {
				\SpacePress\App::allow( $method, array( 'GET', 'HEAD' ) );
				[$limit, $offset] = self::paging( $query );
				$all              = $db->revisions( $collection, $id, $viewer );
				$slice            = array_slice( $all, $offset, $limit );
				$out              = array_map(
					static fn ( array $r ): array => array(
						'id'              => $r['id'],
						'version'         => $r['version'],
						'op'              => $r['op'],
						'at'              => $r['at'],
						'user'            => $formatUser( $r['userId'] ), // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
						'schemaMigration' => $r['schemaMigration'],
						'changed'         => $r['changed'],
					),
					$slice
				);

				return self::json(
					200,
					array(
						'data'   => $out,
						'cursor' => self::cursor( $offset + $limit, count( $all ) ),
					)
				);
			}
			if ( 'diff' === $rest[0] && count( $rest ) === 1 ) {
				\SpacePress\App::allow( $method, array( 'GET', 'HEAD' ) );
				$from = isset( $query['from'] ) && preg_match( '/^\d{1,18}$/D', (string) $query['from'] ) ? (int) $query['from'] : throw HttpError::invalidQuery( 'from must be a revision version or id', '/from' );
				$to   = isset( $query['to'] ) && preg_match( '/^\d{1,18}$/D', (string) $query['to'] ) ? (int) $query['to'] : throw HttpError::invalidQuery( 'to must be a revision version or id', '/to' );

				return self::json( 200, array( 'data' => $db->diffRevisions( $collection, $id, $from, $to, $viewer, byVersion: true ) ) );
			}
			if ( ! preg_match( '/^\d{1,18}$/D', $rest[0] ) ) {
				throw HttpError::notFound( "No revision {$rest[0]}" );
			}
			$rid = (int) $rest[0];
			if ( count( $rest ) === 1 ) {
				\SpacePress\App::allow( $method, array( 'GET', 'HEAD' ) );

				return self::json( 200, array( 'data' => $db->revision( $collection, $id, $rid, $viewer ) ) );
			}
			if ( 'restore' !== $rest[1] || count( $rest ) !== 2 ) {
				throw HttpError::notFound( 'No such revisions route' );
			}
			\SpacePress\App::allow( $method, array( 'POST' ) );
			[, $rev, $takeover] = Rev::split( self::body( $body ) );
			$restored           = Rev::guarded(
				$collection,
				$id,
				$rev,
				$takeover,
				$viewer,
				static fn (): array => $db->transaction(
					static function () use ( $db, $collection, $id, $rid, $viewer ): array {
					$previous = $db->actor();
					$db->setActor( $viewer->user );
					try {
						return $db->restoreRevision( $collection, $id, $rid, $viewer );
					} finally {
					$db->setActor( $previous );
					}
					}
				)
			);

			return self::json( 200, array( 'data' => self::rev( $kind, PostMeta::values( $collection, $restored, array_map( 'strval', array_keys( $restored ) ) ) ) ) );
		}
		if ( array() === $rest ) {
			\SpacePress\App::allow( $method, array( 'GET', 'HEAD' ) );
			[$limit, $offset] = self::paging( $query );
			$noAutosaves      = static function ( array $args ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				global $wpdb;
				$parent = (int) ( $args['post_parent'] ?? 0 );
				// wp_is_post_autosave(): a revision whose name holds "<parent>-autosave".
				$ids = $wpdb->get_col( $wpdb->prepare( "SELECT ID FROM {$wpdb->posts} WHERE post_type = 'revision' AND post_parent = %d AND post_name LIKE %s", $parent, '%' . $wpdb->esc_like( "$parent-autosave" ) . '%' ) );
				// Core already sets `post__not_in` from the route's `exclude` (default []): add to it.
				return array() === $ids ? $args : array( 'post__not_in' => array_merge( (array) ( $args['post__not_in'] ?? array() ), array_map( 'intval', $ids ) ) ) + $args;
			};
			add_filter( 'rest_revision_query', $noAutosaves ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			try {
				$response = self::run(
					self::request(
						'GET',
						$route,
						array(
							'context'  => 'view',
							'per_page' => $limit,
							'_fields'  => 'id,author,date_gmt',
						) + ( $offset > 0 ? array( 'offset' => $offset ) : array() )
					)
				);
			} finally {
				remove_filter( 'rest_revision_query', $noAutosaves ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			}
			$coreRows = (array) $hidden( static fn () => self::unwrap( $response ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$metaById = array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			foreach ( $db->revisions( $collection, $id, $viewer ) as $entry ) {
				$metaById[ $entry['id'] ] = $entry; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			}
			$out = array();
			foreach ( $coreRows as $r ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$rid   = (int) $r['id'];
				$m     = $metaById[ $rid ] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$out[] = array(
					'id'              => $rid,
					'version'         => $m['version'] ?? 1,
					'op'              => $m['op'] ?? 'update',
					'at'              => self::iso_gmt( (string) ( $r['date_gmt'] ?? '' ) ),
					'user'            => $formatUser( (int) ( $r['author'] ?? 0 ) ?: null ), // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase, Universal.Operators.DisallowShortTernary.Found -- Preserve the existing PHP variable name. Keep the existing falsey fallback.
					'schemaMigration' => $m['schemaMigration'] ?? null,
					'changed'         => $m['changed'] ?? null,
				);
			}

			return self::json(
				200,
				array(
					'data'   => $out,
					'cursor' => self::cursor( $offset + $limit, (int) ( $response->get_headers()['X-WP-Total'] ?? 0 ) ),
				)
			);
		}
		if ( 'diff' === $rest[0] && count( $rest ) === 1 ) {
			\SpacePress\App::allow( $method, array( 'GET', 'HEAD' ) );
			$from = isset( $query['from'] ) && preg_match( '/^\d{1,18}$/D', (string) $query['from'] ) ? (int) $query['from'] : throw HttpError::invalidQuery( 'from must be a revision version or id', '/from' );
			$to   = isset( $query['to'] ) && preg_match( '/^\d{1,18}$/D', (string) $query['to'] ) ? (int) $query['to'] : throw HttpError::invalidQuery( 'to must be a revision version or id', '/to' );

			return self::json( 200, array( 'data' => $db->diffRevisions( $collection, $id, $from, $to, $viewer, byVersion: true ) ) );
		}
		if ( ! preg_match( '/^\d{1,18}$/D', $rest[0] ) ) {
			throw HttpError::notFound( "No revision {$rest[0]}" );
		}
		$rid = (int) $rest[0];
		$hidden( fn () => self::dispatch( 'GET', "$route/$rid", array( '_fields' => 'id' ) ) );
		$row = $db->revision( $collection, $id, $rid, $viewer );
		if ( count( $rest ) === 1 ) {
			\SpacePress\App::allow( $method, array( 'GET', 'HEAD' ) );

			return self::json( 200, array( 'data' => $row ) );
		}
		if ( 'restore' !== $rest[1] || count( $rest ) !== 2 ) {
			throw HttpError::notFound( 'No such revisions route' );
		}
		\SpacePress\App::allow( $method, array( 'POST' ) );
		// Core has no REST restore route; wp-admin restores with wp_restore_post_revision, and this
		// write is wp_update_post too (WpPostStore), so WordPress's own save hooks fire as for it.
		[, $rev, $takeover] = Rev::split( self::body( $body ) );
		Rev::guarded(
			$collection,
			$id,
			$rev,
			$takeover,
			$viewer,
			static fn (): mixed => $db->transaction(
				static function () use ( $db, $collection, $id, $rid, $viewer ): void {
				$previous = $db->actor();
				$db->setActor( $viewer->user );
				try {
					$db->restoreRevision( $collection, $id, $rid, $viewer );
				} finally {
				$db->setActor( $previous );
				}
				}
			)
		);
		$restored = self::dispatch( 'GET', "{$kind['route']}/" . rawurlencode( (string) $id ), self::context( $kind ) );

		return self::json( 200, array( 'data' => self::rev( $kind, Kinds::row( $kind, $restored ) ) ) );
	}

	private static function iso_gmt( string $gmt ): string {
		return str_replace( ' ', 'T', $gmt ) . '.000Z';
	}

	private static function upload( string $route ): mixed {
		$file = $_FILES['file'] ?? null;
		if ( ! is_array( $file ) || is_array( $file['error'] ?? null ) ) {
			throw HttpError::invalidInput( 'Send the file as multipart/form-data field "file"', '/file' );
		}
		$err = (int) ( $file['error'] ?? UPLOAD_ERR_NO_FILE );
		if ( $err === UPLOAD_ERR_INI_SIZE || $err === UPLOAD_ERR_FORM_SIZE ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			throw new HttpError( 413, 'payload_too_large', 'The upload is larger than this server accepts' );
		}
		$request = new \WP_REST_Request( 'POST', $route );
		$request->set_file_params( array( 'file' => $file ) );
		$alt = $_POST['alt'] ?? null;
		if ( null !== $alt && ! is_string( $alt ) ) {
			throw HttpError::invalidInput( 'alt must be a string', '/alt' );
		}
		$request->set_body_params( null === $alt ? array() : array( 'alt_text' => wp_unslash( $alt ) ) );

		return self::unwrap( self::run( $request ), 201 );
	}

	private static function settings( string $method, string $body ): array {
		\SpacePress\App::allow( $method, array( 'GET', 'HEAD', 'PATCH' ) );
		if ( 'PATCH' === $method ) {
			$settings = self::dispatch( 'POST', '/wp/v2/settings', array(), Kinds::settingsInput( self::body( $body ) ) );
		} else {
			$response = self::run( self::request( 'GET', '/wp/v2/settings', array() ) );
			$settings = $response->is_error() ? null : rest_get_server()->response_to_data( $response, false );
		}
		$index = self::dispatch( 'GET', '/', array( '_fields' => 'name,description,timezone_string,site_logo,site_icon' ) );

		return self::json( 200, array( 'data' => Kinds::settings( $index, is_array( $settings ) ? $settings : null ) ) );
	}

	private static function menus( string $method, array $segments, bool $details ): array {
		\SpacePress\App::allow( $method, array( 'GET', 'HEAD' ) );
		if ( count( $segments ) > 2 ) {
			throw HttpError::notFound( 'No such menus route' );
		}
		$open = static fn ( bool $access, mixed $request ): bool => $access || ( $request instanceof \WP_REST_Request
			&& preg_match( '#^/wp/v2/menu-(locations|items)#', $request->get_route() ) && self::dispatching() );
		add_filter( 'rest_menu_read_access', $open, 10, 2 );
		try {
			$locations = self::dispatch( 'GET', '/wp/v2/menu-locations', array() );
			$locations = is_array( $locations ) ? $locations : array();
			if ( isset( $segments[1] ) ) {
				$locations = array( $segments[1] => $locations[ $segments[1] ] ?? throw HttpError::notFound( "No menu location '{$segments[1]}'" ) );
			}
			$menus = Kinds::menus(
				$locations,
				static function ( int $menu ): array {
					$items = array();
					$page  = 1;
					do {
						$response = self::run(
							self::request(
								'GET',
								'/wp/v2/menu-items',
								array(
									'menus'    => $menu,
									'per_page' => self::MAX_LIMIT,
									'page'     => $page,
									'orderby'  => 'id',
									'order'    => 'asc',
								)
							)
						);
						array_push( $items, ...self::unwrap( $response ) );
						++$page;
					} while ( $page <= (int) ( $response->get_headers()['X-WP-TotalPages'] ?? 1 ) );

					return $items;
				},
				$details
			);
		} finally {
			remove_filter( 'rest_menu_read_access', $open, 10 );
		}

		return self::json( 200, array( 'data' => isset( $segments[1] ) ? $menus[0] : $menus ) );
	}

	private const PRIVATE = array(
		'Cache-Control' => 'private, no-store',
		'Vary'          => 'Origin, Cookie, Authorization',
	);

	private static function json( int $status, array $body ): array {
		return array( $status, array( 'Content-Type' => 'application/json; charset=utf-8' ) + self::PRIVATE, (string) Js::jsonStringify( $body ) );
	}

	private static function headers(): array {
		$headers = array();
		foreach ( $_SERVER as $key => $value ) {
			if ( is_string( $value ) && str_starts_with( (string) $key, 'HTTP_' ) ) {
				$headers[ strtolower( str_replace( '_', '-', substr( (string) $key, 5 ) ) ) ] = $value;
			}
		}
		foreach ( array(
			'CONTENT_TYPE'   => 'content-type',
			'CONTENT_LENGTH' => 'content-length',
		) as $key => $name ) {
			if ( isset( $_SERVER[ $key ] ) && is_string( $_SERVER[ $key ] ) ) {
				$headers[ $name ] = $_SERVER[ $key ];
			}
		}

		return $headers;
	}
}
