<?php
/**
 * SpacePress Admin SPA
 *
 * This file serves as the entry point for the SpacePress Admin SPA.
 *
 * @package SpacePress_Admin
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

set_current_screen();

$sp_admin_is_embed = sp_admin_embed_request()['embed'];

// Do this action to populate the admin bar menu items when the full shell is rendered.
// Embedded frames show no sidebar or admin bar chrome, so skip admin bar construction there.
if ( ! $sp_admin_is_embed ) {
	global $wp_admin_bar;
	if ( ! $wp_admin_bar instanceof WP_Admin_Bar ) {
		require_once ABSPATH . WPINC . '/class-wp-admin-bar.php';
		$wp_admin_bar = new WP_Admin_Bar(); // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited
		// No add_menus(), like content-admin-api.php: it only adds WordPress.org help links.
		$wp_admin_bar->initialize();
	}
	do_action_ref_array( 'admin_bar_menu', array( &$wp_admin_bar ) );

	// Remove unwanted deprecated handler added by `WP_Admin_Bar::initialize`.
	remove_action( 'admin_head', 'wp_admin_bar_header' );
}

// Remove unwanted scripts and styles that were enqueued during `admin_init` and `admin_bar_menu`.
foreach ( wp_scripts()->queue as $script ) {
	wp_dequeue_script( $script );
}
foreach ( wp_styles()->queue as $style ) {
	wp_dequeue_style( $style );
}

// Run `sp_admin_init`.
do_action( 'sp_admin_init' );

// Enable the DataViews media modal and manual placement in Grid blocks. The Gutenberg plugin
// is optional here: fall back to the core WordPress version for cache busting.
wp_register_script( 'spacepress-admin-gutenberg-experiments', '', array(), defined( 'GUTENBERG_VERSION' ) ? GUTENBERG_VERSION : get_bloginfo( 'version' ), false );
wp_add_inline_script( 'spacepress-admin-gutenberg-experiments', 'window.__experimentalDataViewsMediaModal = true' );
wp_add_inline_script( 'spacepress-admin-gutenberg-experiments', 'window.__experimentalEnableGridInteractivity = true' );
wp_enqueue_script( 'spacepress-admin-gutenberg-experiments' );

// In the WordPress 7.2 block editor, the inspector resets a missing row count
// as fast as GridLayoutSync fills it in. Start manual placement with a row
// in the same edit. Core still grows the grid and owns explicit row counts.
// Limit this to the affected script build, including when a plugin replaces core.
if ( 'c6b6c0b1f8b4b5c4748c' === ( wp_scripts()->registered['wp-block-editor']->ver ?? null ) ) {
	wp_add_inline_script(
		'wp-block-editor',
		<<<'JS'
		wp.hooks.addFilter( 'editor.BlockEdit', 'spacepress-admin/manual-grid', ( BlockEdit ) => ( props ) => {
			if ( props.attributes.layout?.type !== 'grid' ) {
				return wp.element.createElement( BlockEdit, props );
			}
			const setAttributes = ( updates ) => {
				const layout = updates?.layout;
				if ( layout?.type === 'grid' && layout.isManualPlacement && layout.rowCount == null ) {
					updates = { ...updates, layout: { ...layout, rowCount: 1 } };
				}
				props.setAttributes( updates );
			};
			return wp.element.createElement( BlockEdit, { ...props, setAttributes } );
		}, 20 );
		JS
	);
}

// The boot module dependencies come from the committed module build.
$asset_file = sp_admin_boot_asset();

// This script serves two purposes:
// 1. It ensures all the globals that are made available to the modules are loaded.
// 2. It initializes the boot module as an inline script.
wp_register_script( 'spacepress-admin-prerequisites', '', $asset_file['dependencies'], $asset_file['version'], true );

// Inline JSON is printed inside <script> tags.
$sp_admin_json = static fn ( $value ) => wp_json_encode( $value, JSON_HEX_TAG | JSON_UNESCAPED_SLASHES );

// Share the filtered menu and boot context with the server-rendered home.
$sp_admin_routes       = sp_admin_get_admin_routes();
$sp_admin_init_modules = sp_admin_get_init_modules();
$sp_admin_widgets      = sp_admin_get_dashboard_widgets();
$sp_admin_menu         = sp_admin_get_admin_menu_items();
$sp_admin_context      = sp_admin_get_boot_context( $sp_admin_widgets );

// Pass data to script module via global variables.
wp_add_inline_script(
	'spacepress-admin-prerequisites',
	sprintf(
		'import( "@spacepress-admin/boot" ).then( mod => mod.init( %s, %s, %s, %s, %s ) );',
		$sp_admin_json( $sp_admin_routes ),
		$sp_admin_json( $sp_admin_menu ),
		$sp_admin_json( sp_admin_get_admin_meta_menu_items() ),
		$sp_admin_json( $sp_admin_init_modules ),
		$sp_admin_json( $sp_admin_context )
	)
);

/**
 * Context the page hands the app at boot. Plugins may add keys through the filter.
 *
 * @param array|null $widgets Registered dashboard widgets, when the caller already has them.
 * @return array
 */
function sp_admin_get_boot_context( $widgets = null ) {
	$embed   = sp_admin_embed_request();
	$plugin  = \SpacePress\Wp\Runtime::plugin();
	$context = apply_filters(
		'sp_admin_boot_context',
		array_merge(
			sp_admin_get_dashboard_context(),
			array(
				'logout_url'               => html_entity_decode( wp_logout_url() ),
				'dashboard_widget_types'   => $widgets ?? sp_admin_get_dashboard_widgets(),
				'dashboard_default_layout' => apply_filters( 'sp_admin_dashboard_widgets', array() ),
				'declarative_widgets'      => sp_admin_get_declarative_widgets(),
				'dashboards'               => sp_admin_get_dashboards(),
				'managed'                  => \SpacePress\Wp\Runtime::managed(),
				'sealed'                   => sp_admin_sealed(),
				'has_store'                => null !== $plugin->schema->commerce(),
				'has_app_data'             => null === $plugin->schema->app() || $plugin->schema->kinds() || $plugin->schema->globals(),
				'identity_active'          => class_exists( '\\SpacePress\\Identity\\Plugin' ),
				// Where this admin is mounted and where wp-admin is: a WordPress installed below the
				// origin root (`/blog/`) routes and frames correctly only if the app learns both here.
				'mount_url'                => sp_admin_url( '/' ),
				'admin_url'                => admin_url(),
				// `?embed=1[&theme=light|dark]`: framed by a host page, without the sidebar.
				'embed'                    => $embed['embed'],
				'theme'                    => $embed['theme'],
				// `?return=<relative-path>`: same-tab return link back to the live page.
				'return_path'              => sp_admin_return_path_request(),
				'inplace'                  => sp_admin_inplace_request(),
			)
		)
	);
	// A host can keep the admin embedded across redirects that drop the query.
	// Use the same values for the first paint and the client router.
	$context['embed'] = true === ( $context['embed'] ?? false );
	$context['theme'] = in_array( $context['theme'] ?? null, array( 'light', 'dark' ), true ) ? $context['theme'] : null;
	return $context;
}

// Transport comes from registered native types, independently of editor preferences.
$sp_admin_plugin   = \SpacePress\Wp\Runtime::plugin();
$sp_admin_native   = array();
$sp_admin_readable = sp_admin_navigation();
$sp_admin_viewer   = \SpacePress\Wp\CoreAccess::viewer();
$sp_admin_role     = $sp_admin_viewer->user['role'] ?? 'subscriber';
foreach ( $sp_admin_plugin->schema->collections() as $name => $collection ) {
	$type = isset( $collection['wp']['postType'] ) ? get_post_type_object( $collection['wp']['postType'] ) : null;
	if ( $type && $type->show_in_rest ) {
		$terms      = array();
		$rest_terms = true;
		foreach ( $collection['columns'] as $column => $def ) {
			if ( ! \SpacePress\Wp\PostMeta::terms( $def ) ) {
				continue;
			}
			$target   = $sp_admin_plugin->schema->collection( $def['references']['collection'] );
			$taxonomy = get_taxonomy( $target['wp']['taxonomy'] );
			if ( $taxonomy && $taxonomy->show_in_rest ) {
				$terms[ $column ] = $taxonomy->rest_base ?: $taxonomy->name; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
			} else {
				// Keep this collection on SpacePress's form/API: core REST cannot
				// represent every assignment, and terms are never post meta.
				$rest_terms = false;
				break;
			}
		}
		if ( ! $rest_terms ) {
			continue;
		}
		$sp_admin_native[ $name ] = array(
			'postType' => $type->name,
			'terms'    => $terms,
			'path'     => rest_get_route_for_post_type_items( $type->name ),
		);
	}
}
$sp_admin_initial_route = sp_admin_initial_route();

// Inline lightweight in-memory schema metadata (`kinds` + `globals`) only on routes that consume
// `@spacepress-admin/schema`, avoiding diagnostic DB queries and the initial schema() network hop.
$sp_admin_schema = null;
if ( null === $sp_admin_plugin->unavailable() && sp_admin_route_uses_schema( $sp_admin_initial_route['path'] ) ) {
	$sp_admin_schema = \SpacePress\Wp\Kinds::describe_admin( $sp_admin_plugin );
}
$sp_admin_bootstrap = array(
	'native'       => $sp_admin_native,
	'readable'     => $sp_admin_readable,
	'role'         => $sp_admin_role,
	'mount'        => sp_admin_url(),
	// The users collection in edit context omits every account the viewer cannot edit.
	'canEditUsers' => current_user_can( 'edit_users' ),
	// SpacePress's API (/wp-json/spacepress/v1): the admin's own reads and writes go through it, as every client's do.
	'api'          => \SpacePress\Wp\Facade::url(),
);
// The host supplies navigation. Its embedded dashboard only displays widgets.
if ( $sp_admin_context['embed'] ) {
	$sp_admin_document_title = '/' === $sp_admin_initial_route['path'] ? __( 'Widgets', 'spacepress-admin' ) : __( 'Content', 'spacepress-admin' );
} else {
	$sp_admin_host_title              = sp_admin_host_dashboard_title();
	$sp_admin_document_title          = $sp_admin_host_title ?? 'SpacePress Admin';
	$sp_admin_bootstrap              += sp_admin_home_data( $sp_admin_menu );
	$sp_admin_bootstrap['homeLabels'] = sp_admin_home_labels();
	$sp_admin_bootstrap['homeTitle']  = $sp_admin_host_title ?? 'SpacePress';
}
$sp_admin_bootstrap['documentTitle'] = $sp_admin_document_title;

$sp_admin_contributions = \SpacePress\Wp\CoreAccess::contributions( $sp_admin_plugin, $sp_admin_viewer );
if ( $sp_admin_contributions ) {
	$sp_admin_bootstrap['contributions'] = $sp_admin_contributions;
}
if ( null !== $sp_admin_schema ) {
	$sp_admin_bootstrap['schema'] = $sp_admin_schema;
}
wp_add_inline_script(
	'wp-api-fetch',
	'window.spAdmin = ' . $sp_admin_json( $sp_admin_bootstrap ) . ';',
	'after'
);

// Preload endpoints used by `getEntityRecord` (entity configs) and by the root route loader.
$sp_admin_preload_paths = array(
	// Config for the `postType` entity kind (fetched by Gutenberg `loadPostTypeEntities`).
	'/wp/v2/types?context=view',
	// Config for the `taxonomy` entity kind (fetched by Gutenberg `loadTaxonomyEntities`).
	'/wp/v2/taxonomies?context=view',
	// Config for the `root/site` entity (fetched by Gutenberg `loadSiteEntity`).
	array( '/wp/v2/settings', 'OPTIONS' ),
	array( '/wp/v2/settings', 'GET' ),
	// Current user object (loaded by the root route loader).
	'/wp/v2/users/me',
	// `baseURL` + `baseURLParams` of the `__unstableBase` entity (loaded by the root route loader).
	'/?_fields=' . implode(
		',',
		array(
			'description',
			'generate_animated_image_subsizes',
			'gmt_offset',
			'home',
			'image_max_bit_depth',
			'image_sizes',
			'image_size_threshold',
			'image_strip_meta',
			'name',
			'site_icon',
			'site_icon_url',
			'site_logo',
			'timezone_string',
			'url',
			'page_for_posts',
			'page_on_front',
			'show_on_front',
		)
	),
);

/**
 * Resolve the initial editor post when the admin opens directly on a post or native-collection
 * editor route, so scripts, styles, REST data, and initial component previews ship in the first HTML.
 */
$sp_admin_editor_post = null;
if ( preg_match( '#^/types/([^/]+)/edit/([1-9][0-9]*)$#', $sp_admin_initial_route['path'], $m ) ) {
	$candidate_type = rawurldecode( $m[1] );
	$candidate_id   = (int) $m[2];
	if ( 'attachment' !== $candidate_type ) {
		$candidate = get_post( $candidate_id );
		if ( $candidate instanceof WP_Post && $candidate->post_type === $candidate_type ) {
			$sp_admin_editor_post = $candidate;
		}
	}
} elseif ( preg_match( '#^/collections/([^/]+)/([1-9][0-9]*)$#', $sp_admin_initial_route['path'], $m ) ) {
	$candidate_collection = rawurldecode( $m[1] );
	$candidate_id         = (int) $m[2];
	if ( isset( $sp_admin_native[ $candidate_collection ] ) ) {
		$candidate = get_post( $candidate_id );
		if ( $candidate instanceof WP_Post && $candidate->post_type === $sp_admin_native[ $candidate_collection ]['postType'] ) {
			$sp_admin_editor_post = $candidate;
		}
	}
}
if ( $sp_admin_editor_post instanceof WP_Post ) {
	$sp_can_edit = ( current_user_can( 'edit_posts' ) && current_user_can( 'edit_post', $sp_admin_editor_post->ID ) )
		|| \SpacePress\Wp\ContributorEditor::allowed( $sp_admin_editor_post );
	if ( ! $sp_can_edit || ! post_type_supports( $sp_admin_editor_post->post_type, 'editor' ) ) {
		$sp_admin_editor_post = null;
	}
}

$sp_admin_preloaded_editor = null;
$sp_admin_block_previews   = array();
if ( $sp_admin_editor_post instanceof WP_Post ) {
	$ed_id        = $sp_admin_editor_post->ID;
	$ed_type      = $sp_admin_editor_post->post_type;
	$ed_rest_path = rest_get_route_for_post_type_items( $ed_type );
	$ed_scoped    = str_starts_with( $ed_type, 'sp_' ) ? $ed_id : 0;
	$ed_settings  = $ed_scoped ? '/wp/v2/editor/settings?post=' . $ed_scoped : '/wp/v2/editor/settings';
	$ed_is_doc    = 'attachment' !== $ed_type && ! str_starts_with( $ed_type, 'wp_' );

	$sp_admin_preload_paths[] = $ed_settings;
	$sp_admin_preload_paths[] = '/wp/v2/types/' . rawurlencode( $ed_type ) . '?context=edit';
	if ( is_string( $ed_rest_path ) && '' !== $ed_rest_path ) {
		$sp_admin_preload_paths[] = $ed_rest_path . '/' . $ed_id . '?context=edit' . ( $ed_is_doc ? '&_embed=author' : '' );
		$sp_admin_preload_paths[] = array( $ed_rest_path, 'OPTIONS' );
		if ( post_type_supports( $ed_type, 'revisions' ) ) {
			$sp_admin_preload_paths[] = $ed_rest_path . '/' . $ed_id . '/autosaves?context=edit';
		}
	}
	$sp_admin_preload_paths[] = '/wp/v2/themes?context=edit&status=active';
	$ed_stylesheet            = get_stylesheet();
	if ( is_string( $ed_stylesheet ) && '' !== $ed_stylesheet ) {
		$sp_admin_preload_paths[] = '/wp/v2/global-styles/themes/' . rawurlencode( $ed_stylesheet ) . '?context=view';
	}
	if ( class_exists( 'WP_Theme_JSON_Resolver' ) ) {
		$ed_gs_id = WP_Theme_JSON_Resolver::get_user_global_styles_post_id();
		if ( is_int( $ed_gs_id ) && $ed_gs_id > 0 ) {
			$sp_admin_preload_paths[] = array( '/wp/v2/global-styles/' . $ed_gs_id, 'OPTIONS' );
			$sp_admin_preload_paths[] = '/wp/v2/global-styles/' . $ed_gs_id . '?context=edit';
		}
	}
	if ( ! str_starts_with( $ed_type, 'wp_' ) ) {
		$sp_admin_preload_paths[] = '/spacepress-admin/v1/page-canvas/' . $ed_id;
	}
	$sp_admin_preload_paths[] = array( '/wp/v2/media', 'OPTIONS' );
	$sp_admin_preload_paths[] = array( '/wp/v2/pages', 'OPTIONS' );
	$sp_admin_preload_paths[] = '/wp/v2/block-patterns/categories';
	$sp_admin_preload_paths[] = '/wp/v2/taxonomies?context=edit';
	$sp_admin_preload_paths[] = '/wp/v2/view-config?kind=postType&name=' . rawurlencode( $ed_type ) . '&_fields=form';
	$sp_admin_preload_paths[] = '/wp/v2/entity-actions?kind=postType&name=' . rawurlencode( $ed_type );
	$sp_admin_preload_paths[] = '/wp/v2/entity-fields?kind=postType&name=' . rawurlencode( $ed_type );
	if ( post_type_supports( $ed_type, 'comments' ) || 'page' === $ed_type || 'post' === $ed_type ) {
		$sp_admin_preload_paths[] = '/wp/v2/comments?context=edit&post=' . $ed_id . '&type=note&status=all&per_page=100';
	}
}

$sp_admin_preload_data = array_reduce(
	$sp_admin_preload_paths,
	'rest_preload_api_request',
	array()
);

// Pre-render initial SpacePress dynamic component block previews in-process so blocks.js
// paints them synchronously on mount with zero /wp/v2/block-renderer/ HTTP round-trips.
if ( $sp_admin_editor_post instanceof WP_Post ) {
	$sp_stable_json = static function ( $value, bool $as_object = false ) use ( &$sp_stable_json ): string {
		if ( is_array( $value ) ) {
			if ( ! $as_object && array_is_list( $value ) ) {
				return '[' . implode( ',', array_map( static fn ( $item ) => $sp_stable_json( $item, false ), $value ) ) . ']';
			}
			ksort( $value, SORT_STRING );
			$pairs = array();
			foreach ( $value as $k => $v ) {
				$pairs[] = wp_json_encode( (string) $k, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . ':' . $sp_stable_json( $v, false );
			}
			return '{' . implode( ',', $pairs ) . '}';
		}
		return (string) wp_json_encode( $value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE );
	};
	$ed_specs       = \SpacePress\Content\Blocks::all() + \SpacePress\Wp\EditableTsx::blocks();
	$ed_shared_vals = array();
	$ed_post_key    = isset( $ed_rest_path ) && is_string( $ed_rest_path )
		? $ed_rest_path . '/' . $sp_admin_editor_post->ID . '?context=edit' . ( ! empty( $ed_is_doc ) ? '&_embed=author' : '' )
		: '';
	$ed_post_body   = $sp_admin_preload_data[ $ed_post_key ]['body'] ?? null;
	$ed_raw_content = is_string( $ed_post_body['content']['raw'] ?? null )
		? $ed_post_body['content']['raw']
		: $sp_admin_editor_post->post_content;
	if ( is_array( $ed_post_body ) && ! empty( $ed_post_body['tsxShared'] ) && is_array( $ed_post_body['tsxShared'] ) ) {
		foreach ( $ed_post_body['tsxShared'] as $rec ) {
			if ( is_array( $rec ) ) {
				foreach ( $rec as $rk => $rv ) {
					if ( str_starts_with( (string) $rk, 'c_' ) ) {
						$ed_shared_vals[ $rk ] = $rv;
					}
				}
			}
		}
	}
	if ( '' !== $ed_raw_content ) {
		$ed_walk = static function ( array $blocks ) use ( &$ed_walk, $ed_specs, $ed_shared_vals, $sp_admin_editor_post, &$sp_admin_block_previews, $sp_stable_json ): void {
			foreach ( $blocks as $block ) {
				$bname = $block['blockName'] ?? null;
				if ( is_string( $bname ) && isset( $ed_specs[ $bname ] ) && empty( $ed_specs[ $bname ]['reactIsland'] ) ) {
					$btype = WP_Block_Type_Registry::get_instance()->get_registered( $bname );
					if ( $btype instanceof WP_Block_Type ) {
						$battrs = is_array( $block['attrs'] ?? null ) ? $block['attrs'] : array();
						if ( ! empty( $ed_specs[ $bname ]['editableTsx'] ) && ! empty( $ed_shared_vals ) ) {
							$battrs = array_merge( $battrs, $ed_shared_vals );
						}
						$schema_attrs = is_array( $btype->attributes ) ? $btype->attributes : array();
						$filtered     = array();
						foreach ( $schema_attrs as $ak => $adef ) {
							if ( array_key_exists( $ak, $battrs ) ) {
								$filtered[ $ak ] = $battrs[ $ak ];
							} elseif ( is_array( $adef ) && array_key_exists( 'default', $adef ) ) {
								$filtered[ $ak ] = $adef['default'];
							}
						}
						$rendered = \SpacePress\Content\Blocks::render_marked_preview( $bname, $filtered, $sp_admin_editor_post->ID );
						if ( null !== $rendered ) {
							$key = $sp_stable_json( $filtered, true );
							$sp_admin_block_previews[ $bname ][ $key ][] = $rendered;
						}
					}
				}
				if ( ! empty( $block['innerBlocks'] ) && is_array( $block['innerBlocks'] ) ) {
					$ed_walk( $block['innerBlocks'] );
				}
			}
		};
		$ed_walk( parse_blocks( $ed_raw_content ) );
	}
}

// Keep preloaded OPTIONS capability answers reusable across repeated boot checks (e.g., loadSiteEntity + canUser).
$sp_admin_options_preload = $sp_admin_preload_data['OPTIONS'] ?? array();
wp_add_inline_script(
	'wp-api-fetch',
	sprintf(
		'(function(){const o=%s;if(Object.keys(o).length){const exp=Date.now()+15000;const norm=(p)=>{const s=p.startsWith("/")?p:"/"+p;return window.wp&&wp.url&&wp.url.normalizePath?wp.url.normalizePath(s):s.replace(/([?&])_locale=user(&|$)/,"$1").replace(/[?&]$/,"");};wp.apiFetch.use((opts,next)=>{if((opts.method||"GET")==="OPTIONS"&&Date.now()<exp&&typeof opts.path==="string"){const hit=o[norm(opts.path)];if(hit){return Promise.resolve(opts.parse===false?new Response(JSON.stringify(hit.body),{status:200,statusText:"OK",headers:hit.headers}):hit.body);}}return next(opts);});}wp.apiFetch.use( wp.apiFetch.createPreloadingMiddleware( %s ) );})();',
		$sp_admin_json( (object) $sp_admin_options_preload ),
		$sp_admin_json( $sp_admin_preload_data )
	),
	'after'
);

if ( ! empty( $sp_admin_block_previews ) ) {
	wp_add_inline_script(
		'wp-api-fetch',
		'window.spInitialBlockPreviews = ' . $sp_admin_json( $sp_admin_block_previews ) . ';',
		'after'
	);
}

// Directly enqueue editor scripts and styles into the HTML for editor routes so the browser
// downloads them in parallel with boot instead of waiting for /wp/v2/editor/assets + loadAssets().
if ( $sp_admin_editor_post instanceof WP_Post ) {
	$ed_controller             = new SpacePress_Admin_REST_Editor_Controller();
	$ed_meta                   = $ed_controller->enqueue_editor_assets( $sp_admin_editor_post, true );
	$sp_admin_preloaded_editor = array(
		'post'     => str_starts_with( $sp_admin_editor_post->post_type, 'sp_' ) ? $sp_admin_editor_post->ID : 0,
		'adapters' => $ed_meta['adapters'],
	);
	wp_add_inline_script(
		'wp-api-fetch',
		'window.spAdminPreloadedEditor = ' . $sp_admin_json( $sp_admin_preloaded_editor ) . ';',
		'after'
	);
}

// Build dependencies for the boot module.
$boot_dependencies = array(
	array(
		'import' => 'static',
		'id'     => '@spacepress-admin/boot',
	),
	// Core's block library imports the math renderer when editing rich text.
	array(
		'import' => 'dynamic',
		'id'     => '@wordpress/latex-to-mathml',
	),
);
if ( null !== $sp_admin_preloaded_editor ) {
	$boot_dependencies[] = array(
		'import' => 'static',
		'id'     => '@spacepress-admin/lazy-editor',
	);
	$boot_dependencies[] = array(
		'import' => 'static',
		'id'     => '@spacepress-admin/core-data-next',
	);
}

$sp_admin_matched_route = sp_admin_match_route( $sp_admin_routes, $sp_admin_initial_route['path'] );
$sp_admin_matched_path  = is_array( $sp_admin_matched_route ) ? ( $sp_admin_matched_route['path'] ?? null ) : null;

// Add all registered routes as dependencies, preloading only the active initial route statically.
// Other routes (including beforeLoad handlers) load lazily on navigation via router.tsx.
foreach ( $sp_admin_routes as $route ) {
	$is_initial_route = null !== $sp_admin_matched_path && ( $route['path'] ?? null ) === $sp_admin_matched_path;
	if ( isset( $route['route_module'] ) ) {
		$boot_dependencies[] = array(
			'import' => $is_initial_route ? 'static' : 'dynamic',
			'id'     => $route['route_module'],
		);
	}
	if ( isset( $route['content_module'] ) ) {
		$boot_dependencies[] = array(
			'import' => $is_initial_route ? 'static' : 'dynamic',
			'id'     => $route['content_module'],
		);
	}
}

// Native widgets are lazy script modules and need entries in the import map.
foreach ( $sp_admin_widgets as $widget ) {
	foreach ( array( 'render_module', 'widget_module' ) as $key ) {
		if ( ! empty( $widget[ $key ] ) ) {
			$boot_dependencies[] = array(
				'import' => 'dynamic',
				'id'     => $widget[ $key ],
			);
		}
	}
}

// Add all registered init modules as dependencies.
foreach ( $sp_admin_init_modules as $init_module ) {
	$boot_dependencies[] = array(
		'import' => 'static',
		'id'     => $init_module,
	);
}

// Add all field collection modules as dependencies.
foreach ( sp_admin_get_all_field_collections() as $collection ) {
	if ( isset( $collection['fields_module'] ) ) {
		$boot_dependencies[] = array(
			'import' => 'dynamic',
			'id'     => $collection['fields_module'],
		);
	}
}

// This just an empty script to ensure @spacepress-admin/boot is added to the import map.
wp_register_script_module(
	'spacepress-admin-boot',
	SP_ADMIN_PLUGIN_URL . 'routes.js',
	$boot_dependencies
);

// Enqueue styles for the WordPress libraries we're using.
wp_enqueue_style( 'wp-components' );
wp_enqueue_style( 'wp-commands' );
$sp_admin_render_home = ! $sp_admin_context['embed']
	&& '/' === $sp_admin_initial_route['path']
	&& 'spacepress-admin-dashboard' === ( $sp_admin_matched_route['content_module'] ?? null )
	&& ( empty( $sp_admin_context['overrideRoute'] ) || '/' === $sp_admin_context['overrideRoute'] )
	&& is_readable( SP_ADMIN_PLUGIN_DIR . 'build/home.php' )
	&& is_readable( SP_ADMIN_PLUGIN_DIR . 'build/home.css' );
if ( $sp_admin_render_home ) {
	$sp_admin_manifest = SP_ADMIN_PLUGIN_DIR . 'build/.manifest.json';
	$sp_admin_version  = is_readable( $sp_admin_manifest ) ? wp_json_file_decode( $sp_admin_manifest )->sources ?? SP_ADMIN_VERSION : SP_ADMIN_VERSION;
	wp_enqueue_style( 'spacepress-admin-home', SP_ADMIN_PLUGIN_URL . 'build/home.css', array(), $sp_admin_version );
}

// Enqueue the SpacePress Admin SPA itself.
wp_enqueue_script( 'spacepress-admin-prerequisites' );
wp_enqueue_script_module( 'spacepress-admin-boot' );

// Output the admin page.
?><!DOCTYPE html>
<html <?php language_attributes(); ?><?php echo $sp_admin_context['theme'] ? ' class="sp-admin-theme-' . esc_attr( $sp_admin_context['theme'] ) . '"' : ''; ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title><?php echo esc_html( $sp_admin_document_title ); ?></title>
	<style>
		/* SpacePress: the router starts view transitions on navigation; without the document's opt-in
		   the browser aborts each one with an error. */
		@media (prefers-reduced-motion: no-preference) {
			@view-transition {
				navigation: auto;
			}
		}

		html {
			/* Match the editor before the application stylesheet loads. */
			color-scheme: light dark;
			background: var(--sp-admin-background, light-dark(#fff, #141414));
			color: var(--sp-admin-foreground, light-dark(#141414, #fff));
			font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
			font-size: 13px;
			line-height: 1.4em;
		}

		body {
			margin: 0;
		}

		html.sp-admin-theme-dark { color-scheme: dark; }
		html.sp-admin-theme-light { color-scheme: light; }
	</style>
<?php

global $hook_suffix;

// phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited
$hook_suffix = 'spacepress-admin';

// BEGIN see wp-admin/admin-header.php.

print_admin_styles();
print_head_scripts();

/**
 * Fires in head section for a specific admin page.
 *
 * The dynamic portion of the hook name, `$hook_suffix`, refers to the hook suffix
 * for the admin page.
 *
 * @since 2.1.0
 */
do_action( "admin_head-{$hook_suffix}" ); // phpcs:ignore WordPress.NamingConventions.ValidHookName.UseUnderscores

/**
 * Fires in head section for all admin pages.
 *
 * @since 2.1.0
 */
do_action( 'admin_head' );

// END see wp-admin/admin-header.php.

?>
</head>
<body class="<?php echo esc_attr( apply_filters( 'sp_admin_body_class', 'spacepress-admin' . ( $sp_admin_context['embed'] ? ' is-embedded' : '' ) ) ); ?>">
	<div id="spacepress-admin-app" style="height: 100vh;box-sizing: border-box;">
		<?php
		if ( $sp_admin_render_home ) {
			sp_admin_render_home( $sp_admin_bootstrap, $sp_admin_context );
		}
		?>
	</div>
<?php

// BEGIN see wp-admin/admin-footer.php.

/**
 * Prints scripts or data before the default footer scripts.
 *
 * @since 1.2.0
 *
 * @param string $data The data to print.
 */
do_action( 'admin_footer', '' );

sp_admin_print_import_map();
print_footer_scripts();
wp_script_modules()->print_enqueued_script_modules();
wp_script_modules()->print_script_module_preloads();
wp_script_modules()->print_script_module_data();

/**
 * Prints scripts or data after the default footer scripts.
 *
 * The dynamic portion of the hook name, `$hook_suffix`,
 * refers to the global hook suffix of the current page.
 *
 * @since 2.8.0
 */
do_action( "admin_footer-{$hook_suffix}" ); // phpcs:ignore WordPress.NamingConventions.ValidHookName.UseUnderscores

// END see wp-admin/admin-footer.php.

?>
</body>
</html>
