<?php

declare(strict_types=1);

namespace SpacePress;

final class Db {

	private const MAX_HOOK_DEPTH = 8;
	private const QUERY_OPTS     = array( 'where', 'orderBy', 'limit', 'offset', 'columns', 'with', 'search', 'searchFields', 'deleted' );

	private static ?self $instance = null;
	private static ?self $current  = null;

	private int $depth    = 0;
	private ?array $actor = null;
	private array $bulk = array();
	private ?string $activeDeleteGroup = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	private bool $restoringGroup = false; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	private array $deleting = array();
	private ?array $deleted = null;
	private array $deletedRows  = array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	private int $deleteSequence = 0; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	public function __construct(
		private readonly Store $store,
		private readonly Schema $schema,
		private readonly Media $media,
	) {
	}

	public static function setInstance( self $db ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		self::$instance = $db;
		Access::clearCache();
	}

	public static function currentId(): int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$db = self::$current ?? self::$instance;

		return null !== $db ? spl_object_id( $db ) : 0;
	}

	public static function instance(): self {
		static $booting = false;
		if ( null === self::$current && null === self::$instance && ! $booting ) {
			$booting = true;
			try {
				Wp\Plugin::instance()?->app();
			} finally {
				$booting = false;
			}
		}

		return self::$current ?? self::$instance ?? throw new \LogicException( 'SpacePress\Db is not initialised; call App::boot() first' );
	}

	public function current( callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		$previous      = self::$current;
		self::$current = $this;
		try {
			return $fn();
		} finally {
			self::$current = $previous;
		}
	}

	public function store(): Store {
		return $this->store;
	}

	public function schema(): Schema {
		return $this->schema;
	}

	public function media(): Media {
		return $this->media;
	}

	public function setActor( ?array $user ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$this->actor = $user;
	}

	public function actor(): ?array {
		return $this->actor;
	}

	public function hookCtx(): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return array( 'user' => $this->actor );
	}

	public function updateWithin( string $collection, int|string $from, int|string $pk, array $values ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$bulk = null;
		foreach ( array_reverse( $this->bulk ) as $open ) {
			if ( $open->collection === $collection && $open->current === self::key( $from ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				$bulk = $open;
				break;
			}
		}
		$key = self::key( $pk );
		if ( null === $bulk || ! isset( $bulk->pending[ $key ] ) ) {
			return false;
		}
		unset( $bulk->pending[ $key ] );
		$opts     = array(
			'where' => array( $bulk->spec['primaryKey'] => $pk ),
			'limit' => 1,
		);
		$existing = $this->select_decoded( $collection, $opts, '', null, forUpdate: $bulk->lock_rows )[0] ?? null;
		if ( null !== $existing ) {
			$bulk->done[ $key ] = $this->nested( fn () => Js::atInstant( fn () => $this->update_one( $collection, $bulk->spec, $existing, $bulk->set, $bulk->viewer, $values, $bulk->errorViewer, $bulk->lock_rows ) ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}

		return true;
	}

	public function transaction( callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		return $this->current(
			function () use ( $fn ): mixed {
				try {
					return $this->store->transaction( $fn );
				} catch ( \Throwable $e ) {
					Access::clearCache();
					throw $e;
				}
			}
		);
	}

	public function reading( callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		$store = $this->store;

		return $this->current( static fn () => $store instanceof Wp\CompositeStore ? $store->db->reading( $fn ) : $store->transaction( $fn ) );
	}

	public function snapshot( callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		$store = $this->store;

		return $this->current( static fn () => $store instanceof Wp\CompositeStore ? $store->db->snapshot( $fn ) : $store->transaction( $fn ) );
	}

	public function promoteDue(): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$now = Js::iso( Js::now() );
		$out = array();
		foreach ( $this->schema->collections() as $name => $spec ) {
			if ( $spec['drafts'] ?? false ) {
				$pks = $this->store->promoteDue( (string) $name, $now );
				if ( array() !== $pks ) {
					$out[ $name ] = $pks;
					Realtime\Module::promoted( (string) $name, $pks );
					foreach ( $pks as $pk ) {
						$this->afterPromotion( (string) $name, $pk );
					}
				}
			}
		}

		return $out;
	}

	public function findMany( string $collection, array|JsObject $opts = array(), ?Viewer $viewer = null ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->current(
			function () use ( $collection, $opts, $viewer ): array {
				$opts = Seam::query( $collection, $opts, $this->schema );
				$rows = $this->fetch( $collection, $opts, '', $viewer );

				return $this->project( $rows, $collection, $opts, '' );
			}
		);
	}

	public function findFirst( string $collection, array|JsObject $opts = array(), ?Viewer $viewer = null ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$opts = Seam::query( $collection, $opts, $this->schema );
		return $this->findMany( $collection, array( 'limit' => 1 ) + $opts, $viewer )[0] ?? null;
	}

	private function fetch( string $collection, array &$opts, string $ptr, ?Viewer $viewer, ?array $partition = null, array $guards = array(), ?array &$decoded = null, bool $forUpdate = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$published_only = false;
		$decoded        = $this->select_decoded( $collection, $opts, $ptr, $viewer, $partition, $guards, prune: true, published_only: $published_only, forUpdate: $forUpdate ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$named = Render\Reads::recording() ? $this->named( $collection, $opts, $partition, $published_only ) : null;
		$rows  = Render\Reads::exact( $collection, null !== $named && count( $decoded ) === $named, static fn (): array => Extensions::read( $decoded, $collection, $viewer ) );
		if ( isset( $opts['with'] ) && array() !== $rows ) {
			$rows = $this->attach( $collection, $rows, $opts['with'], $ptr . '/with', $viewer, $decoded );
		}

		return $rows;
	}

	private function named( string $collection, array $opts, ?array $partition, bool $published_only ): ?int {
		if ( $this->localized( $collection ) ) {
			return null;
		}
		$spec   = $this->schema->collection( $collection );
		$pk     = (string) $spec['primaryKey'];
		$unique = array();
		if ( ! ( $spec['hierarchical'] ?? false ) ) {
			foreach ( $spec['columns'] as $name => $column ) {
				if ( ( $column['unique'] ?? false ) && (string) $name !== $pk ) {
					$unique[ (string) $name ] = true;
				}
			}
		}
		$one   = static fn ( mixed $v ): bool => is_int( $v ) || is_string( $v ) || ( is_float( $v ) && floor( $v ) === $v );
		$where = is_array( $opts['where'] ?? null ) ? $opts['where'] : array();
		$by = array_intersect_key( null !== $partition ? array( $partition[0] => array( 'in' => $partition[1] ) ) : $where, array( $pk => true ) + $unique );
		foreach ( $by as $column => $value ) {
			if ( is_array( $value ) && array_keys( $value ) === array( 'eq' ) ) {
				$value = $value['eq'];
			}
			$count = match ( true ) {
				$one( $value ) => 1,
				is_array( $value ) && array_keys( $value ) === array( 'in' ) && is_array( $value['in'] ) && array_is_list( $value['in'] )
					&& array_filter( $value['in'], static fn ( mixed $v ): bool => ! $one( $v ) ) === array() => count( array_unique( array_map( self::key( ... ), $value['in'] ) ) ),
				default => null,
			};
			if ( null !== $count && ( $column === $pk || ! ( $spec['drafts'] ?? false ) || $published_only ) ) {
				return $count;
			}
		}

		return null;
	}

	private function drafts_hidden( array $spec, array $rule, Viewer $viewer ): bool {
		return ( $spec['drafts'] ?? false ) && Access::isShorthand( $rule ) && ! ( $spec['native'] ?? false )
			&& ( null === $viewer->user || Schema::roleRank( $viewer->user['role'] ) < Schema::roleRank( 'editor' ) );
	}

	private function select_decoded( string $collection, array &$opts, string $ptr, ?Viewer $viewer, ?array $partition = null, array $guards = array(), ?Viewer $filter_viewer = null, bool $prune = false, ?bool &$published_only = null, bool $forUpdate = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		return $this->current(
			function () use ( $collection, &$opts, $ptr, $viewer, $partition, $guards, $filter_viewer, $prune, &$published_only, $forUpdate ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$spec = $this->schema->hasCollection( $collection ) ? $this->schema->collection( $collection ) : null;
				$only = null;
				$q    = $this->compile_read( $collection, $opts, $ptr, $viewer, $partition, $guards, $filter_viewer, $prune, $only, $published_only, forUpdate: $forUpdate ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				if ( null !== $partition && array() === $partition[1] ) {
					return array();
				}
				$columns = null === $only ? $spec['columns'] : array_intersect_key( $spec['columns'], $only );

				return array_map(
					static fn ( array $raw ) => Schema::decodeRow( $columns, $raw ),
					$this->with_links( $collection, $this->store->select( $collection, $q ), $only, $forUpdate ), // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				);
			}
		);
	}

	private function selected( string $collection, array $opts, ?Viewer $viewer, ?array $partition ): ?array {
		$columns = $opts['columns'] ?? null;
		$spec    = $this->schema->collection( $collection );
		$known   = $spec['columns'];
		if ( ! is_array( $columns ) || ( array() !== $columns && array_is_list( $columns ) ) || array_diff_key( $columns, $known ) !== array() ) {
			return null;
		}
		$extra = Extensions::readColumns( $collection, $viewer );
		if ( null === $extra ) {
			return null;
		}
		if ( null !== $viewer ) {
			foreach ( $known as $def ) {
				if ( isset( $def['access']['read'] ) && ! Access::isShorthand( $def['access']['read'] ) ) {
					return null;
				}
			}
		}
		$included = array_keys( array_filter( $columns, static fn ( $on ) => true === $on ) );
		$keep     = array() !== $included ? $included : array_keys( array_diff_key( $known, array_filter( $columns, static fn ( $on ) => false === $on ) ) );
		$keep[]   = $spec['primaryKey'];
		if ( null !== $partition ) {
			$keep[] = $partition[0];
		}
		$relations = $spec['relations'] ?? array();
		foreach ( is_array( $opts['with'] ?? null ) ? $opts['with'] : array() as $name => $on ) {
			if ( false === $on || null === $on ) {
				continue;
			}
			$keep[] = (string) $name;
			if ( isset( $relations[ $name ] ) && ! isset( $relations[ $name ]['through'] ) ) {
				$keep[] = (string) $relations[ $name ]['from'];
			}
		}
		array_push( $keep, ...$extra );
		if ( $this->localized( $collection ) ) {
			array_push( $keep, 'locale', 'translations' );
		}

		return array_fill_keys( array_keys( array_intersect_key( $known, array_flip( array_map( 'strval', $keep ) ) ) ), true );
	}

	public function countQuery( string $collection, mixed $where = null, ?Viewer $viewer = null, array $extra = array(), bool $forUpdate = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		return $this->current(
			function () use ( $collection, $where, $viewer, $extra, $forUpdate ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$opts = Seam::query( $collection, ( null === $where ? array() : array( 'where' => $where ) ) + $extra, $this->schema );
				// The inner SELECT scans the referencing rows and their index ranges. Locking only the
				// aggregate would leave the inner read on the transaction's old snapshot.
				$q        = $this->compile_read( $collection, $opts, '', $viewer, count: true, forUpdate: $forUpdate ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$q['sql'] = 'SELECT COUNT(*) AS n FROM (' . $q['sql'] . ') first_count';

				return $q;
			}
		);
	}

	public function count( string $collection, mixed $where = null, ?Viewer $viewer = null, array $extra = array() ): int {
		$q     = $this->countQuery( $collection, $where, $viewer, $extra );
		$store = $this->store;
		if ( ! $store instanceof Wp\CompositeStore ) {
			throw new \LogicException( 'count() needs the WordPress store' );
		}

		Render\Reads::listed( $collection );

		return (int) ( $store->db->run( $q['sql'], $q['params'] )[0]['n'] ?? 0 );
	}

	public function compileClauses( string $collection, string $root_alias, array $opts = array(), ?Viewer $viewer = null, ?array $prebuilt_guards = null, bool $include_base_where = true ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->current(
			function () use ( $collection, $root_alias, $opts, $viewer, $prebuilt_guards, $include_base_where ): array {
				if ( ! $this->schema->hasCollection( $collection ) ) {
					throw HttpError::invalidQuery( "Unknown collection '$collection'" );
				}
				$opts = Seam::query( $collection, $opts, $this->schema );
				$spec = $this->schema->collection( $collection );
				Extensions::query( $collection, $opts, $viewer, '' );
				foreach ( $opts as $k => $_ ) {
					if ( ! in_array( $k, self::QUERY_OPTS, true ) ) {
						throw HttpError::invalidQuery( "Unknown query option '$k'", HttpError::seg( $k ) );
					}
				}
				$deleted = $opts['deleted'] ?? 'exclude';
				if ( ! in_array( $deleted, array( 'exclude', 'include', 'only' ), true ) ) {
					throw HttpError::invalidQuery( "deleted must be 'exclude', 'include', or 'only'", '/deleted' );
				}
				if ( 'exclude' !== $deleted && ! ( $spec['softDelete'] ?? false ) ) {
					throw HttpError::invalidQuery( "`$collection` does not use softDelete", '/deleted' );
				}
				$guards = array();
				if ( 'exclude' !== $deleted && null !== $viewer ) {
					$restore_rule = Access::collectionRules( $spec )['restore'];
					$allowed      = $this->current( fn () => Access::evaluate( $restore_rule, $viewer, 'restore', null, $spec['columns'], $collection ) );
					if ( false === $allowed ) {
						throw Access::deny( $viewer->user, "read deleted $collection rows" );
					}
					if ( is_array( $allowed ) ) {
						$guards[] = $allowed;
					}
				}
				$build = function () use ( $collection, $root_alias, &$opts, $viewer, &$guards, $prebuilt_guards, $deleted, $include_base_where ): array {
					if ( null !== $prebuilt_guards && 'exclude' === $deleted ) {
						array_push( $guards, ...$prebuilt_guards );
					} elseif ( null !== $viewer ) {
						array_push( $guards, ...$this->readGuards( $collection, $viewer, for_select: true, deleted: $deleted ) );
					}
					if ( array_key_exists( 'search', $opts ) ) {
						$search = $opts['search'];
						unset( $opts['search'] );
						if ( null !== $search && ! is_string( $search ) ) {
							throw HttpError::invalidQuery( 'search must be a string', '/search' );
						}
						if ( is_string( $search ) && trim( $search ) !== '' ) {
							array_push( $guards, ...Search\Module::guard( $collection, $search, $viewer, $opts['searchFields'] ?? null ) );
						}
					}
					unset( $opts['searchFields'] );

					return Sql::clauses(
						$this->schema,
						$this->store,
						$collection,
						$root_alias,
						$opts,
						'',
						$guards,
						null === $viewer ? null : fn ( string $target ): array => $this->readGuards( $target, $viewer, for_select: true ),
						$include_base_where
					);
				};

				return 'exclude' !== $deleted ? $this->with_trash_for( $collection, $build ) : $build();
			}
		);
	}

	private function compile_read( string $collection, array &$opts, string $ptr, ?Viewer $viewer, ?array $partition = null, array $guards = array(), ?Viewer $filter_viewer = null, bool $prune = false, ?array &$only = null, ?bool &$published_only = null, bool $count = false, bool $forUpdate = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		return $this->current(
			function () use ( $collection, &$opts, $ptr, $viewer, $partition, $guards, $filter_viewer, $prune, &$only, &$published_only, $count, $forUpdate ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				if ( ! $this->schema->hasCollection( $collection ) ) {
					throw HttpError::invalidQuery( "Unknown collection '$collection'", '' === $ptr ? null : $ptr );
				}
				$spec = $this->schema->collection( $collection );
				Extensions::query( $collection, $opts, $viewer ?? $filter_viewer, $ptr );
				foreach ( $opts as $k => $_ ) {
					if ( ! in_array( $k, self::QUERY_OPTS, true ) ) {
						throw HttpError::invalidQuery( "Unknown query option '$k'", $ptr . HttpError::seg( $k ) );
					}
				}
				$deleted = $opts['deleted'] ?? 'exclude';
				if ( ! in_array( $deleted, array( 'exclude', 'include', 'only' ), true ) ) {
					throw HttpError::invalidQuery( "deleted must be 'exclude', 'include', or 'only'", $ptr . '/deleted' );
				}
				if ( 'exclude' !== $deleted && ! ( $spec['softDelete'] ?? false ) ) {
					throw HttpError::invalidQuery( "`$collection` does not use softDelete", $ptr . '/deleted' );
				}
				if ( 'exclude' !== $deleted && null !== $viewer ) {
					$restore_rule = Access::collectionRules( $spec )['restore'];
					$allowed      = $this->current( fn () => Access::evaluate( $restore_rule, $viewer, 'restore', null, $spec['columns'], $collection ) );
					if ( false === $allowed ) {
						throw Access::deny( $viewer->user, "read deleted $collection rows" );
					}
					if ( is_array( $allowed ) ) {
						$guards[] = $allowed;
					}
				}
				$build = function () use ( $collection, &$opts, $ptr, $viewer, $partition, &$guards, $filter_viewer, $prune, &$only, &$published_only, $spec, $deleted, $count, $forUpdate ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					if ( null !== $viewer ) {
						$single_id = self::single_post_id( $spec, $opts['where'] ?? null );
						$read      = fn (): array => $this->readGuards( $collection, $viewer, for_select: true, deleted: $deleted );
						$resolved  = null !== $single_id && $this->store instanceof Wp\CompositeStore && $this->store->isPostBacked( $collection )
							? $this->store->posts->withPasswordPostId( $single_id, $read )
							: $read();
						array_push( $guards, ...$resolved );
					}
					if ( null !== $published_only && Render\Reads::recording() && ( $spec['drafts'] ?? false ) ) {
						foreach ( array( $opts['where'] ?? null, ...$guards ) as $filter ) {
							if ( is_array( $filter ) && in_array( $filter['status'] ?? null, array( 'published', array( 'eq' => 'published' ) ), true ) ) {
								$published_only = true;
								break;
							}
						}
					}
					$fv = $filter_viewer ?? $viewer;
					if ( array_key_exists( 'search', $opts ) ) {
						$search = $opts['search'];
						unset( $opts['search'] );
						if ( null !== $search && ! is_string( $search ) ) {
							throw HttpError::invalidQuery( 'search must be a string', $ptr . '/search' );
						}
						if ( is_string( $search ) && trim( $search ) !== '' ) {
							array_push( $guards, ...Search\Module::guard( $collection, $search, $fv, $opts['searchFields'] ?? null ) );
						}
					}
					unset( $opts['searchFields'] );
					$only = match ( true ) {
						$count => array( $spec['primaryKey'] => true ),
						$prune => $this->selected( $collection, $opts, $viewer, $partition ),
						default => null,
					};

					return Sql::select(
						$this->schema,
						$this->store,
						$collection,
						$opts,
						$partition,
						$ptr,
						$guards,
						null === $fv ? null : fn ( string $target ): array => $this->readGuards( $target, $fv, for_select: true ),
						$only,
						$forUpdate // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					);
				};

				return 'exclude' !== $deleted ? $this->with_trash_for( $collection, $build ) : $build();
			}
		);
	}

	private function present( array $rows, string $collection, ?Viewer $viewer ): array {
		Extensions::lookup( $collection, array_column( $rows, $this->schema->collection( $collection )['primaryKey'] ) );

		return Extensions::read( $rows, $collection, $viewer );
	}

	public function permits( string $collection, string $op, int|string $pk, Viewer $viewer, ?array $data = null ): bool {
		try {
			$read   = fn (): array => 'read' === $op ? $this->readGuards( $collection, $viewer, for_select: true ) : $this->write_guards( $collection, $op, $viewer, $data );
			$guards = 'read' === $op && is_numeric( $pk ) && $this->store instanceof Wp\CompositeStore && $this->store->isPostBacked( $collection )
				? $this->store->posts->withPasswordPostId( (int) $pk, $read )
				: $read();
		} catch ( HttpError ) {
			return false;
		}

		return $this->keys_matching( $collection, array( $this->schema->collection( $collection )['primaryKey'] => $pk ), $guards ) !== array();
	}

	private static function single_post_id( array $spec, mixed $where ): ?int {
		if ( ! is_array( $where ) ) {
			return null;
		}
		$pk = (string) $spec['primaryKey'];
		if ( ( $spec['columns'][ $pk ]['type'] ?? '' ) !== 'integer' || ! array_key_exists( $pk, $where ) ) {
			return null;
		}
		$val = $where[ $pk ];
		if ( is_array( $val ) && array_keys( $val ) === array( 'eq' ) ) {
			$val = $val['eq'];
		}
		if ( is_int( $val ) && $val > 0 ) {
			return $val;
		}
		if ( is_string( $val ) && preg_match( '/^[1-9]\d{0,17}$/D', $val ) === 1 ) {
			return (int) $val;
		}

		return null;
	}

	public function permittedKeys( string $collection, string $op, Viewer $viewer, ?int $candidate = null, ?\Closure &$remaining = null ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$remaining = null;
		$read      = $this->preparePermittedKeys( $collection, $op, $viewer );
		return null === $read ? null : $read( $candidate, $remaining );
	}

	public function prepareAccess( string $collection, string $op, Viewer $viewer, bool $validate = false ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$spec        = $this->schema->collection( $collection );
		$rule_guards = array();
		if ( 'read' === $op ) {
			$rule = Access::collectionRules( $spec )['read'];
			$r    = $this->current( fn () => Access::evaluate( $rule, $viewer, 'read', null, $spec['columns'], $collection ) );
			if ( false === $r ) {
				throw Access::deny( $viewer->user, "read $collection" );
			}
			$rule_guards = is_array( $r ) ? array( $r ) : array();
			if ( $this->drafts_hidden( $spec, $rule, $viewer ) ) {
				$rule_guards[] = array( 'status' => 'published' );
			}
			$guards = array( ...$rule_guards, ...$this->store->readGuards( $collection, $viewer, array() !== $rule_guards ) );
		} else {
			$guards = $this->write_guards( $collection, $op, $viewer, null );
		}
		if ( array() === $guards ) {
			return null;
		}
		$pk          = $spec['primaryKey'];
		$query       = $validate ? $this->current( fn () => $this->key_query( $collection, null, $guards ) ) : null;
		$post_backed = 'read' === $op && $this->store instanceof Wp\CompositeStore && $this->store->isPostBacked( $collection );

		return array(
			'guards'  => $guards,
			'check'   => function ( int|string $id ) use ( $collection, $pk, $guards, $rule_guards, $viewer, $post_backed ): bool {
				if ( $this->keys_matching( $collection, array( $pk => $id ), $guards ) !== array() ) {
					return true;
				}
				if ( ! $post_backed || ! is_numeric( $id ) || ! Wp\WpPostStore::hasPostPassCookie() ) {
					return false;
				}
				$store        = $this->store;
				$store_guards = $store->posts->withPasswordPostId(
					(int) $id,
					fn (): array => $this->store->readGuards( $collection, $viewer, true )
				);

				return $this->keys_matching( $collection, array( $pk => $id ), array( ...$rule_guards, ...$store_guards ) ) !== array();
			},
			'hasAny'  => fn (): bool => $this->keys_matching_limit( $collection, $guards, 1 ) !== array(),
			'clauses' => fn ( string $root_alias, bool $include_base_where = true ): array => $this->current(
				fn (): array => Sql::clauses( $this->schema, $this->store, $collection, $root_alias, array(), '', $guards, null, $include_base_where )
			),
			'all'     => fn (): array => $this->keys_matching( $collection, null, $guards, $query ),
		);
	}

	public function preparePermittedKeys( string $collection, string $op, Viewer $viewer, bool $validate = false ): ?\Closure { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$access = $this->prepareAccess( $collection, $op, $viewer, $validate );
		if ( null === $access ) {
			return null;
		}
		$spec = $this->schema->collection( $collection );
		$pk   = $spec['primaryKey'];
		$all  = $access['all'];

		return function ( ?int $candidate, ?\Closure &$remaining ) use ( $collection, $access, $pk, $spec, $all ): array {
			if ( null !== $candidate && 'integer' === $spec['columns'][ $pk ]['type'] ) {
				$remaining = $all;
				return $this->keys_matching( $collection, array( $pk => $candidate ), $access['guards'] );
			}
			return $all();
		};
	}

	private function keys_matching( string $collection, ?array $where, array $guards, ?array $query = null ): array {
		return $this->current(
			fn () => array_column(
				$this->store->select( $collection, $query ?? $this->key_query( $collection, $where, $guards ) ),
				$this->schema->collection( $collection )['primaryKey'],
			)
		);
	}

	private function keys_matching_limit( string $collection, array $guards, int $limit ): array {
		$pk = $this->schema->collection( $collection )['primaryKey'];

		return $this->current(
			fn () => array_column(
				$this->store->select(
					$collection,
					Sql::select( $this->schema, $this->store, $collection, array( 'limit' => $limit ), guards: $guards, only: array( $pk => true ) ),
				),
				$pk,
			)
		);
	}

	private function key_query( string $collection, ?array $where, array $guards, bool $forUpdate = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$pk = $this->schema->collection( $collection )['primaryKey'];
		return Sql::select( $this->schema, $this->store, $collection, null === $where ? array() : array( 'where' => $where ), guards: $guards, only: array( $pk => true ), forUpdate: $forUpdate ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	public function readScope( string $collection, Viewer $viewer ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->readGuards( $collection, $viewer );
	}

	private function readGuards( string $collection, Viewer $viewer, bool $for_select = false, string $deleted = 'exclude', bool $select_when_restricted = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$spec = $this->schema->collection( $collection );
		$rule = Access::collectionRules( $spec )['read'];
		$r    = $this->current( fn () => Access::evaluate( $rule, $viewer, 'read', null, $spec['columns'], $collection ) );
		if ( false === $r ) {
			throw Access::deny( $viewer->user, "read $collection" );
		}
		$guards = is_array( $r ) ? array( $r ) : array();
		if ( $this->drafts_hidden( $spec, $rule, $viewer ) ) {
			if ( 'exclude' === $deleted ) {
				$guards[] = array( 'status' => 'published' );
			} elseif ( 'include' === $deleted && ( $spec['softDelete'] ?? false ) ) {
				$guards[] = array( 'OR' => array( array( 'status' => 'published' ), array( 'deletedAt' => array( 'isNotNull' => true ) ) ) );
			}
		}

		return array( ...$guards, ...$this->store->readGuards( $collection, $viewer, $for_select || ( $select_when_restricted && array() !== $guards ) ) );
	}

	private function with_links( string $collection, array $raw, ?array $only = null, bool $forUpdate = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$spec = $this->schema->collection( $collection );
		$pk   = $spec['primaryKey'];
		foreach ( array() === $raw ? array() : $spec['columns'] as $name => $col ) {
			if ( 'refList' !== $col['type'] || ( null !== $only && ! isset( $only[ $name ] ) ) ) {
				continue;
			}
			$ids = array();
			foreach ( $this->links()->links( $col['references']['join'], 'owner_id', array_column( $raw, $pk ), $forUpdate ) as $link ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$ids[ $link['owner_id'] ][] = $link['target_id'];
			}
			foreach ( $raw as &$row ) {
				$row[ $name ] = (string) json_encode( $ids[ (int) $row[ $pk ] ] ?? array() );
			}
			unset( $row );
		}

		return $raw;
	}

	private function links(): Links {
		return $this->store instanceof Links ? $this->store : throw new \LogicException( 'This store keeps no ref().many() links' );
	}

	private function attach_through( array $rows, string $name, array $rel, array $opts, string $ptr, ?Viewer $viewer, callable $source_for, string $pk ): array {
		['table' => $join, 'from' => $from, 'to' => $to] = $rel['through'];
		foreach ( array( 'limit', 'offset' ) as $k ) {
			if ( isset( $opts[ $k ] ) && ( ! Js::isInteger( $opts[ $k ] ) || $opts[ $k ] < 0 ) ) {
				throw HttpError::invalidQuery( "$k must be a non-negative integer", $ptr . '/' . $k );
			}
		}
		[$limit, $offset] = array( isset( $opts['limit'] ) ? (int) $opts['limit'] : null, (int) ( $opts['offset'] ?? 0 ) );
		unset( $opts['limit'], $opts['offset'] );
		$owners = array_values( array_unique( array_map( static fn ( array $row ) => (int) $source_for( $row )[ $pk ], $rows ) ) );
		$linked = array();
		foreach ( $this->links()->links( $join, $from, $owners ) as $link ) {
			$linked[ $link[ $from ] ][] = $link[ $to ];
		}
		$target   = $this->schema->collection( $rel['collection'] );
		$child_pk = $target['primaryKey'];
		$ids      = array_values( array_unique( array_merge( array(), ...array_values( $linked ) ) ) );
		$values   = array_map( static fn ( $id ) => Schema::encode( $target['columns'][ $child_pk ], $id, $child_pk, '' ), $ids );
		if ( 'target_id' === $from ) {
			Render\Reads::listed( $rel['collection'] );
		}
		$children   = $this->fetch( $rel['collection'], $opts, $ptr, $viewer, array( $child_pk, $values ), decoded: $child_decoded );
		$child_keys = array_map( static fn ( array $row ) => (int) $row[ $child_pk ], $child_decoded );
		$by_id      = array_combine( $child_keys, $this->project( $children, $rel['collection'], $opts, $ptr ) );
		$rank       = array_flip( $child_keys );
		$sorted     = 'target_id' === $from || isset( $opts['orderBy'] );
		foreach ( $rows as &$row ) {
			$list = array_values( array_filter( $linked[ (int) $source_for( $row )[ $pk ] ] ?? array(), static fn ( int $id ) => isset( $by_id[ $id ] ) ) );
			if ( $sorted ) {
				usort( $list, static fn ( int $a, int $b ) => $rank[ $a ] <=> $rank[ $b ] );
			}
			$row[ $name ] = array_map( static fn ( int $id ) => $by_id[ $id ], array_slice( $list, $offset, $limit ) );
		}
		unset( $row );

		return $rows;
	}

	private function attach( string $collection, array $rows, mixed $with, string $ptr, ?Viewer $viewer, array $decoded ): array {
		if ( ! is_array( $with ) || ( array() !== $with && array_is_list( $with ) ) ) {
			throw HttpError::invalidQuery( 'with must be an object', $ptr );
		}
		$spec      = $this->schema->collection( $collection );
		$relations = $spec['relations'] ?? array();
		$sources    = array_column( $decoded, null, $spec['primaryKey'] );
		$source_for = static fn ( array $row ): array => $sources[ $row[ $spec['primaryKey'] ] ];
		foreach ( $with as $name => $opts ) {
			$name      = (string) $name;
			$rptr      = $ptr . HttpError::seg( $name );
			$media_col = $spec['columns'][ $name ] ?? null;
			if ( null !== $media_col && in_array( $media_col['type'], array( 'media', 'mediaList' ), true ) ) {
				if ( true === $opts ) {
					$rows = $this->populate_media( $rows, $name, 'mediaList' === $media_col['type'] );
				} elseif ( false !== $opts && null !== $opts ) {
					throw HttpError::invalidQuery( 'Media columns take `true`', $rptr );
				}
				continue;
			}
			$rel = $relations[ $name ] ?? throw HttpError::invalidQuery( "Unknown relation '$name'", $rptr );
			if ( false === $opts || null === $opts ) {
				continue;
			}
			$opts = true === $opts ? array() : $opts;
			if ( ! is_array( $opts ) ) {
				throw HttpError::invalidQuery( 'Relation options must be true or an object', $rptr );
			}
			if ( isset( $rel['through'] ) ) {
				$rows = $this->attach_through( $rows, $name, $rel, $opts, $rptr, $viewer, $source_for, $spec['primaryKey'] );
				continue;
			}
			$parent_pk      = $spec['primaryKey'];
			$localized_many = 'many' === $rel['kind'] && $this->localized( $collection ) && $this->localized( $rel['collection'] );
			$per_locale     = $localized_many && ! array_key_exists( 'locale', $opts );
			$by_group       = $localized_many && $rel['from'] === $parent_pk;
			$default        = $per_locale ? $this->schema->locales()['default'] : null;
			$bucket_of      = static fn ( array $source ): string => $per_locale ? (string) ( $source['locale'] ?? $default ) : '';
			$window_of = static function ( array $source ) use ( $by_group, $parent_pk, $rel ): string {
				if ( ! $by_group ) {
					return self::key( $source[ $rel['from'] ] );
				}
				$members = array_values( Locale\Module::members( $source, $parent_pk ) );
				usort( $members, static fn ( $a, $b ) => strcmp( self::key( $a ), self::key( $b ) ) );

				return self::key( $members[0] ?? $source[ $parent_pk ] );
			};
			$buckets   = array();
			foreach ( $rows as $row ) {
				$source               = $source_for( $row );
				$bucket               = $bucket_of( $source );
				$buckets[ $bucket ] ??= array();
				$window               = $window_of( $source );
				foreach ( $by_group ? Locale\Module::members( $source, $parent_pk ) : array( $source[ $rel['from'] ] ) as $v ) {
					if ( null !== $v ) {
						$buckets[ $bucket ][ self::key( $v ) ] = array( $v, $window );
					}
				}
			}
			if ( array() === $buckets ) {
				$buckets[ $per_locale ? (string) $default : '' ] = array();
			}
			$target_cols = $this->schema->collection( $rel['collection'] )['columns'];
			$child_pk    = $this->schema->collection( $rel['collection'] )['primaryKey'];
			$groups      = array();
			foreach ( $buckets as $bucket => $keys ) {
				$bucket_opts   = $per_locale ? array( 'locale' => (string) $bucket ) + $opts : $opts;
				$values        = array_map(
					static fn ( array $k ) => Schema::encode( array( 'type' => $target_cols[ $rel['to'] ]['type'] ), $k[0], $rel['to'], '' ),
					array_values( $keys ),
				);
				$partition     = $by_group ? array( $rel['to'], $values, array_column( array_values( $keys ), 1 ) ) : array( $rel['to'], $values );
				$children      = $this->fetch( $rel['collection'], $bucket_opts, $rptr, $viewer, $partition, decoded: $child_decoded );
				$child_sources = array_column( $child_decoded, null, $child_pk );
				foreach ( $this->project( $children, $rel['collection'], $bucket_opts, $rptr ) as $i => $child ) {
					$to = self::key( $child_sources[ $children[ $i ][ $child_pk ] ][ $rel['to'] ] );
					$groups[ $bucket ][ $keys[ $to ][1] ?? $to ][] = $child;
				}
			}
			foreach ( $rows as &$row ) {
				$source       = $source_for( $row );
				$group        = null === $source[ $rel['from'] ] ? array() : ( $groups[ $bucket_of( $source ) ][ $window_of( $source ) ] ?? array() );
				$row[ $name ] = 'many' === $rel['kind'] ? $group : ( $group[0] ?? null );
			}
			unset( $row );
		}

		return $rows;
	}

	private function localized( string $collection ): bool {
		return $this->schema->locales() !== null && ( $this->schema->collection( $collection )['localized'] ?? false );
	}

	private function populate_media( array $rows, string $col, bool $list ): array { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.listFound -- Preserve the existing PHP parameter name.
		$ids = array();
		foreach ( $rows as $row ) {
			if ( ! array_key_exists( $col, $row ) ) {
				continue;
			}
			foreach ( $list ? ( $row[ $col ] ?? array() ) : array( $row[ $col ] ) as $id ) {
				if ( null !== $id ) {
					$ids[ $id ] = true;
				}
			}
		}
		$media = $this->media->getMany( array_keys( $ids ) );
		foreach ( $rows as &$row ) {
			if ( ! array_key_exists( $col, $row ) ) {
				continue;
			}
			if ( $list ) {
				$row[ $col ] = null === $row[ $col ] ? null : array_values( array_filter( array_map( static fn ( $id ) => $media[ $id ] ?? null, $row[ $col ] ) ) );
			} else {
				$row[ $col ] = null === $row[ $col ] ? null : ( $media[ $row[ $col ] ] ?? null );
			}
		}
		unset( $row );

		return $rows;
	}

	private function project( array $rows, string $collection, array $opts, string $ptr ): array {
		$columns = $opts['columns'] ?? null;
		if ( null === $columns ) {
			return $rows;
		}
		$known = $this->schema->collection( $collection )['columns'];
		if ( ! is_array( $columns ) || ( array() !== $columns && array_is_list( $columns ) ) ) {
			throw HttpError::invalidQuery( 'columns must be an object', $ptr . '/columns' );
		}
		foreach ( $columns as $name => $on ) {
			if ( ! isset( $known[ $name ] ) ) {
				throw HttpError::invalidQuery( "Unknown column '$name'", $ptr . '/columns' . HttpError::seg( $name ) );
			}
		}
		$included = array_keys( array_filter( $columns, static fn ( $on ) => true === $on ) );
		$drop     = array() !== $included
			? array_diff( array_keys( $known ), $included )
			: array_keys( array_filter( $columns, static fn ( $on ) => false === $on ) );
		$with = is_array( $opts['with'] ?? null ) ? array_keys( array_filter( $opts['with'], static fn ( $on ) => false !== $on && null !== $on ) ) : array();
		$drop = array_diff( $drop, array_map( 'strval', $with ) );
		$drop = array_flip( $drop );

		return array_map( static fn ( array $row ) => array_diff_key( $row, $drop ), $rows );
	}

	public function insert( string $collection, array|JsObject|JsArray $values, bool $returning = false, ?Viewer $viewer = null, ?callable $around = null ): ?array {
		$values = Seam::container( $values );
		$rows   = array() !== $values && array_is_list( $values ) ? array_map( fn ( $r ) => Seam::toPhp( $r, $this->schema->collection( $collection )['columns'] ), $values ) : array( Seam::toPhp( $values, $this->schema->collection( $collection )['columns'] ) );

		return $this->nested(
			function () use ( $collection, $rows, $returning, $viewer, $around ) {
				$spec = $this->schema->collection( $collection );
				$out  = array();
				foreach ( $rows as $data ) {
					if ( ! is_array( $data ) || ( array() !== $data && array_is_list( $data ) ) ) {
						throw HttpError::invalidInput( 'Each row must be an object', '' );
					}
					$data = array_filter( $data, static fn ( mixed $v ): bool => JsUndefined::Value !== $v );
					$data = Schema::resolveAliases( $spec, $data );
					$out[] = Js::atInstant( fn () => $this->create_one( $collection, $spec, $data, $viewer, $around ) );
				}

				return $returning ? $this->present( $out, $collection, $viewer ) : null;
			}
		);
	}

	public function update( string $collection, array|JsObject $set, array|JsObject $where, bool $returning = false, ?Viewer $viewer = null, ?Viewer $errorViewer = null ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		[$set, $where] = array( Seam::container( $set ), Seam::filter( $collection, $where, $this->schema ) );
		$set = Seam::toPhp( $set, $this->schema->collection( $collection )['columns'] );
		if ( is_array( $set ) ) {
			$set = array_filter( $set, static fn ( mixed $v ): bool => JsUndefined::Value !== $v );
		}
		$set = Schema::resolveAliases( $this->schema->collection( $collection ), $set );
		return $this->nested(
			function () use ( $collection, $set, $where, $returning, $viewer, $errorViewer ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$spec   = $this->schema->collection( $collection );
				$guards = null === $viewer ? array() : $this->write_guards( $collection, 'update', $viewer, $set );
				$out    = array();
				$opts   = array( 'where' => $where );
				$lock_rows = null === $viewer && array() !== $where
					&& $this->store instanceof Wp\CompositeStore && $this->store->isTableBacked( $collection );
				$rows         = $this->select_decoded( $collection, $opts, '', null, null, $guards, $viewer, forUpdate: $lock_rows || ( null !== $viewer && array() !== $this->deleting ) );
				$pk           = $spec['primaryKey'];
				$bulk         = new BulkUpdate( $collection, $spec, $set, $viewer, array_map( static fn ( array $row ) => self::key( $row[ $pk ] ), $rows ), $errorViewer, $lock_rows ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$this->bulk[] = $bulk;
				try {
					foreach ( $rows as $existing ) {
						$key = self::key( $existing[ $pk ] );
						if ( isset( $bulk->done[ $key ] ) ) {
							$out[] = $bulk->done[ $key ];
							continue;
						}
						unset( $bulk->pending[ $key ] );
						$bulk->current = $key;
						$out[]         = Js::atInstant( fn () => $this->update_one( $collection, $spec, $existing, $set, $viewer, errorViewer: $errorViewer, lock_rows: $lock_rows ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					}
				} finally {
					array_pop( $this->bulk );
				}

				return $returning ? $this->present( $out, $collection, $viewer ) : null;
			}
		);
	}

	public function delete( string $collection, array|JsObject $where, bool $returning = false, ?Viewer $viewer = null ): ?array {
		$where = Seam::filter( $collection, $where, $this->schema );
		return $this->nested(
			function () use ( $collection, $where, $returning, $viewer ) {
				$guards = null === $viewer ? array() : $this->write_guards( $collection, 'delete', $viewer, null );
				$opts   = array( 'where' => $where );
				$rows   = $this->select_decoded( $collection, $opts, '', null, null, $guards, $viewer, forUpdate: null !== $viewer );
				$out    = $this->delete_rows( $collection, $rows, $viewer );

				return $returning ? $this->present( $out, $collection, $viewer ) : null;
			}
		);
	}

	public function restore( string $collection, array|JsObject $where, bool $returning = false, ?Viewer $viewer = null ): ?array {
		$where = Seam::filter( $collection, $where, $this->schema );
		return $this->nested(
			function () use ( $collection, $where, $returning, $viewer ) {
				$spec = $this->schema->collection( $collection );
				if ( ! ( $spec['softDelete'] ?? false ) ) {
					throw HttpError::invalidQuery( "`$collection` does not use softDelete" );
				}
				$guards = null === $viewer ? array() : $this->write_guards( $collection, 'restore', $viewer, null );
				$opts   = array(
					'where'   => $where,
					'deleted' => 'only',
				);
				$rows   = $this->select_decoded( $collection, $opts, '', null, null, $guards, $viewer );
				$out    = array();
				foreach ( $rows as $row ) {
					$out[] = $this->restore_one( $collection, $row, $viewer );
				}

				return $returning ? $this->present( $out, $collection, $viewer ) : null;
			}
		);
	}

	public function purge( string $collection, array|JsObject $where, bool $returning = false, ?Viewer $viewer = null, bool $onlyDeleted = false ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$where = Seam::filter( $collection, $where, $this->schema );
		return $this->nested(
			function () use ( $collection, $where, $returning, $viewer, $onlyDeleted ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$spec   = $this->schema->collection( $collection );
				$guards = null === $viewer ? array() : $this->write_guards( $collection, 'purge', $viewer, null );
				$opts   = array( 'where' => $where );
				if ( $spec['softDelete'] ?? false ) {
					$opts['deleted'] = $onlyDeleted ? 'only' : 'include'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				}
				$rows = $this->select_decoded( $collection, $opts, '', null, null, $guards, $viewer, forUpdate: null !== $viewer );
				$this->purge_rows( $collection, $rows, $viewer );

				return $returning ? $this->present( $rows, $collection, $viewer ) : null;
			}
		);
	}

	private function write_guards( string $collection, string $op, Viewer $viewer, ?array $data ): array {
		$r = $this->current( fn () => Access::evaluate( Access::collectionRules( $this->schema->collection( $collection ) )[ $op ], $viewer, $op, $data, $this->schema->collection( $collection )['columns'], $collection ) );
		if ( false === $r ) {
			throw Access::deny( $viewer->user, "$op $collection rows" );
		}

		return is_array( $r ) ? array( $r ) : array();
	}

	public function withDefaults( string $collection, array $data, ?Viewer $viewer = null ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->current(
			function () use ( $collection, $data, $viewer ): array {
				$columns     = $this->schema->collection( $collection )['columns'];
				$generations = array();
				foreach ( $columns as $name => $col ) {
					if ( ! array_key_exists( $name, $data ) && isset( $col['default'] ) ) {
						$generations[ $name ] = $col['default'];
					}
				}
				$this->requireGeneratedVisibility( $collection, $generations, $viewer );
				foreach ( $generations as $name => $generation ) {
					$data[ $name ] = Schema::generate( $generation, $columns[ $name ] );
				}

				return $data;
			}
		);
	}

	private function create_one( string $collection, array $spec, array $data, ?Viewer $viewer, ?callable $around = null ): array {
		$columns  = $spec['columns'];
		$provided = $data;
		Extensions::input( 'create', $collection, $data, null, $viewer, $provided );
		$this->reject_unknown( $columns, $data );
		$status_given = array_key_exists( 'status', $data );
		$data         = $this->withDefaults( $collection, $data, $viewer );
		if ( isset( $columns['author'] ) && ( $columns['author']['system'] ?? false ) && ( $columns['author']['readOnly'] ?? false ) && ! array_key_exists( 'author', $data ) ) {
			$data['author'] = $this->actor['id'] ?? null;
		}
		if ( $spec['drafts'] ?? false ) {
			$data = $this->draft_rules( $data, $status_given ? null : 'published', null );
		}
		Extensions::write( 'create', $collection, $data, null, $viewer, $provided );
		$this->reject_unknown( $columns, $data, null, true );
		$fills = $spec['beforeCreateFills'] ?? array();
		foreach ( $columns as $name => $col ) {
			if ( Schema::isRequired( $col ) && ! array_key_exists( $name, $data ) && ! in_array( $name, $fills, true )
				&& ( $spec['slug'] ?? null ) !== $name ) {
				throw HttpError::invalidInput( "$name is required", HttpError::seg( $name ) );
			}
		}
		if ( null !== $viewer ) {
			$this->current( fn () => Access::require( Access::collectionRules( $spec )['create'], $viewer, 'create', $data, "create $collection rows", $columns ) );
		}
		$write = fn (): array => $this->persist_create( $collection, $spec, $data, $viewer );

		return null === $around ? $write() : $around( $write );
	}

	private function persist_create( string $collection, array $spec, array $data, ?Viewer $viewer ): array {
		$columns = $spec['columns'];
		$ctx     = $this->hookCtx();
		if ( isset( $spec['hooks']['beforeCreate'] ) ) {
			$slot = $spec['hooks']['beforeCreate'];
			if ( is_string( $slot ) ) {
				$fn = '\\SpacePressApp\\' . $slot;
				[$data, $runtime] = RuntimeSchema\Loader::split( $spec, $data, RuntimeSchema\Loader::compiled() ?? array( 'collections' => array() ) );
				$js_ctx           = Seam::ctx( $ctx + array( 'data' => $data ), $columns );
				$result           = $fn( $js_ctx );
				$data             = Seam::rowToPhp( $collection, $result instanceof JsObject ? $result : $js_ctx->p['data'] ) + $runtime;
			} else {
				$result = $slot( $data, $ctx );
				if ( is_array( $result ) ) {
					$data = $result; }
			}
			$this->reject_unknown( $columns, $data, null, true );
		}

		$norm = array();
		foreach ( $columns as $name => $col ) {
			$name = (string) $name;
			if ( $this->derives_slug( $spec, $name, $data, ! array_key_exists( $name, $data ) ) ) {
				continue;
			}
			if ( array_key_exists( $name, $data ) ) {
				$norm[ $name ] = Schema::normalize( $col, $data[ $name ], $name, HttpError::seg( $name ) );
			} elseif ( Schema::isRequired( $col ) ) {
				throw HttpError::invalidInput( "$name is required", HttpError::seg( $name ) );
			}
		}
		$this->requireUniqueVisibility( $collection, $norm, $viewer, true );
		$slug_col = $spec['slug'] ?? null;
		if ( null !== $slug_col && ! array_key_exists( $slug_col, $norm ) ) {
			$norm[ $slug_col ] = $this->derive_slug( $collection, $spec, $norm, null );
		}
		$full = $norm + array_fill_keys( array_keys( $columns ), null );
		$this->check_values( $columns, $norm, $full, $viewer );
		$this->requireUniqueVisibility( $collection, $norm, $viewer );

		$insert = $links = array(); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		foreach ( $norm as $name => $v ) {
			if ( 'refList' === $columns[ $name ]['type'] ) {
				$links[ $name ] = $v ?? array();
				continue;
			}
			$insert[ $name ] = Schema::store( $columns[ $name ], $v );
		}
		try {
			$pk = $this->store->insert( $collection, $insert );
			$this->writeLinks( $columns, $pk, $links );
		} catch ( \Throwable $e ) {
			throw $this->store->mapError( $e );
		}
		Access::clearCache();
		[$row, $raw]  = $this->read_by_pk( $collection, $spec, $pk );
		$pk_column    = $spec['primaryKey'];
		$allocatedKey = ( $columns[ $pk_column ]['autoIncrement'] ?? false ) && ! array_key_exists( $pk_column, $insert ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$this->record_revision( $collection, $spec, $pk, $raw, 'create', null, $row, $allocatedKey ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$this->hook( $collection, $spec, 'afterCreate', $row );
		$this->published( $collection, $spec, $row, null );
		Extensions::written( 'create', $collection, $row, null );

		return $row;
	}

	private function update_one( string $collection, array $spec, array $existing, array $patch, ?Viewer $viewer, array $values = array(), ?Viewer $errorViewer = null, bool $lock_rows = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$columns  = $spec['columns'];
		$pk       = $spec['primaryKey'];
		$provided = $patch;
		Extensions::input( 'update', $collection, $patch, $existing, $viewer, $provided );
		$this->check_patch( $spec, $existing, $patch );
		$generations = array();
		foreach ( $columns as $name => $col ) {
			if ( isset( $col['onUpdate'] ) && ! array_key_exists( $name, $patch ) ) {
				$generations[ $name ] = $col['onUpdate'];
			}
		}
		$this->requireGeneratedVisibility( $collection, $generations, $viewer ?? $errorViewer ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		foreach ( $columns as $name => $col ) {
			if ( isset( $col['onUpdate'] ) && ! array_key_exists( $name, $patch ) ) {
				$patch[ $name ] = Schema::generate( $col['onUpdate'], $col );
			}
		}
		if ( ( $spec['drafts'] ?? false ) && ( array_key_exists( 'status', $patch ) || array_key_exists( 'publishedAt', $patch ) ) ) {
			$patch = $this->draft_rules( $patch, null, $existing );
		}
		$previous = $existing;
		Extensions::write( 'update', $collection, $patch, $previous, $viewer, $provided );
		$patch = $values + $patch;
		$this->check_patch( $spec, $previous, $patch, true );
		$ctx = $this->hookCtx();
		if ( isset( $spec['hooks']['beforeUpdate'] ) ) {
			$slot = $spec['hooks']['beforeUpdate'];
			if ( is_string( $slot ) ) {
				$fn                    = '\\SpacePressApp\\' . $slot;
				[$patch, $runtime]     = RuntimeSchema\Loader::split( $spec, $patch, RuntimeSchema\Loader::compiled() ?? array( 'collections' => array() ) );
				$js_ctx                = Seam::ctx( $ctx + array( 'patch' => $patch ), $columns );
				$js_ctx->p['existing'] = Seam::rowToJs( $collection, $existing );
				$result                = $fn( $js_ctx );
				$patch                 = Seam::rowToPhp( $collection, $result instanceof JsObject ? $result : $js_ctx->p['patch'] ) + $runtime;
			} else {
				$result = $slot( $patch, $existing, $ctx );
				if ( is_array( $result ) ) {
					$patch = $result; }
			}
			$this->check_patch( $spec, $previous, $patch, true );
		}
		unset( $patch[ $pk ] );
		$norm = array();
		foreach ( $patch as $name => $value ) {
			$name = (string) $name;
			if ( $this->derives_slug( $spec, $name, $patch, false ) ) {
				continue;
			}
			$norm[ $name ] = Schema::normalize( $columns[ $name ], $value, $name, HttpError::seg( $name ) );
		}
		$slug_col   = $spec['slug'] ?? null;
		$pk_value   = $this->pk_value( $spec, $previous );
		$publishing = ( $spec['drafts'] ?? false )
			&& ( $previous['status'] ?? null ) === 'draft'
			&& in_array( $norm['status'] ?? null, array( 'published', 'scheduled' ), true );
		if ( $publishing && null !== $slug_col ) {
			// WordPress drafts may share slugs. Publication is a new uniqueness operation, even
			// when the readable draft's slug was echoed or omitted from the patch.
			$this->requireUniqueVisibility( $collection, array( $slug_col => $patch[ $slug_col ] ?? $previous[ $slug_col ] ?? null ), $viewer ?? $errorViewer, true ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			if ( ! array_key_exists( $slug_col, $patch ) ) {
				$norm[ $slug_col ] = $previous[ $slug_col ] ?? null;
			}
		}
		$this->requireUniqueVisibility( $collection, $patch, $viewer ?? $errorViewer, existing: $previous ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null !== $slug_col && array_key_exists( $slug_col, $patch ) && ! array_key_exists( $slug_col, $norm ) ) {
			$norm[ $slug_col ] = $this->derive_slug( $collection, $spec, $norm + $previous, $pk_value );
		}
		$this->check_values( $columns, $norm, $norm + $previous, $viewer ?? $errorViewer ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$this->requireUniqueVisibility( $collection, $norm, $viewer ?? $errorViewer, existing: $previous ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$set = $links = array(); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		foreach ( $norm as $name => $v ) {
			if ( 'refList' === $columns[ $name ]['type'] ) {
				$links[ $name ] = $v ?? array();
				continue;
			}
			if ( ! ( $publishing && $name === $slug_col ) && $this->unchangedReadableUnique( $collection, (string) $name, $v, $previous, $viewer ?? $errorViewer ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				continue;
			}
			$set[ $name ] = Schema::store( $columns[ $name ], $v );
		}
		$this->require_incoming_visibility( $collection, $set, $viewer ?? $errorViewer ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		Locale\GroupSync::requireReadableSiblings( $collection, $norm + $previous, $previous, $viewer ?? $errorViewer ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		try {
			$this->store->update( $collection, $pk_value, $set );
			$this->writeLinks( $columns, $pk_value, $links );
		} catch ( \Throwable $e ) {
			throw $this->store->mapError( $e );
		}
		Access::clearCache();
		[$row, $raw] = $this->read_by_pk( $collection, $spec, $pk_value, for_update: $lock_rows );
		$this->record_revision( $collection, $spec, $pk_value, $raw, 'update', $previous, $row );
		$this->hook( $collection, $spec, 'afterUpdate', $row, $previous );
		$this->published( $collection, $spec, $row, $previous );
		Extensions::written( 'update', $collection, $row, $previous, $viewer ?? $errorViewer ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.

		return $row;
	}

	public function writeLinks( array $columns, int|string $pk, array $links ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		foreach ( $links as $name => $ids ) {
			$this->links()->setLinks( $columns[ $name ]['references']['join'], $pk, $ids );
		}
	}

	private function delete_rows( string $collection, array $rows, ?Viewer $viewer, ?string $group = null ): array {
		$root            = null === $this->deleted;
		$this->deleted ??= array();
		$selected_at     = $this->deleteSequence; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		$spec            = $this->schema->collection( $collection );
		$out             = array();
		try {
			foreach ( $rows as $row ) {
				$pk = $this->pk_value( $spec, $row );
				if ( ( $this->deleted[ $collection ][ $pk ] ?? 0 ) <= $selected_at ) {
					$deleted = $this->delete_one( $collection, $spec, $row, $pk, $viewer, $group );
					$out[]   = $deleted ?? $this->deletedRows[ $collection ][ $pk ] ?? $row; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				} else {
					$out[] = $this->deletedRows[ $collection ][ $pk ] ?? $row; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				}
			}

			return $out;
		} finally {
			if ( $root ) {
				$this->deleted        = null;
				$this->deletedRows    = array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				$this->deleteSequence = 0; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			}
		}
	}

	private function delete_one( string $collection, array $spec, array $row, int|string $pk, ?Viewer $viewer, ?string $group = null ): ?array {
		if ( isset( $this->deleting[ $collection ][ $pk ] ) ) {
			return null;
		}
		$this->deleting[ $collection ][ $pk ] = $pk;
		try {
			$existing = $row;
			Extensions::write( 'delete', $collection, $row, $existing, $viewer, $existing );
			$this->hook( $collection, $spec, 'beforeDelete', $row );
			if ( ( $spec['softDelete'] ?? false ) && method_exists( $this->store, 'softDelete' ) ) {
				$group ??= $this->activeDeleteGroup ?? self::uuid(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				$this->soft_referential_actions( $collection, $row, $group, $viewer );
				$at     = Js::iso( Js::now() );
				$userId = $this->actor['id'] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				try {
					$this->store->softDelete( $collection, $pk, $at, is_int( $userId ) ? $userId : null, $group ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				} catch ( \Throwable $e ) {
					throw $this->store->mapError( $e );
				}
				Access::clearCache();
				$row['deletedAt'] = $at;
				$row['deletedBy'] = is_int( $userId ) ? $userId : null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				if ( array_key_exists( 'deletedGroup', $row ) ) {
					$row['deletedGroup'] = $group;
				}
				if ( array_key_exists( '_live', $row ) ) {
					$row['_live'] = null;
				}
				$this->deleted[ $collection ][ $pk ]     = ++$this->deleteSequence; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				$this->deletedRows[ $collection ][ $pk ] = $row; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				if ( $spec['revisions'] ?? false ) {
					[, $raw_deleted] = $this->read_by_pk( $collection, $spec, $pk, deleted: 'include' );
					$this->record_revision( $collection, $spec, $pk, $raw_deleted, 'delete', $existing, $row );
				}
				$this->hook( $collection, $spec, 'afterDelete', $row );
				Extensions::written( 'delete', $collection, $row, $existing );

				return $row;
			}
			$this->referential_actions( $collection, $row, $viewer );
			try {
				$this->store->delete( $collection, $pk );
			} catch ( \Throwable $e ) {
				throw $this->store->mapError( $e );
			}
			Access::clearCache();
			$this->deleted[ $collection ][ $pk ]     = ++$this->deleteSequence; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			$this->deletedRows[ $collection ][ $pk ] = $row; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			$this->hook( $collection, $spec, 'afterDelete', $row );
			Extensions::written( 'delete', $collection, $row, $existing );

			return $row;
		} finally {
			unset( $this->deleting[ $collection ][ $pk ] );
		}
	}

	private function restore_one( string $collection, array $row, ?Viewer $viewer, bool $cascade_children = true ): array {
		$spec     = $this->schema->collection( $collection );
		$pk_value = $this->pk_value( $spec, $row );
		$group    = is_string( $row['deletedGroup'] ?? null ) && '' !== $row['deletedGroup'] ? $row['deletedGroup'] : null;
		$this->hook( $collection, $spec, 'beforeRestore', $row );
		try {
			$this->store->restore( $collection, $pk_value );
		} catch ( \Throwable $e ) {
			throw $this->store->mapError( $e );
		}
		Access::clearCache();
		if ( $cascade_children && ! $this->restoringGroup && null !== $group ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			$this->restore_group_children( $collection, $pk_value, $group, $viewer );
		}
		[$restored, $raw_restored] = $this->read_by_pk( $collection, $spec, $pk_value );
		$this->record_revision( $collection, $spec, $pk_value, $raw_restored, 'restore', $row, $restored );
		$this->hook( $collection, $spec, 'afterRestore', $restored );
		Extensions::written( 'update', $collection, $restored, $row );

		return $restored;
	}

	private function restore_group_children( string $parent_collection, int|string $parent_pk, string $group, ?Viewer $viewer ): void {
		$prev                 = $this->restoringGroup; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		$this->restoringGroup = true; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		try {
			foreach ( $this->schema->kinds() as $child => $cspec ) {
				if ( ! ( $cspec['softDelete'] ?? false ) || ! isset( $cspec['columns']['deletedGroup'] ) ) {
					continue;
				}
				$opts       = array(
					'where'   => array( 'deletedGroup' => $group ),
					'deleted' => 'only',
				);
				$dependents = $this->select_decoded( (string) $child, $opts, '', null );
				$cpk        = $cspec['primaryKey'];
				foreach ( $dependents as $dep ) {
					if ( (string) $child === $parent_collection && (string) $dep[ $cpk ] === (string) $parent_pk ) {
						continue;
					}
					if ( null !== $viewer ) {
						try {
							$restored = $this->restore( (string) $child, array( $cpk => $dep[ $cpk ] ), true, $viewer ) ?? array();
						} catch ( \Throwable $e ) {
							error_log( '[spacepress] a restore side effect refused: ' . $e::class . ': ' . $e->getMessage() );
							throw self::hidden_reference();
						}
						if ( count( $restored ) !== 1 ) {
							throw self::hidden_reference();
						}
					} else {
						$this->nested( fn () => $this->restore_one( (string) $child, $dep, null, cascade_children: false ) );
					}
				}
			}
		} finally {
			$this->restoringGroup = $prev; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
	}

	private function purge_rows( string $collection, array $rows, ?Viewer $viewer ): void {
		$root            = null === $this->deleted;
		$this->deleted ??= array();
		$selected_at     = $this->deleteSequence; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		$spec            = $this->schema->collection( $collection );
		try {
			foreach ( $rows as $row ) {
				$pk = $this->pk_value( $spec, $row );
				if ( ( $this->deleted[ $collection ][ $pk ] ?? 0 ) <= $selected_at ) {
					$this->purge_one( $collection, $spec, $row, $pk, $viewer );
				}
			}
		} finally {
			if ( $root ) {
				$this->deleted        = null;
				$this->deletedRows    = array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				$this->deleteSequence = 0; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			}
		}
	}

	private function purge_one( string $collection, array $spec, array $row, int|string $pk_value, ?Viewer $viewer ): void {
		if ( isset( $this->deleting[ $collection ][ $pk_value ] ) ) {
			return;
		}
		$this->deleting[ $collection ][ $pk_value ] = $pk_value;
		try {
			$existing = $row;
			$this->hook( $collection, $spec, 'beforePurge', $row );
			if ( $spec['revisions'] ?? false ) {
				[, $raw_purged] = $this->read_by_pk( $collection, $spec, $pk_value, deleted: 'include' );
				$this->record_revision( $collection, $spec, $pk_value, $raw_purged, 'purge', $existing, null );
			}
			$this->referential_actions( $collection, $row, $viewer, purge: true );
			try {
				$this->store->delete( $collection, $pk_value );
			} catch ( \Throwable $e ) {
				throw $this->store->mapError( $e );
			}
			$this->deleted[ $collection ][ $pk_value ] = ++$this->deleteSequence; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			$this->hook( $collection, $spec, 'afterPurge', $row );
			Extensions::written( 'delete', $collection, $row, $existing );
		} finally {
			unset( $this->deleting[ $collection ][ $pk_value ] );
		}
	}

	private function soft_referential_actions( string $collection, array $row, string $group, ?Viewer $viewer = null ): void {
		if ( null !== $viewer ) {
			$this->refuse_hidden_references( $collection, $row, $viewer );
		}
		foreach ( $this->schema->kinds() as $child => $cspec ) {
			foreach ( $cspec['columns'] as $col => $c ) {
				$ref = $c['references'] ?? null;
				if ( 'refList' === $c['type'] ) {
					if ( null === $ref || $ref['collection'] !== $collection || str_starts_with( $ref['join'], 'term:' ) ) {
						continue;
					}
					if ( strtolower( $ref['onDelete'] ?? 'cascade' ) === 'restrict' ) {
						$id    = $row[ $ref['column'] ];
						$links = $this->links()->links( $ref['join'], 'target_id', array( $id ), forUpdate: null !== $viewer );
						if ( array() !== $links ) {
							$owners = array_values( array_unique( array_column( $links, 'owner_id' ) ) );
							$cpk    = $cspec['primaryKey'];
							$opts   = array(
								'where' => array( $cpk => array( 'in' => $owners ) ),
								'limit' => 1,
							);
							if ( $this->select_decoded( (string) $child, $opts, '', null, forUpdate: null !== $viewer ) !== array() ) {
								throw new HttpError( 409, 'reference_violation', "Rows in $child still link to this row" );
							}
						}
					}
					continue;
				}
				if ( null === $ref || $ref['collection'] !== $collection || null === $row[ $ref['column'] ] ) {
					continue;
				}
				$where  = array( $col => $row[ $ref['column'] ] );
				$opts   = array(
					'where' => $where,
					'limit' => 1,
				);
				$action = strtolower( $ref['onDelete'] ?? 'no action' );
				if ( 'cascade' === $action ) {
					$dep_opts   = array( 'where' => $where );
					$dependents = array_values(
						array_filter(
							$this->select_decoded( (string) $child, $dep_opts, '', null, forUpdate: null !== $viewer ),
							fn ( array $dependent ): bool => ! isset( $this->deleting[ $child ][ $this->pk_value( $cspec, $dependent ) ] ),
						)
					);
					if ( array() === $dependents ) {
						continue;
					}
					if ( null !== $viewer ) {
						$cpk                     = $cspec['primaryKey'];
						$prev_group              = $this->activeDeleteGroup; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
						$this->activeDeleteGroup = $group; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
						$written                 = 0;
						try {
							foreach ( $dependents as $dependent ) {
								$written += count( $this->delete( (string) $child, array( $cpk => $dependent[ $cpk ] ), true, $viewer ) ?? array() );
							}
						} catch ( \Throwable $e ) {
							error_log( '[spacepress] a soft-delete cascade refused: ' . $e::class . ': ' . $e->getMessage() );
							throw self::hidden_reference();
						} finally {
							$this->activeDeleteGroup = $prev_group; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
						}
						if ( $written !== count( $dependents ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
							throw self::hidden_reference();
						}
					} else {
						$this->nested( fn () => $this->delete_rows( (string) $child, $dependents, null, $group ) );
					}
				} elseif ( 'set null' === $action || 'set default' === $action ) {
					$dep_opts   = array( 'where' => $where );
					$dependents = $this->select_decoded( (string) $child, $dep_opts, '', null, forUpdate: null !== $viewer );
					if ( array() === $dependents ) {
						continue;
					}
					if ( null !== $viewer ) {
						$cpk     = $cspec['primaryKey'];
						$written = 0;
						try {
							foreach ( $dependents as $dependent ) {
								$value    = 'set default' === $action && isset( $c['default'] ) ? Schema::generate( $c['default'], $c ) : null;
								$written += count( $this->update( (string) $child, array( $col => $value ), array( $cpk => $dependent[ $cpk ] ), true, $viewer ) ?? array() );
							}
						} catch ( \Throwable $e ) {
							error_log( '[spacepress] a soft-delete set-null/default refused: ' . $e::class . ': ' . $e->getMessage() );
							throw self::hidden_reference();
						}
						if ( $written !== count( $dependents ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
							throw self::hidden_reference();
						}
					} else {
						$value = 'set default' === $action && isset( $c['default'] ) ? Schema::generate( $c['default'], $c ) : null;
						$this->update( (string) $child, array( $col => $value ), $where );
					}
				} elseif ( $this->select_decoded( (string) $child, $opts, '', null, forUpdate: null !== $viewer ) !== array() ) {
					throw new HttpError( 409, 'reference_violation', "Rows in $child still reference this row" );
				}
			}
		}
	}

	private static function uuid(): string {
		$b    = random_bytes( 16 );
		$b[6] = chr( ( ord( $b[6] ) & 0x0f ) | 0x40 );
		$b[8] = chr( ( ord( $b[8] ) & 0x3f ) | 0x80 );

		return vsprintf( '%s%s-%s-%s-%s-%s%s%s', str_split( bin2hex( $b ), 4 ) );
	}

	public function requireDeleteVisibility( string $collection, array $row, Viewer $viewer ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$this->refuse_hidden_references( $collection, $row, $viewer );
	}

	private function refuse_hidden_references( string $collection, array $row, Viewer $viewer, array &$seen = array() ): void {
		$parent = $this->schema->collection( $collection );
		$at     = $collection . ':' . self::key( $row[ $parent['primaryKey'] ] );
		if ( isset( $seen[ $at ] ) ) {
			return;
		}
		$seen[ $at ] = true;
		// WordPress reparents child terms on delete. The implicit parent column has no schema reference.
		if ( ( $parent['taxonomy'] ?? false ) && ( $parent['hierarchical'] ?? false ) && isset( $parent['columns']['parent'] ) ) {
			$pk = $parent['primaryKey'];
			if ( FieldAccess::mayHide( $parent['columns'][ $pk ], $viewer ) || FieldAccess::mayHide( $parent['columns']['parent'], $viewer )
				|| ! Extensions::constraintReadsSafe() ) {
				throw self::hidden_reference();
			}
			$this->has_only_readable_rows( $collection, array( 'parent' => $row[ $pk ] ), $viewer );
		}
		foreach ( $this->relationships( $collection ) as [, , , $def] ) {
			if ( FieldAccess::mayHide( $parent['columns'][ $def['references']['column'] ], $viewer ) || FieldAccess::mayHide( $def, $viewer )
				|| ! Extensions::constraintReadsSafe() ) {
				throw self::hidden_reference();
			}
		}
		foreach ( $this->referencing( $collection, $row ) as [$child, $spec, $col, $def, $where] ) {
			if ( ! $this->has_only_readable_rows( $child, $where, $viewer ) ) {
				continue;
			}
			if ( 'refList' !== $def['type'] && strtolower( $def['references']['onDelete'] ?? 'no action' ) === 'cascade' ) {
				foreach ( $this->referencing_rows( $child, $spec, $where, $viewer ) as $dependent ) {
					$this->refuse_hidden_references( $child, $dependent, $viewer, $seen );
				}
			}
		}
	}

	private function has_only_readable_rows( string $collection, array $where, Viewer $viewer, bool $include_trash = true ): bool {
		$trusted = $this->count_rows( $collection, $where, null, $include_trash );
		if ( 0 === $trusted ) {
			return false;
		}
		try {
			$visible = $this->count_rows( $collection, $where, $viewer, $include_trash );
		} catch ( HttpError ) {
			throw self::hidden_reference();
		}
		if ( $visible !== $trusted ) {
			throw self::hidden_reference();
		}

		return true;
	}

	public function requireReadableTranslations( string $collection, array $ids, Viewer $viewer ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( array() === $ids ) {
			return;
		}
		if ( ! Extensions::constraintReadsSafe() ) {
			throw self::hidden_reference();
		}
		$pk = $this->schema->collection( $collection )['primaryKey'];
		$this->has_only_readable_rows( $collection, array( $pk => array( 'in' => $ids ) ), $viewer, include_trash: false );
	}

	private function viewer_referential_writes( string $collection, array $row, Viewer $viewer ): void {
		foreach ( $this->referencing( $collection, $row, skip_active_cascades: true ) as [$child, $spec, $col, $def, $where] ) {
			$many     = 'refList' === $def['type'];
			$action   = strtolower( $def['references']['onDelete'] ?? ( $many ? 'cascade' : 'no action' ) );
			$expected = $this->count_rows( $child, $where, null );
			if ( 0 === $expected ) {
				continue;
			}
			if ( ! in_array( $action, array( 'cascade', 'set null', 'set default' ), true ) ) {
				throw new HttpError( 409, 'reference_violation', $many ? "Rows in $child still link to this row" : "Rows in $child still reference this row" );
			}
			$pk      = $spec['primaryKey'];
			$target  = $row[ $def['references']['column'] ];
			$written = 0;
			$write   = function () use ( $child, $spec, $col, $def, $where, $viewer, $many, $action, $pk, $target, &$written ): void {
				foreach ( $this->referencing_rows( $child, $spec, $where, $viewer ) as $dependent ) {
					$one = array( $pk => $dependent[ $pk ] );
					if ( $many ) {
						$patch    = array( $col => array_values( array_filter( $dependent[ $col ] ?? array(), static fn ( $id ) => ! Js::strictEq( $id, $target ) ) ) );
						$written += count( $this->update( $child, $patch, $one, true, $viewer ) ?? array() );
					} elseif ( 'cascade' === $action ) {
						$written += count( $this->delete( $child, $one, true, $viewer ) ?? array() );
					} else {
						$value    = 'set default' === $action && isset( $def['default'] ) ? Schema::generate( $def['default'], $def ) : null;
						$written += count( $this->update( $child, array( $col => $value ), $one, true, $viewer ) ?? array() );
					}
				}
			};
			try {
				$this->with_trash_for( $child, $write );
			} catch ( \Throwable $e ) {
				error_log( '[spacepress] a delete side effect refused: ' . $e::class . ': ' . $e->getMessage() );
				throw self::hidden_reference();
			}
			if ( $written !== $expected ) {
				throw self::hidden_reference();
			}
		}
		foreach ( $this->referencing( $collection, $row, skip_active_cascades: true ) as [$child, , , , $where] ) {
			if ( $this->count_rows( $child, $where, null ) > 0 ) {
				throw self::hidden_reference();
			}
		}
	}

	private function referencing( string $collection, array $row, bool $skip_active_cascades = false ): array {
		$out = array();
		foreach ( $this->relationships( $collection ) as [$child, $spec, $col, $def] ) {
			$value = $row[ $def['references']['column'] ] ?? null;
			if ( null === $value ) {
				continue;
			}
			$many  = 'refList' === $def['type'];
			$where = array( $col => $many ? array( 'has' => $value ) : $value );
			$active = $this->deleting[ $child ] ?? array();
			if ( $skip_active_cascades && array() !== $active && ! $many && strtolower( $def['references']['onDelete'] ?? 'no action' ) === 'cascade' ) {
				$where = array( 'AND' => array( $where, array( $spec['primaryKey'] => array( 'notIn' => array_values( $active ) ) ) ) );
			}
			$out[] = array( $child, $spec, $col, $def, $where );
		}

		return $out;
	}

	private function relationships( string $collection ): array {
		$out = array();
		foreach ( $this->schema->kinds() as $child => $spec ) {
			foreach ( $spec['columns'] as $col => $def ) {
				if ( ( $def['references']['collection'] ?? null ) === $collection ) {
					$out[] = array( (string) $child, $spec, (string) $col, $def );
				}
			}
		}

		return $out;
	}

	private function referencing_rows( string $child, array $spec, array $where, Viewer $viewer ): array {
		$opts = array( 'where' => $where ) + ( ( $spec['localized'] ?? false ) ? array( 'locale' => '*' ) : array() );

		return $this->current(
			fn () => $this->with_trash_for(
				$child,
				fn () => $this->sql_visibility(
					$child,
					$where,
					function () use ( $child, $opts, $viewer ): array {
						$opts = Seam::query( $child, $opts, $this->schema );
						$rows = $this->fetch( $child, $opts, '', $viewer, forUpdate: true );

						return $this->project( $rows, $child, $opts, '' );
					}
				)
			)
		);
	}

	/**
	 * How many rows match $where, trusted or as $viewer, in SQL, WordPress's trash included: trashed
	 * posts keep their references and links (core's term delete removes those links too).
	 */
	private function count_rows( string $collection, array $where, ?Viewer $viewer, bool $include_trash = true ): int {
		$store = $this->store;
		if ( ! $store instanceof Wp\CompositeStore ) {
			throw new \LogicException( 'Counting referencing rows needs the WordPress store' );
		}
		$extra = null !== $viewer && ( $this->schema->collection( $collection )['localized'] ?? false ) ? array( 'locale' => '*' ) : array();

		$count = fn () => $this->sql_visibility(
			$collection,
			$where,
			function () use ( $collection, $where, $viewer, $extra, $store ): int {
			$q = $this->countQuery( $collection, $where, $viewer, $extra, forUpdate: true );

			return (int) ( $store->db->run( $q['sql'], $q['params'] )[0]['n'] ?? 0 );
			}
		);

		return $include_trash ? $this->with_trash_for( $collection, $count ) : $count();
	}

	private function with_trash_for( string $collection, callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		$store = $this->store;

		return $store instanceof Wp\CompositeStore && $store->isPostBacked( $collection ) ? $store->posts->withTrash( $fn ) : $fn();
	}

	private function sql_visibility( string $collection, array $where, callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		$store = $this->store;
		if ( ! $store instanceof Wp\CompositeStore || ! $store->isPostBacked( $collection ) ) {
			return $fn();
		}
		$scope = $this->current( fn () => $this->key_query( $collection, $where, array(), forUpdate: true ) );

		return $store->posts->withSqlVisibility( $fn, array( $collection => $scope ) );
	}

	private static function hidden_reference(): HttpError {
		return new HttpError( 409, 'reference_violation', 'Rows you can\'t read may reference this row' );
	}

	private function require_incoming_visibility( string $collection, array $written, ?Viewer $viewer, array $seen = array() ): void {
		$key = serialize( array( $collection, array_keys( $written ) ) );
		if ( null === $viewer || isset( $seen[ $key ] ) ) {
			return;
		}
		$seen[ $key ] = true;
		foreach ( $this->schema->kinds() as $child => $spec ) {
			foreach ( $spec['columns'] as $col => $def ) {
				$ref = $def['references'] ?? null;
				if ( null === $ref || $ref['collection'] !== $collection || ! array_key_exists( $ref['column'], $written ) ) {
					continue;
				}
				$this->require_reference_visibility( $collection, $ref['column'], (string) $child, $def, $viewer );
				if ( in_array( strtolower( $ref['onUpdate'] ?? 'no action' ), array( 'cascade', 'set null', 'set default' ), true ) ) {
					$this->require_incoming_visibility( (string) $child, array( $col => true ), $viewer, $seen );
				}
			}
		}
	}

	private function require_reference_visibility( string $parent, string $column, string $child, array $def, Viewer $viewer ): void { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.parentFound -- Preserve the existing PHP parameter name.
		if ( FieldAccess::mayHide( $this->schema->collection( $parent )['columns'][ $column ], $viewer ) ) {
			throw new HttpError( 409, 'reference_violation', 'A hidden field may be referenced by this row' );
		}
		try {
			$visible = $this->reads_all_rows( $child, $viewer ) && ! FieldAccess::mayHide( $def, $viewer );
		} catch ( HttpError ) {
			$visible = false;
		}
		if ( ! $visible ) {
			throw new HttpError( 409, 'reference_violation', "Rows in $child may reference this row" );
		}
	}

	private function referential_actions( string $collection, array $row, ?Viewer $viewer = null, bool $purge = false ): void {
		if ( null !== $viewer ) {
			$this->refuse_hidden_references( $collection, $row, $viewer );
			$this->viewer_referential_writes( $collection, $row, $viewer );
			$spec = $this->schema->collection( $collection );
			foreach ( $spec['columns'] as $c ) {
				if ( 'refList' === $c['type'] ) {
					$this->links()->unlink( $c['references']['join'], 'owner_id', $row[ $spec['primaryKey'] ] );
				}
			}

			return;
		}
		$spec         = $this->schema->collection( $collection );
		$deleted_mode = $purge ? 'include' : 'exclude';
		foreach ( $this->schema->kinds() as $child => $cspec ) {
			foreach ( $cspec['columns'] as $col => $c ) {
				$ref = $c['references'] ?? null;
				if ( 'refList' === $c['type'] ) {
					if ( $child === $collection ) {
						$this->links()->unlink( $ref['join'], 'owner_id', $row[ $spec['primaryKey'] ] );
					}
					// A term's links go with the term: core's own delete removes them and recounts.
					if ( $ref['collection'] !== $collection || str_starts_with( $ref['join'], 'term:' ) ) {
						continue;
					}
					$id = $row[ $ref['column'] ];
					if ( strtolower( $ref['onDelete'] ?? 'cascade' ) === 'restrict' && $this->links()->links( $ref['join'], 'target_id', array( $id ) ) !== array() ) {
						throw new HttpError( 409, 'reference_violation', "Rows in $child still link to this row" );
					}
					$this->links()->unlink( $ref['join'], 'target_id', $id );
					continue;
				}
				if ( null === $ref || $ref['collection'] !== $collection || null === $row[ $ref['column'] ] ) {
					continue;
				}
				$where  = array( $col => $row[ $ref['column'] ] );
				$opts   = array(
					'where'   => $where,
					'limit'   => 1,
					'deleted' => $deleted_mode,
				);
				$action = strtolower( $ref['onDelete'] ?? 'no action' );
				if ( 'cascade' === $action ) {
					$cascade_opts = array(
						'where'   => $where,
						'deleted' => $deleted_mode,
					);
					$dependents   = array_values(
						array_filter(
							$this->select_decoded( (string) $child, $cascade_opts, '', null ),
							fn ( array $dependent ): bool => ! isset( $this->deleting[ $child ][ $this->pk_value( $cspec, $dependent ) ] ),
						)
					);
					if ( array() !== $dependents ) {
						$this->nested(
							fn () => $purge
							? $this->purge_rows( (string) $child, $dependents, $viewer )
							: $this->delete_rows( (string) $child, $dependents, $viewer )
						);
					}
				} elseif ( 'set null' === $action || 'set default' === $action ) {
					if ( $this->select_decoded( (string) $child, $opts, '', null ) === array() ) {
						continue;
					}
					$value = 'set default' === $action && isset( $c['default'] ) ? Schema::generate( $c['default'], $c ) : null;
					$this->update( (string) $child, array( $col => $value ), $where, errorViewer: $viewer );
				} elseif ( $this->select_decoded( (string) $child, $opts, '', null ) !== array() ) {
					throw new HttpError( 409, 'reference_violation', "Rows in $child still reference this row" );
				}
			}
		}
	}

	private function draft_rules( array $data, ?string $default_status, ?array $existing ): array {
		if ( null !== $default_status ) {
			$data['status'] = $default_status;
		}
		$status = array_key_exists( 'status', $data ) ? $data['status'] : ( $existing['status'] ?? null );
		$has_at = array_key_exists( 'publishedAt', $data ) && null !== $data['publishedAt'];
		$now    = Js::iso( Js::now() );
		if ( 'published' === $status && ! $has_at ) {
			$keep = null !== $existing && ! array_key_exists( 'publishedAt', $data ) && 'published' === $existing['status']
				&& null !== $existing['publishedAt'];
			if ( ! $keep ) {
				$data['publishedAt'] = $now;
			}
		} elseif ( 'scheduled' === $status ) {
			$at  = array_key_exists( 'publishedAt', $data ) ? $data['publishedAt'] : ( $existing['publishedAt'] ?? null );
			$iso = null === $at ? null : Schema::normalize( array( 'type' => 'timestamp' ), $at, 'publishedAt', '/publishedAt' );
			if ( null === $iso || $iso <= $now ) {
				throw HttpError::invalidInput( 'scheduled rows need a future publishedAt', '/publishedAt' );
			}
		}

		return $data;
	}

	private function derives_slug( array $spec, string $name, array $data, bool $absent ): bool {
		if ( ( $spec['slug'] ?? null ) !== $name || ! isset( $spec['columns'][ $name ]['source'] ) ) {
			return false;
		}

		return $absent || null === $data[ $name ] || '' === $data[ $name ];
	}

	private function derive_slug( string $collection, array $spec, array $row, int|string|null $self ): ?string { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.selfFound -- Preserve the existing PHP parameter name.
		$slug_col = $spec['slug'];
		$source   = $spec['columns'][ $slug_col ]['source'] ?? null;
		$text     = null === $source ? null : ( $row[ $source ] ?? null );
		if ( ! is_string( $text ) ) {
			return null;
		}
		$base = self::slugify( $text );
		if ( '' === $base ) {
			return null;
		}
		$pk = $spec['primaryKey'];
		for ( $n = 1; ; $n++ ) {
			$candidate = 1 === $n ? $base : $base . '-' . $n;
			$where     = array( $slug_col => $candidate );
			if ( null !== $self ) {
				$where[ $pk ] = array( 'ne' => $self );
			}
			$opts = array(
				'where' => $where,
				'limit' => 1,
			);
			if ( $this->select_decoded( $collection, $opts, '', null ) === array() ) {
				return $candidate;
			}
		}
	}

	public static function slugify( string $s ): string {
		if ( class_exists( \Transliterator::class ) && ( $t = \Transliterator::create( 'Any-Latin; Latin-ASCII' ) ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			$s = (string) $t->transliterate( $s );
		}
		$s = trim( (string) preg_replace( '/[^a-z0-9]+/', '-', strtolower( $s ) ), '-' );

		return rtrim( substr( $s, 0, 190 ), '-' );
	}

	private function check_values( array $columns, array $norm, array $full, ?Viewer $viewer = null ): void {
		$this->check_references( $columns, $norm, $viewer );
		$ctx = array(
			'data' => $full,
			'user' => $this->actor,
		);
		foreach ( $norm as $name => $v ) {
			Schema::checkRules( $columns[ $name ], $v, (string) $name, HttpError::seg( $name ), $ctx, $columns );
		}
		$this->checkMedia( $columns, $norm );
	}

	public function checkMedia( array $columns, array $norm ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$refs = array();
		foreach ( $norm as $name => $v ) {
			array_push( $refs, ...Schema::mediaRefs( $columns[ $name ], $v, HttpError::seg( $name ) ) );
		}
		if ( array() !== $refs ) {
			$media = $this->media->getMany( array_map( static fn ( $r ) => $r[0], $refs ) );
			foreach ( $refs as [$id, $ptr, $accept] ) {
				$m = $media[ $id ] ?? throw HttpError::invalidInput( "No media with id $id", $ptr );
				if ( 'image' === $accept && ! str_starts_with( (string) $m['mime'], 'image/' ) ) {
					throw HttpError::invalidInput( 'Only images are accepted here', $ptr );
				}
			}
		}
	}

	public function validateWriteReferences( string $collection, array $data, ?Viewer $viewer ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$this->current(
			function () use ( $collection, $data, $viewer ): void {
				$columns = $this->schema->collection( $collection )['columns'];
				$norm    = array();
				foreach ( $data as $name => $value ) {
					if ( isset( $columns[ $name ]['references'] ) ) {
						$norm[ $name ] = Schema::normalize( $columns[ $name ], $value, (string) $name, HttpError::seg( (string) $name ) );
					}
				}
				$this->check_references( $columns, $norm, $viewer );
			}
		);
	}

	private function check_references( array $columns, array $norm, ?Viewer $viewer ): void {
		foreach ( $norm as $name => $v ) {
			$ref = $columns[ $name ]['references'] ?? null;
			if ( null === $ref || null === $v ) {
				continue;
			}
			if ( 'refList' === $columns[ $name ]['type'] ) {
				foreach ( $v as $i => $id ) {
					$this->check_reference( $ref, (string) $name, $id, HttpError::seg( (string) $name ) . "/$i", $viewer );
				}
				continue;
			}
			$this->check_reference( $ref, (string) $name, $v, HttpError::seg( (string) $name ), $viewer );
		}
	}

	private function check_reference( array $ref, string $name, mixed $v, string $ptr, ?Viewer $viewer ): void {
		$missing = new HttpError( 409, 'reference_violation', "No referenced {$ref['collection']} row for $name", $ptr );
		$target  = $this->schema->collection( $ref['collection'] );
		if ( null !== $viewer ) {
			if ( FieldAccess::mayHide( $target['columns'][ $ref['column'] ], $viewer ) ) {
				throw $missing;
			}
		}
		$opts = array(
			'where' => array( $ref['column'] => $v ),
			'limit' => 1,
		);
		if ( $target['localized'] ?? false ) {
			$opts['locale'] = '*';
		}
		try {
			$row = null === $viewer
				? ( $this->select_decoded( $ref['collection'], $opts, '', null )[0] ?? null )
				: $this->findFirst( $ref['collection'], $opts, $viewer );
			if ( null === $row || ! array_key_exists( $ref['column'], $row )
				|| ! Js::strictEq( $row[ $ref['column'] ], $v ) ) {
				throw $missing;
			}
		} catch ( HttpError $error ) {
			throw null === $viewer ? $error : $missing;
		}
	}

	public function requireGeneratedVisibility( string $collection, array $generations, ?Viewer $viewer ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$this->current(
			function () use ( $collection, $generations, $viewer ): void {
				if ( null === $viewer ) {
					return;
				}
				$spec       = $this->schema->collection( $collection );
				$candidates = array();
				foreach ( $generations as $name => $generation ) {
					$candidates[ $name ] = array_key_exists( 'value', $generation ) ? $generation['value'] : true;
					$target              = $spec['columns'][ $name ]['references'] ?? null;
					if ( null !== $candidates[ $name ] && null !== $target ) {
						try {
							$visible = $this->reads_all_rows( $target['collection'], $viewer )
							&& ! FieldAccess::mayHide( $this->schema->collection( $target['collection'] )['columns'][ $target['column'] ], $viewer );
						} catch ( HttpError ) {
							$visible = false;
						}
						if ( ! $visible ) {
							throw new HttpError( 409, 'reference_violation', "Rows in {$target['collection']} may be referenced by this write", HttpError::seg( (string) $name ) );
						}
					}
				}
				$this->requireUniqueVisibility( $collection, $candidates, $viewer );
			}
		);
	}

	private function reads_all_rows( string $collection, Viewer $viewer ): bool {
		if ( ! Extensions::constraintReadsSafe() || $this->readGuards( $collection, $viewer ) !== array() ) {
			return false;
		}
		$opts = ( $this->schema->collection( $collection )['localized'] ?? false ) ? array( 'locale' => '*' ) : array();
		Extensions::query( $collection, $opts, $viewer, '' );
		unset( $opts['orderBy'] );
		if ( ( $opts['where'] ?? null ) === array() ) {
			unset( $opts['where'] );
		}

		return array() === $opts;
	}

	public function requireUniqueVisibility( string $collection, array $data, ?Viewer $viewer, bool $creating = false, ?array $existing = null ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$this->current( fn () => $this->check_unique_visibility( $collection, $data, $viewer, $creating, $existing ) );
	}

	private function check_unique_visibility( string $collection, array $data, ?Viewer $viewer, bool $creating, ?array $existing ): void {
		if ( null === $viewer ) {
			return;
		}
		$spec     = $this->schema->collection( $collection );
		$readable = null;
		foreach ( $spec['columns'] as $name => $col ) {
			if ( ! ( $col['unique'] ?? false ) && $name !== $spec['primaryKey'] ) {
				continue;
			}
			$derived = ( $spec['slug'] ?? null ) === $name && isset( $col['source'] )
				&& ( ( $creating && ! array_key_exists( $name, $data ) ) || ( array_key_exists( $name, $data ) && ( null === $data[ $name ] || '' === $data[ $name ] ) ) );
			if ( ( ! array_key_exists( $name, $data ) || null === $data[ $name ] ) && ! $derived ) {
				continue;
			}
			if ( 'uid' === $name && ( $col['system'] ?? false ) ) {
				continue;
			}
			if ( ! $creating && ! $derived && $this->unchangedReadableUnique( $collection, (string) $name, $data[ $name ], $existing, $viewer ) ) {
				continue;
			}
			if ( null === $readable ) {
				try {
					$readable = $this->reads_all_rows( $collection, $viewer );
				} catch ( HttpError ) {
					$readable = false;
				}
			}
			if ( ( ! $readable && ! $this->store->showsUnique( $collection, (string) $name, $viewer ) ) || FieldAccess::mayHide( $col, $viewer ) ) {
				throw null === $viewer->user
					? new HttpError( 401, 'unauthenticated', "Sign in to set $name", HttpError::seg( (string) $name ) )
					: new HttpError( 403, 'forbidden', "You can't set $name", HttpError::seg( (string) $name ) );
			}
		}
	}

	public function unchangedReadableUnique( string $collection, string $name, mixed $value, ?array $existing, ?Viewer $viewer ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->current(
			function () use ( $collection, $name, $value, $existing, $viewer ): bool {
				if ( null === $viewer || null === $existing ) {
					return false;
				}
				$spec = $this->schema->collection( $collection );
				$col  = $spec['columns'][ $name ] ?? array();
				if ( ( ! ( $col['unique'] ?? false ) && $name !== $spec['primaryKey'] )
				|| ! array_key_exists( $name, $existing ) || ! isset( $existing[ $spec['primaryKey'] ] )
				|| FieldAccess::mayHide( $col, $viewer ) ) {
					return false;
				}
				try {
					$opts = array( 'where' => array( $spec['primaryKey'] => $existing[ $spec['primaryKey'] ] ) );
					if ( $spec['localized'] ?? false ) {
						$opts['locale'] = '*';
					}
					$visible = $this->findFirst( $collection, $opts, $viewer );
					if ( null === $visible || ! array_key_exists( $name, $visible )
					|| ! Js::strictEq( $visible[ $name ], $existing[ $name ] ) ) {
						return false;
					}
				} catch ( HttpError ) {
					return false;
				}

				return Js::strictEq( $value, $existing[ $name ] );
			}
		);
	}

	private function reject_unknown( array $columns, array $data, ?array $existing = null, bool $allow_system = false ): void {
		foreach ( $data as $key => $v ) {
			if ( ! isset( $columns[ $key ] ) ) {
				throw HttpError::invalidInput( "Unknown field '$key'", HttpError::seg( $key ) );
			}
			if ( $allow_system && ( $columns[ $key ]['system'] ?? false ) ) {
				continue;
			}
			if ( ( $columns[ $key ]['readOnly'] ?? false ) && ( null === $existing || ! Js::strictEq( $v, $existing[ $key ] ?? null ) ) ) {
				throw HttpError::invalidInput( "$key is read-only", HttpError::seg( $key ) );
			}
		}
	}

	private function check_patch( array $spec, array $existing, array $patch, bool $allow_system = false ): void {
		$this->reject_unknown( $spec['columns'], $patch, $existing, $allow_system );
		$pk = $spec['primaryKey'];
		if ( array_key_exists( $pk, $patch ) && ! Js::strictEq( $patch[ $pk ], $existing[ $pk ] ) ) {
			throw HttpError::invalidInput( 'The primary key cannot be changed', HttpError::seg( $pk ) );
		}
	}

	private function published( string $collection, array $spec, array $row, ?array $previous ): void {
		if ( isset( $spec['hooks']['onPublish'] ) && ( $row['status'] ?? null ) === 'published'
			&& ( null === $previous || ( $previous['status'] ?? null ) !== 'published' ) ) {
			$this->hook( $collection, $spec, 'onPublish', $row, $previous );
		}
	}

	public function afterPromotion( string $collection, int|string $pk ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$spec = $this->schema->collection( $collection );
		if ( ! isset( $spec['hooks']['onPublish'] ) ) {
			return;
		}
		$this->as_editor(
			null,
			function () use ( $collection, $spec, $pk ) {
				[$row] = $this->read_by_pk( $collection, $spec, $pk );
				if ( ( $row['status'] ?? null ) === 'published' ) {
					$this->hook( $collection, $spec, 'onPublish', $row );
				}
			}
		);
	}

	private function hook( string $collection, array $spec, string $name, array $row, ?array $previous = null ): void {
		if ( ! isset( $spec['hooks'][ $name ] ) ) {
			return;
		}
		$slot = $spec['hooks'][ $name ];
		$ctx  = $this->hookCtx();
		if ( is_string( $slot ) ) {
			$fn               = '\\SpacePressApp\\' . $slot;
			$js_ctx           = Seam::ctx( $ctx, $spec['columns'] );
			$js_ctx->p['row'] = Seam::rowToJs( $collection, $row );
			if ( null !== $previous ) {
				$js_ctx->p['previous'] = Seam::rowToJs( $collection, $previous );
			}
			$fn( $js_ctx );
		} elseif ( null === $previous || 'onPublish' === $name ) {
			$slot( $row, $ctx );
		} else {
			$slot( $row, $previous, $ctx );
		}
	}

	private function read_by_pk( string $collection, array $spec, int|string $pk, string $deleted = 'exclude', bool $for_update = false ): array {
		$opts = array(
			'where' => array( $spec['primaryKey'] => $pk ),
			'limit' => 1,
		);
		if ( 'exclude' !== $deleted ) {
			$opts['deleted'] = $deleted;
		}
		$q   = Sql::select( $this->schema, $this->store, $collection, $opts, forUpdate: $for_update );
		$raw = $this->with_links( $collection, $this->store->select( $collection, $q ), forUpdate: $for_update )[0] ?? throw new \RuntimeException( "Row $collection/$pk vanished after write" );
		$raw = array_intersect_key( $raw, $spec['columns'] );

		return array( Schema::decodeRow( $spec['columns'], $raw ), $raw );
	}

	private function pk_value( array $spec, array $row ): int|string {
		$pk = $spec['primaryKey'];
		$v  = Schema::encode( $spec['columns'][ $pk ], $row[ $pk ], $pk, HttpError::seg( $pk ) );

		return is_float( $v ) ? (int) $v : $v;
	}

	private function nested( callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		if ( $this->depth >= self::MAX_HOOK_DEPTH + 1 ) {
			throw new HttpError( 500, 'hook_recursion', 'Hooks nested writes more than ' . self::MAX_HOOK_DEPTH . ' levels deep' );
		}
		++$this->depth;
		try {
			return $this->current( fn () => $this->store->transaction( $fn ) );
		} finally {
			--$this->depth;
		}
	}

	public function editorRow( string $collection, int|string $pk ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$opts = array(
			'where' => array( $this->schema->collection( $collection )['primaryKey'] => $pk ),
			'limit' => 1,
		);

		return $this->select_decoded( $collection, $opts, '', null )[0] ?? null;
	}

	public function editorRows( string $collection, array $ids ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$pk    = $this->schema->collection( $collection )['primaryKey'];
		$opts  = array(
			'where' => array( $pk => array( 'in' => $ids ) ),
			'limit' => count( $ids ) + 1,
		);
		$found = $this->select_decoded( $collection, $opts, '', null );
		if ( count( $found ) > count( $ids ) ) {
			return array(); // Duplicate postmeta multiplied the joins. Fall back to the individual LIMIT 1 reads.
		}
		$rows = array();
		foreach ( $found as $row ) {
			$id = (int) $row[ $pk ];
			// Non-unique WordPress postmeta can return several rows for one post. Let the normal
			// LIMIT 1 query choose that item's row exactly as it would for an individual response.
			$rows[ $id ] = array_key_exists( $id, $rows ) ? null : $row;
		}
		return $rows;
	}

	public function editorRowIncludingTrash( string $collection, int|string $pk ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$store = $this->store;

		return $store instanceof Wp\CompositeStore
			? $store->posts->withTrash( fn () => $this->editorRow( $collection, $pk ) )
			: $this->editorRow( $collection, $pk );
	}

	public function afterEditorSave( string $collection, int|string $pk, ?array $previousRow, ?array $user = null ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$this->as_editor(
			$user,
			function () use ( $collection, $pk, $previousRow ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$spec  = $this->schema->collection( $collection );
				[$row] = $this->read_by_pk( $collection, $spec, $pk );
				null === $previousRow ? $this->hook( $collection, $spec, 'afterCreate', $row ) : $this->hook( $collection, $spec, 'afterUpdate', $row, $previousRow ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$this->published( $collection, $spec, $row, $previousRow ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				Extensions::written( null === $previousRow ? 'create' : 'update', $collection, $row, $previousRow ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			}
		);
	}

	public function beforeEditorDelete( string $collection, array $row, ?Viewer $viewer = null ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$pk = $this->pk_value( $this->schema->collection( $collection ), $row );
		if ( isset( $this->deleting[ $collection ][ $pk ] ) ) {
			return;
		}
		$this->deleting[ $collection ][ $pk ] = $pk;
		try {
			$this->as_editor(
				$viewer?->user,
				function () use ( $collection, $row, $viewer ) {
					$spec     = $this->schema->collection( $collection );
					$existing = $row;
					Extensions::write( 'delete', $collection, $row, $existing, $viewer, $existing );
					$this->hook( $collection, $spec, 'beforeDelete', $row );
					$this->referential_actions( $collection, $row, $viewer );
				}
			);
		} finally {
			unset( $this->deleting[ $collection ][ $pk ] );
		}
	}

	public function afterEditorDelete( string $collection, array $row, ?array $user = null ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$this->as_editor(
			$user,
			function () use ( $collection, $row ) {
				$this->hook( $collection, $this->schema->collection( $collection ), 'afterDelete', $row );
				Extensions::written( 'delete', $collection, $row, $row );
			}
		);
	}

	private function as_editor( ?array $user, callable $fn ): void { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		$prev        = $this->actor;
		$this->actor = $user;
		try {
			$this->nested( $fn );
		} finally {
			$this->actor = $prev;
		}
	}

	private ?string $latestMigration    = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	private bool $latestMigrationLoaded = false; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	private function record_revision(
		string $collection,
		array $spec,
		int|string $pk,
		array $raw,
		string $op,
		?array $previous = null,
		?array $current = null,
		bool $allocatedKey = false, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	): void {
		if ( ! ( $spec['revisions'] ?? false ) ) {
			return;
		}
		$changed = null;
		if ( null !== $previous && null !== $current ) {
			$diff = array();
			foreach ( $spec['columns'] as $name => $col ) {
				$name = (string) $name;
				if ( ( $col['hidden'] ?? false ) || isset( $col['onUpdate'] ) ) {
					continue;
				}
				if ( Js::jsonStringify( $previous[ $name ] ?? null ) !== Js::jsonStringify( $current[ $name ] ?? null ) ) {
					$diff[] = $name;
				}
			}
			$changed = $diff;
		}
		$this->store->revisionWrite(
			$collection,
			$pk,
			$raw,
			$this->actor['id'] ?? null,
			array(
				'op'              => $op,
				'schemaMigration' => $this->latestSchemaMigration(),
				'changed'         => $changed,
				'allocatedKey'    => $allocatedKey, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			)
		);
	}

	private function latestSchemaMigration(): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! $this->latestMigrationLoaded ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			$this->latestMigrationLoaded = true; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			$this->latestMigration       = method_exists( $this->store, 'latestSchemaMigration' ) // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				? $this->store->latestSchemaMigration()
				: null;
		}

		return $this->latestMigration; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	public function revisions( string $collection, int|string $pk, ?Viewer $viewer = null ): array {
		$this->require_revisable( $collection, $pk, $viewer );
		$columns = $this->schema->collection( $collection )['columns'];

		return array_map(
			static function ( array $r ) use ( $columns, $viewer ): array {
				$changed = $r['changed'] ?? null;
				if ( null !== $viewer && is_array( $changed ) ) {
					$changed = array_values(
						array_filter(
							$changed,
							static fn ( string $f ): bool => isset( $columns[ $f ] ) && ! FieldAccess::mayHide( $columns[ $f ], $viewer ),
						)
					);
				}

				return array(
					'id'              => $r['id'],
					'version'         => (int) ( $r['version'] ?? 1 ),
					'op'              => (string) ( $r['op'] ?? 'update' ),
					'at'              => $r['at'],
					'userId'          => $r['userId'],
					'schemaMigration' => $r['schemaMigration'] ?? null,
					'changed'         => $changed,
				);
			},
			$this->current( fn () => $this->store->revisions( $collection, $pk ) ),
		);
	}

	public function revision( string $collection, int|string $pk, int $revisionId, ?Viewer $viewer = null, bool $byVersion = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		return $this->current( fn (): array => $this->revision_at( $collection, $pk, $revisionId, $viewer, $byVersion ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	private function revision_at( string $collection, int|string $pk, int $revisionId, ?Viewer $viewer, bool $byVersion = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$this->require_revisable( $collection, $pk, $viewer );

		return $this->present( array( $this->revisionRow( $collection, $pk, $revisionId, $byVersion ) ), $collection, $viewer )[0] // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			?? throw HttpError::notFound( "No revision $revisionId for $collection $pk" ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.InterpolatedVariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	public function revisionRow( string $collection, int|string $pk, int $revisionId, bool $byVersion = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$rev = $this->current( fn () => $this->store->revision( $collection, $pk, $revisionId, $byVersion ) ) // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			?? throw HttpError::notFound( "No revision $revisionId for $collection $pk" ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.InterpolatedVariableNotSnakeCase -- Preserve the existing PHP variable name.

		return self::decodeRevisionPayload( $this->schema->collection( $collection ), is_array( $rev['row'] ?? null ) ? $rev['row'] : array() );
	}

	public static function decodeRevisionPayload( array $spec, array $raw ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$columns = $spec['columns'];
		$mapped = Schema::resolveAliases( $spec, $raw );
		foreach ( $columns as $name => $col ) {
			$name = (string) $name;
			$phys = is_string( $col['column'] ?? null ) && '' !== $col['column'] ? $col['column'] : null;
			if ( null !== $phys && $phys !== $name && ! array_key_exists( $name, $mapped ) && array_key_exists( $phys, $mapped ) ) {
				$mapped[ $name ] = $mapped[ $phys ];
			}
		}
		$aligned = array();
		foreach ( $columns as $name => $col ) {
			$name = (string) $name;
			if ( array_key_exists( $name, $mapped ) ) {
				$aligned[ $name ] = $mapped[ $name ];
			} elseif ( isset( $col['default'] ) && is_array( $col['default'] ) && array_key_exists( 'value', $col['default'] ) ) {
				$aligned[ $name ] = Schema::store( $col, $col['default']['value'] );
			} else {
				$aligned[ $name ] = null;
			}
		}

		return Schema::decodeRow( $columns, $aligned );
	}

	public function diffRevisions( string $collection, int|string $pk, int $fromVersion, int $toVersion, ?Viewer $viewer = null, bool $byVersion = true ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		return $this->current(
			function () use ( $collection, $pk, $fromVersion, $toVersion, $viewer, $byVersion ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$this->require_revisable( $collection, $pk, $viewer );
				$spec     = $this->schema->collection( $collection );
				$from_row = $this->revision_at( $collection, $pk, $fromVersion, $viewer, $byVersion ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$to_row   = $this->revision_at( $collection, $pk, $toVersion, $viewer, $byVersion ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$changes  = array();
				foreach ( $spec['columns'] as $name => $col ) {
					$name = (string) $name;
					if ( ( $col['hidden'] ?? false ) || isset( $col['onUpdate'] ) ) {
						continue;
					}
					if ( ! array_key_exists( $name, $from_row ) && ! array_key_exists( $name, $to_row ) ) {
						continue;
					}
					$a = $from_row[ $name ] ?? null;
					$b = $to_row[ $name ] ?? null;
					if ( Js::jsonStringify( $a ) !== Js::jsonStringify( $b ) ) {
						$changes[] = array(
							'field' => $name,
							'from'  => $a,
							'to'    => $b,
						);
					}
				}

				return array(
					'from'    => $fromVersion, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					'to'      => $toVersion, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					'changes' => $changes,
				);
			}
		);
	}

	public function restoreRevision( string $collection, int|string $pk, int $revisionId, ?Viewer $viewer = null, bool $byVersion = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		return $this->transaction(
			function () use ( $collection, $pk, $revisionId, $viewer, $byVersion ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$spec = $this->schema->collection( $collection );
				$this->require_revisable( $collection, $pk, $viewer );
				$row     = $this->revisionRow( $collection, $pk, $revisionId, $byVersion ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				Media\Files::restore_references( $spec['columns'], $row, $viewer );
				$opts    = array( 'where' => array( $spec['primaryKey'] => $pk ) );
				$current = $this->select_decoded( $collection, $opts, '', null )[0] ?? throw HttpError::notFound( "No $collection row $pk" );
				$patch   = $hidden = array(); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
				foreach ( $spec['columns'] as $name => $col ) {
					// A revision taken where links aren't kept with the row (WordPress revisions) leaves a
					// `refList` it holds as null as it is.
					if ( $name === $spec['primaryKey'] || ( $col['system'] ?? false ) || isset( $col['onUpdate'] )
					|| ( 'refList' === $col['type'] && null === $row[ $name ] )
					|| Js::jsonStringify( $row[ $name ] ?? null ) === Js::jsonStringify( $current[ $name ] ?? null ) ) {
						continue;
					}
					if ( null !== $viewer && FieldAccess::mayHide( $col, $viewer ) ) {
						$hidden[ $name ] = $row[ $name ];
					} else {
						$patch[ $name ] = $row[ $name ];
					}
				}
				if ( array() === $hidden ) {
					return $this->update( $collection, $patch, array( $spec['primaryKey'] => $pk ), true, $viewer )[0]
					?? throw HttpError::notFound( "No $collection row $pk" );
				}

				return $this->nested(
					function () use ( $collection, $spec, $pk, $patch, $hidden, $viewer ): array {
						$guards   = null === $viewer ? array() : $this->write_guards( $collection, 'update', $viewer, $patch );
						$opts     = array( 'where' => array( $spec['primaryKey'] => $pk ) );
						$existing = $this->select_decoded( $collection, $opts, '', null, null, $guards, $viewer )[0]
						?? throw HttpError::notFound( "No $collection row $pk" );
						$written  = Js::atInstant( fn () => $this->update_one( $collection, $spec, $existing, $patch, $viewer, $hidden ) );

						return $this->present( array( $written ), $collection, $viewer )[0];
					}
				);
			}
		);
	}

	private function require_revisable( string $collection, int|string $pk, ?Viewer $viewer ): void {
		$spec = $this->schema->collection( $collection );
		if ( ! ( $spec['revisions'] ?? false ) ) {
			throw HttpError::notFound( "$collection keeps no revisions" );
		}
		$guards = null === $viewer ? array() : $this->write_guards( $collection, 'update', $viewer, null );
		$opts   = array(
			'where' => array( $spec['primaryKey'] => $pk ),
			'limit' => 1,
		);
		if ( $this->select_decoded( $collection, $opts, '', null, null, $guards ) === array() ) {
			throw HttpError::notFound( "No $collection row $pk" );
		}
	}

	public function globalGet( string $name, ?Viewer $viewer = null ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->current(
			function () use ( $name, $viewer ): array {
				$g = $this->schema->global( $name );
				if ( null !== $viewer ) {
					Access::require( Access::globalRules( $g )['read'], $viewer, 'read', null, "read $name" );
				}
				Render\Reads::global( $name );
				$stored = $this->store->globalRead( $name ) ?? array();
				$out    = array();
				foreach ( $g['fields'] as $field => $f ) {
					if ( array_key_exists( $field, $stored ) ) {
						$out[ $field ] = Schema::decode( $f, $stored[ $field ] );
					} else {
						$out[ $field ] = isset( $f['default'] ) ? Schema::normalize( $f, Schema::generate( $f['default'], $f ), (string) $field, '' ) : null;
					}
				}

				return $out;
			}
		);
	}

	public function globalUpdate( string $name, array|JsObject $patch, ?Viewer $viewer = null ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$patch = Seam::container( $patch );
		$g     = $this->schema->global( $name );
		$patch = Seam::toPhp( $patch, $g['fields'] );
		if ( null !== $viewer ) {
			$this->current( fn () => Access::require( Access::globalRules( $g )['update'], $viewer, 'update', $patch, "update $name", $g['fields'] ) );
		}
		$fields = $g['fields'];
		$this->reject_unknown( $fields, $patch );

		return Js::atInstant(
			fn () => $this->transaction(
				function () use ( $name, $fields, $patch, $viewer ) {
					$current = $this->globalGet( $name );
					$norm    = array();
					foreach ( $patch as $field => $v ) {
						$norm[ $field ] = Schema::normalize( $fields[ $field ], $v, (string) $field, HttpError::seg( $field ) );
					}
					$this->check_values( $fields, $norm, $norm + $current, $viewer );
					$values = array();
					foreach ( $norm + $current as $field => $v ) {
						$values[ $field ] = Schema::store( $fields[ $field ], $v );
					}
					$this->store->globalWrite( $name, $values );
					Access::clearCache();

					return $this->globalGet( $name );
				}
			)
		);
	}

	public function mediaUpload( string $tmpPath, string $filename, ?string $alt, ?Viewer $viewer = null ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		if ( null !== $viewer ) {
			Access::require( Access::MEDIA['create'], $viewer, 'create', null, 'upload media' );
		}

		return $this->transaction( fn () => $this->media->upload( $tmpPath, $filename, $this->actor, $alt ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	public function mediaGet( int $id ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->current( fn () => $this->media->get( $id ) );
	}

	public function mediaList( array $opts ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->current( fn () => $this->media->list( $opts ) );
	}

	public function mediaDelete( int $id, ?Viewer $viewer = null, ?callable $remove = null ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( null !== $viewer ) {
			Access::require( Access::MEDIA['delete'], $viewer, 'delete', null, 'delete media' );
		}

		return $this->nested(
			function () use ( $id, $remove ) {
				$row = $this->media->get( $id );
				if ( null === $row ) {
					return null;
				}
				foreach ( $this->schema->kinds() as $c => $spec ) {
					foreach ( $spec['columns'] as $col => $def ) {
						if ( 'media' === $def['type'] ) {
							$this->update( (string) $c, array( $col => null ), array( $col => $id ) );
						} elseif ( 'mediaList' === $def['type'] ) {
							$pk   = $spec['primaryKey'];
							$opts = array( 'where' => array( $col => array( 'has' => $id ) ) );
							foreach ( $this->select_decoded( (string) $c, $opts, '', null ) as $r ) {
								$kept = array_values( array_filter( $r[ $col ], static fn ( $x ) => $x !== $id ) );
								$this->update( (string) $c, array( $col => $kept ), array( $pk => $r[ $pk ] ) );
							}
						}
					}
				}
				null === $remove ? $this->media->delete( $id ) : $remove();

				return $row;
			}
		);
	}

	private static function key( mixed $v ): string {
		return is_string( $v ) ? 's' . $v : 'n' . Js::str( $v );
	}
}

function db(): Db {
	return Db::instance();
}
