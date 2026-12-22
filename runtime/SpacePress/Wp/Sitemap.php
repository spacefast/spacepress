<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Viewer;

/**
 * One sitemap for the site, through WordPress core's own (`wp-sitemap.xml`, `wp_sitemaps`):
 *
 * - core's `posts`, `taxonomies` and `users` providers list posts, pages, terms and authors as they
 *   always do, with the links SpacePress's kind `url` patterns filter;
 * - SpacePress adds one provider, `spacepress`, with a sub-sitemap per kind that has a `url`
 *   (`wp-sitemap-spacepress-<kind>-1.xml`) and one for `sp/app/` pages
 *   (`wp-sitemap-spacepress-app-pages-1.xml`; a kind's name has no `-`, so the two never collide).
 *
 * Only what an anonymous visitor may read is listed. A kind's rows are the ones its read rule and
 * draft visibility cover for a signed-out viewer, selected by SpacePress's own read pipeline (the same
 * query `posts.list()` runs for a visitor), so a draft, a row a filter rule hides and a kind readers
 * must sign in for never appear. An app page is listed when it is one `/llms.txt` lists (no
 * parameters, no layout `guard`, and it renders for a signed-out visitor) and does not ask robots to
 * stay away (`metadata.robots.index: false`). The home page is core's entry, never a second one.
 * A password-protected post or item is left out as well, from core's files and from SpacePress's.
 *
 * Front-end modes (spec §5): with `frontend: false` there are no public pages, so there is no
 * sitemap at all; with an external frontend every entry points at that site (the link filters of
 * {@see KindUrls} already move posts, pages, terms and kind items there), and the sitemap itself is
 * answered here for that site to serve or name in its robots.txt.
 *
 * Core renders the XML, the index and the `robots.txt` line. Nothing here writes XML.
 * A write purges the sitemap files it changed with the item's other URLs ({@see Purges}).
 */
final class Sitemap {

	/** The provider's name in core's registry and in its URLs. */
	public const NAME = 'spacepress';
	/** The sub-sitemap that lists `sp/app/` pages. */
	public const PAGES = 'app-pages';
	/** The option that records each sub-sitemap's file count, for purges. */
	private const PAGES_SEEN = 'sp_sitemap_pages';
	/** Chunk size when streaming a kind whose URLs require PHP-level filtering. */
	private const CHUNK_SIZE = 500;
	/** @var array<int, array<string, int>> final sub-sitemap page counts observed in this request, keyed by blog ID and flushed once at shutdown */
	private static array $counted     = array();
	private static bool $flush_hooked = false;

	public static function register( Plugin $plugin ): void {
		if ( $plugin->schema->frontend() === false ) {
			// No public HTML, so nothing to list: core answers its sitemap URLs with a 404.
			add_filter( 'wp_sitemaps_enabled', '__return_false', PHP_INT_MAX );

			return;
		}
		// Core builds its server on `init` and announces it here; providers register on this hook.
		add_action(
			'wp_sitemaps_init',
			static function () use ( $plugin ): void {
				wp_register_sitemap_provider( self::NAME, self::provider( $plugin ) );
			}
		);
		// Answered before the front-end gates (an external frontend's redirect at -1, the app router
		// at 1): the sitemap is this site's own, like its feeds, whoever renders the pages.
		add_action(
			'template_redirect',
			static function (): void {
				if ( get_query_var( 'sitemap' ) ) {
					self::anonymous();
					wp_sitemaps_get_server()->render_sitemaps();
					// Core exits on success and returns after sending a 404. Keep that 404
					// ahead of the external frontend's redirect.
					exit;
				}
			},
			-2
		);
		// A password-protected post's content is not a visitor's to read: core lists such posts, this
		// sitemap does not.
		add_filter( 'wp_sitemaps_posts_query_args', static fn ( mixed $args ): mixed => is_array( $args ) ? $args + array( 'has_password' => false ) : $args, PHP_INT_MAX );
		// Core dates the home entry from a query of its own, which counts protected posts: date it
		// from the newest post this sitemap lists instead.
		add_filter(
			'wp_sitemaps_posts_show_on_front_entry',
			static function ( mixed $entry ): mixed {
				if ( ! is_array( $entry ) ) {
					return $entry;
				}
				unset( $entry['lastmod'] );
				$last_changed = wp_cache_get_last_changed( 'posts' );
				$cache_key    = 'sp_sitemap_front_lastmod:' . $last_changed;
				$modified_gmt = wp_cache_get( $cache_key, 'posts' );
				if ( false === $modified_gmt ) {
					$latest       = get_posts(
						array(
							'post_type'              => 'post',
							'post_status'            => 'publish',
							'has_password'           => false,
							'numberposts'            => 1,
							'orderby'                => 'modified',
							'order'                  => 'DESC',
							'suppress_filters'       => false,
							'update_post_meta_cache' => false,
							'update_post_term_cache' => false,
						)
					);
					$modified_gmt = array() !== $latest ? (string) $latest[0]->post_modified_gmt : '';
					wp_cache_set( $cache_key, $modified_gmt, 'posts', 5 * MINUTE_IN_SECONDS );
				}
				if ( is_string( $modified_gmt ) && '' !== $modified_gmt ) {
					$entry['lastmod'] = (string) wp_date( DATE_W3C, (int) strtotime( $modified_gmt . ' UTC' ) );
				}

				return $entry;
			},
			0
		);
		// Each core sub-sitemap's file count, for purges ({@see files()}).
		// Accumulate across all index entries and persist at most once at shutdown if changed.
		add_filter(
			'wp_sitemaps_index_entry',
			static function ( mixed $entry, string $provider, string $subtype, int $page ): mixed {
				$blog_id = (int) get_current_blog_id();
				self::remember( $provider, $subtype, max( self::$counted[ $blog_id ][ "$provider:$subtype" ] ?? 0, $page ) );

				return $entry;
			},
			10,
			4
		);
		// A write that changes who may see a row without touching the post (a field a filter rule
		// reads, a users-kind field) still purges the files that list its kind.
		\SpacePress\Extensions::onWritten(
			static function ( string $op, string $collection ): void {
				if ( has_action( 'sp_purge_urls' ) !== false && ( $files = self::filesForKind( $collection ) ) !== array() ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
					Purges::announce( $files );
				}
			}
		);
		// Core lists the authors of public posts. With a users kind, a user is listed only when a
		// signed-out visitor may read their row.
		add_filter( 'wp_sitemaps_users_query_args', static fn ( mixed $args ): mixed => is_array( $args ) ? self::readableUsers( $plugin, $args ) : $args, PHP_INT_MAX );
		$frontend = $plugin->schema->frontend();
		if ( is_string( $frontend ) ) {
			// Core's own entries that no link filter reaches: the home page and author archives.
			$rebase = static function ( mixed $entry ) use ( $frontend ): mixed {
				if ( is_array( $entry ) && is_string( $entry['loc'] ?? null ) ) {
					$entry['loc'] = KindUrls::rebase( $entry['loc'], $frontend );
				}

				return $entry;
			};
			add_filter( 'wp_sitemaps_posts_show_on_front_entry', $rebase, PHP_INT_MAX );
			add_filter( 'wp_sitemaps_users_entry', $rebase, PHP_INT_MAX );
		}
	}

	/**
	 * The rest of this request is a signed-out visitor's, whatever it carries: no user, and no
	 * post-password cookie that would open a protected item to SpacePress's reads.
	 */
	public static function anonymous(): void {
		wp_set_current_user( 0 );
		add_filter( 'determine_current_user', static fn (): int => 0, PHP_INT_MAX );
		unset( $_COOKIE[ 'wp-postpass_' . COOKIEHASH ] );
	}

	/**
	 * The sitemap files a write to $post may change, for the purge of its URLs: the index and every
	 * file of the sub-sitemap that would list it. Which file holds an item depends on rows other
	 * readers can't see, and asking the read rules here would run them inside the write, so every
	 * file of that sub-sitemap goes; a sub-sitemap holds 2000 URLs a file, so that is a few paths.
	 * The file count is the one the last sitemap request recorded, plus one for a new file.
	 *
	 * @return list<string>
	 */
	public static function filesFor( \WP_Post $post ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$plugin = Plugin::instance();
		if ( null === $plugin || $plugin->schema->frontend() === false ) {
			return array();
		}
		$server = function_exists( 'wp_sitemaps_get_server' ) ? wp_sitemaps_get_server() : null;
		if ( ! $server instanceof \WP_Sitemaps || ! $server->sitemaps_enabled() ) {
			return array();
		}
		foreach ( self::subtypes( $plugin ) as $subtype => $kind ) {
			if ( isset( $kind['kind'] ) && ( $plugin->schema->collection( $kind['kind'] )['wp']['postType'] ?? null ) === $post->post_type ) {
				return self::files( self::NAME, $subtype );
			}
		}
		$posts = $server->registry->get_provider( 'posts' );
		if ( ! $posts instanceof \WP_Sitemaps_Provider || ! isset( $posts->get_object_subtypes()[ $post->post_type ] ) ) {
			return array();
		}

		return self::files( 'posts', $post->post_type );
	}

	/** The files of SpacePress's sub-sitemap a write to a row of $collection may change (`onWritten`). */
	public static function filesForKind( string $collection ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$plugin = Plugin::instance();
		if ( null === $plugin || $plugin->schema->frontend() === false || ! function_exists( 'get_sitemap_url' ) ) {
			return array();
		}
		if ( ( $plugin->schema->auth()['collection'] ?? null ) === $collection ) {
			return self::files( 'users', '' );
		}
		$subtype = self::subtypes( $plugin )[ self::slug( $collection ) ] ?? null;

		return null === $subtype ? array() : self::files( self::NAME, self::slug( $collection ) );
	}

	/** @return list<string> the index and files 1..n+1 of one sub-sitemap, n as last recorded */
	private static function files( string $provider, string $subtype ): array {
		$key     = "$provider:$subtype";
		$blog_id = (int) get_current_blog_id();
		if ( isset( self::$counted[ $blog_id ][ $key ] ) ) {
			$n = self::$counted[ $blog_id ][ $key ];
		} else {
			$seen = get_option( self::PAGES_SEEN, array() );
			$n    = is_array( $seen ) ? (int) ( $seen[ $key ] ?? 1 ) : 1;
		}
		$out = array( (string) get_sitemap_url( 'index' ) );
		for ( $page = 1; $page <= $n + 1; $page++ ) {
			$out[] = (string) get_sitemap_url( $provider, $subtype, $page );
		}

		return $out;
	}

	/** Records how many files a sub-sitemap has in memory and flushes once at shutdown if changed. */
	private static function remember( string $provider, string $subtype, int $pages ): void {
		self::$counted[ (int) get_current_blog_id() ][ "$provider:$subtype" ] = $pages;
		if ( ! self::$flush_hooked ) {
			self::$flush_hooked = true;
			add_action( 'shutdown', array( self::class, 'flushRemembered' ) );
		}
	}

	/** Persists observed sub-sitemap page counts once per request, only when a final count differs. */
	public static function flushRemembered(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match Sitemap camelCase public API.
		if ( array() === self::$counted ) {
			return;
		}
		$pending       = self::$counted;
		self::$counted = array();
		$current_blog  = (int) get_current_blog_id();
		$multisite     = is_multisite();
		foreach ( $pending as $blog_id => $entries ) {
			$switched = $multisite && $blog_id !== $current_blog && function_exists( 'switch_to_blog' );
			if ( $switched ) {
				switch_to_blog( $blog_id );
			}
			try {
				$seen    = get_option( self::PAGES_SEEN, array() );
				$seen    = is_array( $seen ) ? $seen : array();
				$changed = false;
				foreach ( $entries as $key => $pages ) {
					if ( ( $seen[ $key ] ?? null ) !== $pages ) {
						$seen[ $key ] = $pages;
						$changed      = true;
					}
				}
				if ( $changed ) {
					update_option( self::PAGES_SEEN, $seen, false );
				}
			} finally {
				if ( $switched ) {
					restore_current_blog();
				}
			}
		}
	}

	/**
	 * The provider, as an anonymous subclass of core's: `WP_Sitemaps_Provider` exists only once
	 * WordPress is loaded, and this file must stay loadable (and lintable) without it.
	 */
	private static function provider( Plugin $plugin ): \WP_Sitemaps_Provider {
		return new class($plugin) extends \WP_Sitemaps_Provider {
			public function __construct( private readonly Plugin $plugin ) {
				$this->name        = Sitemap::NAME;
				$this->object_type = Sitemap::NAME;
			}

			/** @return array<string, array{label: string}> one sub-sitemap per kind with URLs, and one for app pages */
			public function get_object_subtypes() {
				return Sitemap::subtypes( $this->plugin );
			}

			/** @return list<array{loc: string, lastmod?: string}> */
			public function get_url_list( $page_num, $object_subtype = '' ) {
				return Sitemap::urls( $this->plugin, (string) $object_subtype, max( 1, (int) $page_num ) );
			}

			public function get_max_num_pages( $object_subtype = '' ) {
				return Sitemap::pages( $this->plugin, (string) $object_subtype );
			}
		};
	}

	/**
	 * The sub-sitemaps: each kind whose `url` gives its items public addresses, by a name core's
	 * sitemap URLs can carry, then the app's pages.
	 *
	 * @return array<string, array{label: string, kind?: string}>
	 */
	public static function subtypes( Plugin $plugin ): array {
		$out = array();
		// While a build's migrations are pending its tables may not match it: list nothing of the app's.
		foreach ( $plugin->unavailable() !== null ? array() : $plugin->schema->collections() as $name => $spec ) {
			if ( is_string( $spec['url'] ?? null ) && isset( $spec['wp']['postType'] ) ) {
				$out[ self::slug( (string) $name ) ] = array(
					'label' => (string) ( $spec['label'] ?? $name ),
					'kind'  => (string) $name,
				);
			}
		}
		// The app's pages are SpacePress's to list only while SpacePress renders them here.
		if ( AppRouter::instance() !== null && $plugin->schema->frontend() === null ) {
			$out[ self::PAGES ] = array( 'label' => 'Pages' );
		}

		return $out;
	}

	/** How many sitemap files a sub-sitemap needs; none when it has no public URL. */
	public static function pages( Plugin $plugin, string $subtype ): int {
		$kind = self::subtypes( $plugin )[ $subtype ] ?? null;
		if ( null === $kind ) {
			return 0;
		}
		$count = isset( $kind['kind'] ) ? self::count_listed( $plugin, $kind['kind'] ) : count( self::appPages( $plugin ) );
		$pages = (int) ceil( $count / wp_sitemaps_get_max_urls( self::NAME ) );
		self::remember( self::NAME, $subtype, $pages );

		return $pages;
	}

	/**
	 * One file of a sub-sitemap.
	 *
	 * @return list<array{loc: string, lastmod?: string}>
	 */
	public static function urls( Plugin $plugin, string $subtype, int $page ): array {
		$kind = self::subtypes( $plugin )[ $subtype ] ?? null;
		if ( null === $kind ) {
			return array();
		}
		$max     = wp_sitemaps_get_max_urls( self::NAME );
		$entries = isset( $kind['kind'] )
			? self::entries_page( $plugin, $kind['kind'], $page, $max )
			: array_slice( self::appPages( $plugin ), ( $page - 1 ) * $max, $max );
		$out     = array();
		foreach ( $entries as $entry ) {
			/**
			 * Filters one entry of SpacePress's sitemap, as core filters its own (`wp_sitemaps_posts_entry`).
			 * Return an empty value to leave the URL out.
			 *
			 * @param array{loc: string, lastmod?: string} $entry
			 * @param string $subtype the kind's sub-sitemap name, or `pages`
			 */
			$entry = apply_filters( 'sp_sitemap_entry', $entry, $subtype );
			if ( is_array( $entry ) && is_string( $entry['loc'] ?? null ) && '' !== $entry['loc'] ) {
				$out[] = $entry;
			}
		}

		return $out;
	}

	// ================================================================ users

	/** Core's author query, narrowed to the users whose row the users kind's read rule shows a visitor. */
	private static function readableUsers( Plugin $plugin, array $args ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$collection = $plugin->schema->auth()['collection'] ?? null;
		// `publicAuthors`, or a kind anyone may read: every author, as WordPress ships it.
		if ( ! is_string( $collection ) || Authors::public( $plugin->schema ) ) {
			return $args;
		}
		if ( $plugin->unavailable() !== null ) {
			// The rule can't be asked while storage is behind the build: list no author until it can.
			$args['include'] = array( 0 );

			return $args;
		}
		if ( \SpacePress\Extensions::constraintReadsSafe() ) {
			$clauses = CoreAccess::userClauses( $collection, 'read', new Viewer( null ) );
			if ( false === $clauses ) {
				$args['include'] = array( 0 );

				return $args;
			}
			if ( null === $clauses ) {
				return $args;
			}
			$token                   = SpacePressQuery::token();
			$args['sp_clause_token'] = $token;
			$conn                    = $plugin->connection();
			$apply                   = static function ( \WP_User_Query $query ) use ( $token, $clauses, $conn, &$apply ): void {
				if ( ( $query->query_vars['sp_clause_token'] ?? null ) !== $token ) {
					return;
				}
				remove_action( 'pre_user_query', $apply, PHP_INT_MAX );
				SpacePressQuery::applyUserQuery( $query, $clauses, $conn );
			};
			add_action( 'pre_user_query', $apply, PHP_INT_MAX );

			return $args;
		}
		try {
			$keys = $plugin->db()->permittedKeys( $collection, 'read', new Viewer( null ) );
		} catch ( \SpacePress\HttpError ) {
			$keys = array(); // the rule refuses signed-out visitors
		}
		if ( null === $keys ) {
			return $args;
		}
		// No readable user is no author at all: an empty `include` would mean "everyone" to core.
		$args['include'] = array() === $keys ? array( 0 ) : array_map( 'intval', $keys );

		return $args;
	}

	// ================================================================ kinds

	/** @var array<string, list<int>> a kind's listed ids, once per request */
	private static array $listed = array();

	/**
	 * True when every eligibility check for `$kind` can be enforced directly in SQL (no hierarchy,
	 * no custom field/term/root URL placeholders, no localized read extensions, and no guarded app routes).
	 */
	private static function can_page_in_sql( Plugin $plugin, string $kind, array $spec ): bool {
		if ( ! \SpacePress\Extensions::constraintReadsSafe()
			|| \SpacePress\Locale\Module::localized( $kind )
			|| ( $spec['hierarchical'] ?? false )
			|| ! is_string( $spec['url'] ?? null ) ) {
			return false;
		}
		$segments = explode( '/', trim( $spec['url'], '/' ) );
		if ( array() === $segments || str_starts_with( $segments[0], ':' ) ) {
			return false;
		}
		foreach ( $segments as $segment ) {
			if ( str_starts_with( $segment, ':' ) && ! in_array( $segment, array( ':slug', ':id', ':year', ':month', ':day' ), true ) ) {
				return false;
			}
		}
		if ( null !== AppRouter::instance() ) {
			foreach ( $plugin->schema->app()['routes'] ?? array() as $route ) {
				if ( array() !== ( $route['guards'] ?? array() ) ) {
					return false;
				}
			}
		}

		return true;
	}

	/**
	 * Build the SQL FROM/JOIN/WHERE fragment for direct SQL sitemap counting and paging on `$kind`.
	 * Returns null when the visitor is denied outright.
	 *
	 * @return ?array{join: string, where: string}
	 */
	private static function sql_scope( Plugin $plugin, string $kind, array $spec ): ?array {
		$visitor = new Viewer( null );
		if ( ! KindUrls::patternReadable( $spec, $visitor ) ) {
			return null;
		}
		$clauses = CoreAccess::postClauses( $kind, 'read', $visitor );
		if ( false === $clauses ) {
			return null;
		}
		$conn     = $plugin->connection();
		$wpdb     = $conn->wpdb();
		$type     = (string) $spec['wp']['postType'];
		$segments = explode( '/', trim( (string) $spec['url'], '/' ) );
		$where    = $wpdb->prepare( " WHERE {$wpdb->posts}.post_type = %s AND {$wpdb->posts}.post_status = 'publish' AND {$wpdb->posts}.post_password = ''", $type );
		if ( in_array( ':slug', $segments, true ) ) {
			$where .= " AND {$wpdb->posts}.post_name <> ''";
		}
		$join = '';
		if ( is_array( $clauses ) ) {
			$merged = SpacePressQuery::applyPostClauses(
				array(
					'join'  => '',
					'where' => '',
				),
				$clauses,
				$conn
			);
			$join  .= (string) ( $merged['join'] ?? '' );
			$where .= (string) ( $merged['where'] ?? '' );
		}

		return array(
			'join'  => $join,
			'where' => $where,
		);
	}

	/**
	 * The SQL scope that pages `$kind`'s listed items, null when it lists none, or false when SQL
	 * can't page it (the caller scans instead).
	 *
	 * @return array{join: string, where: string}|false|null
	 */
	private static function paged_scope( Plugin $plugin, string $kind ): array|false|null {
		$spec = $plugin->schema->collection( $kind );

		return self::can_page_in_sql( $plugin, $kind, $spec ) ? self::sql_scope( $plugin, $kind, $spec ) : false;
	}

	/** Count listed items for `$kind` via SQL COUNT(*) when safe, else bounded chunked scan. */
	private static function count_listed( Plugin $plugin, string $kind ): int {
		if ( isset( self::$listed[ $kind ] ) ) {
			return count( self::$listed[ $kind ] );
		}
		$scope = self::paged_scope( $plugin, $kind );
		if ( false !== $scope ) {
			if ( null === $scope ) {
				return 0;
			}
			$wpdb = $plugin->connection()->wpdb();

			// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Table name and clauses are built internally.
			return (int) $wpdb->get_var( "SELECT COUNT(*) FROM `{$wpdb->posts}`{$scope['join']}{$scope['where']}" );
		}

		return count( self::listed( $plugin, $kind ) );
	}

	/**
	 * Fetch one page of listed post IDs for `$kind` in `$pk ASC` order, priming caches only for
	 * the page (or each bounded chunk during fallback).
	 *
	 * @return list<int>
	 */
	private static function page_ids( Plugin $plugin, string $kind, int $page, int $max ): array {
		$offset = ( $page - 1 ) * $max;
		if ( isset( self::$listed[ $kind ] ) ) {
			$slice = array_slice( self::$listed[ $kind ], $offset, $max );
			self::prime_ids( $kind, $slice );

			return $slice;
		}
		$scope = self::paged_scope( $plugin, $kind );
		if ( false !== $scope ) {
			if ( null === $scope ) {
				return array();
			}
			$wpdb = $plugin->connection()->wpdb();
			// phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Table name and clauses are built internally.
			$ids = array_map(
				'intval',
				$wpdb->get_col(
					$wpdb->prepare(
						"SELECT {$wpdb->posts}.ID FROM `{$wpdb->posts}`{$scope['join']}{$scope['where']} ORDER BY {$wpdb->posts}.ID ASC LIMIT %d OFFSET %d", // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Table name and clauses are built internally.
						$max,
						$offset
					)
				)
			);
			self::prime_ids( $kind, $ids );

			return $ids;
		}
		// General fallback: stream in bounded keyset chunks and stop as soon as page `$page` is filled.
		$need  = $offset + $max;
		$found = self::scan_listed( $plugin, $kind, $need );
		$slice = array_slice( $found, $offset, $max );
		self::prime_ids( $kind, $slice );

		return $slice;
	}

	/** @param list<int> $ids */
	private static function prime_ids( string $kind, array $ids ): void {
		if ( array() === $ids ) {
			return;
		}
		$urls = KindUrls::instance();
		null === $urls ? _prime_post_caches( $ids, false, false ) : $urls->prime( $kind, $ids );
	}

	/**
	 * Stream eligible post IDs for `$kind` in bounded keyset chunks (`$pk > $cursor`), stopping
	 * once `$stop_at` eligible IDs have been collected (or null to collect all).
	 *
	 * @return list<int>
	 */
	private static function scan_listed( Plugin $plugin, string $kind, ?int $stop_at = null ): array {
		$spec    = $plugin->schema->collection( $kind );
		$pk      = $spec['primaryKey'];
		$visitor = new Viewer( null );
		if ( ! KindUrls::patternReadable( $spec, $visitor ) ) {
			return array();
		}
		$locale = self::everyLocale( $plugin, $kind );
		$cursor = 0;
		$out    = array();
		while ( true ) {
			$opts = array(
				'columns' => array( $pk => true ),
				'orderBy' => array( $pk => 'asc' ),
				'limit'   => self::CHUNK_SIZE,
			) + $locale;
			if ( $cursor > 0 ) {
				$opts['where'] = array( $pk => array( 'gt' => $cursor ) );
			}
			try {
				$rows = $plugin->db()->findMany( $kind, $opts, $visitor );
			} catch ( \SpacePress\HttpError ) {
				return array(); // the read rule refuses signed-out visitors outright
			}
			if ( array() === $rows ) {
				break;
			}
			$ids    = array_map( static fn ( array $row ): int => (int) $row[ $pk ], $rows );
			$cursor = (int) end( $ids );
			self::prime_ids( $kind, $ids );
			foreach ( $ids as $id ) {
				$post = get_post( $id );
				// A published page under one that isn't is as hidden as its parent, and has no URL.
				if ( ! $post instanceof \WP_Post || 'publish' !== $post->post_status || '' !== $post->post_password || ! KindUrls::published( $post ) ) {
					continue;
				}
				$path = KindUrls::instance()?->path( $kind, $post );
				if ( null === $path || true === AppRouter::instance()?->guarded( $path, $post->post_type ) ) {
					continue;
				}
				$out[] = $id;
				if ( null !== $stop_at && count( $out ) >= $stop_at ) {
					return $out;
				}
			}
			if ( count( $rows ) < self::CHUNK_SIZE ) {
				break;
			}
		}

		return $out;
	}

	/**
	 * The ids of a kind's items a signed-out visitor may open, by id: the one list a file's count,
	 * its paging and its entries come from, so none of them can tell a hidden row is there.
	 *
	 * An item is listed when SpacePress's read pipeline gives it to an anonymous viewer (the read rule,
	 * a filter it returns, draft visibility, the store's guards), it is published without a
	 * password, every placeholder of its pattern is filled from a field a visitor may read, and no
	 * guarded `sp/app/` route serves its URL.
	 *
	 * @return list<int>
	 */
	public static function listed( Plugin $plugin, string $kind ): array {
		if ( isset( self::$listed[ $kind ] ) ) {
			return self::$listed[ $kind ];
		}

		return self::$listed[ $kind ] = self::scan_listed( $plugin, $kind ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
	}

	/** @return list<array{loc: string, lastmod: string}> one page of listed items' entries, in id order */
	private static function entries_page( Plugin $plugin, string $kind, int $page, int $max ): array {
		$out      = array();
		$ids      = self::page_ids( $plugin, $kind, $page, $max );
		$modified = self::modified( $plugin, $kind, $ids );
		foreach ( $ids as $id ) {
			$post = get_post( $id );
			if ( $post instanceof \WP_Post ) {
				$out[] = array(
					'loc'     => (string) get_permalink( $post ),
					'lastmod' => $modified[ $id ] ?? (string) wp_date( DATE_W3C, (int) strtotime( $post->post_modified_gmt . ' UTC' ) ),
				);
			}
		}

		return $out;
	}

	/**
	 * The dates a kind's `sitemap.modified` fields give these items: the first field with a value, of
	 * those a visitor may read. A `date()` is a day, as the sitemap protocol allows.
	 *
	 * @param list<int> $ids
	 * @return array<int, string>
	 */
	private static function modified( Plugin $plugin, string $kind, array $ids ): array {
		$spec    = $plugin->schema->collection( $kind );
		$visitor = new Viewer( null );
		$fields  = array_values(
			array_filter(
				$spec['sitemapModified'] ?? array(),
				static fn ( string $field ): bool => isset( $spec['columns'][ $field ] ) && ! \SpacePress\FieldAccess::mayHide( $spec['columns'][ $field ], $visitor )
			)
		);
		if ( array() === $fields || array() === $ids ) {
			return array();
		}
		$pk   = (string) $spec['primaryKey'];
		$rows = $plugin->db()->findMany(
			$kind,
			array(
				'columns' => array_fill_keys( array( $pk, ...$fields ), true ),
				'where'   => array( $pk => array( 'in' => $ids ) ),
				'limit'   => count( $ids ),
			) + self::everyLocale( $plugin, $kind ),
			$visitor
		);
		$out  = array();
		foreach ( $rows as $row ) {
			foreach ( $fields as $field ) {
				if ( is_string( $row[ $field ] ?? null ) && '' !== $row[ $field ] ) {
					$out[ (int) $row[ $pk ] ] = $row[ $field ];
					break;
				}
			}
		}

		return $out;
	}

	/** Every translation has its own URL, so a localized kind lists the rows of every locale. */
	private static function everyLocale( Plugin $plugin, string $kind ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $plugin->schema->locales() !== null && ( $plugin->schema->collection( $kind )['localized'] ?? false ) ? array( 'locale' => '*' ) : array();
	}

	// ================================================================ app pages

	/** @var ?list<array{loc: string, lastmod?: string}> the app's listed pages, once per request (finding them renders each) */
	private static ?array $appPages = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	/**
	 * The app's public pages, in route order: the ones `/llms.txt` lists, then the URLs each dynamic
	 * page's `staticParams` names, less any whose metadata says `robots: { index: false }`. The home
	 * page is here when its route owns the front page, which core's pages sitemap leaves out
	 * ({@see RoutePages::unlisted()}); any other front page is core's entry.
	 *
	 * @return list<array{loc: string, lastmod?: string}>
	 */
	private static function appPages( Plugin $plugin ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( null !== self::$appPages ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			return self::$appPages; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
		$out = array();
		if ( $plugin->unavailable() === null ) {
			$routes = $plugin->schema->app()['routes'] ?? array();
			foreach ( AppRouter::instance()?->pages() ?? array() as [$path] ) {
				foreach ( $routes as $route ) {
					if ( $route['pattern'] === $path && ( $route['page'] ?? null ) !== null ) {
						$out[] = '/' !== $path || self::owns_front( $route ) ? self::app_entry( $plugin, $route, $path ) : null;
						break;
					}
				}
			}
			foreach ( $routes as $route ) {
				if ( ( $route['page'] ?? null ) === null || array() !== $route['guards'] ) {
					continue;
				}
				try {
					$paths = \SpacePress\Render\Prebuilt::static_paths( $plugin, $route );
				} catch ( \Throwable $error ) {
					// One page's list must not take down the site's whole sitemap.
					error_log( 'SpacePress: the sitemap leaves out ' . $route['pattern'] . ': ' . $error->getMessage() ); // phpcs:ignore WordPress.PHP.DevelopmentFunctions.error_log_error_log -- An operator reads why pages are missing.
					continue;
				}
				foreach ( $paths as [$path, $params] ) {
					$out[] = self::app_entry( $plugin, $route, $path, $params );
				}
			}
		}

		return self::$appPages = array_values( array_filter( $out ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase, Squiz.PHP.DisallowMultipleAssignments.Found -- Preserve the existing PHP property name. Keep the assignment and its test together.
	}

	/** Whether the home route's own Page is the site's front page. */
	private static function owns_front( array $route ): bool {
		$page = RoutePages::instance()?->pages()[ (string) $route['id'] ] ?? null;

		return null !== $page && 'page' === get_option( 'show_on_front' ) && (int) get_option( 'page_on_front' ) === $page;
	}

	/**
	 * One page's entry from its layouts' and its own metadata: null when it asks robots to stay away,
	 * or when a visitor's render can't produce it.
	 *
	 * @param array<string, mixed> $route
	 * @param array<string, mixed> $params
	 * @return ?array{loc: string, lastmod?: string}
	 */
	private static function app_entry( Plugin $plugin, array $route, string $path, array $params = array() ): ?array {
		$files    = $plugin->schema->app()['files'] ?? array();
		$metadata = array();
		foreach ( array( ...$route['layouts'], $route['page'] ) as $file ) {
			$meta = $files[ $file ]['metadata'] ?? null;
			if ( is_array( $meta ) && isset( $meta['fn'] ) ) {
				// A function sees what an anonymous visitor's render gives it.
				$props = AppRouter::page_props( $params, new Viewer( null ) );
				try {
					$plugin->app();
					\SpacePress\App::ensureFunction( (string) $meta['fn'] );
					$meta = \SpacePress\Seam::asViewer( new Viewer( null ), static fn () => \SpacePress\Seam::toPhp( ( '\\SpacePressApp\\' . $meta['fn'] )( $props ) ) );
				} catch ( \Throwable ) {
					return null;
				}
			}
			$metadata[] = is_array( $meta ) ? $meta : array();
		}
		$head = AppRouter::head( $metadata );
		if ( ( $head['robots']['index'] ?? true ) === false ) {
			return null;
		}
		$entry = array( 'loc' => home_url( AppRouter::address( $path ) ) );

		return is_string( $head['modified'] ?? null ) ? $entry + array( 'lastmod' => $head['modified'] ) : $entry;
	}

	/** A kind's name as core's sitemap URLs carry a subtype: lower-case letters, digits, `_` and `-`. */
	private static function slug( string $name ): string {
		return strtolower( (string) preg_replace( '/[^A-Za-z0-9_-]+/', '-', $name ) );
	}
}
