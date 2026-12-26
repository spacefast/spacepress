<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Access;
use SpacePress\HttpError;
use SpacePress\Viewer;
use SpacePress\Wp\Abilities\JsonSchema;
use SpacePress\Wp\Abilities\Register;

/** Editor discovery for the active build. Never accepts a viewer or a version from a client. */
final class Editing {
	public static function operation( string $app ): array {
		return array(
			'name'        => "$app/editing-describe",
			'op'          => 'editing-describe',
			'agents'      => true,
			'label'       => 'Describe editing destinations',
			'description' => 'List the current viewer’s destinations and resolve an optional app-relative path to its editable record.',
			'input'       => JsonSchema::input(
				array(
					'path' => array(
						'type'      => 'string',
						'maxLength' => 2048,
					),
				)
			) + array( 'additionalProperties' => false ),
			'output'      => array(
				'type'       => 'object',
				'required'   => array( 'current', 'destinations' ),
				'properties' => array(
					'current'      => array( 'type' => array( 'object', 'null' ) ),
					'editableTsx'  => array( 'type' => 'boolean' ),
					'destinations' => array(
						'type'  => 'array',
						'items' => array( 'type' => 'object' ),
					),
				),
			),
			'annotations' => array(
				'readonly'   => true,
				'idempotent' => true,
			),
			'rule'        => array( array( 'role' => 'authenticated' ), 'read', 'describe editing destinations' ),
			'spacepress'  => array( 'editing' => 'describe' ),
			'run'         => static function ( array $input ): array {
				if ( ! is_user_logged_in() ) {
					throw Access::deny( null, 'describe editing destinations' );
				}
				if ( array_diff_key( $input, array( 'path' => true ) ) ) {
					throw HttpError::invalidInput( 'Only path is accepted', '' );
				}
				if ( array_key_exists( 'path', $input ) && ! self::valid_path( $input['path'] ) ) {
					throw HttpError::invalidInput( 'Expected a local path without a query or fragment', '/path' );
				}
				return self::with_saves( self::describe( $input['path'] ?? null ) );
			},
		);
	}

	private static function valid_path( mixed $path ): bool {
		return is_string( $path ) && str_starts_with( $path, '/' ) && ! str_starts_with( $path, '//' )
			&& strlen( $path ) <= 2048 && ! preg_match( '/[?#\\\\\x00-\x1f\x7f]|%(?![0-9a-f]{2})/i', $path )
			&& ! preg_match( '/%2f/i', $path ) && mb_check_encoding( rawurldecode( $path ), 'UTF-8' )
			&& ! preg_match( '~(?:^|/)\.{1,2}(?:/|$)|[\\\\\x00-\x1f\x7f]~', rawurldecode( $path ) );
	}

	/** A saved item can link back only through its own viewer-readable, local page. */
	public static function view_path( string $name, array $row ): ?string {
		$plugin = Runtime::plugin();
		$viewer = CoreAccess::viewer();
		$urls   = KindUrls::instance();
		if ( null === $plugin || null === $viewer?->user || null === $urls || null !== $plugin->schema->frontend() ) {
			return null;
		}
		$spec = $plugin->schema->collection( $name );
		$id   = (int) ( $row[ $spec['primaryKey'] ] ?? 0 );
		if ( $id <= 0 || ! isset( $spec['url'] ) || ! KindUrls::patternReadable( $spec, $viewer ) || ! current_user_can( 'edit_post', $id ) ) {
			return null;
		}
		$post = get_post( $id );
		if ( ! ( $post instanceof \WP_Post ) || $post->post_type !== $spec['wp']['postType'] || 'publish' !== $post->post_status || ! KindUrls::published( $post ) ) {
			return null;
		}
		$path = $urls->path( $name, $post );
		if ( null === $path || ! self::valid_path( $path ) || Feeds::owns_path( $path ) ) {
			return null;
		}
		$router = AppRouter::instance();
		if ( null !== $router && $router->editing_record( Address::of( $path ), $viewer ) !== array( $id, $name ) ) {
			return null;
		}

		return user_trailingslashit( $path );
	}

	/** Only this explicit question reads history. The Space bar and the editor ask describe() on every page. */
	private static function with_saves( array $result ): array {
		$viewer = CoreAccess::viewer();
		$post   = null === $result['current'] ? null : get_post( $result['current']['id'] );
		if ( null !== $viewer && $post instanceof \WP_Post ) {
			$saves = SavedChanges::of( $post, $result['current']['collection'], $viewer );
			if ( null !== $saves ) {
				$result['current']['saves'] = $saves;
			}
		}
		// Of the site and not of this page: the version can change other pages.
		$version = PageReviews::saved_version();
		return $result + ( null === $version ? array() : array( 'savedVersion' => $version ) );
	}

	/** @return array{current: ?array, destinations: list<array>, editableTsx?: bool} */
	public static function describe( ?string $path = null ): array {
		$plugin = Runtime::plugin();
		$viewer = CoreAccess::viewer();
		if ( null === $plugin || null !== $plugin->unavailable() || null === $viewer?->user ) {
			return array(
				'current'      => null,
				'destinations' => array(),
			);
		}
		$plugin->app();
		$destinations = self::destinations( $plugin, $viewer );
		$result       = array(
			'current'      => null,
			'destinations' => $destinations,
		);
		if ( null !== $path && self::valid_path( $path ) && AgentScope::may( 'write' ) && null === $plugin->schema->frontend() ) {
			$result['current'] = self::current( $plugin, $viewer, $path, $destinations );
			if ( null !== AppRouter::instance()?->editable_tsx_route( Address::of( $path ) ) ) {
				$result['editableTsx'] = true;
			}
		}
		return $result;
	}

	private static function current( Plugin $plugin, Viewer $viewer, string $path, array $destinations ): ?array {
		if ( Feeds::owns_path( $path ) ) {
			return null;
		}
		$router = AppRouter::instance();
		if ( null !== $router ) {
			$record = $router->editing_record( Address::of( $path ), $viewer );
			if ( null === $record ) {
				return null;
			}
			list( $id, $collection ) = $record;
		} else {
			$id         = url_to_postid( home_url( $path ) );
			$collection = null;
		}
		$post = $id > 0 ? get_post( $id ) : null;
		return $post instanceof \WP_Post && 'auto-draft' !== $post->post_status
			? self::record( $plugin, $viewer, $post, $collection, $destinations )
			: null;
	}

	/** Resolve the editor's record directly, even before WordPress assigns a permalink. */
	public static function canvas_path( \WP_Post $post, string $collection, Viewer $viewer ): ?string {
		$plugin = Runtime::plugin();
		$urls   = KindUrls::instance();
		if ( null === $plugin || null !== $plugin->unavailable() || null === $urls || null === $viewer->user
			|| null !== AgentScope::current() || null !== $plugin->schema->frontend() ) {
			return null;
		}
		$plugin->app();
		$record = self::record( $plugin, $viewer, $post, $collection, self::destinations( $plugin, $viewer ) );
		$spec   = $plugin->schema->collection( $collection );
		if ( empty( $record['inplace'] ) || ! isset( $spec['url'] ) || ! KindUrls::patternReadable( $spec, $viewer ) ) {
			return null;
		}
		$path = $urls->path( $collection, $post, canvas: true );
		return null !== $path && self::valid_path( $path ) && ! Feeds::owns_path( $path ) ? $path : null;
	}

	/** Resolve a loop's records with the same permissions as the page editor, reading its menu once. */
	public static function loop_records( string $collection ): ?\Closure {
		$plugin = Runtime::plugin();
		$viewer = CoreAccess::viewer();
		if ( null === $plugin || null !== $plugin->unavailable() || null === $viewer?->user
			|| null !== AgentScope::current() || null !== $plugin->schema->frontend() ) {
			return null;
		}
		$destinations = self::destinations( $plugin, $viewer );
		return static function ( int $id ) use ( $plugin, $viewer, $collection, $destinations ): ?array {
			$post = get_post( $id );
			return $post instanceof \WP_Post ? self::record( $plugin, $viewer, $post, $collection, $destinations ) : null;
		};
	}

	private static function record( Plugin $plugin, Viewer $viewer, \WP_Post $post, ?string $collection, array $destinations ): ?array {
		$id = $post->ID;
		if ( in_array( $post->post_status, array( 'trash', 'inherit' ), true ) || ! current_user_can( 'read_post', $id ) || ! current_user_can( 'edit_post', $id ) ) {
			return null;
		}
		if ( EditableTsx::POST_TYPE === $post->post_type && null === $collection ) {
			// A contextual editor has no list in the navigation.
			$destinations[] = array(
				'kind'     => 'tsx',
				'postType' => $post->post_type,
			);
		}
		foreach ( $destinations as $entry ) {
			if ( ( $entry['postType'] ?? null ) !== $post->post_type ) {
				continue;
			}
			if ( 'collection' === $entry['kind'] ) {
				$name = $entry['id'];
				$spec = $plugin->schema->collection( $name );
				$k    = Register::kebab( $name );
				if ( ( null !== $collection && $name !== $collection ) || ! ( $spec['api']['get'] ?? true ) || ! ( $spec['api']['update'] ?? true )
					|| ! self::granted( $plugin, $k . '-get' ) || ! self::granted( $plugin, $k . '-update' ) ) {
					return null;
				}
				// Add New belongs to the creator under the create rule until the first save.
				if ( 'auto-draft' === $post->post_status ) {
					if ( (int) $post->post_author !== $viewer->user['id'] || ! in_array( 'create', $entry['actions'], true ) ) {
						return null;
					}
				} elseif ( ! CoreAccess::covers( $name, 'read', $id, $viewer ) || ! CoreAccess::covers( $name, 'update', $id, $viewer ) ) {
					return null;
				}
				$collection = $name;
			} elseif ( null !== $collection ) {
				return null;
			}
			$record = array(
				'kind'       => 'record',
				'id'         => $id,
				'collection' => $collection,
				'postType'   => $post->post_type,
				'actions'    => array( 'edit' ),
			);
			// A site may install the admin and runtime independently. Older admins and
			// schema-only forms keep the ordinary record editor.
			if ( function_exists( 'sp_admin_inplace_request' ) && post_type_supports( $post->post_type, 'editor' )
				&& ( null === $collection || ! empty( $spec['content'] ) ) ) {
				$record['inplace'] = true;
			}
			return $record;
		}
		return null;
	}

	private static function granted( Plugin $plugin, string $operation ): bool {
		$allowed = AgentScope::current()['abilities'] ?? null;
		if ( null === $allowed ) {
			return true;
		}
		static $apps = array();
		$app         = $plugin->schema->name();

		$apps[ $app ] ??= Register::kebab( $app );

		return AgentScope::listed( $apps[ $app ] . '/' . $operation, $allowed );
	}

	private static function entry( string $kind, string $name, array $spec, bool $create = false ): array {
		$entry = array(
			'kind'    => $kind,
			'id'      => $name,
			'label'   => $spec['label'] ?? $name,
			'actions' => $create && AgentScope::may( 'write' ) ? array( 'read', 'create' ) : array( 'read' ),
		);
		if ( ! empty( $spec['ui']['icon'] ) ) {
			$entry['icon'] = $spec['ui']['icon'];
		}
		$singular = $spec['ui']['singularLabel'] ?? $spec['singularLabel'] ?? null;
		if ( ! empty( $singular ) ) {
			$entry['singularLabel'] = $singular;
		}
		if ( isset( $spec['wp']['postType'] ) ) {
			$entry['postType'] = $spec['wp']['postType'];
		}
		if ( ! empty( $spec['commerce'] ) ) {
			$entry['commerce'] = true;
		}
		return $entry;
	}

	/** Return metadata only. Never copy a schema, a record's fields or a callback into a response. */
	private static function destinations( Plugin $plugin, Viewer $viewer ): array {
		$out    = array();
		$scope  = AgentScope::current();
		$grants = 'subscriber' === ( $viewer->user['role'] ?? null ) ? CoreAccess::contributions( $plugin, $viewer ) : array();
		foreach ( $plugin->schema->collections() as $name => $spec ) {
			if ( $grants && ! isset( $grants[ $name ] ) ) {
				continue;
			}
			$key = Register::kebab( (string) $name );
			if ( ! empty( $spec['ui']['hidden'] ) || ! empty( $spec['auth'] ) || ! ( $spec['api']['list'] ?? true )
				|| ( null !== $scope && ! ( $spec['agents'] ?? true ) ) || ! self::granted( $plugin, "$key-list" )
				|| ( ! AgentScope::may( 'personal' ) && 'order' === ( $spec['commerce'] ?? null ) ) ) {
				continue;
			}
			$rules = Access::collectionRules( $spec );
			if ( false === Access::evaluate( $rules['read'], $viewer, 'read', null, null, $name ) ) {
				continue;
			}
			// A data-dependent create rule can only be decided by the actual write.
			$create = ( $spec['api']['create'] ?? true ) && empty( $spec['commerce'] ) && self::granted( $plugin, "$key-create" )
				&& ! isset( $rules['create']['fn'] ) && true === Access::evaluate( $rules['create'], $viewer, 'create' );
			$out[]  = self::entry( 'collection', (string) $name, $spec, $create );
		}
		if ( $grants ) {
			return $out;
		}
		foreach ( $plugin->schema->globals() as $name => $spec ) {
			if ( ! empty( $spec['ui']['hidden'] ) || ( null !== $scope && ! ( $spec['agents'] ?? true ) )
				|| ! self::granted( $plugin, 'global-' . Register::kebab( $name ) . '-get' )
				|| true !== Access::evaluate( Access::globalRules( $spec )['read'], $viewer, 'read' ) ) {
				continue;
			}
			$out[] = self::entry( 'global', $name, $spec );
		}
		if ( null !== ( $scope['abilities'] ?? null ) ) {
			return $out;
		}
		$types = get_post_types(
			array(
				'show_ui'      => true,
				'show_in_menu' => true,
				'show_in_rest' => true,
			),
			'objects'
		);
		foreach ( self::native_types( $plugin, $types ) as $type ) {
			if ( 'page' === $type->name && ! self::pages_relevant( $plugin ) ) {
				continue;
			}
			$out[] = self::entry(
				'postType',
				$type->name,
				array(
					'label'         => $type->labels->name,
					'singularLabel' => $type->labels->singular_name,
					'wp'            => array( 'postType' => $type->name ),
				),
				current_user_can( $type->cap->create_posts )
			);
		}
		if ( current_user_can( 'upload_files' ) && ( ! function_exists( 'sp_admin_media_relevant' ) || sp_admin_media_relevant() ) ) {
			$out[] = self::entry( 'media', 'media', array( 'label' => __( 'Media' ) ) );
		}
		if ( null === $scope && current_user_can( 'list_users' ) ) {
			$out[] = self::entry( 'users', 'users', array( 'label' => __( 'Users' ) ) );
		}
		if ( null === $scope && current_user_can( 'manage_options' ) ) {
			$out[] = self::entry( 'settings', 'settings', array( 'label' => __( 'Settings' ) ) );
			if ( function_exists( 'sp_admin_reading_relevant' ) && sp_admin_reading_relevant() ) {
				$out[] = self::entry( 'reading', 'reading', array( 'label' => __( 'Reading' ) ) );
			}
		}
		return $out;
	}

	/** Native editors are separate from typed collections, media and layout internals. */
	public static function native_types( Plugin $plugin, array $types ): array {
		unset( $types['attachment'], $types['wp_template'], $types['wp_template_part'], $types['wp_theme'] );
		foreach ( $plugin->schema->collections() as $collection ) {
			if ( isset( $collection['wp']['postType'] ) ) {
				unset( $types[ $collection['wp']['postType'] ] );
			}
		}
		// First: every page a signed-in visitor opens gets here, and most of them can't edit posts.
		$types = array_filter( $types, static fn ( $type ) => current_user_can( $type->cap->edit_posts ) );
		if ( isset( $types['post'] ) && null !== $plugin->schema->app() && ! self::has_authored_posts() ) {
			unset( $types['post'] );
		}
		return $types;
	}

	/** A single untouched installer post should not turn a React app into a blog in Admin. */
	public static function has_authored_posts(): bool {
		global $wpdb;
		$ignore = self::untouched_starter_post( get_post( 1 ) ) ? 1 : 0;
		return null !== $wpdb->get_var(
			$wpdb->prepare(
				"SELECT ID FROM {$wpdb->posts} WHERE post_type = 'post' AND ID <> %d"
				. " AND post_status IN ('publish', 'draft', 'future', 'pending', 'private') LIMIT 1",
				$ignore
			)
		);
	}

	/** Whether a post is the installer's own "Hello world!" (#1), which nobody has saved since. */
	public static function untouched_starter_post( ?\WP_Post $post ): bool {
		return null !== $post && 1 === $post->ID && 'post' === $post->post_type && 'publish' === $post->post_status
			&& __( 'Hello world!' ) === $post->post_title && $post->post_modified_gmt === $post->post_date_gmt
			&& __( 'Welcome to WordPress. This is your first post. Edit or delete it, then start writing!' ) === trim( wp_strip_all_tags( $post->post_content ) );
	}

	/**
	 * Whether a Page is the installer's own, the sample page (#2) or the privacy policy draft (#3), and
	 * nobody has saved it since (no later modification date and no revision) or chosen it as the front
	 * page or posts page. The sample page must also still hold the installer's content: an import can give
	 * someone's own page the same id, title and dates. The texts are the ones this request has loaded, so
	 * a site installed in another language keeps its sample page.
	 */
	public static function untouched_starter_page( ?\WP_Post $post ): bool {
		if ( null === $post || 'page' !== $post->post_type || $post->post_modified_gmt !== $post->post_date_gmt ) {
			return false;
		}
		$starter = match ( $post->ID ) {
			2       => __( 'sample-page' ) === $post->post_name && __( 'Sample Page' ) === $post->post_title
				&& self::is_installer_sample( $post ),
			3       => 'draft' === $post->post_status && __( 'Privacy Policy' ) === $post->post_title
				&& (int) get_option( 'wp_page_for_privacy_policy' ) === $post->ID,
			default => false,
		};
		$chosen = array( (int) get_option( 'page_on_front' ), (int) get_option( 'page_for_posts' ) );
		return $starter && ! in_array( $post->ID, $chosen, true ) && array() === wp_get_post_revisions(
			$post,
			array(
				'numberposts'   => 1,
				'fields'        => 'ids',
				'check_enabled' => false,
			)
		);
	}

	/**
	 * Whether page #2 still is what `wp_install_defaults()` wrote: its content, fields and meta, with
	 * a dashboard link to this site's admin and no comments. Anything else makes the page the owner's,
	 * another WordPress version's markup and a former address too: showing the sample page does less harm
	 * than hiding someone's own.
	 */
	private static function is_installer_sample( \WP_Post $post ): bool {
		if ( 'publish' !== $post->post_status || '' !== $post->post_excerpt || '' !== $post->post_password
			|| 0 !== (int) $post->post_parent || 0 !== (int) $post->menu_order || 'closed' !== $post->comment_status || 0 !== (int) $post->comment_count ) {
			return false;
		}
		// The stored rows, not get_post_meta(), whose filters may answer anything. The editor's lock says
		// that someone opened the page, not that they saved it.
		$meta = update_meta_cache( 'post', array( $post->ID ) )[ $post->ID ] ?? array();
		unset( $meta['_edit_lock'] );
		if ( array( '_wp_page_template' => array( 'default' ) ) !== $meta ) {
			return false;
		}
		$paragraph = static fn ( string $text ): string => "<!-- wp:paragraph -->\n<p>$text</p>\n<!-- /wp:paragraph -->";
		$quote     = static fn ( string $text ): string => "<!-- wp:quote -->\n<blockquote class=\"wp-block-quote\">\n{$paragraph( $text )}\n</blockquote>\n<!-- /wp:quote -->";
		$installed = implode(
			"\n\n",
			array(
				$paragraph( __( "This is an example page. It's different from a blog post because it will stay in one place and will show up in your site navigation (in most themes). Most people start with an About page that introduces them to potential site visitors. It might say something like this:" ) ),
				$quote( __( "Hi there! I'm a bike messenger by day, aspiring actor by night, and this is my website. I live in Los Angeles, have a great dog named Jack, and I like pi&#241;a coladas. (And gettin' caught in the rain.)" ) ),
				$paragraph( __( '...or something like this:' ) ),
				$quote( __( 'The XYZ Doohickey Company was founded in 1971, and has been providing quality doohickeys to the public ever since. Located in Gotham City, XYZ employs over 2,000 people and does all kinds of awesome things for the Gotham community.' ) ),
				/* translators: First page content. %s: Site admin URL. */
				$paragraph( __( 'As a new WordPress user, you should go to <a href="%s">your dashboard</a> to delete this page and create new pages for your content. Have fun!' ) ),
			)
		);
		$dashboard = admin_url();
		if ( ! is_string( $dashboard ) ) { // A plugin's filter may answer anything.
			return false;
		}
		$address = preg_replace( '#^https?:#', '', $dashboard );

		return in_array( $post->post_content, array( str_replace( '%s', "http:$address", $installed ), str_replace( '%s', "https:$address", $installed ) ), true );
	}

	public static function pages_relevant( Plugin $plugin ): bool {
		$app = $plugin->schema->app();
		if ( null === $app || ! empty( $app['content'] ) ) {
			return true;
		}
		global $wpdb;
		$found = $wpdb->get_var(
			$wpdb->prepare(
				"SELECT p.ID FROM {$wpdb->posts} p WHERE p.post_type = 'page'"
				. " AND p.post_status IN ('publish', 'draft', 'future', 'pending', 'private')"
				. " AND NOT EXISTS (SELECT 1 FROM {$wpdb->postmeta} m WHERE m.post_id = p.ID AND m.meta_key = %s)"
				. ' AND p.ID <> %d AND p.ID <> %d LIMIT 1',
				RoutePages::OWNER,
				self::untouched_starter_page( get_post( 2 ) ) ? 2 : 0,
				self::untouched_starter_page( get_post( 3 ) ) ? 3 : 0
			)
		);

		return null !== $found;
	}
}
