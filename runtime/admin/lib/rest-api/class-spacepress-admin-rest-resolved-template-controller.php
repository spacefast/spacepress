<?php
/**
 * REST API: SpacePress_Admin_REST_Resolved_Template_Controller class
 *
 * Resolves a complete template and all its block dependencies (template parts,
 * navigation posts, menus, pages) in a single server-side round-trip.
 *
 * @package SpacePressAdmin
 * @since 1.0.0
 */

/**
 * Controller that returns all entities needed for canvas template resolution.
 *
 * Mirrors the client-side getTemplateId selector logic and preloadBlockContent
 * waterfall, performing all resolution server-side with zero network latency
 * between steps.
 *
 * @since 1.0.0
 *
 * @see WP_REST_Controller
 */
class SpacePress_Admin_REST_Resolved_Template_Controller extends WP_REST_Controller {

	/**
	 * Collected entity records keyed by "{kind}/{name}".
	 *
	 * @var array<string, array<string|int, array>>
	 */
	private $entities = array();

	/**
	 * Collected queries keyed by "{kind}/{name}".
	 *
	 * @var array<string, array<int, array>>
	 */
	private $queries = array();

	/**
	 * Query parameters for singular entity records, keyed by "{kind}/{name}" then entity ID.
	 *
	 * Used to finish resolution for getEntityRecord calls that include query
	 * parameters (e.g. { context: 'edit' }), preventing unnecessary re-fetches.
	 *
	 * @var array<string, array<string|int, array>>
	 */
	private $record_queries = array();

	/**
	 * Set of already-processed block dependency keys for deduplication.
	 *
	 * @var array<string, true>
	 */
	private $processed = array();

	/**
	 * Constructor.
	 *
	 * @since 1.0.0
	 */
	public function __construct() {
		$this->namespace = 'wp/v2';
		$this->rest_base = 'resolved-template';
	}

	/**
	 * Registers the route.
	 *
	 * @since 1.0.0
	 */
	public function register_routes() {
		register_rest_route(
			$this->namespace,
			'/' . $this->rest_base,
			array(
				array(
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => array( $this, 'get_item' ),
					'permission_callback' => array( $this, 'get_item_permissions_check' ),
					'args'                => array(
						'post_type' => array(
							'type'              => 'string',
							'sanitize_callback' => 'sanitize_text_field',
						),
						'post_id'   => array(
							'type'              => 'integer',
							'sanitize_callback' => 'absint',
						),
					),
				),
			)
		);
	}

	/**
	 * Permission check — matches canvas requirement.
	 *
	 * @since 1.0.0
	 *
	 * @param WP_REST_Request $request Full details about the request.
	 * @return true|WP_Error
	 */
	public function get_item_permissions_check( $request ) {
		if ( ! current_user_can( 'edit_posts' ) ) {
			return new WP_Error(
				'rest_forbidden',
				__( 'Sorry, you are not allowed to resolve templates.', 'spacepress-admin' ),
				array( 'status' => rest_authorization_required_code() )
			);
		}
		return true;
	}

	/**
	 * Resolves the template and all block dependencies.
	 *
	 * @since 1.0.0
	 *
	 * @param WP_REST_Request $request Full details about the request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function get_item( $request ) {
		// Must be a block theme.
		if ( ! wp_get_theme()->is_block_theme() ) {
			return new WP_Error(
				'rest_not_block_theme',
				__( 'The active theme is not a block theme.', 'spacepress-admin' ),
				array( 'status' => 400 )
			);
		}

		$post_type = $request->get_param( 'post_type' );
		$post_id   = $request->get_param( 'post_id' );

		// Collect site settings via internal dispatch.
		$this->collect_site_settings();

		// Resolve the template ID.
		$template_id = $this->resolve_template_id( $post_type, $post_id );

		if ( is_wp_error( $template_id ) ) {
			return $template_id;
		}

		// Collect all templates (the client always fetches per_page:-1).
		$this->collect_all_templates();

		// If we have a specific post, collect it.
		if ( $post_type && $post_id ) {
			$this->collect_post( $post_type, $post_id );
		}

		// Recursively collect the resolved template's block dependencies, from the copy
		// collect_all_templates() already holds when it has one.
		if ( $template_id ) {
			$this->collect_block_dependencies( $this->template_content( 'wp_template', $template_id ) );
		}

		return rest_ensure_response(
			array(
				'template_id' => $template_id,
				'entities'    => $this->build_entity_groups(),
			)
		);
	}

	/**
	 * Resolves the template ID, mirroring client-side getTemplateId selector.
	 *
	 * @param string|null $post_type Post type.
	 * @param int|null    $post_id   Post ID.
	 * @return string|null|WP_Error Template ID or null.
	 */
	private function resolve_template_id( $post_type, $post_id ) {
		$show_on_front  = get_option( 'show_on_front' );
		$page_on_front  = $this->normalize_page_id( get_option( 'page_on_front' ) );
		$page_for_posts = $this->normalize_page_id( get_option( 'page_for_posts' ) );

		// No params or front page → front page resolution.
		if (
			( ! $post_type && ! $post_id ) ||
			( 'page' === $post_type && $page_on_front && (string) $post_id === $page_on_front )
		) {
			$front_page_template = $this->template_id_for_slug( 'front-page' );
			if ( null !== $front_page_template ) {
				return $front_page_template;
			}

			// Fall back to page template for page_on_front.
			if ( $page_on_front && 'page' === $show_on_front ) {
				$post_type = 'page';
				$post_id   = (int) $page_on_front;
			} else {
				// Use default front-page template.
				return $this->get_default_template_id( 'front-page' );
			}
		}

		// Posts page.
		if ( 'page' === $post_type && $page_for_posts && (string) $post_id === $page_for_posts ) {
			return $this->get_default_template_id( 'home' );
		}

		// Specific post — check assigned template.
		$post = get_post( $post_id );
		if ( ! $post ) {
			return new WP_Error(
				'rest_post_not_found',
				__( 'Post not found.', 'spacepress-admin' ),
				array( 'status' => 404 )
			);
		}

		if ( ! empty( $post->page_template ) && 'default' !== $post->page_template ) {
			$assigned = $this->template_id_for_slug( $post->page_template );
			if ( null !== $assigned ) {
				return $assigned;
			}
		}

		// Default template for this post type.
		$slug = $this->get_template_slug( $post->post_type, $post->post_name );
		return $this->get_default_template_id( $slug );
	}

	/**
	 * The ID of the active theme's template with this slug. Database templates come before
	 * theme files, as get_block_templates() returns them.
	 *
	 * @param string $slug Template slug.
	 * @return string|null Template ID.
	 */
	private function template_id_for_slug( $slug ) {
		foreach ( get_block_templates( array( 'slug__in' => array( $slug ) ), 'wp_template' ) as $template ) {
			if ( $template->slug === $slug ) {
				return $template->id;
			}
		}
		return null;
	}

	/**
	 * Gets the default template ID for a given slug via internal REST dispatch.
	 *
	 * Uses the /wp/v2/templates/lookup endpoint which handles the full
	 * template hierarchy fallback, matching the client-side getDefaultTemplateId.
	 *
	 * @param string $slug Template slug.
	 * @return string|null Template ID.
	 */
	private function get_default_template_id( $slug ) {
		$request = new WP_REST_Request( 'GET', '/wp/v2/templates/lookup' );
		$request->set_param( 'slug', $slug );
		$response = rest_do_request( $request );

		if ( $response->is_error() ) {
			return null;
		}

		$data = rest_get_server()->response_to_data( $response, false );
		return isset( $data['id'] ) ? $data['id'] : null;
	}

	/**
	 * Template slug for a post: `page-<slug>` or `single-<type>-<slug>`, by type when no slug.
	 *
	 * @param string $post_type Post type.
	 * @param string $post_slug Post slug.
	 * @return string Template slug.
	 */
	private function get_template_slug( $post_type, $post_slug = '' ) {
		if ( $post_slug ) {
			return 'page' === $post_type
				? "{$post_type}-{$post_slug}"
				: "single-{$post_type}-{$post_slug}";
		}
		return 'page' === $post_type ? 'page' : "single-{$post_type}";
	}

	/**
	 * Normalizes a page ID to a string, or null for empty and zero values.
	 *
	 * @param mixed $value Value to normalize.
	 * @return string|null Normalized page ID or null.
	 */
	private function normalize_page_id( $value ) {
		if ( empty( $value ) || 0 === (int) $value ) {
			return null;
		}
		return (string) $value;
	}

	/**
	 * Recursively collects block dependencies from template/part content.
	 *
	 * @param string $content Block content to parse.
	 */
	private function collect_block_dependencies( $content ) {
		if ( empty( $content ) ) {
			return;
		}

		$blocks = parse_blocks( $content );
		$this->process_blocks( $blocks );
	}

	/**
	 * Processes a list of blocks, collecting dependencies.
	 *
	 * @param array $blocks Parsed blocks.
	 */
	private function process_blocks( $blocks ) {
		foreach ( $blocks as $block ) {
			$this->process_single_block( $block );

			if ( ! empty( $block['innerBlocks'] ) ) {
				$this->process_blocks( $block['innerBlocks'] );
			}
		}
	}

	/**
	 * Processes a single block for dependencies.
	 *
	 * @param array $block Parsed block.
	 */
	private function process_single_block( $block ) {
		if ( empty( $block['blockName'] ) ) {
			return;
		}

		if ( 'core/template-part' === $block['blockName'] ) {
			$this->collect_template_part( $block );
		} elseif ( 'core/navigation' === $block['blockName'] ) {
			$this->collect_navigation( $block );
		} elseif ( 'core/page-list' === $block['blockName'] ) {
			$this->collect_page_list();
		}
	}

	/**
	 * Collects a template part and recurses into its content.
	 *
	 * @param array $block Parsed template-part block.
	 */
	private function collect_template_part( $block ) {
		$attrs = $block['attrs'] ?? array();
		$theme = $attrs['theme'] ?? '';
		$slug  = $attrs['slug'] ?? '';

		if ( ! $theme || ! $slug ) {
			return;
		}

		$part_id = "{$theme}//{$slug}";

		// Deduplicate to avoid infinite recursion.
		if ( ! $this->once( "template_part:{$part_id}" ) ) {
			return;
		}

		// Collect via internal dispatch for proper REST format, then recurse into the part's content.
		$this->collect_entity_via_dispatch(
			'postType',
			'wp_template_part',
			$part_id,
			'/wp/v2/template-parts/' . rawurlencode( $part_id ),
			array( 'context' => 'edit' )
		);
		$this->collect_block_dependencies( $this->template_content( 'wp_template_part', $part_id ) );
	}

	/**
	 * A template's or template part's content: from its collected record (context=edit, or filled
	 * by normalize_record()), else from the template itself.
	 *
	 * @param string $name Template post type, `wp_template` or `wp_template_part`.
	 * @param string $id   Template ID.
	 * @return string
	 */
	private function template_content( $name, $id ) {
		$raw = $this->entities[ "postType/{$name}" ][ $id ]['content']['raw'] ?? null;
		if ( is_string( $raw ) ) {
			return $raw;
		}
		$template = get_block_template( $id, $name );
		return $template && is_string( $template->content ) ? $template->content : '';
	}

	/**
	 * Collects navigation-related entities.
	 *
	 * @param array $block Parsed navigation block.
	 */
	private function collect_navigation( $block ) {
		$attrs = $block['attrs'] ?? array();

		// Collect menus.
		// The client query uses per_page:-1, but the menus REST endpoint only
		// accepts per_page:1-100. Dispatch with 100 to get all, but record
		// the client query with -1 so finishResolution matches.
		if ( $this->once( 'menus' ) ) {
			$client_query = array(
				'per_page' => -1,
				'context'  => 'view',
			);
			$this->collect_records_via_dispatch( 'root', 'menu', '/wp/v2/menus', array_replace( $client_query, array( 'per_page' => 100 ) ), $client_query );
		}

		// Collect top-level pages for navigation.
		// Same per_page:-1 → 100 translation as menus.
		if ( $this->once( 'nav_pages' ) ) {
			$client_query = array(
				'parent'   => 0,
				'order'    => 'asc',
				'orderby'  => 'id',
				'per_page' => -1,
				'context'  => 'view',
			);
			$this->collect_records_via_dispatch( 'postType', 'page', '/wp/v2/pages', array_replace( $client_query, array( 'per_page' => 100 ) ), $client_query );
		}

		// Collect navigation posts. The client lists statuses, the endpoint reads them comma-separated.
		if ( $this->once( 'nav_posts' ) ) {
			$client_query = array(
				'per_page' => 100,
				'status'   => array( 'publish', 'draft' ),
				'order'    => 'desc',
				'orderby'  => 'date',
			);
			$this->collect_records_via_dispatch( 'postType', 'wp_navigation', '/wp/v2/navigation', array_replace( $client_query, array( 'status' => 'publish,draft' ) ), $client_query );
		}

		// Collect specific navigation post if ref exists.
		if ( ! empty( $attrs['ref'] ) ) {
			$ref = (int) $attrs['ref'];
			if ( $this->once( "nav_ref:{$ref}" ) ) {
				$this->collect_entity_via_dispatch( 'postType', 'wp_navigation', $ref, '/wp/v2/navigation/' . $ref, array( 'context' => 'edit' ) );

				// Recurse into navigation post content.
				$nav_post = get_post( $ref );
				if ( $nav_post && ! empty( $nav_post->post_content ) ) {
					$this->collect_block_dependencies( $nav_post->post_content );
				}
			}
		} elseif ( $this->once( 'nav_fallback' ) ) {
			// Fallback: reuse the most recent published wp_navigation already collected
			// in `nav_posts` above (ordered by date DESC, per_page=100) before querying again.

			$fallback_id      = null;
			$fallback_content = '';
			$nav_entities     = $this->entities['postType/wp_navigation'] ?? array();
			foreach ( $nav_entities as $nav_record ) {
				if ( is_array( $nav_record ) && 'publish' === ( $nav_record['status'] ?? '' ) && ! empty( $nav_record['id'] ) ) {
					$fallback_id      = (int) $nav_record['id'];
					$fallback_content = is_string( $nav_record['content']['raw'] ?? null ) ? $nav_record['content']['raw'] : '';
					break;
				}
			}

			// Only query the database when the first 100 nav posts were all non-published.
			if ( null === $fallback_id && count( $nav_entities ) >= 100 ) {
				$fallback_posts = get_posts(
					array(
						'post_type'   => 'wp_navigation',
						'post_status' => 'publish',
						'orderby'     => 'date',
						'order'       => 'DESC',
						'numberposts' => 1,
					)
				);

				if ( ! empty( $fallback_posts ) ) {
					$fallback         = $fallback_posts[0];
					$fallback_id      = (int) $fallback->ID;
					$fallback_content = (string) $fallback->post_content;
				}
			}

			if ( null !== $fallback_id ) {
				$this->collect_entity_via_dispatch( 'postType', 'wp_navigation', $fallback_id, '/wp/v2/navigation/' . $fallback_id, array( 'context' => 'edit' ) );

				if ( '' !== $fallback_content ) {
					$this->collect_block_dependencies( $fallback_content );
				}
			}
		}
	}

	/**
	 * Collects pages for core/page-list block.
	 */
	private function collect_page_list() {
		if ( ! $this->once( 'page_list' ) ) {
			return;
		}

		// The client lists the fields, the endpoint reads them comma-separated.
		$client_query = array(
			'per_page' => 100,
			'_fields'  => array( 'id', 'link', 'menu_order', 'parent', 'title', 'type' ),
			'orderby'  => 'menu_order',
			'order'    => 'asc',
		);
		$this->collect_records_via_dispatch( 'postType', 'page', '/wp/v2/pages', array_replace( $client_query, array( '_fields' => implode( ',', $client_query['_fields'] ) ) ), $client_query );
	}

	/**
	 * Collects site settings via internal REST dispatch.
	 */
	private function collect_site_settings() {
		$request  = new WP_REST_Request( 'GET', '/wp/v2/settings' );
		$response = rest_do_request( $request );

		if ( ! $response->is_error() ) {
			$key                    = 'root/site';
			$this->entities[ $key ] = array( 0 => $response->get_data() );
			$this->queries[ $key ]  = array();
		}
	}

	/**
	 * Collects all templates (matching client per_page:-1 query).
	 */
	private function collect_all_templates() {
		if ( ! $this->once( 'all_templates' ) ) {
			return;
		}

		$params = array(
			'per_page' => -1,
			'context'  => 'edit',
		);
		$this->collect_records_via_dispatch( 'postType', 'wp_template', '/wp/v2/templates', $params, array( 'per_page' => -1 ) );
	}

	/**
	 * Collects a specific post via internal dispatch.
	 *
	 * @param string $post_type Post type.
	 * @param int    $post_id   Post ID.
	 */
	private function collect_post( $post_type, $post_id ) {
		$rest_base = $this->get_rest_base( $post_type );
		if ( ! $rest_base ) {
			return;
		}

		$this->collect_entity_via_dispatch( 'postType', $post_type, $post_id, "/wp/v2/{$rest_base}/{$post_id}", array( 'context' => 'edit' ) );
	}

	/**
	 * Gets the REST base for a post type.
	 *
	 * @param string $post_type Post type.
	 * @return string|null REST base or null.
	 */
	private function get_rest_base( $post_type ) {
		$post_type_obj = get_post_type_object( $post_type );
		if ( ! $post_type_obj || empty( $post_type_obj->rest_base ) ) {
			return null;
		}
		return $post_type_obj->rest_base;
	}

	/**
	 * Whether a dependency key is new, marking it processed.
	 *
	 * @param string $key Dependency key.
	 * @return bool
	 */
	private function once( $key ) {
		if ( isset( $this->processed[ $key ] ) ) {
			return false;
		}
		$this->processed[ $key ] = true;
		return true;
	}

	/**
	 * Dispatches an internal GET request, starting the entity group on success.
	 *
	 * @param string $key    Entity group key, "{kind}/{name}".
	 * @param string $route  REST route.
	 * @param array  $params Query parameters.
	 * @return mixed|null The response data, or null on error.
	 */
	private function dispatch( $key, $route, $params ) {
		$request = new WP_REST_Request( 'GET', $route );
		foreach ( $params as $param_key => $param_value ) {
			$request->set_param( $param_key, $param_value );
		}

		$response = rest_do_request( $request );
		if ( $response->is_error() ) {
			return null;
		}

		if ( ! isset( $this->entities[ $key ] ) ) {
			$this->entities[ $key ] = array();
			$this->queries[ $key ]  = array();
		}

		return rest_get_server()->response_to_data( $response, false );
	}

	/**
	 * Collects a single entity record via internal REST dispatch.
	 *
	 * @param string     $kind   Entity kind.
	 * @param string     $name   Entity name.
	 * @param string|int $id     Entity ID.
	 * @param string     $route  REST route.
	 * @param array      $params Query parameters, also recorded for finishResolution.
	 */
	private function collect_entity_via_dispatch( $kind, $name, $id, $route, $params ) {
		$key = "{$kind}/{$name}";

		// Deduplicate by ID.
		if ( isset( $this->entities[ $key ][ $id ] ) ) {
			return;
		}

		$record = $this->dispatch( $key, $route, $params );
		if ( null === $record ) {
			return;
		}

		$this->entities[ $key ][ $id ]       = $this->normalize_record( $kind, $name, $record, $id );
		$this->record_queries[ $key ][ $id ] = $params;
	}

	/**
	 * Collects multiple entity records via internal REST dispatch.
	 *
	 * @param string $kind   Entity kind.
	 * @param string $name   Entity name.
	 * @param string $route  REST route.
	 * @param array  $params Query parameters to dispatch.
	 * @param array  $query  Query parameters to record for finishResolution.
	 */
	private function collect_records_via_dispatch( $kind, $name, $route, $params, $query ) {
		$key = "{$kind}/{$name}";

		$records = $this->dispatch( $key, $route, $params );
		if ( null === $records ) {
			return;
		}

		if ( is_array( $records ) ) {
			foreach ( $records as $record ) {
				$id = isset( $record['id'] ) ? $record['id'] : null;
				if ( null !== $id && ! isset( $this->entities[ $key ][ $id ] ) ) {
					$this->entities[ $key ][ $id ] = $this->normalize_record( $kind, $name, $record, $id );
				}
			}
		}

		$this->queries[ $key ][] = $query;
	}

	/**
	 * Normalizes REST records before injecting them into the resolved payload.
	 *
	 * The canvas preload path expects raw entity data, so fill in missing
	 * content.raw and title.raw from the underlying entity only for postType
	 * records when those fields are not already populated.
	 *
	 * @param string          $kind   Entity kind.
	 * @param string          $name   Entity name.
	 * @param mixed           $record REST record.
	 * @param string|int|null $id     Entity ID.
	 * @return mixed Normalized record.
	 */
	private function normalize_record( $kind, $name, $record, $id = null ) {
		if ( ! is_array( $record ) || 'postType' !== $kind ) {
			return $record;
		}

		$needs_content = isset( $record['content'] ) && is_array( $record['content'] ) && ! array_key_exists( 'raw', $record['content'] );
		$needs_title   = isset( $record['title'] ) && is_array( $record['title'] ) && ! array_key_exists( 'raw', $record['title'] );
		if ( ! $needs_content && ! $needs_title ) {
			return $record;
		}

		$template_id = null !== $id ? $id : ( $record['id'] ?? null );
		if ( ! is_string( $template_id ) && ! is_int( $template_id ) ) {
			return $record;
		}

		if ( in_array( $name, array( 'wp_template', 'wp_template_part' ), true ) ) {
			$template = get_block_template( (string) $template_id, $name );
			if ( $template ) {
				if ( $needs_content ) {
					$record['content']['raw'] = isset( $template->content ) && is_string( $template->content )
						? $template->content
						: '';
				}
				if ( $needs_title ) {
					$record['title']['raw'] = isset( $template->title ) && is_string( $template->title )
						? $template->title
						: '';
				}
				return $record;
			}
		} else {
			$post = get_post( (int) $template_id );
			if ( $post ) {
				if ( $needs_content ) {
					$record['content']['raw'] = $post->post_content;
				}
				if ( $needs_title ) {
					$record['title']['raw'] = $post->post_title;
				}
				return $record;
			}
		}

		return $record;
	}

	/**
	 * Builds the entity groups for the response.
	 *
	 * @return array Entity groups.
	 */
	private function build_entity_groups() {
		$groups = array();

		foreach ( $this->entities as $key => $records ) {
			list( $kind, $name ) = explode( '/', $key, 2 );

			$record_queries = array();
			if ( isset( $this->record_queries[ $key ] ) ) {
				foreach ( $this->record_queries[ $key ] as $id => $query ) {
					$record_queries[] = array(
						'id'    => $id,
						'query' => $query,
					);
				}
			}

			$groups[] = array(
				'kind'           => $kind,
				'name'           => $name,
				'records'        => array_values( $records ),
				'queries'        => isset( $this->queries[ $key ] ) ? $this->queries[ $key ] : array(),
				'record_queries' => $record_queries,
			);
		}

		return $groups;
	}
}
