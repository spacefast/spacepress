<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\Fetch;
use SpacePress\Vendor\Symfony\Component\HttpClient\Exception\TransportException;
use SpacePress\Vendor\Symfony\Contracts\HttpClient\HttpClientInterface;
use SpacePress\Vendor\Symfony\Contracts\HttpClient\ResponseInterface;
use SpacePress\Vendor\Symfony\Contracts\HttpClient\ResponseStreamInterface;

/**
 * The S3 client's only way out. The endpoint comes from the app's config, so every request (and
 * every retry) gets fetch()'s address policy: resolve once, refuse a loopback, private, link-local
 * or platform host, connect only to the checked address, and follow no redirect.
 */
final class S3Egress implements HttpClientInterface {

	public function __construct( private HttpClientInterface $client ) {}

	public function request( string $method, string $url, array $options = array() ): ResponseInterface {
		[$host, , $address] = Fetch::target( $url, null, array( 'http', 'https' ) );
		// The client connects to the name in the URL; the pin below covers only the normalized one.
		// A name it would spell differently (IDN, trailing dot) is refused rather than left unpinned.
		if ( strtolower( trim( (string) parse_url( $url, PHP_URL_HOST ), '[]' ) ) !== $host || preg_match( '/[^\x21-\x7e]/', $host ) === 1 ) {
			throw new TransportException( 'The upload storage host is not permitted.' );
		}
		$progress                 = $options['on_progress'] ?? null;
		$options['resolve']       = array( $host => $address );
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
