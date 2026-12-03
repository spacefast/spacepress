<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\App;
use SpacePress\Viewer;

/**
 * SpacePress's query arguments on a core list route (spec §3a): `where`, `orderBy` and `with`, in the same
 * forms as the facade's query string. They compile through SpacePress's read pipeline as the viewer
 * and push JOINs, WHERE predicates, access SQL and ORDER BY directly into WordPress's own query
 * (`posts_clauses`, `terms_clauses`, `pre_user_query`), so the read rule, draft visibility and field
 * masks decide exactly as they do for `posts.list()` while WordPress paginates directly in SQL
 * without materializing primary keys into `post__in` / `ORDER BY FIELD(...)`.
 */
final class SpacePressQuery {

	private static int $tokenSeq = 0; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	/** Unique per-dispatch token so `posts_clauses` / `terms_clauses` / `pre_user_query` hooks match only their own query. */
	public static function token(): string {
		return 'sp_' . ( ++self::$tokenSeq ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	/**
	 * Compile `where`/`orderBy`/`search`/`locale` (plus the viewer's read guards) into SQL clauses
	 * against $rootAlias (`$wpdb->posts`, `tt`, or `$wpdb->users`), or null when the request has
	 * none of those parameters.
	 * $searched is set when SpacePress's search ran: the caller then drops core's own search from
	 * the query ({@see coreArgs()}). The request itself is left alone, so core's `Link` headers keep it.
	 *
	 * @return ?array{joins: string, where: string, orderBy: list<string>, params: list<int|float|string|null>, joinPrefix: string, ordered: bool}
	 */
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

	/**
	 * Merge compiled SpacePress SQL clauses into a `WP_Query` `posts_clauses` array.
	 * When `WP_Query` sets `GROUP BY` (e.g. a `tax_query`), joined ORDER BY expressions are wrapped
	 * in `MIN(...)` so MySQL `ONLY_FULL_GROUP_BY` accepts the query cleanly.
	 *
	 * @param array<string, string> $clauses
	 * @param array{joins: string, where: string, orderBy: list<string>, params: list<int|float|string|null>, joinPrefix: string, ordered?: bool} $sp
	 * @return array<string, string>
	 */
	public static function applyPostClauses( array $clauses, array $sp, Connection $conn ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( '' !== $sp['joins'] ) {
			$clauses['join'] = ( (string) ( $clauses['join'] ?? '' ) ) . $sp['joins'];
		}
		if ( '' !== $sp['where'] && '1 = 1' !== $sp['where'] ) {
			$where            = $conn->inlineParams( $sp['where'], $sp['params'] );
			$clauses['where'] = ( (string) ( $clauses['where'] ?? '' ) ) . ' AND (' . $where . ')';
		}
		if ( ( $sp['ordered'] ?? false ) && array() !== $sp['orderBy'] ) {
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

	/**
	 * Merge compiled SpacePress SQL clauses into a `WP_Term_Query` `terms_clauses` array.
	 *
	 * @param array<string, string> $clauses
	 * @param array{joins: string, where: string, orderBy: list<string>, params: list<int|float|string|null>, joinPrefix: string, ordered?: bool} $sp
	 * @return array<string, string>
	 */
	public static function applyTermClauses( array $clauses, array $sp, Connection $conn ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( '' !== $sp['joins'] ) {
			$clauses['join'] = ( (string) ( $clauses['join'] ?? '' ) ) . $sp['joins'];
		}
		if ( '' !== $sp['where'] && '1 = 1' !== $sp['where'] ) {
			$where            = $conn->inlineParams( $sp['where'], $sp['params'] );
			$clauses['where'] = ( (string) ( $clauses['where'] ?? '' ) ) . ' AND (' . $where . ')';
		}
		$fields = trim( (string) ( $clauses['fields'] ?? '' ) );
		if ( ( $sp['ordered'] ?? false ) && array() !== $sp['orderBy'] && 'COUNT(*)' !== strtoupper( $fields ) ) {
			$clauses['orderby'] = 'ORDER BY ' . implode( ', ', $sp['orderBy'] );
			$clauses['order']   = '';
		}

		return $clauses;
	}

	/**
	 * Merge compiled SpacePress SQL clauses into a `WP_User_Query` via `pre_user_query`.
	 *
	 * @param array{joins: string, where: string, orderBy: list<string>, params: list<int|float|string|null>, joinPrefix: string, ordered?: bool} $sp
	 */
	public static function applyUserQuery( \WP_User_Query $query, array $sp, Connection $conn ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( '' !== $sp['joins'] ) {
			$query->query_from .= $sp['joins'];
		}
		if ( '' !== $sp['where'] && '1 = 1' !== $sp['where'] ) {
			$where               = $conn->inlineParams( $sp['where'], $sp['params'] );
			$query->query_where .= ' AND (' . $where . ')';
		}
		if ( ( $sp['ordered'] ?? false ) && array() !== $sp['orderBy'] ) {
			$query->query_orderby = 'ORDER BY ' . implode( ', ', $sp['orderBy'] );
		}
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

	/**
	 * `with`: each item of a core response gets its relations under `with`, as First rows. A refusal
	 * (an unknown relation, a link through a hidden field) answers instead of the items.
	 */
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
			// A media field in `with` is a column (populated in place); relations ride along anyway.
			$columns = array( $pk => true ) + array_fill_keys( array_keys( array_intersect_key( $with, $db->schema()->collection( $collection )['columns'] ) ), true );
			// The parents are the items core answered (any locale); a `many` relation follows the
			// requested locale, as the pipeline resolves it per parent (Locale\Read).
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

	/**
	 * `search`: every word in a searchable field the viewer may read (spec §2.6), through the search
	 * index ({@see \SpacePress\Search\Index}). `search_columns` narrows it to core's title, content and
	 * excerpt columns, each meaning the kind's own title or content field; on the users route, `name`
	 * is the member's name (`id`, `username`, `slug` and `email` aren't searchable fields).
	 *
	 * @return ?array{search: string, searchFields?: list<string>}
	 */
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

	/** @return array<string, mixed> the named query params the request supplied */
	private static function given( \WP_REST_Request $request, array $names ): array {
		$query = $request->get_query_params();

		return array_intersect_key( $query, array_flip( $names ) );
	}

	/**
	 * SpacePress's `locale` argument (`fr`, or `*`): the rows of that locale, else each group's fallback, as
	 * SpacePress's read pipeline picks them. Without it a core list holds every language (Polylang's `lang`
	 * narrows it). An item read takes it too: the group member in that locale.
	 */
	public static function locale( string $collection, \WP_REST_Request $request ): ?array {
		$locale = $request->get_query_params()['locale'] ?? null;
		if ( null === $locale && Facade::dispatching() && \SpacePress\Locale\Module::localized( $collection ) ) {
			return array(); // SpacePress's own default for the API: the default locale's rows, with fallback
		}

		return null === $locale ? null : array( 'locale' => $locale );
	}

	/** A core list holds every language (Polylang's `lang` narrows it), not only the default locale. */
	private static function all_locales( string $collection ): array {
		return \SpacePress\Locale\Module::localized( $collection ) ? array( 'locale' => '*' ) : array();
	}
}
