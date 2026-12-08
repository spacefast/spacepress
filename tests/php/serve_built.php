<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';

$mu   = getenv( 'SP_SERVE_MU' );
$site = wpSite( 'serve-built', array( 'wpContent' => $argv[1] ) + ( is_string( $mu ) && is_file( $mu ) ? array( 'muPlugins' => array( 'test' => (string) file_get_contents( $mu ) ) ) : array() ) );
if ( isset( $argv[2] ) ) {
	\SpacePress\Sync\Seed::run( \SpacePress\Wp\Runtime::plugin(), $argv[2] );
}
$site->startServer();
echo json_encode( array( 'url' => $site->url() ) ), "\n";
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
