<?php
/**
 * Unsaved changes to several pages, shared to be reviewed and published together.
 *
 * @package SpacePress_Admin
 */

use SpacePress\Wp\CoreAccess;
use SpacePress\Wp\PageReviews;

/** Every answer is about one person's access, so none may be kept. */
function sp_admin_review_answer( callable $run ): WP_REST_Response|WP_Error {
	try {
		$response = new WP_REST_Response( $run() ?? array( 'ok' => true ) );
	} catch ( Throwable $error ) {
		return CoreAccess::problemError( $error );
	}
	$response->header( 'Cache-Control', 'private, no-store' );
	return $response;
}

// A site can have an older runtime than its admin.
if ( class_exists( PageReviews::class ) ) {
	PageReviews::register();
	add_action(
		'rest_api_init',
		static function () {
			$signed_in = static fn (): bool => is_user_logged_in() && current_user_can( 'edit_pages' );
			$route     = static function ( string $path, string $method, callable $run, array $args = array() ) use ( $signed_in ) {
				register_rest_route(
					'spacepress-admin/v1',
					$path,
					array(
						'methods'             => $method,
						'permission_callback' => $signed_in,
						'args'                => $args,
						'callback'            => static fn ( WP_REST_Request $request ) => sp_admin_review_answer( static fn () => $run( $request ) ),
					)
				);
			};
			if ( is_callable( array( PageReviews::class, 'versions' ) ) ) {
				$route( '/versions', 'GET', static fn () => PageReviews::versions() );
			}
			$one = '/reviews/(?P<id>[1-9][0-9]*)';
			$route( '/reviews', 'GET', static fn () => PageReviews::listed() );
			$route(
				'/reviews',
				'POST',
				static fn ( $request ) => array( 'id' => PageReviews::create( $request['title'], $request['version'], $request['together'] ) ),
				array(
					'title'    => array(
						'type'    => 'string',
						'default' => '',
					),
					'version'  => array(
						'type'    => 'boolean',
						'default' => false,
					),
					// Whether other people edited these pages with whoever saves them.
					'together' => array(
						'type'    => 'boolean',
						'default' => false,
					),
				)
			);
			$route( $one, 'GET', static fn ( $request ) => PageReviews::describe( (int) $request['id'] ) );
			$route(
				$one . '/seal',
				'POST',
				static fn ( $request ) => PageReviews::seal( (int) $request['id'], $request['count'], $request['after'] ),
				array(
					'count' => array(
						'type'     => 'integer',
						'required' => true,
					),
					'after' => array(
						'type'    => 'integer',
						'minimum' => 0,
					),
				)
			);
			if ( is_callable( array( PageReviews::class, 'offer' ) ) ) {
				$route(
					$one . '/chat',
					'POST',
					static fn ( $request ) => PageReviews::offer( (int) $request['id'], $request['pages'] ),
					array(
						'pages' => array(
							'type'     => 'array',
							'items'    => array( 'type' => 'integer' ),
							'maxItems' => 50,
							'required' => true,
						),
					)
				);
			}
			$route( $one . '/publish', 'POST', static fn ( $request ) => PageReviews::publish( (int) $request['id'] ) );
			$route( $one . '/close', 'POST', static fn ( $request ) => PageReviews::close( (int) $request['id'] ) );
		}
	);
}
