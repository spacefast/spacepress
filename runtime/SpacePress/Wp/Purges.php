<?php

declare(strict_types=1);

namespace SpacePress\Wp;

final class Purges {

	public const LISTING_PAGES = 1;
	public const PURGE_LIMIT = 200;

	private static array $paths = array();
	private static array $before = array();
	private static array $collected = array();
	private static bool $scheduled  = false;
	private static bool $everything = false;

	public const DESIGN_TYPES = array( 'wp_template', 'wp_template_part', 'wp_global_styles', 'wp_navigation', 'nav_menu_item' );

	public static function register( Plugin $plugin ): void {
		$design = static function ( int $id, mixed $post = null ): void {
			$post = $post instanceof \WP_Post ? $post : get_post( $id );
			// Core creates a default navigation menu lazily while a page renders
			// (WP_Navigation_Fallback): not an owner's edit, and a render or prebuild must not throw
			// away the files it is making.
			if ( ! $post instanceof \WP_Post || 'auto-draft' === $post->post_status || self::front_end() ) {
				return;
			}
			if ( in_array( $post->post_type, self::DESIGN_TYPES, true ) ) {
				self::everything();
			}
		};
		add_action( 'save_post', $design, 10, 2 );
		add_action( 'wp_trash_post', $design, 10, 1 );
		add_action( 'before_delete_post', $design, 10, 2 );
		add_action(
			'pre_post_update',
			static function ( int $id ): void {
				if ( self::listening() ) {
					self::$before[ $id ] = self::post_urls( get_post( $id ) );
				}
			},
			10,
			1
		);
		add_action(
			'wp_after_insert_post',
			static function ( int $id, \WP_Post $post ) use ( $plugin ): void {
				self::saved( $plugin, $id, $post );
			},
			PHP_INT_MAX,
			2
		);
		// Trash, delete and status changes that don't go through wp_insert_post (wp_publish_post, cron).
		add_action(
			'transition_post_status',
			static function ( string $new, string $old, \WP_Post $post ) use ( $plugin ): void { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.newFound -- Preserve the existing PHP parameter name.
				if ( self::listening() && $new !== $old ) {
					self::add( $plugin, self::post_urls( $post, 'publish' === $old || 'publish' === $new ) );
					self::planned_post( $plugin, $post );
				}
			},
			10,
			3
		);
		add_action(
			'before_delete_post',
			static function ( int $id ) use ( $plugin ): void {
				if ( self::listening() ) {
					$post = get_post( $id );
					self::add( $plugin, self::post_urls( $post ) );
					self::planned_post( $plugin, $post );
				}
			},
			10,
			1
		);
		add_action(
			'set_object_terms',
			static function ( int $id, array $terms, array $ttIds, string $taxonomy, bool $append, array $old ) use ( $plugin ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$changed  = array_map( 'intval', $ttIds ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$previous = array_map( 'intval', $old );
				sort( $changed );
				sort( $previous );
				if ( self::listening() && $changed !== $previous ) {
					self::changed_post_terms( $plugin, $id, $taxonomy, array( ...$changed, ...$previous ) );
				}
			},
			10,
			6
		);
		// wp_remove_object_terms() fires this, not set_object_terms: the terms the post left.
		add_action(
			'deleted_term_relationships',
			static function ( int $id, array $ttIds, string $taxonomy ) use ( $plugin ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				if ( self::listening() && array() !== $ttIds ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					self::changed_post_terms( $plugin, $id, $taxonomy, array_map( 'intval', $ttIds ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				}
			},
			10,
			3
		);
		// A term edit purges its archive before (edit_terms runs before the update, so a slug change
		// still names the old URL) and after; a delete purges it before the term goes.
		$term = static function ( int $termId, string $taxonomy ) use ( $plugin ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$term = get_term( $termId, $taxonomy ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			if ( self::listening() && $term instanceof \WP_Term ) {
				$planned = self::planned_kind_urls( $plugin, 'taxonomy', $taxonomy );
				self::add( $plugin, array( ...self::listings( self::term_urls( array( $term->term_taxonomy_id ), $taxonomy ) ), ...$planned ) );
			}
		};
		add_action( 'edit_terms', $term, 10, 2 );
		add_action(
			'created_term',
			static function ( int $termId, int $ttId, string $taxonomy ) use ( $plugin ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				if ( self::listening() ) {
					self::add( $plugin, self::planned_kind_urls( $plugin, 'taxonomy', $taxonomy ), false );
				}
			},
			10,
			3
		);
		add_action( 'edited_term', static fn ( int $termId, int $ttId, string $taxonomy ) => $term( $termId, $taxonomy ), 10, 3 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		add_action( 'pre_delete_term', $term, 10, 2 );
		$shell = static function (): void {
			if ( ! self::front_end() ) {
				self::everything();
			}
		};
		foreach ( array(
			'blogname',
			'blogdescription',
			'blog_public',
			'blog_charset',
			'WPLANG',
			'permalink_structure',
			'home',
			'siteurl',
			'site_icon',
			'wpcom_public_coming_soon',
			'wpcom_coming_soon',
			'theme_mods_' . get_option( 'stylesheet' ),
		) as $option ) {
			foreach ( array( 'add_option_', 'update_option_', 'delete_option_' ) as $hook ) {
				add_action( $hook . $option, $shell, 10, 0 );
			}
		}
		foreach ( array( 'wp_update_nav_menu', 'wp_delete_nav_menu', 'switch_theme' ) as $hook ) {
			add_action( $hook, $shell, 10, 0 );
		}
		// A global's fields are options named `<postId>_<field>` (`sp_global_shop_currency`, SCF's
		// options page layout; a repeater's or group's values are further options below its field's
		// name): `db.globals.<name>.update()`, the API and the options page in wp-admin all save them
		// through update_option(), so the option hooks see every write. The pages that read the
		// global are purged with the write's other URLs.
		$prefixes = array();
		foreach ( $plugin->schema->globals() as $name => $global ) {
			$prefixes[ $global['wp']['postId'] . '_' ] = (string) $name;
		}
		$options = array_fill_keys( $plugin->schema->app()['purgeOptions'] ?? array(), true );
		if ( array() !== $prefixes || array() !== $options ) {
			$busy    = false;
			$changed = static function ( mixed $option ) use ( $plugin, $prefixes, $options, &$busy ): void {
				if ( ! is_string( $option ) || $busy || ! self::listening() ) {
					return;
				}
				$names = array();
				foreach ( $prefixes as $prefix => $name ) {
					if ( str_starts_with( $option, $prefix ) ) {
						$names[] = $name;
					}
				}
				$tracked = isset( $options[ $option ] );
				if ( ( ! $tracked && array() === $names ) || $plugin->unavailable() !== null ) {
					return;
				}
				$busy = true;
				try {
					$plugin->app();
					if ( $tracked ) {
						\SpacePress\Render\Cache::optionWritten( $option );
					}
					foreach ( $names as $name ) {
						\SpacePress\Render\Cache::globalWritten( $name );
					}
				} finally {
					$busy = false;
				}
			};
			foreach ( array( 'added_option', 'updated_option', 'deleted_option' ) as $hook ) {
				add_action( $hook, $changed, 10, 1 );
			}
		}
	}

	public static function paths( array $urls ): array {
		$paths = array();
		$home  = (string) ( wp_parse_url( home_url( '/' ), PHP_URL_HOST ) ?? '' );
		foreach ( $urls as $url ) {
			$parts = wp_parse_url( $url );
			if ( ! is_array( $parts ) || ( isset( $parts['host'] ) && strcasecmp( $parts['host'], $home ) !== 0 ) ) {
				continue;
			}
			$path           = ( $parts['path'] ?? '/' ) . ( isset( $parts['query'] ) && '' !== $parts['query'] ? '?' . $parts['query'] : '' );
			$paths[ $path ] = true;
			$bare           = (string) ( $parts['path'] ?? '/' );
			if ( ! self::feed( $url ) && ! preg_match( '#/llms\.txt$|\.md$|/wp-sitemap[^/]*\.xml$#', $bare ) ) {
				$twin = MarkdownTwins::twin( $path );
				$paths[ (string) ( wp_parse_url( $twin, PHP_URL_PATH ) ?? $twin ) . ( isset( $parts['query'] ) && '' !== $parts['query'] ? '?' . $parts['query'] : '' ) ] = true;
			}
		}

		return array_keys( $paths );
	}

	private static function listening(): bool {
		return has_action( 'sp_purge_urls' ) !== false || \SpacePress\Render\Prebuilt::active();
	}

	public static function saved( Plugin $plugin, int $id, \WP_Post $post ): void {
		if ( isset( self::$collected[ $id ] ) ) {
			unset( self::$collected[ $id ] );
			return;
		}
		if ( ! self::listening() ) {
			return;
		}
		$before = self::$before[ $id ] ?? array();
		unset( self::$before[ $id ] );
		self::add( $plugin, array( ...$before, ...self::post_urls( $post ) ) );
		self::planned_post( $plugin, $post );
	}

	public static function collect( int $id ): void {
		$plugin = Plugin::instance();
		$post   = get_post( $id );
		if ( null !== $plugin && $post instanceof \WP_Post ) {
			self::saved( $plugin, $id, $post );
			self::$collected[ $id ] = true;
		}
	}

	public static function announce( array $urls ): void {
		$plugin = Plugin::instance();
		if ( null !== $plugin && self::listening() ) {
			self::add( $plugin, $urls );
		}
	}

	private static function front_end(): bool {
		return \SpacePress\Render\Prebuilt::prerendering()
			|| ( did_action( 'template_redirect' ) > 0 && ! is_admin() && ! ( defined( 'REST_REQUEST' ) && REST_REQUEST ) );
	}

	public static function everything(): void {
		$plugin = Plugin::instance();
		if ( null === $plugin || ! self::listening() ) {
			return;
		}
		self::$everything = true;
		self::add( $plugin, array( home_url( '/' ) ), false );
	}

	public static function recorded( array $urls ): void {
		$plugin = Plugin::instance();
		if ( null !== $plugin && self::listening() ) {
			self::add( $plugin, $urls, false );
		}
	}

	private static function add( Plugin $plugin, array $urls, bool $content = true ): void {
		if ( array() === $urls ) {
			return;
		}
		if ( $content ) {
			$urls[] = home_url( '/llms.txt' );
		}
		foreach ( self::paths( $urls ) as $path ) {
			self::$paths[ $path ] = true;
		}
		if ( self::$scheduled ) {
			return;
		}
		self::$scheduled = true;
		$connection      = $plugin->connection();
		if ( $connection->inTransaction() ) {
			$connection->afterCommit( self::flush( ... ) );
			$connection->onRollback(
				static function (): void {
					self::$paths      = array();
					self::$everything = false;
					self::$scheduled  = false;
				}
			);
		} else {
			add_action( 'shutdown', self::flush( ... ), 0 );
		}
	}

	public static function flush(): void {
		$paths            = array_keys( self::$paths );
		$everything       = self::$everything;
		self::$paths      = array();
		self::$scheduled  = false;
		self::$everything = false;
		if ( array() !== $paths && self::listening() ) {
			$paths = $everything || count( $paths ) > self::PURGE_LIMIT ? array( '/*' ) : $paths;
			\SpacePress\Render\Prebuilt::stale( $paths );
			if ( has_action( 'sp_purge_urls' ) !== false ) {
				do_action( 'sp_purge_urls', $paths );
			}
		}
	}

	private static function post_urls( ?\WP_Post $post, bool $wasPublic = false ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( ! $post instanceof \WP_Post || 'revision' === $post->post_type || wp_is_post_autosave( $post ) ) {
			return array();
		}
		$type = get_post_type_object( $post->post_type );
		if ( ! $type instanceof \WP_Post_Type || ! ( $type->public || $type->publicly_queryable ) || ( ! $wasPublic && ! is_post_publicly_viewable( $post ) ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return array();
		}
		$permalink = self::permalink( $post );
		$urls = array( $permalink, home_url( '/' ), get_feed_link(), get_feed_link( 'comments_' . get_default_feed() ), self::comments_feed( $post, $permalink ) );
		if ( 'post' === $post->post_type ) {
			$page = (int) get_option( 'page_for_posts' );
			if ( $page > 0 ) {
				$urls[] = (string) get_permalink( $page );
			}
			$urls[] = Authors::archiveUrl( (int) $post->post_author );
		}
		$archive = get_post_type_archive_link( $post->post_type );
		if ( is_string( $archive ) ) {
			$urls[] = $archive;
		}
		foreach ( get_object_taxonomies( $post->post_type ) as $taxonomy ) {
			$terms = get_the_terms( $post, $taxonomy );
			if ( is_array( $terms ) ) {
				array_push( $urls, ...self::term_urls( array_map( static fn ( \WP_Term $t ): int => $t->term_taxonomy_id, $terms ), $taxonomy ) );
			}
		}
		$urls = array_values( array_filter( $urls, static fn ( mixed $url ): bool => is_string( $url ) && '' !== $url ) );

		return array( ...(array) apply_filters( 'sp_post_purge_urls', array( $urls[0], ...self::listings( array_slice( $urls, 1 ) ) ), $post ), ...Sitemap::filesFor( $post ) );
	}

	private static function planned_post( Plugin $plugin, ?\WP_Post $post ): void {
		if ( $post instanceof \WP_Post && 'revision' !== $post->post_type && ! wp_is_post_autosave( $post ) ) {
			self::add( $plugin, self::planned_kind_urls( $plugin, 'postType', $post->post_type ), false );
		}
	}

	private static function changed_post_terms( Plugin $plugin, int $id, string $taxonomy, array $ttIds ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$post = get_post( $id );
		$urls = self::post_urls( $post );
		if ( array() !== $urls ) {
			self::add( $plugin, array( ...self::listings( self::term_urls( $ttIds, $taxonomy ) ), ...$urls ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}
		self::planned_post( $plugin, $post );
		self::add( $plugin, self::planned_kind_urls( $plugin, 'taxonomy', $taxonomy ), false );
	}

	private static function planned_kind_urls( Plugin $plugin, string $wpField, string $wpName ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$urls = array();
		foreach ( $plugin->schema->kinds() as $name => $spec ) {
			if ( ( $spec['wp'][ $wpField ] ?? null ) === $wpName ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				array_push( $urls, ...\SpacePress\Render\RoutePlan::urls( $plugin, (string) $name ) );
			}
		}
		return $urls;
	}

	private static function listings( array $urls ): array {
		$out = $urls;
		for ( $page = 2; $page <= 1 + self::LISTING_PAGES; $page++ ) {
			foreach ( $urls as $url ) {
				if ( ! self::feed( $url ) ) {
					$out[] = self::paged( $url, $page );
				}
			}
		}

		return $out;
	}

	private static function term_urls( array $ttIds, string $taxonomy ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$object = get_taxonomy( $taxonomy );
		if ( ! $object instanceof \WP_Taxonomy || ! $object->public || ! $object->publicly_queryable ) {
			return array();
		}
		$urls = array();
		foreach ( array_unique( $ttIds ) as $ttId ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$term = get_term_by( 'term_taxonomy_id', (int) $ttId, $taxonomy ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$link = $term instanceof \WP_Term ? get_term_link( $term ) : null;
			if ( is_string( $link ) ) {
				$urls[] = $link;
				// Plain permalinks would spell it `?feed=rss2&amp;cat=3`, escaped for HTML.
				$feed = get_term_feed_link( $term->term_id, $taxonomy );
				if ( is_string( $feed ) && '' !== $feed ) {
					$urls[] = str_replace( '&amp;', '&', $feed );
				}
			}
		}

		return $urls;
	}

	/**
	 * The URL a post is or was published at. Trashing renames the slug (`hello__trashed`) before any
	 * hook sees the post, and an unpublished post's permalink is its `?p=` form: both are spelled as
	 * the published post was.
	 */
	private static function permalink( \WP_Post $post ): string {
		if ( 'publish' === $post->post_status && ! str_ends_with( $post->post_name, '__trashed' ) ) {
			return (string) get_permalink( $post );
		}
		$published              = clone $post;
		$published->post_status = 'publish';
		$desired                = get_post_meta( $post->ID, '_wp_desired_post_slug', true );
		$published->post_name   = is_string( $desired ) && '' !== $desired ? $desired : (string) preg_replace( '/__trashed(-\d+)?$/', '', $post->post_name );

		return (string) get_permalink( $published );
	}

	/**
	 * A post's comments feed, as get_post_comments_feed_link() spells it, from the URL the post is or
	 * was published at (a moved or trashed post's old one). SpacePress sites always use pretty permalinks
	 * (Hardening::permalinks); a front page's feed hangs off its page URL, not the home page.
	 */
	private static function comments_feed( \WP_Post $post, string $permalink ): string {
		if ( get_option( 'show_on_front' ) === 'page' && (int) get_option( 'page_on_front' ) === $post->ID ) {
			$permalink = _get_page_link( $post->ID );
		}

		return trailingslashit( $permalink ) . user_trailingslashit( 'feed', 'single_feed' );
	}

	private static function feed( string $url ): bool {
		$path = (string) ( wp_parse_url( $url, PHP_URL_PATH ) ?? '' );
		parse_str( (string) ( wp_parse_url( $url, PHP_URL_QUERY ) ?? '' ), $query );

		return isset( $query['feed'] ) || preg_match( '#/(feed|rss2?|atom|rdf)(/[a-z0-9]+)?/?$#', $path ) === 1;
	}

	private static function paged( string $url, int $page ): string {
		global $wp_rewrite;
		if ( $wp_rewrite instanceof \WP_Rewrite && $wp_rewrite->using_permalinks() ) {
			return user_trailingslashit( trailingslashit( $url ) . $wp_rewrite->pagination_base . '/' . $page, 'paged' );
		}

		return add_query_arg( 'paged', $page, $url );
	}
}
