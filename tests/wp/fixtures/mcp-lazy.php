<?php
// Executed against the actual compiled artifact and unpatched mcp-adapter, never shipped.
$check   = static function ( bool $ok, string $message ): void {
	if ( ! $ok ) {
		throw new RuntimeException( $message );
	}
};
$adapter = \WP\MCP\Core\McpAdapter::instance();
$server  = $adapter->get_server( 'spacepress-blog' );
$check( null !== $server, 'server registered on the ordinary lifecycle' );
$check( $server->count_tools() === 0, 'registration defers app tools until an MCP tool request' );
$check( count( \SpacePress\Wp\Abilities\LazyMcpTransport::pending( 'spacepress-blog' ) ) > 0, 'app tools are queued for lazy hydration' );

$routes = rest_get_server()->get_routes();
$check( isset( $routes['/mcp/spacepress-blog'] ), 'route discovery includes MCP' );
$check( $server->count_tools() === 0, 'route discovery must not project tools' );

wp_set_current_user( get_user_by( 'login', 'admin' )->ID );
$mcp = static function ( array $payload, ?string $session = null ): WP_REST_Response {
	$request = new WP_REST_Request( 'POST', '/mcp/spacepress-blog' );
	$request->set_header( 'Content-Type', 'application/json' );
	$request->set_header( 'Accept', 'application/json, text/event-stream' );
	if ( null !== $session ) {
		$request->set_header( 'Mcp-Session-Id', $session );
		$request->set_header( 'MCP-Protocol-Version', '2025-11-25' );
	}
	$request->set_body( json_encode( $payload ) );
	return rest_do_request( $request );
};

$init = $mcp(
	array(
		'jsonrpc' => '2.0',
		'id'      => 1,
		'method'  => 'initialize',
		'params'  => array(
			'protocolVersion' => '2025-11-25',
			'capabilities'    => new stdClass(),
			'clientInfo'      => array(
				'name'    => 'internal-test',
				'version' => '1',
			),
		),
	)
);
$check( $init->get_status() === 200, 'internal MCP initialize succeeds' );
$check( $server->count_tools() === 0, 'initialize does not eagerly project tools' );
$session = $init->get_headers()['Mcp-Session-Id'] ?? null;
$check( is_string( $session ) && '' !== $session, 'initialize issues a session' );

// server/discover (2026-07-28) must not hydrate queued tools.
$discover_req = new WP_REST_Request( 'POST', '/mcp/spacepress-blog' );
$discover_req->set_header( 'Content-Type', 'application/json' );
$discover_req->set_header( 'Accept', 'application/json, text/event-stream' );
$discover_req->set_header( 'MCP-Protocol-Version', '2026-07-28' );
$discover_req->set_header( 'Mcp-Method', 'server/discover' );
$discover_req->set_body(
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
$discover = rest_do_request( $discover_req );
$check( $discover->get_status() === 200, 'server/discover succeeds' );
$check( $server->count_tools() === 0, 'server/discover does not eagerly project tools' );

// A direct tools/call hydrates only the requested tool, leaving all other app tools unprojected.
$call = $mcp(
	array(
		'jsonrpc' => '2.0',
		'id'      => 2,
		'method'  => 'tools/call',
		'params'  => array(
			'name'      => 'blog-posts-list',
			'arguments' => new stdClass(),
		),
	),
	$session
);
$check( $call->get_status() === 200, 'direct tools/call succeeds on lazily hydrated tool' );
$check( $server->count_tools() === 1, 'direct tools/call hydrates only the requested tool' );
$check( null !== $server->get_mcp_tool( 'blog-posts-list' ), 'called tool is now registered' );

// tools/list hydrates all remaining deferred tools.
$list = $mcp(
	array(
		'jsonrpc' => '2.0',
		'id'      => 3,
		'method'  => 'tools/list',
		'params'  => new stdClass(),
	),
	$session
);
$check( $list->get_status() === 200, 'tools/list succeeds' );
$check( $server->count_tools() > 1, 'tools/list hydrates remaining tools' );
$check( \SpacePress\Wp\Abilities\LazyMcpTransport::pending( 'spacepress-blog' ) === array(), 'no pending tools remain after tools/list' );
echo 'MCP lazy projection passed';
