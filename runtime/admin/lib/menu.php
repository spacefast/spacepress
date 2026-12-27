<?php
/**
 * SpacePress navigation. Data endpoints remain the authority.
 *
 * Promotes collections flat to top-level Content, SQL tables to Data, commerce kinds to Commerce,
 * globals to Site (hidden when none exist), and hides unused surfaces.
 *
 * @package SpacePress_Admin
 */

/**
 * Readable collections & tables for the current viewer.
 *
 * @return string[]
 */
function sp_admin_navigation( ?array $destinations = null ) {
	$destinations ??= \SpacePress\Wp\Editing::describe()['destinations'];
	return array_column( array_filter( $destinations, static fn ( $entry ) => 'collection' === $entry['kind'] ), 'id' );
}

/** Readable globals for the current viewer, with local presentation metadata. */
function sp_admin_readable_globals( ?array $destinations = null ) {
	$destinations ??= \SpacePress\Wp\Editing::describe()['destinations'];
	$globals        = \SpacePress\Wp\Runtime::plugin()->schema->globals();
	$readable       = array();
	foreach ( $destinations as $entry ) {
		if ( 'global' === $entry['kind'] ) {
			$readable[ $entry['id'] ] = $globals[ $entry['id'] ];
		}
	}
	return $readable;
}

/**
 * Whether Media should appear in the Content section.
 *
 * Shown if the app has any post-backed collection, any media/mediaList field, any WP pages,
 * or any uploaded attachment.
 *
 * @return bool
 */
function sp_admin_media_relevant() {
	$plugin    = \SpacePress\Wp\Runtime::plugin();
	$has_media = static function ( $fields ) {
		foreach ( (array) $fields as $field ) {
			if ( in_array( $field['type'] ?? '', array( 'media', 'mediaList' ), true ) ) {
				return true;
			}
		}
		return false;
	};
	foreach ( $plugin->schema->collections() as $collection ) {
		if ( isset( $collection['wp']['postType'] ) || $has_media( $collection['columns'] ?? array() ) ) {
			return true;
		}
	}
	foreach ( $plugin->schema->globals() as $global ) {
		if ( $has_media( $global['fields'] ?? array() ) ) {
			return true;
		}
	}
	if ( sp_admin_pages_relevant() ) {
		return true;
	}
	$counts = wp_count_posts( 'attachment' );
	return is_object( $counts ) && ! empty( $counts->inherit );
}

add_action(
	'sp_admin_init',
	static function () {
		$plugin       = \SpacePress\Wp\Runtime::plugin();
		$content_pos  = 100;
		$commerce_pos = 300;
		$data_pos     = 400;

		$destinations = \SpacePress\Wp\Editing::describe()['destinations'];
		foreach ( sp_admin_navigation( $destinations ) as $name ) {
			$collection  = $plugin->schema->collection( $name );
			$ui          = is_array( $collection['ui'] ?? null ) ? $collection['ui'] : array();
			$is_commerce = ! empty( $collection['commerce'] );
			$is_post     = isset( $collection['wp']['postType'] );

			$default_icon = null;
			if ( $is_commerce ) {
				$default_section = 'commerce';
				$default_icon    = 'order' === $collection['commerce'] ? 'box' : 'store';
				$pos             = $commerce_pos++;
			} elseif ( $is_post ) {
				$default_section = 'content';
				$pos             = $content_pos++;
			} else {
				$default_section = 'data';
				$pos             = $data_pos++;
			}

			$section = ! empty( $ui['group'] ) ? (string) $ui['group'] : $default_section;

			sp_admin_register_menu_item(
				'collection-' . $name,
				array(
					'to'       => '/collections/' . rawurlencode( $name ),
					'label'    => $collection['label'] ?? $name,
					'icon'     => $ui['icon'] ?? $default_icon,
					'section'  => $section,
					'position' => $pos,
				)
			);
		}

		if ( in_array( 'media', array_column( $destinations, 'kind' ), true ) ) {
			sp_admin_register_menu_item(
				'media',
				array(
					'to'       => '/media',
					'label'    => __( 'Media', 'spacepress-admin' ),
					'icon'     => 'image',
					'section'  => 'content',
					'position' => 250,
				)
			);
		}

		if ( sp_admin_comments_relevant() && current_user_can( 'moderate_comments' ) ) {
			sp_admin_register_menu_item(
				'comments',
				array(
					'to'       => sp_admin_get_menu_to_from_slug( 'edit-comments.php' ),
					'label'    => __( 'Comments', 'spacepress-admin' ),
					'icon'     => 'comment',
					'section'  => 'content',
					'position' => 260,
				)
			);
		}

		// Globals: hide when none exist; promote directly into Site when 1–3, or group as dropdown for 4+.
		$globals  = sp_admin_readable_globals( $destinations );
		$dropdown = count( $globals ) > 3;
		if ( $dropdown ) {
			sp_admin_register_menu_item(
				'globals',
				array(
					'label'       => __( 'Globals', 'spacepress-admin' ),
					'icon'        => 'globe',
					'parent_type' => 'dropdown',
					'section'     => 'site',
					'position'    => 510,
				)
			);
		}
		$g_pos = 510;
		foreach ( $globals as $name => $global ) {
			$ui   = is_array( $global['ui'] ?? null ) ? $global['ui'] : array();
			$item = array(
				'to'    => '/globals/' . rawurlencode( $name ),
				'label' => $global['label'] ?? $name,
				'icon'  => $ui['icon'] ?? null,
			);
			sp_admin_register_menu_item(
				'global-' . $name,
				$item + ( $dropdown
					? array( 'parent' => 'globals' )
					: array(
						'section'  => ! empty( $ui['group'] ) ? (string) $ui['group'] : 'site',
						'position' => $g_pos++,
					) )
			);
		}

		// Classic wp-admin on its own is only for self-hosted Developer Mode (never on SpaceFast/managed).
		if ( sp_admin_developer_mode() ) {
			sp_admin_register_menu_item(
				'classic',
				array(
					'to'       => admin_url(),
					'label'    => __( 'Classic admin', 'spacepress-admin' ),
					'icon'     => 'wordpress',
					'section'  => 'system',
					'position' => 990,
				)
			);
		}
	}
);

/**
 * Whether comments are part of this app: a collection takes them (`comments: true`),
 * or the site has comments to moderate anyway.
 *
 * @return bool
 */
function sp_admin_comments_relevant() {
	$schema = \SpacePress\Wp\Runtime::plugin()->schema;
	if ( $schema->has_comments() ) {
		return true;
	}
	if ( null === $schema->app() ) {
		return (int) wp_count_comments()->total_comments > 0;
	}
	// The installer comment is not a moderation queue. A real or pending comment always counts.
	$comments = get_comments(
		array(
			'status'                    => array( 'approve', 'hold', 'spam' ),
			'number'                    => 2,
			'orderby'                   => 'none',
			'update_comment_meta_cache' => false,
		)
	);
	if ( 1 !== count( $comments ) ) {
		return ! empty( $comments );
	}
	$first = $comments[0];
	return 1 !== (int) $first->comment_ID || 1 !== (int) $first->comment_post_ID || '1' !== $first->comment_approved
		|| 'wapuu@wordpress.example' !== $first->comment_author_email
		|| __( 'A WordPress Commenter' ) !== $first->comment_author;
}

/**
 * Jetpack registers its own pages before admin_init, including entries outside its
 * main menu. Keep the services running while Spacefast owns their navigation.
 *
 * @param string $slug Classic menu slug or admin bar node ID.
 */
function sp_admin_hosted_jetpack_item( string $slug ): bool {
	return sp_admin_spacefast_hosted() && (
		'jetpack' === $slug || 'my-jetpack' === $slug || str_starts_with( $slug, 'jetpack-' )
		|| ( defined( 'JETPACK__VERSION' ) && 'stats' === $slug )
	);
}

/**
 * Register submenu entries from a classic wp-admin parent menu under a SpacePress Admin menu id,
 * each opening framed at `/classic/<slug>`.
 *
 * @param string      $id     Target SpacePress Admin menu id.
 * @param string|null $label  Optional dropdown label (null to append into an existing parent).
 * @param string|null $icon   Optional icon.
 * @param string      $parent wp-admin parent file.
 * @param array       $skip   Parent-menu slugs SpacePress Admin shows natively or hides.
 */
function sp_admin_register_classic_children( $id, $label, $icon, $parent, $skip = array() ) {
	$children = array_filter(
		sp_admin_visible_classic_submenu( $parent, $skip ),
		static fn ( $item ) => ! empty( $item[2] ) && ! str_starts_with( $item[2], 'spacepress-screen-' )
	);
	if ( array() === $children ) {
		return;
	}
	if ( null !== $label ) {
		sp_admin_register_menu_item(
			$id,
			array(
				'label'       => $label,
				'icon'        => $icon,
				'parent_type' => 'dropdown',
			)
		);
	}
	foreach ( $children as $item ) {
		sp_admin_register_menu_item(
			$id . '-' . sanitize_key( $item[2] ),
			array(
				'to'     => sp_admin_get_menu_to_from_slug( $item[2], $parent ),
				'label'  => sp_admin_classic_menu_label( $item[0] ),
				'parent' => $id,
			)
		);
	}
}

/**
 * The entries of a classic wp-admin submenu this user may open, without the hidden ones.
 *
 * @param string $parent_file wp-admin parent file.
 * @param array  $skip        Slugs SpacePress Admin shows natively or hides.
 * @return array
 */
function sp_admin_visible_classic_submenu( $parent_file, $skip = array() ) {
	global $submenu;
	return array_filter(
		(array) ( $submenu[ $parent_file ] ?? array() ),
		static fn ( $item ) => ! empty( $item[0] )
			&& ( empty( $item[1] ) || current_user_can( $item[1] ) )
			&& ! in_array( $item[2], $skip, true ) && ! sp_admin_hosted_jetpack_item( (string) $item[2] )
	);
}

/**
 * A classic menu title as a plain label, without its count badges (`<span class="update-plugins">`).
 *
 * @param string $title Menu title HTML.
 */
function sp_admin_classic_menu_label( $title ): string {
	return trim( wp_strip_all_tags( preg_replace( '/<span.*/s', '', $title ) ) );
}

// SpacePress collections already have access-aware entries. Keep native WordPress types alongside them.
add_filter(
	'sp_admin_native_post_types',
	static fn ( $types ) => \SpacePress\Wp\Editing::native_types( \SpacePress\Wp\Runtime::plugin(), $types )
);

// Inside wp-admin, the classic menu lists SpacePress's post types and its globals page; SpacePress Admin
// has its own flat entries for both, so the copied plugin menu leaves them out.
add_filter(
	'sp_admin_classic_menu_items_exclude',
	static function ( $slugs ) {
		$plugin = \SpacePress\Wp\Runtime::plugin();
		foreach ( $plugin->schema->collections() as $collection ) {
			if ( isset( $collection['wp']['postType'] ) ) {
				$slugs[] = 'edit.php?post_type=' . $collection['wp']['postType'];
			}
		}
		$slugs[] = 'spacepress-' . $plugin->schema->name();
		// Native screens already have a permission-filtered destination. Do not copy
		// their classic wp-admin entry into Extensions or revive a hidden screen.
		foreach ( array_keys( sp_admin_screens() ) as $id ) {
			$slugs[] = sp_admin_screen_page( $id );
		}
		if ( sp_admin_spacefast_hosted() ) {
			// Gutenberg can register a second, experimental WordPress dashboard.
			$slugs[] = 'dashboard-wp-admin';
		}
		return $slugs;
	}
);
