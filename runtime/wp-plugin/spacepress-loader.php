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

	final class Store {

		public const FORMAT = 'spacepress.build.v1';

		public static function validId( mixed $id ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
			return is_string( $id ) && preg_match( '/\A[0-9a-f]{64}\z/D', $id ) === 1;
		}

		public static function manifest( string $root, string $build ): array {
			if ( ! self::validId( $build ) ) {
				throw new \InvalidArgumentException( 'Invalid SpacePress build ID' );
			}
			$bytes = @file_get_contents( $root . '/build/' . $build . '.json' );
			if ( ! is_string( $bytes ) ) {
				throw new \RuntimeException( "Unknown SpacePress build $build" );
			}
			if ( ! hash_equals( $build, hash( 'sha256', $bytes ) ) ) {
				throw new \RuntimeException( "SpacePress build $build does not match its ID" );
			}
			$manifest = json_decode( $bytes, true, 16, JSON_THROW_ON_ERROR );
			if ( ! is_array( $manifest ) || ( $manifest['format'] ?? null ) !== self::FORMAT
			|| ! is_string( $manifest['name'] ?? null ) || preg_match( '/\A[a-z0-9-]+\z/D', $manifest['name'] ) !== 1
			|| ! self::validId( $manifest['runtime'] ?? null ) || ! self::validId( $manifest['app'] ?? null )
			|| ! is_bool( $manifest['identity'] ?? null ) || ! is_bool( $manifest['admin'] ?? null )
			|| ! ( ! array_key_exists( 'sealed', $manifest ) || ( is_array( $manifest['sealed'] ) && array_is_list( $manifest['sealed'] )
				&& array_filter( $manifest['sealed'], static fn ( $s ): bool => ! is_string( $s ) || preg_match( '/\A[a-z0-9._-]+\z/D', $s ) !== 1 ) === array() ) ) ) {
				throw new \RuntimeException( "Invalid SpacePress build manifest $build" );
			}
			return $manifest;
		}

		public static function receipt( string $root, string $build ): ?array {
			if ( ! self::validId( $build ) || ! is_file( $root . '/ready/' . $build . '.json' ) ) {
				return null;
			}
			$receipt = json_decode( (string) file_get_contents( $root . '/ready/' . $build . '.json' ), true, 64, JSON_THROW_ON_ERROR );
			return is_array( $receipt ) ? $receipt : null;
		}

		public static function writeJson( string $root, string $relative, array $value ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
			self::directories( $root );
			$staged = self::staging( $root, 'json' );
			if ( file_put_contents( $staged, json_encode( $value, JSON_THROW_ON_ERROR | JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES ) . "\n" ) === false
			|| ! rename( $staged, $root . '/' . $relative ) ) {
				@unlink( $staged );
				throw new \RuntimeException( "Cannot write $relative in the SpacePress build store" );
			}
		}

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
						} else {
							$id = str_ends_with( $name, '.json' ) ? substr( $name, 0, -5 ) : $name;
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
						$trash = self::staging( $root, 'gc' );
						if ( ! rename( $path, $trash ) ) {
							throw new \RuntimeException( "Cannot collect $path" );
						}
						self::remove( $trash );
					}
					foreach ( @scandir( $root . '/.tmp' ) ?: array() as $name ) { // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
						if ( '.' !== $name && '..' !== $name ) {
							self::remove( $root . '/.tmp/' . $name );
						}
					}
				}
				return $doomed;
			};

			return $locked ? $run() : self::locked( $root, $run );
		}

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

	// phpcs:ignore Generic.Files.OneObjectStructurePerFile.MultipleFound -- Keep the existing autoload and declaration layout.
	final class Loader {

		public const SEALED_DENIED = array( 'vip-block-data-api', 'vip-decoupled-bundle' );

		public const DEFERRED_SEED_HOOK = 'sp_deploy_seed';
		public const PENDING_SEED_OPTION = 'sp_pending_deploy_seed';

		private static ?array $loaded              = null;
		private static ?\SpacePress\Schema $schema = null;
		private static bool $seed_hook_registered  = false;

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
			$manifest = Store::manifest( $root, $build );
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
			);
			require_once $runtime . '/spacepress-runtime/sp/Env.php';
			\SpacePress\Env::isolate( $variables );
			require_once $runtime . '/spacepress-runtime/sp/bootstrap.php';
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
				self::mapUrls( $root, rtrim( $url, '/' ) );
			}
			$mount = static function () use ( $runtime, $app, $manifest, $variables, $identity, $before ): void {
				if ( $identity ) {
					if ( null !== $before ) {
						$before();
					}
					require_once $runtime . '/spacepress-identity/spacepress-identity.php';
				}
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

		public static function schema(): \SpacePress\Schema {
			if ( null === self::$schema ) {
				throw new \LogicException( 'Load a SpacePress build first' );
			}
			return self::$schema;
		}

		public static function inspecting(): bool {
			return ( self::$loaded['inspect'] ?? false ) === true;
		}

		public static function loaded(): ?array {
			return self::$loaded;
		}

		public static function initialize( string $root, string $build, array $options = array() ): array {
			$root = rtrim( $root, '/' );
			if ( null === self::$loaded || self::$loaded['root'] !== $root || self::$loaded['build'] !== $build ) {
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
			$receipt    = Store::receipt( $root, $build );
			if ( null !== $receipt ) {
				if ( 'migrate' !== $phase && is_array( $receipt['seed'] ?? null ) && ! empty( $receipt['seed']['deferred'] ) ) {
					$seed = $root . '/app/' . self::$loaded['manifest']['app'] . '/seed';
					if ( is_dir( $seed ) ) {
						$runtime = (string) self::$loaded['manifest']['runtime'];
						if ( $defer_seed && self::can_defer_seed() ) {
							$receipt['seed'] = self::queue_deferred_seed( $root, $build, $runtime, $seed );
							if ( empty( $receipt['seed']['deferred'] ) ) {
								$receipt['seededAt'] = gmdate( 'c' );
								Store::writeJson( $root, 'ready/' . $build . '.json', $receipt );
							}
						} else {
							$counts              = self::run_seed( $seed, $runtime );
							$receipt['seed']     = $counts;
							$receipt['seededAt'] = gmdate( 'c' );
							Store::writeJson( $root, 'ready/' . $build . '.json', $receipt );
							self::clear_pending_seed( $root, $build );
						}
					} else {
						self::clear_pending_seed( $root, $build );
					}
				}

				return array(
					'migrations' => $receipt['migrations'] ?? array(),
					'seed'       => $receipt['seed'] ?? null,
				);
			}
			if ( ! class_exists( \SpacePress\Wp\Runtime::class, false ) || ! \SpacePress\Wp\Runtime::managed() || \SpacePress\Wp\Runtime::plugin() === null ) {
				throw new \RuntimeException( 'The SpacePress build did not mount; WordPress must reach plugins_loaded first' );
			}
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
				if ( empty( $progress['brand'] ) ) {
					\SpacePress\Wp\BrandUpgrade::ensure( \SpacePress\Wp\Runtime::plugin()->schema );
					$progress['brand'] = true;
					Store::writeJson( $root, $progress_rel, $progress );
				}
				if ( empty( $progress['identity'] ) ) {
					if ( self::$loaded['identity'] ) {
						\SpacePress\Identity\Plugin::install();
					}
					$progress['identity'] = true;
					Store::writeJson( $root, $progress_rel, $progress );
				}
				if ( empty( $progress['runtime'] ) ) {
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
			$seed    = $root . '/app/' . self::$loaded['manifest']['app'] . '/seed';
			$runtime = (string) self::$loaded['manifest']['runtime'];
			$counts  = null;
			if ( is_dir( $seed ) ) {
				if ( $defer_seed && self::can_defer_seed() ) {
					$counts = self::queue_deferred_seed( $root, $build, $runtime, $seed );
				} else {
					$counts = self::run_seed( $seed, $runtime );
					self::clear_pending_seed( $root, $build );
				}
			} else {
				self::clear_pending_seed( $root, $build );
			}
			$result = array(
				'migrations' => $migrations,
				'seed'       => $counts,
			);
			Store::writeJson(
				$root,
				'ready/' . $build . '.json',
				array(
					'build'         => $build,
					'initializedAt' => gmdate( 'c' ),
				) + $result
			);
			@unlink( $progress_path );
			return $result;
		}

		private static function can_defer_seed(): bool {
			return function_exists( 'as_enqueue_async_action' )
				&& class_exists( \ActionScheduler::class )
				&& \ActionScheduler::is_initialized();
		}

		private static function pending_seed_key( string $root, string $build ): string {
			return $build . ':' . hash( 'sha256', rtrim( $root, '/' ) );
		}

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
			if ( function_exists( 'as_has_scheduled_action' ) && as_has_scheduled_action( self::DEFERRED_SEED_HOOK, $args, 'spacepress' ) ) {
				return array( 'deferred' => true );
			}
			$action_id = as_enqueue_async_action( self::DEFERRED_SEED_HOOK, $args, 'spacepress' );
			if ( 0 === $action_id ) {
				$counts = self::run_seed( $seed, $runtime );
				self::clear_pending_seed( $root, $build );

				return $counts;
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
			if ( ! function_exists( 'as_has_scheduled_action' ) || ! as_has_scheduled_action( self::DEFERRED_SEED_HOOK, $args, 'spacepress' ) ) {
				as_enqueue_async_action( self::DEFERRED_SEED_HOOK, $args, 'spacepress' );
			}
		}

		private static function run_seed( string $seed, string $runtime ): array {
			$plugin = \SpacePress\Wp\Runtime::plugin();
			$run    = new \ReflectionMethod( \SpacePress\Sync\Seed::class, 'run' );
			if ( $run->getNumberOfParameters() < 5 ) {
				return \SpacePress\Wp\Migrator::locked(
					$plugin->connection(),
					'seed',
					static function () use ( $plugin, $seed ): array {
						delete_option( 'sp_' . $plugin->schema->name() . '_seed_collections' );
						return \SpacePress\Sync\Seed::run( $plugin, $seed );
					}
				);
			}

			return \SpacePress\Sync\Seed::run( $plugin, $seed, false, null, true, $runtime );
		}

		public static function runDeferredSeed( string $root, string $build, string $runtime ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name style.
			$root = rtrim( $root, '/' );
			if ( null === self::$loaded || self::$loaded['root'] !== $root || self::$loaded['build'] !== $build
				|| ! class_exists( \SpacePress\Wp\Runtime::class, false ) || \SpacePress\Wp\Runtime::plugin() === null ) {
				$entries = self::read_pending_seeds( true );
				$key     = self::pending_seed_key( $root, $build );
				wp_cache_delete( 'sp_live_build', 'options' );
				$live = get_option( 'sp_live_build' );
				if ( isset( $entries[ $key ] ) && $live === $build && function_exists( 'as_schedule_single_action' ) ) {
					$args = array( $root, $build, $runtime );
					if ( ! function_exists( 'as_has_scheduled_action' ) || ! as_has_scheduled_action( self::DEFERRED_SEED_HOOK, $args, 'spacepress' ) ) {
						as_schedule_single_action( time() + 5, self::DEFERRED_SEED_HOOK, $args, 'spacepress' );
					}
				}

				return null;
			}
			$seed = $root . '/app/' . self::$loaded['manifest']['app'] . '/seed';

			$execute = static function () use ( $root, $build, $runtime, $seed ): ?array {
				wp_cache_delete( 'sp_live_build', 'options' );
				wp_cache_delete( 'alloptions', 'options' );
				$live = class_exists( \SpacePressPlugin\Site::class, false )
					? \SpacePressPlugin\Site::live()
					: get_option( 'sp_live_build' );
				if ( is_string( $live ) && Store::validId( $live ) && $live !== $build ) {
					return null;
				}
				if ( class_exists( \SpacePressPlugin\Site::class, false ) && $live !== $build ) {
					return null;
				}
				if ( ! is_dir( $seed ) ) {
					self::clear_pending_seed( $root, $build );

					return null;
				}
				$counts = self::run_seed( $seed, $runtime );
				if ( class_exists( \SpacePressPlugin\Site::class, false ) && method_exists( \SpacePressPlugin\Site::class, 'assertLease' ) ) {
					\SpacePressPlugin\Site::assertLease( 'deploy' );
				}
				Store::locked(
					$root,
					static function () use ( $root, $build, $counts ): void {
						$receipt = Store::receipt( $root, $build );
						if ( is_array( $receipt ) ) {
							$receipt['seed']     = $counts;
							$receipt['seededAt'] = gmdate( 'c' );
							Store::writeJson( $root, 'ready/' . $build . '.json', $receipt );
						}
					}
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

		public static function inspect( string $root, string $build, array $drops = array() ): array {
			$root = rtrim( $root, '/' );
			if ( null === self::$loaded || self::$loaded['root'] !== $root || self::$loaded['build'] !== $build ) {
				throw new \LogicException( 'Load this SpacePress build before inspecting it' );
			}
			if ( ! class_exists( \SpacePress\Wp\Runtime::class, false ) || ! \SpacePress\Wp\Runtime::managed() || \SpacePress\Wp\Runtime::plugin() === null ) {
				throw new \RuntimeException( 'The SpacePress build did not mount; WordPress must reach plugins_loaded first' );
			}
			$seed = $root . '/app/' . self::$loaded['manifest']['app'] . '/seed';

			return array(
				'build'    => $build,
				'manifest' => self::$loaded['manifest'],
				'seed'     => is_dir( $seed ),
			) + \SpacePress\Wp\Runtime::inspect( $drops );
		}

		/** plugins_url() for files under the store, which lives outside WP_PLUGIN_DIR. */
		private static function mapUrls( string $root, string $url ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
			$prefix = wp_normalize_path( $root ) . '/';
			add_filter(
				'plugins_url',
				static function ( string $result, string $path, string $plugin ) use ( $prefix, $url ): string {
					$plugin = wp_normalize_path( $plugin );
					if ( ! str_starts_with( $plugin, $prefix ) ) {
						return $result;
					}
					$dir = dirname( substr( $plugin, strlen( $prefix ) ) );
					return $url . '/' . $dir . ( '' !== $path ? '/' . ltrim( $path, '/' ) : '' );
				},
				10,
				3
			);
		}
	}

}
