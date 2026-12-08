<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\App;
use SpacePress\Viewer;

final class SpacePressQuery {

	private static int $tokenSeq = 0; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	public static function token(): string {
		return 'sp_' . ( ++self::$tokenSeq ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	public static function clauses( string $collection, \WP_REST_Request $request, Viewer $viewer, string $rootAlias, bool $search = true, ?bool &$searched = null, bool $includeBaseWhere = true ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$searched = false;
		$given    = self::given( $request, array( 'where', 'orderBy' ) );
		$locale   = self::locale( $collection, $request );
		$db       = Plugin::instance()?->db() ?? throw new \LogicException( 'No SpacePress app' );
		$search_q = $search ? self::search( $collection, $request ) : null;
		if ( array() === $given && null === $search_q && null === $locale ) {
			return null;
		}
		$opts = App::listOptions( $given );
		unset( $opts['limit'], $opts['offset'] );
		if ( null !== $search_q ) {
			$opts    += $search_q;
			$searched = true;
		}
		$opts    += ( $locale ?? self::all_locales( $collection ) );
		$prebuilt = CoreAccess::evaluatedGuards( $collection, 'read', $viewer );
		$compiled = $db->compileClauses( $collection, $rootAlias, $opts, $viewer, $prebuilt, $includeBaseWhere ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.

		return $compiled + array( 'ordered' => null !== $request['orderBy'] && array() !== $compiled['orderBy'] );
	}

	public static function keys( string $collection, \WP_REST_Request $request, Viewer $viewer, bool $search = true, ?bool &$searched = null, bool $force = false, ?bool &$has_sp_params = null ): ?array {
		$searched      = false;
		$given         = self::given( $request, array( 'where', 'orderBy' ) );
		$locale        = self::locale( $collection, $request );
		$db            = Plugin::instance()?->db() ?? throw new \LogicException( 'No SpacePress app' );
		$search_q      = $search ? self::search( $collection, $request ) : null;
		$has_sp_params = array() !== $given || null !== $search_q || null !== $locale;
		if ( ! $has_sp_params && ! $force ) {
			return null;
		}
		$opts = App::listOptions( $given );
		unset( $opts['limit'], $opts['offset'] );
		if ( null !== $search_q ) {
			$opts    += $search_q;
			$searched = true;
		}
		$pk   = $db->schema()->collection( $collection )['primaryKey'];
		$rows = $db->findMany( $collection, $opts + array( 'columns' => array( $pk => true ) ) + ( $locale ?? self::all_locales( $collection ) ), $viewer );

		return array_map( static fn ( array $r ): int => (int) $r[ $pk ], $rows );
	}

	public static function applyPostClauses( array $clauses, array $sp, Connection $conn ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$wpdb        = $conn->wpdb();
		$where_joins = (string) ( $sp['whereJoins'] ?? $sp['joins'] ?? '' );
		if ( '' !== $sp['where'] && '1 = 1' !== $sp['where'] ) {
			if ( '' !== $where_joins && isset( $sp['subAlias'], $sp['subJoins'], $sp['subWhere'] ) ) {
				$sub_where        = $conn->inlineParams( $sp['subWhere'], $sp['params'] );
				$clauses['where'] = ( (string) ( $clauses['where'] ?? '' ) )
					. " AND EXISTS (SELECT 1 FROM `{$wpdb->posts}` {$sp['subAlias']}{$sp['subJoins']} WHERE {$sp['subAlias']}.ID = {$wpdb->posts}.ID AND ({$sub_where}))";
			} else {
				if ( '' !== $where_joins ) {
					$clauses['join'] = ( (string) ( $clauses['join'] ?? '' ) ) . $where_joins;
				}
				$where            = $conn->inlineParams( $sp['where'], $sp['params'] );
				$clauses['where'] = ( (string) ( $clauses['where'] ?? '' ) ) . ' AND (' . $where . ')';
			}
		}
		if ( ( $sp['ordered'] ?? false ) && array() !== $sp['orderBy'] ) {
			$order_joins = self::single_row_meta_joins( (string) ( $sp['orderJoins'] ?? '' ), $wpdb->postmeta, 'meta_id', 'post_id' );
			if ( '' !== $order_joins ) {
				$clauses['join'] = ( (string) ( $clauses['join'] ?? '' ) ) . $order_joins;
			}
			$groupby = trim( (string) ( $clauses['groupby'] ?? '' ) );
			$parts   = $sp['orderBy'];
			if ( '' !== $groupby ) {
				$prefix = (string) ( $sp['joinPrefix'] ?? '' );
				$parts  = array_map(
					static function ( string $item ) use ( $prefix ): string {
						if ( '' !== $prefix && str_contains( $item, $prefix ) && preg_match( '/^(.+?)\s+(ASC|DESC)$/i', $item, $m ) === 1 ) {
							return 'MIN(' . $m[1] . ') ' . strtoupper( $m[2] );
						}

						return $item;
					},
					$parts
				);
			}
			$clauses['orderby'] = implode( ', ', $parts );
		}

		return $clauses;
	}

	public static function applyTermClauses( array $clauses, array $sp, Connection $conn ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$wpdb        = $conn->wpdb();
		$where_joins = (string) ( $sp['whereJoins'] ?? $sp['joins'] ?? '' );
		if ( '' !== $sp['where'] && '1 = 1' !== $sp['where'] ) {
			if ( '' !== $where_joins && isset( $sp['subAlias'], $sp['subJoins'], $sp['subWhere'] ) ) {
				$sub_where        = $conn->inlineParams( $sp['subWhere'], $sp['params'] );
				$clauses['where'] = ( (string) ( $clauses['where'] ?? '' ) )
					. " AND EXISTS (SELECT 1 FROM `{$wpdb->term_taxonomy}` {$sp['subAlias']}{$sp['subJoins']} WHERE {$sp['subAlias']}.term_taxonomy_id = tt.term_taxonomy_id AND ({$sub_where}))";
			} else {
				if ( '' !== $where_joins ) {
					$clauses['join'] = ( (string) ( $clauses['join'] ?? '' ) ) . $where_joins;
				}
				$where            = $conn->inlineParams( $sp['where'], $sp['params'] );
				$clauses['where'] = ( (string) ( $clauses['where'] ?? '' ) ) . ' AND (' . $where . ')';
			}
		}
		$fields = trim( (string) ( $clauses['fields'] ?? '' ) );
		if ( ( $sp['ordered'] ?? false ) && array() !== $sp['orderBy'] && 'COUNT(*)' !== strtoupper( $fields ) ) {
			$order_joins = self::single_row_meta_joins( (string) ( $sp['orderJoins'] ?? '' ), $wpdb->termmeta, 'meta_id', 'term_id' );
			if ( '' !== $order_joins ) {
				$clauses['join'] = ( (string) ( $clauses['join'] ?? '' ) ) . $order_joins;
			}
			$clauses['orderby'] = 'ORDER BY ' . implode( ', ', $sp['orderBy'] );
			$clauses['order']   = '';
		}

		return $clauses;
	}

	public static function applyUserQuery( \WP_User_Query $query, array $sp, Connection $conn ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$wpdb        = $conn->wpdb();
		$where_joins = (string) ( $sp['whereJoins'] ?? $sp['joins'] ?? '' );
		if ( '' !== $sp['where'] && '1 = 1' !== $sp['where'] ) {
			if ( '' !== $where_joins && isset( $sp['subAlias'], $sp['subJoins'], $sp['subWhere'] ) ) {
				$sub_where           = $conn->inlineParams( $sp['subWhere'], $sp['params'] );
				$query->query_where .= " AND EXISTS (SELECT 1 FROM `{$wpdb->users}` {$sp['subAlias']}{$sp['subJoins']} WHERE {$sp['subAlias']}.ID = {$wpdb->users}.ID AND ({$sub_where}))";
			} else {
				if ( '' !== $where_joins ) {
					$query->query_from .= $where_joins;
				}
				$where               = $conn->inlineParams( $sp['where'], $sp['params'] );
				$query->query_where .= ' AND (' . $where . ')';
			}
		}
		if ( ( $sp['ordered'] ?? false ) && array() !== $sp['orderBy'] ) {
			$order_joins = self::single_row_meta_joins( (string) ( $sp['orderJoins'] ?? '' ), $wpdb->usermeta, 'umeta_id', 'user_id' );
			if ( '' !== $order_joins ) {
				$query->query_from .= $order_joins;
			}
			$query->query_orderby = 'ORDER BY ' . implode( ', ', $sp['orderBy'] );
		}
	}

	private static function single_row_meta_joins( string $joins, string $meta_table, string $pk_col, string $fk_col ): string {
		if ( '' === $joins ) {
			return '';
		}
		$quoted = preg_quote( $meta_table, '/' );

		return (string) preg_replace_callback(
			'/LEFT JOIN `' . $quoted . '` (\w+) ON \1\.' . $fk_col . ' = ([^\s]+) AND \1\.meta_key = (\'(?:[^\'\\\\]|\\\\.)*\')/',
			static fn ( array $m ): string => "LEFT JOIN `{$meta_table}` {$m[1]} ON {$m[1]}.{$pk_col} = (SELECT MIN({$m[1]}_u.{$pk_col}) FROM `{$meta_table}` {$m[1]}_u WHERE {$m[1]}_u.{$fk_col} = {$m[2]} AND {$m[1]}_u.meta_key = {$m[3]})",
			$joins
		);
	}

	/**
	 * Core's WP_Query args once SpacePress's search selected the rows: SpacePress's search replaces core's (title,
	 * content and excerpt only), and `orderby=relevance` needs core's own term, so it becomes core's
	 * date order over the rows SpacePress matched.
	 */
	public static function coreArgs( array $args ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		unset( $args['s'], $args['search_columns'], $args['exact'], $args['sentence'] );
		if ( ( $args['orderby'] ?? null ) === 'relevance' ) {
			$args['orderby'] = 'date';
		}

		return $args;
	}

	public static function attach( string $collection, \WP_REST_Request $request, Viewer $viewer, mixed $response ): mixed {
		$given = self::given( $request, array( 'with' ) );
		if ( array() === $given || ! $response instanceof \WP_REST_Response || ! is_array( $data = $response->get_data() ) ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			return $response;
		}
		$single = ! array_is_list( $data );
		$items  = $single ? array( $data ) : $data;
		$ids    = array_values( array_filter( array_map( static fn ( $i ) => is_array( $i ) ? (int) ( $i['id'] ?? 0 ) : 0, $items ) ) );
		$db     = Plugin::instance()?->db() ?? throw new \LogicException( 'No SpacePress app' );
		$pk     = $db->schema()->collection( $collection )['primaryKey'];
		try {
			$with = App::listOptions( $given )['with'];
			$columns = array( $pk => true ) + array_fill_keys( array_keys( array_intersect_key( $with, $db->schema()->collection( $collection )['columns'] ) ), true );
			$locale = self::locale( $collection, $request );
			$rows   = $db->findMany(
				$collection,
				array(
					'where'   => array( $pk => array( 'in' => $ids ) ),
					'with'    => $with,
					'columns' => $columns,
				)
				+ ( null !== $locale && ( $locale['locale'] ?? null ) !== '*' && \SpacePress\Locale\Module::localized( $collection ) ? array( 'locale' => '*' ) : self::all_locales( $collection ) ),
				$viewer
			);
		} catch ( \SpacePress\HttpError $e ) {
			return CoreAccess::error( $e );
		}
		$by_id = array();
		foreach ( $rows as $row ) {
			$by_id[ (int) $row[ $pk ] ] = PostMeta::values( $collection, $row, array_map( 'strval', array_keys( $with ) ) );
		}
		foreach ( $items as &$item ) {
			if ( is_array( $item ) && isset( $by_id[ (int) ( $item['id'] ?? 0 ) ] ) ) {
				$item['with'] = (object) $by_id[ (int) ( $item['id'] ?? 0 ) ];
			}
		}
		unset( $item );
		$response->set_data( $single ? $items[0] : $items );

		return $response;
	}

	private static function search( string $collection, \WP_REST_Request $request ): ?array {
		$term = $request['search'];
		if ( ! is_string( $term ) || '' === $term ) {
			return null;
		}
		$spec    = Plugin::instance()?->schema->collection( $collection ) ?? throw new \LogicException( 'No SpacePress app' );
		$columns = (array) ( $request['search_columns'] ?? array() );
		if ( array() === $columns ) {
			return array( 'search' => $term );
		}
		$core = $collection === ( Plugin::instance()?->schema->auth()['collection'] ?? null ) // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
			? array( 'name' => 'name' )
			: array(
				'post_title'   => $spec['title'] ?? null,
				'post_content' => $spec['content'] ?? null,
				'post_excerpt' => $spec['excerpt'] ?? $spec['content'] ?? null,
			);

		return array(
			'search'       => $term,
			'searchFields' => array_values( array_unique( array_filter( array_map( static fn ( $c ) => $core[ $c ] ?? null, $columns ) ) ) ),
		);
	}

	private static function given( \WP_REST_Request $request, array $names ): array {
		$query = $request->get_query_params();

		return array_intersect_key( $query, array_flip( $names ) );
	}

	public static function locale( string $collection, \WP_REST_Request $request ): ?array {
		$locale = $request->get_query_params()['locale'] ?? null;
		if ( null === $locale && Facade::dispatching() && \SpacePress\Locale\Module::localized( $collection ) ) {
			return array();
		}

		return null === $locale ? null : array( 'locale' => $locale );
	}

	private static function all_locales( string $collection ): array {
		return \SpacePress\Locale\Module::localized( $collection ) ? array( 'locale' => '*' ) : array();
	}
}
