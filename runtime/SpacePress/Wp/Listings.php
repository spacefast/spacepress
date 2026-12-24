<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Access;
use SpacePress\HttpError;
use SpacePress\Render\Cache;
use SpacePress\Render\Reads;
use SpacePress\Seam;
use SpacePress\Sql;
use SpacePress\Viewer;

/**
 * WordPress's own lists under the read rules: Latest Posts, Query Loop, archives, search, previous
 * and next links, `get_posts()`, comments and embeds show a visitor only the records of a kind that
 * its read rule lets them read.
 *
 * - Where: a query made while a page is rendered for a visitor ({@see rendering()}). That is a
 *   front-end request from the moment WordPress has parsed it until the answer is sent, app code that
 *   reads as a visitor (an unsigned `route.ts`), and content rendered anywhere else
 *   (`content.rendered` in REST, a block preview). Everything outside it sees
 *   every row: wp-admin, REST's own queries (which have their own checks), cron, WP-CLI, the
 *   migrations and install checks on `init`, and a write in progress.
 * - Core's REST routes for search, comments and media ask for the same condition ({@see VISIBLE}): their
 *   own checks don't know the rule, or leave the hidden ones in the total.
 * - What: the rule and nothing else, as {@see CoreAccess::admits()} asks for a post's own page.
 *   WordPress still decides which statuses a query lists, and lists a post with a password.
 * - How: a condition in the query's SQL, so counts and pages are right and no post is asked about on
 *   its own. WordPress keys its query caches by that SQL, so one visitor's list is never another's.
 * - A page whose list depends on the rows themselves is recorded as listing the kind, so a write to
 *   any of them purges it ({@see Reads}). Nothing records what a theme's page read, so there a rule
 *   that is a function keeps the answer out of shared caches ({@see unshared()}).
 * - SQL a plugin writes itself is the plugin's own, like the totals WordPress stores with a term.
 *
 * The same goes for WordPress's posts on a site that has them off, and for the installer's own post
 * ({@see BuiltIns}): nobody is shown those, whoever asks.
 *
 * A build in which anyone may read every kind registers nothing on a site without either.
 */
final class Listings {

	/** The cache group whose last change stands for the rows of the app's own tables. */
	private const ROWS = 'sp_rows';

	/** How many readable matches of a plugin's a visitor the rule restricts can page through, and how often it is asked for them. */
	private const MATCHES = 100;
	private const BATCHES = 10;

	/** The query argument with which a REST route asks for what its reader may read. */
	private const VISIBLE = 'sp_visible';

	/** @var array<string, string> post type => its kind, for the kinds with a read rule */
	private static array $kinds = array();
	/** The site the kinds are of: another site of the network has its own app, or none. */
	private static int $site = 0;
	/** WordPress has parsed a front-end request and has not finished answering it. */
	private static bool $answering = false;
	/** A query of this class's own, or of a rule being asked: it sees every row. */
	private static bool $trusted = false;
	/** @var ?\WeakMap<\WP_Query, int> how many readable records a plugin's answer has ({@see known()}) */
	private static ?\WeakMap $totals = null;
	/** A plugin is asked for its matches: {@see matches()} looks at them. */
	private static bool $asking = false;
	/** WordPress's own users routes or its users ability look for authors ({@see seeking()}). */
	private static bool $seeking = false;
	/** WP_Embed asks for an embed next, which it stores for every visitor ({@see embed()}). */
	private static bool $storing = false;
	/** @var list<array{0: array<string, array{ids: list<int|string>, listed: bool}>, 1: list<string>}> what conditions read before any render recorded it: the main query's */
	private static array $before = array();
	/** @var array<string, array{0: string, 1: array<string, array{ids: list<int|string>, listed: bool}>, 2: list<string>}> conditions by kind, table alias and filter, with what they read */
	private static array $compiled = array();

	public static function register( Plugin $plugin ): void {
		self::$kinds    = array();
		self::$compiled = array();
		self::$site     = get_current_blog_id();
		foreach ( $plugin->schema->collections() as $name => $spec ) {
			$type = $spec['wp']['postType'] ?? null;
			if ( is_string( $type ) && CoreAccess::collectionIn( $plugin->schema, $type ) === (string) $name && self::ruled( $spec ) ) {
				self::$kinds[ $type ] = (string) $name;
			}
		}
		if ( array() === self::$kinds && BuiltIns::on( $plugin->schema, 'posts' ) && ! BuiltIns::may_have_sample( $plugin->schema ) ) {
			return;
		}
		// Last: a REST request is answered inside this action, and wp-admin's lists fire it too.
		$parsed = static function (): void {
			self::$answering = ! is_admin();
		};
		add_action( 'parse_request', $parsed, PHP_INT_MAX, 0 );
		// A plugin can answer a request WordPress never parsed.
		add_action( 'template_redirect', $parsed, PHP_INT_MIN, 0 );
		add_action(
			'shutdown',
			static function (): void {
				self::$answering = false;
				self::$before    = array();
			},
			PHP_INT_MIN,
			0
		);
		// The last filter on a query's clauses, and the ones `suppress_filters` (get_posts()) leaves on.
		add_filter( 'posts_clauses_request', array( self::class, 'clauses' ), PHP_INT_MAX, 2 );
		add_filter( 'posts_pre_query', array( self::class, 'request' ), PHP_INT_MAX, 2 );
		add_filter( 'posts_request_ids', array( self::class, 'ids_request' ), PHP_INT_MAX, 2 );
		add_filter( 'the_posts', array( self::class, 'namesakes' ), PHP_INT_MAX, 2 );
		add_filter( 'found_posts', array( self::class, 'total' ), PHP_INT_MAX, 2 );
		$adjacent = static fn ( mixed $where ): mixed => is_string( $where ) ? $where . self::condition( 'p' ) : $where;
		add_filter( 'get_previous_post_where', $adjacent, PHP_INT_MAX );
		add_filter( 'get_next_post_where', $adjacent, PHP_INT_MAX );
		add_filter( 'getarchives_where', static fn ( mixed $where ): mixed => is_string( $where ) ? $where . self::condition( $GLOBALS['wpdb']->posts ) : $where, PHP_INT_MAX );
		add_action( 'pre_get_comments', array( self::class, 'comments' ), PHP_INT_MAX );
		add_filter( 'comments_clauses', array( self::class, 'comment_clauses' ), PHP_INT_MAX, 2 );
		// The site's comments feed joins the posts table itself. Feeds adds the kinds' own rules.
		add_filter( 'comment_feed_where', static fn ( mixed $where, mixed $query = null ): mixed => is_string( $where ) && $query instanceof \WP_Query && ! $query->is_singular() && self::rendering() ? $where . self::absent( $GLOBALS['wpdb']->posts ) : $where, PHP_INT_MAX, 2 );
		foreach ( array( 'rest_post_search_query', 'rest_comment_query', 'rest_attachment_query' ) as $hook ) {
			add_filter( $hook, static fn ( mixed $args ): mixed => is_array( $args ) ? array( self::VISIBLE => true ) + $args : $args, PHP_INT_MAX );
		}
		add_filter( 'rest_request_before_callbacks', array( self::class, 'asked_of' ), PHP_INT_MAX, 3 );
		add_filter( 'rest_request_after_callbacks', array( self::class, 'refused' ), PHP_INT_MAX, 3 );
		add_filter( 'rest_request_before_callbacks', static fn ( mixed $response, mixed $handler, mixed $request ): mixed => self::seeking( $response, $request, array( 'GET', 'HEAD' ) ), PHP_INT_MIN, 3 );
		add_filter( 'rest_request_after_callbacks', array( self::class, 'sought' ), PHP_INT_MAX );
		// Core asks once more for the Allow header, whatever the method was.
		add_filter( 'rest_post_dispatch', static fn ( mixed $response, mixed $server, mixed $request ): mixed => self::seeking( $response, $request ), PHP_INT_MIN, 3 );
		add_filter( 'rest_post_dispatch', array( self::class, 'sought' ), PHP_INT_MAX );
		add_action(
			'wp_before_execute_ability',
			static function ( mixed $name ): void {
				self::$seeking = 'core/users-query' === $name;
			},
			PHP_INT_MAX
		);
		add_filter( 'wp_ability_execute_result', array( self::class, 'sought' ), PHP_INT_MIN );
		add_action( 'pre_user_query', array( self::class, 'authors' ), PHP_INT_MAX );
		add_filter( 'get_usernumposts', array( self::class, 'author_total' ), PHP_INT_MAX, 4 );
		add_filter( 'rest_prepare_nav_menu_item', array( self::class, 'menu_item' ), PHP_INT_MAX, 2 );
		add_filter( 'is_post_embeddable', array( self::class, 'embeddable' ), PHP_INT_MAX, 2 );
		add_filter( 'embed_oembed_html', array( self::class, 'embed' ), PHP_INT_MAX, 2 );
		add_filter(
			'embed_oembed_discover',
			static function ( mixed $discover ): mixed {
				self::$storing = true;
				return $discover;
			},
			PHP_INT_MAX
		);
		add_filter( 'pre_oembed_result', array( self::class, 'oembed' ), PHP_INT_MAX, 2 );
		add_filter( 'block_core_breadcrumbs_items', array( self::class, 'breadcrumbs' ), PHP_INT_MAX );
		// First: WordPress decides next whether the address has anything at it.
		add_filter( 'pre_handle_404', array( self::class, 'own_page' ), PHP_INT_MIN, 2 );
		if ( array_any( self::$kinds, self::computed( ... ) ) ) {
			// After what answers a request itself, a download or a redirect: what is left is the theme's page.
			add_action( 'template_redirect', array( self::class, 'unshared' ), PHP_INT_MAX, 0 );
		}
		// Nor does a redirect from an address without a post name one the visitor may not read.
		add_filter( 'old_slug_redirect_post_id', static fn ( mixed $id ): mixed => self::hides( (int) $id ) ? 0 : $id, PHP_INT_MAX );
		add_filter( 'redirect_canonical', array( self::class, 'canonical' ), PHP_INT_MAX );
		// wp-trackback.php takes a post's ID from its own address, redirects to the post and takes comments on it.
		add_action( 'wp', array( self::class, 'trackback' ), PHP_INT_MAX, 0 );
		// So does the comment form's handler, which says whether comments are closed.
		add_action( 'comment_closed', array( self::class, 'comment_on' ), PHP_INT_MIN );
		add_action( 'pre_comment_on_post', array( self::class, 'comment_on' ), PHP_INT_MIN );
		// And XML-RPC, which takes an ID or an address.
		add_action(
			'xmlrpc_call',
			static function ( mixed $method, mixed $args = null ): void {
				if ( 'wp.newComment' === $method ) {
					self::comment_on( is_numeric( $args[3] ) ? $args[3] : self::named( (string) $args[3] ) );
				}
			},
			PHP_INT_MIN,
			2
		);
		// A rule can filter by rows of the app's own tables, whose writes WordPress's caches don't see.
		\SpacePress\Extensions::onWritten(
			static function ( string $op, string $collection ): void {
				if ( ! in_array( $collection, self::$kinds, true ) ) {
					\SpacePress\Extensions::afterCommit( static fn () => wp_cache_set_last_changed( self::ROWS ) );
				}
			}
		);
	}

	/** Whether a kind's read rule can keep a record from anyone. */
	public static function ruled( array $spec ): bool {
		$rule = Access::collectionRules( $spec )['read'];

		return 'anyone' !== ( $rule['role'] ?? null ) && true !== ( $rule['allow'] ?? null );
	}

	/** Whether any kind of this site has a read rule that can hide a record. */
	public static function ruling(): bool {
		return array() !== self::$kinds;
	}

	/** Whether a query made now is part of what a visitor is shown. */
	private static function rendering(): bool {
		return self::visited() && ( self::$answering || null !== Seam::viewer() || Reads::recording() || doing_filter( 'the_content' ) || null !== \WP_Block_Supports::$block_to_render )
			&& true !== Plugin::instance()?->connection()->busy();
	}

	/** Whether a query made now can be for a visitor at all: not for a job, a command, another site or this class. */
	private static function visited(): bool {
		// WordPress stores the embed it builds in `pre_oembed_result` for every visitor: embed() decides.
		return ! self::$trusted && ! doing_filter( 'pre_oembed_result' ) && ! wp_doing_cron() && ! ( defined( 'WP_CLI' ) && WP_CLI ) && get_current_blog_id() === self::$site;
	}

	/** @param callable(): mixed $read */
	private static function trusted( callable $read ): mixed {
		$previous      = self::$trusted;
		self::$trusted = true;
		try {
			return $read();
		} finally {
			self::$trusted = $previous;
		}
	}

	/** Who the page is rendered for: null when their account is suspended. */
	private static function viewer(): ?Viewer {
		return Seam::viewer() ?? CoreAccess::viewer();
	}

	/**
	 * SQL for a query on the posts table, there called `$alias`: of each kind with a read rule, only
	 * the rows the visitor may read. Empty outside a render, and when the rules leave nothing out.
	 *
	 * @param ?list<string> $types the post types the query names, or null when it may hold any
	 * @param bool          $asked a REST route asked for it ({@see VISIBLE}), so it needs no render
	 */
	private static function condition( string $alias, ?array $types = null, bool $asked = false ): string {
		return self::applies( $asked ) ? ( null === $types || in_array( 'post', $types, true ) ? self::absent( $alias ) : '' ) . self::rules( $alias, $types, $asked ) : '';
	}

	private static function applies( bool $asked ): bool {
		return $asked ? ! self::$trusted && get_current_blog_id() === self::$site : self::rendering();
	}

	/** SQL that leaves out what this site doesn't count as a post ({@see BuiltIns}). */
	private static function absent( string $alias ): string {
		$schema = Plugin::instance()->schema;

		return match ( true ) {
			! BuiltIns::on( $schema, 'posts' ) => " AND $alias.post_type <> 'post'",
			BuiltIns::sample( $schema ) => " AND $alias.ID <> 1",
			default => '',
		};
	}

	/** SQL for the kinds' read rules alone. */
	private static function rules( string $alias, ?array $types, bool $asked ): string {
		$kinds = null === $types ? self::$kinds : array_intersect_key( self::$kinds, array_fill_keys( $types, true ) );
		if ( array() === $kinds || ! self::applies( $asked ) ) {
			return '';
		}

		$ask = static fn (): string => self::trusted(
			static function () use ( $kinds, $alias ): string {
				global $wpdb;
				$viewer = self::viewer();
				$sql    = '';
				foreach ( $kinds as $type => $kind ) {
					$sql .= ( null === $viewer ? null : self::allowed( $kind, $type, $viewer, $alias ) )
						?? $wpdb->prepare( ' AND %i.post_type <> %s', $alias, $type );
				}
				if ( str_contains( $sql, 'SELECT' ) ) {
					// The filter reads other tables: a change there must not find the list cached.
					$sql .= $wpdb->prepare( ' AND %s <> %s', md5( implode( ' ', array_map( wp_cache_get_last_changed( ... ), array( self::ROWS, 'users', 'terms' ) ) ) ), '' );
				}

				// wpdb writes a `%` as a token that is new in each request, which the caches would take for new SQL.
				return $wpdb->remove_placeholder_escape( $sql );
			}
		);
		if ( Reads::recording() ) {
			return $ask();
		}
		$sql            = Reads::during( $ask, $reads, $also );
		self::$before[] = array( $reads, $also );

		return $sql;
	}

	/** A render that shows what the main query found depends on what its condition read, also when it found nothing. */
	public static function replay(): void {
		foreach ( self::$before as [$reads, $also] ) {
			Reads::replay( $reads, $also );
		}
	}

	/** SQL for the rows of a kind its read rule lets the visitor read: empty for every row, null for none. */
	private static function allowed( string $kind, string $type, Viewer $viewer, string $alias ): ?string {
		$plugin = Plugin::instance();
		$spec   = $plugin->schema->collection( $kind );
		$rule   = Access::collectionRules( $spec )['read'];
		if ( null !== $plugin->unavailable() && self::computed( $kind ) ) {
			return null; // While storage is behind this build, a function rule can't be asked.
		}
		try {
			// Asked for each list, not remembered here: what the rule reads is also this page's to record.
			$allowed = $plugin->db()->current( static fn (): bool|array => Access::evaluate( $rule, $viewer, 'read', null, $spec['columns'], $kind ) );
			if ( ! is_array( $allowed ) ) {
				return $allowed ? '' : null;
			}

			return self::compiled( $kind, $type, $allowed, $alias );
		} catch ( HttpError ) {
			return null; // As CoreAccess: a filter that doesn't compile denies.
		}
	}

	/** Whether the kind's read rule is a function. */
	private static function computed( string $kind ): bool {
		return ! Access::isShorthand( Access::collectionRules( Plugin::instance()->schema->collection( $kind ) )['read'] );
	}

	/**
	 * A theme's page on a site with a function rule: any block, menu or shortcode in it can list a kind,
	 * also after its headers are sent, and nothing records what the rule read.
	 */
	public static function unshared(): void {
		if ( ! headers_sent() && ! is_feed() && ! is_robots() && ! is_favicon() && ! is_trackback() ) {
			// Headers alone: Cache::guard() opens an output buffer, here inside one a plugin rewrites the page with.
			Cache::send( Cache::PRIVATE );
		}
	}

	/** The condition for a filter. The page depends on every row it looks at: the kind's own, and those of related kinds. */
	private static function compiled( string $kind, string $type, array $filter, string $alias ): string {
		$plugin = Plugin::instance();
		$key    = serialize( array( $kind, $alias, $filter ) );
		if ( ! isset( self::$compiled[ $key ] ) ) {
			$db = $plugin->db();
			// WordPress caches a list by its SQL, which has to be the same on every page: so are its aliases.
			// Each stays inside its own subquery.
			$sql                    = Reads::during( static fn (): array => $db->current( static fn (): array => Sql::clauses( $plugin->schema, $db->store(), $kind, $alias, array(), '', array( $filter ), null, false, 'sp_l_' ) ), $reads, $also );
			self::$compiled[ $key ] = array( KindUrls::scoped( $type, $sql, $plugin->connection(), $alias ), $reads, $also );
		}

		[$condition, $reads, $also] = self::$compiled[ $key ];
		Reads::listed( $kind );
		Reads::replay( $reads, $also );

		return $condition;
	}

	/** The condition for one WP_Query. */
	private static function of( \WP_Query $query ): string {
		$types = array_values( array_filter( (array) $query->get( 'post_type' ), is_string( ... ) ) );
		$any   = in_array( 'any', $types, true );
		// The one post an address names is own_page()'s to decide, unless an app page serves the address.
		// A name asked for in several post types can find several.
		if ( $query->is_main_query() && $query->is_singular() && count( $types ) < 2 && ! $any ) {
			return '';
		}

		$asked = true === $query->get( self::VISIBLE );
		$posts = $GLOBALS['wpdb']->posts;
		if ( $asked && array( 'attachment' ) === $types ) {
			return self::files( $posts );
		}

		return self::condition( $posts, $any || array() === $types || in_array( '', $types, true ) ? null : $types, $asked );
	}

	/** `posts_clauses_request`, last. */
	public static function clauses( mixed $clauses, mixed $query = null ): mixed {
		$sql = is_array( $clauses ) && $query instanceof \WP_Query ? self::of( $query ) : '';
		if ( '' !== $sql ) {
			// In brackets: a condition a plugin joined with OR must not get round this one.
			$clauses['where'] = ' AND (1=1 ' . ( $clauses['where'] ?? '' ) . ')' . $sql;
		}

		return $clauses;
	}

	/**
	 * `posts_pre_query`, last: a query with `suppress_filters` runs no filter on its clauses, so its
	 * finished SQL gets the condition here, before WordPress looks for it in its cache. Posts another
	 * plugin found (a search service) are checked in one query.
	 */
	public static function request( mixed $posts, mixed $query = null ): mixed {
		if ( self::$asking || ! $query instanceof \WP_Query || ( ! is_array( $posts ) && ! $query->get( 'suppress_filters' ) ) ) {
			return $posts;
		}
		$sql = self::of( $query );
		if ( '' === $sql ) {
			return $posts;
		}
		if ( $query->get( 'suppress_filters' ) ) {
			// WordPress stores whatever is listed under this SQL, also a list a plugin found.
			$request = self::insert( (string) $query->request, $sql );
			if ( null === $request ) {
				$query->set( 'cache_results', false );
				$posts ??= array(); // Not SQL this can narrow: list nothing rather than everything.
			} else {
				$query->request = $request;
			}
		}
		if ( ! is_array( $posts ) ) {
			return $posts;
		}

		// Without a read rule there is nothing a total could give away: the plugin's stand.
		return self::absent( $GLOBALS['wpdb']->posts ) === $sql ? self::readable( $posts, $sql ) : self::known( $posts, $query, $sql );
	}

	/**
	 * What a plugin found, as far as the visitor may know it. Its totals count hidden records, and a
	 * short page shows that some were left out: asking for one word at a time would tell which words
	 * those hold. So the plugin is asked from its first match on, until MATCHES readable ones are found
	 * or it has no more, and the page and the numbers come from those alone. Nothing past them is listed.
	 *
	 * @param array<mixed> $posts the page the plugin gave
	 * @return array<mixed>
	 */
	private static function known( array $posts, \WP_Query $query, string $sql ): array {
		$size  = (int) $query->get( 'posts_per_page' );
		$page  = max( 1, (int) $query->get( 'paged' ) );
		$from  = is_numeric( $query->get( 'offset' ) ) ? absint( $query->get( 'offset' ) ) : max( 0, $size ) * ( $page - 1 );
		$whole = $size <= 0 || ( 0 === $from && count( $posts ) < $size && (int) $query->found_posts <= count( $posts ) );
		$first = $whole ? null : self::matches( $query, $sql );
		$kept  = null === $first ? self::readable( $posts, $sql ) : array_slice( $first, $from, $size );
		$found = count( $first ?? $kept );
		if ( null === $first && ! $whole && $found > 0 ) {
			$found += $from; // The plugin answers once, so this page is all there is to go by.
		}

		$query->found_posts     = $found;
		$query->max_num_pages   = $size > 0 ? (int) ceil( $found / $size ) : min( 1, $found );
		self::$totals         ??= new \WeakMap();
		self::$totals[ $query ] = $found;

		return $kept;
	}

	/** @return ?array<mixed> the first readable records the plugin that answers this query finds, or null when it doesn't answer again */
	private static function matches( \WP_Query $query, string $sql ): ?array {
		$vars = $query->query_vars;
		$kept = $seen = array(); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Two empty lists.
		$want = max( self::MATCHES, (int) $query->get( 'posts_per_page' ) );
		try {
			self::$asking = true;
			for ( $page = 1; $page <= self::BATCHES && count( $kept ) < $want; $page++ ) {
				$query->query_vars = array( 'posts_per_page' => $want, 'paged' => $page, 'offset' => '' ) + $vars; // phpcs:ignore WordPress.Arrays.ArrayDeclarationSpacing.AssociativeArrayFound -- One query's paging.
				$batch             = apply_filters_ref_array( 'posts_pre_query', array( null, &$query ) );
				$new               = array();
				foreach ( is_array( $batch ) ? $batch : array() as $post ) {
					$id = (int) ( is_object( $post ) ? $post->ID ?? 0 : $post );
					if ( ! isset( $seen[ $id ] ) ) {
						$seen[ $id ] = true;
						$new[]       = $post;
					}
				}
				array_push( $kept, ...self::readable( $new, $sql ) );
				if ( array() === $new || (int) $query->found_posts <= count( $seen ) ) {
					break;
				}
			}
		} finally {
			self::$asking      = false;
			$query->query_vars = $vars;
		}

		return array() === $seen ? null : array_slice( $kept, 0, $want );
	}

	/** `found_posts`, last: for a query of ids WordPress counts a plugin's answer itself, by another query's rows. */
	public static function total( mixed $found, mixed $query = null ): mixed {
		return $query instanceof \WP_Query && ! self::$asking ? self::$totals[ $query ] ?? $found : $found;
	}

	/**
	 * `the_posts`, last: an import can leave several posts with one name, and an address finds them all.
	 * It is that of the first one the visitor may read. When there is none, the page's 404 says so.
	 * WordPress has checked who may see a draft for the first post alone, so the others have to be public.
	 */
	public static function namesakes( mixed $posts, mixed $query = null ): mixed {
		if ( ! is_array( $posts ) || count( $posts ) < 2 || ! $query instanceof \WP_Query || ! $query->is_main_query() || ! $query->is_singular() || ! self::rendering() ) {
			return $posts;
		}
		$first = $posts[0] ?? null;
		$kept  = array_values( array_filter( $posts, static fn ( mixed $post ): bool => ! $post instanceof \WP_Post || ( ( $first === $post || is_post_publicly_viewable( $post ) ) && self::admits( $post ) ) ) );

		return array() === $kept ? array_slice( $posts, 0, 1 ) : $kept;
	}

	/** `posts_request_ids`: a plugin can make WordPress build the query again, for its ids alone. */
	public static function ids_request( mixed $request, mixed $query = null ): mixed {
		if ( ! is_string( $request ) || ! $query instanceof \WP_Query || ! $query->get( 'suppress_filters' ) ) {
			return $request;
		}
		$sql = self::of( $query );

		return '' === $sql ? $request : ( self::insert( $request, $sql ) ?? "SELECT ID FROM {$GLOBALS['wpdb']->posts} WHERE 1=0" );
	}

	/** The condition put first in WP_Query's own SQL, or null when the place for it isn't the only one like it. */
	private static function insert( string $request, string $sql ): ?string {
		$done = preg_replace_callback( '/\n\s*WHERE 1=1(?=\s)/', static fn ( array $m ): string => $m[0] . $sql, $request, -1, $found );

		return 1 === $found ? $done : null;
	}

	/**
	 * @param array<mixed> $posts posts, rows or ids
	 * @return array<mixed>
	 */
	private static function readable( array $posts, string $sql ): array {
		global $wpdb;
		$id  = static fn ( mixed $post ): int => (int) ( is_object( $post ) ? $post->ID ?? 0 : $post );
		$ids = array_values( array_unique( array_map( $id, $posts ) ) );
		if ( array() === $ids ) {
			return $posts;
		}
		$kept = array_fill_keys( array_map( intval( ... ), $wpdb->get_col( "SELECT {$wpdb->posts}.ID FROM {$wpdb->posts} WHERE {$wpdb->posts}.ID IN (" . implode( ',', $ids ) . ')' . $sql ) ), true ); // phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared, WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Integers, and the compiled condition.

		return array_values( array_filter( $posts, static fn ( mixed $post ): bool => isset( $kept[ $id( $post ) ] ) ) );
	}

	/** `pre_get_comments`: WordPress caches comments by the query's arguments, so the condition joins them. */
	public static function comments( \WP_Comment_Query $query ): void {
		$asked = true === ( $query->query_vars[ self::VISIBLE ] ?? null );
		$sql   = self::on( $GLOBALS['wpdb']->comments, $asked );
		if ( '' !== $sql ) {
			$query->query_vars['cache_domain'] = ( $query->query_vars['cache_domain'] ?? 'core' ) . ':' . md5( $sql . wp_cache_get_last_changed( 'posts' ) );
		}
	}

	/** `comments_clauses`: Latest Comments names the post each comment is on. */
	public static function comment_clauses( mixed $clauses, mixed $query = null ): mixed {
		global $wpdb;
		$sql = is_array( $clauses ) ? self::on( $wpdb->comments, $query instanceof \WP_Comment_Query && true === ( $query->query_vars[ self::VISIBLE ] ?? null ) ) : '';
		if ( '' !== $sql ) {
			$where            = trim( (string) ( $clauses['where'] ?? '' ) );
			$clauses['where'] = ( '' === $where ? '' : "($where) AND " ) . $sql;
		}

		return $clauses;
	}

	/** SQL: a comment is on a record its reader may open, or on none. Empty when they may open every one. */
	private static function on( string $comments, bool $asked ): string {
		$sql = self::condition( 'sp_on', null, $asked );

		return '' === $sql ? '' : self::each( "$comments.comment_post_ID", 'sp_on', $sql . self::files( 'sp_on', $asked ) );
	}

	/**
	 * SQL for a query on the posts table, there called `$alias`: a file only when its reader may open the
	 * record it is attached to, or uploaded it, as core hides the files of a private post.
	 */
	public static function files( string $alias, bool $asked = true ): string {
		$sql = self::rules( 'sp_of', null, $asked );
		if ( '' === $sql ) {
			return '';
		}
		$user = (int) ( self::viewer()?->user['id'] ?? 0 );

		return " AND ($alias.post_type <> 'attachment'" . ( $user > 0 ? " OR $alias.post_author = $user" : '' ) . ' OR ' . self::each( "$alias.post_parent", 'sp_of', $sql ) . ')';
	}

	/** SQL: `$sql` holds for post `$column`, or there is none. One lookup by its key for each row: for an EXISTS, MySQL reads the whole table first. */
	private static function each( string $column, string $alias, string $sql ): string {
		return "COALESCE((SELECT CASE WHEN 1=1$sql THEN 1 ELSE 0 END FROM {$GLOBALS['wpdb']->posts} $alias WHERE $alias.ID = $column), 1) = 1";
	}

	/** `rest_prepare_nav_menu_item`: whoever can edit posts can list these. An item without a label of its own has the record's title. */
	public static function menu_item( mixed $response, mixed $item = null ): mixed {
		if ( ! $response instanceof \WP_REST_Response || ! is_object( $item ) || 'post_type' !== ( $item->type ?? null ) || ! self::hides( (int) ( $item->object_id ?? 0 ) ) ) {
			return $response;
		}
		$data = $response->get_data();
		if ( isset( $data['url'] ) ) {
			$data['url'] = '';
		}
		if ( isset( $data['title'] ) && '' === (string) get_post_field( 'post_title', (int) $item->ID, 'raw' ) ) {
			$data['title'] = array_fill_keys( array_keys( (array) $data['title'] ), '' );
		}
		$response->set_data( $data );

		return $response;
	}

	/** The core controller that answers a REST request. */
	private static function controller( mixed $handler ): mixed {
		$check = is_array( $handler ) ? $handler['permission_callback'] ?? null : null;

		return is_array( $check ) ? $check[0] ?? null : null;
	}

	/** `rest_request_before_callbacks`: a hidden record's comments and terms, and a comment on one, are asked for as of an ID that isn't there. */
	public static function asked_of( mixed $response, mixed $handler, mixed $request ): mixed {
		if ( null !== $response || ! $request instanceof \WP_REST_Request ) {
			return $response;
		}
		$controller = self::controller( $handler );
		$asked      = $request['post'] ?? null;
		$reads      = in_array( $request->get_method(), array( 'GET', 'HEAD' ), true );
		if ( $controller instanceof \WP_REST_Comments_Controller ) {
			if ( ! empty( $asked ) ) {
				$as_missing = static fn ( mixed $id ): mixed => self::hides( absint( $id ) ) ? PHP_INT_MAX : $id;
				$request->set_param( 'post', is_array( $asked ) ? array_map( $as_missing, $asked ) : $as_missing( $asked ) );
			}
			$comment = $reads ? get_comment( absint( $request->get_url_params()['id'] ?? 0 ) ?: null ) : null; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- 0 is no comment.
			if ( $comment instanceof \WP_Comment && isset( $request->get_url_params()['id'] ) && self::hides( (int) $comment->comment_post_ID ) ) {
				return new \WP_Error( 'rest_comment_invalid_id', __( 'Invalid comment ID.' ), array( 'status' => 404 ) );
			}
		} elseif ( $reads && $controller instanceof \WP_REST_Terms_Controller && is_scalar( $asked ) && self::hides( absint( $asked ) ) ) {
			return new \WP_Error( 'rest_post_invalid_id', __( 'Invalid post ID.' ), array( 'status' => 400 ) );
		}

		return $response;
	}

	/**
	 * `rest_request_after_callbacks`: core refuses to change a published record or a comment on it, or to
	 * show its revisions, with an answer that says it is there. Only a refusal changes, so nobody loses a right.
	 */
	public static function refused( mixed $response, mixed $handler, mixed $request ): mixed {
		$data = is_wp_error( $response ) ? $response->get_error_data() : null;
		if ( ! $request instanceof \WP_REST_Request || ! in_array( is_array( $data ) ? $data['status'] ?? null : null, array( 401, 403 ), true ) ) {
			return $response;
		}
		$url        = $request->get_url_params();
		$id         = absint( $url['parent'] ?? $url['id'] ?? 0 );
		$reads      = in_array( $request->get_method(), array( 'GET', 'HEAD' ), true );
		$controller = self::controller( $handler );
		$comment    = $id > 0 && $controller instanceof \WP_REST_Comments_Controller ? get_comment( $id ) : null;
		$post       = $controller instanceof \WP_REST_Comments_Controller ? (int) ( $comment->comment_post_ID ?? 0 ) : $id;
		if ( ! self::hides( $post ) || ! is_post_publicly_viewable( $post ) ) {
			return $response;
		}
		$missing = match ( true ) {
			null !== $comment => array( 'rest_comment_invalid_id', __( 'Invalid comment ID.' ) ),
			$reads && $controller instanceof \WP_REST_Revisions_Controller => array( 'rest_post_invalid_parent', __( 'Invalid post parent ID.' ) ),
			// To read one, the rule's own refusal is the same for every ID.
			! $reads && ( $controller instanceof \WP_REST_Posts_Controller || $controller instanceof \WP_REST_Revisions_Controller ) => array( 'rest_post_invalid_id', __( 'Invalid post ID.' ) ),
			default => null,
		};

		return null === $missing ? $response : new \WP_Error( $missing[0], $missing[1], array( 'status' => 404 ) );
	}

	/**
	 * Core's users routes start to look for authors: to them, one of hidden records alone is none. Other
	 * REST routes see every row, as for posts.
	 *
	 * @param ?list<string> $methods the methods it is for, or null for all
	 */
	private static function seeking( mixed $response, mixed $request, ?array $methods = null ): mixed {
		self::$seeking = $request instanceof \WP_REST_Request && 1 === preg_match( '#^/wp/v2/users(/|$)#i', $request->get_route() ) && ( null === $methods || in_array( $request->get_method(), $methods, true ) );

		return $response;
	}

	/** They are done. */
	public static function sought( mixed $response ): mixed {
		self::$seeking = false;

		return $response;
	}

	/** `pre_user_query`: where core lists the authors of published records, of ones the reader may open. */
	public static function authors( \WP_User_Query $query ): void {
		global $wpdb;
		$types = $query->get( 'has_published_posts' );
		if ( ! $types ) {
			return;
		}
		$types = true === $types ? array_values( get_post_types( array( 'public' => true ) ) ) : array_values( (array) $types );
		$sql   = self::condition( 'sp_by', $types, self::$seeking && self::visited() );
		if ( '' !== $sql ) {
			$query->query_where .= " AND {$wpdb->users}.ID IN (SELECT sp_by.post_author FROM {$wpdb->posts} sp_by WHERE sp_by.post_status = 'publish' AND " . $wpdb->prepare( 'sp_by.post_type IN (' . implode( ',', array_fill( 0, count( $types ), '%s' ) ) . ')', $types ) . "$sql)"; // phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare -- One placeholder for each type.
		}
	}

	/** `get_usernumposts`: how many of an author's records the reader may open. */
	public static function author_total( mixed $count, mixed $user = 0, mixed $types = 'post', mixed $public_only = false ): mixed {
		global $wpdb;
		$sql = self::condition( 'sp_by', array_values( (array) $types ), self::$seeking && self::visited() );

		return '' === $sql ? $count : (string) $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->posts} sp_by " . get_posts_by_author_sql( $types, true, (int) $user, (bool) $public_only ) . $sql ); // phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared -- Core's own condition and the compiled one.
	}

	/** Whether the visitor may open a record at its own address. A file is as open as the record it is attached to. */
	public static function admits( \WP_Post $post, ?Viewer $viewer = null ): bool {
		if ( 'post' === $post->post_type ) {
			$schema = Plugin::instance()?->schema;
			if ( null !== $schema && ( ! BuiltIns::on( $schema, 'posts' ) || ( 1 === $post->ID && BuiltIns::sample( $schema ) ) ) ) {
				return false;
			}
		}

		return self::permits( $post, $viewer );
	}

	/** Whether the kinds' read rules alone let the visitor open it. */
	private static function permits( \WP_Post $post, ?Viewer $viewer ): bool {
		if ( array() === self::$kinds ) {
			return true;
		}
		$viewer ??= self::viewer();
		if ( 'attachment' === $post->post_type ) {
			$on   = $post->post_parent > 0 ? get_post( $post->post_parent ) : null;
			$user = (int) ( $viewer->user['id'] ?? 0 );

			return ! $on instanceof \WP_Post || 'attachment' === $on->post_type || ( $user > 0 && (int) $post->post_author === $user ) || self::permits( $on, $viewer );
		}
		if ( ! isset( self::$kinds[ $post->post_type ] ) ) {
			return true;
		}
		if ( null !== Plugin::instance()->unavailable() && self::computed( self::$kinds[ $post->post_type ] ) ) {
			return false; // As in allowed().
		}

		return null !== $viewer && self::trusted( static fn (): bool => CoreAccess::admits( $post, $viewer ) );
	}

	private static function hides( int $id ): bool {
		$post = $id > 0 ? get_post( $id ) : null;

		return $post instanceof \WP_Post && ! self::admits( $post );
	}

	/** The post an address of this site names, whoever asks, or 0. */
	private static function named( string $url ): int {
		return self::trusted( static fn (): int => url_to_postid( $url ) );
	}

	/**
	 * `is_post_embeddable`: the oEmbed answer for a post names its title and author. WordPress keeps
	 * the one it builds for this site's own pages for every visitor, so {@see embed()} decides there.
	 */
	public static function embeddable( mixed $embeddable, mixed $post = null ): mixed {
		return $embeddable && $post instanceof \WP_Post && ! doing_filter( 'pre_oembed_result' ) ? self::admits( $post ) : $embeddable;
	}

	/** Whether an address is that of a post the visitor may not read. The page then depends on the kind's rule. */
	private static function conceals( mixed $url ): bool {
		$id   = is_string( $url ) ? self::named( $url ) : 0;
		$post = $id > 0 ? get_post( $id ) : null;
		$post = $post instanceof \WP_Post && 'attachment' === $post->post_type && $post->post_parent > 0 ? get_post( $post->post_parent ) : $post;
		$kind = $post instanceof \WP_Post ? self::$kinds[ $post->post_type ] ?? null : null;
		if ( null !== $kind ) {
			Reads::listed( $kind );
		}

		return self::hides( $id );
	}

	/** `embed_oembed_html`: an embed of a post of this site is a plain link to whoever may not read it. */
	public static function embed( mixed $html, mixed $url = '' ): mixed {
		return self::conceals( $url ) ? $GLOBALS['wp_embed']->maybe_make_link( $url ) : $html;
	}

	/** `pre_oembed_result`: code that asks for an embed itself (`wp_oembed_get()`) gets none of such a post. */
	public static function oembed( mixed $html, mixed $url = '' ): mixed {
		$storing       = self::$storing;
		self::$storing = false;

		return ! $storing && is_string( $html ) && self::conceals( $url ) ? false : $html;
	}

	/** `block_core_breadcrumbs_items`: a page's parents, without the ones the visitor may not read. */
	public static function breadcrumbs( mixed $items ): mixed {
		return is_array( $items ) ? array_values( array_filter( $items, static fn ( mixed $item ): bool => ! is_array( $item ) || ! self::conceals( $item['url'] ?? null ) ) ) : $items;
	}

	/** `redirect_canonical`: no address a visitor guesses leads to one they may not open, nor to an author of such records alone. */
	public static function canonical( mixed $url ): mixed {
		if ( ! is_string( $url ) || 1 === preg_match( '/[?&](?:p|page_id|attachment_id)=\d/', $url ) ) {
			return $url; // An ID is what the visitor asked with.
		}
		$told = is_404() ? self::hides( self::named( $url ) )
			: is_author() && isset( $_GET['author'] ) && 0 === (int) count_user_posts( (int) get_query_var( 'author' ), get_post_types( array( 'public' => true ) ), true ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Which address was asked for.

		return $told ? false : $url;
	}

	/** `wp`: to wp-trackback.php, a hidden record is an ID that isn't there: it has no address and takes no trackback. */
	public static function trackback(): void {
		if ( ! get_query_var( 'tb' ) ) {
			return; // is_trackback() is false once WordPress has found nothing at the address.
		}
		$none = static fn ( mixed $link, mixed $post = null ): mixed => self::hides( (int) ( $post instanceof \WP_Post ? $post->ID : $post ) ) ? '' : $link;
		foreach ( array( 'post_link', 'page_link', 'post_type_link', 'attachment_link' ) as $hook ) {
			add_filter( $hook, $none, PHP_INT_MAX, 2 );
		}
		add_filter( 'pings_open', static fn ( mixed $open, mixed $post = 0 ): mixed => $open && ! self::hides( (int) $post ), PHP_INT_MAX, 2 );
	}

	/** The comment form: a comment on a hidden record ends as core ends one on an ID that isn't there. */
	public static function comment_on( mixed $post ): void {
		if ( ! self::hides( (int) $post ) ) {
			return;
		}
		if ( 'wp-comments-post.php' === ( $GLOBALS['pagenow'] ?? null ) ) {
			exit;
		}
		wp_die( esc_html__( 'Invalid post ID.' ), '', array( 'response' => 404 ) );
	}

	/**
	 * `pre_handle_404`: the main query found a record the visitor may not open. It found nothing, then,
	 * and WordPress does with the address, its feed, its embed and its preview what it does with one that
	 * has nothing at it. A page of the app's reads its own record.
	 */
	public static function own_page( mixed $handled, mixed $query = null ): mixed {
		if ( ! $query instanceof \WP_Query || ! $query->is_singular() || true === AppRouter::instance()?->owns_request() ) {
			return $handled;
		}
		$shown = $query->get_queried_object();
		foreach ( array( 'p', 'page_id', 'attachment_id' ) as $id ) {
			if ( self::hides( (int) $query->get( $id ) ) ) {
				$query->set( $id, PHP_INT_MAX ); // redirect_canonical() looks the ID up again.
			}
		}
		if ( ! $shown instanceof \WP_Post || self::admits( $shown ) ) {
			return $handled;
		}
		$query->posts             = array();
		$query->post              = null;
		$query->post_count        = 0;
		$query->comments          = array();
		$query->comment_count     = 0;
		$query->queried_object    = null;
		$query->queried_object_id = 0;

		return $handled;
	}
}
