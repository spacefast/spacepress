<?php

declare(strict_types=1);

namespace SpacePress\Render;

use SpacePress\HttpError;
use SpacePress\Js;
use SpacePress\Seam;
use SpacePress\Viewer;
use SpacePress\Wp\AppRouter;
use SpacePress\Wp\KindUrls;
use SpacePress\Wp\MarkdownTwins;
use SpacePress\Wp\Plugin;
use SpacePress\Wp\PublicFiles;
use SpacePress\Wp\WpFiles;

final class Prebuilt {

	public const HEADER  = 'X-SpacePress-Prerender';
	public const REFUSED = 'X-SpacePress-Prerender-Refused';
	public const UNRECORDED = 'unrecorded';
	public const ACTION     = 'sp_prebuild';
	public const ROUTE      = 'prerender';
	public const BATCH = 50;
	public const MAX_AGE = 3600;
	public const TOKEN_TTL = 3600;
	/**
	 * The cookie the loopback sends: Batcache and edge caches skip any request with a `wordpress_`
	 * cookie, so a prerender always reaches PHP and is never answered from a stored copy.
	 */
	public const COOKIE = 'wordpress_sp_prerender';
	private const MARKS = 'sp_prebuilt_stale';
	private const FORGOTTEN = 'sp_prebuilt_forgotten';

	private static ?Plugin $plugin = null;
	private static ?string $refused = null;

	public static function register(): void {
		\SpacePress\Extensions::route( self::ROUTE, self::route( ... ) );
	}

	public static function boot( Plugin $plugin ): void {
		$app = $plugin->schema->app();
		if ( ! is_array( $app ) || ! $app['hasPrebuilt'] || \SpacePress\Wp\Runtime::inspecting() ) {
			return;
		}
		self::$plugin = $plugin;
		if ( self::prerendering() ) {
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
		add_action( self::ACTION, self::build( ... ), 10, 1 );
		add_action(
			'init',
			static function (): void {
				if ( self::$plugin?->unavailable() !== null || ! function_exists( 'as_enqueue_async_action' ) ) {
					return;
				}
				$state = get_option( self::option() );
				$due = ! is_array( $state ) || ( 'built' === $state['state'] && $state['at'] + (int) ( self::MAX_AGE * 3 / 4 ) <= time() )
				|| ( 'failed' === $state['state'] && $state['at'] + $state['retry'] <= time() )
				|| ( 'scheduled' === $state['state'] && $state['at'] + self::MAX_AGE <= time() );
				if ( $due && ! as_has_scheduled_action( self::ACTION, array( array() ), 'spacepress' ) ) {
					update_option(
						self::option(),
						array(
							'state' => 'scheduled',
							'at'    => time(),
							'retry' => (int) ( $state['retry'] ?? 60 ),
						),
						false
					);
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

	public static function forget(): void {
		if ( null === self::$plugin ) {
			return;
		}
		update_option( self::FORGOTTEN, microtime( true ), false );
		if ( is_dir( self::dir() ) ) {
			self::remove( self::dir() );
		}
		delete_option( self::option() );
	}

	public static function active(): bool {
		return null !== self::$plugin && ! self::prerendering() && ( ( self::$plugin->schema->app()['output'] ?? 'server' ) === 'server' );
	}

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

	private static function option(): string {
		return 'sp_prebuilt_' . substr( self::build_id(), 0, 16 );
	}

	private const COMPILED_FILES = array( 'schema.php', 'functions.php', 'content.php' );

	private static function build_id(): string {
		static $id = null;
		if ( null !== $id || null === self::$plugin ) {
			return (string) $id;
		}
		$manifest = self::$plugin->mountedManifest();
		$trees    = null === $manifest ? null : array(
			'app'     => $manifest['app'],
			'runtime' => $manifest['runtime'],
		);
		$key      = array(
			$trees ?? ( defined( 'SP_RUNTIME_HASH' ) ? SP_RUNTIME_HASH : '' ),
			get_bloginfo( 'version' ),
			get_option( 'stylesheet' ),
			get_option( 'active_plugins' ),
			get_site_option( 'active_sitewide_plugins' ),
			wp_get_mu_plugins(),
		);
		$map_hash = '-';
		if ( null === $trees ) {
			$root = self::$plugin->dir . '/sp/app/';
			foreach ( self::COMPILED_FILES as $file ) {
				$key[] = array( @filesize( $root . $file ), @filemtime( $root . $file ) );
			}
			$map_hash = PublicFiles::manifestHash( self::$plugin ) ?? '-';
			$key[]    = $map_hash;
		}
		$key    = md5( (string) wp_json_encode( $key ) );
		$stored = get_option( 'sp_prebuilt_id' );
		if ( is_array( $stored ) && ( $stored['key'] ?? null ) === $key && is_string( $stored['id'] ?? null ) ) {
			return $id = $stored['id']; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		}
		$id = self::compute_id( $trees, $map_hash );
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

	private static function compute_id( ?array $trees, string $map_hash ): string {
		$hash = hash_init( 'sha256' );
		if ( null !== $trees ) {
			hash_update( $hash, 'app:' . $trees['app'] . "\nruntime:" . $trees['runtime'] . "\n" );
		} else {
			foreach ( self::COMPILED_FILES as $file ) {
				$path = self::$plugin->dir . '/sp/app/' . $file;
				hash_update( $hash, $file . ':' . ( is_file( $path ) ? (string) hash_file( 'sha256', $path ) : '-' ) . "\n" );
			}
			hash_update( $hash, 'public-files:' . $map_hash . "\n" );
			hash_update( $hash, 'runtime:' . ( defined( 'SP_RUNTIME_HASH' ) ? SP_RUNTIME_HASH : \SpacePress\Wp\Runtime::VERSION ) . "\n" );
		}
		hash_update( $hash, 'wp:' . get_bloginfo( 'version' ) . ':' . get_option( 'stylesheet' ) . ':' . (string) wp_get_theme()->get( 'Version' ) . "\n" );
		$plugins = array( ...(array) get_option( 'active_plugins', array() ), ...array_keys( (array) get_site_option( 'active_sitewide_plugins', array() ) ) );
		$plugins = array_values( array_unique( $plugins ) );
		sort( $plugins );
		foreach ( wp_get_mu_plugins() as $mu ) {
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

	public static function token( string $path, ?int $expires = null ): string {
		$expires ??= time() + self::TOKEN_TTL;
		return $expires . '.' . hash_hmac( 'sha256', 'spacepress-prerender:' . $expires . ':' . $path, WpFiles::ensureSecret() );
	}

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
		$path          = (string) ( parse_url( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), PHP_URL_PATH ) ?? '/' );
		return $answer = hash_equals( self::token( $path, $expires ), $given ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
	}

	public static function viewerCall( string $function ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.functionFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		if ( self::prerendering() ) {
			self::refuse( $function );
		}
	}

	public static function unrecorded(): void {
		if ( self::prerendering() && ( ( self::$plugin?->schema->app()['output'] ?? 'server' ) === 'server' ) ) {
			self::refuse( self::UNRECORDED );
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

	public static function urls( Plugin $plugin ): array {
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
			$fn = $app['files'][ $route['page'] ]['staticParams'] ?? null;
			if ( ! is_string( $fn ) ) {
				continue;
			}
			$callable = '\\SpacePressApp\\' . $fn;
			$list     = Seam::asViewer( $anonymous, static fn () => Seam::toPhp( \SpacePress\JsJobs::await( $callable( new \SpacePress\JsObject() ) ) ) );
			foreach ( is_array( $list ) ? $list : array() as $i => $params ) {
				$urls[] = array(
					'path'  => self::fill( $pattern, is_array( $params ) ? $params : array(), (string) $route['page'], $i ),
					'route' => (string) $route['id'],
				);
			}
		}
		$seen = array();
		$urls = array_values(
			array_filter(
				$urls,
				static function ( array $u ) use ( &$seen, $plugin ): bool {
					if ( isset( $seen[ $u['path'] ] ) || \SpacePress\Commerce\Module::privatePath( $plugin, $u['path'] ) ) {
						return false;
					}
					return $seen[ $u['path'] ] = true; // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
				}
			)
		);
		return array(
			'urls'      => $urls,
			'redirects' => $redirects,
			'build'     => $plugin->buildHash(),
			'app'       => self::appHash( $plugin ),
		);
	}

	public static function appHash( Plugin $plugin ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$root  = $plugin->dir . '/sp/app';
		$files = array();
		foreach ( new \RecursiveIteratorIterator( new \RecursiveDirectoryIterator( $root, \FilesystemIterator::SKIP_DOTS ) ) as $f ) {
			$file = substr( $f->getPathname(), strlen( $root ) + 1 );
			if ( $f->isFile() && ! str_starts_with( $file, 'migrations/' ) ) {
				$files[] = $file;
			}
		}
		sort( $files, SORT_STRING );
		$hash = hash_init( 'sha256' );
		foreach ( $files as $file ) {
			hash_update( $hash, $file . "\0" . (string) file_get_contents( "$root/$file" ) . "\0" );
		}
		return hash_final( $hash );
	}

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
			_prime_post_caches( array_map( static fn ( array $row ): int => (int) $row[ $pk ], $rows ), false, true );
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
		$answer['actions'] = array_map( static fn ( array $a ): bool => ( $a['access'] ?? null ) === array( 'role' => 'anyone' ), $plugin->schema->actions() );
		return array( 200, $answer );
	}

	private static function full( string $path ): string {
		$base = rtrim( (string) ( wp_parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '/' ), '/' );
		return $base . ( '/' === $path ? '/' : $path );
	}

	public static function dir(): string {
		$root = (string) apply_filters( 'sp_prebuilt_dir', WP_CONTENT_DIR . '/cache/spacepress-prebuilt' );
		return $root . ( is_multisite() ? '/sites/' . get_current_blog_id() : '' ) . '/' . substr( self::build_id(), 0, 16 );
	}

	private static function files( string $path ): array {
		$stem = '/' === $path ? 'index' : implode( '/', array_map( static fn ( string $s ): string => rawurlencode( rawurldecode( $s ) ), explode( '/', trim( $path, '/' ) ) ) );
		return array( self::dir() . '/' . $stem . '.html', self::dir() . '/' . $stem . '.md' );
	}

	public static function serve(): void {
		$request = Cache::untracked( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), array() );
		if ( ! in_array( $_SERVER['REQUEST_METHOD'] ?? 'GET', array( 'GET', 'HEAD' ), true ) || str_contains( $request, '?' ) || is_admin() ) {
			return;
		}
		if ( str_contains( strtolower( (string) ( $_SERVER['HTTP_ACCEPT'] ?? '' ) ), 'text/markdown' ) ) {
			return;
		}
		if ( Cache::viewerCookie() || ! Cache::shareable( $request, array() ) ) {
			return;
		}
		$uri  = (string) ( wp_parse_url( $request, PHP_URL_PATH ) ?? '/' );
		$base = rtrim( (string) ( wp_parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '/' ), '/' );
		if ( '' !== $base && $uri !== $base && ! str_starts_with( $uri, $base . '/' ) ) {
			return;
		}
		$path = substr( $uri, strlen( $base ) ) ?: '/'; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		if ( '/index' === $path || '/index/' === $path ) {
			return;
		}
		if ( '/.md' === $path ) {
			return;
		}
		$markdown = str_ends_with( $path, '.md' );
		$html     = $markdown ? ( substr( $path, 0, -3 ) === '/index' ? '/' : substr( $path, 0, -3 ) ) : $path;
		if ( null !== self::$plugin && \SpacePress\Commerce\Module::privatePath( self::$plugin, $html ) ) {
			return;
		}
		if ( ! $markdown ) {
			if ( $html !== AppRouter::address( $html ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				return;
			}
			$html = '/' === $html ? '/' : rtrim( $html, '/' );
		}
		if ( '/' !== $html && ( str_ends_with( $html, '/' ) || str_contains( rawurldecode( $html ), '..' ) || str_contains( rawurldecode( $html ), "\0" ) || str_contains( rawurldecode( $html ), '\\' ) ) ) {
			return;
		}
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
		if ( ! RoutePlan::publicRequest() || ! apply_filters( 'sp_prebuilt_serve', true, $html ) ) {
			return;
		}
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
		[$control] = Cache::policy( 200, true, false );
		Cache::send( $control );
		header( 'X-SpacePress-Prebuilt: 1' );
		if ( $markdown ) {
			header( 'Content-Type: ' . MarkdownTwins::CONTENT_TYPE );
			header( 'X-Content-Type-Options: nosniff' );
			header( 'Link: <' . home_url( AppRouter::address( $html ) ) . '>; rel="canonical"' );
		} else {
			header( 'Content-Type: text/html; charset=' . get_option( 'blog_charset' ) );
			header( 'Link: <' . MarkdownTwins::twin( home_url( $html ) ) . '>; rel="alternate"; type="text/markdown"' );
		}
		$signal = MarkdownTwins::contentSignal();
		if ( '' !== $signal ) {
			header( 'Content-Signal: ' . $signal );
		}
		header( 'ETag: ' . $etag );
		if ( \SpacePress\Validator::matches( $etag ) ) {
			fclose( $handle );
			http_response_code( 304 );
			exit;
		}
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

	public static function build( array $paths = array() ): void {
		$plugin = self::$plugin;
		if ( null === $plugin || $plugin->unavailable() !== null ) {
			return;
		}
		$all    = array() === $paths;
		$began  = microtime( true );
		$listed = array_column( self::urls( $plugin )['urls'], 'path' );
		if ( $all ) {
			self::sweep();
			self::prune( $listed );
			$paths = $listed;
		} else {
			foreach ( array_diff( $paths, $listed ) as $gone ) {
				foreach ( self::files( (string) $gone ) as $file ) {
					@unlink( $file );
				}
			}
			$paths = array_values( array_intersect( $paths, $listed ) );
		}
		$rest = array_slice( $paths, self::BATCH );
		if ( array() !== $rest ) {
			as_enqueue_async_action( self::ACTION, array( $rest ), 'spacepress' );
		}
		foreach ( array_slice( $paths, 0, self::BATCH ) as $path ) {
			if ( ! self::render( (string) $path ) ) {
				$state = get_option( self::option() );
				$retry = min( self::MAX_AGE, 2 * (int) ( is_array( $state ) ? ( $state['retry'] ?? 30 ) : 30 ) );
				update_option(
					self::option(),
					array(
						'state' => 'failed',
						'at'    => time(),
						'retry' => $retry,
					),
					false
				);
				return;
			}
		}
		if ( $all && self::forgotten() < $began ) {
			update_option(
				self::option(),
				array(
					'state' => 'built',
					'at'    => time(),
					'retry' => 60,
				),
				false
			);
		}
	}

	private static function render( string $path ): bool {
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
		$refused = is_wp_error( $page ) ? '' : (string) wp_remote_retrieve_header( $page, strtolower( self::REFUSED ) );
		if ( 200 !== $code || '' !== $refused || wp_remote_retrieve_header( $page, 'set-cookie' ) !== '' ) {
			@unlink( $html );
			@unlink( $md );
			if ( self::UNRECORDED === $refused ) {
				error_log( "SpacePress: $path is prebuilt, but the page cache's read index could not record its render (an address longer than the index holds?), so no write would rebuild its file; it renders per request instead" );
			} elseif ( '' !== $refused ) {
				error_log( "SpacePress: $path is prebuilt, and its render called $refused; it renders per request instead" );
			}
			return true;
		}
		if ( wp_remote_retrieve_header( $page, 'x-spacepress-prerendered' ) !== '1' ) {
			error_log( "SpacePress: prebuilding $path got an answer the site didn't render for it (a cache in front of the loopback?); route it with sp_prebuild_url" );
			return false;
		}
		if ( self::stale_since( $path ) >= $started ) {
			return true;
		}
		$twin     = MarkdownTwins::twin( home_url( $path ) );
		$markdown = $fetch( $twin, (string) ( wp_parse_url( $twin, PHP_URL_PATH ) ?? '' ) );
		$twin_ok = ! is_wp_error( $markdown ) && 200 === (int) wp_remote_retrieve_response_code( $markdown )
			&& wp_remote_retrieve_header( $markdown, 'x-spacepress-prerendered' ) === '1'
			&& wp_remote_retrieve_header( $markdown, strtolower( self::REFUSED ) ) === ''
			&& wp_remote_retrieve_header( $markdown, 'set-cookie' ) === '';
		if ( ! self::write( $html, (string) wp_remote_retrieve_body( $page ), $path, $started ) ) {
			return true;
		}
		if ( ! $twin_ok || ! self::write( $md, (string) wp_remote_retrieve_body( $markdown ), $path, $started ) ) {
			@unlink( $md );
		}
		return true;
	}

	private static function write( string $file, string $bytes, string $path, float $started ): bool {
		$dir = dirname( $file );
		if ( ! is_dir( $dir ) && ! wp_mkdir_p( $dir ) ) {
			return false;
		}
		$tmp = $file . '.' . bin2hex( random_bytes( 4 ) ) . '.tmp';
		if ( file_put_contents( $tmp, $bytes ) !== strlen( $bytes ) || max( self::stale_since( $path ), self::forgotten() ) >= $started ) {
			@unlink( $tmp );
			return false;
		}
		return rename( $tmp, $file );
	}

	private static function prune( array $listed ): void {
		$dir = self::dir();
		if ( ! is_dir( $dir ) ) {
			return;
		}
		$keep = array();
		foreach ( $listed as $path ) {
			foreach ( self::files( (string) $path ) as $file ) {
				$keep[ $file ] = true;
			}
		}
		foreach ( new \RecursiveIteratorIterator( new \RecursiveDirectoryIterator( $dir, \FilesystemIterator::SKIP_DOTS ) ) as $f ) {
			if ( $f->isFile() && ! isset( $keep[ $f->getPathname() ] ) ) {
				@unlink( $f->getPathname() );
			}
		}
	}

	private static function stale_since( string $path ): float {
		global $wpdb;
		$raw   = $wpdb->get_var( $wpdb->prepare( "SELECT option_value FROM {$wpdb->options} WHERE option_name = %s", self::MARKS ) );
		$marks = is_string( $raw ) ? maybe_unserialize( $raw ) : null;
		return is_array( $marks ) ? (float) ( $marks[ $path ] ?? 0 ) : 0.0;
	}

	private static function forgotten(): float {
		global $wpdb;
		return (float) $wpdb->get_var( $wpdb->prepare( "SELECT option_value FROM {$wpdb->options} WHERE option_name = %s", self::FORGOTTEN ) );
	}

	private static function sweep(): void {
		$root = dirname( self::dir() );
		foreach ( is_dir( $root ) ? (array) scandir( $root ) : array() as $entry ) {
			if ( '.' !== $entry && '..' !== $entry && preg_match( '/^[0-9a-f]{16}$/', (string) $entry ) === 1 && $root . '/' . $entry !== self::dir() ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				self::remove( $root . '/' . $entry );
			}
		}
	}

	private static function remove( string $dir ): void {
		foreach ( new \RecursiveIteratorIterator( new \RecursiveDirectoryIterator( $dir, \FilesystemIterator::SKIP_DOTS ), \RecursiveIteratorIterator::CHILD_FIRST ) as $f ) {
			$f->isDir() ? @rmdir( $f->getPathname() ) : @unlink( $f->getPathname() );
		}
		@rmdir( $dir );
	}

	public static function stale( array $paths ): void {
		$plugin = self::$plugin;
		$app    = $plugin?->schema->app();
		if ( ! is_array( $app ) ) {
			return;
		}
		$base = rtrim( (string) ( wp_parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '/' ), '/' );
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
			$match = AppRouter::match( $app['routes'], $path, $app['routeIndex'] );
			if ( null !== $match && ( $match['route']['prerender'] ?? false ) ) {
				$hit[ $path ] = true;
			}
		}
		if ( $all ) {
			self::forget();
			return;
		}
		$marks = get_option( self::MARKS );
		$marks = is_array( $marks ) ? array_filter( $marks, static fn ( float $at ): bool => $at + self::MAX_AGE > microtime( true ) ) : array();
		foreach ( array_keys( $hit ) as $path ) {
			foreach ( self::files( $path ) as $file ) {
				@unlink( $file );
			}
			$marks[ $path ] = microtime( true );
		}
		if ( array() !== $hit ) {
			update_option( self::MARKS, array_slice( $marks, -500, null, true ), false );
		}
		if ( array() !== $hit && function_exists( 'as_enqueue_async_action' ) ) {
			as_enqueue_async_action( self::ACTION, array( array_keys( $hit ) ), 'spacepress' );
		}
	}
}
