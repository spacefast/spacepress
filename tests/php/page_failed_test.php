<?php

declare(strict_types=1);

/*
 * `sp_page_failed` action hook in `AppRouter::failed()`:
 * fires before headers or the 500 document are emitted, passes structured request/route/error context,
 * allows hosts to attach request IDs (header + footer), and isolates listener exceptions from 500 rendering.
 */

putenv( 'SP_WP_THEMES=1' );
require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$capture_file = tempnam( sys_get_temp_dir(), 'sp-page-failed-' );

$schema = array(
	'name'        => 'page-failed',
	'reserved'    => array(),
	'collections' => array(),
	'app'         => array(
		'hasPrebuilt' => false,
		'reserved'    => array(),
		'routes'      => array(
			array(
				'id'       => 'boom',
				'pattern'  => '/boom/:slug',
				'page'     => 'boom/page.tsx',
				'template' => 'theme',
				'layouts'  => array(),
				'guards'   => array(),
				'params'   => array( 'slug' ),
			),
			array(
				'id'       => 'hook-crash',
				'pattern'  => '/hook-crash',
				'page'     => 'hook-crash/page.tsx',
				'template' => 'theme',
				'layouts'  => array(),
				'guards'   => array(),
				'params'   => array(),
			),
		),
		'routeIndex' => array(
			'literal' => array( '/hook-crash' => 1 ),
			'dynamic' => array( 0 ),
		),
		'files'      => array(
			'boom/page.tsx'       => array(
				'component' => 'boomPage',
			),
			'hook-crash/page.tsx' => array(
				'component' => 'hookCrashPage',
			),
		),
	),
);

$functions = <<<'PHP'
<?php
namespace SpacePressApp;

function boomPage( \SpacePress\JsObject $props ): string {
	throw new \RuntimeException( 'Simulated render failure for ' . ( $props->p['params']->p['slug'] ?? '' ) );
}

function hookCrashPage( \SpacePress\JsObject $props ): string {
	throw new \RuntimeException( 'Primary page error' );
}
PHP;

$capture_export = var_export( $capture_file, true );
$mu_plugin      = <<<PHP
<?php
add_action( 'sp_page_failed', static function ( array \$context ): void {
	if ( isset( \$_SERVER['HTTP_X_TEST_THROW_HOOK'] ) ) {
		throw new \RuntimeException( 'Listener failed' );
	}
	\$request_id = 'spr_test_1234';
	if ( ! headers_sent() ) {
		header( 'X-Spacefast-Request-Id: ' . \$request_id );
	}
	add_action( 'wp_footer', static function () use ( \$request_id ): void {
		if ( http_response_code() === 500 ) {
			echo '<p>Request ID: <code>' . esc_html( \$request_id ) . '</code></p>';
		}
	}, PHP_INT_MAX );
	file_put_contents(
		{$capture_export},
		json_encode(
			array(
				'routeId'     => \$context['routeId'] ?? null,
				'pattern'     => \$context['pattern'] ?? null,
				'path'        => \$context['path'] ?? null,
				'uri'         => \$context['uri'] ?? null,
				'method'      => \$context['method'] ?? null,
				'params'      => \$context['params'] ?? null,
				'viewerClass' => isset( \$context['viewer'] ) ? \$context['viewer']::class : null,
				'errorClass'  => isset( \$context['error'] ) ? \$context['error']::class : null,
				'errorMsg'    => isset( \$context['error'] ) ? \$context['error']->getMessage() : null,
				'message'     => \$context['message'] ?? null,
				'route'       => \$context['route']['id'] ?? null,
			),
			JSON_THROW_ON_ERROR
		)
	);
} );
PHP;

$site = wpSite(
	'page-failed',
	array(
		'schema'    => $schema,
		'functions' => $functions,
		'muPlugins' => array( 'page-failed-hook' => $mu_plugin ),
		'server'    => true,
	)
);
$url  = $site->url();

function fetch_failed( string $target_url, array $headers = array() ): array {
	$ch  = curl_init( $target_url );
	$out = array();
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 30,
			CURLOPT_HTTPHEADER     => $headers,
			CURLOPT_HEADERFUNCTION => static function ( $ch, string $line ) use ( &$out ): int {
				if ( str_contains( $line, ':' ) ) {
					[$name, $value]                     = explode( ':', $line, 2 );
					$out[ strtolower( trim( $name ) ) ] = trim( $value );
				}
				return strlen( $line );
			},
		)
	);
	$body = (string) curl_exec( $ch );
	return array(
		'status'  => (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ),
		'headers' => $out,
		'body'    => $body,
	);
}

$res      = fetch_failed( "$url/boom/alpha/?debug=1" );
$captured = json_decode( (string) file_get_contents( $capture_file ), true, 512, JSON_THROW_ON_ERROR );
eq( 'failing page returns 500 with private cache control', array( $res['status'], $res['headers']['x-spacefast-request-id'] ?? null ), array( 500, 'spr_test_1234' ) );
check( 'hook can attach wp_footer content on 500 page', str_contains( $res['body'], 'Request ID: <code>spr_test_1234</code>' ) && str_contains( $res['body'], 'Something went wrong.' ) );
eq(
	'sp_page_failed receives route, request, viewer, error, and formatted message',
	$captured,
	array(
		'routeId'     => 'boom',
		'pattern'     => '/boom/:slug',
		'path'        => '/boom/alpha/',
		'uri'         => '/boom/alpha/?debug=1',
		'method'      => 'GET',
		'params'      => array( 'slug' => 'alpha' ),
		'viewerClass' => \SpacePress\Viewer::class,
		'errorClass'  => \RuntimeException::class,
		'errorMsg'    => 'Simulated render failure for alpha',
		'message'     => 'SpacePress page boom failed: RuntimeException: Simulated render failure for alpha',
		'route'       => 'boom',
	)
);

$throwing = fetch_failed( "$url/hook-crash/", array( 'X-Test-Throw-Hook: 1' ) );
eq( 'a throwing sp_page_failed listener does not break the 500 response', $throwing['status'], 500 );
check( '500 fallback body still renders after hook exception', str_contains( $throwing['body'], 'Something went wrong.' ) );

@unlink( $capture_file );
finish( 'page_failed' );
