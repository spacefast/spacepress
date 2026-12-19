<?php
/**
 * Post type registration overrides and default view configuration.
 *
 * @package SpacePressAdmin
 */

/**
 * The admin's view settings for a registered post type (`default_view`, `default_layouts`,
 * `quick_edit_form`, `views`, `import_handler`), on top of its own properties. Settings the
 * post type was registered with win.
 *
 * @param WP_Post_Type $type Registered post type.
 * @return array Post type properties with the view settings.
 */
function sp_admin_post_type_view_settings( WP_Post_Type $type ) {
	$args         = get_object_vars( $type );
	$post_type    = $type->name;
	$default_view = array(
		'type'       => 'table',
		'perPage'    => 20,
		'sort'       => array(
			'field'     => 'date',
			'direction' => 'desc',
		),
		'titleField' => 'title',
		'mediaField' => 'featured_media',
		'fields'     => array( 'status', 'author', 'date' ),
		'showLevels' => false,
		'showMedia'  => true,
	);

	$default_layouts = array(
		'list'  => array(),
		'grid'  => array(),
		'table' => array(),
	);

	$quick_edit_form = (object) array();
	if ( in_array( $post_type, array( 'post', 'page', 'wp_template' ), true ) ) {
		$quick_edit_form = array(
			'layout' => array( 'type' => 'panel' ),
			'fields' => array(
				'title',
				array(
					'id'     => 'featured_media',
					'layout' => array( 'type' => 'regular' ),
				),
				array(
					'id'       => 'status',
					'label'    => __( 'Status & Visibility', 'spacepress-admin' ),
					'children' => array( 'status', 'password' ),
				),
				'author',
				'date',
				'slug',
				'parent',
				'comment_status',
			),
		);
	}

	// Configure post type specific layouts.
	switch ( $post_type ) {
		case 'post':
			$default_view['fields'] = array( 'author', 'status', 'comment_count', 'category', 'post_tag', 'date' );
			$default_layouts        = array(
				'table' => array(
					'fields'       => array( 'author', 'status', 'comment_count', 'category', 'post_tag', 'date' ),
					'mediaField'   => 'featured_media',
					'groupByField' => null,
				),
				'grid'  => array(
					'fields'       => array(),
					'mediaField'   => 'featured_mixed',
					'groupByField' => 'year',
				),
				'list'  => array(
					'fields'       => array( 'author', 'status' ),
					'mediaField'   => 'featured_media',
					'groupByField' => null,
				),
			);
			break;

		case 'page':
			$default_view['type']   = 'list';
			$default_view['sort']   = array(
				'field'     => 'title',
				'direction' => 'asc',
			);
			$default_view['fields'] = array( 'status' );
			$default_layouts        = array(
				'table' => array(
					'fields' => array( 'status', 'date', 'author' ),
					'layout' => array(
						'styles' => array(
							'author' => array(
								'align' => 'start',
							),
						),
					),
				),
				'grid'  => array( 'fields' => array() ),
				'list'  => array( 'fields' => array( 'status' ) ),
			);
			break;

		case 'wp_template':
			$default_view['mediaField']       = 'content-preview';
			$default_view['descriptionField'] = 'description';
			$default_view['showMedia']        = false;
			$default_view['fields']           = array();
			$default_layouts                  = array(
				'table' => array( 'showMedia' => false ),
				'grid'  => array( 'showMedia' => true ),
				'list'  => array( 'showMedia' => false ),
			);
			break;

		case 'attachment':
			$default_view['type']       = 'grid';
			$default_view['mediaField'] = 'media_thumbnail';
			$default_view['fields']     = array();
			$default_view['showTitle']  = false;
			$default_layouts            = array(
				'list'  => array(
					'fields'    => array( 'author', 'date', 'media_dimensions', 'filesize' ),
					'showTitle' => true,
				),
				'grid'  => array(
					'fields'    => array(),
					'showTitle' => false,
				),
				'table' => array(
					'fields'    => array( 'author', 'date', 'media_dimensions', 'filesize' ),
					'showTitle' => true,
				),
			);
			break;
	}

	// The default view narrowed to one field value.
	$filtered = static fn ( $slug, $label, $field, $value ) => array(
		'slug'  => $slug,
		'label' => $label,
		'view'  => $default_view + array(
			'filters' => array(
				array(
					'field'    => $field,
					'operator' => 'is',
					'value'    => $value,
				),
			),
		),
	);
	$all_view = array(
		'slug'  => 'all',
		/* translators: Label for showing all posts regardless of status */
		'label' => __( 'All', 'spacepress-admin' ),
		'view'  => $default_view,
	);

	if ( 'attachment' === $post_type ) {
		$args['default_view']    = $default_view;
		$args['default_layouts'] = $default_layouts;
		$args['import_handler']  = plugin_dir_url( __DIR__ ) . 'build/packages/attachment-importer/index.js';

		$args['quick_edit_form'] = array(
			'layout' => array(
				'type' => 'panel',
			),
			'fields' => array_merge(
				array( 'date', 'filename', 'mime_type', 'filesize', 'media_dimensions', 'attached_to' ),
				array_map(
					static fn ( $id ) => array(
						'id'     => $id,
						'layout' => array(
							'type'          => 'regular',
							'labelPosition' => 'top',
						),
					),
					array( 'title', 'alt_text', 'caption', 'description' )
				)
			),
		);

		if ( ! isset( $args['views'] ) ) {
			$args['views'] = array(
				$all_view,
				$filtered( 'image', __( 'Images', 'spacepress-admin' ), 'media_type', 'image' ),
				$filtered( 'video', __( 'Videos', 'spacepress-admin' ), 'media_type', 'video' ),
				$filtered( 'audio', __( 'Audio', 'spacepress-admin' ), 'media_type', 'audio' ),
				$filtered( 'application', __( 'Files', 'spacepress-admin' ), 'media_type', 'application' ),
			);
		}
	} elseif ( 'wp_template' !== $post_type && true === $type->show_ui ) {
		// wp_template keeps its own settings below.
		if ( ! isset( $args['default_view'] ) ) {
			$args['default_view'] = $default_view;
		}
		if ( ! isset( $args['default_layouts'] ) ) {
			$args['default_layouts'] = $default_layouts;
		}
		if ( ! isset( $args['quick_edit_form'] ) ) {
			$args['quick_edit_form'] = $quick_edit_form;
		}
		if ( ! isset( $args['views'] ) ) {
			$args['views'] = array( $all_view );

			// Mapped from Gutenberg's STATUSES object at
			// packages/fields/src/fields/status/status-elements.tsx
			//
			// DataForm doesn't support custom statuses yet. This is something to solve
			// across SpacePress Admin and Gutenberg, so let's draw the same limits here.
			$allowed_status_slugs = array(
				'draft',
				'future',
				'pending',
				'private',
				'publish',
				'trash',
			);

			$statuses     = get_post_stati( array( 'internal' => false ), 'object' );
			$trash_status = get_post_status_object( 'trash' );
			if ( $trash_status ) {
				$statuses['trash'] = $trash_status;
			}
			$can_edit = null;
			foreach ( $statuses as $status ) {
				// Check permissions. This closely mirrors `check_read_permission` from
				// `WP_REST_Post_Statuses_Controller`, except only the relevant post type
				// is checked.
				$can_read_status = true;
				if ( ! $status->public && ( false === $status->internal || 'trash' === $status->name ) ) {
					$can_edit      ??= current_user_can( $type->cap->edit_posts );
					$can_read_status = $can_edit;
				}

				if (
					$can_read_status &&
					in_array( $status->name, $allowed_status_slugs, true ) &&
					( $status->show_in_admin_all_list || 'trash' === $status->name )
				) {
					$args['views'][] = $filtered( $status->name, $status->label, 'status', $status->name );
				}
			}
		}
	} elseif ( 'wp_template' === $post_type ) {
		$args['default_view']    = $default_view;
		$args['default_layouts'] = $default_layouts;
		$args['quick_edit_form'] = $quick_edit_form;
	} else {
		$args['default_view']    = array();
		$args['default_layouts'] = array();
		$args['quick_edit_form'] = array();
	}

	if ( 'post' === $post_type ) {
		$args['import_handler'] = plugin_dir_url( __DIR__ ) . 'build/packages/post-importer/index.js';
	}

	return $args;
}

/**
 * Enable show_ui for wp_template so that the templates route is available..
 *
 * @param array $args Post type arguments.
 * @return array Modified post type arguments.
 */
function sp_admin_enable_template_show_ui( $args ) {
	$args['show_ui'] = true;
	return $args;
}
add_filter( 'register_wp_template_post_type_args', 'sp_admin_enable_template_show_ui', 10, 1 );


/**
 * Add explicit support for the duplicate-post DataViews action for post types.
 * The action is not guaranteed to work with all post types, so it should be opt-in.
 */
function sp_admin_add_duplicate_post_support() {
	add_post_type_support( 'post', 'duplicate-post' );
	add_post_type_support( 'page', 'duplicate-post' );
}
add_action( 'init', 'sp_admin_add_duplicate_post_support' );

// The media list maps attached_to to parent. Our attachments controller also accepts mime_type.
add_action(
	'wp_entity_fields_api_init',
	static function () {
		wp_update_entity_fields(
			'spacepress-admin',
			'postType',
			'attachment',
			array(
				array(
					'id'            => 'attached_to',
					'enableSorting' => true,
				),
				array(
					'id'            => 'mime_type',
					'enableSorting' => true,
				),
			)
		);
	}
);

// The attachment editor offers neither duplicating nor trashing an attachment.
add_action(
	'wp_entity_actions_api_init',
	static function () {
		wp_unregister_entity_actions( 'postType', 'attachment', array( 'duplicate-post', 'move-to-trash' ) );
	},
	20
);
