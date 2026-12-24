<?php
/**
 * REST API: SpacePress_Admin_REST_Editor_Controller class
 *
 * @package SpacePressAdmin
 * @since 1.0.0
 */

/**
 * Core controller used to access editor settings and assets via the REST API.
 *
 * @since 1.0.0
 *
 * @see WP_REST_Controller
 */
class SpacePress_Admin_REST_Editor_Controller extends WP_REST_Controller {

	/**
	 * Constructor.
	 *
	 * @since 1.0.0
	 */
	public function __construct() {
		$this->namespace = 'wp/v2';
		$this->rest_base = 'editor';
	}

	/**
	 * Registers the routes for editor endpoints.
	 *
	 * @since 1.0.0
	 *
	 * @see register_rest_route()
	 */
	public function register_routes() {
		$post = array(
			'description' => __( 'The post to edit.', 'spacepress-admin' ),
			'type'        => 'integer',
			'minimum'     => 1,
		);
		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base . '/settings',
			array(
				array(
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => array( $this, 'get_settings' ),
					'permission_callback' => array( $this, 'editor_permissions_check' ),
					'args'                => array( 'post' => $post ),
				),
				'schema' => array( $this, 'get_settings_schema' ),
			)
		);

		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base . '/assets',
			array(
				array(
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => array( $this, 'get_assets' ),
					'permission_callback' => array( $this, 'editor_permissions_check' ),
					'args'                => array(
						'post'       => $post,
						'standalone' => array(
							'description' => __( 'Include the scripts and styles the dashboard boot module already loads, for an editor running outside the dashboard.', 'spacepress-admin' ),
							'type'        => 'boolean',
							'default'     => false,
						),
					),
				),
				'schema' => array( $this, 'get_assets_schema' ),
			)
		);
	}

	/**
	 * The editor's settings and assets describe the block editor an editor sees; nobody else needs them.
	 *
	 * @param WP_REST_Request $request Full details about the request.
	 * @return true|WP_Error True if the request has read access, WP_Error object otherwise.
	 */
	public function editor_permissions_check( $request ) {
		$can_edit = current_user_can( 'edit_posts' );
		if ( isset( $request['post'] ) ) {
			$post     = get_post( (int) $request['post'] );
			$can_edit = $post instanceof WP_Post && (
				( $can_edit && current_user_can( 'edit_post', $post->ID ) )
				|| \SpacePress\Wp\ContributorEditor::allowed( $post )
			);
		}
		if ( $can_edit ) {
			return true;
		}
		return new WP_Error(
			'rest_forbidden',
			__( 'Sorry, you are not allowed to load the editor.', 'spacepress-admin' ),
			array( 'status' => rest_authorization_required_code() )
		);
	}

	private function editor_context( $request ) {
		$context = array( 'name' => 'spacepress-admin' );
		if ( isset( $request['post'] ) ) {
			$context['post'] = get_post( (int) $request['post'] );
		}

		return new WP_Block_Editor_Context( $context );
	}

	/**
	 * Retrieves editor settings.
	 *
	 * @since 1.0.0
	 *
	 * @param WP_REST_Request $request Full details about the request.
	 * @return WP_REST_Response|WP_Error Response object on success, or WP_Error object on failure.
	 */
	public function get_settings( $request ) {
		$this->enter_block_editor_screen();

		// Get block editor settings.
		$block_editor_context = $this->editor_context( $request );
		$editor_settings      = get_block_editor_settings( array(), $block_editor_context );

		return rest_ensure_response( $editor_settings );
	}

	/**
	 * Enqueue the block editor's scripts, styles, inline block definitions, and component block
	 * adapters into the active WordPress asset registries. Shared between the REST endpoint and
	 * direct HTML rendering for editor routes.
	 *
	 * @param WP_Post|null $post Optional post being edited.
	 * @param bool         $in_admin_page Whether we are already rendering inside wp-admin (admin.php).
	 * @return array{adapters: string[]} Metadata needed by the direct HTML boot path.
	 */
	public function enqueue_editor_assets( ?WP_Post $post = null, bool $in_admin_page = false ): array {
		if ( ! $in_admin_page ) {
			$this->enter_block_editor_screen();
		} else {
			get_current_screen()?->is_block_editor( true );
		}

		// phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited
		$hook_suffix = 'spacepress-admin-editor';

		if ( ! $in_admin_page ) {
			// REST initializes the asset registries before there is an admin screen.
			// Register core's admin dependencies now, before plugins enqueue editor
			// assets such as SCF's alpha picker (which depends on Iris's Color global).
			foreach ( array( array( new WP_Scripts(), wp_scripts() ), array( new WP_Styles(), wp_styles() ) ) as list( $defaults, $registry ) ) {
				foreach ( $defaults->registered as $handle => $dependency ) {
					if ( ! isset( $registry->registered[ $handle ] ) ) {
						$registry->add( $handle, $dependency->src, $dependency->deps, $dependency->ver, $dependency->args );
						$registry->registered[ $handle ] = $dependency;
					}
				}
			}
		}

		// Remove unwanted scripts/styles.
		// The admin shell mounts CommandMenu. Core's second modal dismisses it on open.
		remove_action( 'admin_enqueue_scripts', 'wp_enqueue_command_palette_assets' );
		remove_action( 'admin_enqueue_scripts', 'gutenberg_enqueue_command_palette_assets', 9 );
		remove_action( 'admin_enqueue_scripts', 'gutenberg_enqueue_command_palette_assets' );
		remove_action( 'admin_enqueue_scripts', 'wp_auth_check_load' );
		remove_action( 'admin_print_scripts', 'print_emoji_detection_script' );
		remove_action( 'admin_print_styles', 'print_emoji_styles' );

		// SpacePress Admin renders its own schema-driven ContentFieldsPanel instead of classic
		// SCF metaboxes. When no ACF Gutenberg blocks are registered, skip SCF's Gutenberg form
		// enqueue so the editor doesn't drag in ~53 classic jQuery/Plupload/MediaElement/Iris scripts.
		if ( ! function_exists( 'acf_get_block_types' ) || empty( acf_get_block_types() ) ) {
			global $wp_filter;
			if ( isset( $wp_filter['enqueue_block_editor_assets'] ) ) {
				foreach ( $wp_filter['enqueue_block_editor_assets']->callbacks as $priority => $callbacks ) {
					foreach ( $callbacks as $cb ) {
						$fn = $cb['function'] ?? null;
						if ( is_array( $fn ) && is_object( $fn[0] ) && 'ACF_Form_Gutenberg' === get_class( $fn[0] ) && 'enqueue_block_editor_assets' === ( $fn[1] ?? '' ) ) {
							remove_action( 'enqueue_block_editor_assets', $fn, $priority );
						}
					}
				}
			}
		}

		// Pre-populate block categories so third-party blocks (MailPoet, WooCommerce Bookings, etc.)
		// find their custom categories already registered when their scripts call registerBlockType().
		// Without this, loadEditorAssets() executes block scripts before BlockEditorProvider mounts
		// and dispatches setCategories(), causing "registered with an invalid category" warnings.
		$context = array( 'name' => 'spacepress-admin' );
		if ( $post instanceof WP_Post ) {
			$context['post'] = $post;
		}
		$block_editor_context = new WP_Block_Editor_Context( $context );
		$block_categories     = get_block_categories( $block_editor_context );
		wp_add_inline_script(
			'wp-block-library',
			'wp.blocks.setCategories(' . wp_json_encode( $block_categories, JSON_HEX_TAG | JSON_UNESCAPED_SLASHES ) . ');',
			'before'
		);

		// Preload blocks - this creates inline scripts.
		$server_block_settings = get_block_editor_server_block_settings();
		wp_add_inline_script(
			'wp-block-library',
			'wp.blocks.unstable__bootstrapServerSideBlockDefinitions(' . wp_json_encode( $server_block_settings, JSON_HEX_TAG | JSON_UNESCAPED_SLASHES ) . ');',
			'before'
		);

		// Preload server-registered block bindings sources.
		$registered_sources = get_all_registered_block_bindings_sources();
		if ( ! empty( $registered_sources ) ) {
			$filtered_sources = array();
			foreach ( $registered_sources as $source ) {
				$filtered_sources[] = array(
					'name'        => $source->name,
					'label'       => $source->label,
					'usesContext' => $source->uses_context,
				);
			}
			$script = sprintf( 'for ( const source of %s ) { wp.blocks.registerBlockBindingsSource( source ); }', wp_json_encode( $filtered_sources, JSON_HEX_TAG | JSON_UNESCAPED_SLASHES ) );
			wp_add_inline_script(
				'wp-block-library',
				$script,
				'before'
			);
		}

		$load_blocks_scripts = 'wp.blockLibrary.registerCoreBlocks( wp.blockLibrary.__experimentalGetCoreBlocks().filter( ( block ) => block.name !== "core/freeform" ) );';
		wp_add_inline_script(
			'wp-block-library',
			$load_blocks_scripts,
			'after'
		);

		// Enqueue editor assets.
		wp_enqueue_script( 'wp-format-library' );
		wp_enqueue_script( 'wp-block-library' );
		wp_enqueue_style( 'wp-editor' );
		// WordPress ships the save panel's styles but doesn't register them.
		if ( ! wp_style_is( 'wp-core-data', 'registered' ) ) {
			$suffix = wp_scripts_get_suffix();
			wp_register_style( 'wp-core-data', "/wp-includes/css/dist/core-data/style$suffix.css", array( 'wp-components' ), false );
			wp_style_add_data( 'wp-core-data', 'rtl', 'replace' );
			wp_style_add_data( 'wp-core-data', 'suffix', $suffix );
		}
		wp_enqueue_style( 'wp-core-data' );
		wp_enqueue_style( 'wp-block-library' );
		// In combined block-style mode (PR #1000), WP does not auto-enqueue per-block editor styles;
		// wp-edit-blocks supplies css/dist/block-library/editor.min.css for editor UI controls
		// (icon library, Cover resize handle, Gallery dialog, etc.).
		wp_enqueue_style( 'wp-edit-blocks' );
		wp_enqueue_style( 'wp-format-library' );

		do_action( 'enqueue_block_editor_assets' ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound

		if ( ! $in_admin_page ) {
			// Never allow old admin styles as a dependency in REST asset responses.
			wp_deregister_style( 'common' );
			wp_deregister_style( 'forms' );

			// Trigger rendering hooks to capture all assets.
			ob_start();
			do_action( 'admin_enqueue_scripts', $hook_suffix ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound
			do_action( "admin_print_styles-{$hook_suffix}" ); // phpcs:ignore WordPress.NamingConventions.ValidHookName.UseUnderscores, WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound
			do_action( 'admin_print_styles' ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound
			do_action( "admin_print_scripts-{$hook_suffix}" ); // phpcs:ignore WordPress.NamingConventions.ValidHookName.UseUnderscores, WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound
			do_action( 'admin_print_scripts' ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound
			do_action( "admin_head-{$hook_suffix}" ); // phpcs:ignore WordPress.NamingConventions.ValidHookName.UseUnderscores, WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound
			do_action( 'admin_head' ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound
			do_action( 'admin_footer', '' ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound
			do_action( 'wp_print_footer_scripts' ); // phpcs:ignore WordPress.NamingConventions.ValidHookName.UseUnderscores,WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound
			do_action( "admin_print_footer_scripts-{$hook_suffix}" ); // phpcs:ignore WordPress.NamingConventions.ValidHookName.UseUnderscores, WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound
			do_action( 'admin_print_footer_scripts' ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound
			do_action( "admin_footer-{$hook_suffix}" ); // phpcs:ignore WordPress.NamingConventions.ValidHookName.UseUnderscores, WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound
			ob_get_clean();
		} else {
			do_action( 'admin_enqueue_scripts', $hook_suffix ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound
			wp_dequeue_style( 'common' );
			wp_dequeue_style( 'forms' );
			if ( ! function_exists( 'acf_get_block_types' ) || empty( acf_get_block_types() ) ) {
				wp_dequeue_style( 'acf-global' );
			}
		}

		// WooPayments block scripts access `window.wcpayAssets.url` at module init,
		// but don't declare `WCPAY_ASSETS` (which sets that global) as a dependency.
		// Add it explicitly so the global is available when block scripts execute.
		global $wp_scripts;
		if ( isset( $wp_scripts->registered['WCPAY_ASSETS'] ) ) {
			foreach ( $wp_scripts->registered as $handle => $script ) {
				if ( 0 === strpos( $handle, 'woocommerce-payments/' ) && ! in_array( 'WCPAY_ASSETS', $script->deps, true ) ) {
					$wp_scripts->registered[ $handle ]->deps[] = 'WCPAY_ASSETS';
				}
			}
		}

		$adapters = array();
		$modules  = wp_script_modules();
		foreach ( $modules->get_queue() as $id ) {
			if ( ! str_starts_with( $id, 'spacepress-block-editor-' ) ) {
				continue;
			}
			$module = $modules->get_registered( $id );
			if ( ! empty( $module['src'] ) ) {
				$adapters[] = $this->asset_url( $module['src'], $wp_scripts->base_url );
			}
		}

		return array( 'adapters' => $adapters );
	}

	/**
	 * Retrieves editor assets (scripts, styles, and inline content).
	 *
	 * @since 1.0.0
	 *
	 * @param WP_REST_Request $request Full details about the request.
	 * @return WP_REST_Response|WP_Error Response object on success, or WP_Error object on failure.
	 */
	public function get_assets( $request ) {
		$post = isset( $request['post'] ) ? get_post( (int) $request['post'] ) : null;
		$this->enqueue_editor_assets( $post instanceof WP_Post ? $post : null, false );

		// Process the captured assets.
		return rest_ensure_response( $this->process_assets( (bool) $request['standalone'] ) );
	}

	/**
	 * Process WordPress assets and return structured data.
	 *
	 * @since 1.0.0
	 *
	 * @param bool $standalone Whether the caller has no boot module, and needs its scripts and styles too.
	 * @return array Structured asset data.
	 */
	private function process_assets( $standalone = false ) {
		global $wp_scripts, $wp_styles;

		$styles_data    = array();
		$scripts_data   = array();
		$inline_styles  = array(
			'before' => array(),
			'after'  => array(),
		);
		$inline_scripts = array(
			'before' => array(),
			'after'  => array(),
		);

		// Get boot module dependencies to exclude from preloading.
		$boot_dependencies = sp_admin_boot_asset()['dependencies'] ?? array();

		// Get all dependencies that should be excluded (boot dependencies + their deep dependencies).
		$excluded_scripts = $standalone ? array() : array_flip( $this->get_all_dependencies( $boot_dependencies, $wp_scripts ) );
		$excluded_styles  = $standalone ? array() : array_flip( $this->get_all_dependencies( array( 'wp-components', 'wp-commands', 'dashicons' ), $wp_styles ) );

		// Process styles - include all dependencies of queued styles.
		foreach ( $this->get_all_dependencies( $wp_styles->queue, $wp_styles ) as $handle ) {
			if ( isset( $excluded_styles[ $handle ] ) ) {
				continue;
			}

			if ( isset( $wp_styles->registered[ $handle ] ) ) {
				$style                  = $wp_styles->registered[ $handle ];
				$styles_data[ $handle ] = $this->asset_source( $wp_styles, $handle ) + array(
					'deps'  => $style->deps,
					'media' => $style->args,
				);

				$inline_style = $wp_styles->get_data( $handle, 'after' );
				if ( ! empty( $inline_style ) ) {
					$inline_styles['after'][ $handle ] = $inline_style;
				}
				$inline_style = $wp_styles->get_data( $handle, 'before' );
				if ( ! empty( $inline_style ) ) {
					$inline_styles['before'][ $handle ] = $inline_style;
				}
			}
		}

		// Process scripts - include all dependencies of queued scripts.
		foreach ( $this->get_all_dependencies( $wp_scripts->queue, $wp_scripts ) as $handle ) {
			// Skip scripts that are already loaded by the boot module.
			if ( isset( $excluded_scripts[ $handle ] ) ) {
				continue;
			}

			if ( isset( $wp_scripts->registered[ $handle ] ) ) {
				$script                  = $wp_scripts->registered[ $handle ];
				$scripts_data[ $handle ] = $this->asset_source( $wp_scripts, $handle ) + array(
					'deps'      => $script->deps,
					'in_footer' => isset( $script->extra['group'] ) && 1 === $script->extra['group'],
				);

				// Get inline scripts using proper WordPress methods.
				$before_script = $wp_scripts->get_inline_script_data( $handle, 'before' );
				$after_script  = $wp_scripts->get_inline_script_data( $handle, 'after' );

				// Get extra script data (localized data).
				$extra_script = $wp_scripts->print_extra_script( $handle, false );

				// Store before scripts (includes extra/localized data).
				$before_content = '';
				if ( ! empty( $before_script ) ) {
					$before_content .= $before_script . "\n";
				}
				if ( ! empty( $extra_script ) ) {
					$before_content .= $extra_script . "\n";
				}

				if ( ! empty( $before_content ) ) {
					$inline_scripts['before'][ $handle ] = trim( $before_content );
				}

				// Store after scripts separately.
				if ( ! empty( $after_script ) ) {
					$inline_scripts['after'][ $handle ] = trim( $after_script );
				}
			}
		}

		// Component block adapters are self-contained ES modules. WordPress keeps
		// these in a different queue from WP_Scripts. Load them before Gutenberg
		// parses the saved block so its save function can validate the markup.
		$modules = wp_script_modules();
		foreach ( $modules->get_queue() as $id ) {
			if ( ! str_starts_with( $id, 'spacepress-block-editor-' ) ) {
				continue;
			}
			$module = $modules->get_registered( $id );
			if ( ! empty( $module['src'] ) ) {
				$scripts_data[ $id ] = array(
					'src'  => $this->asset_url( $module['src'], $wp_scripts->base_url ),
					'type' => 'module',
				);
			}
		}

		return array(
			'scripts'        => $scripts_data,
			'styles'         => $styles_data,
			'inline_scripts' => $inline_scripts,
			'inline_styles'  => $inline_styles,
		);
	}

	/** Core resolves versions, URL filters and the replacement RTL stylesheet before the editor loads them. */
	private function asset_source( $registry, $handle ) {
		$url = $registry->get_src( $handle );
		if ( '' !== $url && $registry instanceof WP_Styles && 'replace' === $registry->get_data( $handle, 'rtl' ) ) {
			$url = $registry->get_rtl_src( $handle ) ?? $url;
		}
		return array(
			'src'     => esc_url_raw( $url ),
			'version' => null,
		);
	}

	/** Resolve registered relative paths against WordPress's installation URL. */
	private function asset_url( $src, $base_url ) {
		if ( ! $src ) {
			return '';
		}
		if ( preg_match( '|^(https?:)?//|', $src ) ) {
			return $src;
		}
		return rtrim( $base_url, '/' ) . '/' . ltrim( $src, '/' );
	}

	/**
	 * The registered handles and all their dependencies, each handle before its own dependencies,
	 * in first-visit order (works for both scripts and styles).
	 *
	 * @since 1.0.0
	 *
	 * @param array|string    $handles   The handles to get dependencies for.
	 * @param WP_Dependencies $wp_assets The WordPress dependencies object.
	 * @param array           $seen      Handles already visited, keyed by handle.
	 * @return string[] Array of all dependencies.
	 */
	private function get_all_dependencies( $handles, $wp_assets, &$seen = array() ) {
		$all_deps = array();
		foreach ( (array) $handles as $handle ) {
			if ( isset( $seen[ $handle ] ) || ! isset( $wp_assets->registered[ $handle ] ) ) {
				continue;
			}
			$seen[ $handle ] = true;
			$all_deps[]      = $handle;
			array_push( $all_deps, ...$this->get_all_dependencies( $wp_assets->registered[ $handle ]->deps, $wp_assets, $seen ) );
		}
		return $all_deps;
	}

	/**
	 * Load the WordPress admin environment, as wp-admin initializes it, and make the current
	 * screen a block editor screen.
	 *
	 * @since 1.0.0
	 */
	private function enter_block_editor_screen() {
		require_once ABSPATH . 'wp-admin/includes/admin.php';
		set_current_screen();
		get_current_screen()?->is_block_editor( true );
	}

	/**
	 * Retrieves the editor settings schema, conforming to JSON Schema.
	 *
	 * @since 1.0.0
	 *
	 * @return array Item schema data.
	 */
	public function get_settings_schema() {
		$schema = array(
			'$schema'    => 'http://json-schema.org/draft-04/schema#',
			'title'      => 'editor-settings',
			'type'       => 'object',
			'properties' => array(
				'alignWide'            => array(
					'description' => __( 'Whether theme supports wide alignment.', 'spacepress-admin' ),
					'type'        => 'boolean',
					'readonly'    => true,
				),
				'availableTemplates'   => array(
					'description' => __( 'Available templates for the editor.', 'spacepress-admin' ),
					'type'        => 'object',
					'readonly'    => true,
				),
				'allowedBlockTypes'    => array(
					'description' => __( 'Allowed block types in the editor.', 'spacepress-admin' ),
					'type'        => array( 'boolean', 'array' ),
					'readonly'    => true,
				),
				'disallowedBlockTypes' => array(
					'description' => __( 'Disallowed block types in the editor.', 'spacepress-admin' ),
					'type'        => 'array',
					'readonly'    => true,
				),
				'blockCategories'      => array(
					'description' => __( 'Available block categories.', 'spacepress-admin' ),
					'type'        => 'array',
					'readonly'    => true,
				),
				'hasFixedToolbar'      => array(
					'description' => __( 'Whether the editor has a fixed toolbar.', 'spacepress-admin' ),
					'type'        => 'boolean',
					'readonly'    => true,
				),
				'hasReducedUI'         => array(
					'description' => __( 'Whether the editor has reduced UI.', 'spacepress-admin' ),
					'type'        => 'boolean',
					'readonly'    => true,
				),
			),
		);

		return $this->add_additional_fields_schema( $schema );
	}

	/**
	 * Retrieves the editor assets schema, conforming to JSON Schema.
	 *
	 * @since 1.0.0
	 *
	 * @return array Item schema data.
	 */
	public function get_assets_schema() {
		$schema = array(
			'$schema'    => 'http://json-schema.org/draft-04/schema#',
			'title'      => 'editor-assets',
			'type'       => 'object',
			'properties' => array(
				'scripts'        => array(
					'description' => __( 'Editor scripts data.', 'spacepress-admin' ),
					'type'        => 'object',
					'readonly'    => true,
				),
				'styles'         => array(
					'description' => __( 'Editor styles data.', 'spacepress-admin' ),
					'type'        => 'object',
					'readonly'    => true,
				),
				'inline_scripts' => array(
					'description' => __( 'Inline scripts for editor assets.', 'spacepress-admin' ),
					'type'        => 'object',
					'readonly'    => true,
				),
				'inline_styles'  => array(
					'description' => __( 'Inline styles for editor assets.', 'spacepress-admin' ),
					'type'        => 'object',
					'readonly'    => true,
				),
			),
		);

		return $this->add_additional_fields_schema( $schema );
	}
}
