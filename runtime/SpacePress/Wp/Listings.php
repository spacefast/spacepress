<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Access;
use SpacePress\HttpError;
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
 * - What: the rule and nothing else, as {@see CoreAccess::admits()} asks for a post's own page.
 *   WordPress still decides which statuses a query lists, and lists a post with a password.
 * - How: a condition in the query's SQL, so counts and pages are right and no post is asked about on
 *   its own. WordPress keys its query caches by that SQL, so one visitor's list is never another's.
 * - A page whose list depends on the rows themselves is recorded as listing the kind, so a write to
 *   any of them purges it ({@see Reads}).
 * - SQL a plugin writes itself is the plugin's own, like the totals WordPress stores with a term.
 *
 * A build in which anyone may read every kind registers nothing.
 */
final class Listings {

	/** The cache group whose last change stands for the rows of the app's own tables. */
	private const ROWS = 'sp_rows';

	/** @var array<string, string> post type => its kind, for the kinds with a read rule */
	private static array $kinds = array();
	/** The site the kinds are of: another site of the network has its own app, or none. */
	private static int $site = 0;
	/** WordPress has parsed a front-end request and has not finished answering it. */
	private static bool $answering = false;
	/** A query of this class's own, or of a rule being asked: it sees every row. */
	private static bool $trusted = false;
	/** @var array<string, string> compiled conditions by kind, table alias and filter */
	private static array $compiled = array();

	public static function register( Plugin $plugin ): void {
		self::$kinds    = array();
		self::$compiled = array();
		self::$site     = get_current_blog_id();
		foreach ( $plugin->schema->collections() as $name => $spec ) {
			$type = $spec['wp']['postType'] ?? null;
			$rule = Access::collectionRules( $spec )['read'];
			if ( is_string( $type ) && CoreAccess::collectionIn( $plugin->schema, $type ) === (string) $name
				&& 'anyone' !== ( $rule['role'] ?? null ) && true !== ( $rule['allow'] ?? null ) ) {
				self::$kinds[ $type ] = (string) $name;
			}
		}
		if ( array() === self::$kinds ) {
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
			},
			PHP_INT_MIN,
			0
		);
		// The last filter on a query's clauses, and the ones `suppress_filters` (get_posts()) leaves on.
		add_filter( 'posts_clauses_request', array( self::class, 'clauses' ), PHP_INT_MAX, 2 );
		add_filter( 'posts_pre_query', array( self::class, 'request' ), PHP_INT_MAX, 2 );
		add_filter( 'posts_request_ids', array( self::class, 'ids_request' ), PHP_INT_MAX, 2 );
		$adjacent = static fn ( mixed $where ): mixed => is_string( $where ) ? $where . self::condition( 'p' ) : $where;
		add_filter( 'get_previous_post_where', $adjacent, PHP_INT_MAX );
		add_filter( 'get_next_post_where', $adjacent, PHP_INT_MAX );
		add_filter( 'getarchives_where', static fn ( mixed $where ): mixed => is_string( $where ) ? $where . self::condition( $GLOBALS['wpdb']->posts ) : $where, PHP_INT_MAX );
		add_action( 'pre_get_comments', array( self::class, 'comments' ), PHP_INT_MAX );
		add_filter( 'comments_clauses', array( self::class, 'comment_clauses' ), PHP_INT_MAX );
		add_filter( 'is_post_embeddable', array( self::class, 'embeddable' ), PHP_INT_MAX, 2 );
		add_filter( 'embed_oembed_html', array( self::class, 'embed' ), PHP_INT_MAX, 2 );
		// After AppRouter::claim() (1): what is left is a post the theme renders at its own address.
		add_action( 'template_redirect', array( self::class, 'own_page' ), 2 );
		// Nor does a redirect from an address without a post name one the visitor may not read.
		add_filter( 'old_slug_redirect_post_id', static fn ( mixed $id ): mixed => self::hides( (int) $id ) ? 0 : $id, PHP_INT_MAX );
		add_filter( 'redirect_canonical', static fn ( mixed $url ): mixed => is_string( $url ) && is_404() && self::hides( self::named( $url ) ) ? false : $url, PHP_INT_MAX );
		// A rule can filter by rows of the app's own tables, whose writes WordPress's caches don't see.
		\SpacePress\Extensions::onWritten(
			static function ( string $op, string $collection ): void {
				if ( ! in_array( $collection, self::$kinds, true ) ) {
					\SpacePress\Extensions::afterCommit( static fn () => wp_cache_set_last_changed( self::ROWS ) );
				}
			}
		);
	}

	/** Whether a query made now is part of what a visitor is shown. */
	private static function rendering(): bool {
		// WordPress stores the embed it builds in `pre_oembed_result` for every visitor: embed() decides.
		if ( self::$trusted || doing_filter( 'pre_oembed_result' ) || wp_doing_cron() || ( defined( 'WP_CLI' ) && WP_CLI ) || get_current_blog_id() !== self::$site ) {
			return false;
		}

		return ( self::$answering || null !== Seam::viewer() || Reads::recording() || doing_filter( 'the_content' ) || null !== \WP_Block_Supports::$block_to_render )
			&& true !== Plugin::instance()?->connection()->busy();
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
	 */
	private static function condition( string $alias, ?array $types = null ): string {
		$kinds = null === $types ? self::$kinds : array_intersect_key( self::$kinds, array_fill_keys( $types, true ) );
		if ( array() === $kinds || ! self::rendering() ) {
			return '';
		}

		return self::trusted(
			static function () use ( $kinds, $alias ): string {
				global $wpdb;
				$viewer = self::viewer();
				$sql    = '';
				foreach ( $kinds as $type => $kind ) {
					$allowed = null === $viewer ? false : self::allowed( $kind, $viewer );
					if ( is_array( $allowed ) ) {
						self::depends( $kind, $allowed );
						$sql .= self::compiled( $kind, $type, $allowed, $alias );
					} elseif ( ! $allowed ) {
						$sql .= $wpdb->prepare( ' AND %i.post_type <> %s', $alias, $type );
					}
				}
				if ( str_contains( $sql, 'SELECT' ) ) {
					// The filter reads other tables: a change there must not find the list cached.
					$sql .= $wpdb->prepare( ' AND %s <> %s', md5( implode( ' ', array_map( wp_cache_get_last_changed( ... ), array( self::ROWS, 'users', 'terms' ) ) ) ), '' );
				}

				return $sql;
			}
		);
	}

	/** The read rule's answer for the visitor: every row, none, or the filter it returned. */
	private static function allowed( string $kind, Viewer $viewer ): bool|array {
		$plugin = Plugin::instance();
		$spec   = $plugin->schema->collection( $kind );
		$rule   = Access::collectionRules( $spec )['read'];
		if ( ! Access::isShorthand( $rule ) && null !== $plugin->unavailable() ) {
			return false; // While storage is behind this build, a function rule can't be asked.
		}
		try {
			// Asked for each list, not remembered here: what the rule reads is also this page's to record.
			return $plugin->db()->current( static fn (): bool|array => Access::evaluate( $rule, $viewer, 'read', null, $spec['columns'], $kind ) );
		} catch ( HttpError ) {
			return false;
		}
	}

	/** The page depends on every row the filter looks at: the kind's own, and those of the kinds it relates to. */
	private static function depends( string $kind, array $filter ): void {
		Reads::listed( $kind );
		$relations = Plugin::instance()->schema->collection( $kind )['relations'] ?? array();
		foreach ( $filter as $key => $value ) {
			if ( isset( $relations[ $key ] ) ) {
				self::depends( (string) $relations[ $key ]['collection'], is_array( $value ) ? $value : array() );
			} elseif ( is_array( $value ) && ( is_int( $key ) || in_array( $key, array( 'AND', 'OR', 'NOT' ), true ) ) ) {
				self::depends( $kind, $value );
			}
		}
	}

	private static function compiled( string $kind, string $type, array $filter, string $alias ): string {
		$plugin = Plugin::instance();
		$key    = serialize( array( $kind, $alias, $filter ) );
		if ( ! isset( self::$compiled[ $key ] ) ) {
			$db  = $plugin->db();
			$sql = $db->current( static fn (): array => Sql::clauses( $plugin->schema, $db->store(), $kind, $alias, array(), '', array( $filter ), null, false ) );
			// Its aliases are numbered through the request. WordPress caches a list by its SQL, which
			// has to be the same on every page; each alias stays inside its own subquery.
			$sql                    = array_map( static fn ( mixed $part ): mixed => is_string( $part ) ? preg_replace( '/\bsp_q\d+_/', 'sp_l_', $part ) : $part, $sql );
			self::$compiled[ $key ] = KindUrls::scoped( $type, $sql, $plugin->connection(), $alias );
		}

		return self::$compiled[ $key ];
	}

	/** The condition for one WP_Query. */
	private static function of( \WP_Query $query ): string {
		// The one post an address names is decided where its page is: AppRouter::claim(), own_page().
		if ( $query->is_main_query() && $query->is_singular() ) {
			return '';
		}
		$types = array_values( array_filter( (array) $query->get( 'post_type' ), is_string( ... ) ) );

		return self::condition( $GLOBALS['wpdb']->posts, array() === $types || in_array( 'any', $types, true ) || in_array( '', $types, true ) ? null : $types );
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
		if ( ! $query instanceof \WP_Query || ( ! is_array( $posts ) && ! $query->get( 'suppress_filters' ) ) ) {
			return $posts;
		}
		$sql = self::of( $query );
		if ( '' === $sql ) {
			return $posts;
		}
		if ( is_array( $posts ) ) {
			return self::readable( $posts, $sql );
		}
		$request = self::insert( (string) $query->request, $sql );
		if ( null === $request ) {
			return array(); // Not SQL this can narrow: list nothing rather than everything.
		}
		$query->request = $request;

		return $posts;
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
		$sql = self::condition( 'sp_on' );
		if ( '' !== $sql ) {
			$query->query_vars['cache_domain'] = ( $query->query_vars['cache_domain'] ?? 'core' ) . ':' . md5( $sql . wp_cache_get_last_changed( 'posts' ) );
		}
	}

	/** `comments_clauses`: Latest Comments names the post each comment is on. */
	public static function comment_clauses( mixed $clauses ): mixed {
		global $wpdb;
		$sql = is_array( $clauses ) ? self::condition( 'sp_on' ) : '';
		if ( '' !== $sql ) {
			$where            = trim( (string) ( $clauses['where'] ?? '' ) );
			$clauses['where'] = ( '' === $where ? '' : "($where) AND " ) . "({$wpdb->comments}.comment_post_ID = 0 OR EXISTS (SELECT 1 FROM {$wpdb->posts} sp_on WHERE sp_on.ID = {$wpdb->comments}.comment_post_ID{$sql}))";
		}

		return $clauses;
	}

	private static function admits( \WP_Post $post ): bool {
		if ( ! isset( self::$kinds[ $post->post_type ] ) ) {
			return true;
		}
		$viewer = self::viewer();
		$plugin = Plugin::instance();
		if ( null !== $plugin->unavailable() && ! Access::isShorthand( Access::collectionRules( $plugin->schema->collection( self::$kinds[ $post->post_type ] ) )['read'] ) ) {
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

	/** `embed_oembed_html`: an embed of a post of this site is a plain link to whoever may not read it. */
	public static function embed( mixed $html, mixed $url = '' ): mixed {
		global $wp_embed;
		if ( ! is_string( $url ) || wp_parse_url( $url, PHP_URL_HOST ) !== wp_parse_url( home_url(), PHP_URL_HOST ) ) {
			return $html;
		}
		$id   = self::named( $url );
		$kind = self::$kinds[ (string) get_post_type( $id ?: null ) ] ?? null; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- 0 is no post.
		if ( 0 === $id || null === $kind ) {
			return $html;
		}
		Reads::listed( $kind );

		return self::hides( $id ) ? $wp_embed->maybe_make_link( $url ) : $html;
	}

	/** `template_redirect`: a post the visitor may not read is the theme's 404, and no redirect names it. */
	public static function own_page(): void {
		global $wp_query, $post;
		$shown = is_singular() && ! is_feed() ? get_queried_object() : null;
		if ( ! $shown instanceof \WP_Post || self::admits( $shown ) ) {
			return;
		}
		$wp_query->set_404();
		$wp_query->posts      = array();
		$wp_query->post       = null;
		$wp_query->post_count = 0;
		$post                 = null; // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited -- WordPress set it to the post this address names.
		remove_action( 'template_redirect', 'redirect_canonical' );
		remove_action( 'template_redirect', 'wp_old_slug_redirect' );
		status_header( 404 );
		nocache_headers();
	}
}
