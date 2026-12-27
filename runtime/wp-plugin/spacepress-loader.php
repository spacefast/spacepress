<?php
/**
 * SpacePress build loader. One standalone file, shipped as <store>/runtime/<revision>/spacepress-loader.php.
 *
 * The host requires it and calls SpacePress\Loader\Loader::load() before WordPress initializes, with the
 * build ID it selected for this request. It never compiles: builds come from compile_to_store and
 * are immutable once written. Only the host collects builds (Store::gc).
 *
 * License: GPL-2.0-or-later
 */
declare(strict_types=1);

namespace SpacePress\Loader;

defined( 'ABSPATH' ) || exit;

if ( ! class_exists( Store::class, false ) ) {

	/** Reads and collects `<root>/{runtime,app,build,ready}`; the same layout and lock as the compiler. */
	final class Store {

		public const FORMAT = 'spacepress.build.v1';

		/** @var array<string, array{mtime: int, size: int, ino: int, manifest: array}> */
		private static array $manifests = array();

		public static function validId( mixed $id ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
			return is_string( $id ) && preg_match( '/\A[0-9a-f]{64}\z/D', $id ) === 1;
		}

		/**
		 * Fast-path manifest reader for live managed requests: uses the OPcache-resident
		 * `build/<id>.php` twin emitted alongside `build/<id>.json` (zero file_get_contents,
		 * zero SHA-256, zero json_decode) while still verifying `.json` presence; falls back to
		 * full SHA-256 verification via {@see manifest()}.
		 */
		public static function manifestFast( string $root, string $build, ?array &$mounts = null ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid
			if ( ! self::validId( $build ) ) {
				throw new \InvalidArgumentException( 'Invalid SpacePress build ID' );
			}
			$mounts = null;
			$php    = $root . '/build/' . $build . '.php';
			$json   = $root . '/build/' . $build . '.json';
			if ( is_file( $php ) && is_file( $json ) ) {
				$cached = require $php;
				$m      = is_array( $cached ) ? ( $cached['manifest'] ?? null ) : null;
				if ( is_array( $cached )
					&& ( $cached['_id'] ?? null ) === $build
					&& is_int( $cached['_jsonBytes'] ?? null )
					&& @filesize( $json ) === $cached['_jsonBytes']
					&& self::valid_manifest( $m ) ) {
					// The compiler caches just the mount map so a page request never reads the file list.
					$mounts = is_array( $cached['browserAssetMounts'] ?? null ) ? $cached['browserAssetMounts'] : null;
					return $m;
				}
			}
			return self::manifest( $root, $build );
		}

		/** The build's manifest, refused unless its bytes still hash to its ID. */
		public static function manifest( string $root, string $build ): array {
			if ( ! self::validId( $build ) ) {
				throw new \InvalidArgumentException( 'Invalid SpacePress build ID' );
			}
			$path      = $root . '/build/' . $build . '.json';
			$cache_key = $root . "\0" . $build;
			clearstatcache( true, $path );
			$stat = @stat( $path ); // phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Missing build manifests report a typed error below.
			if ( false === $stat ) {
				unset( self::$manifests[ $cache_key ] );
				throw new \RuntimeException( "Unknown SpacePress build $build" );
			}
			$cached = self::$manifests[ $cache_key ] ?? null;
			if ( null !== $cached && $cached['mtime'] === (int) $stat['mtime'] && $cached['size'] === (int) $stat['size'] && $cached['ino'] === (int) $stat['ino'] ) {
				return $cached['manifest'];
			}
			$bytes = @file_get_contents( $path ); // phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Missing build manifests report a typed error below.
			if ( ! is_string( $bytes ) ) {
				throw new \RuntimeException( "Unknown SpacePress build $build" );
			}
			if ( ! hash_equals( $build, hash( 'sha256', $bytes ) ) ) {
				throw new \RuntimeException( "SpacePress build $build does not match its ID" );
			}
			$manifest = json_decode( $bytes, true, 16, JSON_THROW_ON_ERROR );
			if ( ! self::valid_manifest( $manifest ) ) {
				throw new \RuntimeException( "Invalid SpacePress build manifest $build" );
			}
			self::$manifests[ $cache_key ] = array(
				'mtime'    => (int) $stat['mtime'],
				'size'     => (int) $stat['size'],
				'ino'      => (int) $stat['ino'],
				'manifest' => $manifest,
			);
			return $manifest;
		}

		/** The fields every reader of a build manifest relies on: format, name, tree IDs, flags and sealed list. */
		private static function valid_manifest( mixed $m ): bool {
			return is_array( $m )
				&& ( $m['format'] ?? null ) === self::FORMAT
				&& is_string( $m['name'] ?? null ) && preg_match( '/\A[a-z0-9-]+\z/D', $m['name'] ) === 1
				&& self::validId( $m['runtime'] ?? null ) && self::validId( $m['app'] ?? null )
				&& is_bool( $m['identity'] ?? null ) && is_bool( $m['admin'] ?? null )
				&& ( ! array_key_exists( 'sealed', $m ) || ( is_array( $m['sealed'] ) && array_is_list( $m['sealed'] )
					&& array_filter( $m['sealed'], static fn ( $s ): bool => ! is_string( $s ) || preg_match( '/\A[a-z0-9._-]+\z/D', $s ) !== 1 ) === array() ) );
		}

		/**
		 * Browser files indexed by store-relative template path, for publication only.
		 * Builds predating the inventory retain their original file discovery.
		 *
		 * @return array<string,string>|null Relative paths to SHA-256 digests.
		 */
		public static function browser_assets( string $root, array $manifest ): ?array {
			if ( ! self::validId( $manifest['app'] ?? null ) || ! self::validId( $manifest['runtime'] ?? null ) ) {
				throw new \RuntimeException( 'Invalid SpacePress browser asset binding' );
			}
			$file = $root . '/app/' . $manifest['app'] . '/browser-assets.json';
			if ( ! file_exists( $file ) && ! is_link( $file ) ) {
				return null;
			}
			if ( ! is_file( $file ) || is_link( $file ) ) {
				throw new \RuntimeException( 'Invalid SpacePress browser inventory file' );
			}
			$inventory = json_decode( (string) file_get_contents( $file ), true, 8, JSON_THROW_ON_ERROR );
			if ( ! is_array( $inventory ) || 'spacepress.browser-assets.v1' !== ( $inventory['format'] ?? null )
				|| ! is_string( $inventory['runtime'] ?? null ) || ! hash_equals( $manifest['runtime'], $inventory['runtime'] )
				|| ! is_array( $inventory['mounts'] ?? null ) || ! Loader::asset_paths( $manifest, $inventory['mounts'] )
				|| ! is_array( $inventory['files'] ?? null ) || ! array_is_list( $inventory['files'] ) ) {
				throw new \RuntimeException( 'Invalid SpacePress browser inventory' );
			}
			$files = array();
			foreach ( $inventory['files'] as $entry ) {
				$path = $entry['path'] ?? null;
				if ( ! is_string( $path ) || '' === $path || isset( $files[ $path ] ) || ! self::validId( $entry['sha256'] ?? null )
					|| ! is_string( $entry['alias'] ?? null ) || ! is_string( $entry['mime'] ?? null ) || true !== ( $entry['immutable'] ?? null ) ) {
					throw new \RuntimeException( 'Invalid SpacePress browser asset' );
				}
				$files[ $path ] = $entry['sha256'];
			}
			return $files;
		}

		/** The initialization receipt, or null while the build has not initialized on this site. */
		public static function receipt( string $root, string $build ): ?array {
			if ( ! self::validId( $build ) || ! is_file( $root . '/ready/' . $build . '.json' ) ) {
				return null;
			}
			$receipt = json_decode( (string) file_get_contents( $root . '/ready/' . $build . '.json' ), true, 64, JSON_THROW_ON_ERROR );
			return is_array( $receipt ) ? $receipt : null;
		}

		/** Write a small file by rename so readers see the old bytes or the new ones. */
		public static function writeJson( string $root, string $relative, array $value ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
			self::directories( $root );
			$staged = self::staging( $root, 'json' );
			if ( file_put_contents( $staged, json_encode( $value, JSON_THROW_ON_ERROR | JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES ) . "\n" ) === false
			|| ! rename( $staged, $root . '/' . $relative ) ) {
				@unlink( $staged );
				throw new \RuntimeException( "Cannot write $relative in the SpacePress build store" );
			}
			if ( str_starts_with( $relative, 'build/' ) && str_ends_with( $relative, '.json' ) ) {
				unset( self::$manifests[ $root . "\0" . substr( $relative, 6, -5 ) ] );
			}
		}

		/**
		 * Keep exactly the given builds; delete every other build manifest and ready marker, and every
		 * runtime and app directory no kept build references. The store never chooses what to keep: the
		 * host passes the builds of every version it still serves, including candidates it is finalizing.
		 *
		 * @param list<string> $keep
		 * @return list<string> removed paths
		 */
		public static function gc( string $root, array $keep, bool $dry = false, bool $locked = false ): array {
			$run = static function () use ( $root, $keep, $dry ): array {
				$kept = array();
				foreach ( $keep as $id ) {
					$kept[ (string) $id ] = true;
				}
				$live = array(
					'build'   => $kept,
					'ready'   => $kept,
					'runtime' => array(),
					'app'     => array(),
				);
				foreach ( array_keys( $kept ) as $id ) {
					// An unknown kept ID is a caller mistake; collecting around it could delete a live build.
					$manifest                                = self::manifest( $root, (string) $id );
					$live['runtime'][ $manifest['runtime'] ] = true;
					$live['app'][ $manifest['app'] ]         = true;
				}
				$doomed = array();
				foreach ( $live as $dir => $names ) {
					$entries = @scandir( $root . '/' . $dir ) ?: array(); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
					sort( $entries, SORT_STRING );
					foreach ( $entries as $name ) {
						if ( 'ready' === $dir && str_ends_with( $name, '.progress.json' ) ) {
							$id = substr( $name, 0, -14 );
						} elseif ( str_ends_with( $name, '.json' ) ) {
							$id = substr( $name, 0, -5 );
						} elseif ( 'build' === $dir && str_ends_with( $name, '.php' ) ) {
							$id = substr( $name, 0, -4 );
						} else {
							$id = $name;
						}
						if ( self::validId( $id ) && ! isset( $names[ $id ] ) ) {
							if ( 'build' === $dir && str_ends_with( $name, '.json' ) && self::is_legacy_manifest( $root . '/build/' . $name, $id ) ) {
								continue;
							}
							$doomed[] = $root . '/' . $dir . '/' . $name;
						}
					}
				}
				if ( ! $dry ) {
					foreach ( $doomed as $path ) {
						// Out of the store first: a reader sees the whole tree or none of it.
						$trash = self::staging( $root, 'gc' );
						if ( ! rename( $path, $trash ) ) {
							throw new \RuntimeException( "Cannot collect $path" );
						}
						self::remove( $trash );
					}
					// Staging left by an interrupted writer; every live writer holds this lock.
					foreach ( @scandir( $root . '/.tmp' ) ?: array() as $name ) { // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
						if ( '.' !== $name && '..' !== $name ) {
							self::remove( $root . '/.tmp/' . $name );
						}
					}
					foreach ( array_keys( self::$manifests ) as $key ) {
						if ( str_starts_with( $key, $root . "\0" ) ) {
							unset( self::$manifests[ $key ] );
						}
					}
				}
				return $doomed;
			};

			return $locked ? $run() : self::locked( $root, $run );
		}

		/** Run $fn holding flock(<root>/.lock), the compiler's writer lock. */
		public static function locked( string $root, callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
			self::directories( $root );
			$handle = fopen( $root . '/.lock', 'c' );
			if ( false === $handle || ! flock( $handle, LOCK_EX ) ) {
				throw new \RuntimeException( 'Cannot lock the SpacePress build store' );
			}
			try {
				return $fn();
			} finally {
				flock( $handle, LOCK_UN );
				fclose( $handle );
			}
		}

		/** Pre-release build manifests (`typedpress.build.v1`) stay in `build/` as read-only history records. */
		private static function is_legacy_manifest( string $path, string $id ): bool {
			$bytes = @file_get_contents( $path );
			if ( ! is_string( $bytes ) || ! hash_equals( $id, hash( 'sha256', $bytes ) ) ) {
				return false;
			}
			$decoded = json_decode( $bytes, true, 16 );

			return is_array( $decoded ) && ( $decoded['format'] ?? null ) === 'typedpress.build.v1';
		}

		private static function directories( string $root ): void {
			foreach ( array( 'runtime', 'app', 'build', 'ready', '.tmp' ) as $dir ) {
				if ( ! is_dir( $root . '/' . $dir ) && ! @mkdir( $root . '/' . $dir, 0755, true ) && ! is_dir( $root . '/' . $dir ) ) {
					throw new \RuntimeException( "Cannot create the SpacePress build store at $root" );
				}
			}
		}

		private static function staging( string $root, string $purpose ): string {
			return $root . '/.tmp/' . $purpose . '-' . getmypid() . '-' . bin2hex( random_bytes( 8 ) );
		}

		private static function remove( string $path ): void {
			if ( is_dir( $path ) && ! is_link( $path ) ) {
				foreach ( scandir( $path ) ?: array() as $name ) { // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
					if ( '.' !== $name && '..' !== $name ) {
						self::remove( $path . '/' . $name );
					}
				}
				rmdir( $path );
			} elseif ( file_exists( $path ) || is_link( $path ) ) {
				unlink( $path );
			}
		}
	}

	/** Mounts exactly one build per request, then initializes it once per site. */
	// phpcs:ignore Generic.Files.OneObjectStructurePerFile.MultipleFound -- Keep the existing autoload and declaration layout.
	final class Loader {

		/** Plugins a sealed site never runs ({@see \SpacePress\Wp\Sealed::DENIED}, the compiler's `SEALED_DENIED`). */
		public const SEALED_DENIED = array( 'vip-block-data-api', 'vip-decoupled-bundle' );

		/** Action Scheduler hook for background seeding deferred from synchronous deploy activation. */
		public const DEFERRED_SEED_HOOK = 'sp_deploy_seed';
		/** Option recording a deferred deploy seed until the target build actually runs it. */
		public const PENDING_SEED_OPTION = 'sp_pending_deploy_seed';

		private static ?array $loaded              = null;
		private static ?\SpacePress\Schema $schema = null;
		private static bool $seed_hook_registered  = false;

		/**
		 * Select and prepare one build before plugins_loaded; it mounts at plugins_loaded priority 1.
		 *
		 * Options: `variables` (array<string,string>: the app's only runtime variables; missing means none),
		 * `users` (load spacepress-identity
		 * even without an auth collection), `beforeIdentity` (callable run just before spacepress-identity loads),
		 * `url` (the base URL of `$root`), `assetUrl` (optional callback for a host that also serves
		 * compact asset paths, see {@see asset_paths()}), `inspect` (mount it to inspect, not
		 * to serve: the app's compiled WordPress hooks are not registered, so nothing of the app's own code
		 * runs; see {@see inspect()}), `preview` (bool: this request serves a preview binding, which runs on
		 * its own database; the seed then queues no webhooks or mail; see {@see \SpacePress\Preview}).
		 */
		public static function load( string $root, string $build, array $options = array() ): void {
			$root = rtrim( $root, '/' );
			if ( null !== self::$loaded ) {
				if ( self::$loaded['root'] === $root && self::$loaded['build'] === $build ) {
					return;
				}
				throw new \RuntimeException( 'Only one SpacePress build may load in a request' );
			}
			if ( class_exists( \SpacePress\Wp\Runtime::class, false ) ) {
				throw new \RuntimeException( 'A site-wide SpacePress runtime is already loaded; only one SpacePress app can be active' );
			}
			if ( did_action( 'init' ) > 0 ) {
				throw new \RuntimeException( 'Load a SpacePress build before WordPress initializes' );
			}
			$variables = $options['variables'] ?? array();
			if ( ! is_array( $variables ) ) {
				throw new \InvalidArgumentException( 'Runtime variables must map names to strings' );
			}
			$preview = array_key_exists( 'preview', $options ) ? $options['preview'] : false;
			if ( ! is_bool( $preview ) ) {
				throw new \InvalidArgumentException( 'preview must be true or false' );
			}
			$before = $options['beforeIdentity'] ?? null;
			if ( null !== $before && ! is_callable( $before ) ) {
				throw new \InvalidArgumentException( 'beforeIdentity must be callable' );
			}
			$asset_url = $options['assetUrl'] ?? null;
			if ( null !== $asset_url && ! is_callable( $asset_url ) ) {
				throw new \InvalidArgumentException( 'assetUrl must be callable' );
			}
			$mounts   = null;
			$manifest = Store::manifestFast( $root, $build, $mounts );
			$runtime  = $root . '/runtime/' . $manifest['runtime'];
			$app      = $root . '/app/' . $manifest['app'] . '/plugins/spacepress-app-' . $manifest['name'];
			if ( ! is_file( $runtime . '/spacepress-runtime/sp/bootstrap.php' ) || ! is_file( $app . '/sp/app/schema.php' ) ) {
				throw new \RuntimeException( "SpacePress build $build is incomplete" );
			}
			self::$loaded = array(
				'root'      => $root,
				'build'     => $build,
				'manifest'  => $manifest,
				'inspect'   => ! empty( $options['inspect'] ),
				'assetsDir' => is_string( $options['assetsDir'] ?? null ) && '' !== $options['assetsDir'] ? rtrim( $options['assetsDir'], '/\\' ) : null,
				'preview'   => $preview,
				'hostAssets' => null !== $asset_url,
			);
			// Restrict lookup before feature registration, schema loading, or app boot.
			require_once $runtime . '/spacepress-runtime/sp/Env.php';
			\SpacePress\Env::isolate( $variables );
			require_once $runtime . '/spacepress-runtime/sp/bootstrap.php';
			// A build compiled before the switch has no Preview class; it seeds as
			// production does, as it always has.
			if ( class_exists( \SpacePress\Preview::class ) ) {
				\SpacePress\Preview::bind( $preview );
			}
			self::$schema = \SpacePress\Schema::load( $app . '/sp/app/schema.php' );
			if ( self::$schema->commerce() !== null ) {
				require_once $runtime . '/spacepress-commerce.php';
			}
			$identity                 = ! empty( $options['users'] ) || ( self::$schema->auth()['collection'] ?? null ) !== null;
			self::$loaded['identity'] = $identity;
			$url                      = $options['url'] ?? null;
			if ( is_string( $url ) && '' !== $url ) {
				self::map_urls( $root, $manifest, rtrim( $url, '/' ), $asset_url, $mounts );
			}
			$mount = static function () use ( $runtime, $app, $manifest, $variables, $identity, $before ): void {
				if ( $identity ) {
					if ( null !== $before ) {
						$before();
					}
					require_once $runtime . '/spacepress-identity/spacepress-identity.php';
				}
				// A runtime schema reads site options, including filters registered while WordPress boots.
				$schema = self::schema();
				\SpacePress\Wp\Runtime::mount( $runtime . '/spacepress-runtime/spacepress-runtime.php', $app, $variables, method_exists( $schema, 'runtimeSchema' ) && $schema->runtimeSchema() === null ? $schema : null );
				if ( $manifest['admin'] ) {
					require_once $runtime . '/spacepress-admin/spacepress-admin.php';
				}
			};
			if ( doing_action( 'plugins_loaded' ) || did_action( 'plugins_loaded' ) > 0 ) {
				$mount();
			} else {
				add_action( 'plugins_loaded', $mount, 1 );
			}
			if ( ! self::$seed_hook_registered ) {
				self::$seed_hook_registered = true;
				add_action( self::DEFERRED_SEED_HOOK, array( self::class, 'runDeferredSeed' ), 10, 3 );
				add_action( 'init', array( self::class, 'ensureDeferredSeed' ), 20 );
			}
		}

		/**
		 * A sealed build's plugin allow-list (`sealed: true` in its config), by directory slug, or null
		 * when the build isn't sealed. A host enforces it before any plugin loads (docs/sealed.md): it
		 * filters what WordPress reads as its active plugins ({@see allowedPlugins()}), and ships only its
		 * own must-use plugins and drop-ins. SpacePress never enforces it itself.
		 *
		 * @return ?list<string>
		 */
		public static function sealed( string $root, string $build ): ?array {
			$manifest = Store::manifest( rtrim( $root, '/' ), $build );

			return isset( $manifest['sealed'] ) ? $manifest['sealed'] : null;
		}

		/**
		 * The entries of `active_plugins` (or the keys of the network's `active_sitewide_plugins`) a sealed
		 * build lets load: a listed plugin's main file, `<slug>/<file>.php`. Anything else is left out: a
		 * single file in the plugins directory, a file deeper inside a plugin, a path with `..`.
		 *
		 * For a host's own early code, where `add_filter()` exists and WordPress hasn't read its plugin
		 * list yet: a must-use plugin of the host's, or its `sunrise.php`. Filter with
		 * `option_active_plugins`, which changes what loads in this request, and pair it with
		 * {@see keepUnlisted()}: WordPress writes the option back from the filtered value when a plugin is
		 * next activated or deactivated, which would otherwise drop the unlisted entries from storage.
		 *
		 * @param list<string> $active
		 * @param list<string> $allowed
		 * @return list<string>
		 */
		public static function allowedPlugins( array $active, array $allowed ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
			// Never a plugin that serves stored content around SpacePress's read rules, even if a list names it.
			$allowed = array_diff_key( array_fill_keys( $allowed, true ), array_fill_keys( self::SEALED_DENIED, true ) );

			return array_values(
				array_filter(
					$active,
					static function ( $plugin ) use ( $allowed ): bool {
						return is_string( $plugin ) && preg_match( '#\A([^/]+)/[^/]+\.php\z#D', $plugin, $m ) === 1
						&& '..' !== $m[1] && '.' !== $m[1] && isset( $allowed[ $m[1] ] );
					}
				)
			);
		}

		/**
		 * The value to store for `active_plugins` when WordPress writes it while a host filters reads with
		 * {@see allowedPlugins()}: the new value plus the stored entries the filter hid, so sealing a site
		 * never removes a plugin from its stored list. For `pre_update_option_active_plugins`, with the
		 * stored value read around the filter (`$wpdb`, or `get_option` with the filter removed).
		 *
		 * @param list<string> $new what WordPress is about to store
		 * @param list<string> $stored what is stored now, unfiltered
		 * @param list<string> $allowed
		 * @return list<string>
		 */
		public static function keepUnlisted( array $new, array $stored, array $allowed ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.newFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
			$hidden = array_values( array_diff( array_filter( $stored, 'is_string' ), self::allowedPlugins( $stored, $allowed ) ) );
			$kept   = array_values( array_unique( array_merge( array_values( array_filter( $new, 'is_string' ) ), $hidden ) ) );
			sort( $kept );

			return $kept;
		}

		/** The loaded build's schema; available as soon as load() returns. */
		public static function schema(): \SpacePress\Schema {
			if ( null === self::$schema ) {
				throw new \LogicException( 'Load a SpacePress build first' );
			}
			return self::$schema;
		}

		/** Whether this request mounted its build to inspect it (`inspect` in {@see load()}). */
		public static function inspecting(): bool {
			return ( self::$loaded['inspect'] ?? false ) === true;
		}

		/** `{root, build, manifest, identity, inspect, preview}` of this request's build, or null. */
		public static function loaded(): ?array {
			return self::$loaded;
		}

		/**
		 * Prepare this site for the loaded build: system tables and the app's pending migrations (forward
		 * only), identity maintenance, the content seed, then the ready marker. Replaces activation hooks.
		 * A build that is already ready returns its stored receipt and changes nothing.
		 *
		 * Progress is checkpointed after each phase in `ready/<build>.progress.json` so an interrupted
		 * activation resumes cleanly without repeating finished phases. A deterministic content or
		 * schema refusal during seeding rolls back every collection and throws
		 * {@see \SpacePress\Sync\SeedRefused} without writing `ready/<build>.json`.
		 *
		 * Options:
		 * - `phase` (`'all'` default, `'migrate'`, `'seed'`): run all phases or stop after migrations.
		 * - `deferSeed` (bool, default false): when Action Scheduler is initialized, queue heavy seeding
		 *   into an async Action Scheduler job (`sp_deploy_seed`) instead of blocking the HTTP request.
		 * - `editsInCode` (list<string>): for a host that can put an earlier version back. The list in the
		 *   receipt of the live version, or of the version that this one restores; empty when that has
		 *   none. The receipt then has the list of this version: which of the editors' changes its code
		 *   has. Without the option the site's database says it, for every version at once.
		 *
		 * @param array{phase?: string, deferSeed?: bool, editsInCode?: list<string>} $options
		 * @return array{migrations: list<string>, seed: ?array}
		 */
		public static function initialize( string $root, string $build, array $options = array() ): array {
			$root = rtrim( $root, '/' );
			if ( ! self::is_loaded( $root, $build ) ) {
				throw new \LogicException( 'Load this SpacePress build before initializing it' );
			}
			if ( self::$loaded['inspect'] ) {
				throw new \LogicException( 'A build mounted to inspect is not initialized: load it again without `inspect`' );
			}
			$phase = is_string( $options['phase'] ?? null ) ? $options['phase'] : 'all';
			if ( ! in_array( $phase, array( 'all', 'migrate', 'seed' ), true ) ) {
				throw new \InvalidArgumentException( "Invalid SpacePress initialization phase: $phase" );
			}
			$defer_seed = ! empty( $options['deferSeed'] );
			$lists      = is_array( $options['editsInCode'] ?? null );
			$edits      = static fn (): array => $lists ? array( 'editsInCode' => \SpacePress\Wp\EditableTsx::list_edits( $options['editsInCode'] ) ) : array();
			$receipt    = Store::receipt( $root, $build );
			if ( null !== $receipt ) {
				if ( 'migrate' !== $phase && is_array( $receipt['seed'] ?? null ) && ! empty( $receipt['seed']['deferred'] ) ) {
					// Record the counts before dropping the pending entry, so a failed write leaves the deferred job to finish it.
					$seed            = self::seed( $root, $build, $defer_seed );
					$receipt['seed'] = $seed ?? $receipt['seed'];
					if ( null !== $seed && empty( $seed['deferred'] ) ) {
						$receipt['seededAt'] = gmdate( 'c' );
						Store::writeJson( $root, 'ready/' . $build . '.json', $receipt );
					}
					if ( empty( $seed['deferred'] ) ) {
						self::clear_pending_seed( $root, $build );
					}
				}
				if ( 'migrate' !== $phase && $lists ) {
					// The build goes live again after another one, and its code is meant.
					self::require_mounted();
					Store::writeJson( $root, 'ready/' . $build . '.json', $edits() + $receipt ); // A host that deploys holds the store's lock.
				}

				return array(
					'migrations' => $receipt['migrations'] ?? array(),
					'seed'       => $receipt['seed'] ?? null,
				);
			}
			self::require_mounted();
			$progress_rel  = 'ready/' . $build . '.progress.json';
			$progress_path = $root . '/' . $progress_rel;
			$progress      = array(
				'brand'      => false,
				'identity'   => false,
				'runtime'    => false,
				'migrations' => array(),
			);
			if ( is_file( $progress_path ) ) {
				$decoded = json_decode( (string) @file_get_contents( $progress_path ), true );
				if ( is_array( $decoded ) ) {
					$progress = array_merge( $progress, $decoded );
				}
			}
			if ( 'seed' === $phase && ( empty( $progress['brand'] ) || empty( $progress['identity'] ) || empty( $progress['runtime'] ) ) ) {
				throw new \RuntimeException( "Cannot run seed phase for SpacePress build $build before migrations and runtime setup complete" );
			}
			if ( 'seed' !== $phase ) {
				// Phase 1: storage under the pre-release name moves before identity or the app read it.
				if ( empty( $progress['brand'] ) ) {
					\SpacePress\Wp\BrandUpgrade::ensure( \SpacePress\Wp\Runtime::plugin()->schema );
					$progress['brand'] = true;
					Store::writeJson( $root, $progress_rel, $progress );
				}
				// Phase 2: identity's tables first; the app's migration provisions its guest role and client in them.
				if ( empty( $progress['identity'] ) ) {
					if ( self::$loaded['identity'] ) {
						\SpacePress\Identity\Plugin::install();
					}
					$progress['identity'] = true;
					Store::writeJson( $root, $progress_rel, $progress );
				}
				// Phase 3: system tables, migrations, runtime installation, and identity maintenance schedule.
				if ( empty( $progress['runtime'] ) ) {
					$edits(); // The runtime writes no note for a version that has a list.
					$migrations = \SpacePress\Wp\Runtime::initialize();
					if ( self::$loaded['identity'] && ! wp_next_scheduled( 'sp_identity_maintenance' ) ) {
						$scheduled = wp_schedule_event( time() + 60, 'hourly', 'sp_identity_maintenance', array(), true );
						if ( true !== $scheduled ) {
							throw new \RuntimeException( 'Cannot schedule SpacePress identity maintenance' );
						}
					}
					$progress['runtime']    = true;
					$progress['migrations'] = array_values( $migrations );
					Store::writeJson( $root, $progress_rel, $progress );
				}
			}
			$migrations = is_array( $progress['migrations'] ?? null ) ? array_values( $progress['migrations'] ) : array();
			if ( 'migrate' === $phase ) {
				return array(
					'migrations' => $migrations,
					'seed'       => null,
				);
			}
			// Phase 4: content seed (either deferred to Action Scheduler for large HTTP deploys or inline).
			$result = array(
				'migrations' => $migrations,
				'seed'       => self::seed( $root, $build, $defer_seed ),
			);
			Store::writeJson(
				$root,
				'ready/' . $build . '.json',
				array(
					'build'         => $build,
					'initializedAt' => gmdate( 'c' ),
				) + $result + $edits() // Again: an editor can have saved meanwhile.
			);
			if ( empty( $result['seed']['deferred'] ) ) {
				self::clear_pending_seed( $root, $build );
			}
			@unlink( $progress_path );
			return $result;
		}

		/**
		 * For a build that was initialized before and goes live again after another one: gives the site back
		 * the Pages that its code has. The receipt stays as it is. Call it twice:
		 * - `phase` 'close' before visitors reach the build. It only takes from them what the build keeps from
		 *   them, so the live build can stay live if the switch fails. While a returned step has `closes`,
		 *   don't switch.
		 * - `phase` 'all' (the default) right after the switch: Pages open again, titles and texts.
		 * When the switch fails after 'close', restore the build that stays live.
		 *
		 * @param array{phase?: string} $options
		 * @return list<array{kind: string, id: string, state: string, closes?: true}> what is still to do
		 */
		public static function restore( string $root, string $build, array $options = array() ): array {
			$phase = $options['phase'] ?? 'all';
			if ( ! in_array( $phase, array( 'close', 'all' ), true ) ) {
				throw new \InvalidArgumentException( 'Invalid SpacePress restore phase' );
			}
			$root = rtrim( $root, '/' );
			if ( ! self::is_loaded( $root, $build ) || self::$loaded['inspect'] || null === Store::receipt( $root, $build ) ) {
				throw new \LogicException( 'Load an initialized SpacePress build before restoring it' );
			}
			self::require_mounted();

			return \SpacePress\Wp\Runtime::restore( 'close' === $phase );
		}

		/** Whether this request loaded `$build` from `$root`. */
		private static function is_loaded( string $root, string $build ): bool {
			return null !== self::$loaded && self::$loaded['root'] === $root && self::$loaded['build'] === $build;
		}

		private static function require_mounted(): void {
			if ( ! class_exists( \SpacePress\Wp\Runtime::class, false ) || ! \SpacePress\Wp\Runtime::managed() || \SpacePress\Wp\Runtime::plugin() === null ) {
				throw new \RuntimeException( 'The SpacePress build did not mount; WordPress must reach plugins_loaded first' );
			}
		}

		/** The loaded build's seed directory. */
		private static function seed_dir( string $root ): string {
			return $root . '/app/' . self::$loaded['manifest']['app'] . '/seed';
		}

		/**
		 * Seed the loaded build's content: queued to Action Scheduler when `$defer` and it is available,
		 * else inline. The caller clears the pending record when the seed is no longer deferred.
		 */
		private static function seed( string $root, string $build, bool $defer ): ?array {
			$seed = self::seed_dir( $root );
			if ( ! is_dir( $seed ) ) {
				return null;
			}
			$runtime = (string) self::$loaded['manifest']['runtime'];
			if ( $defer && self::can_defer_seed() ) {
				return self::queue_deferred_seed( $root, $build, $runtime, $seed );
			}

			return self::run_seed( $seed, $runtime );
		}

		/** Whether the deferred seed with these arguments is already waiting in Action Scheduler. */
		private static function seed_scheduled( array $args ): bool {
			return function_exists( 'as_has_scheduled_action' ) && as_has_scheduled_action( self::DEFERRED_SEED_HOOK, $args, 'spacepress' );
		}

		private static function can_defer_seed(): bool {
			return function_exists( 'as_enqueue_async_action' )
				&& class_exists( \ActionScheduler::class )
				&& \ActionScheduler::is_initialized();
		}

		private static function pending_seed_key( string $root, string $build ): string {
			return $build . ':' . hash( 'sha256', rtrim( $root, '/' ) );
		}

		/**
		 * Reads pending deferred-seed records keyed by build+root, normalizing any legacy single-record option.
		 *
		 * @return array<string, array{root: string, build: string, runtime: string}>
		 */
		private static function read_pending_seeds( bool $fresh = false ): array {
			if ( $fresh ) {
				wp_cache_delete( self::PENDING_SEED_OPTION, 'options' );
			}
			$raw = get_option( self::PENDING_SEED_OPTION );
			if ( ! is_array( $raw ) ) {
				return array();
			}
			if ( isset( $raw['root'], $raw['build'], $raw['runtime'] ) && is_string( $raw['build'] ) ) {
				$root = rtrim( (string) $raw['root'], '/' );
				$key  = self::pending_seed_key( $root, $raw['build'] );

				return array(
					$key => array(
						'root'    => $root,
						'build'   => $raw['build'],
						'runtime' => (string) $raw['runtime'],
					),
				);
			}
			$entries = array();
			foreach ( $raw as $key => $entry ) {
				if ( is_array( $entry ) && is_string( $entry['root'] ?? null ) && is_string( $entry['build'] ?? null ) && is_string( $entry['runtime'] ?? null ) ) {
					$root = rtrim( $entry['root'], '/' );
					if ( '' !== $root && '' !== $entry['build'] && '' !== $entry['runtime'] ) {
						$entries[ (string) $key ] = array(
							'root'    => $root,
							'build'   => $entry['build'],
							'runtime' => $entry['runtime'],
						);
					}
				}
			}

			return $entries;
		}

		/** Persist pending deferred seed metadata per (root, build) and enqueue the Action Scheduler job (or run inline on failure). */
		private static function queue_deferred_seed( string $root, string $build, string $runtime, string $seed ): array {
			$root    = rtrim( $root, '/' );
			$args    = array( $root, $build, $runtime );
			$entries = self::read_pending_seeds( true );
			$entries[ self::pending_seed_key( $root, $build ) ] = array(
				'root'    => $root,
				'build'   => $build,
				'runtime' => $runtime,
			);
			update_option( self::PENDING_SEED_OPTION, $entries, true );
			if ( self::seed_scheduled( $args ) ) {
				return array( 'deferred' => true );
			}
			$action_id = as_enqueue_async_action( self::DEFERRED_SEED_HOOK, $args, 'spacepress' );
			if ( 0 === $action_id ) {
				// Fall back to inline seeding if Action Scheduler refused to enqueue.
				return self::run_seed( $seed, $runtime );
			}

			return array(
				'deferred' => true,
				'actionId' => $action_id,
			);
		}

		private static function clear_pending_seed( string $root, string $build ): void {
			$entries = self::read_pending_seeds( true );
			$key     = self::pending_seed_key( $root, $build );
			if ( ! isset( $entries[ $key ] ) ) {
				return;
			}
			unset( $entries[ $key ] );
			if ( array() === $entries ) {
				delete_option( self::PENDING_SEED_OPTION );
			} else {
				update_option( self::PENDING_SEED_OPTION, $entries, true );
			}
		}

		/**
		 * Re-enqueues a pending deferred deploy seed once the target build is live and mounted,
		 * ensuring an action that raced before activation, was dropped, or was restored via rollback
		 * is never silently lost.
		 */
		public static function ensureDeferredSeed(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name style.
			if ( null === self::$loaded || ! empty( self::$loaded['inspect'] ) || ! self::can_defer_seed() ) {
				return;
			}
			$entries = self::read_pending_seeds();
			$key     = self::pending_seed_key( (string) self::$loaded['root'], (string) self::$loaded['build'] );
			$entry   = $entries[ $key ] ?? null;
			if ( ! is_array( $entry ) ) {
				return;
			}
			$args = array( $entry['root'], $entry['build'], $entry['runtime'] );
			if ( ! self::seed_scheduled( $args ) ) {
				as_enqueue_async_action( self::DEFERRED_SEED_HOOK, $args, 'spacepress' );
			}
		}

		/** Execute the build's seed directory synchronously. */
		private static function run_seed( string $seed, string $runtime ): array {
			$plugin = \SpacePress\Wp\Runtime::plugin();
			$run    = new \ReflectionMethod( \SpacePress\Sync\Seed::class, 'run' );
			if ( $run->getNumberOfParameters() < 5 ) {
				return \SpacePress\Wp\Migrator::locked(
					$plugin->connection(),
					'seed',
					static function () use ( $plugin, $seed ): array {
						// An older runtime writes records without updating receipts.
						delete_option( 'sp_' . $plugin->schema->name() . '_seed_collections' );
						return \SpacePress\Sync\Seed::run( $plugin, $seed );
					}
				);
			}

			return \SpacePress\Sync\Seed::run( $plugin, $seed, false, null, true, $runtime );
		}

		/**
		 * Action Scheduler callback (`sp_deploy_seed`): runs deferred content seeding in the background.
		 * Verifies under the deployment lock that the target build is still live before running seed
		 * writes, commits the updated receipt under `Store::locked()`, and clears only this build's
		 * pending entry afterwards.
		 */
		public static function runDeferredSeed( string $root, string $build, string $runtime ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name style.
			$root = rtrim( $root, '/' );
			if ( ! self::is_loaded( $root, $build ) || ! class_exists( \SpacePress\Wp\Runtime::class, false ) || \SpacePress\Wp\Runtime::plugin() === null ) {
				// Another worker may still have the previous build loaded before/during cutover.
				// Only reschedule promptly when this build is actually live; if another build is live,
				// leave this build's pending record intact so rollback resumes it via ensureDeferredSeed().
				$entries = self::read_pending_seeds( true );
				$key     = self::pending_seed_key( $root, $build );
				wp_cache_delete( 'sp_live_build', 'options' );
				$live = get_option( 'sp_live_build' );
				if ( isset( $entries[ $key ] ) && $live === $build && function_exists( 'as_schedule_single_action' ) ) {
					$args = array( $root, $build, $runtime );
					if ( ! self::seed_scheduled( $args ) ) {
						as_schedule_single_action( time() + 5, self::DEFERRED_SEED_HOOK, $args, 'spacepress' );
					}
				}

				return null;
			}
			$seed = self::seed_dir( $root );

			$execute = static function () use ( $root, $build, $runtime, $seed ): ?array {
				wp_cache_delete( 'sp_live_build', 'options' );
				wp_cache_delete( 'alloptions', 'options' );
				$site = class_exists( \SpacePressPlugin\Site::class, false );
				$live = $site ? \SpacePressPlugin\Site::live() : get_option( 'sp_live_build' );
				// Another build became live before we acquired the lock; leave this build's pending work intact.
				// Under the plugin a site with no live build has nothing to seed either.
				if ( $site ? $live !== $build : ( is_string( $live ) && Store::validId( $live ) && $live !== $build ) ) {
					return null;
				}
				if ( ! is_dir( $seed ) ) {
					self::clear_pending_seed( $root, $build );

					return null;
				}
				try {
					$counts = self::run_seed( $seed, $runtime );
				} catch ( \SpacePress\Sync\SeedRefused $refused ) {
					self::commit_receipt(
						$root,
						$build,
						array(
							'seed'      => array( 'refused' => \SpacePress\App::problem( $refused ) ),
							'refusedAt' => gmdate( 'c' ),
						)
					);
					self::clear_pending_seed( $root, $build );

					throw $refused;
				}
				self::commit_receipt(
					$root,
					$build,
					array(
						'seed'     => $counts,
						'seededAt' => gmdate( 'c' ),
					)
				);
				self::clear_pending_seed( $root, $build );

				return $counts;
			};

			if ( class_exists( \SpacePressPlugin\Site::class, false ) ) {
				return \SpacePressPlugin\Site::locked( $execute, 'deploy', 30, 300, false );
			}
			$plugin   = \SpacePress\Wp\Runtime::plugin();
			$conn     = $plugin->connection();
			$lock_key = 'spacepress:site:' . substr( hash( 'sha256', DB_NAME . ':' . $conn->prefix() . ':deploy' ), 0, 40 );

			return $conn->locked( $lock_key, 30, $execute, 300 );
		}

		/**
		 * Merge `$fields` into the build's receipt, still holding the deploy lease when the plugin hosts
		 * this build. The store flock is held across the read and write so GC cannot sweep `.tmp` before rename.
		 */
		private static function commit_receipt( string $root, string $build, array $fields ): void {
			if ( class_exists( \SpacePressPlugin\Site::class, false ) && method_exists( \SpacePressPlugin\Site::class, 'assertLease' ) ) {
				\SpacePressPlugin\Site::assertLease( 'deploy' );
			}
			Store::locked(
				$root,
				static function () use ( $root, $build, $fields ): void {
					$receipt = Store::receipt( $root, $build );
					if ( is_array( $receipt ) ) {
						Store::writeJson( $root, 'ready/' . $build . '.json', array_merge( $receipt, $fields ) );
					}
				}
			);
		}

		/**
		 * What {@see initialize()} would run for the loaded build on this site, computed without
		 * writing anything ({@see \SpacePress\Wp\Runtime::inspect()}). `$drops` are the `--drop` confirmations
		 * the schema check would take.
		 *
		 * @param array<string, int> $drops
		 */
		public static function inspect( string $root, string $build, array $drops = array() ): array {
			$root = rtrim( $root, '/' );
			if ( ! self::is_loaded( $root, $build ) ) {
				throw new \LogicException( 'Load this SpacePress build before inspecting it' );
			}
			self::require_mounted();

			return array(
				'build'    => $build,
				'manifest' => self::$loaded['manifest'],
				'seed'     => is_dir( self::seed_dir( $root ) ),
			) + \SpacePress\Wp\Runtime::inspect( $drops );
		}

		/**
		 * Store directory to compact directory for the selected build's browser files.
		 * The host decides which files are public. Its optional assetUrl($compact, $store)
		 * returns the URL it can serve, or null to keep the ordinary store URL. Both
		 * arguments are relative paths and may name a directory (plugin_dir_url).
		 *
		 * @return array<string,string>
		 */
		public static function asset_paths( array $manifest, ?array $mounts = null ): array {
			// A URL-safe prefix of the first 96 bits. Keep the rest of the tree
			// intact so module imports and CSS still resolve relative to their file.
			$token = static fn ( string $hash ): string => strtr( base64_encode( hex2bin( substr( $hash, 0, 24 ) ) ), '+/', '-_' );
			// Retained builds and stores uploaded without a PHP cache use the original
			// directory map. A malformed cache cannot introduce new public directories.
			$app     = 'app/plugins/spacepress-app-' . $manifest['name'];
			$allowed = array(
				'runtime'               => 'r-{runtime}',
				$app . '/sp/app/assets' => '{app}/assets',
				$app . '/sp/app/client' => '{app}/client',
				$app . '/public'        => '{app}/public',
			);

			$mounts ??= $allowed;
			if ( count( $allowed ) !== count( $mounts ) ) {
				return array();
			}
			$tokens = array(
				'{app}'     => $token( $manifest['app'] ),
				'{runtime}' => $token( $manifest['runtime'] ),
			);
			$paths  = array();
			foreach ( $mounts as $path => $alias ) {
				if ( ! isset( $allowed[ $path ] ) || $allowed[ $path ] !== $alias ) {
					return array();
				}
				$kind = 'runtime' === $path ? 'runtime' : 'app';
				$paths[ $kind . '/' . $manifest[ $kind ] . substr( $path, strlen( $kind ) ) ] = strtr( $alias, $tokens );
			}
			return $paths;
		}

		/** plugins_url() receives __FILE__ after PHP has resolved any shared store symlinks. */
		private static function map_urls( string $root, array $manifest, string $url, ?callable $asset_url, ?array $mounts ): void {
			$prefixes = array();
			foreach ( array( 'runtime', 'app' ) as $kind ) {
				$tree = $kind . '/' . $manifest[ $kind ] . '/';
				$dir  = $root . '/' . $tree;
				$real = realpath( $dir );

				$prefixes[ wp_normalize_path( $dir ) ] = $tree;
				if ( false !== $real ) {
					$prefixes[ wp_normalize_path( $real ) . '/' ] = $tree;
				}
			}
			$paths = null === $asset_url ? array() : self::asset_paths( $manifest, $mounts );
			add_filter(
				'plugins_url',
				static function ( string $result, string $path, string $plugin ) use ( $prefixes, $url, $paths, $asset_url ): string {
					$plugin = wp_normalize_path( $plugin );
					foreach ( $prefixes as $prefix => $tree ) {
						if ( ! str_starts_with( $plugin, $prefix ) ) {
							continue;
						}
						$dir      = dirname( $tree . substr( $plugin, strlen( $prefix ) ) );
						$relative = $dir . ( '' !== $path ? '/' . ltrim( $path, '/' ) : '' );
						foreach ( $paths as $base => $alias ) {
							if ( $relative === $base || str_starts_with( $relative, $base . '/' ) ) {
								$compact = $alias . substr( $relative, strlen( $base ) );
								return $asset_url( $compact, $relative ) ?? $url . '/' . $relative;
							}
						}
						return $url . '/' . $relative;
					}
					return $result;
				},
				10,
				3
			);
		}
	}

}
