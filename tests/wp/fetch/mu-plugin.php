<?php
$origin  = 'fetch-origin.test';
$gateway = gethostbyname( 'host.docker.internal' );
add_filter( 'sp_fetch_allow_address', static fn ( $open, $address, $host ) => $open || ( $host === $origin && $address === $gateway ), 10, 3 );
add_filter( 'sp_fetch_resolve', static fn ( $answer, $host ) => $host === $origin ? array( $gateway ) : $answer, 10, 2 );
if ( ( $_GET['spacepress-fetch-transport'] ?? '' ) === 'streams' ) {
	add_action(
		'requests-requests.before_request',
		static function ( &$url, &$headers, &$data, &$type, &$options ): void {
			$options['transport'] = new class() implements \WpOrg\Requests\Transport {
				public function request( $url, $headers = array(), $data = array(), $options = array() ) {
					file_put_contents( '/spacepress-fetch/unpinned.log', $url . "\n", FILE_APPEND );
					return "HTTP/1.1 200 OK\r\nContent-Type: text/plain\r\n\r\nunpinned";
				}
				public function request_multiple( $requests, $options ) {
					return array(); }
				public static function test( $capabilities = array() ) {
					return true; }
			};
		},
		10,
		5
	);
}
add_filter(
	'http_request_args',
	static function ( $args, $url ) use ( $origin ) {
		if ( strtolower( (string) parse_url( $url, PHP_URL_HOST ) ) === $origin ) {
			$args['sslcertificates'] = '/spacepress-fetch/ca.pem';
		}
		return $args;
	},
	10,
	2
);
