<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Viewer;

final class Sitemap {

	public const NAME = 'spacepress';
	public const PAGES = 'app-pages';
	private const PAGES_SEEN = 'sp_sitemap_pages';

	public static function register( Plugin $plugin ): void {
		if ( $plugin->schema->frontend() === false ) {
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
		add_action(
			'template_redirect',
			static function (): void {
				if ( get_query_var( 'sitemap' ) || get_query_var( 'sitemap-stylesheet' ) ) {
					self::anonymous();
					wp_sitemaps_get_server()->render_sitemaps();
					// Core renders and exits for every sitemap it has, so a sitemap still standing here
					// names a removed provider (the users sitemap while authors are private). WordPress
					// 7.2 answers it with a 404; 7.1 returns without one, so send 7.2's.
					if ( get_query_var( 'sitemap' ) && ! is_404() ) {
						$GLOBALS['wp_query']->set_404();
						status_header( 404 );
						nocache_headers();
					}
					// Core answered a 404 (sitemaps off, an unknown file, an empty page) and returned: end
					// here, before an external frontend's gate would redirect the request.
					if ( is_404() ) {
						exit;
					}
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
				$latest = get_posts(
					array(
						'post_type'        => 'post',
						'post_status'      => 'publish',
						'has_password'     => false,
						'numberposts'      => 1,
						'orderby'          => 'modified',
						'order'            => 'DESC',
						'suppress_filters' => false,
					)
				);
				if ( array() !== $latest ) {
					$entry['lastmod'] = (string) wp_date( DATE_W3C, (int) strtotime( $latest[0]->post_modified_gmt . ' UTC' ) );
				}

				return $entry;
			},
			0
		);
		$counted = array();
		add_filter(
			'wp_sitemaps_index_entry',
			static function ( mixed $entry, string $provider, string $subtype, int $page ) use ( &$counted ): mixed {
				$counted[ "$provider:$subtype" ] = max( $counted[ "$provider:$subtype" ] ?? 0, $page );
				self::remember( $provider, $subtype, $counted[ "$provider:$subtype" ] );

				return $entry;
			},
			10,
			4
		);
		\SpacePress\Extensions::onWritten(
			static function ( string $op, string $collection ): void {
				if ( has_action( 'sp_purge_urls' ) !== false && ( $files = self::filesForKind( $collection ) ) !== array() ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
					Purges::announce( $files );
				}
			}
		);
		add_filter( 'wp_sitemaps_users_query_args', static fn ( mixed $args ): mixed => is_array( $args ) ? self::readableUsers( $plugin, $args ) : $args, PHP_INT_MAX );
		$frontend = $plugin->schema->frontend();
		if ( is_string( $frontend ) ) {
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

	private static function anonymous(): void {
		wp_set_current_user( 0 );
		add_filter( 'determine_current_user', static fn (): int => 0, PHP_INT_MAX );
		unset( $_COOKIE[ 'wp-postpass_' . COOKIEHASH ] );
	}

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

	private static function files( string $provider, string $subtype ): array {
		$seen = get_option( self::PAGES_SEEN, array() );
		$n    = is_array( $seen ) ? (int) ( $seen[ "$provider:$subtype" ] ?? 1 ) : 1;
		$out  = array( (string) get_sitemap_url( 'index' ) );
		for ( $page = 1; $page <= $n + 1; $page++ ) {
			$out[] = (string) get_sitemap_url( $provider, $subtype, $page );
		}

		return $out;
	}

	private static function remember( string $provider, string $subtype, int $pages ): void {
		$seen = get_option( self::PAGES_SEEN, array() );
		$seen = is_array( $seen ) ? $seen : array();
		if ( ( $seen[ "$provider:$subtype" ] ?? null ) !== $pages ) {
			$seen[ "$provider:$subtype" ] = $pages;
			update_option( self::PAGES_SEEN, $seen, false );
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

			public function get_object_subtypes() {
				return Sitemap::subtypes( $this->plugin );
			}

			public function get_url_list( $page_num, $object_subtype = '' ) {
				return Sitemap::urls( $this->plugin, (string) $object_subtype, max( 1, (int) $page_num ) );
			}

			public function get_max_num_pages( $object_subtype = '' ) {
				return Sitemap::pages( $this->plugin, (string) $object_subtype );
			}
		};
	}

	public static function subtypes( Plugin $plugin ): array {
		$out = array();
		foreach ( $plugin->unavailable() !== null ? array() : $plugin->schema->collections() as $name => $spec ) {
			if ( is_string( $spec['url'] ?? null ) && isset( $spec['wp']['postType'] ) ) {
				$out[ self::slug( (string) $name ) ] = array(
					'label' => (string) ( $spec['label'] ?? $name ),
					'kind'  => (string) $name,
				);
			}
		}
		if ( AppRouter::instance() !== null && $plugin->schema->frontend() === null ) {
			$out[ self::PAGES ] = array( 'label' => 'Pages' );
		}

		return $out;
	}

	public static function pages( Plugin $plugin, string $subtype ): int {
		$kind = self::subtypes( $plugin )[ $subtype ] ?? null;
		if ( null === $kind ) {
			return 0;
		}
		$count = count( isset( $kind['kind'] ) ? self::listed( $plugin, $kind['kind'] ) : self::appPages( $plugin ) );
		$pages = (int) ceil( $count / wp_sitemaps_get_max_urls( self::NAME ) );
		self::remember( self::NAME, $subtype, $pages );

		return $pages;
	}

	public static function urls( Plugin $plugin, string $subtype, int $page ): array {
		$kind = self::subtypes( $plugin )[ $subtype ] ?? null;
		if ( null === $kind ) {
			return array();
		}
		$max     = wp_sitemaps_get_max_urls( self::NAME );
		$entries = array_slice( isset( $kind['kind'] ) ? self::entries( $plugin, $kind['kind'] ) : self::appPages( $plugin ), ( $page - 1 ) * $max, $max );
		$out     = array();
		foreach ( $entries as $entry ) {
			$entry = apply_filters( 'sp_sitemap_entry', $entry, $subtype );
			if ( is_array( $entry ) && is_string( $entry['loc'] ?? null ) && '' !== $entry['loc'] ) {
				$out[] = $entry;
			}
		}

		return $out;
	}

	private static function readableUsers( Plugin $plugin, array $args ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$collection = $plugin->schema->auth()['collection'] ?? null;
		if ( ! is_string( $collection ) || Authors::public( $plugin->schema ) ) {
			return $args;
		}
		if ( $plugin->unavailable() !== null ) {
			$args['include'] = array( 0 );

			return $args;
		}
		try {
			$keys = $plugin->db()->permittedKeys( $collection, 'read', new Viewer( null ) );
		} catch ( \SpacePress\HttpError ) {
			$keys = array();
		}
		if ( null === $keys ) {
			return $args;
		}
		// No readable user is no author at all: an empty `include` would mean "everyone" to core.
		$args['include'] = array() === $keys ? array( 0 ) : array_map( 'intval', $keys );

		return $args;
	}

	private static array $listed = array();

	public static function listed( Plugin $plugin, string $kind ): array {
		if ( isset( self::$listed[ $kind ] ) ) {
			return self::$listed[ $kind ];
		}
		$spec    = $plugin->schema->collection( $kind );
		$pk      = $spec['primaryKey'];
		$visitor = new Viewer( null );
		if ( ! KindUrls::patternReadable( $spec, $visitor ) ) {
			return self::$listed[ $kind ] = array(); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		}
		try {
			$rows = $plugin->db()->findMany(
				$kind,
				array(
					'columns' => array( $pk => true ),
					'orderBy' => array( $pk => 'asc' ),
				) + self::everyLocale( $plugin, $kind ),
				$visitor
			);
		} catch ( \SpacePress\HttpError ) {
			/* phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together. */ return self::$listed[ $kind ] = array();
		}
		$ids = array_map( static fn ( array $row ): int => (int) $row[ $pk ], $rows );
		$urls = KindUrls::instance();
		null === $urls ? _prime_post_caches( $ids, false, false ) : $urls->prime( $kind, $ids );
		$out = array();
		foreach ( $ids as $id ) {
			$post = get_post( $id );
			if ( ! $post instanceof \WP_Post || 'publish' !== $post->post_status || '' !== $post->post_password || ! KindUrls::published( $post ) ) {
				continue;
			}
			$path = KindUrls::instance()?->path( $kind, $post );
			if ( null === $path || AppRouter::instance()?->guarded( $path, $post->post_type ) === true ) {
				continue;
			}
			$out[] = $id;
		}

		return self::$listed[ $kind ] = $out; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
	}

	private static function entries( Plugin $plugin, string $kind ): array {
		$out = array();
		foreach ( self::listed( $plugin, $kind ) as $id ) {
			$post = get_post( $id );
			if ( $post instanceof \WP_Post ) {
				$out[] = array(
					'loc'     => (string) get_permalink( $post ),
					'lastmod' => (string) wp_date( DATE_W3C, (int) strtotime( $post->post_modified_gmt . ' UTC' ) ),
				);
			}
		}

		return $out;
	}

	private static function everyLocale( Plugin $plugin, string $kind ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $plugin->schema->locales() !== null && ( $plugin->schema->collection( $kind )['localized'] ?? false ) ? array( 'locale' => '*' ) : array();
	}

	private static ?array $appPages = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	private static function appPages( Plugin $plugin ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( null !== self::$appPages ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			return self::$appPages; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
		$out = array();
		if ( $plugin->unavailable() === null ) {
			foreach ( AppRouter::instance()?->pages() ?? array() as [$path] ) {
				if ( '/' !== $path && self::indexed( $plugin, $path ) ) {
					$out[] = array( 'loc' => user_trailingslashit( home_url( $path ) ) );
				}
			}
		}

		return self::$appPages = $out; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase, Squiz.PHP.DisallowMultipleAssignments.Found -- Preserve the existing PHP property name. Keep the assignment and its test together.
	}

	private static function indexed( Plugin $plugin, string $pattern ): bool {
		$app = $plugin->schema->app() ?? array();
		foreach ( $app['routes'] ?? array() as $route ) {
			if ( $route['pattern'] !== $pattern || ( $route['page'] ?? null ) === null ) {
				continue;
			}
			$metadata = array();
			foreach ( array( ...$route['layouts'], $route['page'] ) as $file ) {
				$meta = $app['files'][ $file ]['metadata'] ?? null;
				if ( is_array( $meta ) && isset( $meta['fn'] ) ) {
					$props = new \SpacePress\JsObject(
						array(
							'params' => new \SpacePress\JsObject(),
							'user'   => null,
						)
					);
					try {
						$meta = \SpacePress\Seam::asViewer( new Viewer( null ), static fn () => \SpacePress\Seam::toPhp( ( '\\SpacePressApp\\' . $meta['fn'] )( $props ) ) );
					} catch ( \Throwable ) {
						return false;
					}
				}
				$metadata[] = is_array( $meta ) ? $meta : array();
			}

			return ( AppRouter::head( $metadata )['robots']['index'] ?? true ) !== false;
		}

		return false;
	}

	/** A kind's name as core's sitemap URLs carry a subtype: lower-case letters, digits, `_` and `-`. */
	private static function slug( string $name ): string {
		return strtolower( (string) preg_replace( '/[^A-Za-z0-9_-]+/', '-', $name ) );
	}
}
