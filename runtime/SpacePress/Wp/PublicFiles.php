<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Media\VerifiedDownload;
use SpacePress\Validator;

/**
 * The project's `public/` folder, stored under `wp-content/` and symlinked into the document root
 * (`sp_public_root`, default `ABSPATH`, skipped on multisite or read-only roots) so the web server
 * serves direct root requests (e.g. `/favicon.ico`, `/logo.svg`, `/files/blog.json`) straight off
 * disk without booting PHP:
 * - Static assets imported from TSX/TS or referenced by relative CSS `url(...)` live under
 *   `wp-content/.../sp/app/assets/<stem>-<hash>.<ext>` (immutable, 1-year cache).
 * - `public/` holds untouched root-URL files symlinked into the document root pointing into
 *   `wp-content/`. `metadata.scripts` appends `?spv=<hash>` from `sp/app/public-files.json`.
 * - PHP answers on `do_parse_request` for what is not linked: `/.well-known/*` (so it works even on
 *   hosts with a read-only document root), a child whose parent directory shadows an app
 *   route, the top-level `index.html` at `/index.html` (never linked, so `/` stays WordPress's
 *   home page under the web server's DirectoryIndex), and shipped files under generated frontend
 *   asset directories (`spacepress-assets/`, `spacepress-styles/`, `typedpress-styles/`) kept out
 *   of document-root symlinks so cached HTML or saved links to older root URLs still resolve.
 * - An app whose rules can keep a visitor from a file (`app/proxy.ts`, say) has only what pages load in
 *   `public/`. Every other file is in `sp/app/files/` as PHP that prints nothing, and is sent from here alone,
 *   at its own address, once the rules have let the request through ({@see private_files()}).
 */
final class PublicFiles {

	public const MANIFEST        = 'sp/app/public-files.json';
	public const IMMUTABLE_MAP   = 'sp/app/public-immutable.php';
	public const PRIVATE_MAP     = 'sp/app/private-files.php';
	public const SYMLINKS_OPTION = 'sp_public_symlinks';

	/** What a private file starts with (src/app_plugin.rs `PRIVATE_HEAD`). PHP reads nothing after it. */
	private const PRIVATE_HEAD = '<?php __halt_compiler();';

	/** `public/` directories holding generated frontend bundles (served from `wp-content/`, kept out of root symlinks). */
	private const GENERATED_ASSET_DIRS = array( 'spacepress-assets/', 'spacepress-styles/', 'spacepress-islands/', 'typedpress-styles/' );

	/** By extension, before WordPress's own list; anything else is `application/octet-stream`. */
	private const TYPES = array(
		'html'        => 'text/html; charset=utf-8',
		'htm'         => 'text/html; charset=utf-8',
		'css'         => 'text/css; charset=utf-8',
		'js'          => 'text/javascript; charset=utf-8',
		'mjs'         => 'text/javascript; charset=utf-8',
		'json'        => 'application/json',
		'map'         => 'application/json',
		'webmanifest' => 'application/manifest+json',
		'txt'         => 'text/plain; charset=utf-8',
		'md'          => 'text/markdown; charset=utf-8',
		'xml'         => 'application/xml',
		'csv'         => 'text/csv; charset=utf-8',
		'svg'         => 'image/svg+xml',
		'png'         => 'image/png',
		'jpg'         => 'image/jpeg',
		'jpeg'        => 'image/jpeg',
		'gif'         => 'image/gif',
		'webp'        => 'image/webp',
		'avif'        => 'image/avif',
		'ico'         => 'image/x-icon',
		'woff'        => 'font/woff',
		'woff2'       => 'font/woff2',
		'ttf'         => 'font/ttf',
		'otf'         => 'font/otf',
		'wasm'        => 'application/wasm',
		'pdf'         => 'application/pdf',
		'zip'         => 'application/zip',
		'gz'          => 'application/gzip',
		'm4a'         => 'audio/mp4',
		'opus'        => 'audio/ogg',
		'glb'         => 'model/gltf-binary',
		'gltf'        => 'model/gltf+json',
		'epub'        => 'application/epub+zip',
	);

	/** `/.well-known/` names WordPress plugins and hosts answer: SpacePress Identity's discovery, the host's. */
	private const WELL_KNOWN = array( 'openid-configuration', 'oauth-authorization-server', 'jwks.json', 'spacefast-runtime', 'stattic-runtime' );

	/** Never served or linked, whatever their place in `public/`: code WordPress would run, and server config. */
	private const REFUSED = array( 'php', 'phtml', 'phar', 'php3', 'php4', 'php5', 'php7', 'php8', 'phps', 'htaccess', 'htpasswd', 'ini', 'user.ini' );

	public static function register( Plugin $plugin ): void {
		$php_bundle     = self::php_bundle( $plugin->dir );
		$has_well_known = null !== $php_bundle ? (bool) ( $php_bundle['hasWellKnown'] ?? false ) : is_dir( $plugin->dir . '/public/.well-known' );
		if ( $has_well_known || self::manifest( $plugin ) !== array() || self::private_files( $plugin ) !== array() ) {
			// After the facade (0) and the app router's handlers (0), before the Markdown twins (1):
			// serves `/.well-known/*`, `/index.html`, legacy root generated asset URLs, and any
			// `public/` child whose parent directory would shadow a literal app route.
			add_filter(
				'do_parse_request',
				static function ( bool $parse ) use ( $plugin ): bool {
					if ( $parse ) {
						self::serve_fallback( $plugin );
					}

					return $parse;
				},
				0
			);
		}
		// Sync root symlinks whenever the public manifest, source, root, routes, or policy change.
		// Only live builds (never unactivated managed candidates or inspect runs) sync on `init`.
		if ( ! Runtime::inspecting() ) {
			add_action(
				'init',
				static function () use ( $plugin ): void {
					if ( self::is_live_build() ) {
						self::maybe_sync_symlinks( $plugin );
					}
				},
				1
			);
		}
	}

	/**
	 * Takes the document root's links to files that only PHP may send now, before a rule can answer the request: a
	 * proxy that lets nobody in would keep `init` from ever running.
	 */
	public static function close( Plugin $plugin ): void {
		if ( null !== $plugin->schema->guarded() && self::is_live_build() ) {
			self::maybe_sync_symlinks( $plugin );
			add_filter( 'site_status_tests', array( self::class, 'site_status_tests' ) );
		}
	}

	/** @param array<string, array<string, mixed>> $tests */
	public static function site_status_tests( array $tests ): array {
		$tests['direct']['spacepress_public_files'] = array(
			'label' => 'Files behind the app\'s rules',
			'test'  => array( self::class, 'site_status' ),
		);
		return $tests;
	}

	/** Site Health: files that visitors reach past the app's rules, or that this copy of the plugin lacks. */
	public static function site_status(): array {
		$plugin  = Plugin::required();
		$left    = self::left_behind( $plugin );
		$lacking = ! is_file( $plugin->dir . '/' . self::PRIVATE_MAP );
		$text    = match ( true ) {
			array() !== $left => self::left_text( $plugin, $left ),
			$lacking => self::ZIP_TEXT,
			default => 'Files that pages don\'t load are sent only after the app\'s rules have run.',
		};
		return array(
			'label'       => array() !== $left ? 'Old files are open to everyone' : ( $lacking ? 'Files of the app are missing' : 'The app\'s files are behind its rules' ),
			'status'      => array() !== $left ? 'critical' : ( $lacking ? 'recommended' : 'good' ),
			'badge'       => array(
				'label' => 'SpacePress',
				'color' => 'blue',
			),
			'description' => '<p>' . esc_html( $text ) . '</p>',
			'actions'     => '',
			'test'        => 'spacepress_public_files',
		);
	}

	private const ZIP_TEXT = 'This copy of the app plugin lacks the files that only PHP sends, such as PDFs. Its ZIP leaves them out. Copy the plugin\'s folder from the build instead.';

	/** @param list<string> $left */
	private static function left_text( Plugin $plugin, array $left ): string {
		return sprintf( '%d files in %s are from an earlier build, and the web server sends them without the app\'s rules: %s. Replace the plugin\'s folder with the one from the build instead of copying over it.', count( $left ), basename( $plugin->dir ) . '/public', implode( ', ', array_slice( $left, 0, 20 ) ) . ( count( $left ) > 20 ? ', …' : '' ) );
	}

	/**
	 * Files in a loose plugin folder's `public/` that no build with rules puts there. They are the site owner's to
	 * remove, since nothing tells ours from one they added.
	 *
	 * @return list<string>
	 */
	private static function left_behind( Plugin $plugin ): array {
		$open = $plugin->schema->guarded();
		$top  = $plugin->dir . '/public';
		if ( null === $open || Runtime::managed() || ! is_dir( $top ) ) {
			return array();
		}
		$left = array();
		foreach ( new \RecursiveIteratorIterator( new \RecursiveDirectoryIterator( $top, \FilesystemIterator::SKIP_DOTS ) ) as $file ) {
			$rel  = strtr( substr( $file->getPathname(), strlen( $top ) + 1 ), '\\', '/' );
			$type = strtolower( $file->getExtension() );
			if ( '.htaccess' !== $file->getFilename() && ! in_array( $type, $open, true ) && ! ( 'wasm' === $type && self::is_generated_asset_path( $rel ) ) ) {
				$left[] = $rel;
			}
		}
		sort( $left );
		return $left;
	}

	/** Whether the currently loaded build is live (not an inspect run or an unactivated managed candidate). */
	private static function is_live_build(): bool {
		if ( Runtime::inspecting() ) {
			return false;
		}
		if ( ! Runtime::managed() ) {
			return true;
		}
		if ( class_exists( \SpacePressPlugin\Mount::class, false ) ) {
			$mounted = \SpacePressPlugin\Mount::mounted();
			if ( is_array( $mounted ) ) {
				return ( $mounted['mode'] ?? null ) === 'live';
			}
		}
		$loaded = class_exists( \SpacePress\Loader\Loader::class, false ) ? \SpacePress\Loader\Loader::loaded() : null;
		if ( is_array( $loaded ) && is_string( $loaded['root'] ?? null ) && is_string( $loaded['build'] ?? null ) ) {
			return is_file( $loaded['root'] . '/ready/' . $loaded['build'] . '.json' );
		}

		return false;
	}

	/** @return array<string, string> relative path below `public/` => 12-hex content version */
	public static function manifest( Plugin $plugin ): array {
		return self::manifest_for_dir( $plugin->dir );
	}

	/** @return ?array{hash?: string, hasWellKnown?: bool, files?: array<string, string>} */
	private static function php_bundle( string $dir ): ?array {
		if ( ! Runtime::managed() ) {
			return null;
		}
		static $bundles = array();
		if ( ! array_key_exists( $dir, $bundles ) ) {
			$file            = $dir . '/sp/app/public-files.php';
			$loaded          = is_file( $file ) ? ( require $file ) : null;
			$bundles[ $dir ] = is_array( $loaded ) ? $loaded : null;
		}
		return $bundles[ $dir ];
	}

	/** @return array<string, string> */
	private static function manifest_for_dir( string $dir ): array {
		$bundle = self::php_bundle( $dir );
		if ( null !== $bundle && is_array( $bundle['files'] ?? null ) ) {
			return $bundle['files'];
		}
		static $parsed = array();
		if ( ! isset( $parsed[ $dir ] ) ) {
			$raw            = self::manifest_raw( $dir );
			$map            = '' === $raw ? null : json_decode( $raw, true );
			$parsed[ $dir ] = is_array( $map ) ? array_filter( $map, static fn ( $v, $k ): bool => is_string( $k ) && is_string( $v ), ARRAY_FILTER_USE_BOTH ) : array();
		}

		return $parsed[ $dir ];
	}

	/**
	 * The `public/` files a rule may keep from a visitor: the path below `public/` => the SHA-256 that names the
	 * file in `sp/app/files/`, and its size. Never listed in anything a web server sends.
	 *
	 * @return array<string, array{string, int}>
	 */
	private static function private_files( Plugin $plugin ): array {
		static $maps = array();
		$dir         = $plugin->dir;
		if ( ! isset( $maps[ $dir ] ) ) {
			$file         = $dir . '/' . self::PRIVATE_MAP;
			$maps[ $dir ] = is_file( $file ) ? require $file : array();
		}

		return $maps[ $dir ];
	}

	/** The text of a file in `public/`, for code that reads it on the server. */
	public static function read( Plugin $plugin, string $rel ): ?string {
		$private = self::private_files( $plugin )[ $rel ] ?? null;
		$file    = null === $private ? $plugin->dir . '/public/' . $rel : self::private_path( $plugin, $private[0] );
		$text    = is_file( $file ) ? file_get_contents( $file, false, null, null === $private ? 0 : strlen( self::PRIVATE_HEAD ) ) : false;

		return false === $text ? null : $text;
	}

	private static function private_path( Plugin $plugin, string $name ): string {
		return $plugin->dir . "/sp/app/files/$name.php";
	}

	public static function manifestHash( Plugin $plugin ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$bundle = self::php_bundle( $plugin->dir );
		if ( null !== $bundle && is_string( $bundle['hash'] ?? null ) && '' !== $bundle['hash'] ) {
			return $bundle['hash'];
		}
		$raw = self::manifest_raw( $plugin->dir );

		return '' === $raw ? null : hash( 'sha256', $raw );
	}

	private static function manifest_raw( string $dir ): string {
		static $maps = array();
		if ( ! isset( $maps[ $dir ] ) ) {
			// Read as data: a loose deploy that preserves mtime must not leave old opcodes in use.
			$file         = $dir . '/' . self::MANIFEST;
			$maps[ $dir ] = is_file( $file ) ? (string) @file_get_contents( $file ) : '';
		}

		return $maps[ $dir ];
	}

	/**
	 * Direct `wp-content/` URL for a file in `public/` (preserving any query string or
	 * fragment), or null when `$src` does not name a shipped `public/` file.
	 */
	public static function url( Plugin $plugin, string $src ): ?string {
		$file = self::shipped( $plugin, $src );

		return null === $file ? null : $plugin->url( 'public/' . $file['encoded'] ) . $file['suffix'];
	}

	/**
	 * A picture in `public/`, by its root-relative URL: its pixel size as displayed, kept in the object
	 * cache per content version. Null for anything else, an SVG included.
	 *
	 * @return ?array{width: int, height: int}
	 */
	public static function image_size( Plugin $plugin, string $src ): ?array {
		$file = self::shipped( $plugin, $src );
		$dir  = null === $file ? null : self::publicDir( $plugin );
		if ( null === $dir || preg_match( '/\.(?:avif|gif|jpe?g|png|webp)\z/i', $file['rel'] ) !== 1 ) {
			return null;
		}
		$key  = 'sp_public_image:' . md5( $file['rel'] . ':' . $file['version'] );
		$size = wp_cache_get( $key, 'spacepress' );
		if ( ! is_array( $size ) ) {
			$path = $dir . '/' . $file['rel'];
			if ( ! is_file( $path ) ) {
				return null; // A build still being copied has it soon.
			}
			$read = wp_getimagesize( $path );
			$size = is_array( $read ) && $read[0] > 0 && $read[1] > 0 ? array(
				'width'  => $read[0],
				'height' => $read[1],
			) : array();
			// A photo stored on its side is displayed upright.
			if ( array() !== $size && IMAGETYPE_JPEG === $read[2] && function_exists( 'exif_read_data' )
				&& (int) ( @exif_read_data( $path )['Orientation'] ?? 1 ) >= 5 ) { // phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A malformed EXIF block warns; the picture still has its size.
				$size = array(
					'width'  => $read[1],
					'height' => $read[0],
				);
			}
			wp_cache_set( $key, $size, 'spacepress', DAY_IN_SECONDS );
		}

		return array() === $size ? null : $size;
	}

	/**
	 * Direct `wp-content/` URL for a JavaScript module in `public/`, with its `?spv=<hash>`
	 * content version appended before any fragment, or null when `$src` is not in `public/`.
	 */
	public static function script_url( Plugin $plugin, string $src ): ?string {
		$file = self::shipped( $plugin, $src );
		if ( null === $file ) {
			return null;
		}
		$suffix = $file['suffix'];
		$ext    = strtolower( pathinfo( $file['rel'], PATHINFO_EXTENSION ) );
		if ( 'js' === $ext || 'mjs' === $ext ) {
			// The manifest's content version (12-hex SHA-256).
			$parts     = explode( '#', $suffix, 2 );
			$parts[0] .= ( str_contains( $parts[0], '?' ) ? '&' : '?' ) . 'spv=' . $file['version'];
			$suffix    = implode( '#', $parts );
		}

		return $plugin->url( 'public/' . $file['encoded'] ) . $suffix;
	}

	/**
	 * The shipped `public/` file a root-relative `$src` names: its relative path, that path
	 * URL-encoded, its manifest version, and the query/fragment suffix; null when it names none.
	 *
	 * @return ?array{rel: string, encoded: string, version: string, suffix: string}
	 */
	private static function shipped( Plugin $plugin, string $src ): ?array {
		if ( ! str_starts_with( $src, '/' ) || str_starts_with( $src, '//' ) ) {
			return null;
		}
		$cut     = strcspn( $src, '?#' );
		$rel     = self::relative_path( substr( $src, 0, $cut ), $plugin->schema->reserved() );
		$version = null === $rel ? null : ( self::manifest( $plugin )[ $rel ] ?? null );
		if ( null === $version ) {
			return null;
		}

		return array(
			'rel'     => $rel,
			'encoded' => implode( '/', array_map( 'rawurlencode', explode( '/', $rel ) ) ),
			'version' => (string) $version,
			'suffix'  => substr( $src, $cut ),
		);
	}

	/** Whether the app's `public/` folder serves a file at `$path` (below the home URL). */
	public static function serves( Plugin $plugin, string $path ): bool {
		$rel = self::relative_path( $path, $plugin->schema->reserved() );
		if ( null !== $rel && isset( self::manifest( $plugin )[ $rel ] ) || null !== self::private_name( $plugin, $path ) ) {
			return true;
		}

		return is_dir( $plugin->dir . '/public/.well-known' )
			&& self::well_known_file( $plugin->dir . '/public', $path ) !== null;
	}

	/**
	 * The `wp-content/` directory holding `$plugin`'s public files on disk, or null when a managed
	 * build has no public assets mirror configured (never expose a private build store via symlinks).
	 */
	public static function publicDir( Plugin $plugin ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( Runtime::managed() ) {
			$loaded    = class_exists( \SpacePress\Loader\Loader::class, false ) ? \SpacePress\Loader\Loader::loaded() : null;
			$assetsDir = is_array( $loaded ) && is_string( $loaded['assetsDir'] ?? null ) && '' !== $loaded['assetsDir'] // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				? rtrim( $loaded['assetsDir'], '/\\' )
				: null;
			$manifest  = is_array( $loaded['manifest'] ?? null ) ? $loaded['manifest'] : null;
			if ( null === $assetsDir || null === $manifest ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				return null;
			}

			return $assetsDir . '/app/' . $manifest['app'] . '/plugins/spacepress-app-' . $manifest['name'] . '/public'; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		}

		return $plugin->dir . '/public';
	}

	/** Sync root symlinks when the manifest, source, root, routes, or policy changed (or removals are pending). */
	private static function maybe_sync_symlinks( Plugin $plugin ): void {
		// No public files and no option recorded: nothing to link or clean up. The option is always
		// written autoloaded, so its absence is known from the autoloaded options without a query
		// (get_option() on a missing option costs a SELECT on every request without a persistent cache).
		if ( self::manifest( $plugin ) === array() && null === $plugin->schema->guarded() && ! array_key_exists( self::SYMLINKS_OPTION, wp_load_alloptions() ) ) {
			return;
		}
		$root = self::document_root();
		if ( null === $root ) {
			return;
		}
		$public_dir = self::publicDir( $plugin );
		$source     = null !== $public_dir ? ( realpath( $public_dir ) ?: '' ) : ''; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		$hash       = self::manifestHash( $plugin ) ?? '';
		$routes     = self::routes_fingerprint( $plugin->schema );
		$policy     = self::symlinks_policy( $plugin->schema );
		$stored     = get_option( self::SYMLINKS_OPTION );
		if ( is_array( $stored ) ) {
			if ( ( $stored['root'] ?? null ) === $root
				&& ( $stored['source'] ?? null ) === $source
				&& ( $stored['hash'] ?? null ) === $hash
				&& ( $stored['routes'] ?? null ) === $routes
				&& ( $stored['policy'] ?? null ) === $policy
				&& empty( $stored['pending'] ) ) {
				return;
			}
		}
		self::syncSymlinks( $plugin );
		$left = self::left_behind( $plugin );
		if ( array() !== $left ) {
			error_log( 'SpacePress: ' . self::left_text( $plugin, $left ) ); // phpcs:ignore WordPress.PHP.DevelopmentFunctions.error_log_error_log -- An operator reads which files are open.
		}
		if ( null !== $plugin->schema->guarded() && ! is_file( $plugin->dir . '/' . self::PRIVATE_MAP ) ) {
			error_log( 'SpacePress: ' . self::ZIP_TEXT ); // phpcs:ignore WordPress.PHP.DevelopmentFunctions.error_log_error_log -- An operator reads why files are missing.
		}
	}

	/** Fingerprint of document-root symlink eligibility rules so runtime-only upgrades resync, and a changed rule or matcher. */
	private static function symlinks_policy( \SpacePress\Schema $schema ): string {
		return 'v3:' . implode( ',', self::GENERATED_ASSET_DIRS ) . ':' . ( array() === $schema->requests() ? '' : md5( (string) wp_json_encode( $schema->requests() ) ) );
	}

	/** Whether `$rel` lives under a generated frontend asset directory kept out of document-root symlinks. */
	private static function is_generated_asset_path( string $rel ): bool {
		$lower = strtolower( $rel );
		foreach ( self::GENERATED_ASSET_DIRS as $prefix ) {
			if ( str_starts_with( $lower, $prefix ) ) {
				return true;
			}
		}

		return false;
	}

	/**
	 * Build-recorded content-hashed `public/` paths safe for 1-year immutable caching.
	 *
	 * @return array<string, true>
	 */
	private static function immutable_map( Plugin $plugin ): array {
		static $maps = array();
		$dir         = $plugin->dir;
		if ( ! isset( $maps[ $dir ] ) ) {
			$file = $dir . '/' . self::IMMUTABLE_MAP;
			$raw  = is_file( $file ) ? include $file : null;
			$map  = array();
			if ( is_array( $raw ) ) {
				foreach ( $raw as $rel => $flag ) {
					if ( is_string( $rel ) && true === $flag ) {
						$map[ $rel ] = true;
					}
				}
			}
			$maps[ $dir ] = $map;
		}

		return $maps[ $dir ];
	}

	/** Fingerprint of reserved paths and app routes that affect symlink eligibility. */
	private static function routes_fingerprint( \SpacePress\Schema $schema ): string {
		$app = $schema->app();
		if ( is_array( $app ) && is_string( $app['routesFingerprint'] ?? null ) && '' !== $app['routesFingerprint'] ) {
			return $app['routesFingerprint'];
		}
		$reserved = $schema->reserved();
		sort( $reserved );
		$literals = array();
		if ( is_array( $app ) ) {
			foreach ( $app['routes'] ?? array() as $route ) {
				$pattern = (string) ( $route['pattern'] ?? '' );
				if ( '' !== $pattern && ! str_contains( $pattern, ':' ) && ! str_contains( $pattern, '*' ) ) {
					$literals[] = $pattern;
				}
			}
		}
		sort( $literals );

		return hash(
			'sha256',
			json_encode(
				array(
					'reserved' => $reserved,
					'literals' => $literals,
				),
				JSON_UNESCAPED_SLASHES
			) ?: '' // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		);
	}

	/**
	 * Sync symlinks in the document root (`sp_public_root`, default `ABSPATH`) pointing to the app's
	 * `public/` files under `wp-content/`, so direct requests like `/logo.svg` or `/files/blog.json`
	 * are served directly by the web server without booting PHP. Skipped on multisite or when the
	 * document root is not writable. Never overwrites existing non-symlink files, never links
	 * top-level `index.html`, never creates directories that shadow app routes, and cleans
	 * up stale symlinks from previous builds.
	 */
	public static function syncSymlinks( Plugin $plugin ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$public_dir = self::publicDir( $plugin );
		if ( null === $public_dir ) {
			return;
		}
		self::syncSymlinksForDir( $plugin->dir, $public_dir, $plugin->schema );
	}

	public static function syncSymlinksForDir( string $appDir, string $publicDir, \SpacePress\Schema $schema ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$root = self::document_root();
		if ( null === $root ) {
			return;
		}
		$stored        = get_option( self::SYMLINKS_OPTION );
		$prev_root     = is_array( $stored ) && is_string( $stored['root'] ?? null ) ? rtrim( $stored['root'], '/\\' ) : $root;
		$prev_links    = is_array( $stored ) && is_array( $stored['links'] ?? null ) ? array_values( array_filter( $stored['links'], 'is_string' ) ) : array();
		$prev_dirs     = is_array( $stored ) && is_array( $stored['dirs'] ?? null ) ? array_values( array_filter( $stored['dirs'], 'is_string' ) ) : array();
		$prev_stale    = is_array( $stored ) && is_array( $stored['stale'] ?? null ) ? $stored['stale'] : array();
		$prev_link_set = array_fill_keys( $prev_links, true );
		$prev_source   = is_array( $stored ) && is_string( $stored['source'] ?? null ) ? strtr( $stored['source'], '\\', '/' ) : '';

		$source_top = is_dir( $publicDir ) ? realpath( $publicDir ) : false; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$manifest   = self::manifest_for_dir( $appDir ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$raw        = self::manifest_raw( $appDir ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$hash       = '' === $raw ? '' : hash( 'sha256', $raw );
		$routes     = self::routes_fingerprint( $schema );
		$reserved   = $schema->reserved();

		$desired = array();
		if ( false !== $source_top && array() !== $manifest ) {
			foreach ( array_keys( $manifest ) as $rel ) {
				// Never symlink top-level index.html/htm: Apache/nginx DirectoryIndex would serve it for `/`.
				$lower = strtolower( $rel );
				if ( 'index.html' === $lower || 'index.htm' === $lower ) {
					continue;
				}
				// Generated frontend asset bundles are served directly from `wp-content/`.
				if ( self::is_generated_asset_path( $rel ) ) {
					continue;
				}
				if ( self::relative_path( '/' . $rel, $reserved ) !== $rel || self::sent_by_php( $rel ) ) {
					continue;
				}
				$page_path = '/' . ( str_ends_with( $lower, '/index.html' ) ? substr( $rel, 0, -strlen( '/index.html' ) ) : $rel );
				if ( self::route_owns_path( $schema, $page_path ) || self::parent_shadows_route( $schema, $rel ) || RequestRules::touches( $schema, '/' . $rel ) ) {
					continue;
				}
				$real = self::file_inside( $source_top, $source_top . '/' . $rel );
				if ( null !== $real ) {
					$desired[ $rel ] = $real;
				}
			}
		}

		// Retry any previously failed removals from earlier roots first.
		$stale = self::retry_stale( $prev_stale );

		// Remove symlinks from previous builds that are no longer desired (or moved root).
		// Keep any link whose removal fails (with its original root) so later syncs or deactivation retry it.
		$pending_links = array();
		foreach ( $prev_links as $old ) {
			if ( $prev_root !== $root || ! isset( $desired[ $old ] ) ) {
				$path = $prev_root . '/' . $old;
				$leads = strtr( (string) @readlink( $path ), '\\', '/' );
				if ( '' === $leads || ! str_ends_with( $leads, "/public/$old" ) && ! ( '' !== $prev_source && str_starts_with( $leads, $prev_source . '/' ) ) ) {
					continue; // Someone put another file or link there.
				}
				if ( ! @unlink( $path ) && is_link( $path ) ) {
					error_log( "SpacePress: could not remove stale public symlink $path" );
					if ( $prev_root === $root ) {
						$pending_links[] = $old;
					} else {
						$stale[] = array(
							'root' => $prev_root,
							'path' => $old,
							'dir'  => false,
						);
					}
				}
			}
		}

		$created_links = array();
		$owned_dirs    = $prev_root === $root ? array_fill_keys( $prev_dirs, true ) : array();
		foreach ( $desired as $rel => $target ) {
			$dest     = $root . '/' . $rel;
			$dir_ok   = true;
			$segments = explode( '/', $rel );
			array_pop( $segments );
			$cur = '';
			foreach ( $segments as $seg ) {
				$cur      = '' === $cur ? $seg : $cur . '/' . $seg;
				$dir_path = $root . '/' . $cur;
				if ( is_link( $dir_path ) || ( file_exists( $dir_path ) && ! is_dir( $dir_path ) ) ) {
					$dir_ok = false;
					break;
				}
				if ( ! is_dir( $dir_path ) ) {
					if ( ! @mkdir( $dir_path, 0755 ) ) {
						$dir_ok = false;
						break;
					}
					$owned_dirs[ $cur ] = true;
				}
			}
			if ( ! $dir_ok ) {
				continue;
			}
			if ( is_link( $dest ) ) {
				if ( @readlink( $dest ) === $target ) {
					$created_links[] = $rel;
					continue;
				}
				if ( $prev_root === $root && isset( $prev_link_set[ $rel ] ) ) {
					if ( @unlink( $dest ) || ! is_link( $dest ) ) {
						// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A link the host refuses is left out of the recorded links.
						if ( @symlink( $target, $dest ) ) {
							$created_links[] = $rel;
						}
					} else {
						error_log( "SpacePress: could not replace public symlink $dest" );
						$pending_links[] = $rel;
					}
				}
				continue;
			}
			if ( file_exists( $dest ) ) {
				// Never overwrite a real file or directory already in the document root.
				continue;
			}
			// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- A link the host refuses is left out of the recorded links.
			if ( @symlink( $target, $dest ) ) {
				$created_links[] = $rel;
			}
		}

		// Retain ownership of any failed removals under the current root so they are retried.
		$recorded_links = $created_links;
		if ( $prev_root === $root && array() !== $pending_links ) {
			$recorded_links = array_values( array_unique( array_merge( $recorded_links, $pending_links ) ) );
		}

		// Prune empty directories SpacePress previously created that no remaining symlink uses.
		$needed_dirs = array();
		foreach ( $recorded_links as $rel ) {
			$dir = dirname( $rel );
			while ( '.' !== $dir && '' !== $dir ) {
				$needed_dirs[ $dir ] = true;
				$dir                 = dirname( $dir );
			}
		}
		$pending_dirs = false;
		$prune_list   = $prev_root === $root ? array_keys( $owned_dirs ) : $prev_dirs;
		usort( $prune_list, self::deepest_first( ... ) );
		foreach ( $prune_list as $dir ) {
			if ( $prev_root !== $root || ! isset( $needed_dirs[ $dir ] ) ) {
				$dir_path = $prev_root . '/' . $dir;
				if ( ! is_dir( $dir_path ) || @rmdir( $dir_path ) || ! is_dir( $dir_path ) ) {
					unset( $owned_dirs[ $dir ] );
				} else {
					error_log( "SpacePress: could not remove stale public directory $dir_path" );
					$pending_dirs = true;
					if ( $prev_root !== $root ) {
						$stale[] = array(
							'root' => $prev_root,
							'path' => $dir,
							'dir'  => true,
						);
					}
				}
			}
		}
		$kept_dirs   = array_values( array_keys( $owned_dirs ) );
		$has_pending = array() !== $pending_links || $pending_dirs || array() !== $stale;

		// An app with no public files and nothing linked, owned or pending records nothing (its `{}`
		// manifest still has a hash), so activation leaves what initialize leaves: no option.
		if ( array() === $recorded_links && array() === $kept_dirs && array() === $manifest && ! $has_pending ) {
			delete_option( self::SYMLINKS_OPTION );
		} else {
			update_option(
				self::SYMLINKS_OPTION,
				array(
					'root'    => $root,
					'source'  => $source_top ? $source_top : '',
					'hash'    => $hash,
					'routes'  => $routes,
					'policy'  => self::symlinks_policy( $schema ),
					'links'   => $recorded_links,
					'dirs'    => $kept_dirs,
					'stale'   => $stale,
					'pending' => $has_pending,
				),
				true
			);
		}
	}

	/** Remove every symlink and empty directory SpacePress created in the document root. */
	public static function removeSymlinks(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$stored = get_option( self::SYMLINKS_OPTION );
		if ( ! is_array( $stored ) || ! is_string( $stored['root'] ?? null ) || '' === $stored['root'] ) {
			delete_option( self::SYMLINKS_OPTION );

			return;
		}
		$root            = rtrim( $stored['root'], '/\\' );
		$stale           = self::retry_stale( is_array( $stored['stale'] ?? null ) ? $stored['stale'] : array() );
		$remaining_links = array();
		foreach ( is_array( $stored['links'] ?? null ) ? $stored['links'] : array() as $rel ) {
			if ( ! is_string( $rel ) || '' === $rel ) {
				continue;
			}
			$path = $root . '/' . $rel;
			if ( is_link( $path ) && ! @unlink( $path ) && is_link( $path ) ) {
				error_log( "SpacePress: could not remove public symlink $path during cleanup" );
				$remaining_links[] = $rel;
			}
		}
		$dirs = is_array( $stored['dirs'] ?? null ) ? array_values( array_filter( $stored['dirs'], 'is_string' ) ) : array();
		usort( $dirs, self::deepest_first( ... ) );
		$remaining_dirs = array();
		foreach ( $dirs as $dir ) {
			if ( '' === $dir ) {
				continue;
			}
			$dir_path = $root . '/' . $dir;
			if ( is_dir( $dir_path ) && ! @rmdir( $dir_path ) && is_dir( $dir_path ) ) {
				error_log( "SpacePress: could not remove public directory $dir_path during cleanup" );
				$remaining_dirs[] = $dir;
			}
		}
		if ( array() === $remaining_links && array() === $remaining_dirs && array() === $stale ) {
			delete_option( self::SYMLINKS_OPTION );
		} else {
			update_option(
				self::SYMLINKS_OPTION,
				array(
					'root'    => $root,
					'source'  => '',
					'hash'    => '',
					'routes'  => '',
					'policy'  => '',
					'links'   => $remaining_links,
					'dirs'    => $remaining_dirs,
					'stale'   => $stale,
					'pending' => true,
				),
				true
			);
		}
	}

	/**
	 * Retry removals that previously failed under an earlier document root, returning any still present.
	 *
	 * @param list<mixed> $entries
	 * @return list<array{root: string, path: string, dir: bool}>
	 */
	private static function retry_stale( array $entries ): array {
		$links = array();
		$dirs  = array();
		foreach ( $entries as $entry ) {
			if ( ! is_array( $entry ) || ! is_string( $entry['root'] ?? null ) || ! is_string( $entry['path'] ?? null ) || '' === $entry['root'] || '' === $entry['path'] ) {
				continue;
			}
			$item = array(
				'root' => rtrim( $entry['root'], '/\\' ),
				'path' => $entry['path'],
				'dir'  => ! empty( $entry['dir'] ),
			);
			if ( $item['dir'] ) {
				$dirs[] = $item;
			} else {
				$links[] = $item;
			}
		}
		$remaining = array();
		foreach ( $links as $item ) {
			$full = $item['root'] . '/' . $item['path'];
			if ( is_link( $full ) && ! @unlink( $full ) && is_link( $full ) ) {
				error_log( "SpacePress: could not remove stale public symlink $full" );
				$remaining[] = $item;
			}
		}
		usort( $dirs, static fn ( array $a, array $b ): int => self::deepest_first( $a['path'], $b['path'] ) );
		foreach ( $dirs as $item ) {
			$full = $item['root'] . '/' . $item['path'];
			if ( is_dir( $full ) && ! @rmdir( $full ) && is_dir( $full ) ) {
				error_log( "SpacePress: could not remove stale public directory $full" );
				$remaining[] = $item;
			}
		}

		return $remaining;
	}

	/** False where PHP has no `symlink()` at all, as in WordPress Playground and WordPress Studio. */
	private static function can_link(): bool {
		return function_exists( 'symlink' );
	}

	/** Writable document root for root symlinks, or null on multisite, read-only hosts and PHP without symlinks. */
	private static function document_root(): ?string {
		if ( ! self::can_link() || ( function_exists( 'is_multisite' ) && is_multisite() ) ) {
			return null;
		}
		$default = rtrim( ABSPATH, '/\\' );
		$root    = function_exists( 'apply_filters' ) ? apply_filters( 'sp_public_root', $default ) : $default;
		if ( ! is_string( $root ) || '' === $root ) {
			return null;
		}
		$root = rtrim( $root, '/\\' );
		if ( ! is_dir( $root ) && $root !== $default ) {
			@mkdir( $root, 0755, true );
		}

		return is_dir( $root ) && is_writable( $root ) ? $root : null;
	}

	/**
	 * The `public/` file PHP answers this request with (one the document root has no link for:
	 * `/.well-known/*`, a route-shadowed child, the top-level `index.html`, a generated frontend
	 * asset path, or any file where PHP has no symlinks), or null.
	 */
	public static function fallbackFile( Plugin $plugin ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$target = self::fallback_target( $plugin );

		return null === $target ? null : $target['name'] ?? $target['file'];
	}

	/**
	 * Resolves the fallback file together with whether it sits under a content-hashed generated
	 * frontend asset directory (safe for 1-year immutable caching). A private file has its path below
	 * `public/` as `name` and its digest as `hash`.
	 *
	 * @return ?array{file: string, immutable: bool, name?: string, hash?: string}
	 */
	private static function fallback_target( Plugin $plugin ): ?array {
		$method = strtoupper( (string) ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) );
		if ( 'GET' !== $method && 'HEAD' !== $method || MarkdownTwins::negotiating() ) {
			return null;
		}
		// With rules, only the address they let through: another reading of the request could name another file.
		$req_path = array() === $plugin->schema->requests() || null === $plugin->schema->app() ? self::request_path() : RequestRules::passed();
		if ( null === $req_path || self::route_owns_path( $plugin->schema, $req_path ) ) {
			return null;
		}
		$private = self::private_name( $plugin, $req_path );
		if ( null !== $private ) {
			[$hash, $size] = self::private_files( $plugin )[ $private ];
			$file          = self::private_path( $plugin, $hash );
			clearstatcache( true, $file );
			if ( ! is_file( $file ) || filesize( $file ) !== $size + strlen( self::PRIVATE_HEAD ) ) {
				error_log( "SpacePress: public/$private isn't whole in this copy of the app plugin. Copy the plugin's folder from the build again" ); // phpcs:ignore WordPress.PHP.DevelopmentFunctions.error_log_error_log -- An operator reads why the file is missing.
				return null;
			}
			return array(
				'file'      => $file,
				'immutable' => false,
				'name'      => $private,
				'hash'      => $hash,
			);
		}
		$well_known = self::well_known_file( $plugin->dir . '/public', $req_path );
		if ( null !== $well_known ) {
			return array(
				'file'      => $well_known,
				'immutable' => false,
			);
		}

		return self::unlinked_public_target( $plugin, $req_path );
	}

	private static function type( string $extension ): string {
		if ( isset( self::TYPES[ $extension ] ) ) {
			return self::TYPES[ $extension ];
		}
		foreach ( wp_get_mime_types() as $names => $type ) {
			if ( in_array( $extension, explode( '|', $names ), true ) ) {
				return $type;
			}
		}
		return 'application/octet-stream';
	}

	/** The private file at a path, by its path below `public/`, or null. */
	private static function private_name( Plugin $plugin, string $path ): ?string {
		$files = self::private_files( $plugin );
		// A folder's address isn't its index.html's, as in Next.js: the rules are about the file's own name.
		if ( array() === $files || str_ends_with( $path, '/' ) ) {
			return null;
		}
		$rel = self::well_known_name( $path ) ?? self::relative_path( $path, $plugin->schema->reserved() );

		return null !== $rel && isset( $files[ $rel ] ) ? $rel : null;
	}

	/** Sends the file PHP has for this request, if any, as a web server sends one from disk. */
	private static function serve_fallback( Plugin $plugin ): void {
		$target = self::fallback_target( $plugin );
		if ( null === $target ) {
			return;
		}
		$file      = $target['file'];
		$offset    = isset( $target['hash'] ) ? strlen( self::PRIVATE_HEAD ) : 0;
		$extension = strtolower( pathinfo( $target['name'] ?? $file, PATHINFO_EXTENSION ) );
		$size      = (int) filesize( $file ) - $offset;
		$changed   = (int) filemtime( $file );
		$etag      = '"' . ( isset( $target['hash'] ) ? substr( $target['hash'], 0, 32 ) : dechex( $size ) . '-' . dechex( $changed ) ) . '"';
		$asked     = \SpacePress\Render\Cache::asked();
		$headers   = array(
			'Content-Type'           => self::type( $extension ),
			'Cache-Control'          => $asked ? \SpacePress\Render\Cache::PRIVATE : ( $target['immutable'] ? 'public, max-age=31536000, immutable' : 'public, max-age=300' ),
			'ETag'                   => $etag,
			'Last-Modified'          => gmdate( 'D, d M Y H:i:s', $changed ) . ' GMT',
			'Accept-Ranges'          => 'bytes',
			'X-Content-Type-Options' => 'nosniff',
		);
		// Another site's page may read what everyone gets, and not what this visitor was let through to.
		if ( ! $asked || ! isset( $target['hash'] ) ) {
			$headers['Access-Control-Allow-Origin'] = '*';
		}
		if ( 'svg' === $extension || 'xml' === $extension ) {
			$headers['Content-Security-Policy'] = "default-src 'none'; style-src 'unsafe-inline'; img-src data:; sandbox";
		}
		$sent = static fn ( string $name ): ?string => isset( $_SERVER[ $name ] ) ? trim( (string) wp_unslash( $_SERVER[ $name ] ) ) : null; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Compared only.
		$date = static fn ( ?string $value ): int|false => null === $value ? false : strtotime( $value );
		if ( null !== $sent( 'HTTP_IF_NONE_MATCH' ) ? Validator::matches( $etag ) : ( $date( $sent( 'HTTP_IF_MODIFIED_SINCE' ) ) >= $changed && false !== $date( $sent( 'HTTP_IF_MODIFIED_SINCE' ) ) ) ) {
			self::emit( 304, $headers );
		}
		$head  = 'HEAD' === strtoupper( (string) ( $_SERVER['REQUEST_METHOD'] ?? 'GET' ) ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput -- Compared only.
		$only  = $sent( 'HTTP_IF_RANGE' );
		$whole = $head || ( null !== $only && $only !== $etag && $only !== $headers['Last-Modified'] );
		$range = $whole ? null : VerifiedDownload::range( $sent( 'HTTP_RANGE' ) ?? '', $size );
		if ( false === $range ) {
			self::emit( 416, array( 'Content-Range' => "bytes */$size" ) + $headers );
		}
		[$start, $end] = $range ?? array( 0, $size - 1 );
		if ( null !== $range ) {
			$headers['Content-Range'] = "bytes $start-$end/$size";
		}
		$headers['Content-Length'] = (string) ( $end - $start + 1 );
		self::emit( null === $range ? 200 : 206, $headers, $head ? null : $file, $offset + $start, $end - $start + 1 );
	}

	/**
	 * Resolves a `public/` file the document root has no link for: the top-level `index.html` (or
	 * `index.htm`), asked for by name, a shipped generated frontend asset path (for cached HTML or
	 * saved links to older root URLs), a file whose parent directory shadows an app route, one that
	 * `init` linked in this request, after the web server missed it, or every file where PHP can't
	 * make links.
	 *
	 * @return ?array{file: string, immutable: bool}
	 */
	private static function unlinked_public_target( Plugin $plugin, string $path ): ?array {
		$rel = self::relative_path( $path, $plugin->schema->reserved() );
		if ( null === $rel || ! isset( self::manifest( $plugin )[ $rel ] ) ) {
			return null;
		}
		// `/` stays WordPress's home page: relativePath() gives no name for it, so only a request
		// that names the file (`/index.html`) reaches it.
		$root_index = in_array( strtolower( $rel ), array( 'index.html', 'index.htm' ), true ) && ! str_ends_with( $path, '/' );
		$generated  = self::is_generated_asset_path( $rel );
		if ( self::can_link() && ! self::sent_by_php( $rel ) && ! $root_index && ! $generated && ! self::parent_shadows_route( $plugin->schema, $rel ) && ! RequestRules::touches( $plugin->schema, '/' . $rel ) && ! is_link( self::document_root() . '/' . $rel ) ) {
			return null;
		}
		$public_dir = self::publicDir( $plugin ) ?? ( $plugin->dir . '/public' );
		$top        = is_dir( $public_dir ) ? realpath( $public_dir ) : false;
		if ( false === $top ) {
			return null;
		}
		$real = self::file_inside( $top, $top . '/' . $rel );
		if ( null === $real ) {
			return null;
		}

		return array(
			'file'      => $real,
			'immutable' => $generated && isset( self::immutable_map( $plugin )[ $rel ] ),
		);
	}

	/** Web servers send a manifest as JSON or as a download, and browsers want its own type. */
	private static function sent_by_php( string $rel ): bool {
		return str_ends_with( strtolower( $rel ), '.webmanifest' );
	}

	/** Whether any parent directory prefix of `$rel` (e.g. `docs` for `docs/guide.pdf`) matches an app route. */
	private static function parent_shadows_route( \SpacePress\Schema $schema, string $rel ): bool {
		$segments = explode( '/', $rel );
		array_pop( $segments );
		$cur = '';
		foreach ( $segments as $seg ) {
			$cur = '' === $cur ? $seg : $cur . '/' . $seg;
			if ( self::route_owns_path( $schema, '/' . $cur ) ) {
				return true;
			}
		}

		return false;
	}

	/** Whether any dot-separated part (or full basename) of `$name` is a refused executable/config extension. */
	private static function is_refused_name( string $name ): bool {
		$lower = strtolower( $name );
		if ( in_array( $lower, self::REFUSED, true ) ) {
			return true;
		}
		foreach ( explode( '.', $lower ) as $part ) {
			if ( in_array( $part, self::REFUSED, true ) ) {
				return true;
			}
		}

		return false;
	}

	/**
	 * Resolves a `/.well-known/*` path to a regular file strictly inside `$root/.well-known`, or
	 * null for any other path, reserved `.well-known` name, dotfile, refused extension, or symlink
	 * escaping `$root/.well-known`.
	 */
	private static function well_known_file( string $root, string $relative ): ?string {
		$name = self::well_known_name( $relative );
		$top  = null === $name ? false : realpath( $root . '/.well-known' );

		return false === $top ? null : self::file_inside( $top, $root . '/' . $name );
	}

	/** The path below `public/` that a `/.well-known/*` path names, or null for a name that isn't the app's to answer. */
	private static function well_known_name( string $path ): ?string {
		if ( ! str_starts_with( $path, '/.well-known/' ) ) {
			return null;
		}
		$index    = str_ends_with( $path, '/' );
		$segments = self::decode_segments( $path, allow_well_known: true );
		if ( null === $segments || count( $segments ) < 2 || strtolower( $segments[0] ) !== '.well-known' ) {
			return null;
		}
		if ( in_array( strtolower( $segments[1] ), self::WELL_KNOWN, true ) ) {
			return null;
		}
		if ( $index ) {
			$segments[] = 'index.html';
		}
		$name = (string) end( $segments );
		if ( self::is_refused_name( $name ) ) {
			return null;
		}

		return implode( '/', $segments );
	}

	/**
	 * The real path of $path when it resolves to a file below $top (itself a real path) whose name
	 * isn't refused and whose path below $top has no dot segment; else null.
	 */
	private static function file_inside( string $top, string $path ): ?string {
		$real = realpath( $path );
		if ( false === $real || ! str_starts_with( $real, $top . DIRECTORY_SEPARATOR ) || ! is_file( $real ) || self::is_refused_name( basename( $real ) ) ) {
			return null;
		}
		foreach ( explode( DIRECTORY_SEPARATOR, substr( $real, strlen( $top ) + 1 ) ) as $part ) {
			if ( str_starts_with( $part, '.' ) ) {
				return null;
			}
		}

		return $real;
	}

	/** Deepest path first (then longest), so children go before their parents. */
	private static function deepest_first( string $a, string $b ): int {
		return substr_count( $b, '/' ) <=> substr_count( $a, '/' ) ?: strlen( $b ) <=> strlen( $a ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
	}

	/** Request path below `home_url('/')`, or null if outside the site's base path. */
	private static function request_path(): ?string {
		$path = (string) ( wp_parse_url( wp_unslash( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ) ), PHP_URL_PATH ) ?? '/' );
		$base = rtrim( (string) ( wp_parse_url( home_url( '/' ), PHP_URL_PATH ) ?? '/' ), '/' );
		if ( '' !== $base ) {
			if ( $path !== $base && ! str_starts_with( $path, $base . '/' ) ) {
				return null;
			}
			$path = substr( $path, strlen( $base ) ) ?: '/'; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
		}

		return $path;
	}

	/**
	 * Normalized relative path below `public/` for a non-well-known URL path, or null when invalid,
	 * reserved, dotfile, or refused.
	 *
	 * @param list<string> $reserved
	 */
	private static function relative_path( string $path, array $reserved ): ?string {
		$index    = str_ends_with( $path, '/' );
		$segments = self::decode_segments( $path, allow_well_known: false );
		if ( null === $segments || array() === $segments ) {
			return null;
		}
		$first = strtolower( $segments[0] );
		if ( in_array( $first, $reserved, true ) || str_starts_with( $first, 'wp-' ) ) {
			return null;
		}
		if ( $index ) {
			$segments[] = 'index.html';
		}
		$name = (string) end( $segments );
		if ( self::is_refused_name( $name ) ) {
			return null;
		}

		return implode( '/', $segments );
	}

	/** @return ?list<string> */
	private static function decode_segments( string $path, bool $allow_well_known ): ?array {
		$segments = array();
		foreach ( explode( '/', trim( $path, '/' ) ) as $raw ) {
			if ( '' === $raw ) {
				continue;
			}
			if ( preg_match( '/%(?![0-9A-Fa-f]{2})/', $raw ) === 1 ) {
				return null;
			}
			$segment = rawurldecode( $raw );
			$dot     = str_starts_with( $segment, '.' ) && ! ( $allow_well_known && array() === $segments && '.well-known' === $segment );
			if ( '.' === $segment || '..' === $segment || $dot || str_contains( $segment, "\0" ) || str_contains( $segment, '/' ) || str_contains( $segment, '\\' )
				|| str_contains( $segment, ':' ) || str_ends_with( $segment, '.' ) || str_ends_with( $segment, ' ' ) ) {
				return null;
			}
			$segments[] = $segment;
		}

		return $segments;
	}

	/** Literal app routes and managed card patterns take precedence over public files. */
	private static function route_owns_path( \SpacePress\Schema $schema, ?string $path ): bool {
		$app = $schema->app();
		if ( ! is_array( $app ) || null === $path ) {
			return false;
		}
		$literal_only = array(
			'literal' => $app['routeIndex']['literal'],
			'dynamic' => array(),
		);

		return AppRouter::match( $app['routes'], $path, $literal_only ) !== null;
	}

	/**
	 * Sends the headers and `$length` bytes of `$file` from `$offset`, a piece at a time.
	 *
	 * @param array<string, string> $headers
	 */
	private static function emit( int $status, array $headers, ?string $file = null, int $offset = 0, int $length = 0 ): never {
		$handle = null === $file ? null : fopen( $file, 'rb' );
		if ( false === $handle || ( null !== $handle && 0 !== fseek( $handle, $offset ) ) ) {
			throw new \RuntimeException( 'a public file can\'t be read' );
		}
		if ( function_exists( 'batcache_cancel' ) ) {
			batcache_cancel();
		}
		while ( ob_get_level() > 0 ) {
			ob_end_clean();
		}
		status_header( $status );
		foreach ( $headers as $name => $value ) {
			header( "$name: $value" );
		}
		if ( null !== $handle ) {
			VerifiedDownload::stream( $handle )( $offset, $length );
		}
		exit;
	}
}
