<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\Access;
use SpacePress\HttpError;
use SpacePress\Jobs\Receipts;
use SpacePress\Js;
use SpacePress\Response;
use SpacePress\Viewer;
use SpacePress\Wp\WpAuth;

use function SpacePress\db;

/** A short-lived PUT for one exact file. The bearer never gets a read grant or WordPress session. */
final class SignedUpload {

	public static function issue( string $name, string $body, Viewer $viewer ): Response {
		$id = $viewer->user['id'] ?? null;
		if ( null === $id || get_current_user_id() !== $id ) {
			throw Access::deny( $viewer->user, 'issue an upload link' );
		}
		$bucket = Files::bucket( $name );
		Files::require( $bucket, $name, 'create', $viewer, null );
		// Ephemeral host capabilities do not survive a fresh request to the signed URL.
		$creator = self::creator( $id );
		if ( $creator->user !== $viewer->user ) {
			Files::require( $bucket, $name, 'create', $creator, null );
		}
		$storage = Files::upload_storage();
		try {
			$input = json_decode( $body, true, 8, JSON_THROW_ON_ERROR );
		} catch ( \JsonException ) {
			throw new HttpError( 400, 'invalid_json', 'Expected a JSON upload specification' );
		}
		$filename = $input['filename'] ?? null;
		$size     = $input['size'] ?? null;
		$sha256   = $input['sha256'] ?? null;
		$key      = null;
		if ( array_key_exists( 'key', $input ) && null !== $input['key'] ) {
			if ( ! is_string( $input['key'] ) ) {
				throw HttpError::invalidInput( 'Expected a string file key path', '/key' );
			}
			$key = Files::key( $input['key'] );
		}
		if ( ! is_string( $filename ) || in_array( $filename, array( '.', '..' ), true ) || Files::filename( $filename ) !== $filename ) {
			throw HttpError::invalidInput( 'Expected a single filename of at most 200 characters', '/filename' );
		}
		if ( ! is_int( $size ) || $size < 0 ) {
			throw HttpError::invalidInput( 'Expected a non-negative byte count', '/size' );
		}
		if ( $size > $bucket['maxBytes'] ) {
			throw new HttpError( 413, 'payload_too_large', "Files in $name are limited to {$bucket['maxBytes']} bytes", '/size' );
		}
		Files::checkQuota( $bucket, $name, $size, $storage );
		if ( ! is_string( $sha256 ) || ! preg_match( '/\A[a-f0-9]{64}\z/', $sha256 ) ) {
			throw HttpError::invalidInput( 'Expected a lowercase SHA-256 digest', '/sha256' );
		}

		$exp    = intdiv( Js::now(), 1000 ) + Files::TTL;
		$claims = array( $id, $filename, $size, $sha256, $exp, bin2hex( random_bytes( 16 ) ) );
		if ( null !== $key ) {
			$claims[] = $key;
		}
		$grant = rtrim( strtr( base64_encode( json_encode( $claims, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE ) ), '+/', '-_' ), '=' );
		$sig   = Files::signer()->sign( self::message( $name, $grant ) );
		$url   = $storage->apiUrl( '/files/' . rawurlencode( $name ) . '/upload' );
		return Response::json(
			array(
				'method'    => 'PUT',
				'url'       => $url . ( str_contains( $url, '?' ) ? '&' : '?' ) . "grant=$grant&sig=$sig",
				'expiresAt' => Js::iso( $exp * 1000 ),
			),
			200,
			array( 'Cache-Control' => 'private, no-store' )
		);
	}

	private static function creator( int $id ): Viewer {
		$user = get_userdata( $id );
		if ( ! $user instanceof \WP_User || ! $user->roles || $user->spam || $user->deleted || ( is_multisite() && ! is_user_member_of_blog( $id ) ) ) {
			throw new HttpError( 403, 'forbidden', 'A site account with a role is required to upload files' );
		}
		return new Viewer( WpAuth::active( $user ) );
	}

	private static function message( string $name, string $grant ): string {
		return json_encode( array( 'files.put.v1', get_current_blog_id(), get_option( 'siteurl' ), db()->schema()->name(), $name, $grant ), JSON_THROW_ON_ERROR );
	}

	/**
	 * Verify a signed upload grant and resolve its creator viewer.
	 *
	 * @return array{creator: Viewer, filename: string, size: int, sha256: string, key: ?string, sig: string}
	 */
	private static function verify_grant( string $name, array $query, Viewer $viewer ): array {
		$grant = $query['grant'] ?? null;
		$sig   = $query['sig'] ?? null;
		$deny  = new HttpError( 403, 'forbidden', 'This upload link is invalid or has expired' );
		if ( ! is_string( $grant ) || ! preg_match( '/\A[A-Za-z0-9_-]+\z/', $grant ) || ! Files::signer()->verify( self::message( $name, $grant ), $sig ) ) {
			throw $deny;
		}
		// Only this site's authenticated issuance path can sign these claims.
		$claims                                = json_decode( base64_decode( strtr( $grant, '-_', '+/' ), true ), true, 8, JSON_THROW_ON_ERROR );
		[$id, $filename, $size, $sha256, $exp] = $claims;
		$key                                   = isset( $claims[6] ) && is_string( $claims[6] ) ? $claims[6] : null;
		$now                                   = intdiv( Js::now(), 1000 );
		if ( $exp <= $now || $exp > $now + Files::TTL ) {
			throw $deny;
		}
		if ( ( null !== $viewer->user && $viewer->user['id'] !== $id ) || ! in_array( get_current_user_id(), array( 0, $id ), true ) ) {
			throw $deny;
		}

		return array(
			'creator'  => self::creator( $id ),
			'filename' => (string) $filename,
			'size'     => (int) $size,
			'sha256'   => (string) $sha256,
			'key'      => $key,
			'sig'      => (string) $sig,
		);
	}

	public static function put( string $name, array $query, string $body, Viewer $viewer ): Response {
		$verified = self::verify_grant( $name, $query, $viewer );
		$creator  = $verified['creator'];
		$filename = $verified['filename'];
		$size     = $verified['size'];
		$sha256   = $verified['sha256'];
		$key      = $verified['key'];
		$sig      = $verified['sig'];

		// Never sign in the bearer. Run only the file operation with the grant creator's
		// explicit viewer, rechecking access even on a replay. Ignore client-supplied keys.
		$previous = db()->actor();
		db()->setActor( $creator->user );
		try {
			Files::require( Files::bucket( $name ), $name, 'create', $creator, null );
			if ( strlen( $body ) !== $size ) {
				throw HttpError::invalidInput( 'The request length does not match the grant', '/size' );
			}
			return Receipts::around(
				'files:put',
				array(),
				$body,
				array( 'idempotency-key' => hash( 'sha256', $sig ) ),
				$creator,
				static fn () => self::store( $name, $filename, $sha256, $body, $creator, $key )
			)->withHeaders( array( 'Cache-Control' => 'private, no-store' ) );
		} finally {
			db()->setActor( $previous );
		}
	}

	/**
	 * Streaming counterpart to `put()`: commits an already-streamed local temporary file for a
	 * signed upload grant without buffering file bytes in memory.
	 */
	public static function putStaged( string $name, array $query, string $tmp_path, Viewer $viewer, ?string $verified_sha256 = null ): Response { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match runtime camelCase helpers.
		$verified = self::verify_grant( $name, $query, $viewer );
		$creator  = $verified['creator'];
		$filename = $verified['filename'];
		$size     = $verified['size'];
		$sha256   = $verified['sha256'];
		$key      = $verified['key'];
		$sig      = $verified['sig'];

		$fingerprint_sha256 = $verified_sha256;
		if ( null === $fingerprint_sha256 && is_file( $tmp_path ) ) {
			$hashed = hash_file( 'sha256', $tmp_path );
			if ( false !== $hashed ) {
				$fingerprint_sha256 = $hashed;
			}
		}

		return Files::commitStaged(
			$name,
			$tmp_path,
			$filename,
			$sha256,
			$creator,
			key: $key,
			idempotency_key: hash( 'sha256', $sig ),
			expected_size: $size,
			receipt_only: true,
			receipt_scope: 'files:put',
			fingerprint_sha256: $fingerprint_sha256
		);
	}

	private static function store( string $name, string $filename, string $sha256, string $body, Viewer $creator, ?string $key = null ): Response {
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Return a safe error if temporary storage is unavailable.
		$tmp = @tempnam( sys_get_temp_dir(), 'sp-put-' );
		if ( false === $tmp ) {
			throw new HttpError( 503, 'files_unavailable', 'Cannot stage the uploaded file' );
		}
		try {
			if ( file_put_contents( $tmp, $body ) !== strlen( $body ) ) {
				throw new HttpError( 503, 'files_unavailable', 'Cannot stage the uploaded file' );
			}
			return Response::json( Files::upload( $name, $tmp, $filename, $creator, $sha256, receipt_only: true, key: $key ), 201 );
		} finally {
			if ( is_file( $tmp ) ) {
				@unlink( $tmp );
			}
		}
	}
}
