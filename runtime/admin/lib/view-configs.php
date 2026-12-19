<?php
/**
 * View configurations for core WordPress entities: users and taxonomies.
 *
 * From the upstream bootstrap (upstream-metadata/next-admin.php), names normalized; the admin page
 * and the user and term routes read them through the view-config route.
 *
 * @package SpacePress_Admin
 */

/**
 * Configure layout views for core WordPress entities.
 */
add_filter(
	'sp_admin_entity_view_config_root_user',
	function ( $config ) { // phpcs:ignore Generic.CodeAnalysis.UnusedFunctionParameter.Found
		// A tab listing the users whose field has a value.
		$tab   = static fn ( $slug, $label, $field, $value ) => array(
			'slug'    => $slug,
			'label'   => $label,
			'filters' => array(
				array(
					'field'    => $field,
					'operator' => 'is',
					'value'    => $value,
				),
			),
		);
		$roles = array(
			'administrator' => __( 'Administrator', 'spacepress-admin' ),
			'editor'        => __( 'Editor', 'spacepress-admin' ),
			'author'        => __( 'Author', 'spacepress-admin' ),
			'contributor'   => __( 'Contributor', 'spacepress-admin' ),
			'subscriber'    => __( 'Subscriber', 'spacepress-admin' ),
		);
		// Return complete configuration object for users.
		return array(
			'labels'          => array(
				'title'            => __( 'Users', 'spacepress-admin' ),
				'description'      => __( 'Manage user accounts and permissions', 'spacepress-admin' ),
				'add_button_label' => __( 'Add New User', 'spacepress-admin' ),
			),
			'default_view'    => array(
				'type'       => 'table',
				'search'     => '',
				'filters'    => array(),
				'perPage'    => 20,
				'mediaField' => 'avatar',
				'titleField' => 'username',
				'fields'     => array(
					'account',
					'email',
					'roles',
					'posts',
				),
				'showLevels' => false,
				'showMedia'  => true,
			),
			'default_layouts' => array(
				'table' => array(
					'primaryField' => 'username',
					'density'      => 'comfortable',
				),
			),
			'quick_edit_form' => array(
				'layout' => array( 'type' => 'panel' ),
				'fields' => array(
					'username',
					'first_name',
					'last_name',
					'nickname',
					'email',
					'url',
					'bio',
					'roles',
				),
			),
			'add_form'        => array(
				'layout' => array(
					'type'          => 'card',
					'labelPosition' => 'top',
					'isCollapsible' => false,
				),
				'fields' => array(
					array(
						'id'       => 'user_info',
						'label'    => __( 'User details', 'spacepress-admin' ),
						'children' => array(
							array(
								'id'       => 'user_email',
								'children' => array( 'username', 'email' ),
							),
							array(
								'id'       => 'user_names',
								'children' => array( 'first_name', 'last_name' ),
							),
							'url',
							'password',
							'confirm_password',
							'roles',
						),
					),
				),
			),
			'edit_form'       => array(
				'layout' => array(
					'type'          => 'card',
					'labelPosition' => 'top',
					'isCollapsible' => false,
				),
				'fields' => array(
					array(
						'id'       => 'user_info',
						'label'    => __( 'User details', 'spacepress-admin' ),
						'children' => array(
							'avatar',
							'account',
							'username',
							array(
								'id'       => 'user_names',
								'children' => array( 'first_name', 'last_name' ),
							),
							array(
								'id'       => 'user_nicknames',
								'children' => array( 'nickname', 'display_name' ),
							),
							array(
								'id'       => 'contact_info',
								'children' => array( 'email', 'url' ),
							),
							'roles',
							'bio',
						),
					),
					array(
						'id'       => 'admin_preferences',
						'label'    => __( 'Admin', 'spacepress-admin' ),
						'children' => \SpacePress\Wp\Runtime::managed()
							? array()
							: array( 'sp_admin_developer_mode' ),
					),
				),
			),
			'actions'         => array( 'quick_edit', 'full_edit', 'delete', 'update_role', 'account' ),
			// App users and Space members share wp_users; the first tabs keep them apart.
			'tabs'            => array_merge(
				array(
					array(
						'slug'    => 'all',
						'label'   => __( 'All', 'spacepress-admin' ),
						'filters' => array(),
					),
				),
				sp_admin_has_members() ? array(
					$tab( 'app', __( 'App users', 'spacepress-admin' ), 'account', 'app' ),
					$tab( 'members', __( 'Space members', 'spacepress-admin' ), 'account', 'member' ),
				) : array(),
				array_map(
					static fn ( $role, $label ) => $tab( $role, $label, 'roles', $role ),
					array_keys( $roles ),
					$roles
				)
			),
		);
	}
);

/**
 * The view configuration for a taxonomy's terms.
 *
 * @param array  $config View configuration.
 * @param string $kind   Entity kind (`taxonomy`).
 * @param string $name   Taxonomy slug.
 * @return array
 */
function sp_admin_taxonomy_view_config( $config, $kind, $name ) { // phpcs:ignore Generic.CodeAnalysis.UnusedFunctionParameter.FoundAfterLastUsed
	$taxonomy_object = get_taxonomy( $name );

	if ( ! $taxonomy_object ) {
		return $config;
	}

	$form = array(
		'layout' => array(
			'type' => 'card',
		),
		'fields' => array(
			array(
				'id'       => 'term_details',
				'layout'   => array(
					'type' => 'card',
				),
				/* translators: %s: Taxonomy singular name. */
				'label'    => sprintf( __( '%s details', 'spacepress-admin' ), $taxonomy_object->labels->singular_name ?? $name ),
				'children' => array( 'name', 'description', 'parent' ),
			),
			array(
				'id'       => 'additional_options',
				'layout'   => array(
					'type' => 'card',
				),
				'label'    => __( 'Additional options', 'spacepress-admin' ),
				'children' => array( 'slug' ),
			),
		),
	);

	return array(
		'default_view'    => array(
			'type'             => 'table',
			'filters'          => array(),
			'perPage'          => 20,
			'sort'             => array(
				'field'     => 'slug',
				'direction' => 'asc',
			),
			'fields'           => array( 'slug', 'count' ),
			'titleField'       => 'name',
			'descriptionField' => 'description',
			'showDescription'  => true,
			'showLevels'       => ! empty( $taxonomy_object->hierarchical ),
		),
		'default_layouts' => array(
			'table' => array(
				'primaryField' => 'name',
				'density'      => 'comfortable',
			),
		),
		'quick_edit_form' => array(
			'layout' => array( 'type' => 'regular' ),
			'fields' => array( 'name', 'description', 'slug' ),
		),
		'edit_form'       => $form,
		'add_form'        => $form,
		'actions'         => array( 'quick_edit', 'full_edit', 'delete' ),
		'tabs'            => array(),
	);
}

/**
 * Register the taxonomy view config when a taxonomy is created. WordPress keeps one copy of a
 * named callback, so registering a taxonomy again adds nothing.
 *
 * @param string $taxonomy Newly registered taxonomy slug.
 */
function sp_admin_register_taxonomy_view_config( $taxonomy ) {
	add_filter( "sp_admin_entity_view_config_taxonomy_{$taxonomy}", 'sp_admin_taxonomy_view_config', 10, 3 );
}
add_action( 'registered_taxonomy', 'sp_admin_register_taxonomy_view_config' );
