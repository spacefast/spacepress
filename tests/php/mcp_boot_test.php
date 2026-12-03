<?php

declare(strict_types=1);

/*
 * SpacePress's API (`/wp-json/spacepress/v1`) never dispatches to `/mcp`, so it builds no MCP server and no
 * abilities; `/wp-json` requests, MCP's own route and REST discovery are unchanged. On WordPress on
 * SQLite over HTTP, with the pinned MCP Adapter active.
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$schema   = require dirname( __DIR__ ) . '/fixtures/blog/schema.php';
$log      = sys_get_temp_dir() . '/spacepress-mcp-boot-' . bin2hex( random_bytes( 4 ) ) . '.json';
$log_file = var_export( $log, true );
$wp       = wpSite(
	'mcp-boot',
	array(
		'schema'    => $schema,
		'functions' => file_get_contents( dirname( __DIR__ ) . '/fixtures/blog/functions.php' ),
		'muPlugins' => array(
			'observe' => <<<PHP
<?php
register_shutdown_function(static function (): void {
    \$adapter = class_exists(\\WP\\MCP\\Core\\McpAdapter::class) ? \\WP\\MCP\\Core\\McpAdapter::instance() : null;
    \$app     = \$adapter !== null ? \$adapter->get_server('spacepress-blog') : null;
    file_put_contents($log_file, json_encode([
        'app server' => \$app !== null,
        'app tools' => \$app !== null ? \$app->count_tools() : 0,
        'default server' => \$adapter !== null && \$adapter->get_server('mcp-adapter-default-server') !== null,
        'abilities' => did_action('wp_abilities_api_init'),
    ]));
});
PHP,
		),
	)
);
register_shutdown_function( static fn () => @unlink( $log ) );
$url   = 'http://127.0.0.1:' . $wp->startServer();
$basic = 'Authorization: Basic ' . base64_encode( $wp->appPassword( 'admin' ) );

/** @return array{int, array} the status and what the request built */
function get( string $url, array $headers = array(), ?string $body = null ): array {
	global $log;
	@unlink( $log );
	$ch = curl_init( $url );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_HEADER         => true,
			CURLOPT_TIMEOUT        => 30,
			CURLOPT_HTTPHEADER     => $headers,
		)
	);
	if ( null !== $body ) {
		curl_setopt( $ch, CURLOPT_POSTFIELDS, $body );
	}
	$raw         = (string) curl_exec( $ch );
	$header_size = (int) curl_getinfo( $ch, CURLINFO_HEADER_SIZE );
	$resp_head   = substr( $raw, 0, $header_size );
	$resp_body   = substr( $raw, $header_size );
	clearstatcache();

	return array( (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ), json_decode( (string) @file_get_contents( $log ), true ) ?? array(), $resp_head, $resp_body );
}

$none = array(
	'app server'     => false,
	'app tools'      => 0,
	'default server' => false,
	'abilities'      => 0,
);
[$status, $built] = get( "$url/wp-json/spacepress/v1/posts" );
eq( 'an API list builds no MCP server and no abilities', array( $status, $built ), array( 200, $none ) );
eq( 'signed in, the same', get( "$url/wp-json/spacepress/v1/posts", array( $basic ) )[1], $none );
// An action is dispatched through the abilities API, so the abilities are registered; still no MCP server.
[$status, $built] = get( "$url/wp-json/spacepress/v1/actions/publishedCount", array( $basic, 'Content-Type: application/json' ), '{}' );
eq(
	'an action through the API runs: abilities are registered, no MCP server is built',
	array( $status, $built ),
	array(
		200,
		array(
			'app server'     => false,
			'app tools'      => 0,
			'default server' => false,
			'abilities'      => 1,
		),
	)
);
[$status, $built, $init_headers] = get(
	"$url/wp-json/mcp/spacepress-blog",
	array( $basic, 'Content-Type: application/json', 'Accept: application/json, text/event-stream' ),
	json_encode(
		array(
			'jsonrpc' => '2.0',
			'id'      => 1,
			'method'  => 'initialize',
			'params'  => array(
				'protocolVersion' => '2025-11-25',
				'capabilities'    => new stdClass(),
				'clientInfo'      => array(
					'name'    => 'test',
					'version' => '1',
				),
			),
		)
	)
);
eq( 'the app\'s MCP route answers initialize with both servers and zero eagerly projected app tools', array( $status, $built['app server'] ?? null, $built['app tools'] ?? null, $built['default server'] ?? null ), array( 200, true, 0, true ) );
preg_match( '/^Mcp-Session-Id:\s*(\S+)/mi', $init_headers, $session_match );
$session = $session_match[1] ?? '';
check( 'initialize returns an MCP session header', '' !== $session );

// server/discover (2026-07-28) must not hydrate queued tools.
[$status, $built] = get(
	"$url/wp-json/mcp/spacepress-blog",
	array( $basic, 'Content-Type: application/json', 'Accept: application/json, text/event-stream', 'MCP-Protocol-Version: 2026-07-28', 'Mcp-Method: server/discover' ),
	json_encode(
		array(
			'jsonrpc' => '2.0',
			'id'      => 10,
			'method'  => 'server/discover',
			'params'  => array(
				'_meta' => array(
					'io.modelcontextprotocol/protocolVersion'    => '2026-07-28',
					'io.modelcontextprotocol/clientCapabilities' => new stdClass(),
				),
			),
		)
	)
);
eq( 'server/discover succeeds without hydrating app tools', array( $status, $built['app tools'] ?? null ), array( 200, 0 ) );

// A direct tools/call hydrates only the single requested tool.
[$status, $built, , $call_body] = get(
	"$url/wp-json/mcp/spacepress-blog",
	array( $basic, 'Content-Type: application/json', 'Accept: application/json, text/event-stream', "Mcp-Session-Id: $session", 'MCP-Protocol-Version: 2025-11-25' ),
	json_encode(
		array(
			'jsonrpc' => '2.0',
			'id'      => 2,
			'method'  => 'tools/call',
			'params'  => array(
				'name'      => 'blog-posts-list',
				'arguments' => new stdClass(),
			),
		)
	)
);
$call_json = json_decode( $call_body, true );
eq( 'tools/call hydrates only the called tool and returns a result', array( $status, $built['app tools'] ?? null, $call_json['result']['isError'] ?? null ), array( 200, 1, false ) );

// tools/list hydrates all agent-visible tools.
[$status, $built, , $list_body] = get(
	"$url/wp-json/mcp/spacepress-blog",
	array( $basic, 'Content-Type: application/json', 'Accept: application/json, text/event-stream', "Mcp-Session-Id: $session", 'MCP-Protocol-Version: 2025-11-25' ),
	json_encode(
		array(
			'jsonrpc' => '2.0',
			'id'      => 3,
			'method'  => 'tools/list',
			'params'  => new stdClass(),
		)
	)
);
$list_json  = json_decode( $list_body, true );
$tool_names = array_column( $list_json['result']['tools'] ?? array(), 'name' );
check( 'tools/list hydrates and lists all agent-visible app tools', 200 === $status && ( $built['app tools'] ?? 0 ) > 1 && in_array( 'blog-posts-list', $tool_names, true ) );

eq(
	'core REST requests build the servers without eagerly projecting app tools',
	get( "$url/wp-json/wp/v2/types" )[1],
	array(
		'app server'     => true,
		'app tools'      => 0,
		'default server' => true,
		'abilities'      => 1,
	)
);
finish( 'mcp_boot' );
