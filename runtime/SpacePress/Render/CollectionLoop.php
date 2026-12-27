<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\Content\Blocks;
use SpacePress\Html;
use SpacePress\JsArray;
use SpacePress\JsObject;
use SpacePress\Seam;
use SpacePress\Viewer;
use SpacePress\Wp\CoreAccess;
use SpacePress\Wp\Editing;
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
	 * @var array<string, array{rows: array<int, array{0: JsObject, 1: int}>, items: JsArray, item: \Closure, record: ?\Closure, vars: array<string, mixed>, error: ?\Throwable}>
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
	public static function within( ?array $kind, array $params, callable $render, mixed $search = null, array $fields = array() ): mixed {
		$previous    = self::$route;
		$declared    = Pagination::declared( $fields );
		self::$route = array(
			'kind'   => $kind,
			'params' => $params,
			// The page's own `search.page`, when it declares one: the loops' page number is that
			// value, so the page and its loops never disagree on which page this is.
			'page'   => $search instanceof JsObject && array_key_exists( self::PAGE, $search->p ) ? array( $search->p[ self::PAGE ] ) : null,
		);
		try {
			return Feeds::during( $render );
		} finally {
			self::$route = $previous;
			Pagination::declared( $declared );
		}
	}

	/**
	 * @param string $kind a collection the build checked
	 * @param mixed $opts `where`, `orderBy` and `with`, as `db.<kind>.list()` takes them
	 * @param mixed $perPage a number, `"all"`, or null for PER_PAGE
	 * @param \Closure $item `(item, index, items) => markup`
	 * @param ?\Closure $fallback Rendered only if the visitor can see no rows.
	 */
	public static function render( string $kind, mixed $opts, mixed $perPage, bool $inherit, mixed $class, \Closure $item, ?\Closure $fallback = null ): Html { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase, Universal.NamingConventions.NoReservedKeywordParameterNames.classFound -- Preserve the existing PHP variable name. Preserve the existing PHP parameter name.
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
				'with'    => $opts['with'] ?? null,
			),
			static fn ( mixed $v ): bool => null !== $v
		);
		try {
			$total = $all ? 0 : db()->count( $kind, $where, $viewer );
			// A page past the last one is the last one, as `<Pagination>` marks it.
			$page = max( 1, min( $page, (int) ceil( $total / $size ) ) );
			$rows = db()->findMany(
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
		if ( array() === $rows && null !== $fallback ) {
			$html = Html::child( $fallback() );
			Feeds::advertise( $kind, null === $narrow ? null : $term );

			return Html::raw( $html );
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
		// Core's loop ends by setting the template tags up for the main query's post again. Inside
		// another loop's item that is the wrong post for what the item renders next: core puts
		// `$post` back itself (WP_Block::render), and the rest (`$id`, `$authordata`, the pages) here.
		$around = array() === self::$loops ? null : ( $GLOBALS['post'] ?? null );
		self::register();
		self::$loops[ $token ] = array(
			'rows'   => $by_id,
			'items'  => $items,
			'item'   => $item,
			'record' => Blocks::marking() ? Editing::loop_records( $kind ) : null,
			'error'  => null,
			// The posts the kind's read selected. Their status already passed the
			// kind's draft visibility, so core's own status filter must not drop them again.
			'vars'   => array(
				'post_type'           => $type,
				'post__in'            => array() === $ids ? array( 0 ) : $ids,
				// selected() restores the order. SQL FIELD() would take one argument per
				// post plus the column, more than SQLite allows on a large archive.
				'orderby'             => 'none',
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
			if ( $around instanceof \WP_Post ) {
				setup_postdata( $around );
			}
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
			// After every other filter: the loop's query is the loop's own.
			add_filter( 'query_loop_block_query_vars', self::vars( ... ), PHP_INT_MAX, 2 );
			add_action( 'pre_get_posts', self::keep_selection( ... ), PHP_INT_MAX );
			add_filter( 'the_posts', self::selected( ... ), PHP_INT_MAX, 2 );
			add_filter( 'post_class_taxonomies', self::classes( ... ), PHP_INT_MAX, 3 );
		}
	}

	/**
	 * The request's page number: the page's own `search.page` when it declares one, else `?page=N`
	 * read as a typed `search` reads a whole number (AppRouter::search). Never below 1; render()
	 * keeps it to the pages there are.
	 */
	private static function page(): int {
		$declared = self::$route['page'] ?? null;
		if ( null !== $declared ) {
			return is_int( $declared[0] ) ? max( 1, $declared[0] ) : 1;
		}
		$query = (string) ( $_SERVER['QUERY_STRING'] ?? ( wp_parse_url( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), PHP_URL_QUERY ) ?? '' ) );
		foreach ( \SpacePress\QueryString::parse( $query ) as [$name, $value] ) {
			if ( self::PAGE === $name ) {
				return 1 === preg_match( '/\A-?\d{1,15}\z/', $value ) ? max( 1, (int) $value ) : 1;
			}
		}

		return 1;
	}

	/**
	 * `query_loop_block_query_vars`, last: a SpacePress loop queries the posts its kind's read
	 * selected and carries its loop's name for {@see selected()}. Nothing another
	 * hook on this filter set is kept: any of it could change which posts the loop holds
	 * (`showposts`, `offset`, `post__not_in`).
	 */
	public static function vars( mixed $query, mixed $block = null ): mixed {
		$token = $block instanceof \WP_Block ? ( $block->context['query']['spLoop'] ?? null ) : null;

		return is_string( $token ) && isset( self::$loops[ $token ] ) ? array( 'sp_loop' => $token ) + self::$loops[ $token ]['vars'] : $query;
	}

	/** A query hook must not disable the filter that restores this loop's membership and order. */
	public static function keep_selection( \WP_Query $query ): void {
		$token = $query->get( 'sp_loop' );
		if ( is_string( $token ) && isset( self::$loops[ $token ] ) ) {
			// WordPress returns ID-only results before applying the_posts.
			$query->set( 'fields', 'all' );
			$query->set( 'suppress_filters', false );
		}
	}

	/**
	 * `the_posts`, last: a SpacePress loop's query gives the posts its kind's read selected, in that
	 * order, all of them and no other. A post a query hook added never reaches core's wrappers, and
	 * one a hook's limit or offset left out (`pre_get_posts`) is still there.
	 */
	public static function selected( mixed $posts, mixed $query = null ): mixed {
		$token = $query instanceof \WP_Query ? $query->get( 'sp_loop' ) : null;

		return is_string( $token ) && isset( self::$loops[ $token ] ) ? self::exactly( array_keys( self::$loops[ $token ]['rows'] ), $posts ) : $posts;
	}

	/**
	 * The posts with `$ids`, in that order: the ones a query found, and the rest read by id.
	 *
	 * @param list<int> $ids
	 * @return list<\WP_Post>
	 */
	public static function exactly( array $ids, mixed $found ): array {
		$have = array();
		foreach ( is_array( $found ) ? $found : array() as $post ) {
			if ( $post instanceof \WP_Post ) {
				$have[ $post->ID ] = $post;
			}
		}
		$posts = array();
		foreach ( $ids as $id ) {
			$post = $have[ $id ] ?? get_post( $id );
			if ( $post instanceof \WP_Post ) {
				$posts[] = $post;
			}
		}

		return $posts;
	}

	/**
	 * `post_class_taxonomies`: core adds no `<taxonomy>-<term>` classes to the wrapper of a SpacePress
	 * loop's item. It reads a post's terms itself, past the terms field's read rule and the term's
	 * own. Core's call can't be told from another that asks for the wrapper's class
	 * (`get_post_class( 'wp-block-post', $id )`) for an item of a loop being rendered, so that one
	 * gets no term classes either: the broader match never prints a term the rules hide. Any other
	 * `post_class()` call is its caller's, as everywhere else on the site.
	 */
	public static function classes( mixed $taxonomies, mixed $post = 0, mixed $classes = array() ): mixed {
		if ( ! in_array( 'wp-block-post', (array) $classes, true ) ) {
			return $taxonomies;
		}
		foreach ( self::$loops as $loop ) {
			if ( isset( $loop['rows'][ (int) $post ] ) ) {
				return array();
			}
		}

		return $taxonomies;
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
			$html   = Html::child( ( $loop['item'] )( $row, $index, $loop['items'] ) );
			$record = $loop['record'] ? ( $loop['record'] )( $id ) : null;
			if ( null === $record ) {
				return $html;
			}
			// A card can have several roots. Keep its markup and any nested loop's own links.
			$tags = \WP_HTML_Processor::create_fragment( $html );
			if ( null === $tags ) {
				return $html;
			}
			$top = null;
			while ( $tags->next_tag() ) {
				$top ??= $tags->get_current_depth();
				if ( $tags->get_current_depth() === $top ) {
					$tags->set_attribute( 'data-sp-collection', $record['collection'] );
					$tags->set_attribute( 'data-sp-record', (string) $record['id'] );
				}
			}
			return $tags->get_updated_html();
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
		if ( null === ( self::$route['kind'] ?? null ) ) {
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
