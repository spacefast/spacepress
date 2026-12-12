<?php
// Only the disposable site's own webhook or dispatch receiver may use a private address.
$receiver = match ( true ) {
	defined( 'SP_WP_HOOK_URL' )    => SP_WP_HOOK_URL,
	defined( 'SITE_HOOK_URL' )     => SITE_HOOK_URL,
	defined( 'PLATFORM_HOOK_URL' ) => PLATFORM_HOOK_URL,
	default                        => getenv( 'SP_TEST_RECEIVER_URL' ) ?: getenv( 'ASTRO_HOOK_URL' ),
};
if ( ! $receiver ) {
	return;
}
$receiver_host = parse_url( $receiver, PHP_URL_HOST );
$receiver_port = parse_url( $receiver, PHP_URL_PORT );
if ( ! $receiver_port || ! in_array( $receiver_host, array( '127.0.0.1', 'host.docker.internal' ), true ) ) {
	return;
}
$receiver_address = gethostbyname( $receiver_host );
add_filter(
	'sp_fetch_allow_address',
	static fn ( $open, $address, $host, $port ) => $open || ( $host === $receiver_host && $address === $receiver_address && $port === $receiver_port ),
	10,
	4
);
