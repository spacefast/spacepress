<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Html;
use SpacePress\JsArray;
use SpacePress\JsObject;
use SpacePress\Seam;
use SpacePress\Viewer;
use SpacePress\Wp\CoreAccess;
use SpacePress\Wp\Feeds;
use SpacePress\Wp\KindUrls;

use function SpacePress\db;

/**
 * `<CollectionLoop kind>` (docs/decisions/2026-12-11-collection-loop.md): a kind's items as a
 * WordPress Query Loop, each item rendered by the page's own TSX.
 *
 * - Which items, in which order, with which fields is the kind's own read, the one `db.<kind>.list()`
 *   runs for this visitor: its read rule, draft visibility and field read rules. WordPress then loops
 *   over exactly those posts, so a row the visitor may not read never reaches the loop.
 * - The markup is core's: a `core/query` block holding a `core/post-template`, whose template is one
 *   SpacePress block that calls the page's function for the current post. Plugins see the loop through
 *   core's own hooks (`query_loop_block_query_vars`, `render_block`, `post_class`).
 * - WordPress's loop shows the posts the kind's read selected and no others, whatever a query hook
 *   adds, and its wrappers carry no taxonomy classes: an item's terms are fields with read rules of
 *   their own, shown by the page's function when the visitor may read them.
 * - On a page that serves a taxonomy's permalink the loop lists that term's items (`inherit`, on by
 *   default). A URL that names no term the visitor may read is the app's 404, with `inherit` or not.
 * - Pages are `?page=N`, the parameter `<Pagination>` uses.
 */
final class CollectionLoop {

	/** The query parameter, `<Pagination>`'s default. */
	public const PAGE = 'page';

	public const PER_PAGE = 20;

	/** The block inside `core/post-template`: the page's function for the current post. */
	public const ITEM_BLOCK = 'sp/collection-item';

	/**
	 * The loops being rendered, by token: a loop's item may render another loop.
	 *
	 * @var array<string, array{rows: array<int, array{0: JsObject, 1: int}>, items: JsArray, item: \Closure, vars: array<string, mixed>, error: ?\Throwable}>
	 */
	private static array $loops = array();

	private static int $serial = 0;

	private static bool $hooked = false;

	/** @var ?array{kind: array{name: string, params: array<string, string>}, params: array<string, string|list<string>>, term?: \WP_Term|false|null} the kind route being rendered, and the term its URL names once a loop asked */
	private static ?array $route = null;

	/**
	 * Runs a page render with the kind its route serves (`$kind`, a route's `kind`) and the route's
	 * parameters, so a loop on a taxonomy's permalink knows which term the URL names. The feeds its
	 * loops link belong to this render: one that fails links none.
	 *
	 * @param ?array{name: string, params: array<string, string>} $kind
	 * @param array<string, string|list<string>> $params
	 */
	public static function within( ?array $kind, array $params, callable $render ): mixed {
		$previous    = self::$route;
		self::$route = null === $kind ? null : array(
			'kind'   => $kind,
			'params' => $params,
		);
		try {
			return Feeds::during( $render );
		} finally {
			self::$route = $previous;
		}
	}

	/**
	 * @param string $kind a collection the build checked
	 * @param mixed $opts `where` and `orderBy`, as `db.<kind>.list()` takes them
	 * @param mixed $perPage a number, `"all"`, or null for PER_PAGE
	 * @param \Closure $item `(item, index, items) => markup`
	 */
	public static function render( string $kind, mixed $opts, mixed $perPage, bool $inherit, mixed $class, \Closure $item ): Html { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase, Universal.NamingConventions.NoReservedKeywordParameterNames.classFound -- Preserve the existing PHP variable name. Preserve the existing PHP parameter name.
		// Never a trusted read: outside a page render the request's own visitor reads.
		$viewer = Seam::viewer() ?? CoreAccess::viewer();
		if ( null === $viewer ) {
			return Html::raw( '' );
		}
		$spec  = db()->schema()->collection( $kind );
		$type  = (string) $spec['wp']['postType'];
		$pk    = (string) ( $spec['primaryKey'] ?? 'id' );
		$opts  = Seam::query( $kind, $opts );
		$opts  = is_array( $opts ) ? $opts : array();
		$where = $opts['where'] ?? null;
		$term  = self::term( $viewer );
		if ( false === $term ) {
			Halt::notFound();
		}
		// Only a taxonomy this kind has a terms field for narrows the loop.
		$narrow = $inherit && $term instanceof \WP_Term ? Feeds::term_filter( $kind, (string) self::$route['kind']['name'], $term->term_id ) : null;
		if ( null !== $narrow ) {
			$where = null === $where ? $narrow : array( 'AND' => array( $where, $narrow ) );
		}
		$all   = 'all' === $perPage; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$size  = is_int( $perPage ) || is_float( $perPage ) ? max( 1, min( 100, (int) $perPage ) ) : self::PER_PAGE; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$page  = $all ? 1 : self::page();
		$query = array_filter(
			array(
				'where'   => $where,
				'orderBy' => $opts['orderBy'] ?? null,
			),
			static fn ( mixed $v ): bool => null !== $v
		);
		try {
			$total = $all ? 0 : db()->count( $kind, $where, $viewer );
			$rows  = db()->findMany(
				$kind,
				$query + ( $all ? array() : array(
					'limit'  => $size,
					'offset' => ( $page - 1 ) * $size,
				) ),
				$viewer
			);
		} catch ( \SpacePress\HttpError $e ) {
			if ( ! in_array( $e->status, array( 401, 403 ), true ) ) {
				throw $e;
			}
			// A kind the visitor may not read lists nothing, as the API answers them.
			$total = 0;
			$rows  = array();
		}
		$items = new JsArray();
		$by_id = array();
		foreach ( $rows as $index => $row ) {
			$js                         = Seam::rowToJs( $kind, $row );
			$items->a[]                 = $js;
			$by_id[ (int) $row[ $pk ] ] = array( $js, $index );
		}
		$ids   = array_keys( $by_id );
		$token = 'sp-loop-' . ( ++self::$serial );
		self::register();
		self::$loops[ $token ] = array(
			'rows'  => $by_id,
			'items' => $items,
			'item'  => $item,
			'error' => null,
			// The posts the kind's read selected, in its order. Their status already passed the
			// kind's draft visibility, so core's own status filter must not drop them again.
			'vars'  => array(
				'post_type'           => $type,
				'post__in'            => array() === $ids ? array( 0 ) : $ids,
				'orderby'             => 'post__in',
				'posts_per_page'      => max( 1, count( $ids ) ),
				'post_status'         => array( 'publish', 'future', 'draft', 'pending', 'private' ),
				'ignore_sticky_posts' => true,
				'no_found_rows'       => true,
				// The kind's read chose the language (Polylang would narrow to the request's).
				'lang'                => '',
			),
		);
		$pages = $all ? '' : Html::child( Pagination::render( $page, (int) ceil( $total / $size ), self::PAGE, null, null ) );
		$class = trim( 'wp-block-query spacepress-collection-loop ' . ( is_string( $class ) ? $class : '' ) );
		try {
			$html = render_block( self::blocks( $token, $type, $class, $all ? max( 1, count( $ids ) ) : $size, $pages ) );
		} finally {
			$error = self::$loops[ $token ]['error'];
			unset( self::$loops[ $token ] );
		}
		// An item that stopped the render (`notFound()`, an error) stops it here, once core's loop has
		// put back the block context it set for that item.
		if ( null !== $error ) {
			throw $error;
		}
		Feeds::advertise( $kind, null === $narrow ? null : $term );

		return Html::raw( $html );
	}

	/**
	 * The loop as parsed blocks: `core/query` > `core/post-template` > the item block.
	 *
	 * @return array<string, mixed>
	 */
	private static function blocks( string $token, string $type, string $class, int $size, string $pages ): array { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.classFound -- Preserve the existing PHP parameter name.
		$item     = array(
			'blockName'    => self::ITEM_BLOCK,
			'attrs'        => array( 'loop' => $token ),
			'innerBlocks'  => array(),
			'innerHTML'    => '',
			'innerContent' => array(),
		);
		$template = array(
			'blockName'    => 'core/post-template',
			'attrs'        => array(),
			'innerBlocks'  => array( $item ),
			'innerHTML'    => '',
			'innerContent' => array( null ),
		);

		return array(
			'blockName'    => 'core/query',
			'attrs'        => array(
				'queryId' => self::$serial,
				'query'   => array(
					'perPage'  => $size,
					'pages'    => 0,
					'offset'   => 0,
					'postType' => $type,
					'inherit'  => false,
					// Names this loop to vars(): a theme's own Query Loop may share the queryId.
					'spLoop'   => $token,
				),
				'tagName' => 'div',
			),
			'innerBlocks'  => array( $template ),
			'innerHTML'    => '',
			'innerContent' => array( '<div class="' . esc_attr( $class ) . '">', null, $pages . '</div>' ),
		);
	}

	/** The item block and the query filter: on `init`, so the editor knows the block too. */
	public static function register(): void {
		if ( ! \WP_Block_Type_Registry::get_instance()->is_registered( self::ITEM_BLOCK ) ) {
			register_block_type(
				self::ITEM_BLOCK,
				array(
					'title'           => __( 'Collection item' ),
					'description'     => __( 'One item of a collection loop, as the app renders it.' ),
					'category'        => 'theme',
					'attributes'      => array(
						'loop' => array(
							'type'    => 'string',
							'default' => '',
						),
					),
					'uses_context'    => array( 'postId', 'postType' ),
					// It renders a function of the compiled app: there is nothing to insert by hand.
					'supports'        => array(
						'html'     => false,
						'inserter' => false,
						'reusable' => false,
					),
					'render_callback' => self::item( ... ),
				)
			);
		}
		if ( ! self::$hooked ) {
			self::$hooked = true;
			add_filter( 'query_loop_block_query_vars', self::vars( ... ), 10, 2 );
			// After every other filter: the query still names its loop, so selected() sees it.
			add_filter( 'query_loop_block_query_vars', self::mark( ... ), PHP_INT_MAX, 2 );
			add_filter( 'the_posts', self::selected( ... ), PHP_INT_MAX, 2 );
			add_filter( 'post_class_taxonomies', self::classes( ... ), PHP_INT_MAX );
		}
	}

	/** The request's page number: the query string the page's typed `search` reads, a Live refresh's included. */
	private static function page(): int {
		$query = (string) ( $_SERVER['QUERY_STRING'] ?? ( wp_parse_url( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), PHP_URL_QUERY ) ?? '' ) );
		foreach ( \SpacePress\QueryString::parse( $query ) as [$name, $value] ) {
			if ( self::PAGE === $name ) {
				return 1 === preg_match( '/\A[1-9]\d{0,8}\z/', $value ) ? (int) $value : 1;
			}
		}

		return 1;
	}

	/** `query_loop_block_query_vars`: a SpacePress loop queries the posts its kind's read selected. */
	public static function vars( mixed $query, mixed $block = null ): mixed {
		$token = $block instanceof \WP_Block ? ( $block->context['query']['spLoop'] ?? null ) : null;

		return is_string( $token ) && isset( self::$loops[ $token ] ) ? self::$loops[ $token ]['vars'] : $query;
	}

	/** `query_loop_block_query_vars`, last: the query carries its loop's name, whatever a plugin changed. */
	public static function mark( mixed $query, mixed $block = null ): mixed {
		$token = $block instanceof \WP_Block ? ( $block->context['query']['spLoop'] ?? null ) : null;

		return is_string( $token ) && isset( self::$loops[ $token ] ) && is_array( $query ) ? array( 'sp_loop' => $token ) + $query : $query;
	}

	/**
	 * `the_posts`, last: a SpacePress loop's query gives the posts its kind's read selected, in that
	 * order, and no other. A post a query hook added never reaches core's wrappers.
	 */
	public static function selected( mixed $posts, mixed $query = null ): mixed {
		$token = $query instanceof \WP_Query ? $query->get( 'sp_loop' ) : null;
		if ( ! is_string( $token ) || ! isset( self::$loops[ $token ] ) || ! is_array( $posts ) ) {
			return $posts;
		}
		$kept = array();
		foreach ( $posts as $post ) {
			$place = $post instanceof \WP_Post ? ( self::$loops[ $token ]['rows'][ $post->ID ][1] ?? null ) : null;
			if ( null !== $place ) {
				$kept[ $place ] = $post;
			}
		}
		ksort( $kept );

		return array_values( $kept );
	}

	/**
	 * `post_class_taxonomies`: inside a SpacePress loop core adds no `<taxonomy>-<term>` classes. It
	 * reads a post's terms itself, past the terms field's read rule and the term's own.
	 */
	public static function classes( mixed $taxonomies ): mixed {
		return array() === self::$loops ? $taxonomies : array();
	}

	/**
	 * The item block: the page's function for the post WordPress's loop is on. A post the kind's read
	 * didn't select (a plugin widened the query) renders nothing.
	 *
	 * @param array<string, mixed> $attributes
	 */
	public static function item( array $attributes, string $content = '', ?\WP_Block $block = null ): string {
		$token = (string) ( $attributes['loop'] ?? '' );
		$loop  = self::$loops[ $token ] ?? null;
		$id    = (int) ( $block?->context['postId'] ?? get_the_ID() );
		if ( null === $loop || null !== $loop['error'] || ! isset( $loop['rows'][ $id ] ) ) {
			return '';
		}
		[$row, $index] = $loop['rows'][ $id ];
		try {
			return Html::child( ( $loop['item'] )( $row, $index, $loop['items'] ) );
		} catch ( \Throwable $error ) {
			// Thrown through core's loop it would leave the block context of this item installed
			// for the rest of the request: render() throws it once the loop has unwound.
			self::$loops[ $token ]['error'] = $error;

			return '';
		}
	}

	/**
	 * The term the page's URL names, read as the visitor: null when the route serves no taxonomy's
	 * permalink, false when it does and the URL names no term the visitor may read. Asked once a
	 * render, by its first loop.
	 */
	private static function term( Viewer $viewer ): \WP_Term|false|null {
		if ( null === self::$route ) {
			return null;
		}
		if ( ! array_key_exists( 'term', self::$route ) ) {
			self::$route['term'] = self::route_term( $viewer );
		}

		return self::$route['term'];
	}

	private static function route_term( Viewer $viewer ): \WP_Term|false|null {
		$taxonomy = self::$route['kind']['name'] ?? null;
		$schema   = db()->schema();
		if ( ! is_string( $taxonomy ) || ! $schema->hasCollection( $taxonomy ) ) {
			return null;
		}
		$spec = $schema->collection( $taxonomy );
		if ( empty( $spec['taxonomy'] ) ) {
			return null;
		}
		$term = KindUrls::instance()?->route_term( self::$route['kind'], self::$route['params'] );
		if ( ! $term instanceof \WP_Term ) {
			return false;
		}
		try {
			// The term as the visitor reads it: the page depends on that row.
			$row = db()->findFirst( $taxonomy, array( 'where' => array( (string) ( $spec['primaryKey'] ?? 'id' ) => $term->term_id ) ), $viewer );
		} catch ( \SpacePress\HttpError ) {
			return false;
		}

		return null === $row ? false : $term;
	}
}
