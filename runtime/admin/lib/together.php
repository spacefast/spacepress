<?php
/**
 * People who edit pages at the same time: where they are, and notes on pages whose code owns their fields.
 *
 * @package SpacePress_Admin
 */

use SpacePress\Wp\AgentScope;
use SpacePress\Wp\EditableTsx;
use SpacePress\Wp\EditorPresence;

/** The comment meta that says which field of a React page a note is about. */
const SP_ADMIN_NOTE_TARGET = '_sp_note_target';

// A site can have an older runtime than its admin.
if ( class_exists( EditorPresence::class ) ) {
	add_action(
		'init',
		static function () {
			// A React page is one block, and its code refuses an attribute it has no field for. So a note cannot
			// be attached in the block, as Gutenberg does it. It names the field in its own record, and the
			// editor shows it on the block without saving that.
			if ( post_type_exists( EditableTsx::POST_TYPE ) ) {
				add_post_type_support( EditableTsx::POST_TYPE, 'editor', array( 'notes' => true ) );
			}
			register_meta(
				'comment',
				SP_ADMIN_NOTE_TARGET,
				array(
					'type'          => 'object',
					'single'        => true,
					'default'       => new stdClass(),
					'show_in_rest'  => array(
						'schema' => array(
							'context'              => array( 'edit' ),
							'type'                 => 'object',
							'additionalProperties' => false,
							'properties'           => array(
								'field'  => array(
									'type'      => 'string',
									'maxLength' => 200,
								),
								'label'  => array(
									'type'      => 'string',
									'maxLength' => 200,
								),
								// The words it was written about, and how many items their list had. They find an item that moved.
								'words'  => array(
									'type'      => 'string',
									'maxLength' => 200,
								),
								'length' => array(
									'type'    => 'integer',
									'minimum' => 0,
								),
							),
						),
					),
					'auth_callback' => static fn ( bool $allowed, string $key, int $id, int $user ): bool => user_can( $user, 'edit_comment', $id ),
				)
			);
		},
		20
	);
	add_action(
		'rest_api_init',
		static function () {
			register_rest_route(
				'spacepress-admin/v1',
				'/together',
				array(
					'methods'             => WP_REST_Server::CREATABLE,
					'permission_callback' => static fn (): bool => is_user_logged_in() && current_user_can( 'edit_pages' ) && null === AgentScope::current(),
					'args'                => array(
						'tab'  => array(
							'type'     => 'string',
							'pattern'  => '^[A-Za-z0-9_-]{8,32}$',
							'required' => true,
						),
						'post' => array(
							'type'     => 'integer',
							'minimum'  => 0,
							'required' => true,
						),
					),
					'callback'            => static function ( WP_REST_Request $request ) {
						$response = new WP_REST_Response( EditorPresence::here( $request['tab'], $request['post'] ) );
						$response->header( 'Cache-Control', 'private, no-store' );
						return $response;
					},
				)
			);
		}
	);
}
