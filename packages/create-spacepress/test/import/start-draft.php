<?php
declare(strict_types=1);

// A private draft for the browser fixture. Session headers stay in this process.
// Only the seeded page's subtitle can change. No test endpoint is installed.
require dirname( __DIR__, 4 ) . '/tests/php/wp.php';

$site = wpSite(
	'start-draft',
	array(
		'schema'    => array( 'name' => 'start-draft', 'collections' => array() ),
		'muPlugins' => array(
			'field' => <<<'PLUGIN'
<?php
add_action( 'init', static function () {
	register_post_meta( 'page', 'subtitle', array( 'single' => true, 'type' => 'string', 'show_in_rest' => true ) );
} );
PLUGIN,
		),
	)
);
$site->startServer();
$session = $site->browserSession( 'editor' );
$pages   = $site->url() . '/wp-json/wp/v2/pages';

function draftRequest( string $url, string $method, array $headers, int $status, ?array $body = null ): array {
	$result = wpHttp(
		$url,
		$method,
		array_merge( $headers, array( 'Content-Type: application/json' ) ),
		null === $body ? null : json_encode( $body, JSON_THROW_ON_ERROR )
	);
	if ( $status !== $result['status'] ) {
		throw new RuntimeException( "Expected $status from WordPress, got " . $result['status'] );
	}
	return json_decode( $result['body'], true, 512, JSON_THROW_ON_ERROR );
}

$page = draftRequest( $pages, 'POST', $session, 201, array( 'title' => 'Citrus', 'status' => 'draft', 'meta' => array( 'subtitle' => 'First harvest' ) ) );
$url  = $pages . '/' . $page['id'];
while ( false !== ( $line = fgets( STDIN ) ) ) {
	$input = json_decode( $line, true, 512, JSON_THROW_ON_ERROR );
	if ( isset( $input['subtitle'] ) ) {
		draftRequest( $url, 'PUT', $session, 200, array( 'meta' => array( 'subtitle' => $input['subtitle'] ) ) );
		$site->stopServer();
		$site->startServer();
		$session = $site->browserSession( 'editor' );
	}
	draftRequest( $url, 'GET', array(), 401 );
	$draft = draftRequest( $url . '?context=edit', 'GET', $session, 200 );
	echo json_encode( array( 'status' => $draft['status'], 'subtitle' => $draft['meta']['subtitle'] ), JSON_THROW_ON_ERROR ), "\n";
}
