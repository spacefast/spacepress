<?php

declare(strict_types=1);

namespace SpacePress;

/**
 * Outbound HTTP for webhook delivery and the git dispatch. The URL comes from the app's config or
 * environment, so it gets fetch()'s address policy and pinned connection (Fetch::request): no
 * loopback, private, link-local or platform host, and no redirect.
 */
final class Http {

	public const TIMEOUT = 15;

	/**
	 * @param array<string, string> $headers
	 * @return array{status: int, body: string}
	 */
	public static function post( string $url, string $body, array $headers ): array {
		if ( ! function_exists( 'wp_remote_request' ) ) {
			throw new \LogicException( 'webhook delivery needs WordPress loaded (wp_remote_request)' );
		}
		try {
			$response = Fetch::request( 'POST', $url, $headers, $body, self::TIMEOUT );
		} catch ( HttpError $e ) {
			throw new \RuntimeException( 'webhook request failed: ' . $e->getMessage() );
		}

		return array(
			'status' => $response['status'],
			'body'   => $response['body'],
		);
	}
}
