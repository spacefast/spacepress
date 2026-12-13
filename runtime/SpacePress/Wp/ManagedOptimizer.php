<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Render\Cache;
use SpacePress\Schema;

/**
 * Managed-mode WordPress internals optimizer.
 *
 * Uses the compiler's static `capabilities` manifest (`schema.php`) plus early request
 * classification to disable unused WordPress core subsystems, block/theme pipelines, widgets,
 * oEmbed, sitemaps, and visitor-request cron spawns whenever the active SpacePress app does not
 * need them. Never runs in wp-admin, REST, cron, WP-CLI, or authenticated/mutating requests.
 */
final class ManagedOptimizer {

	private static ?bool $anon_frontend_get = null;
	private static bool $applied            = false;

	/**
	 * True when this request is an anonymous public frontend GET/HEAD that does not target
	 * wp-admin, REST, AJAX, Cron, XML-RPC, WP-CLI, login, or preview URLs.
	 * Pure `$_SERVER` / `$_COOKIE` check: zero database or option queries.
	 */
	public static function isAnonymousFrontendGet(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
		if ( null !== self::$anon_frontend_get ) {
			return self::$anon_frontend_get;
		}
		if ( ( PHP_SAPI === 'cli' && ! ( defined( 'SP_TEST_HTTP_SAPI' ) && SP_TEST_HTTP_SAPI ) )
			|| ( defined( 'WP_CLI' ) && WP_CLI )
			|| ( defined( 'DOING_CRON' ) && DOING_CRON )
			|| ( defined( 'DOING_AJAX' ) && DOING_AJAX )
			|| ( defined( 'REST_REQUEST' ) && REST_REQUEST )
			|| ( defined( 'XMLRPC_REQUEST' ) && XMLRPC_REQUEST )
			|| ( function_exists( 'is_admin' ) && is_admin() ) ) {
			return self::$anon_frontend_get = false;
		}
		$method = strtoupper( (string) ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) );
		if ( 'GET' !== $method && 'HEAD' !== $method ) {
			return self::$anon_frontend_get = false;
		}
		if ( ( $_SERVER['HTTP_AUTHORIZATION'] ?? '' ) !== ''
			|| ( $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '' ) !== ''
			|| isset( $_SERVER['PHP_AUTH_USER'] ) ) {
			return self::$anon_frontend_get = false;
		}
		if ( Cache::viewerCookie() ) {
			return self::$anon_frontend_get = false;
		}
		$uri  = (string) ( $_SERVER['REQUEST_URI'] ?? '/' );
		$path = strtolower( (string) ( parse_url( '/' . ltrim( $uri, '/' ), PHP_URL_PATH ) ?? '/' ) );
		// Segment-aware match so subdirectory (`/site/wp-json/...`) and PATHINFO (`/index.php/wp-json/...`)
		// requests are never classified as anonymous frontend GETs.
		if ( preg_match( '#/(wp-admin|wp-json|wp-login\.php|wp-cron\.php|xmlrpc\.php|identity|__spacefast|__sp|feed)(/|$)#', $path ) === 1 ) {
			return self::$anon_frontend_get = false;
		}
		if ( ! empty( $_GET['rest_route'] ) || ! empty( $_GET['preview'] ) || ! empty( $_GET['sp_preview'] ) || ! empty( $_GET['na_site_preview'] ) || ! empty( $_GET['p'] ) || ! empty( $_GET['page_id'] ) || ! empty( $_GET['s'] ) || ! empty( $_GET['feed'] ) || ! empty( $_GET['robots'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			return self::$anon_frontend_get = false;
		}
		return self::$anon_frontend_get = true;
	}

	/** Reset cached classification (for in-process PHP test suites that replay multiple requests). */
	public static function reset(): void {
		self::$anon_frontend_get = null;
		self::$applied           = false;
	}

	/** Whether aggressive managed-mode WordPress subsystem stripping is enabled for this request. */
	public static function enabled(): bool {
		$is_wpcloud = ( defined( 'IS_ATOMIC' ) && IS_ATOMIC ) || defined( 'ATOMIC_SITE_ID' );
		$default    = Runtime::managed() || $is_wpcloud || ( defined( 'SP_MANAGED_OPTIMIZE' ) && SP_MANAGED_OPTIMIZE );
		if ( function_exists( 'apply_filters' ) ) {
			return (bool) apply_filters( 'sp_managed_optimize', $default );
		}
		return $default;
	}

	/**
	 * Hook into WordPress internals using the compiled capabilities manifest so WordPress skips
	 * every subsystem this app does not use on anonymous frontend GET requests.
	 */
	public static function apply( Schema $schema ): void {
		if ( self::$applied || ! self::enabled() || ! self::isAnonymousFrontendGet() ) {
			return;
		}
		self::$applied = true;

		$caps          = $schema->capabilities();
		$owns_frontend = (bool) ( $caps['ownsFrontend'] ?? false );
		$has_blocks    = (bool) ( $caps['hasBlocks'] ?? true );
		$has_theme     = (bool) ( $caps['hasThemeChrome'] ?? true );
		$has_comments  = (bool) ( $caps['hasComments'] ?? true );
		$has_feeds     = (bool) ( $caps['hasFeeds'] ?? true );
		$has_wp_hooks  = (bool) ( $caps['hasWpHooks'] ?? false );
		$has_native    = (bool) ( $caps['hasNativePosts'] ?? false );

		// 1. Strip unneeded <head> / HTTP discovery links (REST, oEmbed, generator, dns-prefetch, speculation rules).
		remove_action( 'wp_head', 'wp_generator' );
		remove_action( 'wp_head', 'wlwmanifest_link' );
		if ( ! $has_wp_hooks ) {
			remove_action( 'wp_head', 'rest_output_link_wp_head', 10 );
			remove_action( 'template_redirect', 'rest_output_link_header', 11 );
			remove_action( 'wp_head', 'wp_oembed_add_discovery_links' );
			remove_action( 'wp_head', 'wp_oembed_add_host_js' );
			remove_action( 'rest_api_init', 'wp_oembed_register_route' );
			add_filter( 'embed_oembed_discover', '__return_false' );
			add_filter(
				'wp_resource_hints',
				static fn ( array $urls, string $type ): array => 'dns-prefetch' === $type ? array() : $urls,
				10,
				2
			);
			add_filter( 'wp_speculation_rules_configuration', '__return_null' );
		}

		// 2. When the app owns the frontend, never stall visitor TTFB with synchronous/loopback wp_cron() spawn
		//    and skip classic widget initialization.
		if ( $owns_frontend ) {
			remove_action( 'wp_loaded', '_wp_cron' );
			remove_action( 'init', 'wp_widgets_init', 1 );
		}

		// 3. Skip sitemaps bootstrap on non-sitemap / non-robots.txt URLs (keep /robots.txt so
		//    WP_Sitemaps::add_robots() still advertises `Sitemap:`).
		$uri = strtolower( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ) );
		if ( ! str_contains( $uri, 'sitemap' ) && ! str_ends_with( (string) ( parse_url( $uri, PHP_URL_PATH ) ?? '' ), '/robots.txt' ) ) {
			remove_action( 'init', 'wp_sitemaps_get_server' );
			add_filter( 'wp_sitemaps_enabled', '__return_false' );
		}

		// 4. Disable core block library, remote block patterns, global styles, and font library when unused.
		if ( ! $has_blocks && ! $has_theme ) {
			add_filter( 'should_load_remote_block_patterns', '__return_false' );
			add_filter( 'should_load_separate_core_block_assets', '__return_true' );
			remove_action( 'init', '_register_core_block_patterns_and_categories' );
			remove_action( 'wp_enqueue_scripts', 'wp_enqueue_global_styles' );
			remove_action( 'wp_footer', 'wp_enqueue_global_styles', 1 );
			remove_action( 'wp_body_open', 'wp_global_styles_render_svg_filters' );
			remove_action( 'wp_enqueue_scripts', 'wp_enqueue_classic_theme_styles' );
			remove_action( 'wp_head', 'wp_print_font_faces', 50 );
			add_action(
				'wp_enqueue_scripts',
				static function (): void {
					wp_dequeue_style( 'wp-block-library' );
					wp_dequeue_style( 'wp-block-library-theme' );
					wp_dequeue_style( 'global-styles' );
					wp_dequeue_style( 'classic-theme-styles' );
					wp_dequeue_style( 'core-block-supports' );
				},
				100
			);
		}

		// 5. Strip comment/pingback/feed discovery hooks when unused (never close native post comments
		//    or strip feed discovery links when feeds are active).
		if ( ! $has_comments && ! $has_native ) {
			add_filter( 'comments_open', '__return_false', 20, 2 );
			add_filter( 'pings_open', '__return_false', 20, 2 );
		}
		if ( ! $has_comments && ! $has_feeds && ! $has_native ) {
			remove_action( 'wp_head', 'feed_links_extra', 3 );
			remove_action( 'wp_head', 'feed_links', 2 );
		}
	}
}
