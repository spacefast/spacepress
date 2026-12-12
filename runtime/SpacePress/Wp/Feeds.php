<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use function SpacePress\db;

/**
 * WordPress's own feeds for SpacePress kinds (docs/decisions/2026-12-11-collection-loop.md).
 *
 * - A kind with a permalink has its feed below the permalink's literal start: `/whats-new/[slug]`
 *   gives `/whats-new/feed/`. WordPress's posts are no exception: `/blog/[slug]` moves their feed to
 *   `/blog/feed/`, which is where `get_feed_link()` then points.
 * - A term's feed is `<term URL>/feed/`, the address core already links.
 * - What a feed lists is the kind's own read for a signed-out visitor, whoever asks (read rule,
 *   published items only, field read rules), newest first by the kind's feed date. A feed is one
 *   document at one address, kept by readers and caches alike, so a feed request carries no
 *   credentials at all: no user, no post-password cookie.
 * - That holds for every feed WordPress serves, not only the ones at these addresses: a search's, a
 *   date archive's, a comments feed. Each leaves out the items of a kind a signed-out visitor may not
 *   read, the comments on them, and the fields they may not read.
 * - A term's feed exists when a signed-out visitor may read the term and a kind with a feed has it.
 * - A feed's `ETag` is a hash of the document it sends, and `If-None-Match` is answered against
 *   that. Core's validator is the newest post date of the `public` post types, which a kind's is
 *   not, and no post date changes when a term is renamed: it answered `304` to a changed feed.
 * - A host's page cache keeps a feed like a page: each feed served is recorded with the rows it
 *   read, and purged when one of them changes.
 * - `feed: { date, description, size }` on the kind names the field an item is dated by, the field
 *   its description comes from, and how many items a feed holds. `feed: false` turns the feed off.
 * - Each item lists the terms of the kind's taxonomies as `<category>`.
 * - A title, content or excerpt field the feed's reader may not read is left out of the feed.
 */
final class Feeds {

	/** The feed names core's own rules take. */
	public const TYPES = '(feed|rdf|rss|rss2|atom)';

	/** The option that names the kinds whose `<permalink>/feed/` a published item named `feed` has ({@see claimed()}). */
	private const CLAIMED = 'sp_feed_items';

	/** The last page of a feed that is read: each page reads the ones before it. */
	private const MAX_PAGE = 20;

	private static ?self $instance = null;

	/** @var array<string, array{type: string, base: ?string, item: bool, native: bool, off: bool, feed: array<string, mixed>}> kinds WordPress serves feeds of; `base` is where a kind's own feed is */
	private array $kinds = array();

	/** @var array<int, ?array{kind: string, row: array<string, mixed>, at: ?int}> the feed being served: its items by post id, null for one its reader may not read */
	private array $items = array();

	/** @var array<int, string> the names of the terms those items have */
	private array $names = array();

	/** @var ?string the kind whose feed is being served, when it is one kind's */
	private ?string $serving = null;

	/** @var array<string, string> head links for this document: href => title */
	private static array $links = array();

	/** @var ?array<string, string> head links a render in progress asked for ({@see during()}) */
	private static ?array $pending = null;

	/** @var ?string the SQL that keeps unreadable items of every kind out of a query ({@see restriction()}) */
	private ?string $restriction = null;

	/** @var array<int, ?array<string, mixed>> terms as a signed-out visitor reads them, by term id */
	private array $terms = array();

	/** @var ?string the request's `If-None-Match`, answered against the feed's own ETag ({@see validate()}) */
	private ?string $match = null;

	/** Whether this request is a feed WordPress serves ({@see authorize()}), not a page the app wrote at `/feed`. */
	private bool $feed = false;

	public static function instance(): ?self {
		return self::$instance;
	}

	public static function register( Plugin $plugin ): void {
		$self = self::$instance = new self( $plugin ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		// A kind without a feed of its own still has items and comments core's feeds could list.
		$managed = array_filter( $plugin->schema->collections(), static fn ( array $spec ): bool => ( $spec['editor'] ?? true ) && isset( $spec['wp']['postType'] ) );
		if ( array() === $managed ) {
			return;
		}
		// After KindUrls::request (10), which resolves the kind or term a feed address names.
		add_filter( 'request', array( $self, 'authorize' ), 20 );
		// After KindUrls::termArchive (10), which names a term archive's post types.
		add_action( 'pre_get_posts', array( $self, 'query' ), 20 );
		add_filter( 'comment_feed_where', array( $self, 'comments' ), PHP_INT_MAX, 2 );
		add_filter( 'wp_headers', array( $self, 'headers' ), PHP_INT_MAX, 2 );
		// After everything that answers a request itself: what is left is core's feed template.
		add_action( 'template_redirect', array( $self, 'validate' ), PHP_INT_MAX );
		add_filter( 'feed_link', array( $self, 'posts_link' ), 10, 2 );
		add_action( 'clean_post_cache', array( $self, 'changed' ), 10, 2 );
		add_filter( 'get_post_time', array( $self, 'time' ), 10, 3 );
		// Before core's own text filters on the excerpt (10).
		add_filter( 'the_excerpt_rss', array( $self, 'description' ), 1 );
		add_filter( 'the_category_rss', array( $self, 'categories' ), 10, 2 );
		// A field the feed's reader may not read is not in the feed either.
		add_filter( 'the_title_rss', static fn ( mixed $title ): mixed => $self->hidden( 'title' ) ? '' : $title, PHP_INT_MAX );
		add_filter( 'the_content_feed', static fn ( mixed $content ): mixed => $self->hidden( 'content' ) ? '' : $content, PHP_INT_MAX );
		add_filter( 'document_title_parts', array( $self, 'title' ) );
		// Before core's feed_links_extra (3), which a term feed printed here replaces.
		add_action( 'wp_head', array( self::class, 'head' ), 2 );
	}

	private function __construct( private readonly Plugin $plugin ) {
		$bases = array();
		// A route the app wrote at `<permalink>/feed`, or one segment below it (`/feed/atom`, where a
		// feed's other formats are), keeps its address: the kind has no feed there.
		foreach ( $plugin->schema->app()['routes'] ?? array() as $route ) {
			$segments = explode( '/', trim( (string) ( $route['pattern'] ?? '' ), '/' ) );
			$at       = array_search( 'feed', $segments, true );
			if ( false !== $at && count( $segments ) - $at <= 2 && array() === preg_grep( '/^[:*]/', array_slice( $segments, 0, $at ) ) ) {
				$bases[ implode( '/', array_slice( $segments, 0, $at ) ) ] = true;
			}
		}
		foreach ( $plugin->schema->collections() as $name => $spec ) {
			$type   = $spec['wp']['postType'] ?? null;
			$native = true === ( $spec['native'] ?? false );
			$feed   = $spec['feed'] ?? array();
			$url    = $spec['url'] ?? null;
			// Kinds WordPress serves feeds of: those with public pages, and its own posts.
			if ( ! is_string( $type ) || isset( $spec['commerce'] ) || 'page' === $type || ( ! is_string( $url ) && ! $native ) ) {
				continue;
			}
			$off  = false === $feed;
			$base = $off || ! is_string( $url ) ? null : self::base( $url );
			// Two kinds below one literal start: the first one's feed is there.
			if ( null !== $base && isset( $bases[ $base ] ) ) {
				$base = null;
			}
			if ( null !== $base ) {
				$bases[ $base ] = true;
			}
			$this->kinds[ (string) $name ] = array(
				'type'   => $type,
				'base'   => $base,
				// `/notes/[slug]`: an item could be named `feed`.
				'item'   => null !== $base && in_array( substr( trim( (string) $url, '/' ), strlen( $base ) ), array( '/:slug', '/:path' ), true ),
				'native' => $native,
				'off'    => $off,
				'feed'   => is_array( $feed ) ? $feed : array(),
			);
		}
	}

	/** The literal segments a permalink pattern starts with (`/blog/:slug` → `blog`), or null. */
	private static function base( string $pattern ): ?string {
		$out = array();
		foreach ( explode( '/', trim( $pattern, '/' ) ) as $segment ) {
			if ( str_starts_with( $segment, ':' ) ) {
				break;
			}
			$out[] = $segment;
		}

		return array() === $out ? null : implode( '/', $out );
	}

	/** @return array<string, string> kind => the path its feed is below, for KindUrls' rules */
	public static function bases(): array {
		$out = array();
		foreach ( self::$instance?->kinds ?? array() as $name => $kind ) {
			if ( null !== $kind['base'] ) {
				$out[ $name ] = $kind['base'];
			}
		}

		return $out;
	}

	/**
	 * `$kind`'s items that have a term of the taxonomy kind `$taxonomy`, as a `where`: every terms
	 * field `$kind` has for it. Null when it has none.
	 *
	 * @return ?array<string, mixed>
	 */
	public static function term_filter( string $kind, string $taxonomy, int $term ): ?array {
		$has = array();
		foreach ( db()->schema()->collection( $kind )['columns'] as $field => $column ) {
			$to = $column['references'] ?? array();
			if ( 'refList' === ( $column['type'] ?? null ) && ( $to['collection'] ?? null ) === $taxonomy && str_starts_with( (string) ( $to['join'] ?? '' ), 'term:' ) ) {
				$has[] = array( $field => array( 'has' => $term ) );
			}
		}
		if ( array() === $has ) {
			return null;
		}

		return 1 === count( $has ) ? $has[0] : array( 'OR' => $has );
	}

	/**
	 * A matched kind feed rule (`sp_feed=<kind>`): that kind's items, or WordPress's own posts feed.
	 *
	 * @param array<string, mixed> $vars
	 * @return array<string, mixed>
	 */
	public static function request( string $name, array $vars ): array {
		$kind = self::$instance?->kinds[ $name ] ?? null;
		if ( null === $kind || null === $kind['base'] ) {
			return array( 'error' => '404' );
		}
		// A published item at the address keeps it: one named `feed` (the kind's feed is at
		// `/feed/rss2/` then), or a hierarchical kind's `atom` below a page named `feed`.
		$format = (string) ( $vars['feed'] ?? '' );
		$post   = self::$instance->taken( $name, 'feed' === $format ? 'feed' : 'feed/' . $format );
		if ( null !== $post ) {
			unset( $vars['feed'] );

			return array(
				'post_type' => $kind['type'],
				'p'         => $post->ID,
			) + $vars;
		}

		return $kind['native'] ? $vars : array( 'post_type' => $kind['type'] ) + $vars;
	}

	/**
	 * The published item at `$path` (`feed`, `feed/atom`) of a kind whose items are directly below
	 * its feed's path (`/notes/[slug]`), or null. Routing asks here on a request for that address;
	 * the links to the feed read what the last write to such an item found ({@see claimed()}).
	 */
	private function taken( string $name, string $path = 'feed' ): ?\WP_Post {
		if ( ! $this->kinds[ $name ]['item'] ) {
			return null;
		}
		$post = get_page_by_path( $path, OBJECT, $this->kinds[ $name ]['type'] );

		return $post instanceof \WP_Post && 'publish' === $post->post_status ? $post : null;
	}

	/** The address of a kind's feed in `$format` (the default one when empty), or null when it has none of its own. */
	public static function link( string $name, string $format = '' ): ?string {
		$self = self::$instance;
		$base = $self?->kinds[ $name ]['base'] ?? null;
		if ( null === $base ) {
			return null;
		}
		$format = '' === $format || get_default_feed() === $format ? '' : $format;
		// `<permalink>/feed/` is an item's: the feed's own address names its format.
		if ( '' === $format && isset( $self->claimed()[ $name ] ) ) {
			$format = get_default_feed();
		}

		return home_url( user_trailingslashit( '/' . $base . '/feed' . ( '' === $format ? '' : '/' . $format ), 'feed' ) );
	}

	/**
	 * The kinds whose `<permalink>/feed/` a published item named `feed` has, kept in an option so
	 * that a page linking a feed asks the database nothing: a write to such an item updates it
	 * ({@see changed()}), and a site that has none yet looks once.
	 *
	 * @return array<string, true>
	 */
	private function claimed(): array {
		$stored = get_option( self::CLAIMED );
		if ( is_array( $stored ) ) {
			return $stored;
		}
		$found = array();
		foreach ( array_keys( $this->kinds ) as $name ) {
			if ( null !== $this->taken( $name ) ) {
				$found[ $name ] = true;
			}
		}
		update_option( self::CLAIMED, $found, true );

		return $found;
	}

	/** `clean_post_cache`: an item named `feed` was written, or the one that had the address was. */
	public function changed( mixed $id, mixed $post = null ): void {
		$stored = get_option( self::CLAIMED );
		if ( ! $post instanceof \WP_Post || ! is_array( $stored ) ) {
			return;
		}
		foreach ( $this->kinds as $name => $kind ) {
			if ( $kind['type'] !== $post->post_type || ( 'feed' !== $post->post_name && ! isset( $stored[ $name ] ) ) ) {
				continue;
			}
			$now = null !== $this->taken( $name );
			if ( isset( $stored[ $name ] ) !== $now ) {
				unset( $stored[ $name ] );
				update_option( self::CLAIMED, $stored + ( $now ? array( $name => true ) : array() ), true );
			}
		}
	}

	/** The address of a term's feed, or null when its taxonomy has none. */
	public static function term_link( \WP_Term $term ): ?string {
		$taxonomy = get_taxonomy( $term->taxonomy );
		$link     = $taxonomy instanceof \WP_Taxonomy && $taxonomy->public ? get_term_link( $term ) : null;
		if ( ! is_string( $link ) ) {
			return null;
		}
		// `<term>/feed/` is another term's page: the feed's own address names its format.
		$format = KindUrls::instance()?->feed_child( $term ) instanceof \WP_Term ? 'feed/' . get_default_feed() : 'feed';

		return trailingslashit( $link ) . user_trailingslashit( $format, 'feed' );
	}

	/** `feed_link`: WordPress's posts feed, below the posts' permalink. The comments feed stays. */
	public function posts_link( string $link, mixed $feed = '' ): string {
		foreach ( $this->kinds as $name => $kind ) {
			if ( ! $kind['native'] || null === $kind['base'] || str_contains( (string) wp_parse_url( $link, PHP_URL_PATH ), '/comments/' ) ) {
				continue;
			}

			return (string) self::link( $name, is_string( $feed ) ? $feed : '' );
		}

		return $link;
	}

	/**
	 * The feeds a post shows in besides its terms', for purges: its kind's at either address it can
	 * have, and for WordPress's posts the site-wide `/feed/` core still answers. A feed served in
	 * another format or on a later page is purged through the reads it recorded ({@see query()}).
	 *
	 * @return list<string>
	 */
	public static function for_post( \WP_Post $post ): array {
		$urls = array();
		foreach ( self::$instance?->kinds ?? array() as $name => $kind ) {
			if ( $kind['type'] !== $post->post_type ) {
				continue;
			}
			if ( null !== $kind['base'] ) {
				$urls[] = home_url( user_trailingslashit( '/' . $kind['base'] . '/feed', 'feed' ) );
				if ( $kind['item'] ) {
					$urls[] = home_url( user_trailingslashit( '/' . $kind['base'] . '/feed/' . get_default_feed(), 'feed' ) );
				}
			}
			if ( $kind['native'] ) {
				$urls[] = home_url( user_trailingslashit( '/feed', 'feed' ) );
			}
		}

		return $urls;
	}

	// ------------------------------------------------------------------ the feed's items

	/**
	 * `request`: a feed is answered as a signed-out visitor, whoever asks, and in full. A feed that
	 * doesn't exist is a 404, not an empty document: a kind with `feed: false`, a term a signed-out
	 * visitor may not read or that no kind with a feed has, a page past the last one that is read.
	 *
	 * @param array<string, mixed> $vars
	 * @return array<string, mixed>
	 */
	public function authorize( array $vars ): array {
		$feed = $vars['feed'] ?? '';
		// A page the app wrote at `/feed` is the app's, rendered for its visitor (AppRouter::claim).
		if ( is_admin() || ! is_string( $feed ) || '' === $feed || isset( $vars['error'] ) || true === AppRouter::instance()?->feed_page() ) {
			return $vars;
		}
		$this->feed = true;
		// The rest of this request is a signed-out visitor's, as a sitemap's is (Sitemap::anonymous).
		wp_set_current_user( 0 );
		add_filter( 'determine_current_user', static fn (): int => 0, PHP_INT_MAX );
		unset( $_COOKIE[ 'wp-postpass_' . COOKIEHASH ] );
		// Core's validator is not this feed's ({@see headers()}): it never sees the request's.
		$this->match = is_string( $_SERVER['HTTP_IF_NONE_MATCH'] ?? null ) ? wp_unslash( $_SERVER['HTTP_IF_NONE_MATCH'] ) : null;
		unset( $_SERVER['HTTP_IF_NONE_MATCH'], $_SERVER['HTTP_IF_MODIFIED_SINCE'] );
		$gone = array( 'error' => '404' );
		if ( (int) ( is_scalar( $vars['paged'] ?? 0 ) ? $vars['paged'] ?? 0 : 0 ) > self::MAX_PAGE ) {
			return $gone;
		}
		foreach ( (array) ( $vars['post_type'] ?? array() ) as $type ) {
			foreach ( $this->kinds as $kind ) {
				if ( $kind['off'] && $kind['type'] === $type ) {
					return $gone;
				}
			}
		}
		$taxonomy = $vars['taxonomy'] ?? null;
		$owner    = is_string( $taxonomy ) ? CoreAccess::taxonomyKind( $taxonomy ) : null;
		if ( null !== $owner ) {
			$slug = $vars['term'] ?? null;
			$term = is_string( $slug ) ? get_term_by( 'slug', $slug, $taxonomy ) : null;
			// While storage is behind this build no read rule can be asked: no term's feed answers.
			if ( ! $term instanceof \WP_Term || $this->plugin->unavailable() !== null || null === $this->term_row( $owner, $term ) || array() === $this->attached( $owner ) ) {
				return $gone;
			}
		}

		return $vars;
	}

	/**
	 * `wp_headers`: a feed doesn't carry core's validator, the newest post date of the `public` post
	 * types, which says nothing of a kind's items or of a renamed term. Its own is {@see validate()}'s.
	 */
	public function headers( mixed $headers, mixed $wp = null ): mixed {
		if ( $this->feed && is_array( $headers ) && $wp instanceof \WP && ! empty( $wp->query_vars['feed'] ) && empty( $wp->query_vars['error'] ) ) {
			unset( $headers['ETag'] );
			$headers['Last-Modified'] = false;
		}

		return $headers;
	}

	/**
	 * `template_redirect`, last: the feed's `ETag` is a hash of the document it sends, so it changes
	 * exactly when the feed does, and a reader that sends it back gets `304 Not Modified`.
	 */
	public function validate(): void {
		// A HEAD request sends no document to hash.
		if ( ! $this->feed || ! is_feed() || is_404() || 'GET' !== ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) ) {
			return;
		}
		$match = $this->match;
		ob_start(
			static function ( string $body ) use ( $match ): string {
				if ( headers_sent() || 200 !== http_response_code() ) {
					return $body;
				}
				$etag = '"' . md5( $body ) . '"';
				header( 'ETag: ' . $etag );
				foreach ( null === $match ? array() : explode( ',', $match ) as $given ) {
					$given = trim( $given );
					if ( '*' === $given || $etag === $given || 'W/' . $etag === $given ) {
						// WordPress's own: it replaces the status line core already set.
						status_header( 304 );

						return '';
					}
				}

				return $body;
			}
		);
	}

	/**
	 * `pre_get_posts`: a kind's feed, a SpacePress term's feed and WordPress's posts feed list what the
	 * kind's own read gives a signed-out visitor, in the feed's order. Every other feed keeps core's
	 * query, without the items a signed-out visitor may not read ({@see guard()}).
	 */
	public function query( \WP_Query $query ): void {
		if ( ! $this->feed || ! $query->is_main_query() || ! $query->is_feed() ) {
			return;
		}
		$viewer        = new \SpacePress\Viewer( null );
		$this->items   = array();
		$this->names   = array();
		$this->serving = null;
		$subject       = $query->is_singular() || $query->is_comment_feed() || $this->plugin->unavailable() !== null ? null : $this->subject( $query );
		if ( null === $subject ) {
			$this->guard( $query, $viewer );
			return;
		}
		[$kinds, $owner, $term] = $subject;
		$this->serving          = null === $term ? $kinds[0] : null;
		$size                   = 0;
		foreach ( $kinds as $name ) {
			$size = max( $size, (int) ( $this->kinds[ $name ]['feed']['size'] ?? get_option( 'posts_per_rss' ) ) );
		}
		$size = max( 1, $size );
		// `?paged=2` is the next page of a feed, as core's own feeds answer it.
		$paged = max( 1, (int) $query->get( 'paged' ) );
		\SpacePress\Render\Reads::during(
			function () use ( $kinds, $owner, $term, $size, $paged, $viewer ): void {
				$found = array();
				foreach ( $kinds as $name ) {
					$where = null === $term ? null : self::term_filter( $name, (string) $owner, $term->term_id );
					if ( null === $term || null !== $where ) {
						array_push( $found, ...$this->read( $name, $where, $size * $paged, $viewer ) );
					}
				}
				// Newest first across kinds; a kind's own order breaks ties.
				usort( $found, static fn ( array $a, array $b ): int => $b['sort'] <=> $a['sort'] );
				foreach ( array_slice( $found, ( $paged - 1 ) * $size, $size ) as $item ) {
					$this->items[ $item['id'] ] = array(
						'kind' => $item['kind'],
						'row'  => $item['row'],
						'at'   => $item['at'],
					);
				}
				$this->names = $this->term_names( $viewer );
			},
			$reads,
			$also
		);
		// The rows this feed read, under its address: a write to one purges it (Render\Cache). An
		// address that can't be recorded can't be purged, so no shared cache may keep it.
		if ( ! \SpacePress\Render\Cache::record( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), $reads, $also, array( 'paged' ) ) ) {
			\SpacePress\Render\Cache::send( \SpacePress\Render\Cache::PRIVATE );
		}
		$types = array_values( array_unique( array_map( fn ( string $name ): string => $this->kinds[ $name ]['type'], $kinds ) ) );
		$query->set( 'post_type', 1 === count( $types ) ? $types[0] : $types );
		$query->set( 'post__in', array() === $this->items ? array( 0 ) : array_keys( $this->items ) );
		$query->set( 'orderby', 'post__in' );
		$query->set( 'posts_per_rss', $size );
		$query->set( 'paged', 0 );
		$query->set( 'ignore_sticky_posts', true );
	}

	/**
	 * The kinds whose own read fills this feed, with the taxonomy kind and term when it is a term's:
	 * a SpacePress term's feed, or the feed of one post type that is a kind's. Null for core's others.
	 *
	 * @return ?array{0: list<string>, 1: ?string, 2: ?\WP_Term}
	 */
	private function subject( \WP_Query $query ): ?array {
		if ( $query->is_tax() ) {
			$taxonomy = $query->get( 'taxonomy' );
			$slug     = $query->get( 'term' );
			$owner    = is_string( $taxonomy ) ? CoreAccess::taxonomyKind( $taxonomy ) : null;
			$term     = null !== $owner && is_string( $slug ) ? get_term_by( 'slug', $slug, $taxonomy ) : null;

			return $term instanceof \WP_Term && array() !== $this->attached( $owner ) ? array( $this->attached( $owner ), $owner, $term ) : null;
		}
		if ( $query->is_archive() || $query->is_search() ) {
			return null;
		}
		$type = $query->get( 'post_type' );
		$type = is_array( $type ) && 1 === count( $type ) ? reset( $type ) : $type;
		$type = '' === $type || array() === $type || null === $type ? 'post' : $type;
		foreach ( $this->kinds as $name => $kind ) {
			if ( $kind['type'] === $type && ! $kind['off'] ) {
				return array( array( $name ), null, null );
			}
		}

		return null;
	}

	/**
	 * A feed whose query is core's own (a search, a date or author archive, several post types, a
	 * comments feed): the query leaves out every kind's items a signed-out visitor may not read, and
	 * the items it finds are read as that visitor, for the fields the feed may show.
	 */
	private function guard( \WP_Query $query, \SpacePress\Viewer $viewer ): void {
		$sql   = $this->restriction( $viewer );
		$where = static function ( mixed $clause, mixed $q = null ) use ( $query, $sql, &$where ): mixed {
			if ( $q !== $query ) {
				return $clause;
			}
			remove_filter( 'posts_where', $where, PHP_INT_MAX );

			return $clause . $sql;
		};
		add_filter( 'posts_where', $where, PHP_INT_MAX, 2 );
		$rows = function ( mixed $posts, mixed $q = null ) use ( $query, $viewer, &$rows ): mixed {
			if ( $q !== $query ) {
				return $posts;
			}
			remove_filter( 'the_posts', $rows, PHP_INT_MAX );

			return is_array( $posts ) ? $this->visible( $posts, $viewer ) : $posts;
		};
		add_filter( 'the_posts', $rows, PHP_INT_MAX, 2 );
	}

	/**
	 * `comment_feed_where`: the site's comments feed joins the posts table itself, past the query's
	 * own conditions, so it gets them here. An archive's or a search's comments feed already carries
	 * the query's, and a single item's is of an item the query found.
	 */
	public function comments( mixed $where, mixed $query = null ): mixed {
		if ( ! $this->feed || ! is_string( $where ) || ! $query instanceof \WP_Query || ! $query->is_main_query() || $query->is_singular() || $query->is_archive() || $query->is_search() ) {
			return $where;
		}

		return $where . $this->restriction( new \SpacePress\Viewer( null ) );
	}

	/**
	 * SQL for a query on the posts table: of every kind, only the rows `$viewer` may read. Empty when
	 * every kind is open to them.
	 */
	private function restriction( \SpacePress\Viewer $viewer ): string {
		if ( null !== $this->restriction ) {
			return $this->restriction;
		}
		global $wpdb;
		// While storage is behind this build no rule can be asked: no kind's items are listed.
		$ready = $this->plugin->unavailable() === null;
		if ( $ready ) {
			$this->plugin->app(); // A function rule needs the compiled app.
		}
		$sql = '';
		foreach ( $this->plugin->schema->collections() as $name => $spec ) {
			$type = $spec['wp']['postType'] ?? null;
			if ( ! is_string( $type ) || CoreAccess::collection( $type ) !== (string) $name ) {
				continue;
			}
			$scope = $ready ? CoreAccess::postClauses( (string) $name, 'read', $viewer ) : false;
			if ( false === $scope ) {
				$sql .= $wpdb->prepare( " AND {$wpdb->posts}.post_type <> %s", $type );
			} elseif ( is_array( $scope ) ) {
				$sql .= KindUrls::scoped( $type, $scope, $this->plugin->connection() );
			}
		}
		$this->restriction = $sql;

		return $sql;
	}

	/**
	 * The posts of a core feed as `$viewer` reads them: a kind's item they may not read is dropped,
	 * and the rest are kept with their rows, for the fields the feed may show.
	 *
	 * @param array<int, mixed> $posts
	 * @return list<mixed>
	 */
	private function visible( array $posts, \SpacePress\Viewer $viewer ): array {
		$ids = array();
		foreach ( $posts as $post ) {
			$name = $post instanceof \WP_Post ? CoreAccess::collection( $post->post_type ) : null;
			if ( null !== $name ) {
				$ids[ $name ][] = $post->ID;
			}
		}
		foreach ( $ids as $name => $wanted ) {
			$pk     = (string) ( $this->plugin->schema->collection( $name )['primaryKey'] ?? 'id' );
			$locale = \SpacePress\Locale\Module::localized( $name ) ? array( 'locale' => '*' ) : array();
			try {
				$found = db()->findMany(
					$name,
					array(
						'where' => array( $pk => array( 'in' => $wanted ) ),
						'limit' => count( $wanted ),
					) + $locale,
					$viewer
				);
			} catch ( \SpacePress\HttpError $e ) {
				if ( ! in_array( $e->status, array( 401, 403 ), true ) ) {
					throw $e;
				}
				$found = array();
			}
			foreach ( $found as $row ) {
				$this->items[ (int) $row[ $pk ] ] = array(
					'kind' => $name,
					'row'  => $row,
					'at'   => null,
				);
			}
		}
		$this->names = $this->term_names( $viewer );

		return array_values( array_filter( $posts, fn ( mixed $post ): bool => ! $post instanceof \WP_Post || null === CoreAccess::collection( $post->post_type ) || isset( $this->items[ $post->ID ] ) ) );
	}

	/** Whether a kind's items show in a term's feed: it has a feed, and public pages for its items. */
	private function listed( string $name ): bool {
		return isset( $this->kinds[ $name ] ) && ! $this->kinds[ $name ]['off'] && is_string( $this->plugin->schema->collection( $name )['url'] ?? null );
	}

	/** @return list<string> the kinds with a feed that have terms of the taxonomy kind `$owner` */
	private function attached( string $owner ): array {
		return array_values( array_filter( $this->plugin->schema->collection( $owner )['wp']['on'] ?? array(), fn ( string $name ): bool => $this->listed( $name ) ) );
	}

	/**
	 * A term as a signed-out visitor reads it, or null when they may not: its feed is theirs.
	 *
	 * @return ?array<string, mixed>
	 */
	private function term_row( string $owner, \WP_Term $term ): ?array {
		if ( ! array_key_exists( $term->term_id, $this->terms ) ) {
			$pk = (string) ( $this->plugin->schema->collection( $owner )['primaryKey'] ?? 'id' );
			try {
				$row = db()->findFirst( $owner, array( 'where' => array( $pk => $term->term_id ) ), new \SpacePress\Viewer( null ) );
			} catch ( \SpacePress\HttpError $e ) {
				if ( ! in_array( $e->status, array( 401, 403 ), true ) ) {
					throw $e;
				}
				$row = null;
			}
			$this->terms[ $term->term_id ] = $row;
		}

		return $this->terms[ $term->term_id ];
	}

	/**
	 * One kind's newest published items as `$viewer` reads them, narrowed by `$where`.
	 *
	 * @param ?array<string, mixed> $where
	 * @return list<array{id: int, kind: string, row: array<string, mixed>, at: ?int, sort: int}>
	 */
	private function read( string $name, ?array $where, int $size, \SpacePress\Viewer $viewer ): array {
		$spec  = $this->plugin->schema->collection( $name );
		$pk    = (string) ( $spec['primaryKey'] ?? 'id' );
		$date  = $this->kinds[ $name ]['feed']['date'] ?? null;
		$date  = is_string( $date ) && isset( $spec['columns'][ $date ] ) ? $date : null;
		$clock = $date ?? ( isset( $spec['columns']['publishedAt'] ) ? 'publishedAt' : 'createdAt' );
		$and   = ( $spec['drafts'] ?? false ) ? array( array( 'status' => 'published' ) ) : array();
		if ( null !== $where ) {
			$and[] = $where;
		}
		$locale = \SpacePress\Locale\Module::localized( $name ) ? array( 'locale' => '*' ) : array();
		try {
			$rows = db()->findMany(
				$name,
				array(
					'orderBy' => array(
						$clock => 'desc',
						$pk    => 'desc',
					),
					'limit'   => $size,
				) + ( array() === $and ? array() : array( 'where' => array( 'AND' => $and ) ) ) + $locale,
				$viewer
			);
		} catch ( \SpacePress\HttpError $e ) {
			if ( in_array( $e->status, array( 401, 403 ), true ) ) {
				return array(); // a kind the visitor may not read has an empty feed
			}
			throw $e;
		}
		$out = array();
		foreach ( $rows as $row ) {
			$at    = is_string( $row[ $clock ] ?? null ) ? self::moment( $row[ $clock ] ) : null;
			$out[] = array(
				'id'   => (int) $row[ $pk ],
				'kind' => $name,
				'row'  => $row,
				// Only a field the kind names replaces the post's own date.
				'at'   => null === $date ? null : $at,
				'sort' => $at ?? 0,
			);
		}

		return $out;
	}

	/** A `date()` value is that day at 00:00 UTC; a `timestamp()` value is its instant. */
	private static function moment( string $value ): ?int {
		$at = strtotime( 1 === preg_match( '/^\d{4}-\d{2}-\d{2}$/', $value ) ? $value . ' 00:00:00 UTC' : $value );

		return false === $at ? null : $at;
	}

	/**
	 * The names of the terms the feed's items have, as the feed's reader reads each taxonomy.
	 *
	 * @return array<int, string>
	 */
	private function term_names( \SpacePress\Viewer $viewer ): array {
		$ids = array();
		foreach ( array_filter( $this->items ) as $item ) {
			foreach ( $this->term_fields( $item['kind'] ) as $field => $taxonomy ) {
				foreach ( (array) ( $item['row'][ $field ] ?? array() ) as $id ) {
					$ids[ $taxonomy ][ (int) $id ] = true;
				}
			}
		}
		$names = array();
		foreach ( $ids as $taxonomy => $wanted ) {
			$pk = (string) ( $this->plugin->schema->collection( $taxonomy )['primaryKey'] ?? 'id' );
			try {
				$rows = db()->findMany( $taxonomy, array( 'where' => array( $pk => array( 'in' => array_keys( $wanted ) ) ) ), $viewer );
			} catch ( \SpacePress\HttpError ) {
				continue;
			}
			foreach ( $rows as $row ) {
				if ( is_string( $row['name'] ?? null ) ) {
					$names[ (int) $row[ $pk ] ] = $row['name'];
				}
			}
		}

		return $names;
	}

	/** @return array<string, string> a kind's terms fields: field => taxonomy kind */
	private function term_fields( string $kind ): array {
		$out = array();
		foreach ( $this->plugin->schema->collection( $kind )['columns'] as $field => $column ) {
			$to = $column['references'] ?? array();
			if ( 'refList' === ( $column['type'] ?? null ) && str_starts_with( (string) ( $to['join'] ?? '' ), 'term:' ) ) {
				$out[ (string) $field ] = (string) $to['collection'];
			}
		}

		return $out;
	}

	/** The item of the feed WordPress's loop is on: a kind's item as the feed's reader reads it. */
	private function current(): ?array {
		$post = is_feed() ? get_post() : null;
		if ( ! $post instanceof \WP_Post ) {
			return null;
		}
		// A post the feed's own query didn't list (a comments feed prints each comment's post).
		if ( ! array_key_exists( $post->ID, $this->items ) && null !== CoreAccess::collection( $post->post_type ) ) {
			$names = $this->names;
			if ( array() === $this->visible( array( $post ), new \SpacePress\Viewer( null ) ) ) {
				$this->items[ $post->ID ] = null;
			}
			$this->names += $names;
		}

		return $this->items[ $post->ID ] ?? null;
	}

	/**
	 * Whether the current item's title, content or excerpt field is one the feed's reader may not
	 * read. Every field of a kind's item they may not read at all is.
	 */
	private function hidden( string $role ): bool {
		$item = $this->current();
		if ( null === $item ) {
			$post = is_feed() ? get_post() : null;

			return $post instanceof \WP_Post && null !== CoreAccess::collection( $post->post_type );
		}
		$field = $this->plugin->schema->collection( $item['kind'] )[ $role ] ?? null;

		return is_string( $field ) && ! array_key_exists( $field, $item['row'] );
	}

	/** `get_post_time`: an item is dated by its kind's feed date. */
	public function time( mixed $time, mixed $format = 'U', mixed $gmt = false ): mixed {
		$at = $this->current()['at'] ?? null;
		if ( null === $at || ! is_string( $format ) ) {
			return $time;
		}
		$when = ( new \DateTimeImmutable( '@' . $at ) )->setTimezone( $gmt ? new \DateTimeZone( 'UTC' ) : wp_timezone() );
		if ( 'U' === $format ) {
			return $gmt ? $at : $at + $when->getOffset();
		}

		return $when->format( $format );
	}

	/** `the_excerpt_rss`: an item's description is its kind's description field, as text. */
	public function description( mixed $excerpt ): mixed {
		$item  = $this->current();
		$field = null === $item ? null : ( $this->kinds[ $item['kind'] ]['feed']['description'] ?? null );
		if ( ! is_string( $field ) ) {
			// WordPress's excerpt: the excerpt field, else the start of the content.
			$own = '' !== (string) ( get_post()->post_excerpt ?? '' );

			return $this->hidden( 'excerpt' ) || ( ! $own && $this->hidden( 'content' ) ) ? '' : $excerpt;
		}
		$value = $item['row'][ $field ] ?? null;

		// The feed wraps it in CDATA and readers take it as HTML.
		return is_string( $value ) ? str_replace( ']]>', ']]&gt;', esc_html( trim( wp_strip_all_tags( $value ) ) ) ) : '';
	}

	/** `the_category_rss`: the terms of the kind's own taxonomies, after core's categories and tags. */
	public function categories( mixed $markup, mixed $type = null ): mixed {
		$item = $this->current();
		if ( null === $item || ! is_string( $markup ) ) {
			return $markup;
		}
		$names = array();
		foreach ( array_keys( $this->term_fields( $item['kind'] ) ) as $field ) {
			foreach ( (array) ( $item['row'][ $field ] ?? array() ) as $id ) {
				if ( isset( $this->names[ (int) $id ] ) ) {
					$names[ $this->names[ (int) $id ] ] = true;
				}
			}
		}
		foreach ( array_keys( $names ) as $name ) {
			$name = (string) $name;
			if ( 'rdf' === $type ) {
				$markup .= "\t\t<dc:subject><![CDATA[" . str_replace( ']]>', ']]&gt;', $name ) . "]]></dc:subject>\n";
			} elseif ( 'atom' === $type ) {
				$markup .= sprintf( '<category scheme="%1$s" term="%2$s" />', esc_attr( get_bloginfo_rss( 'url' ) ), esc_attr( $name ) );
			} else {
				$markup .= "\t\t<category><![CDATA[" . str_replace( ']]>', ']]&gt;', $name ) . "]]></category>\n";
			}
		}

		return $markup;
	}

	/** `document_title_parts`: one kind's feed is titled by the kind, then the site. */
	public function title( mixed $parts ): mixed {
		if ( null === $this->serving || ! is_feed() || ! is_array( $parts ) || $this->kinds[ $this->serving ]['native'] ) {
			return $parts;
		}

		return array(
			'title' => (string) ( $this->plugin->schema->collection( $this->serving )['label'] ?? $this->serving ),
			'site'  => get_bloginfo( 'name', 'display' ),
		);
	}

	// ------------------------------------------------------------------ head links

	/**
	 * Runs a page render: the feeds its loops ask to link are this document's once it finishes, and
	 * a render that fails links none (its error page is another document).
	 */
	public static function during( callable $render ): mixed {
		$outer         = self::$pending;
		self::$pending = array();
		try {
			$result = $render();
			$asked  = self::$pending;
		} finally {
			self::$pending = $outer;
		}
		if ( null === $outer ) {
			self::$links += $asked;
		} else {
			self::$pending += $asked;
		}

		return $result;
	}

	/** A document's render starts: what an earlier render of this request asked for is not its. */
	public static function reset(): void {
		self::$links = array();
	}

	/**
	 * A page that lists a kind, or one term's items, links that feed from its head. WordPress's own
	 * posts are left to core's `feed_links`, which links their feed on every page.
	 */
	public static function advertise( string $kind, ?\WP_Term $term = null ): void {
		$self = self::$instance;
		if ( null === $self || ! $self->listed( $kind ) ) {
			return;
		}
		$site = get_bloginfo( 'name' );
		/* translators: Separator between site name and feed type in feed links. */
		$sep   = _x( '&raquo;', 'feed link' );
		$href  = null;
		$title = '';
		if ( $term instanceof \WP_Term ) {
			// The feed is a signed-out visitor's: a term they may not read has none to link.
			$owner = CoreAccess::taxonomyKind( $term->taxonomy );
			$row   = null === $owner ? null : $self->term_row( $owner, $term );
			$name  = $row['name'] ?? null;
			if ( is_string( $name ) ) {
				$href = self::term_link( $term );
				/* translators: 1: Site name, 2: Separator (raquo), 3: Term name, 4: Taxonomy singular name. */
				$title = sprintf( __( '%1$s %2$s %3$s %4$s Feed' ), $site, $sep, $name, get_taxonomy( $term->taxonomy )->labels->singular_name ?? '' );
			}
		} elseif ( ! $self->kinds[ $kind ]['native'] ) {
			$href = self::link( $kind );
			/* translators: 1: Site name, 2: Separator (raquo), 3: Post type name. */
			$title = sprintf( __( '%1$s %2$s %3$s Feed' ), $site, $sep, (string) ( $self->plugin->schema->collection( $kind )['label'] ?? $kind ) );
		}
		if ( null === $href ) {
			return;
		}
		if ( null === self::$pending ) {
			self::$links[ $href ] = $title;
		} else {
			self::$pending[ $href ] = $title;
		}
	}

	/**
	 * `wp_head`: the feeds this request's page lists, once. A page that rendered a loop asked for its
	 * kind's (advertise()); an item's page links its kind's feed and a term's page the term's, whether
	 * the app or the theme rendered it. A static export serves no feed, so it links none.
	 */
	public static function head(): void {
		$self = self::$instance;
		if ( null === $self ) {
			return;
		}
		$object = get_queried_object();
		if ( is_tax() && $object instanceof \WP_Term ) {
			$owner = CoreAccess::taxonomyKind( $object->taxonomy );
			if ( null !== $owner ) {
				// The link is printed here or not at all: core (feed_links_extra) would print it
				// again, and would print one for a taxonomy whose kinds have no feed.
				add_filter( 'feed_links_extra_show_tax_feed', '__return_false' );
				foreach ( array_slice( $self->attached( $owner ), 0, 1 ) as $attached ) {
					self::advertise( $attached, $object );
				}
			}
		} elseif ( is_singular() && $object instanceof \WP_Post ) {
			foreach ( $self->kinds as $name => $kind ) {
				if ( $kind['type'] === $object->post_type ) {
					self::advertise( $name );
				}
			}
		}
		$links       = self::$links;
		self::$links = array();
		if ( ( $_SERVER['HTTP_X_SPACEPRESS_EXPORT'] ?? '' ) === '1' ) {
			return;
		}
		foreach ( $links as $href => $title ) {
			printf( '<link rel="alternate" type="%s" title="%s" href="%s" />' . "\n", esc_attr( feed_content_type() ), esc_attr( $title ), esc_url( $href ) );
		}
	}
}
