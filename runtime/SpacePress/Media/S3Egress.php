<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\Fetch;
use SpacePress\Vendor\Symfony\Component\HttpClient\Exception\TransportException;
use SpacePress\Vendor\Symfony\Contracts\HttpClient\HttpClientInterface;
use SpacePress\Vendor\Symfony\Contracts\HttpClient\ResponseInterface;
use SpacePress\Vendor\Symfony\Contracts\HttpClient\ResponseStreamInterface;

/**
 * The S3 client's only way out. The endpoint comes from the app's config, so every request gets
 * fetch()'s address policy: a loopback, private, link-local or platform host is refused, the
 * connection goes only to the checked address, and no redirect is followed.
 *
 * Each origin is resolved and checked once per client, and every later request is pinned to that
 * same address. The wrapped client keeps connections open and reuses them per host and port, so a
 * fresh lookup (S3 answers each one with a different address) would pin a request to an address
 * other than the open connection's. Clones share the pins, as they share the connection pool.
 */
final class S3Egress implements HttpClientInterface {

	/** @var \ArrayObject<string, array{string, string}> origin => [normalized host, checked address] */
	private \ArrayObject $pins;

	public function __construct( private HttpClientInterface $client ) {
		$this->pins = new \ArrayObject();
	}

	public function request( string $method, string $url, array $options = array() ): ResponseInterface {
		// The key is the URL's scheme and authority as written, so a URL with credentials or any
		// other spelling is checked by Fetch::target() before it can reuse a pin.
		$origin = preg_match( '#\A[^:/?\#]+://[^/?\#]*#', $url, $m ) === 1 ? strtolower( $m[0] ) : '';
		if ( '' === $origin || ! isset( $this->pins[ $origin ] ) ) {
			[$host, , $address] = Fetch::target( $url, null, array( 'http', 'https' ) );
			// The client connects to the name in the URL; the pin below covers only the normalized
			// one. A name it would spell differently (IDN, trailing dot) is refused rather than left unpinned.
			if ( strtolower( trim( (string) parse_url( $url, PHP_URL_HOST ), '[]' ) ) !== $host || preg_match( '/[^\x21-\x7e]/', $host ) === 1 ) {
				throw new TransportException( 'The upload storage host is not permitted.' );
			}
			if ( '' !== $origin ) {
				$this->pins[ $origin ] = array( $host, $address );
			}
		} else {
			[$host, $address] = $this->pins[ $origin ];
		}
		$progress = $options['on_progress'] ?? null;
		// An IP literal is the checked address itself: there is no name to pin (and libcurl can't
		// parse an IPv6 literal as a CURLOPT_RESOLVE host); the address check below still holds.
		if ( filter_var( $host, FILTER_VALIDATE_IP ) === false ) {
			$options['resolve'] = array( $host => $address );
		}
		$options['max_redirects'] = 0;
		$options['on_progress']   = static function ( int $now, int $size, array $info ) use ( $progress, $address ): void {
			$connected = (string) ( $info['primary_ip'] ?? '' );
			if ( '' !== $connected && ! Fetch::same_address( $connected, $address ) ) {
				throw new TransportException( 'The upload storage connection left the checked address.' );
			}
			if ( null !== $progress ) {
				$progress( $now, $size, $info );
			}
		};

		return $this->client->request( $method, $url, $options );
	}

	public function stream( ResponseInterface|iterable $responses, ?float $timeout = null ): ResponseStreamInterface {
		return $this->client->stream( $responses, $timeout );
	}

	public function withOptions( array $options ): static {
		$clone         = clone $this;
		$clone->client = $this->client->withOptions( $options );

		return $clone;
	}
}
