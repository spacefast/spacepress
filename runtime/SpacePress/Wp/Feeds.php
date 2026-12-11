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
 *   document at one address, kept by readers and caches alike.
 * - `feed: { date, description, size }` on the kind names the field an item is dated by, the field
 *   its description comes from, and how many items a feed holds. `feed: false` turns the feed off.
 * - Each item lists the terms of the kind's taxonomies as `<category>`.
 * - A title, content or excerpt field the feed's reader may not read is left out of the feed.
 */
final class Feeds {

	/** The feed names core's own rules take. */
	public const TYPES = '(feed|rdf|rss|rss2|atom)';

	/** The last page of a feed that is read: each page reads the ones before it. */
	private const MAX_PAGE = 20;

	private static ?self $instance = null;

	/** @var array<string, array{type: string, base: ?string, item: bool, native: bool, off: bool, feed: array<string, mixed>}> kinds WordPress serves feeds of; `base` is where a kind's own feed is */
	private array $kinds = array();

	/** @var array<int, array{kind: string, row: array<string, mixed>, at: ?int}> the feed being served: its items by post id */
	private array $items = array();

	/** @var array<int, string> the names of the terms those items have */
	private array $names = array();

	/** @var ?string the kind whose feed is being served, when it is one kind's */
	private ?string $serving = null;

	/** @var array<string, string> head links a render asked for: href => title */
	private static array $links = array();

	public static function instance(): ?self {
		return self::$instance;
	}

	public static function register( Plugin $plugin ): void {
		$self = self::$instance = new self( $plugin ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		if ( array() === $self->kinds ) {
			return;
		}
		// After KindUrls::termArchive (10), which names a term archive's post types.
		add_action( 'pre_get_posts', array( $self, 'query' ), 20 );
		add_filter( 'feed_link', array( $self, 'posts_link' ), 10, 2 );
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
		// A route the app wrote at `<permalink>/feed` keeps that address: the kind has no feed there.
		foreach ( $plugin->schema->app()['routes'] ?? array() as $route ) {
			$pattern = trim( (string) ( $route['pattern'] ?? '' ), '/' );
			if ( 'feed' === $pattern || str_ends_with( $pattern, '/feed' ) ) {
				$bases[ substr( $pattern, 0, -5 ) ] = true;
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
		// A published item named `feed` keeps its address: the kind's feed is not there.
		$post = $kind['item'] && 'feed' === ( $vars['feed'] ?? null ) ? get_page_by_path( 'feed', OBJECT, $kind['type'] ) : null;
		if ( $post instanceof \WP_Post && 'publish' === $post->post_status ) {
			unset( $vars['feed'] );

			return array(
				'post_type' => $kind['type'],
				'p'         => $post->ID,
			) + $vars;
		}

		return $kind['native'] ? $vars : array( 'post_type' => $kind['type'] ) + $vars;
	}

	/** The address of a kind's feed, or null when it has none of its own. */
	public static function link( string $name ): ?string {
		$base = self::$instance?->kinds[ $name ]['base'] ?? null;

		return null === $base ? null : home_url( user_trailingslashit( '/' . $base . '/feed', 'feed' ) );
	}

	/** `feed_link`: WordPress's posts feed, below the posts' permalink. The comments feed stays. */
	public function posts_link( string $link, mixed $feed = '' ): string {
		foreach ( $this->kinds as $kind ) {
			if ( ! $kind['native'] || null === $kind['base'] || str_contains( (string) wp_parse_url( $link, PHP_URL_PATH ), '/comments/' ) ) {
				continue;
			}
			$feed = is_string( $feed ) && '' !== $feed && get_default_feed() !== $feed ? '/' . $feed : '';

			return home_url( user_trailingslashit( '/' . $kind['base'] . '/feed' . $feed, 'feed' ) );
		}

		return $link;
	}

	/**
	 * The feeds a post shows in besides its terms', for purges: its kind's, and for WordPress's
	 * posts the site-wide `/feed/` core still answers.
	 *
	 * @return list<string>
	 */
	public static function for_post( \WP_Post $post ): array {
		$urls = array();
		foreach ( self::$instance?->kinds ?? array() as $name => $kind ) {
			if ( $kind['type'] !== $post->post_type ) {
				continue;
			}
			$link = self::link( $name );
			if ( null !== $link ) {
				$urls[] = $link;
			}
			if ( $kind['native'] ) {
				$urls[] = home_url( user_trailingslashit( '/feed', 'feed' ) );
			}
		}

		return $urls;
	}

	// ------------------------------------------------------------------ the feed's items

	/**
	 * `pre_get_posts`: a kind's feed, a SpacePress term's feed and WordPress's posts feed list what the
	 * kind's own read gives the visitor, in the feed's order. Core's other feeds are left alone.
	 */
	public function query( \WP_Query $query ): void {
		if ( is_admin() || ! $query->is_main_query() || ! $query->is_feed() || $query->is_singular() || $query->is_comment_feed() ) {
			return;
		}
		$term  = null;
		$owner = null;
		$kinds = array();
		if ( $query->is_tax() ) {
			$taxonomy = (string) $query->get( 'taxonomy' );
			$attached = array();
			foreach ( $this->plugin->schema->taxonomies() as $name => $spec ) {
				if ( ( $spec['wp']['taxonomy'] ?? null ) === $taxonomy ) {
					$owner    = (string) $name;
					$attached = $spec['wp']['on'] ?? array();
					$term     = get_term_by( 'slug', (string) $query->get( 'term' ), $taxonomy );
				}
			}
			if ( null === $owner || ! $term instanceof \WP_Term ) {
				return;
			}
			$kinds = array_values( array_filter( $attached, fn ( string $name ): bool => $this->listed( $name ) ) );
		} elseif ( ! $query->is_archive() && ! $query->is_search() ) {
			$type = $query->get( 'post_type' );
			$type = '' === $type || array() === $type || null === $type ? 'post' : $type;
			foreach ( $this->kinds as $name => $kind ) {
				if ( $kind['type'] === $type ) {
					$kinds = array( $name );
				}
			}
			if ( array() === $kinds ) {
				return;
			}
			// `feed: false`: the kind has no feed at any address, core's `?post_type=&feed=` included.
			if ( $this->kinds[ $kinds[0] ]['off'] ) {
				$query->set( 'post__in', array( 0 ) );
				return;
			}
			$this->serving = $kinds[0];
		} else {
			return;
		}
		$viewer = new \SpacePress\Viewer( null );
		$size   = 0;
		foreach ( $kinds as $name ) {
			$size = max( $size, (int) ( $this->kinds[ $name ]['feed']['size'] ?? get_option( 'posts_per_rss' ) ) );
		}
		$size = max( 1, $size );
		// `?paged=2` is the next page of a feed, as core's own feeds answer it.
		$paged = max( 1, min( self::MAX_PAGE, (int) $query->get( 'paged' ) ) );
		$found = array();
		foreach ( $kinds as $name ) {
			$where = null === $term ? null : self::term_filter( $name, (string) $owner, $term->term_id );
			if ( null === $term || null !== $where ) {
				array_push( $found, ...$this->read( $name, $where, $size * $paged, $viewer ) );
			}
		}
		// Newest first across kinds; a kind's own order breaks ties.
		usort( $found, static fn ( array $a, array $b ): int => $b['sort'] <=> $a['sort'] );
		$found       = array_slice( $found, ( $paged - 1 ) * $size, $size );
		$this->items = array();
		foreach ( $found as $item ) {
			$this->items[ $item['id'] ] = array(
				'kind' => $item['kind'],
				'row'  => $item['row'],
				'at'   => $item['at'],
			);
		}
		$this->names = $this->term_names( $viewer );
		$types       = array_values( array_unique( array_map( fn ( string $name ): string => $this->kinds[ $name ]['type'], $kinds ) ) );
		$query->set( 'post_type', array() === $types ? array( 'sp__none' ) : ( 1 === count( $types ) ? $types[0] : $types ) );
		$query->set( 'post__in', array() === $this->items ? array( 0 ) : array_keys( $this->items ) );
		$query->set( 'orderby', 'post__in' );
		$query->set( 'posts_per_rss', $size );
		$query->set( 'paged', 0 );
		$query->set( 'ignore_sticky_posts', true );
	}

	/** Whether a kind's items show in a term's feed: it has a feed, and public pages for its items. */
	private function listed( string $name ): bool {
		return isset( $this->kinds[ $name ] ) && ! $this->kinds[ $name ]['off'] && is_string( $this->plugin->schema->collection( $name )['url'] ?? null );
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
		foreach ( $this->items as $item ) {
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

	/** The item of the feed WordPress's loop is on. */
	private function current(): ?array {
		$post = is_feed() ? get_post() : null;

		return $post instanceof \WP_Post ? ( $this->items[ $post->ID ] ?? null ) : null;
	}

	/** Whether the current item's title, content or excerpt field is one the feed's reader may not read. */
	private function hidden( string $role ): bool {
		$item  = $this->current();
		$field = null === $item ? null : ( $this->plugin->schema->collection( $item['kind'] )[ $role ] ?? null );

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
		$sep = _x( '&raquo;', 'feed link' );
		if ( $term instanceof \WP_Term ) {
			$taxonomy = get_taxonomy( $term->taxonomy );
			$href     = $taxonomy instanceof \WP_Taxonomy && $taxonomy->public ? get_term_feed_link( $term->term_id, $term->taxonomy ) : false;
			if ( is_string( $href ) && '' !== $href ) {
				/* translators: 1: Site name, 2: Separator (raquo), 3: Term name, 4: Taxonomy singular name. */
				self::$links[ $href ] = sprintf( __( '%1$s %2$s %3$s %4$s Feed' ), $site, $sep, $term->name, $taxonomy->labels->singular_name );
			}
			return;
		}
		$href = $self->kinds[ $kind ]['native'] ? null : self::link( $kind );
		if ( null !== $href ) {
			/* translators: 1: Site name, 2: Separator (raquo), 3: Post type name. */
			self::$links[ $href ] = sprintf( __( '%1$s %2$s %3$s Feed' ), $site, $sep, (string) ( $self->plugin->schema->collection( $kind )['label'] ?? $kind ) );
		}
	}

	/**
	 * `wp_head`: the feeds this request's page lists. A page that rendered a loop asked for its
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
			foreach ( $self->plugin->schema->taxonomies() as $spec ) {
				if ( ( $spec['wp']['taxonomy'] ?? null ) !== $object->taxonomy ) {
					continue;
				}
				// The link is printed here or not at all: core (feed_links_extra) would print it
				// again, and would print one for a taxonomy whose kinds have no feed.
				add_filter( 'feed_links_extra_show_tax_feed', '__return_false' );
				foreach ( $spec['wp']['on'] ?? array() as $attached ) {
					if ( $self->listed( $attached ) ) {
						self::advertise( $attached, $object );
						break;
					}
				}
			}
		} elseif ( is_singular() && $object instanceof \WP_Post ) {
			foreach ( $self->kinds as $name => $kind ) {
				if ( $kind['type'] === $object->post_type ) {
					self::advertise( $name );
				}
			}
		}
		if ( ( $_SERVER['HTTP_X_SPACEPRESS_EXPORT'] ?? '' ) === '1' ) {
			return;
		}
		foreach ( self::$links as $href => $title ) {
			printf( '<link rel="alternate" type="%s" title="%s" href="%s" />' . "\n", esc_attr( feed_content_type() ), esc_attr( $title ), esc_url( $href ) );
		}
	}
}
