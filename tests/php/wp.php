<?php

declare(strict_types=1);

/*
 * The fast lane: a real WordPress, on SQLite, in this process.
 *
 * WordPress core, the SQLite Database Integration plugin and the pinned platform plugins are
 * downloaded once (SHA-256 checked) into tests/wp/cache. A suite gets its own site in a temp dir:
 * the runtime plugin assembled from runtime/, the identity plugin, and an app plugin built from a
 * fixture (schema.php, functions.php, a MySQL migration). A child PHP process installs the site and
 * activates the plugins; this process then loads WordPress with everything active, so `init`,
 * `acf/init` and `rest_api_init` fire as they do on a request. Tests drive SpacePress through the same
 * seams the REST route and WP-CLI use: App::handle() as a WordPress user, App::cli(), and the
 * shared `SpacePress\db()`.
 *
 *   $wp = wpSite('db', $fixture);        // $fixture: ['schema' => array, 'functions' => php, 'migration' => sql, ...]
 *   [$status, $data] = $wp->request('GET', '/items', as: 'editor');
 *
 * No Docker, no web server, no MySQL: the SQLite plugin is a supported SpacePress platform (Playground
 * runs on it), and the WordPress suites on MariaDB stay the reference for engine behaviour.
 */

require_once __DIR__ . '/browser.php';

// WordPress plus SCF want more than the CLI default; the suites run with this limit either way.
if ( -1 !== (int) ini_get( 'memory_limit' ) && (int) ini_get( 'memory_limit' ) < 512 ) {
	ini_set( 'memory_limit', '512M' );
}

const WP_CORE_VERSION     = '7.2';
const WP_CORE_SHA256      = '1c2cc8b25bf47aedc0bf5efcdd3188280cadab326ef40f2f90f84940517889a7';
const WP_SQLITE_VERSION   = '3.2.1';
const WP_SQLITE_SHA256    = '931fb6767b8296e69eb6e681725f4b194cc7faabb9b0976150553d14277bf798';
const WP_CLI_PHAR_VERSION = '2.12.0';
const WP_CLI_PHAR_SHA256  = 'ce34ddd838f7351d6759068d09793f26755463b4a4610a5a5c0a97b68220d85c';

final class WpCliHalt extends \RuntimeException {

	public function __construct( public readonly int $exit ) {
		parent::__construct( "WP_CLI::halt($exit)" );
	}
}

/** What wpCatchDie() throws in place of wp_die(): its message, HTTP status and error code. */
final class WpDie extends \RuntimeException {

	public function __construct( string $message, public readonly int $status = 500, public readonly string $errorCode = '' ) {
		parent::__construct( $message );
	}
}

final class WpSite {

	public readonly string $dir;
	public readonly string $content;
	/** @var array<string, int> user name => id */
	private array $users = array();
	/** @var array<string, string> user name => `name:application password` */
	private array $passwords      = array();
	private ?\SpacePress\App $app = null;
	/** Set once WordPress is loaded with the app active: the site is a suite's to keep or drop. */
	private bool $loaded = false;
	/** @var resource|null the php -S child that stands in for the web server (private-file probes) */
	private $server                    = null;
	private bool $serverIsProcessGroup = false;
	private int $port                  = 0;
	/** The path the site lives under (`/blog` for a subdirectory install), or '' at the server's root. */
	private string $base = '';

	private function __construct( string $dir ) {
		$this->dir     = $dir;
		$this->content = "$dir/content";
	}

	// ================================================================ building the site

	/**
	 * @param array{schema: array, functions?: string, migration?: string, identity?: bool, users?: array<string, string>, server?: bool, objectCache?: bool, network?: bool, akismet?: bool, posts?: bool, muPlugins?: array<string, string>, plugins?: array<string, array{version: string, sha256: string}>} $fixture
	 *   schema: the app's schema.php array (name, collections, ...); functions: PHP after `namespace SpacePressApp;`;
	 *   migration: MySQL DDL for the app's `editor: false` tables ({prefix} replaced);
	 *   identity: install spacepress-identity too; users: extra WordPress users (name => role);
	 *   server: start a php -S that answers the private-files probe (needed for file buckets);
	 *   objectCache: share the persistent object cache fixture across requests;
	 *   network: make the site the first one of a WordPress network (add others with wp_insert_site());
	 *   akismet: activate the Akismet core ships (Jetpack's), with no key unless the suite sets one;
	 *   plugins: extra pinned WordPress.org plugins, activated before the runtime;
	 *   posts: the site had posts of its own before the app, so it keeps them without `extend("posts")`;
	 *   base: a path such as `/blog` the site lives under (WordPress in a subdirectory); the web
	 *   server answers only below it.
	 */
	public static function create( string $label, array $fixture ): self {
		$repo = dirname( __DIR__, 2 );
		$dir  = sys_get_temp_dir() . "/spacepress-wp-$label-" . bin2hex( random_bytes( 4 ) );
		$site = new self( $dir );
		// Whatever fails below (download, install, activation, boot), the directory and server go.
		register_shutdown_function(
			static function () use ( $site ): void {
				if ( ! $site->loaded && getenv( 'SP_WP_KEEP' ) !== '1' ) {
					$site->destroy();
				}
			}
		);
		wpSiteDirs( $dir );
		$core = wpCore();
		wpInstallSqlite( $dir );
		$activate = array();
		$staticRoots = array( "$repo/runtime", wpCache() );
		if ( isset( $fixture['wpContent'] ) ) {
			$staticRoots[] = $fixture['wpContent'];
			if ( is_dir( $fixture['wpContent'] . '/mu-plugins' ) ) {
				foreach ( glob( $fixture['wpContent'] . '/mu-plugins/*.php' ) ?: array() as $file ) {
					copy( $file, "$dir/content/mu-plugins/" . basename( $file ) );
				}
			}
			// A `spacepress build` artifact: its plugins as built, activated in the manifest's order.
			$manifest = json_decode( (string) file_get_contents( $fixture['wpContent'] . '/spacepress-manifest.json' ), true, 512, JSON_THROW_ON_ERROR );
			foreach ( array_keys( $manifest['plugins'] ) as $slug ) {
				if ( is_dir( $fixture['wpContent'] . "/plugins/$slug" ) && ( 'spacepress-identity' !== $slug || ( $fixture['identity'] ?? false ) ) ) {
					if ( str_starts_with( $slug, 'spacepress-app-' ) ) {
						wpCopy( $fixture['wpContent'] . "/plugins/$slug", "$dir/content/plugins/$slug" );
					} else {
						wpLinkTree( $fixture['wpContent'] . "/plugins/$slug", "$dir/content/plugins/$slug" );
					}
					$activate[] = $slug;
				}
			}
			// Dependencies first, then the runtime, then the app, as an installer would.
			usort( $activate, static fn ( string $a, string $b ): int => ( str_starts_with( $a, 'spacepress-' ) ? 1 + (int) str_starts_with( $a, 'spacepress-app-' ) : 0 ) <=> ( str_starts_with( $b, 'spacepress-' ) ? 1 + (int) str_starts_with( $b, 'spacepress-app-' ) : 0 ) );
			$fixture['schema'] = array(
				'name'    => $manifest['app'],
				'locales' => $manifest['locales'] ?? null,
			);
		} else {
			foreach ( array( wpPlatformPlugins( ( $fixture['schema']['locales'] ?? null ) !== null ), $fixture['plugins'] ?? array() ) as $pins ) {
				foreach ( $pins as $slug => $pin ) {
					wpLinkTree( wpPlugin( $slug, $pin['version'], $pin['sha256'] ), "$dir/content/plugins/$slug" );
					$activate[] = $slug;
				}
			}
			// Not a platform plugin: a site gets Akismet through Jetpack. `akismet: true` activates the copy
			// WordPress core ships, the one a Jetpack setup turns on.
			if ( $fixture['akismet'] ?? false ) {
				wpLinkTree( "$core/wp-content/plugins/akismet", "$dir/content/plugins/akismet" );
				$activate[] = 'akismet';
			}
			array_push( $activate, ...$site->ownPlugins( $repo, $fixture ) );
		}
		// Test-only must-use plugin: no outgoing mail, isolated public symlink root, and the private-file probe goes to our server.
		$publicRoot = var_export( "$dir/public-root", true );
		file_put_contents(
			"$dir/content/mu-plugins/spacepress-tests.php",
			<<<PHP
<?php
add_filter('pre_wp_mail', static fn () => true);
add_filter('sp_public_root', static fn (): string => $publicRoot);
add_filter('sp_private_probe_url', static function (string \$url): string {
    \$port = getenv('SP_TEST_SERVER_PORT');
    return \$port ? preg_replace('#^https?://[^/]+#', "http://127.0.0.1:\$port", \$url) : \$url;
});
PHP
		);
		if ( $fixture['posts'] ?? false ) {
			// The state of a site that already had posts of its own when the app was first deployed.
			$option = var_export( 'sp_' . $fixture['schema']['name'] . '_builtins', true );
			file_put_contents(
				"$dir/content/mu-plugins/spacepress-had-posts.php",
				"<?php\n\$saved = wp_installing() ? null : get_option( $option );\nif ( ! wp_installing() && true !== ( \$saved['posts'] ?? null ) ) {\n\tupdate_option( $option, array( 'posts' => true, 'api' => true ) + (array) \$saved );\n}\n"
			);
		}
		// A suite's own must-use plugins (name => PHP source), loaded before anything else boots.
		foreach ( $fixture['muPlugins'] ?? array() as $file => $code ) {
			file_put_contents( "$dir/content/mu-plugins/$file.php", $code );
		}
		$users = array(
			'editor'     => 'editor',
			'author'     => 'author',
			'subscriber' => 'subscriber',
		) + ( $fixture['users'] ?? array() );
		// The site's URL is where its php -S would listen, so WordPress never redirects a client elsewhere.
		$site->port = wpFreePort();
		$site->base = rtrim( (string) ( $fixture['base'] ?? '' ), '/' );
		file_put_contents(
			"$dir/site.json",
			json_encode(
				array(
					'core'        => $core,
					'activate'    => $activate,
					'users'       => $users,
					'url'         => $site->url(),
					'base'        => $site->base,
					'staticRoots' => $staticRoots,
				),
				JSON_THROW_ON_ERROR
			)
		);
		if ( $fixture['server'] ?? false ) {
			$site->startServer();
		}
		$baseTemplate = wpBaseTemplate( $core, $activate );
		if ( null !== $baseTemplate ) {
			// Clone the pre-installed WordPress SQLite database and patch site URL + active plugins directly,
			// avoiding repeated wp_install() and 8x default-user bcrypt password hashing per suite.
			copy( $baseTemplate['sqlite'], "$dir/content/database/wp.sqlite" );
			$activeFiles = array_map( 'wpPluginFile', $activate );
			sort( $activeFiles );
			$pdo = new PDO( "sqlite:$dir/content/database/wp.sqlite", null, null, array( PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION ) );
			$pdo->beginTransaction();
			// The installer writes the site's address into its starter pages and every guid: move those too,
			// so that the copy's posts are what an install at this address would have.
			$installed = $pdo->query( "SELECT option_value FROM wp_options WHERE option_name = 'siteurl'" )->fetchColumn();
			if ( ! is_string( $installed ) || '' === $installed ) {
				throw new RuntimeException( 'The base WordPress snapshot has no siteurl.' );
			}
			$stmt = $pdo->prepare( 'UPDATE wp_posts SET post_content = replace( post_content, :from, :to ), guid = replace( guid, :from, :to )' );
			$stmt->execute(
				array(
					'from' => "$installed/",
					'to'   => $site->url() . '/',
				)
			);
			$stmt = $pdo->prepare( 'UPDATE wp_options SET option_value = ? WHERE option_name = ?' );
			$stmt->execute( array( $site->url(), 'siteurl' ) );
			$stmt->execute( array( $site->url(), 'home' ) );
			$stmt->execute( array( serialize( $activeFiles ), 'active_plugins' ) );
			$pdo->commit();
			$stmt = null;
			$pdo  = null;
			$site->users     = $baseTemplate['users'];
			$site->passwords = $baseTemplate['passwords'];
			$extraUsers      = array_diff_key( $users, $site->users );
			if ( array() !== $extraUsers ) {
				// Insert fixture-specific users in a WP_INSTALLING child so plugins and mu-plugins
				// see them from initial boot without firing runtime user_register hooks prematurely.
				$added = wpChild( 'WordPress fixture user setup', 'printed no result', 'add-users', $dir, json_encode( $extraUsers, JSON_THROW_ON_ERROR ) );
				$site->users     += $added['users'];
				$site->passwords += $added['passwords'];
			}
			$site->load( $core, $fixture );
			// Preserve WordPress's plugin file and header prerequisite checks that activate_plugin() enforces.
			foreach ( $activeFiles as $pluginFile ) {
				$valid = validate_plugin( $pluginFile );
				if ( $valid instanceof WP_Error ) {
					throw new RuntimeException( "activating $pluginFile: " . $valid->get_error_message() );
				}
				$requirements = validate_plugin_requirements( $pluginFile );
				if ( $requirements instanceof WP_Error ) {
					throw new RuntimeException( "activating $pluginFile: " . $requirements->get_error_message() );
				}
			}
			$site->loaded = true;

			return $site;
		}
		// Install and activate in a child, so this process loads WordPress with everything active.
		$installed = wpChild( 'WordPress install', 'printed no site description', 'install', $dir );
		$site->users     = $installed['users'];
		$site->passwords = $installed['passwords'];
		$site->load( $core, $fixture );
		$site->loaded = true;

		return $site;
	}

	/**
	 * An existing site (a directory {@see create()} left, perhaps by an earlier release), updated as a
	 * site owner installs a renamed release: this checkout's runtime, identity and app plugins are
	 * written beside the site's own and activated in a child process, as from the Plugins screen,
	 * with `$replaced` (the earlier plugins' slugs) deactivated first and left on disk. The site then
	 * loads. `$fixture` is the same as for create().
	 *
	 * @param list<string> $replaced
	 */
	public static function adopt( string $dir, array $fixture, array $replaced = array() ): self {
		$repo       = dirname( __DIR__, 2 );
		$site       = new self( $dir );
		$saved      = wpSiteJson( $dir );
		$saved['staticRoots'] = array_values( array_unique( array( ...( $saved['staticRoots'] ?? array() ), "$repo/runtime", wpCache() ) ) );
		$site->port = (int) parse_url( $saved['url'], PHP_URL_PORT );
		$site->base = (string) ( $saved['base'] ?? '' );
		$activate = $site->ownPlugins( $repo, $fixture );
		// The web server first: the activation request may probe through it (the private files' move).
		if ( $fixture['server'] ?? false ) {
			$site->startServer();
			$saved = wpSiteJson( $dir );
		}
		// Two requests, as from the Plugins screen: the earlier plugins are deactivated (their code
		// still runs in that request), then the new ones activated in a request that loads only them.
		foreach ( array(
			array(
				'activate'   => array(),
				'deactivate' => $replaced,
			),
			array(
				'activate'   => $activate,
				'deactivate' => array(),
			),
		) as $step ) {
			file_put_contents( "$dir/site.json", json_encode( $step + $saved, JSON_THROW_ON_ERROR ) );
			$out = array();
			exec( wpPhpCommand() . ' ' . escapeshellarg( __FILE__ ) . ' activate ' . escapeshellarg( $dir ) . ' 2>&1', $out, $code );
			if ( $code !== 0 ) {
				throw new RuntimeException( "updating the plugins failed:\n" . implode( "\n", $out ) );
			}
		}
		file_put_contents( "$dir/site.json", json_encode( $saved, JSON_THROW_ON_ERROR ) );
		$site->users = (array) ( $saved['installedUsers'] ?? array() );
		$site->load( $saved['core'], $fixture );
		$site->loaded = true;
		foreach ( get_users( array( 'fields' => array( 'ID', 'user_login' ) ) ) as $user ) {
			$site->users[ $user->user_login ] = (int) $user->ID;
		}

		return $site;
	}

	/**
	 * This checkout's runtime, identity (when the fixture asks for it) and app plugins, written into the
	 * site: their slugs in activation order.
	 *
	 * @return list<string>
	 */
	private function ownPlugins( string $repo, array $fixture ): array {
		$this->runtimePlugin( $repo, $fixture );
		$slugs = array( 'spacepress-runtime' );
		if ( $fixture['identity'] ?? false ) {
			wpLinkTree( "$repo/runtime/identity", "$this->content/plugins/spacepress-identity", array( 'apps', 'composer.json', 'composer.lock' ) );
			$slugs[] = 'spacepress-identity';
		}
		$name = (string) ( $fixture['schema']['name'] ?? 'app' );
		$this->appPlugin( $repo, $name, $fixture );
		$slugs[] = "spacepress-app-$name";

		return $slugs;
	}

	/** spacepress-runtime as `spacepress build` lays it out: runtime/SpacePress under sp/, the plugin templates rendered. */
	private function runtimePlugin( string $repo, array $fixture ): void {
		$plugin = "$this->content/plugins/spacepress-runtime";
		if ( ! is_dir( $plugin ) ) {
			mkdir( $plugin, 0777, true );
		}
		if ( ! file_exists( "$plugin/sp" ) && ! is_link( "$plugin/sp" ) ) {
			symlink( "$repo/runtime/SpacePress", "$plugin/sp" );
		}
		foreach ( array(
			'spacepress-runtime.php'           => 'spacepress-runtime.php',
			'spacepress-runtime-uninstall.php' => 'uninstall.php',
		) as $template => $file ) {
			file_put_contents( "$plugin/$file", wpTemplate( "$repo/runtime/wp-plugin/$template", $fixture ) );
		}
	}

	private function appPlugin( string $repo, string $name, array $fixture ): void {
		$plugin = "$this->content/plugins/spacepress-app-$name";
		mkdir( "$plugin/sp/app/migrations", 0777, true );
		file_put_contents( "$plugin/spacepress-app-$name.php", wpTemplate( "$repo/runtime/wp-plugin/spacepress-app.php", $fixture ) );
		file_put_contents( "$plugin/uninstall.php", wpTemplate( "$repo/runtime/wp-plugin/spacepress-app-uninstall.php", $fixture ) );
		$this->writeSchema( $fixture['schema'] );
		$functions = $fixture['functions'] ?? '';
		if ( ! str_starts_with( ltrim( $functions ), '<?php' ) ) {
			$functions = "<?php\n\ndeclare(strict_types=1);\n\nnamespace SpacePressApp;\n\n" . $functions;
		}
		file_put_contents( "$plugin/sp/app/functions.php", $functions );
		$migration = $fixture['migration'] ?? wpDdl( $fixture['schema'] );
		if ( '' !== $migration ) {
			$initDir = "$plugin/sp/app/migrations/20261121000000_000000_init";
			mkdir( $initDir, 0777, true );
			file_put_contents( "$initDir/migration.sql", $migration );
			file_put_contents(
				"$initDir/ops.json",
				json_encode(
					array(
						'version' => 1,
						'id'      => '20261121000000_000000_init',
						'ops'     => array(),
					)
				)
			);
		}
	}

	/** The app's schema.php. Rewriting it after boot models an app update; the next request migrates. */
	public function writeSchema( array $schema ): void {
		$name             = (string) ( $schema['name'] ?? 'app' );
		$schema          += array(
			'version'  => 5,
			'runtime'  => wpConstant( dirname( __DIR__, 2 ) . '/runtime/SpacePress/Schema.php', 'SERIES' ),
			'name'     => $name,
			'site'     => array( 'uidPrefix' => 'zr_' ),
			'locales'  => null,
			'media'    => array( 'sizes' => array() ),
			'files'    => array(),
			'jobs'     => array(),
			'webhooks' => array(),
			'globals'  => array(),
			'actions'  => array(),
		);
		$schema['auth'] ??= array(
			'collection' => null,
			'guests'     => true,
			'accessTtl'  => 300,
			'refreshTtl' => 2592000,
		);
		foreach ( $schema['collections'] as $c => &$spec ) {
			$spec += array(
				'relations' => array(),
				'hooks'     => array(),
				'access'    => array(),
				'api'       => array(
					'list'   => true,
					'get'    => true,
					'create' => true,
					'update' => true,
					'delete' => true,
				),
			);
			// Hand-written fixtures are custom tables unless they say they're post-backed.
			$spec['editor'] ??= isset( $spec['wp'] );
			if ( $spec['editor'] && ! isset( $spec['wp'] ) ) {
				$spec['wp'] = array(
					'postType'       => "sp_$c",
					'groupKey'       => "group_sp_$c",
					'metaPrefix'     => 'sp_',
					'fieldKeyPrefix' => "field_sp_{$c}_",
				);
			}
			$spec['table'] ??= $spec['editor'] ? null : "sp_$c";
		}
		unset( $spec );
		foreach ( $schema['globals'] as $g => &$spec ) {
			$spec['wp'] ??= array(
				'postId'         => "sp_global_$g",
				'menuSlug'       => "spacepress-global-$g",
				'groupKey'       => "group_sp_global_$g",
				'fieldKeyPrefix' => "field_sp_global_{$g}_",
				'optionPrefix'   => "sp_global_{$g}_",
			);
			$spec        += array(
				'label'  => $g,
				'agents' => true,
				'access' => array(
					'read'   => array( 'role' => 'anyone' ),
					'update' => array( 'role' => 'editor' ),
				),
			);
		}
		unset( $spec );
		file_put_contents( "$this->content/plugins/spacepress-app-$name/sp/app/schema.php", '<?php return ' . var_export( $schema, true ) . ';' );
	}

	/** The site's URL (WP_HOME); `startServer()` makes it answer. */
	public function url(): string {
		return "http://127.0.0.1:$this->port$this->base";
	}

	/**
	 * `php -S` on this site with the WP-CLI style router: the web server for probes and clients. The
	 * port was free when chosen; another process may have taken it since, so the server must answer
	 * for this site (the router's `/__sp_site`) before it counts as started, else another port is tried.
	 */
	public function startServer( int $workers = 1 ): int {
		if ( null !== $this->server ) {
			return $this->port;
		}
		// Start workers in their own process group so stopping the fixture also stops every worker.
		$processGroup = $workers > 1 && function_exists( 'posix_setsid' ) && function_exists( 'pcntl_exec' );
		$environment  = array( 'SP_TEST_SITE' => $this->dir );
		$command      = array( PHP_BINARY );
		if ( $processGroup ) {
			$command                               = array( PHP_BINARY, '-r', 'posix_setsid() < 0 && exit(1); pcntl_exec(PHP_BINARY, array_slice($argv, 1)); exit(1);', '--' );
			$environment['PHP_CLI_SERVER_WORKERS'] = (string) $workers;
		}
		for ( $attempt = 0; $attempt < 10; $attempt++ ) {
			$port = $this->port;
			putenv( "SP_TEST_SERVER_PORT=$port" );
			$server = proc_open(
				// A suite that rewrites schema.php (an app update) is served the new file by the next request.
				// macOS counts lock-wait sleeps toward PHP's execution limit; each test client
				// already has its own timeout, and must be allowed to observe the 30s lock timeout.
				array( ...$command, '-d', 'opcache.revalidate_freq=0', '-d', 'max_execution_time=0', '-S', "127.0.0.1:$port", __DIR__ . '/wp-router.php' ),
				array(
					1 => array( 'file', "$this->dir/server.log", 'a' ),
					2 => array( 'file', "$this->dir/server.log", 'a' ),
				),
				$pipes,
				$this->dir,
				$environment + array_filter( getenv(), 'is_string' ),
			);
			$deadline = microtime( true ) + 10;
			while ( microtime( true ) < $deadline ) {
				if ( ! ( proc_get_status( $server )['running'] ?? false ) ) {
					break; // the port was taken: php -S exited
				}
				$answer = @file_get_contents(
					"http://127.0.0.1:$port/__sp_site",
					false,
					stream_context_create(
						array(
							'http' => array(
								'timeout'       => 1,
								'ignore_errors' => true,
							),
						)
					)
				);
				if ( $answer === $this->dir ) {
					$this->server               = $server;
					$this->serverIsProcessGroup = $processGroup;

					return $port;
				}
				if ( is_string( $answer ) && '' !== $answer ) {
					break; // someone else answers on this port
				}
				usleep( 20_000 );
			}
			self::terminateServer( $server, $processGroup );
			// Another port: the site's URL moves with it (WP_HOME is defined per process from site.json).
			$this->port  = wpFreePort();
			$site        = wpSiteJson( $this->dir );
			$site['url'] = $this->url();
			file_put_contents( "$this->dir/site.json", json_encode( $site, JSON_THROW_ON_ERROR ) );
		}
		throw new RuntimeException( "php -S didn't start:\n" . file_get_contents( "$this->dir/server.log" ) );
	}

	private function load( string $core, array $fixture ): void {
		if ( $fixture['objectCache'] ?? false ) {
			copy( __DIR__ . '/fixtures/object-cache.php', "$this->content/object-cache.php" );
		}
		if ( $fixture['network'] ?? false ) {
			wpChild( 'WordPress network install', 'printed no result', 'network', $this->dir );
			file_put_contents( "$this->dir/site.json", json_encode( array( 'network' => true ) + wpSiteJson( $this->dir ), JSON_THROW_ON_ERROR ) );
		}
		wpDefine( $this->dir );
		global $table_prefix, $blog_id, $current_blog, $current_site, $public; // ms-settings.php sets these as wp-config.php's scope
		$_SERVER['REQUEST_METHOD'] = 'GET';
		require_once ABSPATH . 'wp-settings.php';
		require_once ABSPATH . 'wp-admin/includes/plugin.php';
		// The runtime's bootstrap routes errors to the log (right for a site); a test wants them on stderr,
		// and a fatal error as text, not WordPress's "critical error" page.
		ini_set( 'display_errors', 'stderr' );
		add_filter( 'wp_php_error_message', static fn ( string $message, array $error ): string => $error['message'] . ' in ' . $error['file'] . ':' . $error['line'], 10, 2 );
		// WordPress reports a fatal error through wp_die() with `exit => false`, from inside a
		// shutdown function. Exiting there would skip every shutdown function registered later:
		// the suite's own cleanup, so its php -S child and its site directory would stay behind.
		add_filter(
			'wp_die_handler',
			static fn () => static function ( mixed $message, mixed $title = '', mixed $args = array() ): void {
			fwrite( STDERR, 'wp_die: ' . ( is_string( $message ) ? $message : json_encode( $message ) ) . "\n" );
			if ( ! is_array( $args ) || ( $args['exit'] ?? true ) ) {
				exit( 255 );
			}
			}
		);
		$plugin = \SpacePress\Wp\Runtime::plugin() ?? throw new RuntimeException( 'the SpacePress app did not boot: ' . $this->debugLog() );
		if ( $plugin->unavailable() !== null ) {
			throw new RuntimeException( 'SpacePress storage is behind: ' . $plugin->unavailable() . "\n" . $this->debugLog() );
		}
		$this->app = $plugin->app();
	}

	public function debugLog(): string {
		return is_file( "$this->content/debug.log" ) ? (string) file_get_contents( "$this->content/debug.log" ) : '(no debug.log)';
	}

	/** Stops the php -S child; `startServer()` starts a new one (a new process: no cached code). */
	public function stopServer(): void {
		if ( null !== $this->server ) {
			self::terminateServer( $this->server, $this->serverIsProcessGroup );
			$this->server = null;
		}
	}

	/** @param resource $server */
	private static function terminateServer( $server, bool $processGroup ): void {
		if ( ! $processGroup || ! posix_kill( -proc_get_status( $server )['pid'], SIGTERM ) ) {
			proc_terminate( $server );
		}
		proc_close( $server );
	}

	public function destroy(): void {
		$this->stopServer();
		if ( is_dir( $this->dir ) ) {
			exec( 'rm -rf ' . escapeshellarg( $this->dir ) );
		}
		clearstatcache( true, $this->dir );
	}

	// ================================================================ driving the app

	public function app(): \SpacePress\App {
		return $this->app ?? throw new LogicException( 'site not loaded' );
	}

	public function plugin(): \SpacePress\Wp\Plugin {
		return \SpacePress\Wp\Runtime::plugin() ?? throw new LogicException( 'no SpacePress app' );
	}

	public function connection(): \SpacePress\Wp\Connection {
		return $this->plugin()->connection();
	}

	/** The WordPress user id behind a test user name (admin plus the fixture's users). */
	public function userId( string $name ): int {
		return $this->users[ $name ] ?? throw new LogicException( "no test user '$name'" );
	}

	/** `name:application password` for a test user: the Basic credential WordPress accepts over HTTP. */
	public function appPassword( string $name ): string {
		return $this->passwords[ $name ] ?? throw new LogicException( "no application password for '$name'" );
	}

	/** @return array<string, array{id: int, appPassword: string}> every test user's id and credential */
	public function credentials(): array {
		$out = array();
		foreach ( $this->users as $name => $id ) {
			$out[ $name ] = array(
				'id'          => $id,
				'appPassword' => $this->passwords[ $name ],
			);
		}

		return $out;
	}

	/** The php -S child's process id, or null when no server runs. */
	public function serverPid(): ?int {
		return null === $this->server ? null : ( proc_get_status( $this->server )['pid'] ?? null );
	}

	/** Whether the php -S child is still running. */
	public function serving(): bool {
		return null !== $this->server && ( proc_get_status( $this->server )['running'] ?? false );
	}

	/** A new WordPress user; the role is one of SpacePress's (admin, editor, author, subscriber). */
	public function addUser( string $name, string $role, string $password = 'spacepress-test-pass' ): int {
		return $this->users[ $name ] = wpInsertTestUser( $name, $role, $password );
	}

	/** SpacePress's user array for a test user, as hooks and rules see it. */
	public function user( string $name ): array {
		return \SpacePress\Wp\WpAuth::map( get_userdata( $this->userId( $name ) ) );
	}

	/** A signed-in browser's `logged_in` cookie (`name=value`) for test user $who, valid for an hour. */
	public function loginCookie( string $who ): string {
		return LOGGED_IN_COOKIE . '=' . rawurlencode( wpLoginCookie( $this->userId( $who ) ) );
	}

	/** Make $who the current WordPress user (a test user name or a user id; null: anonymous), as the REST authentication would. */
	public function actAs( string|int|null $who ): void {
		wp_set_current_user( null === $who ? 0 : ( is_int( $who ) ? $who : $this->userId( $who ) ) );
	}

	/**
	 * A browser session for a test user, as WordPress's sign-in makes one: its logged-in cookie
	 * and the REST nonce for that session, as request headers.
	 *
	 * @return array{string, string} the `Cookie:` header, the `X-WP-Nonce:` header
	 */
	public function browserSession( string $name ): array {
		$id     = $this->userId( $name );
		$cookie = wpLoginCookie( $id );

		return array( wpCookieHeader( $cookie ), 'X-WP-Nonce: ' . wpNonce( $id, $cookie ) );
	}

	/**
	 * One API request through the seam the REST route uses, as $as (a test user name, null anonymous).
	 *
	 * @return array{int, mixed, array<string, string>, string|\Closure} status, data or problem, headers, raw body
	 */
	public function call( string $method, string $path, mixed $body = null, string|int|null $as = null, array $query = array(), array $files = array(), array $form = array(), array $headers = array() ): array {
		$this->actAs( $as );
		try {
			[$status, $out, $payload] = $this->app()->handle( $method, $path, $query, is_string( $body ) ? $body : ( null === $body ? '' : json_encode( $body ) ), $headers, $files, $form );
		} finally {
			wp_set_current_user( 0 );
		}
		$json = is_string( $payload ) && '' !== $payload ? json_decode( $payload, true ) : null;

		return array( $status, $status < 300 ? ( $json['data'] ?? null ) : $json, array_change_key_case( $out, CASE_LOWER ), $payload );
	}

	/**
	 * App::handle as $as, with the raw result: [status, response headers as sent, payload]. For checks
	 * on header names and bodies; `call()` decodes for everything else.
	 *
	 * @return array{int, array<string, string>, string|\Closure}
	 */
	public function handle( string $method, string $path, string $body = '', string|int|null $as = null, array $headers = array(), array $query = array() ): array {
		$this->actAs( $as );
		try {
			return $this->app()->handle( $method, $path, $query, $body, $headers );
		} finally {
			wp_set_current_user( 0 );
		}
	}

	/**
	 * The `serveRoute` match for a `sp/app/` HTTP handler, as the app router finds it: the
	 * route whose pattern takes `$path`, that file's `$method` handler, and its access rule.
	 *
	 * @return array{name: string, params: array<string, string>, route: array<string, mixed>}
	 */
	public function route( string $method, string $path ): array {
		$app   = $this->plugin()->schema->app();
		$match = \SpacePress\Wp\AppRouter::match( $app['routes'], $path, $app['routeIndex'] ) ?? throw new \RuntimeException( "no route takes $path" );
		$file  = $app['files'][ $match['route']['handler'] ?? $match['route']['page'] ];
		return array(
			'name'   => (string) $match['route']['id'],
			'params' => array_map( static fn ( $v ) => is_array( $v ) ? implode( '/', $v ) : $v, $match['params'] ),
			'route'  => array(
				'handler'   => $file['methods'][ $method ] ?? throw new \RuntimeException( "$path has no $method" ),
				'access'    => $file['handlerGuard'] ?? array( 'allow' => false ),
				'signature' => $file['signature'] ?? null,
			),
		);
	}

	/** Where an upload URL of this site lives on disk. */
	public function uploadPath( string $url ): string {
		return $this->uploads() . substr( (string) parse_url( $url, PHP_URL_PATH ), strlen( '/wp-content/uploads' ) );
	}

	/** `wp spacepress <args>` as the trusted CLI runs it: [exit code, decoded JSON]. */
	public function cli( string ...$args ): array {
		[$code, $out] = $this->app()->cli( $args );

		return array( $code, json_decode( $out, true ) );
	}

	/**
	 * `wp spacepress <args>` through the plugin's WP-CLI command (migrate included), with a WP_CLI stand-in
	 * that records the output: [exit code, decoded JSON].
	 */
	public function wpCli( array $args, array $assoc = array() ): array {
		return wpCliCapture( fn () => $this->plugin()->cli( $args, $assoc ) );
	}

	/** Rows of one SQL statement on the site's connection; `{prefix}` is the table prefix. */
	public function sql( string $sql, array $params = array() ): array {
		return $this->connection()->run( str_replace( '{prefix}', $this->connection()->prefix(), $sql ), $params );
	}

	public function scalar( string $sql, array $params = array() ): mixed {
		$row = $this->sql( $sql, $params )[0] ?? array();

		return array() === $row ? null : reset( $row );
	}

	public function exec( string $sql, array $params = array() ): void {
		$this->sql( $sql, $params );
	}

	/** The site's upload directory (media and private files land here). */
	public function uploads(): string {
		return "$this->content/uploads";
	}
}

// ================================================================ helpers

function wpSite( string $label, array $fixture ): WpSite {
	$site = WpSite::create( $label, $fixture );
	register_shutdown_function(
		static function () use ( $site ): void {
			// A failing suite shows WordPress's log (minus core's early-theme notices); SP_WP_KEEP=1 keeps the site.
			if ( ( $GLOBALS['failed'] ?? 0 ) > 0 || getenv( 'SP_WP_KEEP' ) === '1' ) {
				$log = array_filter( explode( "\n", $site->debugLog() ), static fn ( string $l ) => '' !== $l && ! str_contains( $l, 'wp_is_block_theme' ) );
				fwrite( STDERR, "--- {$site->dir}/content/debug.log\n" . implode( "\n", $log ) . "\n" );
			}
			if ( getenv( 'SP_WP_KEEP' ) === '1' ) {
				fwrite( STDERR, "site kept at {$site->dir}\n" );
				return;
			}
			$site->destroy();
		}
	);

	return $site;
}

/**
 * The MySQL migration `spacepress build` would emit for a hand-written schema's custom tables (the type map
 * of src/migrate.rs): every `editor: false` collection, its unique keys and foreign keys between
 * custom tables, plus the shared revisions table when one of them keeps revisions.
 */
function wpDdl( array $schema ): string {
	$collections = $schema['collections'] ?? array();
	// Custom tables: not post-backed, and not the auth collection (its rows are WordPress users).
	$tables = array();
	foreach ( $collections as $name => $spec ) {
		if ( ! ( $spec['editor'] ?? isset( $spec['wp'] ) ) && ! ( $spec['auth'] ?? false ) && ( $schema['auth']['collection'] ?? null ) !== $name ) {
			$tables[ $name ] = $spec['table'] ?? "sp_$name";
		}
	}
	$autoPk     = static fn ( string $c ) => (bool) ( $collections[ $c ]['columns'][ $collections[ $c ]['primaryKey'] ?? 'id' ]['autoIncrement'] ?? false );
	$joinTable  = static fn ( string $join, string $fks = '' ): string => "CREATE TABLE `{prefix}sp__join_$join` (\n\t`owner_id` BIGINT UNSIGNED NOT NULL,\n\t`target_id` BIGINT UNSIGNED NOT NULL,\n\t`position` BIGINT NOT NULL,"
		. "\n\tPRIMARY KEY (`owner_id`, `target_id`),\n\tKEY `target_id` (`target_id`)" . $fks . "\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;";
	$statements = array();
	$joins      = array();
	$revisions  = false;
	foreach ( $tables as $name => $table ) {
		$spec      = $collections[ $name ];
		$revisions = $revisions || ( $spec['revisions'] ?? false );
		$lines     = array();
		$keys      = array();
		$fks       = array();
		foreach ( $spec['columns'] as $col => $def ) {
			if ( $def['derived'] ?? false ) {
				continue;
			}
			if ( ( $def['type'] ?? null ) === 'refList' ) {
				// A many-ref's links live in its join table, with cascading keys between two custom tables.
				$join    = $def['references']['join'];
				$fk      = static fn ( string $side, string $c ) => isset( $tables[ $c ] ) && isset( $tables[ $def['references']['collection'] ] )
					? ",\n\tCONSTRAINT `sp_{$join}_{$side}_fk` FOREIGN KEY (`$side`) REFERENCES `{prefix}{$tables[$c]}` (`id`) ON DELETE CASCADE" : '';
				$joins[] = $joinTable( $join, $fk( 'owner_id', $name ) . $fk( 'target_id', $def['references']['collection'] ) );
				continue;
			}
			$type        = $def['type'] ?? 'text';
			$pk          = $def['primaryKey'] ?? false;
			$auto        = $def['autoIncrement'] ?? false;
			$ref         = $def['references'] ?? null;
			$unsignedRef = null !== $ref && $autoPk( $ref['collection'] ) && isset( $tables[ $ref['collection'] ] );
			$max         = $def['rules']['max'] ?? $def['max'] ?? null;
			$sql         = match ( true ) {
				in_array( $type, array( 'integer', 'media', 'file' ), true ) && ( ( $pk && $auto ) || $unsignedRef ) => 'BIGINT UNSIGNED',
				in_array( $type, array( 'integer', 'media', 'file' ), true ) => 'BIGINT',
				'real' === $type => 'DOUBLE',
				'boolean' === $type => 'TINYINT(1)',
				'timestamp' === $type => 'CHAR(24)',
				'date' === $type => 'CHAR(10)',
				'slug' === $type => 'VARCHAR(' . min( (int) ( $max ?? 200 ), 200 ) . ')',
				$pk && 'text' === $type => 'VARCHAR(191)',
				'translationGroup' === $col => 'VARCHAR(36)',
				in_array( $type, array( 'text', 'email', 'url' ), true ) && ( ( $def['unique'] ?? false ) || ( null !== $max && $max <= 191 ) ) => 'VARCHAR(' . ( $max ?? 191 ) . ')',
				'text' === $type && isset( $def['enum'] ) => 'VARCHAR(191)',
				default => 'LONGTEXT',
			};
			$line = "`$col` $sql";
			if ( $pk ) {
				$line .= $auto ? ' NOT NULL AUTO_INCREMENT' : ' NOT NULL';
			}
			if ( isset( $def['default']['value'] ) ) {
				$v       = $def['default']['value'];
				$literal = match ( true ) {
					'boolean' === $type => $v ? '1' : '0',
					is_int( $v ) || is_float( $v ) => (string) $v,
					is_string( $v ) => "'" . str_replace( "'", "''", $v ) . "'",
					default => "'" . str_replace( "'", "''", (string) json_encode( $v ) ) . "'",
				};
				$line .= 'LONGTEXT' === $sql ? " DEFAULT ($literal)" : " DEFAULT $literal";
			}
			if ( ( $def['notNull'] ?? false ) && ! $pk ) {
				$line .= ' NOT NULL';
			}
			$lines[] = $line;
			if ( ( $def['unique'] ?? false ) && ! $pk ) {
				$keys[] = "UNIQUE KEY `{$col}_unique` (`$col`)";
			}
			if ( null !== $ref && isset( $tables[ $ref['collection'] ] ) ) {
				$fk = "CONSTRAINT `sp_{$name}_{$col}_fk` FOREIGN KEY (`$col`) REFERENCES `{prefix}{$tables[$ref['collection']]}` (`{$ref['column']}`)";
				if ( isset( $ref['onDelete'] ) ) {
					$fk .= ' ON DELETE ' . strtoupper( $ref['onDelete'] );
				}
				$fks[] = $fk;
			}
		}
		if ( $spec['localized'] ?? false ) {
			$keys[] = 'UNIQUE KEY `translationGroup_locale` (`translationGroup`, `locale`)';
		}
		$lines[]      = 'PRIMARY KEY (`' . ( $spec['primaryKey'] ?? 'id' ) . '`)';
		$statements[] = "CREATE TABLE `{prefix}$table` (\n\t" . implode( ",\n\t", array( ...$lines, ...$keys, ...$fks ) ) . "\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;";
	}
	// Post-backed owners' many-refs too: the join table is SpacePress's own whatever stores the sides.
	foreach ( $collections as $name => $spec ) {
		if ( isset( $tables[ $name ] ) ) {
			continue;
		}
		foreach ( $spec['columns'] ?? array() as $def ) {
			// A `terms` field's links are core's term relationships (`term:<taxonomy>`): no table.
			if ( ( $def['type'] ?? null ) === 'refList' && ! str_starts_with( $def['references']['join'], 'term:' ) ) {
				$joins[] = $joinTable( $def['references']['join'] );
			}
		}
	}
	array_push( $statements, ...$joins );
	if ( $revisions ) {
		$statements[] = "CREATE TABLE `{prefix}sp__revisions` (\n\t`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,\n\t`collection` VARCHAR(64) NOT NULL,\n\t`pk` VARCHAR(191) NOT NULL,"
			. "\n\t`version` BIGINT UNSIGNED NOT NULL DEFAULT 1,\n\t`op` VARCHAR(16) NOT NULL DEFAULT 'update',"
			. "\n\t`at` CHAR(24) NOT NULL,\n\t`userId` BIGINT UNSIGNED NULL,\n\t`schemaMigration` VARCHAR(191) NULL,"
			. "\n\t`row` LONGTEXT NOT NULL,\n\t`changed` LONGTEXT NULL,\n\tPRIMARY KEY (`id`),\n\tKEY `row` (`collection`, `pk`),\n\tUNIQUE KEY `row_version` (`collection`, `pk`, `version`)\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;";
	}

	return implode( "\n--> statement-breakpoint\n", $statements ) . ( array() === $statements ? '' : "\n" );
}

/**
 * Runs a WP-CLI command body with a WP_CLI stand-in that records its output: [exit code, decoded JSON].
 * The exit code is WP_CLI::halt()'s, else what $run returns (an int), else 0.
 */
function wpCliCapture( callable $run ): array {
	if ( ! class_exists( 'WP_CLI' ) ) {
		eval( 'final class WP_CLI { public static array $lines = []; public static function line(string $s): void { self::$lines[] = $s; } public static function halt(int $c): never { throw new WpCliHalt($c); } }' );
	}
	\WP_CLI::$lines = array();
	try {
		$code = (int) ( $run() ?? 0 );
	} catch ( WpCliHalt $halt ) {
		$code = $halt->exit;
	}

	return array( $code, json_decode( implode( "\n", \WP_CLI::$lines ), true ) );
}

/** The port a listening socket is bound to. */
function wpPort( $listener ): int {
	return (int) substr( strrchr( (string) stream_socket_get_name( $listener, false ), ':' ), 1 );
}

/**
 * Runs $fn with wp_die() throwing a WpDie instead of exiting: the WpDie it raised, or null when it never died.
 * The handler is removed again either way.
 */
function wpCatchDie( callable $fn ): ?WpDie {
	$handler = static fn (): callable => static function ( mixed $message, mixed $title = '', mixed $args = array() ): never {
		throw new WpDie( is_string( $message ) ? $message : 'wp_die', is_array( $args ) ? (int) ( $args['response'] ?? 500 ) : 500, is_array( $args ) ? (string) ( $args['code'] ?? '' ) : '' );
	};
	add_filter( 'wp_die_handler', $handler, PHP_INT_MAX );
	try {
		$fn();

		return null;
	} catch ( WpDie $die ) {
		return $die;
	} finally {
		remove_filter( 'wp_die_handler', $handler, PHP_INT_MAX );
	}
}

/** A realtime Publisher that appends every notice it is given to $sent. */
function wpRecordingPublisher( array &$sent ): \SpacePress\Realtime\Publisher {
	return new class( $sent ) implements \SpacePress\Realtime\Publisher {
		public function __construct( private array &$sent ) {
		}

		public function publish( array $notice ): void {
			$this->sent[] = $notice;
		}
	};
}

/**
 * After the site's URL is printed: serve until a signal ends it (then clean up), or exit 1 if the
 * server dies. Ctrl+C reaches only this process: several workers are a process group of their own.
 */
function wpServeUntilKilled( WpSite $site ): never {
	fclose( STDOUT );
	foreach ( array( SIGTERM, SIGINT, SIGHUP ) as $signal ) {
		pcntl_signal(
			$signal,
			static function () use ( $site ): void {
				$site->destroy();
				exit( 0 );
			}
		);
	}
	while ( true ) {
		pcntl_signal_dispatch();
		if ( ! $site->serving() ) {
			$site->destroy();
			exit( 1 );
		}
		usleep( 100_000 );
	}
}

/** A free TCP port on the loopback interface. */
function wpFreePort(): int {
	$listener = stream_socket_server( 'tcp://127.0.0.1:0' ) ?: throw new RuntimeException( 'cannot bind a loopback port' );
	$port     = wpPort( $listener );
	fclose( $listener );

	return $port;
}

/**
 * A stand-in server: `php $script ...$args` with a socket listening on $address as its STDIN (the
 * script accepts connections from it), stopped at shutdown. Returns the port.
 */
function wpServeScript( string $script, array $args = array(), string $address = '127.0.0.1' ): int {
	$listener = stream_socket_server( "tcp://$address:0" ) ?: throw new RuntimeException( "cannot bind $address" );
	$port     = wpPort( $listener );
	$server   = proc_open(
		array( PHP_BINARY, $script, ...$args ),
		array(
			0 => $listener,
			2 => array( 'file', '/dev/null', 'w' ),
		),
		$pipes
	);
	fclose( $listener );
	register_shutdown_function( static fn () => proc_terminate( $server ) );

	return $port;
}

function wpCache(): string {
	$cache = getenv( 'SP_WP_CACHE' ) ?: dirname( __DIR__ ) . '/wp/cache';
	if ( ! is_dir( $cache ) && ! mkdir( $cache, 0777, true ) && ! is_dir( $cache ) ) {
		throw new RuntimeException( "cannot create $cache" );
	}

	return $cache;
}

/** A verified download, extracted once: the directory inside the ZIP. */
function wpArchive( string $file, string $url, string $sha256, string $root ): string {
	$cache = wpCache();
	$zip   = "$cache/$file";
	$dir   = "$cache/" . substr( $file, 0, -4 );
	if ( is_dir( $dir ) ) {
		return "$dir/$root";
	}
	if ( ! is_file( $zip ) ) {
		wpDownload( $url, $zip, $sha256 );
	} elseif ( hash_file( 'sha256', $zip ) !== $sha256 ) {
		throw new RuntimeException( "$zip does not match its pinned SHA-256; delete it" );
	}
	$tmp     = "$dir." . getmypid();
	$archive = new ZipArchive();
	if ( $archive->open( $zip ) !== true || ! $archive->extractTo( $tmp ) ) {
		throw new RuntimeException( "cannot extract $zip" );
	}
	$archive->close();
	if ( ! @rename( $tmp, $dir ) ) {
		exec( 'rm -rf ' . escapeshellarg( $tmp ) ); // another suite extracted it first
	}

	return "$dir/$root";
}

/**
 * Download $url to $dest under a private name, checked against $sha256, then publish it by rename,
 * so a concurrent suite never sees a partial file.
 */
function wpDownload( string $url, string $dest, string $sha256 ): void {
	$tmp = "$dest." . getmypid();
	$ch  = curl_init( $url );
	$fh  = fopen( $tmp, 'wb' ) ?: throw new RuntimeException( "cannot write $tmp" );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_FILE           => $fh,
			CURLOPT_FOLLOWLOCATION => true,
			CURLOPT_FAILONERROR    => true,
			CURLOPT_TIMEOUT        => 600,
		)
	);
	$ok = curl_exec( $ch );
	fclose( $fh );
	if ( true !== $ok ) {
		@unlink( $tmp );
		throw new RuntimeException( "download of $url failed: " . curl_error( $ch ) );
	}
	if ( hash_file( 'sha256', $tmp ) !== $sha256 ) {
		@unlink( $tmp );
		throw new RuntimeException( "$url does not match its pinned SHA-256" );
	}
	rename( $tmp, $dest );
}

/** The pinned WP-CLI phar, downloaded once into the cache. */
function wpCliPhar(): string {
	$phar = wpCache() . '/wp-cli-' . WP_CLI_PHAR_VERSION . '.phar';
	if ( ! is_file( $phar ) || hash_file( 'sha256', $phar ) !== WP_CLI_PHAR_SHA256 ) {
		wpDownload( 'https://github.com/wp-cli/wp-cli/releases/download/v' . WP_CLI_PHAR_VERSION . '/wp-cli-' . WP_CLI_PHAR_VERSION . '.phar', $phar, WP_CLI_PHAR_SHA256 );
	}

	return $phar;
}

/**
 * A directory WP-CLI can boot this site from (`wp --path=<dir>`): core linked in, plus a
 * wp-config.php that defines the site as wpDefine() does.
 */
function wpCliRoot( string $dir ): string {
	$root = "$dir/wp-cli-root";
	if ( ! is_dir( $root ) ) {
		$site = wpSiteJson( $dir );
		// Built aside and moved in, so a concurrent request (the test server's) never sees half of it.
		$final = $root;
		$root  = "$final." . getmypid() . '.' . bin2hex( random_bytes( 4 ) );
		mkdir( $root );
		foreach ( scandir( $site['core'] ) as $entry ) {
			if ( '.' !== $entry && '..' !== $entry && 'wp-config.php' !== $entry && 'wp-content' !== $entry ) {
				symlink( $site['core'] . "/$entry", "$root/$entry" );
			}
		}
		file_put_contents(
			"$root/wp-config.php",
			'<?php' . "\n"
			. 'require_once ' . var_export( __FILE__, true ) . ";\n"
			. 'wpDefine(' . var_export( $dir, true ) . ', ' . var_export( $site['url'], true ) . ");\n"
			. "require_once ABSPATH . 'wp-settings.php';\n"
		);
		if ( ! @rename( $root, $final ) ) {
			array_map( 'unlink', glob( "$root/*" ) );
			rmdir( $root );
			if ( ! is_dir( $final ) ) {
				throw new RuntimeException( "could not create $final" );
			}
		}
		$root = $final;
	}

	return $root;
}

function wpCore(): string {
	// The WordPress-ahead workflow (.github/workflows/wordpress-ahead.yml) boots a WordPress build other than the pinned one: a ZIP in the cache
	// it downloaded itself (`SP_WP_CORE_ZIP`, with its SHA-256 in `SP_WP_CORE_SHA256`).
	$other = getenv( 'SP_WP_CORE_ZIP' );
	if ( is_string( $other ) && '' !== $other ) {
		// phpcs:ignore WordPress.WP.CapitalPDangit.MisspelledInText -- The ZIP directory is lowercase.
		return wpArchive( $other, 'file://' . wpCache() . "/$other", (string) getenv( 'SP_WP_CORE_SHA256' ), 'wordpress' );
	}

	// phpcs:ignore WordPress.WP.CapitalPDangit.MisspelledInText -- The ZIP directory is lowercase.
	return wpArchive( 'wordpress-' . WP_CORE_VERSION . '.zip', 'https://wordpress.org/wordpress-' . WP_CORE_VERSION . '.zip', WP_CORE_SHA256, 'wordpress' );
}

/**
 * Only the pinned core's HTML API and the formatting functions it calls, without a site or database:
 * for suites that exercise the bundled toolkit on core's classes and need nothing else of WordPress.
 */
function wpCoreHtmlApi(): void {
	$core = wpCore();
	defined( 'ABSPATH' ) || define( 'ABSPATH', "$core/" );
	defined( 'WPINC' ) || define( 'WPINC', 'wp-includes' );
	foreach ( array( 'load', 'plugin', 'compat', 'compat-utf8', 'utf8', 'functions', 'l10n', 'formatting', 'kses', 'class-wp-token-map' ) as $file ) {
		require_once "$core/wp-includes/$file.php";
	}
	foreach ( array(
		'html5-named-character-references',
		'class-wp-html-attribute-token',
		'class-wp-html-span',
		'class-wp-html-doctype-info',
		'class-wp-html-text-replacement',
		'class-wp-html-decoder',
		'class-wp-html-tag-processor',
		'class-wp-html-unsupported-exception',
		'class-wp-html-active-formatting-elements',
		'class-wp-html-open-elements',
		'class-wp-html-token',
		'class-wp-html-stack-event',
		'class-wp-html-processor-state',
		'class-wp-html-processor',
	) as $file ) {
		require_once "$core/wp-includes/html-api/$file.php";
	}
	add_filter( 'pre_option_blog_charset', static fn (): string => 'UTF-8' );
}

function wpPlugin( string $slug, string $version, string $sha256 ): string {
	return wpArchive( "$slug.$version.zip", "https://downloads.wordpress.org/plugin/$slug.$version.zip", $sha256, $slug );
}

/** Install the current driver and drop-in without changing the site's database. */
function wpInstallSqlite( string $dir ): void {
	$sqlite = wpPlugin( 'sqlite-database-integration', WP_SQLITE_VERSION, WP_SQLITE_SHA256 );
	wpLinkTree( $sqlite, "$dir/content/plugins/sqlite-database-integration" );
	file_put_contents(
		"$dir/content/db.php",
		str_replace(
			array( '{SQLITE_IMPLEMENTATION_FOLDER_PATH}', '{SQLITE_PLUGIN}' ),
			array( "$dir/content/plugins/sqlite-database-integration", 'sqlite-database-integration/load.php' ),
			(string) file_get_contents( "$sqlite/db.copy" ),
		)
	);
}

/**
 * Link an immutable plugin directory into a site's plugins folder. WordPress registers symlinked
 * plugin paths via wp_register_plugin_realpath(), avoiding thousands of file copies per suite.
 */
function wpLinkTree( string $from, string $to, array $skip = array() ): void {
	$resolved = realpath( $from );
	if ( false === $resolved ) {
		throw new RuntimeException( "cannot resolve plugin source path: $from" );
	}
	if ( array() === $skip ) {
		symlink( $resolved, $to );
		return;
	}
	mkdir( $to, 0777, true );
	foreach ( scandir( $resolved ) ?: array() as $entry ) {
		if ( '.' === $entry || '..' === $entry || in_array( $entry, $skip, true ) ) {
			continue;
		}
		symlink( "$resolved/$entry", "$to/$entry" );
	}
}

/** PHP CLI command prefix for child processes, propagating shared OPcache file cache when configured. */
function wpPhpCommand(): string {
	$cmd     = escapeshellarg( PHP_BINARY ) . ' -d memory_limit=512M';
	$opcache = getenv( 'SP_PHP_OPCACHE_DIR' );
	if ( is_string( $opcache ) && '' !== $opcache && is_dir( $opcache ) ) {
		$cmd .= ' -d opcache.enable_cli=1 -d opcache.validate_timestamps=1 -d opcache.revalidate_freq=0 -d opcache.file_cache=' . escapeshellarg( $opcache );
	}
	return $cmd;
}

/**
 * Run a wp.php child mode (`install`, `add-users`, ...) and decode the JSON line it prints last.
 * $what names the step in the error; $silent says what a run that printed no JSON did.
 */
function wpChild( string $what, string $silent, string $mode, string ...$args ): array {
	$out = array();
	exec( wpPhpCommand() . ' ' . escapeshellarg( __FILE__ ) . ' ' . $mode . implode( '', array_map( static fn ( string $a ): string => ' ' . escapeshellarg( $a ), $args ) ) . ' 2>&1', $out, $code );
	if ( 0 !== $code ) {
		throw new RuntimeException( "$what failed:\n" . implode( "\n", $out ) );
	}
	$decoded = json_decode( (string) end( $out ), true );
	if ( ! is_array( $decoded ) ) {
		throw new RuntimeException( "$what $silent:\n" . implode( "\n", $out ) );
	}

	return $decoded;
}

/** A site directory's empty wp-content layout. */
function wpSiteDirs( string $dir ): void {
	foreach ( array( 'content/plugins', 'content/mu-plugins', 'content/themes', 'content/database', 'content/uploads' ) as $d ) {
		mkdir( "$dir/$d", 0777, true );
	}
}

/** tests/fixtures/platform.json: the pinned WordPress, PHP and platform plugins. */
function wpPlatform(): array {
	static $platform = null;

	return $platform ??= json_decode( (string) file_get_contents( dirname( __DIR__ ) . '/fixtures/platform.json' ), true, 512, JSON_THROW_ON_ERROR );
}

/**
 * The pinned platform plugins a site gets (slug => {version, sha256}); Polylang only for a localized app.
 *
 * @return array<string, array{version: string, sha256: string}>
 */
function wpPlatformPlugins( bool $localized ): array {
	return array_filter( wpPlatform()['plugins'], static fn ( string $slug ): bool => $localized || 'polylang' !== $slug, ARRAY_FILTER_USE_KEY );
}

/** A plugin's main file, relative to the plugins directory. */
function wpPluginFile( string $slug ): string {
	return 'sqlite-database-integration' === $slug ? 'sqlite-database-integration/load.php' : "$slug/$slug.php";
}

/** A WordPress user for a test (role: one of SpacePress's, `admin` meaning administrator): its id. */
function wpInsertTestUser( string $name, string $role, string $password ): int {
	$id = wp_insert_user(
		array(
			'user_login'   => $name,
			'user_pass'    => $password,
			'user_email'   => "$name@example.test",
			'display_name' => $name,
			'role'         => 'admin' === $role ? 'administrator' : $role,
		)
	);
	if ( $id instanceof WP_Error ) {
		throw new RuntimeException( $id->get_error_message() );
	}

	return (int) $id;
}

/** A new application password for a user: the `name:password` Basic credential. */
function wpAppPassword( int $id, string $name ): string {
	[$password] = WP_Application_Passwords::create_new_application_password( $id, array( 'name' => 'first tests' ) );

	return "$name:$password";
}

/**
 * Run $fn on a loaded site and record the SQL it sends: through `$wpdb->query` and through the
 * runtime's Connection, each kept only when $keep accepts it. The observer in place before is
 * restored afterwards.
 *
 * @return array{0: mixed, 1: list<string>, 2: list<string>} result, wpdb statements, Connection statements
 */
function wpCaptureSql( callable $fn, ?callable $keep = null ): array {
	$wpdb     = array();
	$conn     = array();
	$keep   ??= static fn ( string $sql ): bool => true;
	$filter   = static function ( string $sql ) use ( &$wpdb, $keep ): string {
		if ( $keep( $sql ) ) {
			$wpdb[] = $sql;
		}
		return $sql;
	};
	$previous = \SpacePress\Wp\Connection::$observer;
	\SpacePress\Wp\Connection::$observer = static function ( string $sql ) use ( &$conn, $keep ): void {
		if ( $keep( $sql ) ) {
			$conn[] = $sql;
		}
	};
	add_filter( 'query', $filter );
	try {
		$result = $fn();
	} finally {
		remove_filter( 'query', $filter );
		\SpacePress\Wp\Connection::$observer = $previous;
	}

	return array( $result, $wpdb, $conn );
}

/** Return the pre-installed base WordPress template metadata when eligible for fast cloning. */
function wpBaseTemplate( string $core, array $activate ): ?array {
	if ( in_array( 'woocommerce', $activate, true ) ) {
		return null;
	}
	$baseDir = getenv( 'SP_WP_BASE_TEMPLATE' );
	if ( ! is_string( $baseDir ) || '' === $baseDir ) {
		return null;
	}
	$sqlite = "$baseDir/base.sqlite";
	$meta   = "$baseDir/base.json";
	if ( ! is_file( $sqlite ) || ! is_file( $meta ) ) {
		return null;
	}
	$data = json_decode( (string) file_get_contents( $meta ), true );
	if ( ! is_array( $data ) || ( $data['core'] ?? null ) !== $core ) {
		return null;
	}
	return array(
		'sqlite'    => $sqlite,
		'users'     => $data['users'],
		'passwords' => $data['passwords'],
	);
}

/** Copy a tree, preserving symlinks as absolute targets so copying from a linked test site stays fast. */
function wpCopy( string $from, string $to, array $skip = array() ): void {
	if ( is_link( $from ) && array() === $skip ) {
		$parent = dirname( $to );
		if ( ! is_dir( $parent ) ) {
			mkdir( $parent, 0777, true );
		}
		symlink( realpath( $from ) ?: (string) readlink( $from ), $to );
		return;
	}
	mkdir( $to, 0777, true );
	$it = new RecursiveIteratorIterator(
		new RecursiveCallbackFilterIterator(
			new RecursiveDirectoryIterator( $from, FilesystemIterator::SKIP_DOTS ),
			static fn ( SplFileInfo $f ): bool => ! in_array( $f->getFilename(), $skip, true ),
		),
		RecursiveIteratorIterator::SELF_FIRST
	);
	foreach ( $it as $file ) {
		$dest = $to . '/' . substr( $file->getPathname(), strlen( $from ) + 1 );
		if ( $file->isLink() ) {
			symlink( realpath( $file->getPathname() ) ?: (string) readlink( $file->getPathname() ), $dest );
		} elseif ( $file->isDir() ) {
			@mkdir( $dest, 0777, true );
		} else {
			copy( $file->getPathname(), $dest );
		}
	}
}

/** A plugin template rendered as `spacepress build` renders it (`{{key}}` placeholders). */
function wpTemplate( string $file, array $fixture ): string {
	$repo            = dirname( __DIR__, 2 );
	$name            = (string) ( $fixture['schema']['name'] ?? 'app' );
	$platform        = wpPlatform();
	$localized       = ( $fixture['schema']['locales'] ?? null ) !== null;
	$runtimeRequires = array_keys( wpPlatformPlugins( false ) );
	$requires        = implode( ', ', array( ...$runtimeRequires, ...( $localized ? array( 'polylang' ) : array() ), 'spacepress-runtime' ) );
	$version         = wpConstant( "$repo/runtime/SpacePress/Wp/Runtime.php", 'VERSION' );
	$vars            = array(
		'name'            => $name,
		'slug'            => "spacepress-app-$name",
		'label'           => ucfirst( $name ),
		'Name'            => ucfirst( $name ),
		'requires'        => $requires,
		'runtimeRequires' => implode( ', ', $runtimeRequires ),
		'wpVersion'       => $platform['wordpress'],
		'phpVersion'      => $platform['php'],
		'runtimeSeries'   => wpConstant( "$repo/runtime/SpacePress/Schema.php", 'SERIES' ),
		'spVersion'       => $version,
		'version'         => $version,
		'schemaHash'      => substr( hash( 'sha256', json_encode( $fixture['schema'] ) ), 0, 16 ),
		'runtimeHash'     => 'tests',
	);
	$map             = array();
	foreach ( $vars as $k => $v ) {
		$map[ '{{' . $k . '}}' ] = (string) $v;
	}

	return strtr( (string) file_get_contents( $file ), $map );
}

/** A string class constant read from source: the runtime isn't loaded until WordPress loads the plugin. */
function wpConstant( string $file, string $name ): string {
	if ( preg_match( '/const\s+' . $name . "\s*=\s*'([^']*)';/", (string) file_get_contents( $file ), $m ) !== 1 ) {
		throw new RuntimeException( "no $name constant in $file" );
	}

	return $m[1];
}

/** Load an existing site (made by WpSite::create) into this process, with everything active. */
function wpLoad( string $dir ): void {
	wpDefine( $dir );
	require_once ABSPATH . 'wp-settings.php';
}

/** A site directory's site.json (what WpSite::create wrote: core, url, users, plugins to activate, ...). */
function wpSiteJson( string $dir ): array {
	return json_decode( (string) file_get_contents( "$dir/site.json" ), true, 512, JSON_THROW_ON_ERROR );
}

/**
 * The constants a wp-config.php would define, for a site directory. $url defaults to the site's own;
 * $site is its site.json when the caller has already read it.
 */
function wpDefine( string $dir, ?string $url = null, ?array $site = null ): void {
	$site ??= wpSiteJson( $dir );
	$url  ??= $site['url'];
	defined( 'ABSPATH' ) || define( 'ABSPATH', $site['core'] . '/' ); // WP-CLI defines it from --path
	define( 'WP_CONTENT_DIR', "$dir/content" );
	define( 'WP_CONTENT_URL', "$url/wp-content" );
	define( 'WP_PLUGIN_DIR', "$dir/content/plugins" );
	define( 'WP_PLUGIN_URL', "$url/wp-content/plugins" );
	define( 'DB_PATH', "$dir/content/database/wp.sqlite" );
	foreach ( array(
		'DB_NAME'     => 'wordpress',
		'DB_USER'     => '',
		'DB_PASSWORD' => '',
		'DB_HOST'     => '',
		'DB_CHARSET'  => 'utf8mb4',
		'DB_COLLATE'  => '',
	) as $k => $v ) {
		define( $k, $v );
	}
	// The site's own keys: a site another release's harness installed keeps the keys it was given
	// (`salts` in site.json), as a real site keeps its wp-config.php across an update.
	foreach ( array( 'AUTH_KEY', 'SECURE_AUTH_KEY', 'LOGGED_IN_KEY', 'NONCE_KEY', 'AUTH_SALT', 'SECURE_AUTH_SALT', 'LOGGED_IN_SALT', 'NONCE_SALT' ) as $k ) {
		define( $k, ( $site['salts'] ?? 'spacepress-test-' ) . $k );
	}
	$GLOBALS['table_prefix'] = 'wp_';
	define( 'WP_DEBUG', true );
	define( 'WP_DEBUG_DISPLAY', false );
	define( 'WP_DEBUG_LOG', "$dir/content/debug.log" );
	// The front end (template_redirect, the theme) runs only for suites that serve pages.
	define( 'WP_USE_THEMES', getenv( 'SP_WP_THEMES' ) === '1' );
	// The unminified Interactivity runtime, which is the only build that logs hydration warnings.
	define( 'SCRIPT_DEBUG', getenv( 'SP_WP_SCRIPT_DEBUG' ) === '1' );
	define( 'WP_SITEURL', $url );
	define( 'WP_HOME', $url );
	define( 'DISABLE_WP_CRON', true );
	define( 'WP_ENVIRONMENT_TYPE', 'local' );
	$host     = (string) parse_url( $url, PHP_URL_HOST ) . ':' . (string) parse_url( $url, PHP_URL_PORT );
	if ( $site['network'] ?? false ) {
		define( 'MULTISITE', true );
		define( 'SUBDOMAIN_INSTALL', false );
		define( 'DOMAIN_CURRENT_SITE', $host );
		define( 'PATH_CURRENT_SITE', '/' );
		define( 'SITE_ID_CURRENT_SITE', 1 );
		define( 'BLOG_ID_CURRENT_SITE', 1 );
	}
	$_SERVER += array(
		'HTTP_HOST'       => $host,
		'SERVER_NAME'     => (string) parse_url( $url, PHP_URL_HOST ),
		'REQUEST_URI'     => '/',
		'SERVER_PROTOCOL' => 'HTTP/1.1',
		'REQUEST_METHOD'  => 'GET',
		'REMOTE_ADDR'     => '127.0.0.1',
	);
}

// ================================================================ child modes (`php tests/php/wp.php <mode> ...`)

$wpMode = PHP_SAPI === 'cli' && realpath( $_SERVER['SCRIPT_FILENAME'] ?? '' ) === __FILE__ ? ( $argv[1] ?? '' ) : '';

// ================================================================ the install child

if ( 'install' === $wpMode ) {
	$dir  = $argv[2];
	$site = wpSiteJson( $dir );
	wpDefine( $dir, site: $site );
	define( 'WP_INSTALLING', true );
	require_once ABSPATH . 'wp-settings.php';
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	require_once ABSPATH . 'wp-admin/includes/plugin.php';
	$installed = wp_install( 'SpacePress test site', 'admin', 'admin@example.test', true, '', 'spacepress-test-admin' );
	// Pretty permalinks, so rest_url() is /wp-json/… (what the router serves) rather than ?rest_route=.
	update_option( 'permalink_structure', '/%postname%/' );
	$users = array( 'admin' => (int) $installed['user_id'] );
	try {
		foreach ( $site['users'] as $name => $role ) {
			$users[ $name ] = wpInsertTestUser( $name, $role, "spacepress-test-$name" );
		}
	} catch ( RuntimeException $error ) {
		fwrite( STDERR, $error->getMessage() . "\n" );
		exit( 1 );
	}
	// One application password per user, for clients over HTTP (WordPress's own Basic auth channel).
	$passwords = array();
	foreach ( $users as $name => $id ) {
		$passwords[ $name ] = wpAppPassword( $id, $name );
	}
	foreach ( $site['activate'] as $slug ) {
		$error = activate_plugin( wpPluginFile( $slug ), '', false, 'woocommerce' !== $slug );
		if ( $error instanceof WP_Error ) {
			fwrite( STDERR, "activating $slug: " . $error->get_error_message() . "\n" );
			exit( 1 );
		}
	}
	echo json_encode(
		array(
			'users'     => $users,
			'passwords' => $passwords,
		)
	), "\n";
	exit( 0 );
}

// ================================================================ make-base: reusable WordPress+SQLite snapshot

if ( 'make-base' === $wpMode ) {
	$baseDir = $argv[2];
	$core    = wpCore();
	// Warm every pinned platform plugin archive once so parallel workers never race to extract them.
	foreach ( wpPlatformPlugins( true ) as $slug => $pin ) {
		wpPlugin( $slug, $pin['version'], $pin['sha256'] );
	}
	$dir = "$baseDir/site";
	wpSiteDirs( $dir );
	wpInstallSqlite( $dir );
	$basePlugins = array();
	foreach ( wpPlatformPlugins( false ) as $slug => $pin ) {
		wpLinkTree( wpPlugin( $slug, $pin['version'], $pin['sha256'] ), "$dir/content/plugins/$slug" );
		$basePlugins[] = $slug;
	}
	$users = array(
		'editor'     => 'editor',
		'author'     => 'author',
		'subscriber' => 'subscriber',
	);
	file_put_contents(
		"$dir/site.json",
		json_encode(
			array(
				'core'     => $core,
				'activate' => $basePlugins,
				'users'    => $users,
				'url'      => 'http://127.0.0.1:1',
				'base'     => '',
			),
			JSON_THROW_ON_ERROR
		)
	);
	try {
		$installed = wpChild( 'base WordPress install', 'printed no site description', 'install', $dir );
	} catch ( RuntimeException $error ) {
		fwrite( STDERR, $error->getMessage() . "\n" );
		exit( 1 );
	}
	// Boot WordPress once with the base platform plugins active so Action Scheduler tables,
	// SCF initial options, and shared CLI OPcache bytecode are populated once for all suites.
	$warmOut = array();
	exec( wpPhpCommand() . ' -r ' . escapeshellarg( 'require ' . var_export( __FILE__, true ) . '; wpLoad(' . var_export( $dir, true ) . ');' ) . ' 2>&1', $warmOut, $warmCode );
	if ( 0 !== $warmCode ) {
		fwrite( STDERR, "base WordPress warmup failed:\n" . implode( "\n", $warmOut ) . "\n" );
		exit( 1 );
	}
	copy( "$dir/content/database/wp.sqlite", "$baseDir/base.sqlite" );
	file_put_contents(
		"$baseDir/base.json",
		json_encode(
			array(
				'core'      => $core,
				'users'     => $installed['users'],
				'passwords' => $installed['passwords'],
			),
			JSON_THROW_ON_ERROR
		)
	);
	exec( 'rm -rf ' . escapeshellarg( $dir ) );
	exit( 0 );
}

// ================================================================ add-users: add fixture-specific users before boot

if ( 'add-users' === $wpMode ) {
	$dir        = $argv[2];
	$extraUsers = json_decode( $argv[3], true, 512, JSON_THROW_ON_ERROR );
	wpDefine( $dir );
	define( 'WP_INSTALLING', true );
	require_once ABSPATH . 'wp-settings.php';
	$users     = array();
	$passwords = array();
	try {
		foreach ( $extraUsers as $name => $role ) {
			$users[ $name ]     = wpInsertTestUser( $name, $role, "spacepress-test-$name" );
			$passwords[ $name ] = wpAppPassword( $users[ $name ], $name );
		}
	} catch ( RuntimeException $error ) {
		fwrite( STDERR, $error->getMessage() . "\n" );
		exit( 1 );
	}
	echo json_encode(
		array(
			'users'     => $users,
			'passwords' => $passwords,
		)
	), "\n";
	exit( 0 );
}

// ================================================================ network: an installed site becomes a network's first

if ( 'network' === $wpMode ) {
	wpDefine( $argv[2] );
	define( 'WP_INSTALLING', true );
	define( 'WP_INSTALLING_NETWORK', true );
	require_once ABSPATH . 'wp-settings.php';
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	foreach ( $wpdb->tables( 'ms_global' ) as $table => $name ) {
		$wpdb->$table = $name;
	}
	install_network();
	$populated = populate_network( 1, $_SERVER['HTTP_HOST'], 'admin@example.test', 'Test network' );
	if ( is_wp_error( $populated ) ) {
		fwrite( STDERR, $populated->get_error_message() . "\n" );
		exit( 1 );
	}
	echo "[]\n";
	exit( 0 );
}

// ================================================================ the activate child (WpSite::adopt)

if ( 'activate' === $wpMode ) {
	$dir  = $argv[2];
	$site = wpSiteJson( $dir );
	wpDefine( $dir, site: $site );
	require_once ABSPATH . 'wp-settings.php';
	require_once ABSPATH . 'wp-admin/includes/plugin.php';
	deactivate_plugins( array_map( 'wpPluginFile', $site['deactivate'] ), true );
	foreach ( $site['activate'] as $slug ) {
		$error = activate_plugin( wpPluginFile( $slug ) );
		if ( $error instanceof WP_Error ) {
			fwrite( STDERR, "activating $slug: " . $error->get_error_message() . "\n" );
			exit( 1 );
		}
	}
	exit( 0 );
}

// ================================================================ eval: run PHP on a site built from an artifact
//
//   php tests/php/wp.php eval <wp-content dir> <php code> [json argument] [name=role ...]
//
// Installs a site from a `spacepress build` artifact, loads it with the app active, and runs
// the code with `$app` (the SpacePress\App), `$wp` (the WpSite), `$arg` (the decoded JSON argument) and
// `$site` bound; the site goes when the process ends. For Rust tests that drive compiled PHP.

if ( 'eval' === $wpMode ) {
	$users = array();
	foreach ( array_slice( $argv, 5 ) as $pair ) {
		[$name, $role]  = explode( '=', $pair, 2 );
		$users[ $name ] = $role;
	}
	$site = wpSite(
		'eval',
		array(
			'wpContent' => $argv[2],
			'users'     => $users,
		)
	);
	$wp   = $site;
	$app  = $site->app();
	$arg  = isset( $argv[4] ) && '' !== $argv[4] ? json_decode( $argv[4], true, 512, JSON_THROW_ON_ERROR ) : null;
	eval( $argv[3] );
	exit( 0 );
}

// ================================================================ serve: a site for another process
//
//   php tests/php/wp.php serve <wp-content dir> [name=role ...]
//
// Installs a site from a `spacepress build` artifact, starts its web server, prints one JSON
// line ({url, dir, users: {name: {id, appPassword}}}) and serves until killed (tests/sync.rs).
// SP_WP_IDENTITY=1 activates spacepress-identity too; SP_WP_CLI=1 adds {wpCli: {phar, path}} (tests/cli.rs).

if ( 'serve' === $wpMode ) {
	$users = array();
	foreach ( array_slice( $argv, 3 ) as $pair ) {
		[$name, $role]  = explode( '=', $pair, 2 );
		$users[ $name ] = $role;
	}
	$site = WpSite::create(
		'serve',
		array(
			'wpContent' => $argv[2],
			'users'     => $users,
			'server'    => true,
			'identity'  => getenv( 'SP_WP_IDENTITY' ) === '1',
			'posts'     => getenv( 'SP_WP_POSTS' ) === '1',
		)
	);
	if ( getenv( 'SP_WP_POSTS' ) === '1' ) {
		// Once edited, the installer's post is one of the site's own.
		wp_update_post( array( 'ID' => 1, 'post_content' => get_post( 1 )->post_content . '<!-- wp:paragraph --><p>Edited.</p><!-- /wp:paragraph -->' ) );
	}
	$out  = array(
		'url'   => $site->url(),
		'dir'   => $site->dir,
		'users' => $site->credentials(),
	);
	// SP_WP_CLI=1: also the pinned WP-CLI phar and a --path it can boot this site from.
	if ( getenv( 'SP_WP_CLI' ) === '1' ) {
		$out['wpCli'] = array(
			'phar' => wpCliPhar(),
			'path' => wpCliRoot( $site->dir ),
		);
	}
	echo json_encode( $out ), "\n";
	wpServeUntilKilled( $site );
}
