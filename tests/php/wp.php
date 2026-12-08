<?php

declare(strict_types=1);

if ( -1 !== (int) ini_get( 'memory_limit' ) && (int) ini_get( 'memory_limit' ) < 512 ) {
	ini_set( 'memory_limit', '512M' );
}

const WP_CORE_VERSION     = '7.1';
const WP_CORE_SHA256      = 'd1ae02b5ae18428031ffc3943659fa87ab361d827f4aa804adf9276e4dc75df6';
const WP_SQLITE_VERSION   = '3.1.2';
const WP_SQLITE_SHA256    = '04c43be5e200a1633499f7577f3fdc25345d389e1a8ffa64dbd6a4eacfbaaaf6';
const WP_CLI_PHAR_VERSION = '2.12.0';
const WP_CLI_PHAR_SHA256  = 'ce34ddd838f7351d6759068d09793f26755463b4a4610a5a5c0a97b68220d85c';

final class WpCliHalt extends \RuntimeException {

	public function __construct( public readonly int $exit ) {
		parent::__construct( "WP_CLI::halt($exit)" );
	}
}

final class WpSite {

	public readonly string $dir;
	public readonly string $content;
	private array $users = array();
	private array $passwords      = array();
	private ?\SpacePress\App $app = null;
	private bool $loaded = false;
	private $server                    = null;
	private bool $serverIsProcessGroup = false;
	private int $port                  = 0;
	private string $base = '';

	private function __construct( string $dir ) {
		$this->dir     = $dir;
		$this->content = "$dir/content";
	}

	/**
	 * @param array{schema: array, functions?: string, migration?: string, identity?: bool, users?: array<string, string>, server?: bool, akismet?: bool, muPlugins?: array<string, string>, plugins?: array<string, array{version: string, sha256: string}>} $fixture
	 *   schema: the app's schema.php array (name, collections, ...); functions: PHP after `namespace SpacePressApp;`;
	 *   migration: MySQL DDL for the app's `editor: false` tables ({prefix} replaced);
	 *   identity: install spacepress-identity too; users: extra WordPress users (name => role);
	 *   server: start a php -S that answers the private-files probe (needed for file buckets);
	 *   akismet: activate the Akismet core ships (Jetpack's), with no key unless the suite sets one;
	 *   plugins: extra pinned WordPress.org plugins, activated before the runtime;
	 *   base: a path such as `/blog` the site lives under (WordPress in a subdirectory); the web
	 *   server answers only below it.
	 */
	public static function create( string $label, array $fixture ): self {
		$repo = dirname( __DIR__, 2 );
		$dir  = sys_get_temp_dir() . "/spacepress-wp-$label-" . bin2hex( random_bytes( 4 ) );
		$site = new self( $dir );
		register_shutdown_function(
			static function () use ( $site ): void {
				if ( ! $site->loaded && getenv( 'SP_WP_KEEP' ) !== '1' ) {
					$site->destroy();
				}
			}
		);
		foreach ( array( 'content/plugins', 'content/mu-plugins', 'content/themes', 'content/database', 'content/uploads' ) as $d ) {
			mkdir( "$dir/$d", 0777, true );
		}
		$core   = wpCore();
		$sqlite = wpPlugin( 'sqlite-database-integration', WP_SQLITE_VERSION, WP_SQLITE_SHA256 );
		wpCopy( $sqlite, "$dir/content/plugins/sqlite-database-integration" );
		file_put_contents(
			"$dir/content/db.php",
			str_replace(
				array( '{SQLITE_IMPLEMENTATION_FOLDER_PATH}', '{SQLITE_PLUGIN}' ),
				array( "$dir/content/plugins/sqlite-database-integration", 'sqlite-database-integration/load.php' ),
				(string) file_get_contents( "$sqlite/db.copy" ),
			)
		);
		$activate = array();
		if ( isset( $fixture['wpContent'] ) ) {
			if ( is_dir( $fixture['wpContent'] . '/mu-plugins' ) ) {
				foreach ( glob( $fixture['wpContent'] . '/mu-plugins/*.php' ) ?: array() as $file ) {
					copy( $file, "$dir/content/mu-plugins/" . basename( $file ) );
				}
			}
			$manifest = json_decode( (string) file_get_contents( $fixture['wpContent'] . '/spacepress-manifest.json' ), true, 512, JSON_THROW_ON_ERROR );
			foreach ( array_keys( $manifest['plugins'] ) as $slug ) {
				if ( is_dir( $fixture['wpContent'] . "/plugins/$slug" ) && ( 'spacepress-identity' !== $slug || ( $fixture['identity'] ?? false ) ) ) {
					wpCopy( $fixture['wpContent'] . "/plugins/$slug", "$dir/content/plugins/$slug" );
					$activate[] = $slug;
				}
			}
			usort( $activate, static fn ( string $a, string $b ): int => ( str_starts_with( $a, 'spacepress-' ) ? 1 + (int) str_starts_with( $a, 'spacepress-app-' ) : 0 ) <=> ( str_starts_with( $b, 'spacepress-' ) ? 1 + (int) str_starts_with( $b, 'spacepress-app-' ) : 0 ) );
			$fixture['schema'] = array(
				'name'    => $manifest['app'],
				'locales' => $manifest['locales'] ?? null,
			);
		} else {
			$platform  = json_decode( (string) file_get_contents( "$repo/tests/fixtures/platform.json" ), true, 512, JSON_THROW_ON_ERROR );
			$localized = ( $fixture['schema']['locales'] ?? null ) !== null;
			foreach ( $platform['plugins'] as $slug => $pin ) {
				if ( 'polylang' === $slug && ! $localized ) {
					continue;
				}
				wpCopy( wpPlugin( $slug, $pin['version'], $pin['sha256'] ), "$dir/content/plugins/$slug" );
				$activate[] = $slug;
			}
			foreach ( $fixture['plugins'] ?? array() as $slug => $pin ) {
				wpCopy( wpPlugin( $slug, $pin['version'], $pin['sha256'] ), "$dir/content/plugins/$slug" );
				$activate[] = $slug;
			}
			if ( $fixture['akismet'] ?? false ) {
				wpCopy( "$core/wp-content/plugins/akismet", "$dir/content/plugins/akismet" );
				$activate[] = 'akismet';
			}
			$site->runtimePlugin( $repo, $fixture );
			$activate[] = 'spacepress-runtime';
			if ( $fixture['identity'] ?? false ) {
				wpCopy( "$repo/runtime/identity", "$dir/content/plugins/spacepress-identity", array( 'apps', 'composer.json', 'composer.lock' ) );
				$activate[] = 'spacepress-identity';
			}
			$name = (string) ( $fixture['schema']['name'] ?? 'app' );
			$site->appPlugin( $repo, $name, $fixture );
			$activate[] = "spacepress-app-$name";
		}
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
		foreach ( $fixture['muPlugins'] ?? array() as $file => $code ) {
			file_put_contents( "$dir/content/mu-plugins/$file.php", $code );
		}
		$users = array(
			'editor'     => 'editor',
			'author'     => 'author',
			'subscriber' => 'subscriber',
		) + ( $fixture['users'] ?? array() );
		$site->port = wpFreePort();
		$site->base = rtrim( (string) ( $fixture['base'] ?? '' ), '/' );
		file_put_contents(
			"$dir/site.json",
			json_encode(
				array(
					'core'     => $core,
					'activate' => $activate,
					'users'    => $users,
					'url'      => $site->url(),
					'base'     => $site->base,
				),
				JSON_THROW_ON_ERROR
			)
		);
		if ( $fixture['server'] ?? false ) {
			$site->startServer();
		}
		$out = array();
		exec( escapeshellarg( PHP_BINARY ) . ' -d memory_limit=512M ' . escapeshellarg( __FILE__ ) . ' install ' . escapeshellarg( $dir ) . ' 2>&1', $out, $code );
		if ( 0 !== $code ) {
			throw new RuntimeException( "WordPress install failed:\n" . implode( "\n", $out ) );
		}
		$installed = json_decode( (string) end( $out ), true );
		if ( ! is_array( $installed ) ) {
			throw new RuntimeException( "WordPress install printed no site description:\n" . implode( "\n", $out ) );
		}
		$site->users     = $installed['users'];
		$site->passwords = $installed['passwords'];
		$site->load( $core, $fixture );
		$site->loaded = true;

		return $site;
	}

	public static function adopt( string $dir, array $fixture, array $replaced = array() ): self {
		$repo       = dirname( __DIR__, 2 );
		$site       = new self( $dir );
		$saved      = json_decode( (string) file_get_contents( "$dir/site.json" ), true, 512, JSON_THROW_ON_ERROR );
		$site->port = (int) parse_url( $saved['url'], PHP_URL_PORT );
		$site->base = (string) ( $saved['base'] ?? '' );
		$site->runtimePlugin( $repo, $fixture );
		$activate = array( 'spacepress-runtime' );
		if ( $fixture['identity'] ?? false ) {
			wpCopy( "$repo/runtime/identity", "$dir/content/plugins/spacepress-identity", array( 'apps', 'composer.json', 'composer.lock' ) );
			$activate[] = 'spacepress-identity';
		}
		$name = (string) ( $fixture['schema']['name'] ?? 'app' );
		$site->appPlugin( $repo, $name, $fixture );
		$activate[] = "spacepress-app-$name";
		if ( $fixture['server'] ?? false ) {
			$site->startServer();
			$saved = json_decode( (string) file_get_contents( "$dir/site.json" ), true, 512, JSON_THROW_ON_ERROR );
		}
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
			exec( escapeshellarg( PHP_BINARY ) . ' -d memory_limit=512M ' . escapeshellarg( __FILE__ ) . ' activate ' . escapeshellarg( $dir ) . ' 2>&1', $out, $code );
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

	private function runtimePlugin( string $repo, array $fixture ): void {
		$plugin = "$this->content/plugins/spacepress-runtime";
		wpCopy( "$repo/runtime/SpacePress", "$plugin/sp" );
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

	public function url(): string {
		return "http://127.0.0.1:$this->port$this->base";
	}

	public function startServer( int $workers = 1 ): int {
		if ( null !== $this->server ) {
			return $this->port;
		}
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
					break;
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
					break;
				}
				usleep( 20_000 );
			}
			self::terminateServer( $server, $processGroup );
			$this->port  = wpFreePort();
			$site        = json_decode( (string) file_get_contents( "$this->dir/site.json" ), true, 512, JSON_THROW_ON_ERROR );
			$site['url'] = $this->url();
			file_put_contents( "$this->dir/site.json", json_encode( $site, JSON_THROW_ON_ERROR ) );
		}
		throw new RuntimeException( "php -S didn't start:\n" . file_get_contents( "$this->dir/server.log" ) );
	}

	private function load( string $core, array $fixture ): void {
		$site = json_decode( (string) file_get_contents( "$this->dir/site.json" ), true, 512, JSON_THROW_ON_ERROR );
		wpDefine( $this->dir, $site['url'] );
		$_SERVER['REQUEST_METHOD'] = 'GET';
		require_once ABSPATH . 'wp-settings.php';
		require_once ABSPATH . 'wp-admin/includes/plugin.php';
		ini_set( 'display_errors', 'stderr' );
		add_filter( 'wp_php_error_message', static fn ( string $message, array $error ): string => $error['message'] . ' in ' . $error['file'] . ':' . $error['line'], 10, 2 );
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

	public function stopServer(): void {
		if ( null !== $this->server ) {
			self::terminateServer( $this->server, $this->serverIsProcessGroup );
			$this->server = null;
		}
	}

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

	public function app(): \SpacePress\App {
		return $this->app ?? throw new LogicException( 'site not loaded' );
	}

	public function plugin(): \SpacePress\Wp\Plugin {
		return \SpacePress\Wp\Runtime::plugin() ?? throw new LogicException( 'no SpacePress app' );
	}

	public function connection(): \SpacePress\Wp\Connection {
		return $this->plugin()->connection();
	}

	public function userId( string $name ): int {
		return $this->users[ $name ] ?? throw new LogicException( "no test user '$name'" );
	}

	public function appPassword( string $name ): string {
		return $this->passwords[ $name ] ?? throw new LogicException( "no application password for '$name'" );
	}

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

	public function serverPid(): ?int {
		return null === $this->server ? null : ( proc_get_status( $this->server )['pid'] ?? null );
	}

	public function serving(): bool {
		return null !== $this->server && ( proc_get_status( $this->server )['running'] ?? false );
	}

	public function addUser( string $name, string $role, string $password = 'spacepress-test-pass' ): int {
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

		return $this->users[ $name ] = (int) $id;
	}

	public function user( string $name ): array {
		return \SpacePress\Wp\WpAuth::map( get_userdata( $this->userId( $name ) ) );
	}

	public function actAs( string|int|null $who ): void {
		wp_set_current_user( null === $who ? 0 : ( is_int( $who ) ? $who : $this->userId( $who ) ) );
	}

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

	public function handle( string $method, string $path, string $body = '', string|int|null $as = null, array $headers = array(), array $query = array() ): array {
		$this->actAs( $as );
		try {
			return $this->app()->handle( $method, $path, $query, $body, $headers );
		} finally {
			wp_set_current_user( 0 );
		}
	}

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

	public function uploadPath( string $url ): string {
		return $this->uploads() . substr( (string) parse_url( $url, PHP_URL_PATH ), strlen( '/wp-content/uploads' ) );
	}

	public function cli( string ...$args ): array {
		[$code, $out] = $this->app()->cli( $args );

		return array( $code, json_decode( $out, true ) );
	}

	public function wpCli( array $args, array $assoc = array() ): array {
		if ( ! class_exists( 'WP_CLI' ) ) {
			eval( 'final class WP_CLI { public static array $lines = []; public static function line(string $s): void { self::$lines[] = $s; } public static function halt(int $c): never { throw new WpCliHalt($c); } }' );
		}
		\WP_CLI::$lines = array();
		try {
			$this->plugin()->cli( $args, $assoc );
			$code = 0;
		} catch ( WpCliHalt $halt ) {
			$code = $halt->exit;
		}

		return array( $code, json_decode( implode( "\n", \WP_CLI::$lines ), true ) );
	}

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

	public function uploads(): string {
		return "$this->content/uploads";
	}
}

function wpSite( string $label, array $fixture ): WpSite {
	$site = WpSite::create( $label, $fixture );
	register_shutdown_function(
		static function () use ( $site ): void {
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

function wpDdl( array $schema ): string {
	$collections = $schema['collections'] ?? array();
	$tables = array();
	foreach ( $collections as $name => $spec ) {
		if ( ! ( $spec['editor'] ?? isset( $spec['wp'] ) ) && ! ( $spec['auth'] ?? false ) && ( $schema['auth']['collection'] ?? null ) !== $name ) {
			$tables[ $name ] = $spec['table'] ?? "sp_$name";
		}
	}
	$autoPk     = static fn ( string $c ) => (bool) ( $collections[ $c ]['columns'][ $collections[ $c ]['primaryKey'] ?? 'id' ]['autoIncrement'] ?? false );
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
				$join    = $def['references']['join'];
				$fk      = static fn ( string $side, string $c ) => isset( $tables[ $c ] ) && isset( $tables[ $def['references']['collection'] ] )
					? ",\n\tCONSTRAINT `sp_{$join}_{$side}_fk` FOREIGN KEY (`$side`) REFERENCES `{prefix}{$tables[$c]}` (`id`) ON DELETE CASCADE" : '';
				$joins[] = "CREATE TABLE `{prefix}sp__join_$join` (\n\t`owner_id` BIGINT UNSIGNED NOT NULL,\n\t`target_id` BIGINT UNSIGNED NOT NULL,\n\t`position` BIGINT NOT NULL,"
					. "\n\tPRIMARY KEY (`owner_id`, `target_id`),\n\tKEY `target_id` (`target_id`)" . $fk( 'owner_id', $name ) . $fk( 'target_id', $def['references']['collection'] ) . "\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;";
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
	foreach ( $collections as $name => $spec ) {
		if ( isset( $tables[ $name ] ) ) {
			continue;
		}
		foreach ( $spec['columns'] ?? array() as $def ) {
			if ( ( $def['type'] ?? null ) === 'refList' && ! str_starts_with( $def['references']['join'], 'term:' ) ) {
				$join    = $def['references']['join'];
				$joins[] = "CREATE TABLE `{prefix}sp__join_$join` (\n\t`owner_id` BIGINT UNSIGNED NOT NULL,\n\t`target_id` BIGINT UNSIGNED NOT NULL,\n\t`position` BIGINT NOT NULL,"
					. "\n\tPRIMARY KEY (`owner_id`, `target_id`),\n\tKEY `target_id` (`target_id`)\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;";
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

function wpFreePort(): int {
	$listener = stream_socket_server( 'tcp://127.0.0.1:0' ) ?: throw new RuntimeException( 'cannot bind a loopback port' );
	$port     = (int) substr( strrchr( (string) stream_socket_get_name( $listener, false ), ':' ), 1 );
	fclose( $listener );

	return $port;
}

function wpCache(): string {
	$cache = getenv( 'SP_WP_CACHE' ) ?: dirname( __DIR__ ) . '/wp/cache';
	if ( ! is_dir( $cache ) && ! mkdir( $cache, 0777, true ) && ! is_dir( $cache ) ) {
		throw new RuntimeException( "cannot create $cache" );
	}

	return $cache;
}

function wpArchive( string $file, string $url, string $sha256, string $root ): string {
	$cache = wpCache();
	$zip   = "$cache/$file";
	$dir   = "$cache/" . substr( $file, 0, -4 );
	if ( is_dir( $dir ) ) {
		return "$dir/$root";
	}
	if ( ! is_file( $zip ) ) {
		$tmp = "$zip." . getmypid();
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
		rename( $tmp, $zip );
	}
	if ( hash_file( 'sha256', $zip ) !== $sha256 ) {
		throw new RuntimeException( "$zip does not match its pinned SHA-256; delete it" );
	}
	$tmp     = "$dir." . getmypid();
	$archive = new ZipArchive();
	if ( $archive->open( $zip ) !== true || ! $archive->extractTo( $tmp ) ) {
		throw new RuntimeException( "cannot extract $zip" );
	}
	$archive->close();
	if ( ! @rename( $tmp, $dir ) ) {
		exec( 'rm -rf ' . escapeshellarg( $tmp ) );
	}

	return "$dir/$root";
}

function wpCliPhar(): string {
	$phar = wpCache() . '/wp-cli-' . WP_CLI_PHAR_VERSION . '.phar';
	if ( ! is_file( $phar ) || hash_file( 'sha256', $phar ) !== WP_CLI_PHAR_SHA256 ) {
		$tmp = "$phar." . getmypid();
		$ch  = curl_init( 'https://github.com/wp-cli/wp-cli/releases/download/v' . WP_CLI_PHAR_VERSION . '/wp-cli-' . WP_CLI_PHAR_VERSION . '.phar' );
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
		if ( true !== $ok || hash_file( 'sha256', $tmp ) !== WP_CLI_PHAR_SHA256 ) {
			@unlink( $tmp );
			throw new RuntimeException( 'WP-CLI ' . WP_CLI_PHAR_VERSION . ' download failed or does not match its pinned SHA-256' );
		}
		rename( $tmp, $phar );
	}

	return $phar;
}

function wpCliRoot( string $dir ): string {
	$site = json_decode( (string) file_get_contents( "$dir/site.json" ), true, 512, JSON_THROW_ON_ERROR );
	$root = "$dir/wp-cli-root";
	if ( ! is_dir( $root ) ) {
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
	$other = getenv( 'SP_WP_CORE_ZIP' );
	if ( is_string( $other ) && '' !== $other ) {
		// phpcs:ignore WordPress.WP.CapitalPDangit.MisspelledInText -- The ZIP directory is lowercase.
		return wpArchive( $other, 'file://' . wpCache() . "/$other", (string) getenv( 'SP_WP_CORE_SHA256' ), 'wordpress' );
	}

	// phpcs:ignore WordPress.WP.CapitalPDangit.MisspelledInText -- The ZIP directory is lowercase.
	return wpArchive( 'wordpress-' . WP_CORE_VERSION . '.zip', 'https://wordpress.org/wordpress-' . WP_CORE_VERSION . '.zip', WP_CORE_SHA256, 'wordpress' );
}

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

function wpCopy( string $from, string $to, array $skip = array() ): void {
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
		$file->isDir() ? @mkdir( $dest, 0777, true ) : copy( $file->getPathname(), $dest );
	}
}

function wpTemplate( string $file, array $fixture ): string {
	$repo            = dirname( __DIR__, 2 );
	$name            = (string) ( $fixture['schema']['name'] ?? 'app' );
	$platform        = json_decode( (string) file_get_contents( "$repo/tests/fixtures/platform.json" ), true, 512, JSON_THROW_ON_ERROR );
	$localized       = ( $fixture['schema']['locales'] ?? null ) !== null;
	$runtimeRequires = array_keys( array_filter( $platform['plugins'], static fn ( string $slug ): bool => 'polylang' !== $slug, ARRAY_FILTER_USE_KEY ) );
	$requires        = implode( ', ', array( ...$runtimeRequires, ...( $localized ? array( 'polylang' ) : array() ), 'spacepress-runtime' ) );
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
		'spVersion'       => wpConstant( "$repo/runtime/SpacePress/Wp/Runtime.php", 'VERSION' ),
		'version'         => wpConstant( "$repo/runtime/SpacePress/Wp/Runtime.php", 'VERSION' ),
		'schemaHash'      => substr( hash( 'sha256', json_encode( $fixture['schema'] ) ), 0, 16 ),
		'runtimeHash'     => 'tests',
	);
	$out             = (string) file_get_contents( $file );
	foreach ( $vars as $k => $v ) {
		$out = str_replace( '{{' . $k . '}}', (string) $v, $out );
	}

	return $out;
}

function wpConstant( string $file, string $name ): string {
	if ( preg_match( '/const\s+' . $name . "\s*=\s*'([^']*)';/", (string) file_get_contents( $file ), $m ) !== 1 ) {
		throw new RuntimeException( "no $name constant in $file" );
	}

	return $m[1];
}

function wpLoad( string $dir ): void {
	$site = json_decode( (string) file_get_contents( "$dir/site.json" ), true, 512, JSON_THROW_ON_ERROR );
	wpDefine( $dir, $site['url'] );
	require_once ABSPATH . 'wp-settings.php';
}

function wpDefine( string $dir, string $url ): void {
	$site = json_decode( (string) file_get_contents( "$dir/site.json" ), true, 512, JSON_THROW_ON_ERROR );
	defined( 'ABSPATH' ) || define( 'ABSPATH', $site['core'] . '/' );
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
	foreach ( array( 'AUTH_KEY', 'SECURE_AUTH_KEY', 'LOGGED_IN_KEY', 'NONCE_KEY', 'AUTH_SALT', 'SECURE_AUTH_SALT', 'LOGGED_IN_SALT', 'NONCE_SALT' ) as $k ) {
		define( $k, ( $site['salts'] ?? 'spacepress-test-' ) . $k );
	}
	$GLOBALS['table_prefix'] = 'wp_';
	define( 'WP_DEBUG', true );
	define( 'WP_DEBUG_DISPLAY', false );
	define( 'WP_DEBUG_LOG', "$dir/content/debug.log" );
	define( 'WP_USE_THEMES', getenv( 'SP_WP_THEMES' ) === '1' );
	define( 'SCRIPT_DEBUG', getenv( 'SP_WP_SCRIPT_DEBUG' ) === '1' );
	define( 'WP_SITEURL', $url );
	define( 'WP_HOME', $url );
	define( 'DISABLE_WP_CRON', true );
	define( 'WP_ENVIRONMENT_TYPE', 'local' );
	$host     = (string) parse_url( $url, PHP_URL_HOST ) . ':' . (string) parse_url( $url, PHP_URL_PORT );
	$_SERVER += array(
		'HTTP_HOST'       => $host,
		'SERVER_NAME'     => (string) parse_url( $url, PHP_URL_HOST ),
		'REQUEST_URI'     => '/',
		'SERVER_PROTOCOL' => 'HTTP/1.1',
		'REQUEST_METHOD'  => 'GET',
	);
}

if ( PHP_SAPI === 'cli' && realpath( $_SERVER['SCRIPT_FILENAME'] ?? '' ) === __FILE__ && ( $argv[1] ?? '' ) === 'install' ) {
	$dir  = $argv[2];
	$site = json_decode( (string) file_get_contents( "$dir/site.json" ), true, 512, JSON_THROW_ON_ERROR );
	wpDefine( $dir, $site['url'] );
	define( 'WP_INSTALLING', true );
	require_once ABSPATH . 'wp-settings.php';
	require_once ABSPATH . 'wp-admin/includes/upgrade.php';
	require_once ABSPATH . 'wp-admin/includes/plugin.php';
	$installed = wp_install( 'SpacePress test site', 'admin', 'admin@example.test', true, '', 'spacepress-test-admin' );
	update_option( 'permalink_structure', '/%postname%/' );
	$users = array( 'admin' => (int) $installed['user_id'] );
	foreach ( $site['users'] as $name => $role ) {
		$id = wp_insert_user(
			array(
				'user_login'   => $name,
				'user_pass'    => "spacepress-test-$name",
				'user_email'   => "$name@example.test",
				'display_name' => $name,
				'role'         => 'admin' === $role ? 'administrator' : $role,
			)
		);
		if ( $id instanceof WP_Error ) {
			fwrite( STDERR, $id->get_error_message() . "\n" );
			exit( 1 );
		}
		$users[ $name ] = (int) $id;
	}
	$passwords = array();
	foreach ( $users as $name => $id ) {
		[$password]         = WP_Application_Passwords::create_new_application_password( $id, array( 'name' => 'first tests' ) );
		$passwords[ $name ] = "$name:$password";
	}
	foreach ( $site['activate'] as $slug ) {
		$main  = 'sqlite-database-integration' === $slug ? 'load.php' : "$slug.php";
		$error = activate_plugin( "$slug/$main", '', false, 'woocommerce' !== $slug );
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

if ( PHP_SAPI === 'cli' && realpath( $_SERVER['SCRIPT_FILENAME'] ?? '' ) === __FILE__ && ( $argv[1] ?? '' ) === 'activate' ) {
	$dir  = $argv[2];
	$site = json_decode( (string) file_get_contents( "$dir/site.json" ), true, 512, JSON_THROW_ON_ERROR );
	wpDefine( $dir, $site['url'] );
	require_once ABSPATH . 'wp-settings.php';
	require_once ABSPATH . 'wp-admin/includes/plugin.php';
	deactivate_plugins( array_map( static fn ( string $slug ): string => "$slug/$slug.php", $site['deactivate'] ), true );
	foreach ( $site['activate'] as $slug ) {
		$error = activate_plugin( "$slug/$slug.php" );
		if ( $error instanceof WP_Error ) {
			fwrite( STDERR, "activating $slug: " . $error->get_error_message() . "\n" );
			exit( 1 );
		}
	}
	exit( 0 );
}

if ( PHP_SAPI === 'cli' && realpath( $_SERVER['SCRIPT_FILENAME'] ?? '' ) === __FILE__ && ( $argv[1] ?? '' ) === 'eval' ) {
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

if ( PHP_SAPI === 'cli' && realpath( $_SERVER['SCRIPT_FILENAME'] ?? '' ) === __FILE__ && ( $argv[1] ?? '' ) === 'serve' ) {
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
		)
	);
	$out  = array(
		'url'   => $site->url(),
		'dir'   => $site->dir,
		'users' => $site->credentials(),
	);
	if ( getenv( 'SP_WP_CLI' ) === '1' ) {
		$out['wpCli'] = array(
			'phar' => wpCliPhar(),
			'path' => wpCliRoot( $site->dir ),
		);
	}
	echo json_encode( $out ), "\n";
	fclose( STDOUT );
	pcntl_signal(
		SIGTERM,
		static function () use ( $site ): void {
			$site->destroy();
			exit( 0 );
		}
	);
	while ( true ) {
		pcntl_signal_dispatch();
		if ( ! $site->serving() ) {
			$site->destroy();
			exit( 1 );
		}
		usleep( 100_000 );
	}
}
