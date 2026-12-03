<?php
// Host-globals contract test seam for SpacePress\Fetch.
// `origin.example` resolves to the local origin (tests/differential/host-origin.mjs), opened with
// the same `sp_fetch_allow_address` seam a site plugin uses, so SpacePress\Fetch's own pin decides
// where the request connects. The test seam only lets this one origin speak plain HTTP.

declare(strict_types=1);

function apply_filters( string $hook, mixed $value, mixed ...$args ): mixed {
	return match ( true ) {
		'sp_fetch_resolve' === $hook && 'origin.example' === $args[0] => array( '127.0.0.1' ),
		'sp_fetch_allow_address' === $hook => $value || ( 'origin.example' === $args[1] && '127.0.0.1' === $args[0] ),
		default => $value,
	};
}

\SpacePress\Fetch::$configure_curl = static function ( \CurlHandle $curl, string $url ): void {
	$target = (string) preg_replace( '#\Ahttps://origin\.example:#', 'http://origin.example:', $url );
	curl_setopt( $curl, CURLOPT_URL, $target );
	curl_setopt( $curl, CURLOPT_PROTOCOLS, CURLPROTO_HTTP | CURLPROTO_HTTPS );
};
