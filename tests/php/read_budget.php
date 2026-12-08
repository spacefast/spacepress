<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';

const BUDGET_PLUGIN = <<<'PLUGIN'
<?php
namespace SpacePress\Live {
    // The fixture uses test salts and runs on loopback. Fix the encryption nonce so the
    // byte comparison covers the Live token and the claims inside it.
    function random_bytes(int $length): string {
        static $sequence = 0;
        return substr(hash('sha256', (string) ++$sequence, true), 0, $length);
    }
}
namespace {
    if (isset($_SERVER['HTTP_X_SP_READ_BUDGET'])) {
        $direct = [];
        if (isset($_SERVER['HTTP_X_SP_READ_BUDGET_TRACE'])) {
            define('SAVEQUERIES', true);
        }
        add_action('plugins_loaded', static function () use (&$direct): void {
            \SpacePress\Wp\Connection::$observer = static function (string $sql) use (&$direct): void {
                $direct[] = isset($_SERVER['HTTP_X_SP_READ_BUDGET_TRACE']) ? [$sql, wp_debug_backtrace_summary(null, 2)] : [$sql, ''];
            };
        }, PHP_INT_MIN);
        // Registered from a shutdown function, so it runs after every other one of this request.
        register_shutdown_function(static function () use (&$direct): void {
            register_shutdown_function(static function () use (&$direct): void {
                global $wpdb, $wp_object_cache;
                $trace = isset($_SERVER['HTTP_X_SP_READ_BUDGET_TRACE']);
                $short = static fn (string $sql): string => substr((string) preg_replace('/\s+/', ' ', $sql), 0, 240);
                file_put_contents(WP_CONTENT_DIR . '/read-budget.json', json_encode([
                    'sample' => $_SERVER['HTTP_X_SP_READ_BUDGET'],
                    'user' => get_current_user_id(),
                    'wpdb' => (int) $wpdb->num_queries,
                    'direct' => count($direct),
                    'files' => count(get_included_files()),
                    'trips' => $wp_object_cache->trips ?? null,
                    'statements' => !$trace ? null : [
                        ...array_map(static fn (array $q): string => 'wpdb: ' . $short((string) $q[0]) . ' <- ' . substr((string) $q[2], -600), $wpdb->queries ?? []),
                        ...array_map(static fn (array $q): string => 'spacepress: ' . $short($q[0]) . ' <- ' . substr($q[1], -600), $direct),
                    ],
                ], JSON_PARTIAL_OUTPUT_ON_ERROR | JSON_INVALID_UTF8_SUBSTITUTE));
            });
        });
    }
}
PLUGIN;

[, $app, $content] = $argv;
$site              = wpSite(
	"read-budget-$app",
	array(
		'wpContent' => $content,
		'users'     => array( 'ann' => 'subscriber' ),
		'muPlugins' => array( 'read-budget' => BUDGET_PLUGIN ),
	)
);
wp_set_current_user( 1 );
if ( isset( $argv[3] ) ) {
	\SpacePress\Sync\Seed::run( \SpacePress\Wp\Runtime::plugin(), $argv[3] );
}
if ( class_exists( ActionScheduler_DataController::class ) ) {
	ActionScheduler_DataController::mark_migration_complete();
}
$api    = static fn ( string $path ): string => (string) substr( \SpacePress\Wp\Facade::url( $path ), strlen( home_url() ) );
$routes = match ( $app ) {
	'drive-store' => array(
		'catalog'  => '/',
		'product'  => '/drives/wd-red-plus-4tb/',
		'api-list' => $api( '/drives?limit=24' ),
	),
	'www' => array(
		'doc'           => '/docs/getting-started/',
		'route-handler' => '/api/examples.json',
		'api-list'      => $api( '/docs?limit=24' ),
	),
	'shop', 'shop-24' => array(
		'catalog' => '/shop/',
		'product' => '/products/ceramic-mug/',
	),
};
if ( 'shop-24' === $app ) {
	$site->startServer();
	file_get_contents( $site->url() . '/shop/' );
	for ( $n = 3; $n <= 24; $n++ ) {
		$product = new WC_Product_Simple();
		$product->set_name( "Budget mug $n" );
		$product->set_regular_price( '24.00' );
		$product->set_status( 'publish' );
		$product->save();
	}
}
$ann                         = $site->userId( 'ann' );
$expires                     = time() + DAY_IN_SECONDS;
$cookie                      = wp_generate_auth_cookie( $ann, $expires, 'logged_in', WP_Session_Tokens::get_instance( $ann )->create( $expires ) );
$_COOKIE[ LOGGED_IN_COOKIE ] = $cookie;
wp_set_current_user( $ann );
$nonce = wp_create_nonce( 'wp_rest' );
unset( $_COOKIE[ LOGGED_IN_COOKIE ] );
$site->actAs( null );
$visitors = array(
	'anonymous' => array(),
	'signed-in' => array( 'Cookie: ' . LOGGED_IN_COOKIE . '=' . rawurlencode( $cookie ), "X-WP-Nonce: $nonce" ),
);
$site->startServer();

function fetch( string $url, array $headers ): array {
	$ch = curl_init( $url );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 120,
			CURLOPT_HTTPHEADER     => $headers,
		)
	);
	$body = (string) curl_exec( $ch );

	return array( (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ), $body );
}

$sample  = static function ( string $name, string $path, array $headers, bool $trace = false ) use ( $site, $app ): array {
	[$status, $body] = fetch( $site->url() . $path, array( ...$headers, "X-SP-Read-Budget: $name", ...( $trace ? array( 'X-SP-Read-Budget-Trace: 1' ) : array() ) ) );
	if ( 200 !== $status ) {
		throw new RuntimeException( "$name answered $status:\n" . substr( $body, 0, 2000 ) );
	}
	$seen = json_decode( (string) file_get_contents( $site->content . '/read-budget.json' ), true, 512, JSON_THROW_ON_ERROR );
	if ( $seen['sample'] !== $name ) {
		throw new RuntimeException( "no counts for $name" );
	}
	if ( str_starts_with( $app, 'shop' ) && str_starts_with( $name, 'catalog/' ) ) {
		$cards    = substr_count( $body, 'class="product-card"' );
		$expected = 'shop-24' === $app ? 24 : 2;
		if ( $cards !== $expected ) {
			throw new RuntimeException( "$name rendered $cards of $expected products" );
		}
	}
	$list = str_contains( $name, 'api-list' ) ? json_decode( $body, true )['data'] ?? null : null;

	return array(
		'sql'   => $seen['wpdb'] + $seen['direct'],
		'body'  => hash( 'sha256', $body ),
		'bytes' => strlen( $body ),
		'rows'  => is_array( $list ) ? count( $list ) : null,
	) + $seen;
};
$median  = static function ( array $values ): mixed {
	sort( $values );

	return $values[ intdiv( count( $values ), 2 ) ];
};
$measure = static function ( bool $trace ) use ( $routes, $visitors, $sample, $median, $ann ): array {
	$out = array();
	foreach ( $routes as $route => $path ) {
		foreach ( $visitors as $who => $headers ) {
			$name     = "$route/$who";
			$expected = 'anonymous' === $who ? 0 : $ann;
			for ( $i = 0; $i < 2; $i++ ) {
				$sample( "$name/warm-$i", $path, $headers );
			}
			$runs = array();
			for ( $i = 0; $i < 5; $i++ ) {
				$run = $sample( "$name/$i", $path, $headers, $trace );
				if ( $run['user'] !== $expected ) {
					throw new RuntimeException( "$name ran as user {$run['user']}" );
				}
				$runs[] = $run;
			}
			if ( count( array_unique( array_column( $runs, 'body' ) ) ) !== 1 ) {
				throw new RuntimeException( "$name answered different bodies to the same request" );
			}
			$trips        = array_map( static fn ( array $r ): ?int => null === $r['trips'] ? null : $r['trips']['single'] + $r['trips']['multi'], $runs );
			$out[ $name ] = array(
				'sql'        => $median( array_column( $runs, 'sql' ) ),
				'wpdb'       => $median( array_column( $runs, 'wpdb' ) ),
				'spacepress' => $median( array_column( $runs, 'direct' ) ),
				'files'      => $median( array_column( $runs, 'files' ) ),
				'trips'      => $median( $trips ),
				'rows'       => $runs[0]['rows'],
				'body'       => $runs[0]['body'],
				'bytes'      => $runs[0]['bytes'],
				'max_sql'    => max( array_column( $runs, 'sql' ) ),
				'max_trips'  => max( $trips ),
			)
				+ ( $trace ? array(
					'statements' => $runs[0]['statements'],
					'gets'       => $runs[0]['trips']['log'] ?? array(),
				) : array() );
		}
	}

	return $out;
};

$measureRuntime = static function () use ( $site, $measure ): array {
	$trace = getenv( 'SP_READ_BUDGET_TRACE' ) === '1';
	$cache = $site->content . '/object-cache.php';
	$cold  = $measure( false );
	copy( __DIR__ . '/fixtures/object-cache.php', $cache );
	$warm = $measure( $trace );
	rename( $cache, "$cache.used" );

	$report = array();
	foreach ( $warm as $name => $counts ) {
		if ( $counts['body'] !== $cold[ $name ]['body'] ) {
			throw new RuntimeException( "$name answers differently with a persistent object cache than without one" );
		}
		$report[ $name ] = array(
			'cold'       => $cold[ $name ]['sql'],
			'cold_files' => $cold[ $name ]['files'],
			'max_cold'   => $cold[ $name ]['max_sql'],
		) + $counts;
	}
	return $report;
};
$baseline       = getenv( 'SP_READ_BUDGET_BASELINE' );
if ( false !== $baseline ) {
	if ( ! is_file( "$baseline/SpacePress/Wp/Connection.php" ) ) {
		throw new RuntimeException( 'SP_READ_BUDGET_BASELINE must point to an extracted runtime directory' );
	}
	$site->stopServer();
	$runtime = $site->content . '/plugins/spacepress-runtime/sp';
	rename( $runtime, "$runtime.current" );
	wpCopy( "$baseline/SpacePress", $runtime );
	$site->startServer();
	$before = $measureRuntime();
	$site->stopServer();
	rename( $site->content . '/object-cache.data', $site->content . '/object-cache.baseline' );
	rename( $runtime, "$runtime.baseline" );
	rename( "$runtime.current", $runtime );
	$site->startServer();
}
$report = $measureRuntime();
foreach ( $before ?? array() as $name => $counts ) {
	if ( $counts['body'] !== $report[ $name ]['body'] ) {
		throw new RuntimeException( "$name response changed from {$counts['body']} to {$report[$name]['body']} (SHA-256)" );
	}
	$report[ $name ]['before'] = $counts;
}
echo json_encode( $report, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR ), "\n";
