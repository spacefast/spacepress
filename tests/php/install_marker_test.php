<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$schema = require dirname( __DIR__ ) . '/fixtures/blog/schema.php';
$log     = sys_get_temp_dir() . '/spacepress-install-marker-' . bin2hex( random_bytes( 4 ) ) . '.log';
$logFile = var_export( $log, true );
$wp      = wpSite(
	'install-marker',
	array(
		'schema'    => $schema,
		'functions' => file_get_contents( dirname( __DIR__ ) . '/fixtures/blog/functions.php' ),
		'muPlugins' => array(
			'statements' => <<<PHP
<?php
if (isset(\$_SERVER['HTTP_X_STATEMENTS'])) {
    \$GLOBALS['sp_statements'] = [];
    add_filter('query', static function (string \$sql): string { \$GLOBALS['sp_statements'][] = \$sql; return \$sql; });
    add_action('plugins_loaded', static function (): void {
        if (class_exists(\\SpacePress\\Wp\\Connection::class) && property_exists(\\SpacePress\\Wp\\Connection::class, "observer")) {
            \\SpacePress\\Wp\\Connection::\$observer = static function (string \$sql): void { \$GLOBALS['sp_statements'][] = \$sql; };
        }
    }, 0);
    register_shutdown_function(static fn () => file_put_contents($logFile, json_encode(\$GLOBALS['sp_statements'])));
}
PHP,
		),
	)
);
register_shutdown_function( static fn () => @unlink( $log ) );
$url = 'http://127.0.0.1:' . $wp->startServer();

function request( string $url, string $path ): array {
	global $log;
	@unlink( $log );
	$ch = curl_init( $url . $path );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 30,
			CURLOPT_HTTPHEADER     => array( 'X-Statements: 1' ),
		)
	);
	curl_exec( $ch );
	$status = (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE );
	clearstatcache();

	return array( $status, json_decode( (string) @file_get_contents( $log ), true ) ?? array() );
}

function checks( array $statements ): array {
	$found = array();
	foreach ( $statements as $sql ) {
		foreach ( array(
			'ledger'            => 'information_schema.COLUMNS',
			'schema hash'       => "option_name = 'sp_blog_schema'",
			'system tables'     => "option_name = 'sp_runtime_tables'",
			'search table'      => 'sp__search` LIMIT 1',
			'search shape'      => "option_name = 'sp_search_shape'",
			'scheduled actions' => "a.hook='sp_jobs_maintain'",
		) as $name => $needle ) {
			if ( str_contains( $sql, $needle ) ) {
				$found[ $name ] = true;
			}
		}
	}
	ksort( $found );

	return array_keys( $found );
}

$marker = static function () use ( $wp ): mixed {
	$row = $wp->sql( "SELECT option_value AS v, autoload AS a FROM {prefix}options WHERE option_name = 'sp_installed'" )[0] ?? null;

	return null === $row ? null : array( $row['a'], (string) $row['v'] );
};

\SpacePress\Wp\InstallMarker::forget();
eq( 'no marker to begin with', $marker(), null );
[$status, $first] = request( $url, '/' );
check( 'a request with no marker runs the install checks', 200 === $status && in_array( 'ledger', checks( $first ), true ) && in_array( 'system tables', checks( $first ), true ), array( $status, checks( $first ) ) );
check( 'the request that found everything installed records the marker, autoloaded', in_array( $marker()[0] ?? null, array( 'yes', 'on', 'auto-on' ), true ), $marker() );
[$status, $next] = request( $url, '/' );
eq( 'with the marker, a request runs none of the install checks', array( $status, checks( $next ) ), array( 200, array() ) );
[$status, $api] = request( $url, '/wp-json/spacepress/v1/posts' );
eq( 'an API read runs none of them either', array( $status, checks( $api ) ), array( 200, array() ) );

$recheck = static function ( string $label, callable $change, bool $dropped = true ) use ( $url, $marker ): void {
	$before = $marker();
	$change();
	wp_cache_flush();
	if ( $dropped ) {
		eq( "$label: the marker is gone", $marker(), null );
	}
	[$status, $statements] = request( $url, '/' );
	check( "$label: the next request checks again", 200 === $status && in_array( 'ledger', checks( $statements ), true ), checks( $statements ) );
	check( "$label: and records the marker again", $marker() !== null && ( $dropped || $marker() !== $before ), array( $before, $marker() ) );
};
$recheck(
	'a new build (schema.php changed)',
	static function () use ( $wp, $schema ): void {
		$schema['collections']['posts']['label'] = 'Articles';
		$wp->writeSchema( $schema );
	},
	false
);
$recheck( 'the system tables recorded again', static fn () => update_option( 'sp_runtime_tables', 'older' ) );
$recheck( 'a migration run', static fn () => $wp->wpCli( array( 'migrate' ) ) );
$recheck(
	'the app deactivated',
	static function (): void {
		deactivate_plugins( 'spacepress-app-blog/spacepress-app-blog.php' );
		activate_plugin( 'spacepress-app-blog/spacepress-app-blog.php' );
	}
);
$recheck( 'the search shape cleared', static fn () => delete_option( 'sp_search_shape' ) );
$recheck( 'a recurring action cancelled', static fn () => as_unschedule_all_actions( 'sp_jobs_maintain', array(), 'spacepress' ) );
check( 'which the checking request scheduled again', as_has_scheduled_action( 'sp_jobs_maintain', array(), 'spacepress' ) );
$maintenance = static function (): array {
	$store = ActionScheduler::store();
	$ids   = $store->query_actions(
		array(
			'hook'   => 'sp_jobs_maintain',
			'group'  => 'spacepress',
			'status' => ActionScheduler_Store::STATUS_PENDING,
		)
	);

	return array_map( static fn ( $id ): int => (int) $store->fetch_action( (string) $id )->get_schedule()->get_recurrence(), $ids );
};
$refuser = $wp->dir . '/content/mu-plugins/refuse-maintenance.php';
file_put_contents(
	$refuser,
	<<<'PHP'
<?php
add_filter('pre_as_schedule_recurring_action', static fn ($pre, $at, $every, $hook) => $hook === 'sp_jobs_maintain' ? 0 : $pre, 10, 4);
PHP
);
as_unschedule_all_actions( 'sp_jobs_maintain', array(), 'spacepress' );
wp_cache_flush();
[$status] = request( $url, '/' );
eq( 'a request whose maintenance schedule is refused still serves', $status, 200 );
eq( 'and no maintenance action was scheduled', $maintenance(), array() );
eq( 'and records no marker, so the next request retries', $marker(), null );
unlink( $refuser );
[$status] = request( $url, '/' );
eq( 'which schedules it once Action Scheduler accepts', array( $status, $maintenance() ), array( 200, array( HOUR_IN_SECONDS ) ) );

$migrations   = $wp->dir . '/content/plugins/spacepress-app-blog/sp/app/migrations';
$brokenMigDir = "$migrations/20261121180000_aaaaaa_broken";
@mkdir( $brokenMigDir, 0777, true );
file_put_contents( "$brokenMigDir/migration.sql", "ALTER TABLE `{prefix}no_such_table` ADD COLUMN `x` INT;\n" );
$broken                                  = $schema;
$broken['collections']['posts']['label'] = 'Broken build';
$wp->writeSchema( $broken );
[, $statements] = request( $url, '/' );
check( 'a failing migration is tried', in_array( 'ledger', checks( $statements ), true ), checks( $statements ) );
eq( 'and leaves no marker', $marker(), null );
[$status, $statements] = request( $url, '/wp-json/spacepress/v1/posts' );
eq( 'the next request retries it, and SpacePress refuses meanwhile', array( $status, in_array( 'schema hash', checks( $statements ), true ), $marker() ), array( 503, true, null ) );
unlink( "$brokenMigDir/migration.sql" );
rmdir( $brokenMigDir );
$wp->writeSchema( $schema );
request( $url, '/' );
check( 'once the build is fixed, the marker is recorded again', $marker() !== null, $marker() );

request( $url, '/' );
wp_cache_flush();
( new ReflectionProperty( \SpacePress\Wp\InstallMarker::class, 'current' ) )->setValue( null, is_array( ( new ReflectionProperty( \SpacePress\Wp\InstallMarker::class, 'current' ) )->getValue() ) ? array() : null );
check( 'this site matches its marker', \SpacePress\Wp\InstallMarker::current(), array( $marker(), get_current_blog_id() ) );
$GLOBALS['blog_id'] = 2;
delete_option( 'sp_installed' );
wp_cache_flush();
eq( 'after switching blogs, the answer is read for that blog, not reused', \SpacePress\Wp\InstallMarker::current(), false );
$GLOBALS['blog_id'] = 1;
[$status] = request( $url, '/' );
$recorded = $marker()[1] ?? null;
$wp->sql( "UPDATE {prefix}options SET option_value = ? WHERE option_name = 'active_plugins'", array( serialize( array( ...get_option( 'active_plugins' ), 'hello-not-installed/hello.php' ) ) ) );
wp_cache_flush();
[$status, $statements] = request( $url, '/' );
check( 'a changed plugin list is checked again on the next request, without any option hook', 200 === $status && in_array( 'ledger', checks( $statements ), true ), checks( $statements ) );
check( 'and recorded under a new key', ( $marker()[1] ?? null ) !== null && $marker()[1] !== $recorded, array( $recorded, $marker() ) );

$pending = static fn (): bool => as_has_scheduled_action( 'sp_jobs_maintain', array(), 'spacepress' );
\SpacePress\Wp\InstallMarker::forget();
wp_cache_flush();
check( 'the maintenance action is scheduled before the race', $pending() );
\SpacePress\Wp\InstallMarker::$beforeWrite = static fn () => as_unschedule_all_actions( 'sp_jobs_maintain', array(), 'spacepress' );
( new ReflectionProperty( \SpacePress\Wp\InstallMarker::class, 'current' ) )->setValue( null, array() );
\SpacePress\Wp\InstallMarker::record();
\SpacePress\Wp\InstallMarker::$beforeWrite = null;
wp_cache_flush();
eq( 'a cancellation between the check and the write leaves no marker', array( $pending(), $marker() ), array( false, null ) );
[$status, $statements] = request( $url, '/' );
check( 'so the next request checks and schedules it again', 200 === $status && in_array( 'scheduled actions', checks( $statements ), true ) && $pending(), array( checks( $statements ), $pending() ) );
check( 'and records the marker', $marker() !== null, $marker() );

\SpacePress\Wp\InstallMarker::forget();
request( $url, '/' );
wp_cache_flush();
\SpacePress\Wp\InstallMarker::forget();
wp_cache_flush();
check( 'the maintenance action is scheduled before the second race', $pending() );
\SpacePress\Wp\InstallMarker::$beforeWrite = static function (): void {
	global $wp_filter;
	$saved = $wp_filter['action_scheduler_canceled_action'] ?? null;
	unset( $wp_filter['action_scheduler_canceled_action'] );
	try {
		as_unschedule_all_actions( 'sp_jobs_maintain', array(), 'spacepress' );
	} finally {
		if ( null !== $saved ) {
			$wp_filter['action_scheduler_canceled_action'] = $saved;
		}
	}
};
( new ReflectionProperty( \SpacePress\Wp\InstallMarker::class, 'current' ) )->setValue( null, array() );
\SpacePress\Wp\InstallMarker::record();
\SpacePress\Wp\InstallMarker::$beforeWrite = null;
wp_cache_flush();
eq( 'a cancellation by another process (no forget() here) leaves no marker either', array( $pending(), $marker() ), array( false, null ) );
request( $url, '/' );
check( 'and the next request schedules the action again', $pending() );

\SpacePress\Wp\InstallMarker::forget();
wp_cache_flush();
eq( 'no marker, and this process caches the miss', get_option( 'sp_installed' ), false );
$wp->exec( "INSERT INTO {prefix}options (option_name, option_value, autoload) VALUES ('sp_installed', 'written-by-another-request', 'on')" );
eq( 'the row exists, the cache still says absent', array( count( $wp->sql( "SELECT 1 FROM {prefix}options WHERE option_name = 'sp_installed'" ) ), get_option( 'sp_installed' ) ), array( 1, false ) );
\SpacePress\Wp\InstallMarker::forget();
eq( 'forget() deletes the row anyway', count( $wp->sql( "SELECT 1 FROM {prefix}options WHERE option_name = 'sp_installed'" ) ), 0 );
wp_cache_flush();
request( $url, '/' );

request( $url, '/' );
wp_cache_flush();
check( 'a marker is recorded before the scheduling failure', $marker() !== null, $marker() );
do_action( 'action_scheduler_failed_to_schedule_next_instance', 0, new \RuntimeException( 'no next run' ), null );
wp_cache_flush();
eq( 'a recurring action that could not be scheduled again drops the marker', $marker(), null );
request( $url, '/' );

foreach ( array( 'sp_blog_schema', 'sp_blog_refused', 'sp_blog_route_pages', 'sp_blog_content' ) as $option ) {
	request( $url, '/' );
	wp_cache_flush();
	$before = get_option( $option );
	update_option( $option, false === $before ? 'changed' : ( is_array( $before ) ? $before + array( 'changed' => 1 ) : $before . '-changed' ), false );
	wp_cache_flush();
	$dropped = $marker() === null;
	false === $before ? delete_option( $option ) : update_option( $option, $before, false );
	check( "a change to $option drops the marker", $dropped );
}
request( $url, '/' );

finish( 'install_marker' );
