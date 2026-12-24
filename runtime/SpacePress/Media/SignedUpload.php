<?php

declare(strict_types=1);

namespace SpacePress\Media;

use SpacePress\Access;
use SpacePress\Base64Url;
use SpacePress\HttpError;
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
		if ( ! is_array( $input ) ) {
			$input = array();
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
		$lent   = array() === get_userdata( $id )->roles ? $creator->user['role'] : null;
		if ( null !== $key || null !== $lent ) {
			$claims[] = $key;
		}
		if ( null !== $lent ) {
			$claims[] = $lent;
		}
		$grant = Base64Url::encode( json_encode( $claims, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE ) );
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

	/**
	 * The account that asked for the link, as it is now. A host can give members a role for each request
	 * and store none: $lent is the role such a member had when the link was issued, which the request to
	 * the signed URL can't look up.
	 */
	private static function creator( int $id, ?string $lent = null ): Viewer {
		$user = get_userdata( $id );
		if ( ! $user instanceof \WP_User || ( ! $user->roles && null === $lent && ! $user->has_cap( 'read' ) ) || $user->spam || $user->deleted || ( is_multisite() && ! is_user_member_of_blog( $id ) ) ) {
			throw new HttpError( 403, 'forbidden', 'A site account with a role is required to upload files' );
		}
		$active = WpAuth::active( $user );
		return new Viewer( ! $user->roles && null !== $lent ? array( 'role' => $lent ) + $active : $active );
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
		$claims                                = json_decode( Base64Url::decode( $grant ), true, 8, JSON_THROW_ON_ERROR );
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
			'creator'  => self::creator( $id, isset( $claims[7] ) && is_string( $claims[7] ) ? $claims[7] : null ),
			'filename' => (string) $filename,
			'size'     => (int) $size,
			'sha256'   => (string) $sha256,
			'key'      => $key,
			'sig'      => (string) $sig,
		);
	}

	public static function put( string $name, array $query, string $body, Viewer $viewer ): Response {
		$verified = self::verify_grant( $name, $query, $viewer );
		$size     = $verified['size'];

		// Never sign in the bearer. Route through the unified finalizer using the grant's exact
		// receipt identity and raw-body SHA-256 fingerprint so retries stay interchangeable with putStaged().
		return Files::finalizeUpload(
			$name,
			static function () use ( $body ): array {
				// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Return a safe error if temporary storage is unavailable.
				$tmp = @tempnam( sys_get_temp_dir(), 'sp-put-' );
				if ( false === $tmp ) {
					throw new HttpError( 503, 'files_unavailable', 'Cannot stage the uploaded file' );
				}
				$staged = false;
				try {
					if ( file_put_contents( $tmp, $body ) !== strlen( $body ) ) {
						throw new HttpError( 503, 'files_unavailable', 'Cannot stage the uploaded file' );
					}
					$staged = true;
					return array(
						'path'    => $tmp,
						'cleanup' => true,
					);
				} finally {
					if ( ! $staged && is_file( $tmp ) ) {
						@unlink( $tmp );
					}
				}
			},
			$verified['filename'],
			$verified['sha256'],
			$verified['creator'],
			key: $verified['key'],
			idempotency_key: hash( 'sha256', $verified['sig'] ),
			expected_size: $size,
			receipt_only: true,
			receipt_scope: 'files:put',
			input_hash: hash( 'sha256', $body ),
			before_receipt: static function () use ( $body, $size ): void {
				if ( strlen( $body ) !== $size ) {
					throw HttpError::invalidInput( 'The request length does not match the grant', '/size' );
				}
			}
		);
	}

	/**
	 * Streaming counterpart to `put()`: commits an already-streamed trusted local temporary file
	 * for a signed upload grant without buffering file bytes in memory, sharing the exact same
	 * receipt scope, grant idempotency key, creator identity, and raw-byte SHA-256 fingerprint as
	 * `put()`. The caller retains ownership of `$tmp_path`. When retrying after `$tmp_path` has
	 * already been consumed, callers must pass `$verified_sha256` to match the stored receipt.
	 */
	public static function putStaged( string $name, array $query, string $tmp_path, Viewer $viewer, ?string $verified_sha256 = null ): Response { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match runtime camelCase helpers.
		$verified = self::verify_grant( $name, $query, $viewer );
		$bucket   = Files::bucket( $name );
		$size     = $verified['size'];

		if ( null !== $verified_sha256 && 1 !== preg_match( '/\A[a-f0-9]{64}\z/', $verified_sha256 ) ) {
			throw HttpError::invalidInput( 'Expected a lowercase SHA-256 digest', '/sha256' );
		}

		// Enforce create access under the creator actor before inspecting or hashing the staged file on disk.
		$previous = db()->actor();
		db()->setActor( $verified['creator']->user );
		try {
			Files::require( $bucket, $name, 'create', $verified['creator'], null );
		} finally {
			db()->setActor( $previous );
		}

		$has_file = is_file( $tmp_path );
		if ( $has_file ) {
			$hashed = hash_file( 'sha256', $tmp_path );
			if ( false === $hashed ) {
				throw new HttpError( 422, 'file_unreadable', 'Cannot read the uploaded file', '/file' );
			}
			$actual_hash = $hashed;
		} elseif ( null !== $verified_sha256 ) {
			$actual_hash = $verified_sha256;
		} else {
			throw HttpError::invalidInput( 'No file was uploaded', '/file' );
		}

		return Files::finalizeUpload(
			$name,
			static fn (): array => array(
				'path'    => $tmp_path,
				'cleanup' => false,
			),
			$verified['filename'],
			$verified['sha256'],
			$verified['creator'],
			key: $verified['key'],
			idempotency_key: hash( 'sha256', $verified['sig'] ),
			expected_size: $size,
			receipt_only: true,
			receipt_scope: 'files:put',
			input_hash: $actual_hash,
			before_receipt: static function () use ( $has_file, $tmp_path, $size, $verified_sha256, $actual_hash ): void {
				if ( $has_file ) {
					if ( (int) filesize( $tmp_path ) !== $size ) {
						throw HttpError::invalidInput( 'The request length does not match the grant', '/size' );
					}
					if ( null !== $verified_sha256 && ! hash_equals( $verified_sha256, $actual_hash ) ) {
						throw new HttpError( 422, 'file_digest_mismatch', 'The uploaded file does not match the expected SHA-256', '/file' );
					}
				}
			}
		);
	}
}
