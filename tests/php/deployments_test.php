<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

// The plugin as `spacepress plugin` packages it: with the requirements.json its compiler writes.
$copy = sys_get_temp_dir() . '/spacepress-deployments-' . bin2hex( random_bytes( 4 ) );
wpCopy( dirname( __DIR__, 2 ) . '/runtime/spacepress-plugin', $copy );
copy( dirname( __DIR__ ) . '/fixtures/platform.json', "$copy/requirements.json" );
register_shutdown_function( static fn () => exec( 'rm -rf ' . escapeshellarg( $copy ) ) );
$plugin = "$copy/spacepress.php";
$mu     = "<?php\nrequire " . var_export( $plugin, true ) . ";\n";
$schema = require dirname( __DIR__ ) . '/runtime-schema/base.schema.php';
$wp     = wpSite(
	'deployments',
	array(
		'schema'    => $schema,
		'identity'  => true,
		'server'    => true,
		'muPlugins' => array( 'deployment-permissions' => $mu ),
	)
);
check(
	'a plain request skips deployment and setup implementations',
	array_filter(
		array(
			SpacePressPlugin\Setup::class,
			SpacePressPlugin\Receiver::class,
			SpacePressPlugin\Deployments::class,
			SpacePressPlugin\Trees::class,
			SpacePressPlugin\Requirements::class,
		),
		static fn ( string $class ): bool => class_exists( $class, false )
	) === array()
);
$admin           = $wp->userId( 'admin' );
[$scoped, $item] = WP_Application_Passwords::create_new_application_password( $admin, array( 'name' => 'scoped deployment reader' ) );
SpacePress\Wp\AgentScope::store(
	$admin,
	$item['uuid'],
	array(
		'write'     => false,
		'personal'  => false,
		'abilities' => null,
	)
);
[$unscoped] = WP_Application_Passwords::create_new_application_password( $admin, array( 'name' => 'deployment reader' ) );
update_option(
	'sp_deployments',
	array(
		array(
			'build' => str_repeat( '0', 64 ),
			'user'  => $admin,
			'name'  => 'example',
			'at'    => '2026-11-15T00:00:00Z',
			'kind'  => 'deploy',
		),
	)
);
$request         = static function ( string $password, string $path = '/wp-json/wp-abilities/v1/abilities/sp/deployments/run' ) use ( $wp ): array {
	$curl = curl_init( $wp->url() . $path );
	curl_setopt_array(
		$curl,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 60,
			CURLOPT_USERPWD        => 'admin:' . $password,
		)
	);
	$body   = curl_exec( $curl );
	$status = curl_getinfo( $curl, CURLINFO_RESPONSE_CODE );
	curl_close( $curl );

	return array( $status, json_decode( (string) $body, true ) );
};
[$status, $body] = $request( $scoped );
eq( 'a scoped administrator credential cannot list deployment history', $status, 403 );
check( 'the refusal does not disclose the deploying account', ! str_contains( json_encode( $body ), '"by":"admin"' ) );
[$status, $body] = $request( $unscoped );
eq( 'an unscoped administrator may list deployment history', $status, 200 );
eq( 'the permitted list includes its deploying account', $body['deployments'][0]['by'] ?? null, 'admin' );
// On a network another site may still run the pre-release plugin and scope a password under the earlier
// key after this site has moved: the receiver refuses it as it refuses one scoped under the current key.
update_option( 'sp_brand_upgrade', 1 );
[$earlier, $earlierItem] = WP_Application_Passwords::create_new_application_password( $admin, array( 'name' => 'scoped elsewhere' ) );
$passwords               = get_user_meta( $admin, WP_Application_Passwords::USERMETA_KEY_APPLICATION_PASSWORDS, true );
foreach ( $passwords as &$entry ) {
	if ( $entry['uuid'] === $earlierItem['uuid'] ) {
		$entry['tp_scope'] = array(
			'write'     => false,
			'personal'  => false,
			'abilities' => null,
		);
	}
}
unset( $entry );
update_user_meta( $admin, WP_Application_Passwords::USERMETA_KEY_APPLICATION_PASSWORDS, $passwords );
[$status, $body] = $request( $earlier, '/wp-json/spacepress-deploy/v1/site' );
eq( 'a password scoped under the earlier key cannot deploy on a settled site', array( $status, $body['code'] ?? null ), array( 403, 'sp_forbidden' ) );

// Commerce builds are qualified on the receiver instead of unconditionally rejected:
// refused when WooCommerce is missing/inactive or HPOS is enabled, and accepted once WooCommerce
// meets the build floor with legacy order storage enabled.
$root    = \SpacePressPlugin\Site::store();
$app     = str_repeat( 'a', 64 );
$runtime = str_repeat( 'b', 64 );
wp_mkdir_p( "$root/app/$app/plugins/spacepress-app-example" );
wp_mkdir_p( "$root/runtime/$runtime" );
wp_mkdir_p( "$root/build" );
wp_mkdir_p( "$root/ready" );
file_put_contents( "$root/runtime/$runtime/spacepress-loader.php", '<?php' );
$manifest = array(
	'format'  => 'spacepress.build.v1',
	'name'    => 'example',
	'runtime' => $runtime,
	'app'     => $app,
);
$bytes    = json_encode( $manifest );
$build    = hash( 'sha256', $bytes );
file_put_contents( "$root/build/$build.json", $bytes );
file_put_contents( "$root/ready/$build.json", '{}' );
$hosted = array(
	'format'   => 'spacepress.hosted.v1',
	'requires' => array( 'woocommerce' => '>=11.3.0' ),
);
file_put_contents( "$root/app/$app/manifest.json", json_encode( $hosted ) );
/** Names the example's trees by what they now hold, as an upload does, and makes a ready build of them. */
$seal = static function () use ( $root, &$app, &$runtime, &$manifest, &$bytes, &$build ): void {
	foreach ( array( 'app', 'runtime' ) as $kind ) {
		$manifest[ $kind ] = \SpacePressPlugin\Trees::digest( "$root/$kind/{$$kind}" );
		rename( "$root/$kind/{$$kind}", "$root/$kind/{$manifest[ $kind ]}" );
		$$kind = $manifest[ $kind ];
	}
	$bytes = json_encode( $manifest );
	$build = hash( 'sha256', $bytes );
	file_put_contents( "$root/build/$build.json", $bytes );
	file_put_contents( "$root/ready/$build.json", '{}' );
};
$seal();
/** Whether $fn throws a RuntimeException whose message holds $needle. */
$throwsWith = static function ( callable $fn, string $needle ): bool {
	try {
		$fn();
		return false;
	} catch ( RuntimeException $e ) {
		return str_contains( $e->getMessage(), $needle );
	}
};
/** What a receiver call refuses with, [status, problem], or null when it is accepted. */
$refusalOf = static function ( callable $fn ): ?array {
	try {
		$fn();
		return null;
	} catch ( \SpacePressPlugin\Refusal $refusal ) {
		return array( $refusal->status, $refusal->problem );
	}
};
$live    = \SpacePressPlugin\Site::live();
$history = \SpacePressPlugin\Site::history();
check( 'a commerce build is refused when WooCommerce is not installed/active', $throwsWith( static fn () => \SpacePressPlugin\Site::checkCommerce( $manifest ), 'requires WooCommerce 11.3.0' ) );
check( 'commerce rollback is refused while WooCommerce is missing', $throwsWith( static fn () => \SpacePressPlugin\Receiver::rollback( $build ), 'requires WooCommerce 11.3.0' ) );
eq( 'a refused commerce rollback preserves the live build and history', array( \SpacePressPlugin\Site::live(), \SpacePressPlugin\Site::history() ), array( $live, $history ) );
// With WooCommerce 11.3.0 active and HPOS enabled, checkCommerce refuses HPOS; with HPOS disabled, it accepts!
define( 'WC_VERSION', '11.3.0' );
update_option( 'woocommerce_custom_orders_table_enabled', 'yes', false );
check( 'commerce check refuses HPOS-enabled order storage', $throwsWith( static fn () => \SpacePressPlugin\Site::checkCommerce( $manifest ), 'HPOS' ) );
delete_option( 'woocommerce_custom_orders_table_enabled' );
\SpacePressPlugin\Site::checkCommerce( $manifest );
\SpacePressPlugin\Receiver::rollback( $build );
eq( 'qualified WooCommerce builds are accepted for deployment and rollback', \SpacePressPlugin\Site::live(), $build );
file_put_contents(
	"$root/app/$app/manifest.json",
	json_encode(
		array(
			'format'   => 'spacepress.hosted.v1',
			'requires' => array(),
		)
	)
);
$seal();
\SpacePressPlugin\Site::checkCommerce( $manifest );
\SpacePressPlugin\Receiver::rollback( $build );
eq( 'ordinary ready builds can still be selected', \SpacePressPlugin\Site::live(), $build );
// The runtime loaded now can't read the schema of a build made for a later series. That build's own runtime can.
$later_dir = "$root/app/$app/plugins/spacepress-app-example/sp/app";
wp_mkdir_p( $later_dir );
file_put_contents( "$later_dir/schema.php", "<?php return array( 'version' => 5, 'runtime' => '999.0' );" );
$seal();
update_option( \SpacePressPlugin\Site::LIVE, str_repeat( '0', 64 ) );
$links   = get_option( \SpacePress\Wp\PublicFiles::SYMLINKS_OPTION );
$problem = null;
try {
	\SpacePressPlugin\Receiver::rollback( $build );
} catch ( RuntimeException $e ) {
	$problem = $e->getMessage();
}
eq( 'a build of a later series can be made live, and links its files itself', array( $problem, \SpacePressPlugin\Site::live(), get_option( \SpacePress\Wp\PublicFiles::SYMLINKS_OPTION ) ), array( null, $build, $links ) );
unlink( "$root/app/$app/plugins/spacepress-app-example/sp/app/schema.php" );
$seal();

// Multi-part DB-staged push uploads (no local flock/filesystem temp part dependency).
$tree_tmp = sys_get_temp_dir() . '/spacepress-part-tree-' . bin2hex( random_bytes( 4 ) );
wp_mkdir_p( "$tree_tmp/plugins/spacepress-app-example" );
file_put_contents( "$tree_tmp/plugins/spacepress-app-example/hello.txt", str_repeat( "part-data\n", 200 ) );
$tree_digest = \SpacePressPlugin\Trees::digest( $tree_tmp );
$zip_path    = "$tree_tmp.zip";
$zip         = new ZipArchive();
$zip->open( $zip_path, ZipArchive::CREATE | ZipArchive::OVERWRITE );
$zip->addFile( "$tree_tmp/plugins/spacepress-app-example/hello.txt", 'plugins/spacepress-app-example/hello.txt' );
$zip->close();
$zip_bytes = (string) file_get_contents( $zip_path );
$zip_sha   = hash( 'sha256', $zip_bytes );
$part_len  = max( 1, intdiv( strlen( $zip_bytes ), 3 ) );
$chunks    = array(
	substr( $zip_bytes, 0, $part_len ),
	substr( $zip_bytes, $part_len, $part_len ),
	substr( $zip_bytes, $part_len * 2 ),
);
$part_manifest = array(
	'format'   => 'spacepress.build.v1',
	'name'     => 'example',
	'runtime'  => $runtime,
	'app'      => $tree_digest,
	'identity' => false,
	'admin'    => false,
);
$part_bytes    = json_encode( $part_manifest );
$part_build    = hash( 'sha256', $part_bytes );
file_put_contents( "$root/build/$part_build.json", $part_bytes );
$deploy_id = bin2hex( random_bytes( 16 ) );
update_option(
	\SpacePressPlugin\Site::PENDING,
	array(
		$deploy_id => array(
			'build'   => $part_build,
			'token'   => hash( 'sha256', bin2hex( random_bytes( 32 ) ) ),
			'expires' => time() + 3600,
			'user'    => $admin,
		),
	),
	false
);
$send_part = static function ( int $index, int $total, string $body, ?string $sha = null ) use ( $deploy_id, $zip_sha ): array {
	$req = new WP_REST_Request( 'POST' );
	$req->set_url_params(
		array(
			'id'   => $deploy_id,
			'kind' => 'app',
		)
	);
	$req->set_query_params(
		array(
			'index'  => $index,
			'total'  => $total,
			'sha256' => $sha ?? $zip_sha,
		)
	);
	$req->set_body( $body );

	return \SpacePressPlugin\Receiver::part( $req );
};
global $wpdb;
$parts_table  = $wpdb->prefix . 'sp__deploy_parts';
$staged_parts = static fn (): int => (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM `$parts_table` WHERE `deployment` = %s", $deploy_id ) );
eq( 'part 0 stages in DB and reports incomplete', $send_part( 0, 3, $chunks[0] ), array( 'received' => 0, 'complete' => false ) );
eq( 'part 0 is stored in sp__deploy_parts (not local .tmp)', $staged_parts(), 1 );
eq( 'no local .tmp/deploy-* directory is created for DB-staged parts', is_dir( "$root/.tmp/deploy-$deploy_id-app" ), false );
eq( 'part 1 stages in DB', $send_part( 1, 3, $chunks[1] ), array( 'received' => 1, 'complete' => false ) );
eq( 'final part 2 assembles from DB, verifies digest, and publishes tree', $send_part( 2, 3, $chunks[2] ), array( 'received' => 2, 'complete' => true ) );
check( 'published tree exists with expected content', file_get_contents( "$root/app/$tree_digest/plugins/spacepress-app-example/hello.txt" ) === str_repeat( "part-data\n", 200 ) );
eq( 'sp__deploy_parts rows are cleaned after assembly', $staged_parts(), 0 );
// Lock contention on `deploy` during final-part publication returns retryable 503 and preserves staged parts.
\SpacePressPlugin\Trees::remove( "$root/app/$tree_digest" );
eq( 'part 0 re-stages for lock-contention test', $send_part( 0, 3, $chunks[0] ), array( 'received' => 0, 'complete' => false ) );
eq( 'part 1 re-stages for lock-contention test', $send_part( 1, 3, $chunks[1] ), array( 'received' => 1, 'complete' => false ) );
$locks_table   = $wpdb->prefix . 'sp__locks';
$deploy_key    = 'spacepress:site:' . substr( hash( 'sha256', DB_NAME . ':' . $wpdb->prefix . ':deploy' ), 0, 40 );
$wait_prop     = new ReflectionProperty( \SpacePressPlugin\Receiver::class, 'publish_lock_wait' );
$orig_wait     = $wait_prop->getValue();
$wait_prop->setValue( null, 0 );
$wpdb->query( $wpdb->prepare( "INSERT INTO `$locks_table` (`name`, `owner`, `acquired_at`, `expires_at`) VALUES (%s, %s, %d, %d)", $deploy_key, str_repeat( 'f', 32 ), time(), time() + 120 ) );
try {
	$busy_refusal = $refusalOf( static fn () => $send_part( 2, 3, $chunks[2] ) );
} finally {
	$wpdb->query( $wpdb->prepare( "DELETE FROM `$locks_table` WHERE `name` = %s", $deploy_key ) );
	$wait_prop->setValue( null, $orig_wait );
}
eq( 'deploy lock contention returns retryable 503 sp_busy instead of 422', $busy_refusal, array( 503, 'sp_busy' ) );
eq( 'deploy lock contention preserves all staged parts for retry', $staged_parts(), 3 );
eq( 'retrying only the final part after lock clears publishes the tree', $send_part( 2, 3, $chunks[2] ), array( 'received' => 2, 'complete' => true ) );
eq( 'staged parts are cleaned after successful retry publication', $staged_parts(), 0 );
// Confirmed invalid archive (not a ZIP) returns 422 and cleans up staged parts.
\SpacePressPlugin\Trees::remove( "$root/app/$tree_digest" );
$bad_archive = 'not-a-valid-zip-archive-payload';
eq( 'confirmed invalid archive returns 422 sp_invalid', $refusalOf( static fn () => $send_part( 0, 1, $bad_archive, hash( 'sha256', $bad_archive ) ) ), array( 422, 'sp_invalid' ) );
eq( 'confirmed invalid archive cleans up staged parts', $staged_parts(), 0 );
// Missing part 0 on final chunk returns 409 and cleans staged rows.
$missing_refusal = null;
try {
	$send_part( 1, 2, $chunks[1] );
} catch ( \SpacePressPlugin\Refusal $refusal ) {
	$missing_refusal = array( $refusal->status, str_contains( $refusal->getMessage(), 'Part 0' ) );
}
eq( 'missing earlier part returns 409', $missing_refusal, array( 409, true ) );
\SpacePressPlugin\Trees::remove( $tree_tmp );
@unlink( $zip_path );
update_option( \SpacePressPlugin\Site::PENDING, array(), false );

// Store::gc() retention: retains the last 3 builds (and prunes older build manifests, ready markers,
// unreferenced runtime/app trees, and single-site public assets).
$gc_root   = sys_get_temp_dir() . '/spacepress-gc-' . bin2hex( random_bytes( 4 ) );
$gc_assets = sys_get_temp_dir() . '/spacepress-gc-assets-' . bin2hex( random_bytes( 4 ) );
register_shutdown_function( static fn () => exec( 'rm -rf ' . escapeshellarg( $gc_root ) . ' ' . escapeshellarg( $gc_assets ) ) );
require_once dirname( __DIR__, 2 ) . '/runtime/wp-plugin/spacepress-loader.php';
// A retained build can be restored without an inventory. Malformed inventory data
// must never turn a private store file into a mirror candidate.
eq( 'old builds fall back to their checked walk', \SpacePress\Loader\Store::browser_assets( $root, $manifest ), null );
$asset_inventory = "$root/app/$app/browser-assets.json";
foreach ( array( array( 'runtime' => array() ), array( 'files' => array( false ) ), array( 'mounts' => array( array() ) ) ) as $invalid ) {
	$inventory = $invalid + array(
		'format' => 'spacepress.browser-assets.v1',
		'runtime' => $runtime,
		'mounts' => array(
			'runtime' => 'r-{runtime}',
			'app/plugins/spacepress-app-example/sp/app/assets' => '{app}/assets',
			'app/plugins/spacepress-app-example/sp/app/client' => '{app}/client',
			'app/plugins/spacepress-app-example/public' => '{app}/public',
		),
		'files' => array(),
	);
	file_put_contents( $asset_inventory, json_encode( $inventory, JSON_THROW_ON_ERROR ) );
	$refused = false;
	try {
		\SpacePressPlugin\Trees::mirror_build( $root, $gc_assets, $manifest );
	} catch ( RuntimeException $error ) {
		$refused = str_contains( $error->getMessage(), 'browser' );
	}
	check( 'bad browser inventory rejected before publication', $refused && ! is_dir( $gc_assets ) );
}
unlink( $asset_inventory );
\SpacePressPlugin\Trees::prepare( $gc_root );
/**
 * Five ready builds 1..5 in store $root, with runtime and app trees named from $seed and their public
 * assets under $assets (and a progress marker when $progress): each build's build, runtime and app ids.
 */
$write_builds = static function ( string $root, string $assets, string $seed, bool $progress ): array {
	$builds = array();
	for ( $i = 1; $i <= 5; $i++ ) {
		$rt = hash( 'sha256', "{$seed}rt-$i" );
		$ap = hash( 'sha256', "{$seed}ap-$i" );
		wp_mkdir_p( "$root/runtime/$rt" );
		wp_mkdir_p( "$root/app/$ap/plugins/spacepress-app-example" );
		wp_mkdir_p( "$assets/runtime/$rt" );
		wp_mkdir_p( "$assets/app/$ap" );
		$m = json_encode(
			array(
				'format'   => 'spacepress.build.v1',
				'name'     => 'example',
				'runtime'  => $rt,
				'app'      => $ap,
				'identity' => false,
				'admin'    => false,
			)
		);
		$b = hash( 'sha256', $m );
		file_put_contents( "$root/build/$b.json", $m );
		file_put_contents( "$root/ready/$b.json", '{}' );
		if ( $progress ) {
			file_put_contents( "$root/ready/$b.progress.json", '{}' );
		}
		$builds[ $i ] = array( 'build' => $b, 'runtime' => $rt, 'app' => $ap );
	}
	return $builds;
};
$gc_builds = $write_builds( $gc_root, $gc_assets, '', true );
// A build whose rules run before its files closes earlier builds' copies of them, and a rollback opens them again.
$hidden_build = $gc_builds[2]['app'];
$hidden_top   = 'plugins/spacepress-app-example/public';
foreach ( array( 'plan.pdf' => 'paper', 'deep/data.json' => '{}', 'logo.svg' => '<svg/>', 'own.pdf' => 'the build\'s' ) as $file => $text ) {
	foreach ( array( $gc_root, $gc_assets ) as $where ) {
		wp_mkdir_p( dirname( "$where/app/$hidden_build/$hidden_top/$file" ) );
		file_put_contents( "$where/app/$hidden_build/$hidden_top/$file", $text );
	}
}
// Files that aren't what the build has: someone else's.
file_put_contents( "$gc_assets/app/$hidden_build/$hidden_top/own.pdf", 'another text' );
file_put_contents( "$gc_assets/app/$hidden_build/$hidden_top/new.pdf", 'only here' );
$mirrored = static function () use ( $gc_assets, $hidden_build, $hidden_top ): array {
	$files = array();
	foreach ( array( 'plan.pdf', 'deep/data.json', 'logo.svg', 'own.pdf', 'new.pdf' ) as $file ) {
		$files[ $file ] = is_file( "$gc_assets/app/$hidden_build/$hidden_top/$file" );
	}
	return array_keys( array_filter( $files ) );
};
eq( 'Trees::hide() takes its own copies of files only', array( \SpacePressPlugin\Trees::hide( $gc_root, $gc_assets, 'example', array( 'svg', 'css' ) ), $mirrored() ), array( 2, array( 'logo.svg', 'own.pdf', 'new.pdf' ) ) );
eq( 'and finds nothing the second time', \SpacePressPlugin\Trees::hide( $gc_root, $gc_assets, 'example', array( 'svg', 'css' ) ), 0 );
\SpacePressPlugin\Trees::mirror( $gc_root, $gc_assets, 'app', $hidden_build );
eq( 'Trees::mirror() puts them back for a rollback', array( $mirrored(), file_get_contents( "$gc_assets/app/$hidden_build/$hidden_top/own.pdf" ) ), array( array( 'plan.pdf', 'deep/data.json', 'logo.svg', 'own.pdf', 'new.pdf' ), 'another text' ) );
$legacy_manifest = json_encode(
	array(
		'format'   => \SpacePressPlugin\Legacy::BUILD_FORMAT,
		'name'     => 'example',
		'runtime'  => hash( 'sha256', 'legacy-rt' ),
		'app'      => hash( 'sha256', 'legacy-ap' ),
		'identity' => false,
		'admin'    => false,
	)
);
$legacy_build    = hash( 'sha256', $legacy_manifest );
file_put_contents( "$gc_root/build/$legacy_build.json", $legacy_manifest );
$removed = \SpacePress\Loader\Store::gc(
	$gc_root,
	array( $gc_builds[5]['build'], $gc_builds[4]['build'], $gc_builds[3]['build'] )
);
check( 'Store::gc() removes the 2 oldest builds and their progress files', ! is_file( "$gc_root/build/{$gc_builds[1]['build']}.json" ) && ! is_file( "$gc_root/ready/{$gc_builds[1]['build']}.progress.json" ) && ! is_dir( "$gc_root/runtime/{$gc_builds[1]['runtime']}" ) && ! is_dir( "$gc_root/app/{$gc_builds[2]['app']}" ) );
check( 'Store::gc() keeps pre-release build manifests as read-only records', is_file( "$gc_root/build/$legacy_build.json" ) );
check( 'Store::gc() retains the 3 newest builds and their trees', is_file( "$gc_root/build/{$gc_builds[3]['build']}.json" ) && is_dir( "$gc_root/runtime/{$gc_builds[4]['runtime']}" ) && is_dir( "$gc_root/app/{$gc_builds[5]['app']}" ) );
// Verify Site::retainedBuilds(3) + Receiver::gc(3) picks live + baseline + last 3 builds from history.
$orig_history = get_option( \SpacePressPlugin\Site::HISTORY );
$orig_live    = get_option( \SpacePressPlugin\Site::LIVE );
$site_assets  = \SpacePressPlugin\Site::assets();
$hist_builds  = $write_builds( $root, $site_assets, 'site-', false );
update_option(
	\SpacePressPlugin\Site::HISTORY,
	array_map(
		static fn ( array $b ): array => array( 'build' => $b['build'], 'kind' => 'deploy' ),
		array_values( $hist_builds )
	),
	false
);
update_option( \SpacePressPlugin\Site::LIVE, $hist_builds[5]['build'], true );
eq(
	'Site::retainedBuilds(3) retains the 3 most recent builds',
	\SpacePressPlugin\Site::retainedBuilds( 3 ),
	array( $hist_builds[5]['build'], $hist_builds[4]['build'], $hist_builds[3]['build'] )
);
\SpacePressPlugin\Receiver::gc( 3 );
check(
	'Receiver::gc(3) deletes builds and public assets older than the last 3 while keeping the last 3 intact',
	! is_dir( "$root/runtime/{$hist_builds[1]['runtime']}" )
	&& ! is_dir( "$root/app/{$hist_builds[2]['app']}" )
	&& ! is_dir( "$site_assets/runtime/{$hist_builds[1]['runtime']}" )
	&& ! is_dir( "$site_assets/app/{$hist_builds[2]['app']}" )
	&& is_dir( "$root/runtime/{$hist_builds[3]['runtime']}" )
	&& is_dir( "$root/app/{$hist_builds[5]['app']}" )
	&& is_dir( "$site_assets/runtime/{$hist_builds[3]['runtime']}" )
	&& is_dir( "$site_assets/app/{$hist_builds[5]['app']}" )
);
// Review regression: retainedBuilds(3) counts history builds separately from protected (live/baseline/prepared) builds.
update_option( \SpacePressPlugin\Site::LIVE, $hist_builds[3]['build'], true );
update_option( \SpacePressPlugin\Site::PREPARED, $hist_builds[4]['build'], false );
update_option(
	\SpacePressPlugin\Site::HISTORY,
	array(
		array( 'build' => $hist_builds[3]['build'], 'kind' => 'deploy' ),
		array( 'build' => $hist_builds[4]['build'], 'kind' => 'deploy' ),
		array( 'build' => $hist_builds[5]['build'], 'kind' => 'deploy' ),
		array( 'build' => $hist_builds[3]['build'], 'kind' => 'rollback' ),
	),
	false
);
$retained_sep = \SpacePressPlugin\Site::retainedBuilds( 3 );
delete_option( \SpacePressPlugin\Site::PREPARED );
check(
	'Site::retainedBuilds(3) keeps the 3 newest history builds in addition to protected builds',
	in_array( $hist_builds[3]['build'], $retained_sep, true )
	&& in_array( $hist_builds[4]['build'], $retained_sep, true )
	&& in_array( $hist_builds[5]['build'], $retained_sep, true )
);
for ( $i = 3; $i <= 5; $i++ ) {
	\SpacePressPlugin\Trees::remove( "$site_assets/runtime/{$hist_builds[ $i ]['runtime']}" );
	\SpacePressPlugin\Trees::remove( "$site_assets/app/{$hist_builds[ $i ]['app']}" );
}
// Restore live/history for the remainder of the test file.
file_put_contents( "$root/build/$build.json", $bytes );
file_put_contents( "$root/ready/$build.json", '{}' );
wp_mkdir_p( "$root/runtime/$runtime" );
wp_mkdir_p( "$root/app/$app/plugins/spacepress-app-example" );
file_put_contents( "$root/runtime/$runtime/spacepress-loader.php", '<?php' );
update_option( \SpacePressPlugin\Site::HISTORY, $orig_history, false );
update_option( \SpacePressPlugin\Site::LIVE, $orig_live, true );

// Prepared-build reservation blocks another build until finalized and is retained by GC.
$prep_build = $hist_builds[5]['build'];
update_option( \SpacePressPlugin\Site::PREPARED, $prep_build, false );
check( 'Site::retainedBuilds() retains a prepared build', in_array( $prep_build, \SpacePressPlugin\Site::retainedBuilds( 1 ), true ) );
$other_manifest = json_encode(
	array(
		'format'   => 'spacepress.build.v1',
		'name'     => 'example',
		'runtime'  => $runtime,
		'app'      => $app,
		'baseline' => \SpacePressPlugin\Site::baseline(),
	)
);
$other_req      = new WP_REST_Request( 'POST' );
$other_req->set_header( 'content-type', 'application/json' );
$other_req->set_body( json_encode( array( 'manifest' => $other_manifest ) ) );
// A deployed site runs no separately installed runtime (Site::conflict()); this one does.
$deployed_filter = static fn ( array $active ): array => array_values( array_filter( $active, static fn ( string $f ): bool => ! str_starts_with( $f, 'spacepress-' ) ) );
add_filter( 'option_active_plugins', $deployed_filter );
try {
	$prep_problem = $refusalOf( static fn () => \SpacePressPlugin\Receiver::create( $other_req ) )[1] ?? null;
} finally {
	remove_filter( 'option_active_plugins', $deployed_filter );
	delete_option( \SpacePressPlugin\Site::PREPARED );
}
eq( 'a prepared build reserves the baseline and blocks competing builds', $prep_problem, 'sp_prepared_pending' );

// Review regression: rollback cannot select an unfinalized prepared build or clear Site::PREPARED.
$prep_manifest = \SpacePressPlugin\Site::manifest( $prep_build );
file_put_contents( "$root/runtime/{$hist_builds[5]['runtime']}/spacepress-loader.php", '<?php' );
update_option( \SpacePressPlugin\Site::PREPARED, $prep_build, false );
check( 'rollback refuses an unfinalized prepared build', $throwsWith( static fn () => \SpacePressPlugin\Receiver::rollback( $prep_build ), 'prepared migrations awaiting finalization' ) );
eq( 'rejected rollback leaves Site::PREPARED intact', \SpacePressPlugin\Site::prepared(), $prep_build );
// Rolling back to an earlier live build must also preserve Site::PREPARED.
file_put_contents( "$root/app/$app/manifest.json", json_encode( array( 'format' => 'spacepress.hosted.v1' ) ) );
$seal();
\SpacePressPlugin\Receiver::rollback( $build );
eq( 'rolling back to an earlier live build keeps Site::PREPARED intact', \SpacePressPlugin\Site::prepared(), $prep_build );

// Review regression: if HISTORY or LIVE fails to persist during Site::makeLive(), PREPARED is retained.
$block_live_write = static function ( mixed $value, mixed $old ): mixed {
	return $old;
};
add_filter( 'pre_update_option_' . \SpacePressPlugin\Site::LIVE, $block_live_write, 10, 2 );
try {
	$pub_failed = $throwsWith( static fn () => \SpacePressPlugin\Site::locked( static fn () => \SpacePressPlugin\Site::makeLive( $prep_build, $prep_manifest, 'deploy' ) ), 'prepared state preserved' );
} finally {
	remove_filter( 'pre_update_option_' . \SpacePressPlugin\Site::LIVE, $block_live_write, 10 );
}
check( 'Site::makeLive() throws when LIVE option fails to persist', $pub_failed );
eq( 'failed Site::makeLive() publication retains Site::PREPARED', \SpacePressPlugin\Site::prepared(), $prep_build );

// Review regression: lease takeover during Site::locked() fences Site::makeLive() so HISTORY/LIVE/PREPARED are untouched.
$before_hist   = \SpacePressPlugin\Site::history();
$before_live   = \SpacePressPlugin\Site::live();
try {
	$fenced_deploy = $throwsWith(
		static fn () => \SpacePressPlugin\Site::locked(
			static function () use ( $wpdb, $locks_table, $deploy_key, $prep_build, $prep_manifest ): void {
				// Simulate takeover by another worker.
				$wpdb->query( $wpdb->prepare( "UPDATE `$locks_table` SET `owner` = %s, `expires_at` = %d WHERE `name` = %s", str_repeat( '9', 32 ), time() + 120, $deploy_key ) );
				\SpacePressPlugin\Site::makeLive( $prep_build, $prep_manifest, 'deploy' );
			}
		),
		'Lost SpacePress deployment lock lease'
	);
} finally {
	$wpdb->query( $wpdb->prepare( "DELETE FROM `$locks_table` WHERE `name` = %s", $deploy_key ) );
}
check( 'Site::makeLive() aborts after deployment lease takeover', $fenced_deploy );
eq( 'fenced Site::makeLive() leaves HISTORY, LIVE, and PREPARED unchanged', array( \SpacePressPlugin\Site::history(), \SpacePressPlugin\Site::live(), \SpacePressPlugin\Site::prepared() ), array( $before_hist, $before_live, $prep_build ) );
delete_option( \SpacePressPlugin\Site::PREPARED );

// Review regression: upload part size budget stays strictly within MySQL max_allowed_packet after base64 expansion.
$budget_1m  = \SpacePressPlugin\Receiver::maxPacketPartBytes( 1048576 );
$budget_64k = \SpacePressPlugin\Receiver::maxPacketPartBytes( 65536 );
$budget_16k = \SpacePressPlugin\Receiver::maxPacketPartBytes( 16384 );
$budget_4k  = \SpacePressPlugin\Receiver::maxPacketPartBytes( 4096 );
check( 'maxPacketPartBytes(1 MiB) fits base64 + SQL overhead below 1 MiB', $budget_1m > 0 && 0 === $budget_1m % 3 && ( (int) ceil( $budget_1m / 3 ) * 4 + 4096 ) < 1048576 );
eq( 'maxPacketPartBytes(64 KiB) returns 43008 bytes (multiple of 3)', $budget_64k, 43008 );
eq( 'maxPacketPartBytes(16 KiB) does not round up to 16 KiB and fits base64 + headroom', $budget_16k, 9216 );
check( 'maxPacketPartBytes(16 KiB) base64 output plus 4 KiB headroom fits within 16 KiB', ( intdiv( $budget_16k, 3 ) * 4 + 4096 ) <= 16384 );
eq( 'maxPacketPartBytes(4 KiB) returns 0 when no usable size fits', $budget_4k, 0 );

// Review regression: Loader stores pending deferred seeds per (root, build) without overwriting earlier builds.
$clear_method = new ReflectionMethod( \SpacePress\Loader\Loader::class, 'clear_pending_seed' );
$read_method  = new ReflectionMethod( \SpacePress\Loader\Loader::class, 'read_pending_seeds' );
delete_option( \SpacePress\Loader\Loader::PENDING_SEED_OPTION );
$build_a = str_repeat( '1', 64 );
$build_b = str_repeat( '2', 64 );
$rt_id   = str_repeat( '3', 64 );
// Seed directory is not called because Action Scheduler is absent only when can_defer_seed() is false;
// call read/clear/update directly via pending_seed_key to verify per-build isolation.
$key_method = new ReflectionMethod( \SpacePress\Loader\Loader::class, 'pending_seed_key' );
$key_a      = $key_method->invoke( null, $root, $build_a );
$key_b      = $key_method->invoke( null, $root, $build_b );
update_option(
	\SpacePress\Loader\Loader::PENDING_SEED_OPTION,
	array(
		$key_a => array( 'root' => $root, 'build' => $build_a, 'runtime' => $rt_id ),
		$key_b => array( 'root' => $root, 'build' => $build_b, 'runtime' => $rt_id ),
	),
	true
);
$clear_method->invoke( null, $root, $build_b );
$remaining_seeds = $read_method->invoke( null, true );
check(
	'clearing build B pending seed preserves build A pending seed',
	isset( $remaining_seeds[ $key_a ] ) && ! isset( $remaining_seeds[ $key_b ] )
);
delete_option( \SpacePress\Loader\Loader::PENDING_SEED_OPTION );

// The running app's name, checked against a pushed build's: a pre-release build named a renamed app
// for the earlier brand, a current build names an app as it is, whatever its name.
$create = static function ( array $running, string $name ) use ( $deployed_filter ): string {
	$root  = \SpacePressPlugin\Site::store();
	$bytes = json_encode( $running );
	file_put_contents( "$root/build/" . hash( 'sha256', $bytes ) . '.json', $bytes );
	update_option( \SpacePressPlugin\Site::LIVE, hash( 'sha256', $bytes ) );
	update_option(
		\SpacePressPlugin\Site::HISTORY,
		array(
			array(
				'build' => hash( 'sha256', $bytes ),
				'kind'  => 'deploy',
			),
		)
	);
	$request = new WP_REST_Request( 'POST' );
	$request->set_header( 'content-type', 'application/json' );
	$request->set_body(
		json_encode(
			array(
				'manifest' => json_encode(
					array(
						'format'   => 'spacepress.build.v1',
						'name'     => $name,
						'runtime'  => str_repeat( 'b', 64 ),
						'app'      => str_repeat( 'a', 64 ),
						'baseline' => hash( 'sha256', $bytes ),
					)
				),
			)
		)
	);
	add_filter( 'option_active_plugins', $deployed_filter );
	try {
		\SpacePressPlugin\Receiver::create( $request );

		return 'taken';
	} catch ( \SpacePressPlugin\Refusal $refusal ) {
		return $refusal->problem;
	} finally {
		remove_filter( 'option_active_plugins', $deployed_filter );
	}
};
eq(
	'a current app named for the earlier brand takes its own next build',
	$create(
		array(
			'format'  => 'spacepress.build.v1',
			'name'    => 'typedpress-client',
			'runtime' => $runtime,
			'app'     => $app,
		),
		'typedpress-client'
	),
	'taken'
);
eq(
	'… and no other app\'s',
	$create(
		array(
			'format'  => 'spacepress.build.v1',
			'name'    => 'typedpress-client',
			'runtime' => $runtime,
			'app'     => $app,
		),
		'spacepress-client'
	),
	'sp_other_app'
);
eq(
	'a pre-release build\'s renamed app takes the build under its current name',
	$create(
		array(
			'format'  => 'typedpress.build.v1',
			'name'    => 'typedpress-client',
			'runtime' => $runtime,
			'app'     => $app,
		),
		'spacepress-client'
	),
	'taken'
);
// A build a pre-release receiver stored is a record: the history calls it that, and a site whose live
// build is one says why it serves without the app, not that the build is missing.
$earlier      = json_encode(
	array(
		'format'  => 'typedpress.build.v1',
		'name'    => 'example',
		'runtime' => $runtime,
		'app'     => $app,
	)
);
$earlierBuild = hash( 'sha256', $earlier );
file_put_contents( "$root/build/$earlierBuild.json", $earlier );
file_put_contents( "$root/ready/$earlierBuild.json", '{}' );
update_option(
	\SpacePressPlugin\Site::HISTORY,
	array(
		array(
			'build' => $earlierBuild,
			'kind'  => 'deploy',
		),
		array(
			'build' => str_repeat( 'c', 64 ),
			'kind'  => 'deploy',
		),
		array(
			'build' => $build,
			'kind'  => 'deploy',
		),
	)
);
update_option( \SpacePressPlugin\Site::LIVE, $build );
eq( 'the history labels a pre-release build as a record, a missing one as gone', array_column( \SpacePressPlugin\Deployments::rows(), 'state' ), array( 'Live', 'Files gone', 'Pre-release (record)' ) );
update_option( \SpacePressPlugin\Site::LIVE, $earlierBuild );
\SpacePressPlugin\Mount::mount();
check( 'a live pre-release build is reported as one, with what to do', str_contains( (string) \SpacePressPlugin\Mount::error(), 'made by a pre-release SpacePress' ) && str_contains( (string) \SpacePressPlugin\Mount::error(), 'Push the project again' ), \SpacePressPlugin\Mount::error() );

// An older plugin the runtime still mounts with is never why a mount failed, so the real cause stays.
$scf_state = static function ( string $version, bool $active = true ): array {
	$plugins = get_plugins();
	foreach ( $plugins as $file => $data ) {
		if ( str_starts_with( $file, 'secure-custom-fields/' ) ) {
			$plugins[ $file ]['Version'] = $version;
		}
	}
	wp_cache_set( 'plugins', array( '' => $plugins ), 'plugins' );
	$filter = static fn ( array $files ): array => array_values( array_filter( $files, static fn ( string $file ): bool => $active || ! str_starts_with( $file, 'secure-custom-fields/' ) ) );
	add_filter( 'option_active_plugins', $filter );
	try {
		$check = array_column( \SpacePressPlugin\Requirements::checks(), null, 'id' )['secure-custom-fields'];
		\SpacePressPlugin\Mount::mount();

		return array( $check['ok'], $check['runs'], str_contains( (string) \SpacePressPlugin\Mount::error(), 'made by a pre-release SpacePress' ) );
	} finally {
		remove_filter( 'option_active_plugins', $filter );
		wp_cache_delete( 'plugins', 'plugins' );
	}
};
$scf       = wpPlatform()['plugins']['secure-custom-fields'];
eq( 'a plugin at its pinned version is ready', $scf_state( $scf['version'] ), array( true, true, true ) );
eq( 'a plugin at the runtime minimum runs, wants an update and is not blamed for a failed mount', $scf_state( $scf['minimum'] ), array( false, true, true ) );
eq( 'a plugin older than the runtime minimum is named as the cause', $scf_state( '6.9.6' ), array( false, false, false ) );
eq( 'an inactive plugin is named as the cause', $scf_state( $scf['version'], false ), array( false, false, false ) );

// The receipt of a build says which of the editors' changes its code has. A deploy goes on from the live
// build's list, also when the store had the build already. A rollback leaves the build the list it had.
file_put_contents( "$root/app/$app/manifest.json", json_encode( array( 'format' => 'spacepress.hosted.v1' ) ) );
$seal();
$later                = $build;
$manifest['baseline'] = $build;
$seal();
$edit = static fn ( string $save ): array => array( 'save' => $save, 'sourceHash' => str_repeat( 'd', 64 ), 'overrides' => array( 'title' => 'Edited' ) );
$old  = '11111111-1111-4111-8111-111111111111';
$new  = '22222222-2222-4222-8222-222222222222';
$name = \SpacePress\Wp\Runtime::plugin()->schema->name();
update_option( "sp_{$name}_tsx_" . hash( 'sha256', 'file:old' ), $edit( $old ), true );
update_option( "sp_{$name}_tsx_" . hash( 'sha256', 'file:new' ), $edit( $new ), true );
file_put_contents( "$root/ready/$build.json", json_encode( array( 'migrations' => array(), 'seed' => null, 'editsInCode' => array( $old ) ) ) );
file_put_contents( "$root/ready/$later.json", json_encode( array( 'migrations' => array(), 'seed' => null, 'editsInCode' => array( $old, $new ) ) ) );
$listed = static fn ( string $id ): mixed => json_decode( (string) file_get_contents( "$root/ready/$id.json" ), true )['editsInCode'] ?? null;
$set    = static fn ( string $class, string $property, mixed $value ) => ( new ReflectionProperty( $class, $property ) )->setValue( null, $value );
$deploy = static function ( string $id, array $manifest ) use ( $root, $set ): void {
	$set( \SpacePress\Loader\Loader::class, 'loaded', array( 'root' => $root, 'build' => $id, 'manifest' => $manifest, 'inspect' => false ) );
	$set( \SpacePress\Wp\Runtime::class, 'managed', true );
	$set( \SpacePressPlugin\Mount::class, 'mounted', array( 'build' => $id, 'mode' => 'activate', 'deployment' => 'lists' ) );
	update_option( \SpacePressPlugin\Site::PENDING, array( 'lists' => array( 'build' => $id, 'expires' => time() + 60 ) ), false );
	$request = new WP_REST_Request( 'POST' );
	$request->set_param( 'id', 'lists' );
	\SpacePressPlugin\Receiver::activate( $request );
};
delete_option( \SpacePressPlugin\Site::HISTORY );
update_option( \SpacePressPlugin\Site::LIVE, $later );
\SpacePressPlugin\Receiver::rollback( $build );
eq( 'a rollback leaves a build its list', array( \SpacePressPlugin\Site::live(), $listed( $build ) ), array( $build, array( $old ) ) );
\SpacePressPlugin\Receiver::rollback( $later );
$deploy( $build, $manifest );
eq( 'a deploy of a stored build goes on from the live build\'s list', array( \SpacePressPlugin\Site::live(), $listed( $build ) ), array( $build, array( $old, $new ) ) );
// A version whose receipt was cut off still serves its pages. It counts as one without a list.
$set( \SpacePress\Wp\EditableTsx::class, 'in_code', null );
file_put_contents( "$root/ready/$build.json", '{"editsInCode":["' );
eq( 'a receipt that cannot be read breaks no page', ( new ReflectionMethod( \SpacePress\Wp\EditableTsx::class, 'in_code' ) )->invoke( null ), null );
// The next build would start without the list, and edits that its code has replaced would come back.
$cut                  = $build;
$manifest['baseline'] = $cut;
$seal();
try {
	$deploy( $build, $manifest );
	check( 'a deploy stops at a receipt that cannot be read', false );
} catch ( \SpacePressPlugin\Refusal $refusal ) {
	eq( 'a deploy stops at a receipt that cannot be read', array( $refusal->problem, $refusal->status, \SpacePressPlugin\Site::live(), $listed( $build ) ), array( 'sp_receipt', 503, $cut, null ) );
}
\SpacePressPlugin\Receiver::rollback( $later );
$deploy( $build, $manifest );
eq( 'after a rollback the same deploy goes on from that build\'s list', array( \SpacePressPlugin\Site::live(), $listed( $build ) ), array( $build, array( $old, $new ) ) );
finish( 'deployments' );
