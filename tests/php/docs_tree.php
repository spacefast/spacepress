<?php

declare(strict_types=1);

/*
 * `docs_tree_renders_a_fetched_document` in tests/app_router.rs: the docs-tree fixture's page fetches
 * a JSON document tree over HTTPS at request time and renders it with recursive server components,
 * on WordPress. A local TLS origin serves generated trees of chosen sizes, plain or gzip-encoded.
 * Prints what each page answered, with the server's own time and peak memory for the request.
 *
 *   SP_WP_THEMES=1 php tests/php/docs_tree.php <wp-content dir>
 */

require __DIR__ . '/wp.php';

/** A docs page of about `$target` bytes of JSON, with every node type the fixture renders. */
function docs_tree( int $target ): array {
	$n    = 0;
	$text = static fn ( string $s ): array => array(
		'type'  => 'text',
		'value' => $s,
	);
	$inl  = static fn ( int $i ): array => array(
		$text( "Deploy step $i writes " ),
		array(
			'type'     => 'strong',
			'children' => array( $text( 'the build' ) ),
		),
		$text( ' with ' ),
		array(
			'type'  => 'code',
			'value' => 'sf publish',
		),
		$text( ', see ' ),
		array(
			'type'     => 'link',
			'href'     => "/docs/step-$i",
			'children' => array(
				array(
					'type'     => 'emphasis',
					'children' => array( $text( 'the guide' ) ),
				),
			),
		),
		$text( '. Press ' ),
		array(
			'type'  => 'kbd',
			'value' => 'Enter',
		),
		array( 'type' => 'break' ),
		array(
			'type' => 'image',
			'src'  => '/i.png',
			'alt'  => 'diagram',
		),
		$text( ' <script>alert(1)</script> & done.' ),
	);
	$code = static function ( int $lines ): array {
		$out = array();
		for ( $i = 0; $i < $lines; $i++ ) {
			$out[] = array(
				array(
					'text'  => 'const ',
					'light' => '#D73A49',
					'dark'  => '#F97583',
				),
				array(
					'text'  => "value$i = ",
					'light' => '#24292E',
					'dark'  => '#E1E4E8',
				),
				array(
					'text'  => '"x";',
					'light' => '#032F62',
					'dark'  => '#9ECBFF',
				),
			);
		}
		return array(
			'type'  => 'code',
			'lang'  => 'ts',
			'title' => 'example.ts',
			'lines' => $out,
		);
	};
	$list = static function ( int $depth, int $i ) use ( &$list, $inl ): array {
		$items = array();
		foreach ( range( 1, 3 ) as $_ ) {
			$item = array(
				array(
					'type'     => 'paragraph',
					'children' => $inl( $i ),
				),
			);
			if ( $depth > 1 ) {
				$item[] = $list( $depth - 1, $i );
			}
			$items[] = $item;
		}
		return array(
			'type'    => 'list',
			'ordered' => 1 === $depth % 2,
			'items'   => $items,
		);
	};
	$code12 = $code( 12 );
	$code3  = $code( 3 );
	$body   = array();
	// The encoded body's length, kept as nodes are added: `[`, `]` and a comma between nodes.
	$size = 2;
	while ( $size < $target ) {
		++$n;
		$nodes = array(
			array(
				'type'     => 'heading',
				'depth'    => 2,
				'id'       => "section-$n",
				'children' => array( $text( "Section $n" ) ),
			),
			array(
				'type'     => 'paragraph',
				'children' => $inl( $n ),
			),
			$list( 3, $n ),
			$code12,
			array(
				'type' => 'table',
				'head' => array( array( $text( 'Name' ) ), array( $text( 'Value' ) ) ),
				'rows' => array_fill( 0, 4, array( $inl( $n ), array( $text( 'x' ) ) ) ),
			),
			array(
				'type'     => 'callout',
				'kind'     => 'note',
				'children' => array(
					array(
						'type'     => 'paragraph',
						'children' => $inl( $n ),
					),
				),
			),
			array(
				'type'  => 'tabs',
				'items' => array(
					array(
						'label'    => 'CLI',
						'children' => array( $code3 ),
					),
					array(
						'label'    => 'API',
						'children' => array( $code3 ),
					),
				),
			),
			array(
				'type'  => 'steps',
				'items' => array(
					array(
						'title'    => 'One',
						'children' => array(
							array(
								'type'     => 'blockquote',
								'children' => array(
									array(
										'type'     => 'paragraph',
										'children' => $inl( $n ),
									),
								),
							),
						),
					),
				),
			),
			array(
				'type'     => 'heading',
				'depth'    => 3,
				'id'       => "end-$n",
				'children' => array( $text( "End $n" ) ),
			),
			array( 'type' => 'rule' ),
		);
		foreach ( $nodes as $node ) {
			$size  += strlen( (string) json_encode( $node ) ) + ( array() === $body ? 0 : 1 );
			$body[] = $node;
		}
	}
	return array(
		'path'        => 'big',
		'title'       => 'Big page',
		'description' => 'A large docs page.',
		'note'        => '<span class="badge">New</span>',
		'body'        => $body,
	);
}

/** `$depth` nested blockquotes around one paragraph: recursion depth rather than size. */
function deep_tree( int $depth ): array {
	$node = array(
		'type'     => 'paragraph',
		'children' => array(
			array(
				'type'  => 'text',
				'value' => 'bottom',
			),
		),
	);
	for ( $i = 0; $i < $depth; $i++ ) {
		$node = array(
			'type'     => 'blockquote',
			'children' => array( $node ),
		);
	}
	return array(
		'path'        => 'deep',
		'title'       => 'Deep',
		'description' => 'Deep.',
		'note'        => '',
		'body'        => array( $node ),
	);
}

$dir = sys_get_temp_dir() . '/spacepress-docs-tree-' . bin2hex( random_bytes( 4 ) );
mkdir( $dir );
$tls = proc_open(
	array( 'openssl', 'req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '1', '-subj', '/CN=docs-origin.test', '-addext', 'subjectAltName=DNS:docs-origin.test', '-keyout', "$dir/origin.key", '-out', "$dir/origin.crt" ),
	array( 2 => array( 'file', '/dev/null', 'w' ) ),
	$pipes
);
if ( ! is_resource( $tls ) || 0 !== proc_close( $tls ) ) {
	throw new RuntimeException( 'Could not create the docs origin certificate.' );
}
$sizes = array();
foreach ( array(
	'big'  => docs_tree( 700_000 ),
	'over' => docs_tree( 1_100_000 ),
	'deep' => deep_tree( 200 ),
) as $name => $tree ) {
	$json = (string) json_encode( $tree );
	file_put_contents( "$dir/$name.json", $json );
	$sizes[ $name ] = array(
		'json' => strlen( $json ),
		'gzip' => strlen( (string) gzencode( $json, 6 ) ),
	);
}
// The origin answers `/pages/<name>` with that tree, and `/pages/<name>-gz` gzip-encoded.
file_put_contents(
	"$dir/origin.php",
	<<<'PHP'
<?php
[, $dir] = $argv;
$context = stream_context_create(['ssl' => ['local_cert' => "$dir/origin.crt", 'local_pk' => "$dir/origin.key"]]);
$server = stream_socket_server('tls://127.0.0.1:0', $errno, $errstr, STREAM_SERVER_BIND | STREAM_SERVER_LISTEN, $context);
if (!$server) exit(1);
fwrite(STDOUT, stream_socket_get_name($server, false) . "\n");
for (;;) {
    $conn = @stream_socket_accept($server, -1);
    if (!$conn) continue;
    stream_set_timeout($conn, 5);
    $head = '';
    while (!str_contains($head, "\r\n\r\n") && ($chunk = fread($conn, 1)) !== false && $chunk !== '') $head .= $chunk;
    $file = preg_match('#^GET /pages/([a-z]+)(-gz)? HTTP#', $head, $m) === 1 ? "$dir/{$m[1]}.json" : '';
    if ($file === '' || !is_file($file)) {
        fwrite($conn, "HTTP/1.1 404 Not Found\r\nContent-Length: 0\r\nConnection: close\r\n\r\n");
        fclose($conn);
        continue;
    }
    $body = file_get_contents($file);
    $headers = "Content-Type: application/json\r\n";
    if (!empty($m[2]) && preg_match('#^accept-encoding:[^\r]*gzip#mi', $head) === 1) {
        $body = gzencode($body, 6);
        $headers .= "Content-Encoding: gzip\r\n";
    }
    file_put_contents("$dir/origin.log", json_encode(['path' => $m[0], 'sent' => strlen($body)]) . "\n", FILE_APPEND);
    fwrite($conn, "HTTP/1.1 200 OK\r\n{$headers}Content-Length: " . strlen($body) . "\r\nConnection: close\r\n\r\n" . $body);
    fclose($conn);
}
PHP
);
$origin  = proc_open( array( PHP_BINARY, "$dir/origin.php", $dir ), array( 1 => array( 'pipe', 'w' ), 2 => array( 'file', '/dev/null', 'w' ) ), $pipes );
$address = trim( (string) fgets( $pipes[1] ) );
if ( '' === $address ) {
	throw new RuntimeException( 'The docs origin did not start.' );
}
$port = (int) substr( (string) strrchr( $address, ':' ), 1 );
register_shutdown_function(
	static function () use ( $origin, $dir ): void {
		proc_terminate( $origin );
		exec( 'rm -rf ' . escapeshellarg( $dir ) );
	}
);
$crt = var_export( "$dir/origin.crt", true );
$log = var_export( "$dir/requests.log", true );
// What a site owner's configuration would hold: the API's address. The test origin is a private
// address with its own CA, trusted for its name only; each page request logs its time and memory.
$mu   = <<<PHP
<?php
define( 'DOCS_API', 'https://docs-origin.test:$port' );
add_filter( 'sp_fetch_resolve', static fn ( \$answer, \$host ) => 'docs-origin.test' === \$host ? array( '127.0.0.1' ) : \$answer, 10, 2 );
add_filter( 'sp_fetch_allow_address', static fn ( \$open, \$address, \$host ) => \$open || ( 'docs-origin.test' === \$host && '127.0.0.1' === \$address ), 10, 3 );
add_filter( 'http_request_args', static function ( \$args, \$url ) {
	if ( 'docs-origin.test' === parse_url( \$url, PHP_URL_HOST ) ) {
		\$args['sslcertificates'] = $crt;
	}
	return \$args;
}, 10, 2 );
register_shutdown_function( static function () {
	if ( str_starts_with( \$_SERVER['REQUEST_URI'] ?? '', '/docs/' ) ) {
		file_put_contents( $log, json_encode( array( 'uri' => \$_SERVER['REQUEST_URI'], 'peak' => memory_get_peak_usage(), 'ms' => ( microtime( true ) - \$_SERVER['REQUEST_TIME_FLOAT'] ) * 1000 ) ) . "\\n", FILE_APPEND );
	}
} );
PHP;
$site = wpSite(
	'docs-tree',
	array(
		'wpContent' => $argv[1],
		'muPlugins' => array( 'docs-origin' => $mu ),
	)
);
$site->startServer();
$url = $site->url();

$out = array( 'sizes' => $sizes );
foreach ( array( 'big', 'big-gz', 'over', 'over-gz', 'deep' ) as $page ) {
	$r    = wpHttp( "$url/docs/$page/", timeout: 60 );
	$body = $r['body'];
	$doc  = new DOMDocument();
	$doc->loadHTML( $body, LIBXML_NOERROR | LIBXML_NOWARNING );
	$x       = new DOMXPath( $doc );
	$article = $x->query( '//article[@class="doc"]' )->item( 0 );
	$count   = static fn ( string $q ): int => $article ? $x->query( $q, $article )->length : 0;
	$first   = static fn ( string $q ): ?string => $article && $x->query( $q, $article )->length > 0 ? $doc->saveHTML( $x->query( $q, $article )->item( 0 ) ) : null;
	preg_match( '#<title>(.*?)</title>#s', $body, $title );
	$out['pages'][ $page ] = array(
		'status'      => $r['status'],
		'title'       => html_entity_decode( $title[1] ?? '', ENT_QUOTES ),
		'description' => (bool) preg_match( '#<meta data-sp-description name="description" content="A large docs page.">#', $body ),
		'h2'          => $count( './/h2' ),
		'h3'          => $count( './h3' ),
		'tables'      => $count( './/table' ),
		'tokens'      => $count( './/figure[@class="code"]//span[@class="line"]/span' ),
		'nestedLists' => $count( './ol/li/ul/li/ol' ),
		'tabs'        => $count( './div[@class="tabs"]/section[@data-label="CLI"]' ),
		'paragraph'   => $first( './p' ),
		'token'       => $first( './/figure[@class="code"]//span[@class="line"]/span' ),
		'note'        => $first( './div[@class="note"]' ),
		'deepest'     => $count( './' . implode( '/', array_fill( 0, 200, 'blockquote' ) ) . '/p' ),
	);
}
$out['server'] = array_map( static fn ( string $l ): array => json_decode( $l, true ), file( "$dir/requests.log", FILE_IGNORE_NEW_LINES ) ?: array() );
$out['origin'] = array_map( static fn ( string $l ): array => json_decode( $l, true ), is_file( "$dir/origin.log" ) ? file( "$dir/origin.log", FILE_IGNORE_NEW_LINES ) : array() );
echo json_encode( $out, JSON_UNESCAPED_SLASHES ), "\n";
