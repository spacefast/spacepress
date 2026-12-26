<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\HttpError;
use SpacePress\Seam;
use SpacePress\Viewer;
use SpacePress\Wp\Address;
use SpacePress\Wp\AppRouter;
use SpacePress\Wp\KindUrls;
use SpacePress\Wp\MarkdownTwins;
use SpacePress\Wp\Plugin;
use SpacePress\Wp\PublicFiles;
use SpacePress\Wp\WpFiles;

/**
 * Prebuilt `sp/app/` pages (docs/decisions/2026-11-13-static-output.md).
 *
 * A prebuilt page is an anonymous visitor's render through the router, fetched over HTTP with the
 * `X-SpacePress-Prerender` header (an HMAC of the path, keyed by the site's runtime secret). The router
 * answers such a request as a signed-out visitor, past Batcache and the file lane, records what it
 * read, and says which viewer function it called.
 *
 * - `urls()`: what to build, as the site sees it now (literal routes, a kind route's published items,
 *   `staticParams`), with the old URLs of those items that should redirect.
 * - In `output: "server"`, the `sp_prebuild` Action Scheduler action renders URLs into
 *   `wp-content/cache/spacepress-prebuilt/<build>/` and `serve()` answers from there before the request
 *   is parsed. A write that would purge a prebuilt URL deletes its files and schedules the action
 *   for it (on-demand regeneration); until it has run, the URL renders per request. A file is never
 *   served past MAX_AGE, and the action rebuilds every file that often, so what no write announces
 *   (an option, a menu, the time) is never older than that. Site-wide settings drop every file.
 * - The `<build>` directory is named by the app's compiled files, the runtime's content hash, and
 *   the WordPress, theme and plugin versions that write the page's head and assets.
 * - `GET /wp-json/spacepress/v1/prerender` lists the URLs for `spacepress export`, to an editor.
 */
final class Prebuilt {

	public const HEADER  = 'X-SpacePress-Prerender';
	public const REFUSED = 'X-SpacePress-Prerender-Refused';
	/** The SHA-256 of the Markdown a prerender printed. */
	public const DIGEST = 'X-SpacePress-Prerender-Digest';
	/** REFUSED's value for a prerender the page cache's read index couldn't record ({@see unrecorded()}). */
	public const UNRECORDED = 'unrecorded';
	/** REFUSED's value for a prerender whose code asked for no caching (Cache::asked()). */
	public const ASKED = 'no-caching';
	/** REFUSED's value for a prerender that shows a link which stops working (Cache::expiring()). */
	public const EXPIRING = 'expiring-link';
	/** REFUSED's value for a prerender that the request's rules answered or led to another page (Wp\RequestRules). */
	public const RULED  = 'request-rules';
	public const ACTION   = 'sp_prebuild';
	public const ROUTE    = 'prerender';
	/** URLs one action renders; the rest go to a following action. */
	public const BATCH = 50;
	/** Changed paths one action rebuilds: Action Scheduler refuses more than 8000 characters of arguments. */
	private const QUEUED = 20;
	/** Changed paths remembered by name. A write that changes more prebuilt pages than this drops every file for one full build. */
	private const MARKED = 500;
	/**
	 * A file older than this is not served; the next full build replaces it. What a page shows that
	 * no write announces (an option, a menu, another plugin's data, the time) is never older.
	 */
	public const MAX_AGE = 3600;
	/** How long a prerender token is valid, in seconds: one build, not forever. */
	public const TOKEN_TTL = 3600;
	/**
	 * The cookie the loopback sends: Batcache and edge caches skip any request with a `wordpress_`
	 * cookie, so a prerender always reaches PHP and is never answered from a stored copy.
	 */
	public const COOKIE = 'wordpress_sp_prerender';
	/** The option holding when a write last named each prebuilt path (`stale()`). */
	private const MARKS = 'sp_prebuilt_stale';
	/** The option holding when `forget()` last dropped every file. */
	private const FORGOTTEN = 'sp_prebuilt_forgotten';

	private static ?Plugin $plugin = null;
	/** @var ?string the viewer function this prerender request called, reported in REFUSED */
	private static ?string $refused = null;

	public static function register(): void {
		\SpacePress\Extensions::route( self::ROUTE, self::route( ... ) );
	}

	/** Called by the app plugin as it boots: the file lane, the regeneration action and its triggers. */
	public static function boot( Plugin $plugin ): void {
		$app = $plugin->schema->app();
		// A build mounted to inspect serves no page and schedules no build of them.
		if ( ! is_array( $app ) || ! ( $app['hasPrebuilt'] ?? false ) || \SpacePress\Wp\Runtime::inspecting() ) {
			return;
		}
		self::$plugin = $plugin;
		if ( self::prerendering() ) {
			// The render as any signed-out visitor sees it, whatever cookies came with the request.
			add_filter( 'determine_current_user', static fn (): int => 0, PHP_INT_MAX );
			if ( function_exists( 'batcache_cancel' ) ) {
				batcache_cancel();
			}
			if ( ( $_SERVER['HTTP_X_SPACEPRESS_EXPORT'] ?? '' ) === '1' ) {
				self::for_export();
			}
			return;
		}
		if ( ( $app['output'] ?? 'server' ) !== 'server' ) {
			return;
		}
		add_action( 'plugins_loaded', self::serve( ... ), PHP_INT_MAX );
		add_action( self::ACTION, self::build( ... ), 10, 2 );
		// After a build is initialized (first request, migrate, activation) the files are made, and
		// made again every MAX_AGE by the same stock Action Scheduler action.
		add_action(
			'init',
			static function (): void {
				if ( self::$plugin?->unavailable() !== null || ! function_exists( 'as_enqueue_async_action' ) ) {
					return;
				}
				$state = self::schedule_state();
				// Rebuilt at three quarters of MAX_AGE, so a file is replaced before it stops being served.
				$due = ! is_array( $state ) || ( 'built' === $state['state'] && $state['at'] + (int) ( self::MAX_AGE * 3 / 4 ) <= time() )
				|| ( 'failed' === $state['state'] && $state['at'] + $state['retry'] <= time() )
				// A build that never finished (its action was killed) is tried again after MAX_AGE.
				|| ( 'scheduled' === $state['state'] && $state['at'] + self::MAX_AGE <= time() );
				if ( $due && ! as_has_scheduled_action( self::ACTION, array( array() ), 'spacepress' ) ) {
					self::save_schedule( 'scheduled', (int) ( $state['retry'] ?? 60 ) );
					as_enqueue_async_action( self::ACTION, array( array() ), 'spacepress' );
				}
			},
			20
		);
		add_action( 'update_option_active_sitewide_plugins', static fn () => self::forget(), 10, 0 );
		add_action( 'upgrader_process_complete', self::forget( ... ), 10, 0 );
		add_action( 'activated_plugin', self::forget( ... ), 10, 0 );
		add_action( 'deactivated_plugin', self::forget( ... ), 10, 0 );
	}

	/** Every prebuilt file goes, and the next request schedules a full build. */
	public static function forget(): void {
		if ( null === self::$plugin ) {
			return;
		}
		// Marked before the files go: a render already running in another process writes nothing,
		// and a full build that began before now records nothing (write(), build()).
		update_option( self::FORGOTTEN, microtime( true ), false );
		$dir = self::dir();
		self::withdraw(
			static function () use ( $dir ): void {
				if ( is_dir( $dir ) ) {
					\SpacePress\Wp\NginxStatic::removeTree( $dir );
				}
			}
		);
		delete_option( self::option() );
		\SpacePress\Wp\NginxStatic::revoke();
		\SpacePress\Wp\NginxStatic::purgeBuild( self::build_id() );
	}

	/**
	 * Every build's files go, also on a build that has none. Once a build has a saved text in its code,
	 * the text stops being an edit, and a rollback would serve the files an earlier build made with it.
	 */
	public static function forget_builds(): void {
		global $wpdb;
		update_option( self::FORGOTTEN, microtime( true ), false );
		self::withdraw( static fn () => self::sweep( null ) );
		foreach ( preg_grep( '/^sp_prebuilt_[0-9a-f]{16}$/', $wpdb->get_col( $wpdb->prepare( "SELECT option_name FROM {$wpdb->options} WHERE option_name LIKE %s", $wpdb->esc_like( 'sp_prebuilt_' ) . '%' ) ) ) as $option ) {
			delete_option( $option );
		}
		\SpacePress\Wp\NginxStatic::revoke();
		\SpacePress\Wp\NginxStatic::purgeBuild();
	}

	/** Prebuilt files are served here and kept current: the build is `output: "server"` with a prebuilt page. */
	public static function active(): bool {
		return null !== self::$plugin && ! self::prerendering() && ( ( self::$plugin->schema->app()['output'] ?? 'server' ) === 'server' );
	}

	/**
	 * `spacepress export`: WordPress's head links to what a static site doesn't serve (feeds, the REST
	 * API, RSD, oEmbed, the shortlink, the generator, a DNS prefetch of the site's own host) are
	 * left out of the page.
	 */
	private static function for_export(): void {
		add_action(
			'wp_head',
			static function (): void {
				remove_action( 'wp_head', 'feed_links', 2 );
				remove_action( 'wp_head', 'feed_links_extra', 3 );
				remove_action( 'wp_head', 'rsd_link' );
				remove_action( 'wp_head', 'rest_output_link_wp_head', 10 );
				remove_action( 'wp_head', 'wp_oembed_add_discovery_links' );
				remove_action( 'wp_head', 'wp_shortlink_wp_head', 10 );
				remove_action( 'wp_head', 'wp_generator' );
			},
			0
		);
		add_filter( 'wp_resource_hints', static fn ( array $urls, string $type ): array => 'dns-prefetch' === $type ? array() : $urls, 10, 2 );
		add_filter( 'wp_speculation_rules_configuration', '__return_null' );
	}

	/** Overlapping builds must keep their own refresh and retry deadlines. */
	private static function option(): string {
		return 'sp_prebuilt_' . substr( self::build_id(), 0, 16 );
	}

	/** A host can replace its public mirror without changing the app build. */
	private static function mirror_generation(): string {
		return false === has_filter( 'sp_nginx_static_dir' ) ? '' : hash( 'sha256', (string) \SpacePress\Wp\NginxStatic::mirrorRoot() );
	}

	private static function schedule_state(): ?array {
		$state = get_option( self::option() );
		return is_array( $state ) && ( $state['generation'] ?? '' ) === self::mirror_generation() ? $state : null;
	}

	private static function save_schedule( string $state, int $retry ): void {
		$option = self::option();
		if ( 'scheduled' === $state ) {
			// Every request reads this schedule. Stop autoloading older ones without
			// losing their deadlines or letting a late completion promote them again.
			$loaded = preg_grep( '/^sp_prebuilt_[0-9a-f]{16}$/', array_keys( wp_load_alloptions() ) );
			wp_set_options_autoload( array_diff( $loaded, array( $option ) ), false );
		}
		update_option(
			$option,
			array(
				'state'      => $state,
				'at'         => time(),
				'retry'      => $retry,
				'generation' => self::mirror_generation(),
			),
			'scheduled' === $state ? true : null
		);
	}

	private const COMPILED_FILES = array( 'schema.php', 'functions.php', 'content.php', 'theme-styles.php', 'private-files.php' );

	/**
	 * What a prebuilt file was rendered from: the app's compiled schema, page functions and content
	 * pages, and the runtime that rendered them. A deploy that changes any of them starts an empty
	 * directory, so no file from another build is ever served. So does a list of edits that differs: two
	 * versions of the same files show different texts then.
	 */
	private static function build_id(): string {
		static $id = null, $of = null;
		$edits = null === self::$plugin ? '' : \SpacePress\Wp\EditableTsx::list_id();
		if ( ( null !== $id && $of === $edits ) || null === self::$plugin ) {
			return (string) $id;
		}
		$of = $edits;
		// The store has already hashed managed app and runtime trees. A loose app must inspect its
		// files. Hash the small script map even on a cache hit: an asset-only rebuild can replace
		// it with another map of the same size in the same second.
		$manifest = self::$plugin->mountedManifest();
		$trees    = null === $manifest ? null : array(
			'app'     => $manifest['app'],
			'runtime' => $manifest['runtime'],
		);
		// Directory timestamps have second precision. A must-use plugin can appear and
		// disappear in that interval, so include WordPress's sorted list in the lookup too.
		$mu_plugins = wp_get_mu_plugins();
		$mu_stat    = false;
		if ( defined( 'WPMU_PLUGIN_DIR' ) ) {
			clearstatcache( true, WPMU_PLUGIN_DIR );
			$mu_stat = @stat( WPMU_PLUGIN_DIR ); // phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Missing mu-plugins dir is valid.
		}
		$key      = array(
			$trees ?? ( defined( 'SP_RUNTIME_HASH' ) ? SP_RUNTIME_HASH : '' ),
			get_bloginfo( 'version' ),
			get_option( 'stylesheet' ),
			get_option( 'active_plugins' ),
			is_multisite() ? get_site_option( 'active_sitewide_plugins' ) : false,
			$mu_plugins,
			false === $mu_stat ? false : array( (int) $mu_stat['mtime'], (int) $mu_stat['ctime'], (int) $mu_stat['ino'] ),
		);
		$map_hash = '-';
		if ( null === $trees ) {
			$root = self::$plugin->dir . '/sp/app/';
			foreach ( self::COMPILED_FILES as $file ) {
				$key[] = array( @filesize( $root . $file ), @filemtime( $root . $file ) );
			}
			foreach ( self::compiled_chunks() as $chunk ) {
				$key[] = array( basename( $chunk ), @filesize( $chunk ), @filemtime( $chunk ) );
			}
			$map_hash = PublicFiles::manifestHash( self::$plugin ) ?? '-';
			$key[]    = $map_hash;
		}
		if ( '' !== $edits ) {
			$key[] = $edits;
		}
		$key    = md5( (string) wp_json_encode( $key ) );
		$stored = get_option( 'sp_prebuilt_id' );
		if ( is_array( $stored ) && ( $stored['key'] ?? null ) === $key && is_string( $stored['id'] ?? null ) ) {
			return $id = $stored['id']; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		}
		$id = self::compute_id( $trees, $map_hash, $mu_plugins, $edits );
		update_option(
			'sp_prebuilt_id',
			array(
				'key' => $key,
				'id'  => $id,
			),
			true
		);
		return $id;
	}

	/** @return list<string> the compiled app's chunk files, sorted */
	private static function compiled_chunks(): array {
		$glob   = glob( self::$plugin->dir . '/sp/app/chunks/*.php' );
		// A chunk's line map (`<chunk>.map.php`) is read only for `error.stack`, as `functions.map.php` is.
		$chunks = array_filter( is_array( $glob ) ? $glob : array(), static fn ( string $file ): bool => ! str_ends_with( $file, '.map.php' ) );
		sort( $chunks );

		return $chunks;
	}

	/**
	 * @param ?array{app: string, runtime: string} $trees
	 * @param list<string> $mu_plugins
	 */
	private static function compute_id( ?array $trees, string $map_hash, array $mu_plugins, string $edits ): string {
		$hash = hash_init( 'sha256' );
		if ( '' !== $edits ) {
			hash_update( $hash, 'edits:' . $edits . "\n" );
		}
		if ( null !== $trees ) {
			hash_update( $hash, 'app:' . $trees['app'] . "\nruntime:" . $trees['runtime'] . "\n" );
		} else {
			foreach ( self::COMPILED_FILES as $file ) {
				$path = self::$plugin->dir . '/sp/app/' . $file;
				hash_update( $hash, $file . ':' . ( is_file( $path ) ? (string) hash_file( 'sha256', $path ) : '-' ) . "\n" );
			}
			foreach ( self::compiled_chunks() as $chunk ) {
				hash_update( $hash, 'chunks/' . basename( $chunk ) . ':' . (string) hash_file( 'sha256', $chunk ) . "\n" );
			}
			hash_update( $hash, 'public-files:' . $map_hash . "\n" );
			hash_update( $hash, 'runtime:' . \SpacePress\Islands::runtimeVersion() . "\n" );
		}
		// WordPress, the theme and the active plugins write the document's head and assets.
		hash_update( $hash, 'wp:' . get_bloginfo( 'version' ) . ':' . get_option( 'stylesheet' ) . ':' . (string) wp_get_theme()->get( 'Version' ) . "\n" );
		// Network-activated plugins, must-use plugins and drop-ins write page heads too.
		$plugins = array( ...(array) get_option( 'active_plugins', array() ), ...( is_multisite() ? array_keys( (array) get_site_option( 'active_sitewide_plugins', array() ) ) : array() ) );
		$plugins = array_values( array_unique( $plugins ) );
		sort( $plugins );
		foreach ( $mu_plugins as $mu ) {
			// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- An optional MU plugin can disappear while computing the cache key.
			hash_update( $hash, 'mu:' . basename( $mu ) . ':' . (string) @hash_file( 'sha256', $mu ) . "\n" );
		}
		foreach ( array( 'advanced-cache.php', 'object-cache.php', 'db.php' ) as $dropin ) {
			if ( is_file( WP_CONTENT_DIR . '/' . $dropin ) ) {
				hash_update( $hash, 'dropin:' . $dropin . ':' . (string) @filemtime( WP_CONTENT_DIR . '/' . $dropin ) . "\n" );
			}
		}
		foreach ( $plugins as $plugin ) {
			$data = function_exists( 'get_file_data' ) && is_file( WP_PLUGIN_DIR . '/' . $plugin ) ? get_file_data( WP_PLUGIN_DIR . '/' . $plugin, array( 'v' => 'Version' ) ) : array( 'v' => '' );
			hash_update( $hash, 'plugin:' . $plugin . ':' . $data['v'] . "\n" );
		}
		return hash_final( $hash );
	}

	/**
	 * The header value that proves a request comes from this site's own prebuild or `spacepress export`:
	 * `<expiry>.<HMAC of path and expiry>`, valid for TOKEN_TTL.
	 */
	public static function token( string $path, ?int $expires = null ): string {
		$expires ??= time() + self::TOKEN_TTL;
		return $expires . '.' . hash_hmac( 'sha256', 'spacepress-prerender:' . $expires . ':' . $path, WpFiles::ensureSecret() );
	}

	/** This request carries a valid, unexpired prerender header for its own path. */
	public static function prerendering(): bool {
		static $answer = null;
		if ( null !== $answer ) {
			return $answer;
		}
		$given = $_SERVER['HTTP_X_SPACEPRESS_PRERENDER'] ?? null;
		if ( ! is_string( $given ) || preg_match( '/\A(\d{1,12})\.[0-9a-f]{64}\z/', $given, $m ) !== 1 || ! function_exists( 'get_option' ) ) {
			return $answer = false; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		}
		$expires = (int) $m[1];
		if ( $expires < time() || $expires > time() + self::TOKEN_TTL + 60 ) {
			return $answer = false; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		}
		return $answer = hash_equals( self::token( explode( '?', Address::here()?->uri() ?? '', 2 )[0], $expires ), $given ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
	}

	/** A viewer function ran while prerendering: the page can't be one file for everyone. */
	public static function viewerCall( string $function ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.functionFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		if ( self::prerendering() ) {
			self::refuse( $function );
		}
	}

	/**
	 * The read index couldn't record this prerender (Cache::record said no, as for an address longer
	 * than the index holds), so no write would mark its file stale. In `output: "server"` no file is
	 * written and the URL renders per request; a static export keeps no index, so it is not refused.
	 * The same for a render whose code asked for no caching, that stopped before its end, that shows an expiring link,
	 * or that another page answered ($why).
	 */
	public static function unrecorded( ?string $why = null ): void {
		if ( self::prerendering() && ( ( self::$plugin?->schema->app()['output'] ?? 'server' ) === 'server' ) ) {
			self::refuse( $why ?? ( Cache::asked() ? self::ASKED : self::UNRECORDED ) );
		}
	}

	/**
	 * Renders a page that was not asked to be prebuilt, only chosen by the compiler. What it does before its
	 * first read of the time, a random value, the environment or an outside service is the same in every
	 * render, so a render that would make such a read makes it now too, and the page is not stored.
	 *
	 * @template T
	 * @param callable(): T $render
	 * @return T
	 */
	public static function choose( bool $chosen, callable $render ): mixed {
		if ( ! $chosen || ! self::prerendering() ) {
			return $render();
		}
		// A render inside this one (a page's Markdown copy, asked for by a plugin) leaves the check on.
		$outer                    = \SpacePress\Js::$varying;
		\SpacePress\Js::$varying = self::refuse( ... );
		try {
			return $render();
		} finally {
			\SpacePress\Js::$varying = $outer;
		}
	}

	private static function refuse( string $why ): void {
		if ( null === self::$refused ) {
			self::$refused = $why;
			if ( ! headers_sent() ) {
				header( self::REFUSED . ': ' . $why );
			}
		}
	}

	/**
	 * Every URL to prebuild, as root-relative paths below the home URL, with the route that serves it;
	 * and old URLs of listed kind items that redirect to them.
	 *
	 * @return array{urls: list<array{path: string, route: string}>, redirects: list<array{from: string, to: string}>, build: string, app: string}
	 */
	public static function urls( Plugin $plugin ): array {
		return self::list_urls( $plugin ) + array(
			'build' => $plugin->buildHash(),
			'app'   => self::appHash( $plugin ),
		);
	}

	/** @return array{urls: list<array{path: string, route: string}>, redirects: list<array{from: string, to: string}>} {@see urls()} without the build's hashes */
	private static function list_urls( Plugin $plugin ): array {
		$app = $plugin->schema->app() ?? array(
			'routes' => array(),
			'files'  => array(),
		);
		$plugin->app();
		$urls      = array();
		$redirects = array();
		$anonymous = new Viewer( null );
		foreach ( $app['routes'] as $route ) {
			if ( ! ( $route['prerender'] ?? false ) || ( $route['page'] ?? null ) === null || array() !== $route['guards'] ) {
				continue;
			}
			$pattern = (string) $route['pattern'];
			if ( ! str_contains( $pattern, ':' ) && ! str_contains( $pattern, '*' ) ) {
				$urls[] = array(
					'path'  => $pattern,
					'route' => (string) $route['id'],
				);
				continue;
			}
			if ( ( $route['kind'] ?? null ) !== null ) {
				foreach ( self::items( $plugin, (string) $route['kind']['name'], $anonymous ) as [$path, $old] ) {
					$urls[] = array(
						'path'  => $path,
						'route' => (string) $route['id'],
					);
					foreach ( $old as $from ) {
						$redirects[] = array(
							'from' => $from,
							'to'   => $path,
						);
					}
				}
				continue;
			}
			foreach ( self::static_paths( $plugin, $route ) as [$path] ) {
				$urls[] = array(
					'path'  => $path,
					'route' => (string) $route['id'],
				);
			}
		}
		$seen = array();
		$urls = array_values(
			array_filter(
				$urls,
				static function ( array $u ) use ( &$seen, $plugin ): bool {
					if ( isset( $seen[ $u['path'] ] ) || \SpacePress\Commerce\Module::privatePath( $plugin, Address::of( $u['path'] ) ) ) {
						return false;
					}
					return $seen[ $u['path'] ] = true; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
				}
			)
		);
		return array(
			'urls'      => $urls,
			'redirects' => $redirects,
		);
	}

	/**
	 * The app plugin's compiled code as `spacepress export --site` compares it with the checkout's: the
	 * SHA-256 of each file below `sp/app/` but its migrations (its path, a NUL, its bytes, a NUL),
	 * in path order.
	 * Any change to a page, a component, an action or the schema changes it.
	 */
	public static function appHash( Plugin $plugin ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$root  = $plugin->dir . '/sp/app';
		$files = array();
		foreach ( new \RecursiveIteratorIterator( new \RecursiveDirectoryIterator( $root, \FilesystemIterator::SKIP_DOTS ) ) as $f ) {
			$file = substr( $f->getPathname(), strlen( $root ) + 1 );
			// Migrations are the site's ledger, not code a page renders with.
			if ( $f->isFile() && ! str_starts_with( $file, 'migrations/' ) ) {
				$files[] = $file;
			}
		}
		sort( $files, SORT_STRING );
		$hash = hash_init( 'sha256' );
		foreach ( $files as $file ) {
			hash_update( $hash, $file . "\0" );
			hash_update_file( $hash, "$root/$file" );
			hash_update( $hash, "\0" );
		}
		return hash_final( $hash );
	}

	/**
	 * A kind's items a signed-out visitor may read, as (path, old paths): the path its `url` gives
	 * it, and the paths it had before a slug change (core's `_wp_old_slug`).
	 *
	 * @return list<array{string, list<string>}>
	 */
	private static function items( Plugin $plugin, string $kind, Viewer $viewer ): array {
		$spec     = $plugin->schema->collection( $kind );
		$urls     = KindUrls::instance();
		$postType = $spec['wp']['postType'] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null === $urls || ! is_string( $postType ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return array();
		}
		$pk    = (string) $spec['primaryKey'];
		$out   = array();
		$after = null;
		do {
			$where = null === $after ? array() : array( $pk => array( 'gt' => $after ) );
			$rows  = Seam::asViewer(
				$viewer,
				static fn () => \SpacePress\Db::instance()->findMany(
					$kind,
					array(
						'where'   => $where,
						'orderBy' => array( $pk => 'asc' ),
						'limit'   => 500,
					),
					$viewer
				)
			);
			// The batch's posts and their meta (`_wp_old_slug`, a field in the URL) in two reads, not two per item.
			$ids = array_map( static fn ( array $row ): int => (int) $row[ $pk ], $rows );
			_prime_post_caches( $ids, false, true );
			// The first term slug of each post, when the URL holds one (`:topics.slug`), in one query.
			$urls->prime( $kind, $ids );
			foreach ( $rows as $row ) {
				$after = $row[ $pk ];
				$post  = get_post( (int) $row[ $pk ] );
				if ( ! $post instanceof \WP_Post || ! is_post_publicly_viewable( $post ) ) {
					continue;
				}
				$path = $urls->path( $kind, $post );
				if ( null === $path ) {
					continue;
				}
				$old = array();
				foreach ( (array) get_post_meta( $post->ID, '_wp_old_slug' ) as $slug ) {
					if ( ! is_string( $slug ) || '' === $slug || $slug === $post->post_name ) {
						continue;
					}
					$moved            = clone $post;
					$moved->post_name = $slug;
					$from             = $urls->path( $kind, $moved );
					if ( null !== $from && $from !== $path ) {
						$old[] = $from;
					}
				}
				$out[] = array( $path, $old );
			}
		} while ( count( $rows ) === 500 );
		return $out;
	}

	/**
	 * The URLs a dynamic page's `staticParams` lists, as a signed-out visitor, each with its parameters.
	 *
	 * @param array<string, mixed> $route
	 * @return list<array{string, array<string, mixed>}>
	 */
	public static function static_paths( Plugin $plugin, array $route ): array {
		$fn = $plugin->schema->app()['files'][ $route['page'] ]['staticParams'] ?? null;
		if ( ! is_string( $fn ) ) {
			return array();
		}
		$plugin->app();
		\SpacePress\App::ensureFunction( $fn );
		$callable = '\\SpacePressApp\\' . $fn;
		$list     = Seam::asViewer( new Viewer( null ), static fn () => Seam::toPhp( \SpacePress\JsJobs::await( $callable( new \SpacePress\JsObject() ) ) ) );
		$out      = array();
		foreach ( is_array( $list ) ? $list : array() as $i => $params ) {
			$params = is_array( $params ) ? $params : array();
			$out[]  = array( self::fill( (string) $route['pattern'], $params, (string) $route['page'], $i ), $params );
		}

		return $out;
	}

	/** A route pattern with one `staticParams` entry's values: `/tags/:tag` + `{tag: "a b"}` → `/tags/a%20b`. */
	private static function fill( string $pattern, array $params, string $file, int $index ): string {
		$out = array();
		foreach ( explode( '/', trim( $pattern, '/' ) ) as $part ) {
			if ( ! str_starts_with( $part, ':' ) && ! str_starts_with( $part, '*' ) ) {
				$out[] = $part;
				continue;
			}
			$name   = ltrim( $part, ':*' );
			$value  = $params[ $name ] ?? null;
			$values = is_array( $value ) ? $value : array( $value );
			foreach ( $values as $v ) {
				if ( ! is_string( $v ) || '' === $v || str_contains( $v, '/' ) || '.' === $v || '..' === $v ) {
					throw new \RuntimeException( "staticParams in $file: entry $index needs `$name` as " . ( is_array( $value ) || str_starts_with( $part, '*' ) ? 'a list of path segments' : 'one path segment' ) . ', not ' . json_encode( $value ) );
				}
				$out[] = rawurlencode( $v );
			}
		}
		return '/' . implode( '/', $out );
	}

	/** `GET /wp-json/spacepress/v1/prerender`: the URLs to build, to someone who may edit the site. */
	public static function route( string $method, array $parts, array $query, string $body, Viewer $viewer ): array {
		\SpacePress\App::allow( $method, array( 'GET' ) );
		$plugin = class_exists( \SpacePress\Wp\Runtime::class, false ) ? \SpacePress\Wp\Runtime::plugin() : null;
		if ( null === $plugin || count( $parts ) !== 1 || ! is_array( $plugin->schema->app() ) ) {
			throw HttpError::notFound( 'This app has no sp/app/ pages' );
		}
		if ( null === $viewer->user ) {
			throw new HttpError( 401, 'unauthenticated', 'Sign in as an editor to list the pages to prebuild (SP_APP_PASSWORD or SP_TOKEN)' );
		}
		if ( ! in_array( $viewer->user['role'] ?? null, array( 'editor', 'admin' ), true ) ) {
			throw new HttpError( 403, 'forbidden', 'Only an editor or administrator lists the pages to prebuild' );
		}
		$answer           = self::urls( $plugin );
		$answer['output'] = $plugin->schema->app()['output'] ?? 'server';
		// The header each render needs: the export fetches with it, and the site checks it.
		foreach ( $answer['urls'] as &$url ) {
			$url['token'] = self::token( self::full( $url['path'] ) );
			$twin         = (string) ( wp_parse_url( MarkdownTwins::twin( home_url( $url['path'] ) ), PHP_URL_PATH ) ?? '' );
			$url['twin']  = array(
				'path'  => $twin,
				'token' => self::token( $twin ),
			);
		}
		unset( $url );
		$answer['home']     = home_url( '/' );
		$answer['name']     = (string) get_bloginfo( 'name' );
		$answer['notFound'] = array(
			'path'  => self::full( '/__sp-not-found' ),
			'token' => self::token( self::full( '/__sp-not-found' ) ),
		);
		// Actions a page's client components may call from another origin: the public ones.
		$answer['actions'] = array_map( static fn ( array $a ): bool => ( $a['access'] ?? null ) === array( 'role' => 'anyone' ), $plugin->schema->actions() );
		return array( 200, $answer );
	}

	/** A path below the home URL as the request will carry it (with the home path in front). */
	private static function full( string $path ): string {
		return self::base() . ( '/' === $path ? '/' : $path );
	}

	/** The home URL's path without its trailing slash: '' for a site at the domain root. */
	private static function base(): string {
		return rtrim( (string) ( wp_parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '/' ), '/' );
	}

	// ------------------------------------------------------------------ files (output: "server")

	/** The directory that holds one directory for each build; `sp_prebuilt_dir` moves it. */
	private static function root(): string {
		return (string) apply_filters( 'sp_prebuilt_dir', WP_CONTENT_DIR . '/cache/spacepress-prebuilt' ) . ( is_multisite() ? '/sites/' . get_current_blog_id() : '' );
	}

	/** This build's directory of prebuilt files. */
	public static function dir(): string {
		return self::root() . '/' . substr( self::build_id(), 0, 16 );
	}

	/**
	 * The two files of a path: `/` → index.html, `/a/b` → a/b.html (and .md). Each segment is named by
	 * its percent-encoded form, so `/tags/lab notes` and `/tags/lab%20notes` are one file.
	 */
	private static function files( string $path, ?string $dir = null ): array {
		$stem = '/' === $path ? 'index' : implode( '/', array_map( static fn ( string $s ): string => rawurlencode( rawurldecode( $s ) ), explode( '/', trim( $path, '/' ) ) ) );
		$dir ??= self::dir();
		return array( $dir . '/' . $stem . '.html', $dir . '/' . $stem . '.md' );
	}

	/**
	 * plugins_loaded: answer a GET or HEAD for a prebuilt path from its file, before WordPress parses
	 * the request. Anything that could make the answer differ falls through to the router: a query
	 * string other than tracking tags, a signed-in, preview or comment-author cookie, `Accept: text/markdown` (the Markdown
	 * negotiation's, rendering.md §5), another spelling of the path (`/about` for `/about/`), a missing file or one past
	 * MAX_AGE, and a site that hides itself from the public.
	 */
	public static function serve(): void {
		// A prebuilt page declares no parameters: a query string of tracking tags alone
		// (Cache::untracked) is the untagged page.
		$request = Address::here();
		$request = null === $request ? null : Cache::untracked( $request, array() );
		if ( null === $request || ! in_array( $_SERVER['REQUEST_METHOD'] ?? 'GET', array( 'GET', 'HEAD' ), true ) || str_contains( $request->uri(), '?' ) || is_admin() ) {
			return;
		}
		// `Accept: text/markdown` on an HTML URL is the Markdown negotiation's (MarkdownTwins::negotiate,
		// rendering.md §5): an HTML file would answer it with the wrong representation.
		if ( str_contains( strtolower( (string) ( $_SERVER['HTTP_ACCEPT'] ?? '' ) ), 'text/markdown' ) ) {
			return;
		}
		if ( Cache::viewerCookie() || ! Cache::shareable( $request, array() ) ) {
			return;
		}
		$path = $request->sent;
		// `/index` is not the home page's URL; only its twin `/index.md` is.
		if ( '/index' === $path || '/index/' === $path ) {
			return;
		}
		// `/.md` is not the home page twin's URL; `/index.md` is.
		if ( '/.md' === $path ) {
			return;
		}
		$markdown = str_ends_with( $path, '.md' );
		$html     = $markdown ? ( substr( $path, 0, -3 ) === '/index' ? '/' : substr( $path, 0, -3 ) ) : $path;
		if ( null !== self::$plugin && \SpacePress\Commerce\Module::privatePath( self::$plugin, Address::of( $html ) ) ) {
			return;
		}
		// A page only at its one address (`/about/`, AppRouter::address): the other spelling reaches
		// the router, which redirects it. A twin is `/about.md` only, so `/about/.md` is rejected below.
		if ( ! $markdown ) {
			if ( $html !== AppRouter::address( $html ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				return;
			}
			$html = '/' === $html ? '/' : rtrim( $html, '/' );
		}
		if ( '/' !== $html && ( str_ends_with( $html, '/' ) || str_contains( rawurldecode( $html ), '..' ) || str_contains( rawurldecode( $html ), "\0" ) || str_contains( rawurldecode( $html ), '\\' ) ) ) {
			return;
		}
		// Only the spelling the file was written under: `/%61bout` is not `/about`'s URL, and neither
		// are `/a//b` or `/./about`.
		if ( '/' !== $html ) {
			foreach ( explode( '/', substr( $html, 1 ) ) as $segment ) {
				if ( '' === $segment || '.' === $segment || rawurlencode( rawurldecode( $segment ) ) !== $segment ) {
					return;
				}
			}
		}
		$file  = self::files( $html )[ $markdown ? 1 : 0 ];
		$mtime = @filemtime( $file );
		if ( false === $mtime || $mtime + self::MAX_AGE < time() ) {
			return;
		}
		// A plugin that gates the site (a private site, coming soon, a membership wall) says no here,
		// and the request reaches WordPress, where its gate runs as before.
		// Not served at all while the site hides itself from the public (a private or coming-soon
		// site), whatever plugin does the hiding later in the request.
		if ( ! RoutePlan::publicRequest() || ! apply_filters( 'sp_prebuilt_serve', true, $html ) ) {
			return;
		}
		// A file from an earlier generation must not exit before init can schedule the new one.
		if ( false !== has_filter( 'sp_nginx_static_dir' ) && null === self::schedule_state() ) {
			return;
		}
		// One open: the handle's content is tagged, measured and sent, so the ETag names exactly the
		// body even when a rebuild renames a new file into place meanwhile, and the page is streamed,
		// never held whole in memory. Any failure here renders as usual, before a prebuilt header.
		$handle = @fopen( $file, 'rb' );
		if ( false === $handle ) {
			return;
		}
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A failed stat skips the cached response and renders normally.
		$stat = @fstat( $handle );
		$etag = is_array( $stat ) ? \SpacePress\Validator::stream( $handle, (int) $stat['size'] ) : null;
		if ( null === $etag ) {
			fclose( $handle );
			return;
		}
		// Check conditional ETag BEFORE sending public/edge cache headers: WP Cloud edge & Batcache
		// must never store an empty 304 and replay it to visitors without If-None-Match.
		if ( \SpacePress\Validator::matches( $etag ) ) {
			fclose( $handle );
			http_response_code( 304 );
			Cache::send( Cache::PRIVATE );
			header( 'X-SpacePress-Prebuilt: 1' );
			header( 'ETag: ' . $etag );
			exit;
		}
		header( 'X-SpacePress-Prebuilt: 1' );
		if ( $markdown ) {
			header( 'Content-Type: ' . MarkdownTwins::CONTENT_TYPE );
			header( 'X-Content-Type-Options: nosniff' );
			header( 'Link: <' . home_url( AppRouter::address( $html ) ) . '>; rel="canonical"' );
		} else {
			header( 'Content-Type: text/html; charset=' . get_option( 'blog_charset' ) );
			if ( null === self::$plugin || self::$plugin->schema->wordpress_urls() ) {
				header( 'Link: <' . MarkdownTwins::twin( home_url( $html ) ) . '>; rel="alternate"; type="text/markdown"' );
			}
		}
		$signal = null === self::$plugin || self::$plugin->schema->wordpress_urls() ? MarkdownTwins::contentSignal() : '';
		if ( '' !== $signal ) {
			header( 'Content-Signal: ' . $signal );
		}
		// After the filters above, which can ask for no caching.
		[$control] = Cache::policy( 200, true, false );
		Cache::send( $control );
		header( 'ETag: ' . $etag );
		header( 'Content-Length: ' . (string) $stat['size'] );
		if ( ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) !== 'HEAD' ) {
			// PHP 8.5 can allocate the entire file in fpassthru(), exceeding a bounded request's memory.
			while ( ( $chunk = fread( $handle, 65536 ) ) !== false && '' !== $chunk ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.FoundInWhileCondition -- Keep the assignment and its test together.
				echo $chunk;
			}
		}
		fclose( $handle );
		exit;
	}

	/**
	 * The `sp_prebuild` action: render paths (all of this build's when `$paths` is empty) and
	 * write their files. More than BATCH paths continue in another action.
	 *
	 * @param list<string> $paths
	 * @param ?array{scope: string, began: float, after: string} $continuation A full build's next batch: the paths after the
	 *        last one built. All of their names can be more than one action's arguments hold ({@see QUEUED}).
	 */
	public static function build( array $paths = array(), ?array $continuation = null ): void {
		$plugin = self::$plugin;
		if ( null === $plugin || $plugin->unavailable() !== null ) {
			return;
		}
		$all   = array() === $paths || null !== $continuation;
		$after = $continuation['after'] ?? '';
		$began = $continuation['began'] ?? microtime( true );
		$fence = \SpacePress\Wp\NginxStatic::fenceToken();
		// A continuation may run after a deploy, a host generation switch or revocation.
		// Bind every batch to the original build and mirror, including its revocation fence.
		if ( $all ) {
			$scope = hash( 'sha256', self::build_id() . ':' . $fence . ':' . self::mirror_generation() );
			if ( null !== $continuation && ( $scope !== $continuation['scope'] || self::forgotten() >= $began ) ) {
				return;
			}
			$continuation = array(
				'scope' => $scope,
				'began' => $began,
			);
		}
		$listed = array_column( self::list_urls( $plugin )['urls'], 'path' );
		if ( $all ) {
			if ( '' === $after ) {
				self::sweep( self::dir() );
				self::prune( $listed );
			}
			sort( $listed, SORT_STRING );
			$paths = array_values( array_filter( $listed, static fn ( string $path ): bool => strcmp( $path, $after ) > 0 ) );
		} else {
			// A path no longer listed (an unpublished item, a value staticParams dropped) loses
			// its files and is not built again.
			$removed = array();
			foreach ( array_diff( $paths, $listed ) as $gone ) {
				$removed[] = (string) $gone;
				foreach ( self::files( (string) $gone ) as $file ) {
					@unlink( $file );
				}
			}
			if ( array() !== $removed ) {
				\SpacePress\Wp\NginxStatic::purgePaths( $removed );
			}
			$paths = array_values( array_intersect( $paths, $listed ) );
		}
		foreach ( array_slice( $paths, 0, self::BATCH ) as $path ) {
			if ( ! self::render( (string) $path, $fence ) ) {
				// The site can't reach itself: stop, and back off before the whole build runs again.
				$state = self::schedule_state();
				$retry = min( self::MAX_AGE, 2 * (int) ( $state['retry'] ?? 30 ) );
				self::save_schedule( 'failed', $retry );
				return;
			}
		}
		// Queue the next batch only after this one succeeds. Otherwise another runner
		// could publish an unfinished mirror or mark a failed build complete.
		$rest = array_slice( $paths, self::BATCH );
		if ( array() !== $rest ) {
			$args = $all ? array( array(), $continuation + array( 'after' => $paths[ self::BATCH - 1 ] ) ) : array( $rest );
			if ( ! as_enqueue_async_action( self::ACTION, $args, 'spacepress' ) ) {
				self::save_schedule( 'failed', 60 );
			}
			return;
		}
		// Targeted writes already replace pages inside the active build. Only a
		// completed full build can switch the live link and publish the asset pool.
		if ( ! $all || self::forgotten() >= $began ) {
			return;
		}
		if ( '' !== $after ) {
			// A page dropped since the first batch, which nothing announced, keeps no file from before. Listed
			// again, so a page added during this batch keeps its file.
			self::prune( array_column( self::list_urls( $plugin )['urls'], 'path' ) );
		}
		if ( \SpacePress\Wp\NginxStatic::activateBuild( self::build_id(), $fence, $plugin ) ) {
			\SpacePress\Wp\NginxStatic::publishAssetPool( $plugin );
		}
		if ( self::forgotten() < $began ) {
			self::save_schedule( 'built', 60 );
		}
	}

	/**
	 * One path, rendered by loopback and written, or its files removed when it no longer renders.
	 * False when the site couldn't be reached: nothing changed, and the build is tried again.
	 * `sp_prebuild_url` routes the loopback (a container's own address), as `sp_private_probe_url`
	 * does for the private-files probe.
	 */
	private static function render( string $path, int $fence ): bool {
		[$html, $md] = self::files( $path );
		$started     = microtime( true );
		$fetch       = static fn ( string $url, string $signed ) => wp_remote_get(
			(string) apply_filters( 'sp_prebuild_url', $url ),
			array(
				'timeout'     => 30,
				'redirection' => 0,
				'sslverify'   => false,
				'headers'     => array( self::HEADER => self::token( $signed ) ),
				'cookies'     => array(
					new \WP_Http_Cookie(
						array(
							'name'  => self::COOKIE,
							'value' => '1',
						)
					),
				),
			)
		);
		$page        = $fetch( home_url( $path ), self::full( $path ) );
		if ( is_wp_error( $page ) ) {
			error_log( "SpacePress: prebuilding $path failed: " . $page->get_error_message() . '. Route the request with the sp_prebuild_url filter if the site cannot reach its own address' );
			return false;
		}
		$code    = (int) wp_remote_retrieve_response_code( $page );
		$refused = (string) wp_remote_retrieve_header( $page, strtolower( self::REFUSED ) );
		if ( 200 !== $code || '' !== $refused || wp_remote_retrieve_header( $page, 'set-cookie' ) !== '' ) {
			@unlink( $html );
			@unlink( $md );
			\SpacePress\Wp\NginxStatic::purgePaths( array( $path ) );
			if ( self::UNRECORDED === $refused ) {
				error_log( "SpacePress: $path is prebuilt, but the page cache's read index could not record its render (an address longer than the index holds?), so no write would rebuild its file; it renders per request instead" );
			} elseif ( self::ASKED === $refused ) {
				// Marked as changed: a job that rendered the page before this one must not store it. Nothing is
				// queued to rebuild it; the next build asks again.
				self::invalidate( array( self::full( $path ) ) );
				error_log( "SpacePress: $path is prebuilt, but its code asked for no caching; it renders per request instead" );
			} elseif ( self::EXPIRING === $refused ) {
				error_log( "SpacePress: $path is prebuilt, but it shows a private file's link, which stops working after a few minutes; it renders per request instead" );
			} elseif ( self::RULED === $refused ) {
				error_log( "SpacePress: $path is prebuilt, but a rewrite or app/proxy.ts shows visitors something else there; it renders per request instead" );
			} elseif ( '' !== $refused ) {
				error_log( "SpacePress: $path is prebuilt, and its render called $refused; it renders per request instead" );
			}
			return true;
		}
		// Only a response the router rendered for this prerender becomes a file: a shared cache's
		// stored copy carries no echo.
		if ( wp_remote_retrieve_header( $page, 'x-spacepress-prerendered' ) !== '1' ) {
			error_log( "SpacePress: prebuilding $path got an answer the site didn't render for it (a cache in front of the loopback?); route it with sp_prebuild_url" );
			return false;
		}
		// A write that named this path after the render started makes this render old.
		if ( self::stale_since( $path ) >= $started ) {
			return true;
		}
		$twin     = MarkdownTwins::twin( home_url( $path ) );
		$markdown = $fetch( $twin, (string) ( wp_parse_url( $twin, PHP_URL_PATH ) ?? '' ) );
		$body_md  = is_wp_error( $markdown ) ? '' : (string) wp_remote_retrieve_body( $markdown );
		// The twin is written only from an answer rendered for this prerender, as the page is, and only as
		// it was printed: an outer buffer can still ask for no caching or change the body after the
		// runtime's last look at them.
		$twin_ok = ! is_wp_error( $markdown ) && 200 === (int) wp_remote_retrieve_response_code( $markdown )
			&& wp_remote_retrieve_header( $markdown, 'x-spacepress-prerendered' ) === '1'
			&& wp_remote_retrieve_header( $markdown, strtolower( self::REFUSED ) ) === ''
			&& wp_remote_retrieve_header( $markdown, 'cache-control' ) === Cache::MARKED
			&& wp_remote_retrieve_header( $markdown, strtolower( self::DIGEST ) ) === hash( 'sha256', $body_md )
			&& wp_remote_retrieve_header( $markdown, 'set-cookie' ) === '';
		$body_html = (string) wp_remote_retrieve_body( $page );
		if ( ! self::write( $html, $body_html, $path, $started ) ) {
			return true;
		}
		if ( null !== self::$plugin ) {
			\SpacePress\Wp\NginxStatic::writePage( self::$plugin, self::build_id(), $path, $body_html, $html, $fence, $started );
		}
		if ( ! $twin_ok || ! self::write( $md, $body_md, $path, $started ) ) {
			@unlink( $md );
		}
		return true;
	}

	/**
	 * Write by rename, so a reader sees the old file or the new one, never part of one. Nothing is
	 * written when a write named the path, or `forget()` ran, after the render started: that render
	 * is older than it.
	 */
	private static function write( string $file, string $bytes, string $path, float $started ): bool {
		$dir = dirname( $file );
		if ( ! is_dir( $dir ) && ! wp_mkdir_p( $dir ) ) {
			return false;
		}
		$tmp = $file . '.' . bin2hex( random_bytes( 4 ) ) . '.tmp';
		// Hold only the final check and rename under the same lock as withdrawal.
		// The lock lives above the build so forget() cannot remove it.
		$written = file_put_contents( $tmp, $bytes ) === strlen( $bytes ) && \SpacePress\Wp\NginxStatic::withLock(
			self::root(),
			static fn (): bool => self::current( $path, $started ) && rename( $tmp, $file )
		);
		if ( ! $written ) {
			@unlink( $tmp );
		}
		return $written;
	}

	/** @internal Recheck under the private or public publication lock. */
	public static function current( string $path, float $started ): bool {
		return max( self::stale_since( $path ), self::forgotten() ) < $started;
	}

	/** Even when the cache is read-only, try to withdraw existing copies. */
	private static function withdraw( callable $remove ): void {
		$root = self::root();
		if ( ( ! is_dir( $root ) && ! wp_mkdir_p( $root ) ) || false === \SpacePress\Wp\NginxStatic::withLock( $root, $remove ) ) {
			$remove();
		}
	}

	/** Removes the files of paths the build no longer lists. */
	private static function prune( array $listed ): void {
		$dir = self::dir();
		if ( ! is_dir( $dir ) ) {
			return;
		}
		$keep = array();
		foreach ( $listed as $path ) {
			foreach ( self::files( (string) $path, $dir ) as $file ) {
				$keep[ $file ] = true;
			}
		}
		foreach ( new \RecursiveIteratorIterator( new \RecursiveDirectoryIterator( $dir, \FilesystemIterator::SKIP_DOTS ) ) as $f ) {
			if ( $f->isFile() && ! isset( $keep[ $f->getPathname() ] ) ) {
				@unlink( $f->getPathname() );
			}
		}
		\SpacePress\Wp\NginxStatic::pruneBuild( self::build_id(), $listed );
	}

	/** Read past the object cache so a long batch sees writes by other processes. */
	private static function marks(): array {
		$raw   = self::raw_option( self::MARKS );
		$marks = is_string( $raw ) ? maybe_unserialize( $raw ) : null;
		return is_array( $marks ) ? $marks : array();
	}

	private static function stale_since( string $path ): float {
		$marks = self::marks();
		return max( (float) ( $marks[ $path ] ?? 0 ), (float) ( $marks[''] ?? 0 ) );
	}

	/** When `forget()` last ran, as a Unix time; 0 for never. Read from the database, as `staleSince()`. */
	private static function forgotten(): float {
		return (float) self::raw_option( self::FORGOTTEN );
	}

	/** An option's stored value read from the database, past the object cache; null when unset. */
	private static function raw_option( string $name ): mixed {
		global $wpdb;
		return $wpdb->get_var( $wpdb->prepare( "SELECT option_value FROM {$wpdb->options} WHERE option_name = %s", $name ) );
	}

	/** Removes the directories of builds other than `$keep`: files from another build are never served, and are a cache. */
	private static function sweep( ?string $keep ): void {
		$root = self::root();
		foreach ( is_dir( $root ) ? (array) scandir( $root ) : array() as $entry ) {
			$dir = $root . '/' . $entry;
			if ( 1 === preg_match( '/^[0-9a-f]{16}$/', (string) $entry ) && $dir !== $keep && ! is_link( $dir ) && is_dir( $dir ) ) {
				\SpacePress\Wp\NginxStatic::removeTree( $dir );
			}
		}
	}

	/**
	 * After a committed write: the prebuilt paths among the URLs it changed lose their files now (so
	 * they render per request at once) and are rebuilt by a `sp_prebuild` action.
	 *
	 * @param list<string> $paths root-relative paths with their query, as purges name them
	 */
	public static function stale( array $paths, ?callable $purge = null ): void {
		$batch = array();
		try {
			$batch = self::invalidate( $paths );
		} finally {
			try {
				if ( null !== $purge ) {
					$purge( $paths );
				}
			} finally {
				// A pending job can finish during the host purge and lose its new Nginx
				// file. Only reuse jobs still waiting after the purge.
				self::schedule( $batch );
			}
		}
	}

	/** @return list<string> Prebuilt paths to regenerate after the host purge. */
	private static function invalidate( array $paths ): array {
		$plugin = self::$plugin;
		$app    = $plugin?->schema->app();
		if ( ! is_array( $app ) ) {
			return array();
		}
		$base = self::base();
		$hit  = array();
		$all  = in_array( '/*', $paths, true );
		foreach ( $paths as $p ) {
			$path = (string) ( wp_parse_url( $p, PHP_URL_PATH ) ?? '' );
			if ( '' === $path || '' !== (string) ( wp_parse_url( $p, PHP_URL_QUERY ) ?? '' ) || str_ends_with( $path, '.md' ) ) {
				continue;
			}
			if ( '' !== $base && str_starts_with( $path, $base ) ) {
				$path = substr( $path, strlen( $base ) ) ?: '/'; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
			}
			$path  = '/' === $path ? '/' : rtrim( $path, '/' );
			$match = AppRouter::match( $app['routes'], Address::of( $path ), $app['routeIndex'] );
			if ( null !== $match && ( $match['route']['prerender'] ?? false ) ) {
				$hit[ $path ] = true;
			}
		}
		if ( $all || count( $hit ) > self::MARKED ) {
			self::forget();
			return array();
		}
		if ( array() === $hit ) {
			return array();
		}
		$files = array_map( self::files( ... ), array_keys( $hit ) );
		self::withdraw(
			static function () use ( $hit, $files ): void {
				$now   = microtime( true );
				$marks = array_filter( self::marks(), static fn ( float $at ): bool => $at + self::MAX_AGE > $now );
				foreach ( array_keys( $hit ) as $path ) {
					unset( $marks[ $path ] );
					$marks[ $path ] = $now;
				}
				// Remember the newest evicted timestamp. A slow render of an evicted
				// path must still be rejected, even during a large bulk edit.
				if ( count( $marks ) > self::MARKED ) {
					$floor = max( array_slice( $marks, 0, 1 - self::MARKED, true ) );
					$marks = array( '' => $floor ) + array_slice( $marks, 1 - self::MARKED, null, true );
				}
				update_option( self::MARKS, $marks, false );
				foreach ( $files as $pair ) {
					foreach ( $pair as $file ) {
						@unlink( $file );
					}
				}
			}
		);
		// Invalidate the public hardlinks too, even without a host purge callback.
		\SpacePress\Wp\NginxStatic::purgePaths( $paths );

		return array_keys( $hit );
	}

	private static function schedule( array $batch ): void {
		if ( array() === $batch || ! function_exists( 'as_enqueue_async_action' ) ) {
			return;
		}
		sort( $batch, SORT_STRING );
		foreach ( array_chunk( $batch, self::QUEUED ) as $paths ) {
			self::schedule_paths( $paths );
		}
	}

	/** @param list<string> $batch at most QUEUED paths, sorted */
	private static function schedule_paths( array $batch ): void {
		// A pending batch will read the latest data. A running one may already have
		// rendered an older value, so it must not suppress the next rebuild.
		$args    = array( $batch );
		$pending = as_get_scheduled_actions(
			array(
				'hook'     => self::ACTION,
				'args'     => $args,
				'group'    => 'spacepress',
				'status'   => \ActionScheduler_Store::STATUS_PENDING,
				'per_page' => 1,
				'orderby'  => 'none',
			)
		);
		// The store may use a case-insensitive collation for its arguments.
		foreach ( $pending as $action ) {
			if ( $action->get_args() === $args ) {
				return;
			}
		}
		as_enqueue_async_action( self::ACTION, $args, 'spacepress' );
	}
}
