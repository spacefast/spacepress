<?php

declare(strict_types=1);

namespace SpacePress\Wp\Media;

use SpacePress\Access;
use SpacePress\App;
use SpacePress\HttpError;
use SpacePress\Viewer;
use SpacePress\Wp\CoreAccess;
use SpacePress\Wp\Plugin;
use SpacePress\Wp\Runtime;
use SpacePress\Wp\WpAuth;
use SpacePress\Wp\WpMedia;

final class Rest {

	public static function boot(): void {
		add_filter( 'rest_dispatch_request', array( self::class, 'dispatch' ), 10, 4 );
		add_action( 'rest_api_init', array( self::class, 'fields' ) );
		add_filter( 'rest_request_before_callbacks', array( self::class, 'readable' ), 10, 3 );
	}

	public static function readable( mixed $response, mixed $handler, mixed $request ): mixed {
		if ( null !== $response || ! $request instanceof \WP_REST_Request || ! self::reads( $handler )
			|| preg_match( '#^/wp/v2/media/(\d+)$#i', $request->get_route() ) !== 1 ) {
			return $response;
		}
		$post = get_post( (int) $request['id'] );
		if ( ! $post instanceof \WP_Post || 'attachment' !== $post->post_type ) {
			return $response;
		}
		$allowed = call_user_func( $handler['permission_callback'], $request );
		if ( true !== $allowed ) {
			// On the API a hidden item is a missing one: its existence never leaks. (Core answers a
			// parent it can't read with `false`, which REST turns into rest_forbidden.) Otherwise core's
			// own check gives its answer.
			return \SpacePress\Wp\Facade::dispatching() && ( false === $allowed || ( is_wp_error( $allowed ) && $allowed->get_error_code() === 'rest_forbidden' ) )
				? new \WP_Error( 'rest_post_invalid_id', __( 'Invalid post ID.' ), array( 'status' => 404 ) )
				: $response;
		}
		try {
			Access::require( Access::MEDIA['read'], new Viewer( WpAuth::current() ), 'read', null, 'read media' );
		} catch ( HttpError $e ) {
			return CoreAccess::error( $e );
		}

		return $response;
	}

	public static function reads( mixed $handler ): bool {
		if ( ! is_array( $handler ) || ! is_callable( $handler['permission_callback'] ?? null ) ) {
			return false;
		}
		$methods = $handler['methods'] ?? '';

		return is_array( $methods ) ? isset( $methods['GET'] ) : str_contains( (string) $methods, 'GET' );
	}

	public static function fields(): void {
		register_rest_field(
			'attachment',
			'sp_focal',
			array(
				'schema'          => array(
					'description' => 'The focal point SpacePress crops cover sizes around.',
					'type'        => array( 'object', 'null' ),
					'context'     => array( 'view', 'edit' ),
					'properties'  => array(
						'x' => array(
							'type'    => 'number',
							'minimum' => 0,
							'maximum' => 1,
						),
						'y' => array(
							'type'    => 'number',
							'minimum' => 0,
							'maximum' => 1,
						),
					),
				),
				'get_callback'    => static fn ( array $post ): ?array => WpMedia::focal( (int) $post['id'] ),
				'update_callback' => static function ( mixed $value, \WP_Post $post ): ?\WP_Error {
					try {
						Runtime::plugin()?->db()->media()->update( $post->ID, array( 'focal' => \SpacePress\Media\Images::focal( $value ) ) );
					} catch ( HttpError $e ) {
						return CoreAccess::error( $e );
					}

					return null;
				},
			)
		);
	}

	public static function dispatch( mixed $result, \WP_REST_Request $request, string $route, array $handler ): mixed {
		$method = $request->get_method();
		if ( null !== $result || in_array( $method, array( 'GET', 'HEAD', 'OPTIONS' ), true )
			|| ! preg_match( '#^/wp/v2/media(?:/(\d+))?(?:/(edit|post-process|sideload|finalize))?/?$#i', $request->get_route(), $match ) ) {
			return $result;
		}
		$plugin = Runtime::plugin();
		if ( null === $plugin ) {
			return $result;
		}
		try {
			if ( $plugin->unavailable() !== null ) {
				throw new HttpError( 503, 'unavailable', Plugin::UNAVAILABLE );
			}
			$viewer    = new Viewer( WpAuth::current() );
			$id        = isset( $match[1] ) ? (int) $match[1] : null;
			$endpoint  = strtolower( $match[2] ?? '' );
			$operation = match ( true ) {
				'DELETE' === $method => 'delete',
				null === $id, in_array( $endpoint, array( 'post-process', 'sideload', 'finalize' ), true ) => 'create',
				$request->has_param( 'alt_text' ), $request->has_param( 'sp_focal' ), 'edit' === $endpoint => 'update',
				default => null,
			};
			if ( null !== $operation ) {
				Access::require( Access::MEDIA[ $operation ], $viewer, $operation, null, "$operation media" );
			}
			$db       = $plugin->db();
			$previous = $db->actor();
			$db->setActor( $viewer->user );
			try {
				return $db->transaction(
					static function () use ( $plugin, $db, $viewer, $id, $endpoint, $method, $request, $handler ) {
						$run = static fn () => self::native( $plugin, $handler, $request );
						if ( null !== $id ) {
							$plugin->connection()->touchPost( $id );
						}
						if ( 'DELETE' === $method && null !== $id ) {
							$response = null;
							$db->mediaDelete(
								$id,
								$viewer,
								static function () use ( $run, &$response ): void {
									$response = $run();
								}
							) ?? throw HttpError::notFound( "No media with id $id" );

							return $response;
						}

						return $run();
					}
				);
			} finally {
				$db->setActor( $previous );
			}
		} catch ( Refused $e ) {
			return $e->error;
		} catch ( \Throwable $e ) {
			$problem = App::problem( $e );

			return CoreAccess::error( new HttpError( $problem['status'], $problem['code'], $problem['detail'], $problem['pointer'] ?? null ) );
		}
	}

	private static function native( Plugin $plugin, array $handler, \WP_REST_Request $request ): mixed {
		$connection  = $plugin->connection();
		$directories = array();
		$owned       = array();
		$remember = static function ( string $directory ) use ( &$directories ): void {
			$directory = wp_normalize_path( $directory );
			if ( ! isset( $directories[ $directory ] ) ) {
				$files = @scandir( $directory );
				if ( false !== $files ) {
					$directories[ $directory ] = array_fill_keys( $files, true );
				}
			}
		};
		$created  = static function ( string $path ) use ( $connection, &$directories, &$owned ): string {
			$original  = $path;
			$path      = wp_normalize_path( $path );
			$directory = dirname( $path );
			if ( isset( $directories[ $directory ] ) && ! isset( $directories[ $directory ][ basename( $path ) ] ) && ! isset( $owned[ $path ] ) ) {
				$owned[ $path ] = true;
				$connection->onRollback( static fn () => @unlink( $path ) );
			}

			return $original;
		};
		$unique   = static function ( string $filename, string $extension, string $directory ) use ( $remember ): string {
			$remember( $directory );

			return $filename;
		};
		$moved    = static function ( array $file ) use ( $created ): array {
			if ( isset( $file['file'] ) ) {
				$created( $file['file'] );
			}

			return $file;
		};
		$inserted = static fn ( int $id ) => $connection->touchPost( $id );
		$id       = (int) $request->get_param( 'id' );
		if ( $id > 0 ) {
			$file = get_attached_file( $id );
			if ( is_string( $file ) && '' !== $file ) {
				$remember( dirname( $file ) );
			}
		}
		// Previous filters retain ownership (for example an offload plugin may return an empty
		// path). Defer only the local unlink core itself would have performed, without filtering twice.
		$delete = static function ( string $path ) use ( $connection ): string {
			if ( '' !== $path ) {
				$connection->afterCommit( static fn () => @unlink( $path ) );
			}

			return '';
		};
		// A native edit creates a new attachment too. Unique-name selection precedes the
		// original write; image-save observations cover core sub-sizes even before metadata
		// filters run or throw. Never sweep a directory: concurrent requests own their files.
		add_filter( 'wp_unique_filename', $unique, PHP_INT_MAX, 3 );
		add_filter( 'image_make_intermediate_size', $created, PHP_INT_MIN );
		add_filter( 'wp_handle_upload', $moved, PHP_INT_MIN );
		add_filter( 'wp_handle_sideload', $moved, PHP_INT_MIN );
		add_action( 'add_attachment', $inserted, PHP_INT_MIN );
		if ( $request->get_method() === 'DELETE' ) {
			add_filter( 'wp_delete_file', $delete, PHP_INT_MAX );
		}
		try {
			$response = call_user_func( $handler['callback'], $request );
			if ( is_wp_error( $response ) ) {
				if ( \SpacePress\Wp\Uploads::storageFailed() ) {
					throw \SpacePress\Media\S3::unavailable();
				}
				throw new Refused( $response );
			}
			WpMedia::requireRendered();

			return $response;
		} finally {
			remove_filter( 'wp_unique_filename', $unique, PHP_INT_MAX );
			remove_filter( 'image_make_intermediate_size', $created, PHP_INT_MIN );
			remove_filter( 'wp_handle_upload', $moved, PHP_INT_MIN );
			remove_filter( 'wp_handle_sideload', $moved, PHP_INT_MIN );
			remove_action( 'add_attachment', $inserted, PHP_INT_MIN );
			remove_filter( 'wp_delete_file', $delete, PHP_INT_MAX );
		}
	}
}

// phpcs:ignore Generic.Files.OneObjectStructurePerFile.MultipleFound -- Keep the existing autoload and declaration layout.
final class Refused extends \RuntimeException {

	public function __construct( public readonly \WP_Error $error ) {
		parent::__construct( $error->get_error_message() );
	}
}
