<?php

declare(strict_types=1);

namespace SpacePress\Live;

use SpacePress\App;
use SpacePress\Db;
use SpacePress\FieldAccess;
use SpacePress\HttpError;
use SpacePress\Js;
use SpacePress\Seam;
use SpacePress\Viewer;
use SpacePress\Wp\CompositeStore;
use SpacePress\Wp\CoreAccess;
use SpacePress\Wp\Plugin;

final class Module {

	public const ROUTE = '_live';
	public const MAX_QUERIES = 20;
	public const MAX_BODY = 32_768;
	public const MAX_OFFSET = 999_999_999;
	public const MAX_WITH_DEPTH = 3;
	public const LIST_LIMIT     = 50;
	public const MAX_LIST_LIMIT = 100;
	public const BUDGET_MS = 1000;
	public const TRUST_SECONDS = 300;
	public const POLL = array(
		'minMs' => 2000,
		'maxMs' => 30000,
	);

	private const OPS = array( 'list', 'paginate', 'get', 'count', 'page' );
	public const MAX_PAGES = 4;
	private const ARGS     = array(
		'page'     => array( 'url', 'region' ),
		'list'     => array( 'where', 'orderBy', 'limit', 'offset', 'with', 'search', 'locale' ),
		'paginate' => array( 'where', 'orderBy', 'limit', 'cursor', 'with', 'search', 'locale' ),
		'get'      => array( 'with', 'locale' ),
		'count'    => array( 'where', 'search', 'locale' ),
	);

	public static function register(): void {
		Versions::register();
	}

	public static function serve( Plugin $plugin, string $method, string $body ): array {
		App::allow( $method, array( 'POST' ) );
		if ( strlen( $body ) > self::MAX_BODY ) {
			throw new HttpError( 413, 'payload_too_large', 'A subscription request is at most ' . self::MAX_BODY . ' bytes' );
		}
		try {
			$input = Seam::container( Js::decodeJson( trim( $body ) === '' ? '{}' : $body ) );
		} catch ( \JsonException $e ) {
			throw new HttpError( 400, 'invalid_json', 'Request body is not valid JSON: ' . $e->getMessage() );
		}
		$queries = is_array( $input ) ? Seam::container( $input['queries'] ?? null ) : null;
		if ( ! is_array( $queries ) || ! array_is_list( $queries ) || array() === $queries ) {
			throw HttpError::invalidInput( 'queries must be a non-empty list', '/queries' );
		}
		if ( count( $queries ) > self::MAX_QUERIES ) {
			throw HttpError::invalidInput( 'At most ' . self::MAX_QUERIES . ' queries per request', '/queries' );
		}
		$viewer          = CoreAccess::viewer() ?? throw new HttpError( 403, 'suspended', 'This account is suspended' );
		$db              = $plugin->app()->db;
		$evaluated       = self::evaluate_with_revisions( $db, $viewer, $queries );
		$results         = $evaluated['results'];
		$topic_revisions = $evaluated['revisions'];
		$poll            = array_map( 'intval', array_intersect_key( (array) apply_filters( 'sp_live_poll', self::POLL ), self::POLL ) + self::POLL );

		$parts = array_map(
			static function ( array $r ): string {
				$json = $r['json'] ?? null;
				unset( $r['json'], $r['data'] );
				$head = (string) json_encode( $r, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE );

				return null === $json ? $head : substr( $head, 0, -1 ) . ',"data":' . $json . '}';
			},
			$results
		);

		$headers = array(
			'Content-Type'  => 'application/json; charset=utf-8',
			'Cache-Control' => 'private, no-store',
			'Vary'          => 'Origin, Cookie, Authorization',
		);
		if ( array() !== $topic_revisions ) {
			$rev_header = \SpacePress\Wp\SyncTransport::format_revisions_header( $topic_revisions );
			if ( '' !== $rev_header ) {
				$headers[ \SpacePress\Wp\SyncTransport::HEADER_REVISIONS ] = $rev_header;
			}
		}
		$rev_json = array() !== $topic_revisions
			? ',"revisions":' . (string) json_encode( $topic_revisions, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE )
			: '';

		return array(
			200,
			$headers,
			'{"data":{"results":[' . implode( ',', $parts ) . '],"poll":' . json_encode( $poll ) . $rev_json . '}}',
		);
	}

	public static function serve_region( Plugin $plugin, string $method, array $query ): array {
		App::allow( $method, array( 'GET', 'HEAD' ) );
		$viewer = CoreAccess::viewer() ?? throw new HttpError( 403, 'suspended', 'This account is suspended' );
		$url    = $query['url'] ?? null;
		$region = $query['region'] ?? null;
		$token  = isset( $query['token'] ) && is_string( $query['token'] ) && '' !== $query['token'] ? $query['token'] : null;

		$descriptor = array(
			'op'   => 'page',
			'args' => array(
				'url'    => $url,
				'region' => $region,
			),
		);
		if ( null !== $token ) {
			$descriptor['token'] = $token;
		}
		$db     = $plugin->app()->db;
		$result = self::evaluate( $db, $viewer, array( $descriptor ) )[0];
		if ( isset( $result['error'] ) ) {
			$err = $result['error'];
			throw new HttpError(
				(int) ( $err['status'] ?? 500 ),
				(string) ( $err['code'] ?? 'error' ),
				(string) ( $err['detail'] ?? 'Live region failed' ),
				isset( $err['pointer'] ) && is_string( $err['pointer'] ) ? $err['pointer'] : null
			);
		}
		$headers = array(
			'Cache-Control' => 'private, no-store',
			'Vary'          => 'Origin, Cookie, Authorization',
		);
		if ( isset( $result['changed'] ) && false === $result['changed'] ) {
			if ( isset( $result['token'] ) && is_string( $result['token'] ) ) {
				$headers['X-SpacePress-Live-Token'] = $result['token'];
			}

			return array( 304, $headers, '' );
		}
		$data                    = is_array( $result['data'] ?? null ) ? $result['data'] : array();
		$payload                 = array(
			'data' => array(
				'id'      => (string) $region,
				'url'     => (string) $url,
				'html'    => (string) ( $data['html'] ?? '' ),
				'kinds'   => is_array( $data['kinds'] ?? null ) ? $data['kinds'] : array(),
				'token'   => (string) ( $result['token'] ?? '' ),
				'changed' => true,
			),
		);
		$headers['Content-Type'] = 'application/json; charset=utf-8';

		return array( 200, $headers, (string) json_encode( $payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) );
	}

	public static function evaluate( Db $db, Viewer $viewer, array $queries, int $budgetMs = self::BUDGET_MS ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		return self::evaluate_with_revisions( $db, $viewer, $queries, $budgetMs )['results']; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	private static function evaluate_with_revisions( Db $db, Viewer $viewer, array $queries, int $budget_ms = self::BUDGET_MS ): array {
		return $db->current(
			static function () use ( $db, $viewer, $queries, $budget_ms ): array {
				$store = $db->store();
				if ( ! $store instanceof CompositeStore ) {
					throw new \LogicException( 'Reactive queries need the WordPress store' );
				}
				$collections = $db->schema()->collections();
				$plans       = array();
				$pairs       = array();
				foreach ( $queries as $i => $query ) {
					try {
						$plan = self::plan( $db, $viewer, $query, "/queries/$i" );
					} catch ( HttpError | \SpacePress\JsError $e ) {
						$plans[ $i ] = array( 'error' => App::problem( $e ) );
						continue;
					}
					$plan['q']    = self::question( $viewer, $plan['kind'], $plan['op'], $plan['id'], $plan['args'] );
					$claims       = Token::open( $plan['token'] );
					$plan['held'] = is_array( $claims ) && ( $claims['q'] ?? null ) === $plan['q'] ? $claims : null;
					if ( 'page' === $plan['op'] ) {
						$plan['scopes'] = self::page_scopes( $plan['held']['k'] ?? null, $plan['prefetch'] );
					}
					foreach ( array( ...( $plan['scopes'] ?? array() ), ...( $plan['prefetch'] ?? array() ) ) as $kind => $scope ) {
						$pairs[ "$kind\0$scope" ] = array( (string) $kind, $scope );
					}
					$plans[ $i ] = $plan;
				}
				$pages = 0;
				foreach ( $plans as $i => $plan ) {
					if ( ( $plan['op'] ?? null ) === 'page' && ++$pages > self::MAX_PAGES ) {
						$plans[ $i ] = array( 'pending' => true );
					}
				}
				$versions        = array_combine( array_keys( $pairs ), Versions::read( $store->db, array_values( $pairs ) ) );
				$now             = intdiv( Js::now(), 1000 );
				$spent           = 0.0;
				$ran             = 0;
				$results         = array();
				$batch_revisions = array();
				$pending_topics  = array();
				$record_counters = static function ( ?array $counters ) use ( &$batch_revisions, $collections ): void {
					if ( null === $counters ) {
						return;
					}
					foreach ( $counters as [$col, $_scope, $ver] ) {
						$spec = $collections[ $col ] ?? null;
						if ( null === $spec || ( ! ( $spec['api']['list'] ?? false ) && ! ( $spec['api']['get'] ?? false ) ) ) {
							continue;
						}
						$topic                     = (string) ( $spec['key'] ?? $col );
						$batch_revisions[ $topic ] = (int) $ver;
					}
				};
				foreach ( $plans as $plan ) {
					if ( isset( $plan['error'] ) ) {
						$results[] = array( 'error' => $plan['error'] );
						continue;
					}
					if ( isset( $plan['pending'] ) ) {
						$results[] = array( 'pending' => true );
						continue;
					}
					$counters = null;
					if ( null !== $plan['scopes'] ) {
						$counters = array();
						foreach ( $plan['scopes'] as $kind => $scope ) {
							$counters[] = array( (string) $kind, $scope, $versions[ "$kind\0$scope" ] );
						}
					}
					$held = $plan['held'];
					if ( null !== $held && null !== $counters && ( $held['c'] ?? null ) === $counters
					&& is_int( $held['t'] ?? null ) && $held['t'] <= $now && $now - $held['t'] < self::TRUST_SECONDS ) {
						$record_counters( $counters );
						$results[] = array(
							'changed' => false,
							'token'   => Token::seal( $held ),
						);
						continue;
					}
					if ( $ran > 0 && $spent >= $budget_ms ) {
						if ( is_string( $plan['kind'] ?? null ) && '' !== $plan['kind'] ) {
							$pending_topics[ $plan['kind'] ] = true;
						}
						if ( null !== $plan['scopes'] ) {
							foreach ( array_keys( $plan['scopes'] ) as $col ) {
								$topic                    = (string) ( $collections[ $col ]['key'] ?? $col );
								$pending_topics[ $topic ] = true;
							}
						}
						$results[] = array( 'pending' => true );
						continue;
					}
					$ran++;
					$started = hrtime( true );
					try {
						$data = self::run( $db, $viewer, $plan );
					} catch ( HttpError | \SpacePress\JsError $e ) {
						$results[] = array( 'error' => App::problem( $e ) );
						continue;
					} finally {
						$spent += ( hrtime( true ) - $started ) / 1e6;
					}
					$kinds = null;
					if ( 'page' === $plan['op'] ) {
						$kinds    = $data['unseen'] ? null : array_keys( $data['reads'] );
						$scopes   = self::page_scopes( $kinds, $plan['prefetch'] );
						$counters = null;
						if ( null !== $scopes ) {
							$counters = array();
							foreach ( $scopes as $kind => $scope ) {
								$counters[] = array( (string) $kind, $scope, $versions[ "$kind\0$scope" ] );
							}
						}
						$data = array(
							'html'  => $data['html'],
							'kinds' => self::keys( $db, array_keys( $data['reads'] ), $data['notices'] ?? array() ),
						);
					}
					$record_counters( $counters );
					$json      = Js::jsonStringify( $data ) ?? 'null';
					$hash      = self::answer_hash( $json, 'page' === $plan['op'] );
					$token     = Token::seal(
						array(
							'q' => $plan['q'],
							'c' => $counters,
							'h' => $hash,
							't' => $now,
						) + ( null === $kinds ? array() : array( 'k' => $kinds ) )
					);
					$results[] = null !== $held && ( $held['h'] ?? null ) === $hash
						? array(
							'changed' => false,
							'token'   => $token,
						)
					: array(
						'changed' => true,
						'token'   => $token,
						'data'    => $data,
						'json'    => $json,
					);
				}
				foreach ( array_keys( $pending_topics ) as $topic ) {
					unset( $batch_revisions[ $topic ] );
				}
				ksort( $batch_revisions, SORT_STRING );

				return array(
					'results'   => $results,
					'revisions' => $batch_revisions,
				);
			}
		);
	}

	public static function validPageUrl( mixed $url ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return is_string( $url ) && strlen( $url ) <= 2048 && preg_match( '~\A/(?![/\\\\])[^\x00-\x20\x7f#]*\z~', $url ) === 1;
	}

	public static function pageSeed( Db $db, Viewer $viewer, string $url, string $region, string $html, array $reads, array $notices ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$kinds = self::keys( $db, $reads, $notices );
		$seed  = array(
			'url'   => $url,
			'kinds' => $kinds,
		);
		try {
			$json          = Js::jsonStringify(
				array(
					'html'  => $html,
					'kinds' => $kinds,
				)
			) ?? 'null';
			$seed['token'] = Token::seal(
				array(
					'q' => self::question(
						$viewer,
						'',
						'page',
						null,
						array(
							'url'    => $url,
							'region' => $region,
						)
					),
					'h' => self::answer_hash( $json, true ),
				)
			);
		} catch ( \Throwable ) {
		}
		return $seed;
	}

	private static function question( Viewer $viewer, string $kind, string $op, int|string|null $id, array $args ): string {
		$who = array( $viewer->user['id'] ?? 0, $viewer->user['role'] ?? '', defined( 'COOKIEHASH' ) ? (string) ( $_COOKIE[ 'wp-postpass_' . COOKIEHASH ] ?? '' ) : '' );
		return base64_encode( hash( 'sha256', (string) json_encode( array( $who, $kind, $op, $id, Js::jsonStringify( $args ), self::generation() ) ), true ) );
	}

	private static function answer_hash( string $json, bool $page ): string {
		$hashed = preg_replace( '#(/download[^"]*?[?&]exp=)\d+&sig=[0-9a-f]{64}#', '$1', $json ) ?? $json;
		if ( $page ) {
			$hashed = self::stable( $hashed );
		}
		return base64_encode( hash( 'sha256', $hashed, true ) );
	}

	private static function plan( Db $db, Viewer $viewer, mixed $query, string $ptr ): array {
		$query = Seam::container( $query );
		if ( ! is_array( $query ) || ( array() !== $query && array_is_list( $query ) ) ) {
			throw HttpError::invalidInput( 'A query is an object: { kind, op, args }', $ptr );
		}
		foreach ( $query as $key => $_ ) {
			if ( ! in_array( $key, array( 'kind', 'op', 'args', 'id', 'token' ), true ) ) {
				throw HttpError::invalidInput( "Unknown query key '$key'", $ptr . HttpError::seg( (string) $key ) );
			}
		}
		if ( ( $query['op'] ?? null ) === 'page' ) {
			return self::plan_page( $db, $viewer, $query, $ptr );
		}
		$kind       = $query['kind'] ?? null;
		$collection = is_string( $kind ) ? self::collection( $db, $kind ) : null;
		if ( null === $collection ) {
			throw new HttpError( 404, 'not_found', 'Unknown kind ' . ( is_string( $kind ) ? "'$kind'" : '' ), "$ptr/kind" );
		}
		$op = $query['op'] ?? null;
		if ( ! in_array( $op, self::OPS, true ) ) {
			throw HttpError::invalidInput( 'op must be one of ' . implode( ', ', self::OPS ), "$ptr/op" );
		}
		$spec = $db->schema()->collection( $collection );
		if ( ! ( $spec['api'][ 'get' === $op ? 'get' : 'list' ] ?? false ) ) {
			throw new HttpError( 405, 'method_not_allowed', 'The ' . ( 'get' === $op ? 'get' : 'list' ) . " operation is disabled for $kind", "$ptr/op" );
		}
		$args = Seam::query( $collection, $query['args'] ?? array(), $db->schema() );
		if ( ! is_array( $args ) || ( array() !== $args && array_is_list( $args ) ) ) {
			throw HttpError::invalidQuery( 'args must be an object', "$ptr/args" );
		}
		$allowed = self::ARGS[ $op ];
		$id      = $query['id'] ?? null;
		if ( 'get' === $op ) {
			if ( is_int( $id ) || is_string( $id ) ) {
				if ( isset( $args['where'] ) ) {
					throw HttpError::invalidQuery( 'get takes an id or a where filter, not both', "$ptr/args/where" );
				}
			} elseif ( isset( $args['where'] ) ) {
				$allowed[] = 'where';
				$id        = null;
			} else {
				throw HttpError::invalidInput( 'get needs an id or a where filter', "$ptr/id" );
			}
		} elseif ( null !== $id ) {
			throw HttpError::invalidInput( "$op takes no id", "$ptr/id" );
		}
		foreach ( $args as $key => $_ ) {
			if ( ! in_array( $key, $allowed, true ) ) {
				throw HttpError::invalidQuery( "Unknown query option '$key'", "$ptr/args" . HttpError::seg( (string) $key ) );
			}
		}
		if ( isset( $args['offset'] ) && ( ! is_int( $args['offset'] ) || $args['offset'] < 0 || $args['offset'] > self::MAX_OFFSET ) ) {
			throw HttpError::invalidQuery( 'offset must be an integer from 0 to ' . self::MAX_OFFSET, "$ptr/args/offset" );
		}
		if ( self::depth( $args['with'] ?? null ) > self::MAX_WITH_DEPTH ) {
			throw HttpError::invalidQuery( 'with nests at most ' . self::MAX_WITH_DEPTH . ' levels', "$ptr/args/with" );
		}
		if ( 'list' === $op || 'paginate' === $op ) {
			$limit = $args['limit'] ?? self::LIST_LIMIT;
			if ( ! is_int( $limit ) || $limit < 1 ) {
				throw HttpError::invalidQuery( 'limit must be a positive integer', "$ptr/args/limit" );
			}
			$args['limit'] = min( $limit, self::MAX_LIST_LIMIT );
		}
		$scopes = array();
		try {
			self::dependencies( $db, $viewer, $collection, $args, $scopes );
		} catch ( HttpError | \SpacePress\JsError | \LogicException ) {
			$scopes = null;
		}

		return array(
			'kind'       => (string) $kind,
			'collection' => $collection,
			'op'         => $op,
			'args'       => $args,
			'id'         => $id,
			'token'      => $query['token'] ?? null,
			'scopes'     => $scopes,
		);
	}

	private static function plan_page( Db $db, Viewer $viewer, array $query, string $ptr ): array {
		$args = Seam::container( $query['args'] ?? null );
		if ( ! is_array( $args ) || array_is_list( $args ) ) {
			throw HttpError::invalidQuery( 'args must be an object: { url, region }', "$ptr/args" );
		}
		foreach ( $args as $key => $_ ) {
			if ( ! in_array( $key, self::ARGS['page'], true ) ) {
				throw HttpError::invalidQuery( "Unknown query option '$key'", "$ptr/args" . HttpError::seg( (string) $key ) );
			}
		}
		$url = $args['url'] ?? null;
		if ( ! self::validPageUrl( $url ) ) {
			throw HttpError::invalidInput( 'url is a path on this site, like "/notes?page=2"', "$ptr/args/url" );
		}
		$region = $args['region'] ?? null;
		if ( ! is_string( $region ) || preg_match( '/\A[a-z0-9][a-z0-9-]{0,63}\z/', $region ) !== 1 ) {
			throw HttpError::invalidInput( 'region is a live region id', "$ptr/args/region" );
		}
		if ( isset( $query['id'] ) || isset( $query['kind'] ) ) {
			throw HttpError::invalidInput( 'A page read names no kind and no id', $ptr );
		}
		$prefetch = array();
		foreach ( $db->schema()->collections() as $name => $_ ) {
			try {
				$scope = self::scope( $db, $viewer, (string) $name );
			} catch ( HttpError | \SpacePress\JsError | \LogicException ) {
				$scope = null;
			}
			if ( null !== $scope ) {
				$prefetch[ (string) $name ] = $scope;
			}
		}

		return array(
			'kind'       => '',
			'collection' => '',
			'op'         => 'page',
			'args'       => array(
				'url'    => $url,
				'region' => $region,
			),
			'id'         => null,
			'token'      => $query['token'] ?? null,
			'scopes'     => null,
			'prefetch'   => $prefetch,
		);
	}

	private static function page_scopes( mixed $kinds, array $prefetch ): ?array {
		if ( ! is_array( $kinds ) || array() === $kinds ) {
			return null;
		}
		$scopes = array();
		foreach ( $kinds as $kind ) {
			if ( ! is_string( $kind ) || ! isset( $prefetch[ $kind ] ) ) {
				return null;
			}
			$scopes[ $kind ] = $prefetch[ $kind ];
		}
		ksort( $scopes );

		return $scopes;
	}

	private static function stable( string $json ): string {
		return preg_replace(
			array(
				'#(name=\\"_wpnonce\\" value=\\")[0-9a-f]+#',
				'#(&quot;token&quot;:&quot;)[A-Za-z0-9_-]+#',
				'#([?&]_flash=)[0-9a-f]+#',
			),
			'$1',
			$json
		) ?? $json;
	}

	private static function keys( Db $db, array $names, array $notices = array() ): array {
		$collections = $db->schema()->collections();
		$out         = array_values( array_unique( array( ...array_map( static fn ( string $n ): string => (string) ( $collections[ $n ]['key'] ?? $n ), $names ), ...$notices ) ) );
		sort( $out );

		return $out;
	}

	public static function generation(): string {
		return Plugin::instance()?->buildHash() ?? '';
	}

	private static function depth( mixed $with ): int {
		if ( ! is_array( $with ) || array() === $with ) {
			return 0;
		}
		$deepest = 0;
		foreach ( $with as $o ) {
			$deepest = max( $deepest, is_array( $o ) ? self::depth( $o['with'] ?? null ) : 0 );
		}

		return 1 + $deepest;
	}

	public static function collection_for_key( Db $db, string $key ): ?string {
		return self::collection( $db, $key );
	}

	public static function scope_for_viewer( Db $db, Viewer $viewer, string $collection ): ?string {
		return self::scope( $db, $viewer, $collection );
	}

	private static function collection( Db $db, string $key ): ?string {
		foreach ( $db->schema()->collections() as $name => $spec ) {
			if ( (string) ( $spec['key'] ?? $name ) === $key ) {
				return (string) $name;
			}
		}

		return null;
	}

	private static function dependencies( Db $db, Viewer $viewer, string $collection, array $opts, ?array &$scopes ): void {
		if ( null === $scopes ) {
			return;
		}
		$spec = $db->schema()->collection( $collection );
		if ( ! isset( $scopes[ $collection ] ) ) {
			$scope = self::scope( $db, $viewer, $collection );
			if ( null === $scope ) {
				$scopes = null;

				return;
			}
			$scopes[ $collection ] = $scope;
		}
		$relations = $spec['relations'] ?? array();
		$with      = $opts['with'] ?? array();
		foreach ( is_array( $with ) ? $with : array() as $name => $o ) {
			if ( false === $o || null === $o ) {
				continue;
			}
			if ( ! isset( $relations[ $name ] ) ) {
				$scopes = null;

				return;
			}
			self::dependencies( $db, $viewer, $relations[ $name ]['collection'], is_array( $o ) ? $o : array(), $scopes );
		}
		self::filter_dependencies( $db, $viewer, $collection, $opts['where'] ?? null, $scopes );
	}

	private static function filter_dependencies( Db $db, Viewer $viewer, string $collection, mixed $where, ?array &$scopes ): void {
		if ( ! is_array( $where ) || null === $scopes ) {
			return;
		}
		$spec = $db->schema()->collection( $collection );
		foreach ( $where as $key => $value ) {
			$key = (string) $key;
			if ( 'OR' === $key || 'AND' === $key ) {
				foreach ( is_array( $value ) ? $value : array() as $part ) {
					self::filter_dependencies( $db, $viewer, $collection, $part, $scopes );
				}
			} elseif ( 'NOT' === $key ) {
				self::filter_dependencies( $db, $viewer, $collection, $value, $scopes );
			} elseif ( \SpacePress\Schema::filtersRelation( $spec, $key, $value ) ) {
				self::dependencies( $db, $viewer, $spec['relations'][ $key ]['collection'], is_array( $value ) ? array( 'where' => $value ) : array(), $scopes );
			}
		}
	}

	private static function scope( Db $db, Viewer $viewer, string $collection ): ?string {
		$schema = $db->schema();
		$spec   = $schema->collection( $collection );
		$guards = $db->readScope( $collection, $viewer );
		if ( $collection === ( $schema->auth()['collection'] ?? null ) || ( $spec['builtin'] ?? null ) !== null // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			|| ! \SpacePress\Extensions::constraintReadsSafe() ) {
			return null;
		}
		foreach ( $spec['columns'] as $def ) {
			if ( FieldAccess::mayHide( $def, $viewer ) ) {
				return null;
			}
		}

		return match ( true ) {
			array() === $guards => Versions::ALL,
			$guards === array( array( 'status' => 'published' ) ) && ( $spec['drafts'] ?? false ) && ! ( $spec['localized'] ?? false ) => Versions::PUBLISHED, // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			default => null,
		};
	}

	private static function run( Db $db, Viewer $viewer, array $plan ): mixed {
		if ( 'page' === $plan['op'] ) {
			$router = \SpacePress\Wp\AppRouter::instance() ?? throw new HttpError( 404, 'not_found', 'This app has no pages' );

			return $db->transaction( static fn (): array => $router->liveRegion( $plan['args']['url'], $plan['args']['region'], $viewer ) );
		}
		$collection = $plan['collection'];
		$args       = $plan['args'];

		return $db->transaction(
			static function () use ( $db, $viewer, $plan, $collection, $args ): mixed {
				$previous = $db->actor();
				$db->setActor( $viewer->user );
				try {
					return Seam::asVisitor(
						$viewer,
						static fn (): mixed => match ( $plan['op'] ) {
						'list' => Seam::kindList( $collection, $args, false ),
						'paginate' => Seam::kindPaginate( $collection, $args, false ),
						'count' => Seam::kindCount( $collection, $args, false ),
						'get' => Seam::kindGet( $collection, null !== $plan['id'] ? array( 'id' => $plan['id'] ) : array( 'where' => $args['where'] ), array_diff_key( $args, array( 'where' => true ) ), false ),
						}
					);
				} finally {
					$db->setActor( $previous );
				}
			}
		);
	}
}
