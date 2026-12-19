<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\Env;
use SpacePress\HttpError;
use SpacePress\Vendor\AsyncAws\S3\S3Client;
use SpacePress\Vendor\AsyncAws\Core\Credentials\Credentials;
use SpacePress\Vendor\Symfony\Component\HttpClient\HttpClient;

/** Bytes only. Identity, grants and metadata belong to the existing database owners. */
final class S3 {

	private readonly S3Client $client;
	private readonly string $bucket;

	public function __construct( array $config ) {
		try {
			$this->bucket = self::required( $config['bucket'] ?? null );
			$options      = array(
				'region'            => self::required( $config['region'] ?? 'us-east-1' ),
				'accessKeyId'       => self::required( $config['credentials']['accessKeyId'] ?? null ),
				'secretAccessKey'   => self::required( $config['credentials']['secretAccessKey'] ?? null ),
				'pathStyleEndpoint' => ! empty( $config['pathStyle'] ) ? 'true' : 'false',
				'sendChunkedBody'   => 'false',
			);
			if ( isset( $config['endpoint'] ) ) {
				$options['endpoint'] = self::required( $config['endpoint'] );
			}
			if ( isset( $config['credentials']['sessionToken'] ) ) {
				$options['sessionToken'] = self::required( $config['credentials']['sessionToken'] );
			}
			$credentials = new Credentials( $options['accessKeyId'], $options['secretAccessKey'], $options['sessionToken'] ?? null );
			unset( $options['accessKeyId'], $options['secretAccessKey'], $options['sessionToken'] );
			$this->client = new S3Client(
				$options,
				$credentials,
				new S3Egress(
					HttpClient::create(
						array(
							'timeout'      => 15,
							'max_duration' => 120,
							'buffer'       => false,
						)
					)
				)
			);
		} catch ( \Throwable ) {
			throw self::unavailable();
		}
	}

	private static function required( mixed $value ): string {
		$resolved = Env::resolve( $value );
		if ( null === $resolved || trim( $resolved ) === '' ) {
			throw self::unavailable();
		}

		return $resolved;
	}

	/** @return array{Bucket: string, Key: string} the request fields naming one object */
	private function object( string $key ): array {
		return array(
			'Bucket' => $this->bucket,
			'Key'    => $key,
		);
	}

	public static function unavailable(): HttpError {
		// Never attach the provider exception: requests may contain credentials or signed URLs.
		return new HttpError( 503, 'uploads_unavailable', 'The configured upload storage is unavailable' );
	}

	public function put( string $key, string $path, string $mime ): void {
		$in = @fopen( $path, 'rb' );
		if ( false === $in ) {
			throw self::unavailable();
		}
		try {
			$this->client->putObject(
				$this->object( $key ) + array(
					'Body'          => $in,
					'ContentLength' => (int) filesize( $path ),
					'ContentType'   => $mime,
				)
			)->resolve();
		} catch ( \Throwable ) {
			throw self::unavailable();
		} finally {
			fclose( $in );
		}
	}

	/** Resolve provider headers up front. Only immutable downloads need a verified temporary file. */
	public function stream( string $key, ?array $verify = null, bool $head = false ): string|\Closure {
		try {
			$object = $this->object( $key );
			if ( $head && null === $verify ) {
				$this->client->headObject( $object )->resolve();
				return '';
			}
			$result = $this->client->getObject( $object );
			$result->resolve();
			$body = $result->getBody();
		} catch ( \Throwable ) {
			throw self::unavailable();
		}

		if ( null !== $verify ) {
			return VerifiedDownload::open(
				$verify['size'],
				$verify['sha256'],
				static function ( callable $write ) use ( $body ): void {
					foreach ( $body->getChunks() as $chunk ) {
						$write( $chunk );
					}
				}
			);
		}

		return static function () use ( $body ): void {
			try {
				foreach ( $body->getChunks() as $chunk ) {
					echo $chunk;
				}
			} catch ( \Throwable ) {
				// Headers are already sent. A truncated response fails its Content-Length; no secret logs.
				error_log( 'SpacePress upload stream interrupted' );
			}
		};
	}

	/** Read every chunk before a revision commits. A provider outage leaves the revision untouched. */
	public function intact( string $key, int $size, ?string $digest ): bool {
		try {
			$result = $this->client->getObject( $this->object( $key ) );
			$hash   = hash_init( 'sha256' );
			$count  = 0;
			foreach ( $result->getBody()->getChunks() as $chunk ) {
				$count += strlen( $chunk );
				hash_update( $hash, $chunk );
			}
			return $count === $size && ( null === $digest || hash_final( $hash ) === $digest );
		} catch ( \SpacePress\Vendor\AsyncAws\S3\Exception\NoSuchKeyException ) {
			return false;
		} catch ( \Throwable ) {
			throw self::unavailable();
		}
	}

	public function hydrate( string $key, string $path ): void {
		try {
			$result = $this->client->getObject( $this->object( $key ) );
			$result->resolve();
			$out = fopen( $path, 'wb' );
			if ( false === $out ) {
				throw self::unavailable();
			}
			try {
				foreach ( $result->getBody()->getChunks() as $chunk ) {
					if ( fwrite( $out, $chunk ) !== strlen( $chunk ) ) {
						throw self::unavailable();
					}
				}
			} finally {
				fclose( $out );
			}
		} catch ( \Throwable ) {
			@unlink( $path );
			throw self::unavailable();
		}
	}

	public function delete( string $key ): void {
		try {
			$this->client->deleteObject( $this->object( $key ) )->resolve();
		} catch ( \Throwable ) {
			throw self::unavailable();
		}
	}

	/** One bounded page. The caller owns durable continuation and the reference check. */
	public function page( string $prefix, ?string $cursor ): array {
		try {
			$result  = $this->client->listObjectsV2(
				array(
					'Bucket'            => $this->bucket,
					'Prefix'            => $prefix,
					'MaxKeys'           => 100,
					'ContinuationToken' => $cursor,
				)
			);
			$objects = array();
			foreach ( $result->getContents( true ) as $object ) {
				$objects[] = array(
					'key'  => $object->getKey(),
					'time' => $object->getLastModified()?->getTimestamp(),
				);
			}

			return array( $objects, $result->getNextContinuationToken() );
		} catch ( \Throwable ) {
			throw self::unavailable();
		}
	}
}
