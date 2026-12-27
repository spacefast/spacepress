<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Access;
use SpacePress\Content\Blocks;
use SpacePress\Html;
use SpacePress\HttpError;
use SpacePress\JsArray;
use SpacePress\JsObject;
use SpacePress\Render\Cache;
use SpacePress\Render\Halt;
use SpacePress\Render\Reads;
use SpacePress\Render\Ui;
use SpacePress\Sync\GitDispatch;

/**
 * An editor opens a static route as one locked, revisionable block. Its private post holds the
 * document. A separate autoloaded option per opened route holds only the changed fields, so a
 * public render never needs a post query and simultaneous saves of different routes cannot collide.
 */
final class EditableTsx {

	use ComponentTexts;

	public const POST_TYPE   = 'sp_tsx_page';
	private const REST_BASE  = 'sp-tsx-pages';
	private const ROUTE_META = '_sp_tsx_route';
	private const SOURCE     = '_spSource';
	/** The least a document keeps, whatever the site keeps of its posts. */
	private const REVISIONS = 10;
	/** Opening the editor adds revisions, and core deletes the oldest for them. So text is kept only in one of the newest. */
	private const RECENT = 3;

	private static ?self $instance = null;
	/** @var ?array{blog: int, route: string, values: array, texts: array, marks: array, nonce: string, evaluated: array} Only while rendering the matching editor block. */
	private static ?array $preview = null;
	/** @var array<string, true> Component fields the last preview read. */
	private static array $evaluated = array();
	/** Whether the page being rendered has an edited text so far. */
	private static bool $edited = false;
	/** Set while {@see with_edits()} renders a page as its code has it. */
	private static bool $from_code = false;
	/** @var array<string, true> Routes and files whose lease {@see leased()} holds. */
	private array $leases = array();
	/** @var array<int, array<string, array>> Overrides by blog and route or component file. */
	private array $values = array();
	/** @var array<string, true>|false|null The saves this version's code has, false without a list of its own, null until asked. */
	private static array|false|null $in_code = null;

	private function __construct( private readonly Plugin $plugin, private readonly array $pages, private readonly array $files ) {
	}

	public static function register( Plugin $plugin ): void {
		if ( null !== self::$instance ) {
			return;
		}
		$pages          = $plugin->schema->app()['editableTsx'] ?? array();
		$self           = new self( $plugin, $pages, $plugin->schema->app()['editableTsxFiles'] ?? array() );
		self::$instance = $self;
		// Also without an editable page: documents of an earlier build can hold text for staff only, and
		// nothing else keeps it from an editor.
		add_action( 'init', array( $self, 'register_post_type' ), 4 );
		if ( Runtime::installs() ) {
			add_action( 'init', array( self::class, 'install' ), 5 );
		}
		add_action( 'before_delete_post', array( $self, 'keep_mark' ), 10, 2 );
		add_filter( 'map_meta_cap', array( $self, 'capabilities' ), 10, 4 );
		add_filter( 'rest_prepare_' . self::POST_TYPE, array( $self, 'prepare_edit' ), 10, 3 );
		add_filter( 'rest_prepare_' . self::TEXT_TYPE, array( $self, 'prepare_text' ), 10, 3 );
		add_filter( 'rest_prepare_revision', array( $self, 'prepare_revision' ), 10, 3 );
		add_filter( 'rest_request_before_callbacks', array( $self, 'note_request' ), 10, 3 );
		add_filter( 'rest_dispatch_request', array( $self, 'dispatch_save' ), PHP_INT_MAX, 4 );
		add_filter( 'rest_pre_insert_' . self::POST_TYPE, array( $self, 'validate_save' ), 10, 2 );
		add_filter( 'rest_pre_insert_' . self::TEXT_TYPE, array( $self, 'validate_text' ), 10, 2 );
		add_filter( 'rest_' . self::TEXT_TYPE . '_query', array( $self, 'list_texts' ), PHP_INT_MAX );
		add_filter( 'rest_' . self::POST_TYPE . '_query', array( $self, 'list_pages' ), PHP_INT_MAX );
		add_filter( 'post_search_columns', array( $self, 'search_columns' ), PHP_INT_MAX, 3 );
		add_action( 'pre_get_posts', array( $self, 'search_order' ), PHP_INT_MAX );
		add_filter( '_wp_post_revision_field_post_content', array( $self, 'hide_revision_text' ), 10, 3 );
		add_filter( '_wp_post_revision_field_post_excerpt', array( $self, 'hide_revision_text' ), 10, 3 );
		add_filter( 'get_the_excerpt', array( $self, 'hide_excerpt' ), PHP_INT_MAX, 2 );
		add_filter( 'the_excerpt_export', static fn ( mixed $excerpt ): mixed => $self->hide_excerpt( $excerpt, get_post() ), PHP_INT_MAX );
		add_filter( 'wxr_export_skip_postmeta', static fn ( mixed $skip, mixed $key = null ): mixed => self::COPIES === $key ? true : $skip, PHP_INT_MAX, 2 );
		add_filter( 'xmlrpc_prepare_post', array( $self, 'hide_xmlrpc_text' ), PHP_INT_MAX, 2 );
		add_filter( 'wp_insert_post_data', array( $self, 'protect_post' ), 10, 3 );
		foreach ( array( self::POST_TYPE, self::TEXT_TYPE ) as $type ) {
			// A site can keep none, but text that opening the editor replaces is only in a revision then.
			add_filter( "wp_{$type}_revisions_to_keep", static fn ( mixed $keep ): int => (int) $keep < 0 ? -1 : max( self::REVISIONS, (int) $keep ), PHP_INT_MAX );
		}
		add_action( 'wp_after_insert_post', array( $self, 'on_save' ), 20, 2 );
		add_action( 'deleted_post', static fn ( mixed $id, mixed $post = null ) => $self->drop_copy( $post ), 10, 2 );
		add_action( 'post_updated', static fn ( mixed $id, mixed $post = null, mixed $before = null ) => $self->drop_copy( $before ), 10, 3 );
		add_filter( 'block_editor_settings_all', array( $self, 'link_autosave' ), 10, 2 );
	}

	public function register_post_type(): void {
		register_post_type(
			self::POST_TYPE,
			array(
				'labels'          => array(
					'name'          => __( 'Pages' ),
					'singular_name' => __( 'Page' ),
				),
				'public'          => false,
				'show_ui'         => true,
				'show_in_menu'    => false,
				// Without an editable page there is nothing to edit, and the API stays as it was.
				'show_in_rest'    => array() !== $this->pages,
				'rest_base'       => self::REST_BASE,
				'capability_type' => 'page',
				'capabilities'    => array( 'create_posts' => 'do_not_allow' ),
				'map_meta_cap'    => true,
				'supports'        => array( 'title', 'editor', 'revisions' ),
				'template_lock'   => 'all',
			)
		);
		$this->register_text_type();
	}

	/** Core also serves posts, autosaves and revisions directly by ID. Recheck the active route. */
	public function capabilities( array $caps, string $cap, int $user_id, array $args ): array {
		if ( ! isset( $args[0] ) || ! in_array( $cap, array( 'read_post', 'edit_post', 'delete_post', 'read_page', 'edit_page', 'delete_page' ), true ) ) {
			return $caps;
		}
		$post     = get_post( $args[0] );
		$revision = 'revision' === $post?->post_type;
		if ( $revision ) {
			$post = get_post( $post->post_parent );
		}
		if ( ! in_array( $post?->post_type, array( self::POST_TYPE, self::TEXT_TYPE ), true ) ) {
			return $caps;
		}
		// History can hold text its reader is not shown, so nobody moves or rewrites it. A restore asks
		// about the document.
		if ( $revision && str_starts_with( $cap, 'edit_' ) ) {
			return array( 'do_not_allow' );
		}
		$route = get_post_meta( $post->ID, self::ROUTE_META, true );
		if ( str_starts_with( $cap, 'delete_' ) || get_current_user_id() !== $user_id
			|| ! ( self::TEXT_TYPE === $post->post_type
				? $this->can_edit_text( $post->ID )
				: is_string( $route ) && self::has_route( $route ) && AppRouter::instance()?->can_edit_tsx( $route ) ) ) {
			return array( 'do_not_allow' );
		}
		$caps[] = 'edit_pages';
		$caps[] = 'publish_pages';

		return $caps;
	}

	/** Core links a newer autosave only for someone who may edit the revision itself. */
	public function link_autosave( mixed $settings, mixed $context = null ): mixed {
		$post = $context instanceof \WP_Block_Editor_Context ? $context->post : null;
		if ( is_array( $settings ) && isset( $settings['autosave'] ) && in_array( $post?->post_type, array( self::POST_TYPE, self::TEXT_TYPE ), true ) ) {
			$autosave = wp_get_post_autosave( $post->ID );
			if ( false !== $autosave ) {
				$settings['autosave']['editLink'] = admin_url( 'revision.php?revision=' . $autosave->ID );
			}
		}

		return $settings;
	}

	/** Expose the schema, never source values, in the block registry. */
	public static function blocks(): array {
		$out = array();
		foreach ( array_filter( self::$instance?->pages ?? array(), self::is_open( ... ) ) as $route => $page ) {
			$attributes = array(
				self::SOURCE => array( 'type' => 'string' ),
				Rev::FIELD   => array( 'type' => 'string' ),
			);
			$fields     = $page['fields'];
			foreach ( $fields as $key => $field ) {
				$attributes[ $key ] = self::attribute( $field );
				unset( $fields[ $key ]['default'], $fields[ $key ]['added'], $fields[ $key ]['prop'] );
				if ( 'list' === $field['kind'] ) {
					$fields[ $key ]['minItems'] = 1;
				}
			}
			$out[ $page['block'] ] = array(
				'tag'         => self::label( $page['path'] ),
				'route'       => (string) $route,
				'editableTsx' => true,
				'attributes'  => $attributes + self::$instance->component_attributes( $page ),
				'fields'      => $fields,
				'sections'    => $page['sections'] ?? array(),
				'required'    => array_keys( $fields ),
				'supports'    => array(
					'html'            => false,
					'inserter'        => false,
					'reusable'        => false,
					'multiple'        => false,
					// Each of these stores an attribute the page has no field for, and the save is refused.
					'anchor'          => false,
					'customClassName' => false,
					'customCSS'       => false,
					'lock'            => false,
					'renaming'        => false,
					'visibility'      => false,
				),
			);
		}

		return $out;
	}

	private static function attribute( array $field ): array {
		return match ( $field['kind'] ) {
			'list'   => array(
				'type'     => 'array',
				'minItems' => 1,
				'items'    => self::attribute( $field['item'] ),
			),
			'object' => array(
				'type'                 => 'object',
				'properties'           => array_map( self::attribute( ... ), $field['fields'] ),
				'additionalProperties' => false,
			),
			default  => array( 'type' => 'string' ),
		};
	}

	/** A pasted block in an ordinary post must never run the page or reveal any of its content. */
	public static function render_block( array $spec, array $attrs ): string {
		global $post;
		$router = AppRouter::instance();
		$route  = $spec['route'];
		$page   = self::$instance?->pages[ $route ] ?? null;
		if ( null === $page || null === $router || null !== self::$preview || ! Blocks::marking()
			|| ! $post instanceof \WP_Post || self::post_id( $route ) !== $post->ID ) {
			return '';
		}
		$self  = self::$instance;
		$known = $self->component_fields( $page );
		$texts = array_intersect_key( $attrs, $known );
		// The history also shows revisions saved before a field was found.
		$attrs = self::complete( $page, array_diff_key( $attrs, $known ) );
		if ( ! self::valid_attributes( $page, $attrs ) ) {
			return '';
		}
		foreach ( $texts as $name => $value ) {
			if ( ! self::fits( $known[ $name ][2], $value ) ) {
				return '';
			}
		}
		$shown = $self->visible( $route );
		$seen  = array_intersect_key( $known, $shown['values'] );
		$texts = array_intersect_key( $texts, $seen );
		// Saved text can contain a mark that someone wrote. Only the marks of this render bind a field.
		$bare_text = static function ( mixed &$value ): void {
			$value = is_string( $value ) ? Blocks::unmark( $value ) : $value;
		};
		array_walk_recursive( $attrs, $bare_text );
		array_walk_recursive( $texts, $bare_text );
		$nonce  = bin2hex( random_bytes( 6 ) );
		$fields = array_diff_key( $page['fields'], $shown['tested'] ) + array_map( static fn ( array $at ): array => $at[2], array_filter( $seen, static fn ( array $at ): bool => $self->provisioned( $at[0] ) ) );
		$render = static function ( array $marks ) use ( $route, $attrs, $texts, $nonce ): ?string {
			try {
				return self::render_with( $route, $attrs, $marks, $texts, $nonce );
			} catch ( \Throwable ) {
				return null;
			}
		};
		$plain  = $render( array() );
		if ( null === $plain ) {
			// A failure of the page itself is thrown here.
			return Blocks::own_marks( self::render_with( $route, $attrs, array(), $texts ), $nonce );
		}
		// A component can test a prop (`label === "sale"`) or use it as a key (`ICONS[label]`), which a
		// marked value never matches. Show only those without marks.
		$html = $render( $fields );
		$bare = Blocks::unmark( $plain );
		if ( null !== $html && Blocks::unmark( $html ) === $bare ) {
			return Blocks::own_marks( $html, $nonce );
		}
		$known = array_filter( $fields, static fn ( array $field ): bool => empty( $field['added'] ) && ( empty( $field['prop'] ) || ! isset( $field['on'] ) ) );
		if ( $render( array() ) !== $plain ) {
			// On a page that differs with every render nothing tells which they are.
			return Blocks::own_marks( $render( $known ) ?? $plain, $nonce );
		}
		$marks = array();
		$html  = $plain;
		self::add_marks( $render, $bare, array_filter( array( $known, array_diff_key( $fields, $known ) ) ), $marks, $html, self::mark_budget() );

		return Blocks::own_marks( $html, $nonce );
	}

	/**
	 * Marks what the page can show marked: a group that changes the page is tried again in halves.
	 *
	 * @param ?string     $plain The page without marks, or null when every render that works will do.
	 * @param list<array> $queue Groups of fields.
	 * @param callable    $more  Whether another render may be spent.
	 * @return array The fields that change the page by themselves.
	 */
	private static function add_marks( callable $render, ?string $plain, array $queue, array &$marks, string &$html, callable $more ): array {
		$tested = array();
		while ( array() !== $queue && $more() ) {
			$group = array_shift( $queue );
			$next  = $render( $marks + $group );
			if ( null !== $next && ( null === $plain || Blocks::unmark( $next ) === $plain ) ) {
				$html   = $next;
				$marks += $group;
			} elseif ( count( $group ) > 1 ) {
				array_push( $queue, ...self::halves( $group ) );
			} else {
				$tested += $group;
			}
		}

		return $tested;
	}

	/** Says, once per render, whether it may be spent. */
	private static function mark_budget(): callable {
		$used = 0;
		$end  = microtime( true ) + self::MARK_SECONDS;

		return static function () use ( &$used, $end ): bool {
			++$used;

			return $used <= self::MARK_RENDERS || ( $used <= self::MARK_RENDERS_FAST && microtime( true ) < $end );
		};
	}

	/** @return list<array> */
	private static function halves( array $group ): array {
		return count( $group ) > 1 ? array_chunk( $group, (int) ceil( count( $group ) / 2 ), true ) : array_filter( array( $group ) );
	}

	/** The page with these values. The fields in `$marks` carry their path for the editor. */
	private static function render_with( string $route, array $values, array $marks = array(), array $texts = array(), string $nonce = '' ): string {
		self::$preview = array(
			'blog'      => get_current_blog_id(),
			'route'     => $route,
			'values'    => $values,
			'texts'     => $texts,
			'marks'     => $marks,
			'nonce'     => $nonce,
			'evaluated' => array(),
		);
		// Two renders of the same values must give the same generated ids.
		Ui::reset();
		try {
			return AppRouter::instance()->render_tsx_preview( $route );
		} finally {
			self::$evaluated = self::$preview['evaluated'];
			self::$preview   = null;
		}
	}

	/** Whether these values break a page that renders with the ones it has. */
	private static function breaks_page( string $route, array $values, array $current, array $texts = array() ): bool {
		return self::breaks( $route, static fn () => self::render_with( $route, $values, array(), $texts ), static fn () => self::render_with( $route, $current ) );
	}

	/** Whether a page fails in this render, and not as it is now. */
	private static function breaks( string $page, callable $render, callable $now ): bool {
		$error = self::failure( $render );
		// Try again first: the page can depend on a service that failed once.
		if ( null === $error || null !== self::failure( $now ) || null === self::failure( $render ) ) {
			return false;
		}
		error_log( '[spacepress] ' . $page . ' save refused, the page fails with its values: ' . $error::class );

		return true;
	}

	private static function failure( callable $render ): ?\Throwable {
		// Nothing a page or plugin prints may reach the save response.
		ob_start();
		try {
			$render();
			return null;
		} catch ( DbError $error ) {
			// The database may have ended the save's transaction. Let the caller retry all of it.
			if ( $error->is_transient() ) {
				throw $error;
			}
			return $error;
		} catch ( \Throwable $error ) {
			return $error;
		} finally {
			ob_end_clean();
		}
	}

	/**
	 * Renders a page, as its code has it if its edits break it. A save checks the pages it can, but a
	 * text can be a lookup key on a page with any number of addresses, where only a visit tells.
	 *
	 * The version shown is the last one rendered, because a render also collects the page's scripts and
	 * preloads. What a page writes or requests as it renders happens for both.
	 */
	public static function with_edits( callable $render ): mixed {
		$outer        = self::$edited;
		self::$edited = false;
		try {
			return $render();
		} catch ( \Throwable $error ) {
			$status = self::answered( $error );
			// A preview has to fail, and only code redirects or guards. But an edit can be the key of what
			// was not found.
			if ( ! self::$edited || self::$from_code || null !== self::$preview || $error instanceof DbError || ( null !== $status && 404 !== $status ) ) {
				throw $error;
			}
			self::$from_code = true;
			try {
				$page = $render();
			} catch ( DbError $failure ) {
				throw $failure; // The caller may have to run the whole transaction again.
			} catch ( \Throwable $answer ) {
				if ( null === self::answered( $answer ) ) {
					throw $error; // No fault of the edits.
				}
				if ( self::answered( $answer ) !== $status ) {
					self::shown_from_code( $error );
				}
				throw $answer;
			} finally {
				self::$from_code = false;
			}
			self::shown_from_code( $error );

			return $page;
		} finally {
			self::$edited = self::$edited || $outer;
		}
	}

	/** The status of a stop that the router answers with a redirect or a missing page, not an error. */
	private static function answered( \Throwable $stop ): ?int {
		return $stop instanceof Halt || ( $stop instanceof HttpError && in_array( $stop->status, array( 401, 403, 404 ), true ) ) ? $stop->status : null;
	}

	private static function shown_from_code( \Throwable $error ): void {
		// It can also be a service that failed once, so no cache may keep this version,
		// and a live region asks again.
		Cache::withdraw();
		\SpacePress\Render\Live::unseen();
		error_log( '[spacepress] A page is shown without its edited text, which it fails with: ' . $error::class . ': ' . $error->getMessage() );
	}

	/** An edited value for the page being rendered. */
	private static function edited( mixed $value ): mixed {
		if ( null === $value || self::$from_code ) {
			return null;
		}
		self::$edited = true;

		return $value;
	}

	/** Compiled expressions use the original literal until an editor changes this source version. */
	private static function value( string $route, string $key, bool $displayed = false ): mixed {
		$self = self::$instance;
		if ( null !== $self && str_starts_with( $route, self::FILE ) ) {
			return $self->component_value( substr( $route, strlen( self::FILE ) ), $key, $displayed );
		}
		if ( ! isset( $self->pages[ $route ] ) ) {
			return null;
		}
		$blog = get_current_blog_id();
		if ( ( self::$preview['route'] ?? null ) === $route && self::$preview['blog'] === $blog ) {
			$value = self::$preview['values'][ $key ];
			$field = self::$preview['marks'][ $key ] ?? null;
			return null === $field ? $value : Blocks::mark( $value, $field, self::$preview['nonce'] . $key, $displayed );
		}
		// Every read, an unedited page's and a memoized one too: the first edit changes this render.
		Reads::option( $self->option( $route ) );
		if ( ! isset( $self->values[ $blog ][ $route ] ) ) {
			$entry                           = $self->entry( $route );
			$self->values[ $blog ][ $route ] = self::current( $self->pages[ $route ], $entry ) ? $entry['overrides'] : array();
		}

		return self::edited( $self->values[ $blog ][ $route ][ $key ] ?? null );
	}

	public static function text( string $route, string $key, string $literal, string $leading = '', string $trailing = '' ): string {
		return $leading . ( self::value( $route, $key, true ) ?? $literal ) . $trailing;
	}

	public static function attr( string $route, string $key, string $literal ): string {
		return self::value( $route, $key ) ?? $literal;
	}

	/** `$shown`: every value goes straight into JSX. A component that takes the list can test one. */
	public static function list( string $route, string $key, JsArray $literal, bool $shown = true ): JsArray {
		$items = self::value( $route, $key, $shown );

		return null === $items ? $literal : new JsArray( array_map( static fn ( $item ) => is_array( $item ) ? new JsObject( $item ) : $item, $items ) );
	}

	/**
	 * What a render read besides rows, without the edited text. Whether the redirect to a page's one
	 * address may be shared goes by this: the text shown there is no part of that redirect.
	 *
	 * @param list<string> $also
	 * @return list<string>
	 */
	public static function without_text( array $also ): array {
		$text = null === self::$instance ? null : 'option:' . self::$instance->prefix();

		return null === $text ? $also : array_values( array_filter( $also, static fn ( string $read ): bool => ! str_starts_with( $read, $text ) ) );
	}

	/**
	 * What a render of $route at $uri read besides rows, for the read index: a save names the page's own
	 * address itself, so its text needs no record there. Every other URL that shows the text does.
	 *
	 * @param list<string> $also
	 * @return list<string>
	 */
	public static function recorded( array $also, string $route, string $uri ): array {
		$page = self::$instance?->pages[ $route ] ?? null;
		if ( null === $page || wp_parse_url( home_url( AppRouter::address( $page['path'] ) ), PHP_URL_PATH ) !== $uri ) {
			return $also;
		}

		$self   = self::$instance;
		$owners = array( $route );
		// Every visit asks this, so it must not read who keeps the text of a file.
		foreach ( array_keys( $page['components'] ?? array() ) as $file ) {
			if ( isset( $self->files[ $file ] ) && ! $self->files[ $file ]['shared'] ) {
				$owners[] = self::FILE . $file;
			}
		}

		return array_values( array_diff( $also, array_map( static fn ( string $owner ): string => 'option:' . $self->option( $owner ), $owners ) ) );
	}

	public static function has_route( string $route ): bool {
		return isset( self::$instance?->pages[ $route ] ) && self::is_open( self::$instance->pages[ $route ] );
	}

	/** Whether the page opts in. Without that, edits from before still show and sync, and nobody can edit. */
	private static function is_open( array $page ): bool {
		return $page['open'] ?? true;
	}

	/** Whether the page has text to edit, and only lacks the line that allows it. */
	public static function could_open( string $route ): bool {
		return isset( self::$instance?->pages[ $route ] ) && ! self::has_route( $route );
	}

	public static function route_path_for_post( int $post_id ): ?string {
		$route = get_post_meta( $post_id, self::ROUTE_META, true );

		return is_string( $route ) && self::post_id( $route ) === $post_id ? self::$instance->pages[ $route ]['path'] : null;
	}

	/**
	 * The React pages this viewer may edit, including those nobody has opened yet, which have no post
	 * to list. Reading them creates nothing.
	 *
	 * @return list<array{path: string, title: string, id: ?int, link: string}>
	 */
	public static function editable_pages(): array {
		$router = AppRouter::instance();
		$found  = array();
		if ( null === $router || null !== AgentScope::current() ) {
			return $found;
		}
		foreach ( self::$instance?->pages ?? array() as $route => $page ) {
			$route = (string) $route;
			if ( self::has_route( $route ) && $router->can_edit_tsx( $route ) ) {
				$found[] = array(
					'path'  => $page['path'],
					'title' => self::label( $page['path'] ),
					'id'    => self::post_id( $route ),
					'link'  => home_url( AppRouter::address( $page['path'] ) ),
				);
			}
		}

		return $found;
	}

	/** The checks of a save that is not made now. What its answer may hold is of no use to a later one. */
	public static function checked( \WP_Post $post, object $prepared, \WP_REST_Request $request ): mixed {
		try {
			return apply_filters( 'rest_pre_insert_' . $post->post_type, $prepared, $request ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals -- Core's own filter.
		} finally {
			if ( null !== self::$instance ) {
				self::$instance->answering = array();
			}
		}
	}

	/**
	 * Runs $work with the leases of these documents. A save takes its lease before it opens its
	 * transaction, so whoever saves several in one has to take theirs first too, or each waits for the other.
	 *
	 * @param list<int> $ids
	 */
	public static function leased( array $ids, callable $work ): mixed {
		$self   = self::$instance;
		$routes = array();
		foreach ( null === $self ? array() : $ids as $id ) {
			$file  = get_post_meta( $id, self::FILE_META, true );
			$route = $self->is_record( $file, $id ) ? self::FILE . $file : get_post_meta( $id, self::ROUTE_META, true );
			if ( is_string( $route ) && '' !== $route ) {
				$routes[] = $route;
			}
		}
		sort( $routes );
		$run = array_reduce(
			array_reverse( array_unique( $routes ) ),
			static fn ( callable $next, string $route ): callable => static fn () => Migrator::locked(
				$self->plugin->connection(),
				$self->option( $route ),
				static function () use ( $self, $route, $next ): mixed {
					$self->leases[ $route ] = true;
					try {
						return $next();
					} finally {
						unset( $self->leases[ $route ] );
					}
				}
			),
			$work
		);

		return $run();
	}

	/**
	 * A copy names who read it. Someone else who publishes the same change needs a name of their own for
	 * the copy, and gets one only for text that they are shown too. The caller has checked that the
	 * document is still the one the change was made to.
	 */
	public static function reissue( int $id, array $params ): array {
		$self  = self::$instance;
		$text  = self::TEXT_TYPE === get_post_type( $id );
		$file  = $text ? get_post_meta( $id, self::FILE_META, true ) : null;
		$route = get_post_meta( $text ? (int) ( $params['sp_page'] ?? 0 ) : $id, self::ROUTE_META, true );
		$names = self::token_names( $params[ Rev::FIELD ] ?? null );
		if ( null === $self || ! is_string( $route ) || null === self::post_id( $route ) || ( $text && ! $self->is_record( $file, $id ) ) ) {
			throw new HttpError( 409, 'source_conflict', __( 'A page in this review has changed in code since. Open it and share the change again.' ) );
		}
		if ( array_diff( $names, $text ? $self->shown_of( $file, $route ) : array_keys( $self->visible( $route )['values'] ) ) ) {
			throw new HttpError( 403, 'review_hidden_text', __( 'This review changes text that you are not shown. Ask an administrator to publish it.' ) );
		}
		$save = $text ? $self->entry( self::FILE . $file )['save'] : $self->save_id( $route );

		return array( Rev::FIELD => self::token( get_post( $id ), $save, $names ) ) + $params;
	}

	/**
	 * Shows a document that nobody saved in the rest of this request, on every page that has its text.
	 * False when the code no longer has what it holds.
	 *
	 * @param array<string, string> $held Post fields, as {@see validate_save()} and {@see validate_text()} prepare them.
	 */
	public static function show_held( int $id, array $held ): bool {
		$self = self::$instance;
		$blog = get_current_blog_id();
		$type = get_post_type( $id );
		$file = get_post_meta( $id, self::FILE_META, true );
		if ( null === $self ) {
			return false;
		}
		if ( self::TEXT_TYPE === $type ) {
			$texts = $self->is_record( $file, $id ) ? $self->stored_texts( $file, $held['post_content'] ?? '', $id ) : null;
			if ( null !== $texts ) {
				$self->values[ $blog ][ self::FILE . $file ] = $texts;
			}
			return null !== $texts;
		}
		$route = self::route_of( $id );
		if ( self::POST_TYPE !== $type || null === $route ) {
			return false;
		}
		$page  = $self->pages[ $route ];
		$attrs = self::document( $page, $held['post_content'] ?? '' );
		if ( null === $attrs ) {
			return false;
		}
		$self->values[ $blog ][ $route ] = array_intersect_key( $attrs, $page['fields'] );
		foreach ( $self->own_files( $page ) as $own ) {
			$texts = $self->stored_texts( $own, $held['post_excerpt'] ?? '', $id );
			if ( null !== $texts ) {
				$self->values[ $blog ][ self::FILE . $own ] = $texts;
			}
		}

		return true;
	}

	/** Discovery is read-only. Only a deliberate editor launch can provision or refresh a post. */
	public static function post_id( string $route ): ?int {
		$self = self::$instance;
		if ( ! self::has_route( $route ) ) {
			return null;
		}
		$entry = $self->stored( $route );
		$id    = $entry['post'] ?? null;

		return null !== $id && self::current( $self->pages[ $route ], $entry ) && null === $self->revived( $route )
			&& self::can_access( $route, $id ) ? $id : null;
	}

	/** The route whose document this is now. */
	private static function route_of( int $id ): ?string {
		$route = get_post_meta( $id, self::ROUTE_META, true );

		return is_string( $route ) && self::post_id( $route ) === $id ? $route : null;
	}

	private static function route_document( string $route, int $id ): ?\WP_Post {
		$post = get_post( $id );

		return self::POST_TYPE === $post?->post_type && 'private' === $post->post_status
			&& get_post_meta( $id, self::ROUTE_META, true ) === $route ? $post : null;
	}

	private static function can_access( string $route, int $id ): bool {
		return null !== self::route_document( $route, $id )
			&& current_user_can( 'read_post', $id ) && current_user_can( 'edit_post', $id );
	}

	public static function ensure_post( string $route ): ?int {
		$self = self::$instance;
		if ( ! self::has_route( $route ) || ! current_user_can( 'edit_pages' ) || ! current_user_can( 'publish_pages' )
			|| ! AgentScope::may( 'write' ) || ! AppRouter::instance()?->can_edit_tsx( $route ) ) {
			return null;
		}

		$id = self::post_id( $route );
		if ( null === $id || ! self::has_document( $self->pages[ $route ], $id ) ) {
			$id = Migrator::locked( $self->plugin->connection(), $self->option( $route ), fn () => $self->open( $route ) );
		}
		if ( null !== $id ) {
			$self->provision( $route, $id );
			$self->record_texts( $route, $id );
			$post = get_post( $id );
			TsxEditorParser::open( $post, self::token( $post, $self->save_id( $route ), array() ) );
		}

		return $id;
	}

	/** A request on another version can stop after it wrote the document and before it stored the entry. */
	private static function has_document( array $page, int $id ): bool {
		$post = get_post( $id );

		return $post instanceof \WP_Post && null !== self::document( $page, $post->post_content );
	}

	private function open( string $route ): ?int {
		// Another editor may have created the post while we waited for the lease.
		wp_cache_delete( 'alloptions', 'options' );
		$this->require_readable( $this->option( $route ) );
		$page     = $this->pages[ $route ];
		$entry    = $this->stored( $route );
		$revived  = $this->revived( $route );
		$older    = array() === $entry ? self::older_document( self::POST_TYPE, self::ROUTE_META, $route ) : 0;
		$id       = $entry['post'] ?? $older;
		$current  = false;
		if ( $id && ( self::POST_TYPE !== get_post_type( $id ) || get_post_meta( $id, self::ROUTE_META, true ) !== $route ) ) {
			// A deleted or unrelated document does not erase the edits in the entry.
			$id = 0;
		}
		if ( $id && current_user_can( 'edit_post', $id ) ) {
			$this->take_out_of_trash( $id );
		}
		if ( $id ) {
			if ( ! self::can_access( $route, $id ) ) {
				return null;
			}
			$current = self::current( $page, $entry ) && null === $revived;
			if ( $current && self::has_document( $page, $id ) ) {
				return $id;
			}
		}
		// A redeploy may have incorporated all the edits. Never overwrite an unsynced conflict.
		if ( ! $current && ( self::pending( $page, $entry ) || $this->is_held( $route, $page ) ) ) {
			throw new HttpError( 409, 'source_conflict', 'Sync the pending page edits before editing this version.' );
		}
		$shown = ( $current ? $entry : $revived )['overrides'] ?? array();
		$attrs = array( self::SOURCE => $page['sourceHash'] );
		foreach ( $page['fields'] as $key => $field ) {
			$attrs[ $key ] = $shown[ $key ] ?? $field['default'];
		}
		if ( $id ) {
			$this->keep_lost_texts( $id );
		}
		if ( $older ) {
			self::log_lost( $this->option( $route ), $older );
			$this->keep_document( $older );
		} elseif ( ! empty( $entry['overrides'] ) ) {
			// The saved edits, as a document of the code they were made to.
			$saved = self::storable( get_comment_delimited_block_content( $page['block'], $entry['overrides'] + array( self::SOURCE => $entry['sourceHash'] ) + $attrs, '' ) );
			// Compare the values as the table and JSON return them.
			$wanted = array_intersect_key( self::attributes_in( $saved ), $entry['overrides'] );
			$keep   = fn ( int $post_id ) => $this->keep_text( $post_id, 'post_content', $saved, static fn ( \WP_Post $copy ): bool => array_intersect_key( self::attributes_in( $copy->post_content ), $wanted ) === $wanted );
			if ( $id ) {
				$keep( $id );
			} else {
				$id = $this->recover_document(
					array(
						'post_type'    => self::POST_TYPE,
						'post_status'  => 'private',
						'post_title'   => self::label( $page['path'] ),
						'post_content' => $saved,
					),
					self::ROUTE_META,
					$route,
					$keep
				);
				if ( is_wp_error( $id ) || ! $id ) {
					return null;
				}
			}
		}
		$data = array(
			'ID'           => $id,
			'post_type'    => self::POST_TYPE,
			'post_status'  => 'private',
			'post_title'   => self::label( $page['path'] ),
			// protect_post() trims an existing document, and refuses one that lost a field.
			'post_content' => $id ? get_comment_delimited_block_content( $page['block'], $attrs, '' ) : self::stored_content( $page, $attrs ),
		);
		$id   = self::write_document( $data );
		if ( is_wp_error( $id ) || ! $id ) {
			return null;
		}
		if ( $current ) {
			return $id;
		}
		update_post_meta( $id, self::ROUTE_META, wp_slash( $route ) );
		// A page without a text of its own has none that could be missing.
		$more = array_filter( array( 'older' => array() !== $page['fields'] && ( $older > 0 || ! empty( $entry['older'] ) ) ) );
		$this->store( $route, $id, $shown, null, $more + $this->succession( $page, $entry, $revived ) );

		return $id;
	}

	/**
	 * The document from before its saved edits were lost: a database export can mask the option, and
	 * someone can delete it. Its history still has the texts, which a new document would hide.
	 */
	private static function older_document( string $type, string $meta, string $value ): int {
		foreach ( array( 'private', 'trash' ) as $status ) {
			$ids = get_posts(
				array(
					'post_type'   => $type,
					'post_status' => $status,
					'meta_key'    => $meta, // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_key -- Only when an editor opens a text without saved edits.
					'meta_value'  => $value, // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_value -- As above.
					'orderby'     => 'ID',
					'numberposts' => -1,
					'fields'      => 'ids',
				)
			);
			foreach ( $ids as $id ) {
				// The database can compare without regard to case.
				if ( get_post_meta( $id, $meta, true ) === $value ) {
					return $id;
				}
			}
		}

		return 0;
	}

	/** Its text is the page's, whoever threw it away. This changes no text, so it is no save. */
	private function take_out_of_trash( int $id ): void {
		if ( 'trash' !== get_post_status( $id ) ) {
			return;
		}
		$wpdb = $this->plugin->connection()->wpdb();
		$wpdb->update( $wpdb->posts, array( 'post_status' => 'private' ), array( 'ID' => $id ) );
		clean_post_cache( $id );
	}

	/**
	 * Opening the editor is about to replace text that may be nowhere else, so a revision must have it.
	 * The document lacks it when someone restored only the options, or deleted the document.
	 *
	 * @param callable(\WP_Post): bool $has
	 */
	private function keep_text( int $id, string $part, string $content, callable $has ): void {
		if ( self::in_history( $id, $has ) ) {
			return;
		}
		$db = $this->plugin->connection();
		$db->transaction(
			function () use ( $db, $id, $part, $content, $has ): void {
				$db->touchPost( $id );
				$before = get_post( $id );
				if ( $before instanceof \WP_Post && ! $has( $before ) ) {
					$this->keep_document( $id );
					$this->write_text( $id, $part, $content );
				}
				// Core or a plugin can refuse a revision or leave out the text it should preserve.
				$revision = _wp_put_post_revision( $id );
				$copy     = is_int( $revision ) && $revision > 0 ? get_post( $revision ) : null;
				if ( $copy instanceof \WP_Post && $has( $copy ) ) {
					$this->make_newest( $id, $revision );
					return;
				}
				error_log( "[spacepress] Document $id could not keep its earlier text as a revision, so it was not opened for new edits." );
				throw new HttpError( 500, 'tsx_save_failed', __( 'The earlier text of this page could not be kept, so it was not replaced. Ask an administrator to check the site log.' ) );
			}
		);
	}

	/** Core dates a revision like its document, and deletes the oldest first. A restored document can be older than its history. */
	private function make_newest( int $id, int $revision ): void {
		$newest = current( wp_get_post_revisions( $id ) );
		if ( ! $newest || $newest->ID === $revision ) {
			return;
		}
		$wpdb = $this->plugin->connection()->wpdb();
		$wpdb->update(
			$wpdb->posts,
			array(
				'post_date'     => $newest->post_date,
				'post_date_gmt' => $newest->post_date_gmt,
			),
			array( 'ID' => $revision )
		);
		clean_post_cache( $revision );
	}

	/** A revision with the document as it is now. */
	private function keep_document( int $id ): void {
		// A plugin can add to what a revision holds.
		$text  = static function ( string $content ) use ( $id ): array|string {
			$attrs = self::attributes_in( $content );
			// A document of an earlier runtime holds the texts that a revision of it only names.
			if ( is_string( $attrs[ self::STORED ] ?? null ) ) {
				$attrs[ self::STORED ] = self::copies( $id )[ $attrs[ self::STORED ] ] ?? $attrs[ self::STORED ];
			}

			return array() === $attrs ? $content : $attrs;
		};
		$texts = static fn ( \WP_Post $copy ): array => array( $text( $copy->post_content ), $text( $copy->post_excerpt ) );
		$now   = get_post( $id );
		$this->keep_text( $id, 'post_content', $now->post_content, static fn ( \WP_Post $copy ): bool => $texts( $copy ) === $texts( $now ) );
	}

	/** Whether one of the newest revisions has it, which the next saves do not push out. */
	private static function in_history( int $id, callable $has ): bool {
		$left = self::RECENT;
		foreach ( wp_get_post_revisions( $id ) as $revision ) {
			if ( wp_is_post_autosave( $revision ) ) {
				continue;
			}
			if ( $has( $revision ) ) {
				return true;
			}
			if ( 0 === --$left ) {
				return false;
			}
		}

		return false;
	}

	private static function log_lost( string $key, int $id ): void {
		error_log( "[spacepress] The option $key has no saved edits that can be used, so the text of the code shows. Document $id or its history can still have them." );
	}

	/** Require one complete block, rejecting stale tabs as well as added or malformed fields. */
	private static function document( array $page, string $content, ?array $stored = null, ?array &$texts = null ): ?array {
		// Validate the bytes supplied by the writer, without decorating an opened copy.
		$blocks = ( new \WP_Block_Parser() )->parse( trim( $content ) );
		if ( 1 !== count( $blocks ) || $page['block'] !== $blocks[0]['blockName'] || '' !== $blocks[0]['innerHTML'] || $blocks[0]['innerBlocks'] ) {
			return null;
		}
		$attrs = $blocks[0]['attrs'];
		if ( ! is_array( $attrs ) ) {
			return null;
		}
		// A restored revision still has it.
		unset( $attrs[ self::GONE ] );
		if ( null !== $texts ) {
			$own   = self::$instance->component_fields( $page, false );
			$texts = array_intersect_key( $attrs, $own );
			$attrs = array_diff_key( $attrs, $own );
			foreach ( $texts as $name => $value ) {
				if ( ! self::fits( $own[ $name ][2], $value ) ) {
					return null;
				}
			}
		}
		$attrs = self::complete( $page, $attrs, $stored ?? array() );

		return self::valid_attributes( $page, $attrs ) ? $attrs : null;
	}

	/**
	 * A newer compiler can find more fields in the same source. A document stores such a field only
	 * once an editor changes it, so the earlier build can still read the rest. Without it, the field
	 * has its value in the code. A field the stored copy has is never filled in: the writer lost it.
	 */
	private static function complete( array $page, array $attrs, array $stored = array() ): array {
		foreach ( array_diff_key( $page['fields'], $attrs, $stored ) as $key => $field ) {
			if ( ! empty( $field['added'] ) ) {
				$attrs[ $key ] = $field['default'];
			}
		}

		return $attrs;
	}

	private static function stored_content( array $page, array $attrs ): string {
		unset( $attrs[ Rev::FIELD ] );
		foreach ( $page['fields'] as $key => $field ) {
			if ( ! empty( $field['added'] ) && ( $attrs[ $key ] ?? null ) === $field['default'] ) {
				unset( $attrs[ $key ] );
			}
		}

		return get_comment_delimited_block_content( $page['block'], $attrs, '' );
	}

	/** Core restores a revision by writing its content back, which can predate a field. */
	private static function is_revision_content( int $id, string $content ): bool {
		foreach ( wp_get_post_revisions( $id ) as $revision ) {
			if ( $revision->post_content === $content ) {
				return true;
			}
		}

		return false;
	}

	private static function stored_attributes( int $id ): array {
		return self::attributes_in( get_post( $id )->post_content );
	}

	private static function attributes_in( string $content ): array {
		return ( new \WP_Block_Parser() )->parse( $content )[0]['attrs'] ?? array();
	}

	private static function valid_attributes( array $page, array $attrs ): bool {
		if ( ( $attrs[ self::SOURCE ] ?? null ) !== $page['sourceHash'] ) {
			return false;
		}
		if ( array_key_exists( Rev::FIELD, $attrs ) && ! is_string( $attrs[ Rev::FIELD ] ) ) {
			return false;
		}
		unset( $attrs[ self::SOURCE ], $attrs[ Rev::FIELD ] );

		return self::valid_object( $page['fields'], $attrs );
	}

	private static function valid_object( array $fields, array $values ): bool {
		if ( count( $values ) !== count( $fields ) ) {
			return false;
		}
		foreach ( $fields as $key => $field ) {
			if ( ! self::fits( $field, $values[ $key ] ?? null ) ) {
				return false;
			}
		}

		return true;
	}

	private static function fits( array $field, mixed $value ): bool {
		if ( 'object' === $field['kind'] ) {
			return is_array( $value ) && self::valid_object( $field['fields'], $value );
		}
		if ( 'list' === $field['kind'] ) {
			if ( ! is_array( $value ) || array() === $value || ! array_is_list( $value ) ) {
				return false;
			}
			foreach ( $value as $item ) {
				if ( ! self::fits( $field['item'], $item ) ) {
					return false;
				}
			}

			return true;
		}

		return is_string( $value ) && ( 'text' === $field['kind'] || Html::safeUrl( $value ) );
	}

	/** Gutenberg needs the saved revision independent of the block attributes in its undo history. */
	public function prepare_edit( \WP_REST_Response $response, \WP_Post $post, \WP_REST_Request $request ): \WP_REST_Response {
		if ( 'edit' === $request['context'] && isset( $response->data['content']['raw'] ) ) {
			$route = get_post_meta( $post->ID, self::ROUTE_META, true );
			$entry = $this->entry( $route );
			$page  = $this->pages[ $route ] ?? null;
			$attrs = null === $page ? null : self::document( $page, $post->post_content );
			if ( null !== $attrs && ( $entry['post'] ?? null ) === $post->ID ) {
				// A save answers with the fields it was sent. Finding them again would render the page.
				$saved                            = $this->answering[ $post->ID ] ?? null;
				$texts                            = $this->given_texts( $route, null, $saved );
				$revision                         = self::token( $post, $this->save_id( $route ), array_keys( $texts ) );
				$attrs                           += $texts;
				$attrs[ Rev::FIELD ]              = $revision;
				$response->data                  += null === $saved ? $this->describe_components( $route ) : array();
				$response->data[ Rev::FIELD ]     = $revision;
				$response->data['content']['raw'] = get_comment_delimited_block_content( $page['block'], $attrs, '' );
			}
		}

		return $response;
	}

	/** The history previews and restores a revision from this copy. Give it every field, as an opened document has. */
	public function prepare_revision( mixed $response, \WP_Post $revision, \WP_REST_Request $request ): mixed {
		// Another plugin's answer for the revision.
		if ( ! $response instanceof \WP_REST_Response ) {
			return $response;
		}
		if ( self::TEXT_TYPE === get_post_type( $revision->post_parent ) ) {
			return $this->prepare_text_revision( $response, $revision, $request );
		}
		$route = get_post_meta( $revision->post_parent, self::ROUTE_META, true );
		$page  = $this->pages[ $route ] ?? null;
		if ( 'edit' === $request['context'] && null !== $page && isset( $response->data['content']['raw'] ) ) {
			$attrs = self::document( $page, $revision->post_content );
			if ( null !== $attrs ) {
				$attrs                           += $this->given_texts( $route, $revision ) + ( self::gone( $revision->post_excerpt, $revision->post_parent ) ? array( self::GONE => true ) : array() );
				$response->data['content']['raw'] = get_comment_delimited_block_content( $page['block'], $attrs, '' );
			}
		}

		return $response;
	}

	/** After core checks permissions, hold the route's existing lease through validation and publication. */
	public function dispatch_save( mixed $result, \WP_REST_Request $request, string $pattern, array $handler ): mixed {
		if ( null !== $result || ! in_array( $request->get_method(), array( 'POST', 'PUT', 'PATCH' ), true )
			|| ! preg_match( '#^/wp/v2/(' . self::REST_BASE . '|' . self::TEXT_BASE . ')/\d+/?$#i', $request->get_route() ) ) {
			return $result;
		}
		$id    = (int) $request['id'];
		$file  = get_post_meta( $id, self::FILE_META, true );
		$route = $this->is_record( $file, $id ) ? self::FILE . $file : get_post_meta( $id, self::ROUTE_META, true );
		if ( ! is_string( $route ) || ( ! self::has_route( $route ) && ! str_starts_with( $route, self::FILE ) ) ) {
			return $result;
		}
		$db    = $this->plugin->connection();
		$fresh = function () use ( $id ): void {
			// The permission check may have cached the previous editor's copy.
			wp_cache_delete( $id, 'posts' );
			wp_cache_delete( 'alloptions', 'options' );
			$this->values = array();
			$this->seen   = array();
		};
		$save  = static function () use ( $fresh, $request, $handler ) {
			$fresh();
			$response = $handler['callback']( $request );
			// Core can refuse additional fields after it has already updated the post.
			if ( is_wp_error( $response ) ) {
				throw new HttpError( (int) ( $response->get_error_data()['status'] ?? 500 ), (string) $response->get_error_code(), $response->get_error_message() );
			}

			return $response;
		};
		try {
			$fresh();
			// Pages can wait for other services, so render them before anything is locked. The save
			// refuses a copy that changed since.
			$broken = str_starts_with( $route, self::FILE ) ? $this->breaking_text( $file, $request ) : $this->breaking_save( $route, $id, $request );
			if ( null !== $broken ) {
				return $broken;
			}
			if ( self::has_route( $route ) && null === $request['content'] && null === $request->get_param( Rev::FIELD ) ) {
				// Without the revision of a copy, only a render tells which text the answer may hold.
				$this->answering[ $id ] = array_keys( $this->visible( $route )['values'] );
			}

			$failed   = static function ( \Throwable $error ) use ( $id ): void {
				error_log( '[spacepress] TSX page ' . $id . ' committed but a callback failed: ' . $error::class );
			};
			$commit   = static fn () => $db->isolatingAfterCommit( $failed, static fn () => $db->transaction( $save ) );
			$response = isset( $this->leases[ $route ] ) ? $commit() : Migrator::locked( $db, $this->option( $route ), $commit );
			if ( self::has_route( $route ) && $response instanceof \WP_REST_Response && isset( $response->data[ Rev::FIELD ] ) ) {
				try {
					// Renders the page, so not before everything is unlocked.
					$response->data += $this->describe_components( $route );
				} catch ( \Throwable $error ) {
					$failed( $error ); // The editor keeps what it has.
				}
			}

			return $response;
		} catch ( LockBusy ) {
			return new \WP_Error( 'sp_locked', __( 'Another save is in progress. Try again shortly.' ), array( 'status' => 409 ) );
		} catch ( \Throwable $e ) {
			return CoreAccess::problemError( $e );
		} finally {
			// Only this save's own answer. A later read in the request names its page again.
			$this->answering = array();
		}
	}

	public function validate_save( object $prepared, \WP_REST_Request $request ): object {
		if ( is_wp_error( $prepared ) ) {
			return $prepared;
		}
		$route = get_post_meta( $prepared->ID ?? 0, self::ROUTE_META, true );
		if ( ! is_string( $route ) || ! self::has_route( $route ) || self::post_id( $route ) !== ( $prepared->ID ?? 0 )
			|| 'private' !== ( $prepared->post_status ?? 'private' ) ) {
			return new \WP_Error( 'source_conflict', __( 'Open the current page before saving.' ), array( 'status' => 409 ) );
		}
		if ( ! isset( $prepared->post_content ) ) {
			$expected = $request->get_param( Rev::FIELD );
			$given    = self::token_names( $expected );
			if ( null !== $expected ) {
				if ( self::token( get_post( $prepared->ID ), $this->save_id( $route ), $given ) !== $expected ) {
					return self::stale();
				}
				$this->answering[ $prepared->ID ] = $given;
			}
			// The live text can be newer than the document's.
			$prepared->post_excerpt = $this->own_texts( $this->pages[ $route ] );
			return $prepared;
		}
		$page  = $this->pages[ $route ];
		$texts = array();
		$attrs = self::document( $page, $prepared->post_content, self::stored_attributes( $prepared->ID ), $texts );
		// Undo can restore old block attributes. Gutenberg sends the saved revision separately.
		$expected = $request->get_param( Rev::FIELD ) ?? ( $attrs[ Rev::FIELD ] ?? null );
		// Core keeps private autosaves as per-user revisions, separate from the live post.
		$autosave = 1 === preg_match( '#/autosaves/?$#i', $request->get_route() );
		$given    = self::token_names( $expected );
		$stale    = ! $autosave
			&& self::token( get_post( $prepared->ID ), $this->save_id( $route ), $given ) !== $expected;
		// An older copy can also lack a field. Reloading is what helps there.
		if ( $stale && ( null !== $attrs || null !== $expected ) ) {
			return self::stale();
		}
		// Exactly the component text this copy was read with: more was never shown, less was lost.
		if ( $autosave ) {
			$texts = array_intersect_key( $texts ?? array(), $this->visible( $route )['values'] );
		} elseif ( array_diff( $given, array_keys( $texts ) ) || array_diff( array_keys( $texts ), $given ) ) {
			$attrs = null;
		}
		if ( null === $attrs ) {
			return new \WP_Error( 'invalid_tsx_page', __( 'Check the page fields and links, then reopen the page if its code has changed.' ), array( 'status' => 422 ) );
		}
		if ( ! $autosave ) {
			$this->answering[ $prepared->ID ] = $given;
		}
		unset( $attrs[ Rev::FIELD ] );
		// protect_post() needs every field, to tell one that was reverted from one that was lost.
		$prepared->post_content = $autosave ? self::stored_content( $page, $attrs ) : get_comment_delimited_block_content( $page['block'], $attrs, '' );
		$prepared->post_excerpt = $this->own_texts( $page, $texts );

		return $prepared;
	}

	private static function stale(): \WP_Error {
		return new \WP_Error( 'sp_stale_revision', __( 'This page has changed. Copy your edits, reload the page, then reapply them.' ), array( 'status' => 409 ) );
	}

	/**
	 * The refusal of a save that a page cannot be shown with. Null for a copy that the save itself refuses.
	 */
	private function breaking_save( string $route, int $id, \WP_REST_Request $request ): ?\WP_Error {
		$content = $request['content'];
		$content = is_array( $content ) ? ( $content['raw'] ?? null ) : $content;
		$page    = $this->pages[ $route ];
		$stored  = self::stored_attributes( $id );
		$texts   = array();
		$attrs   = is_string( $content ) ? self::document( $page, $content, $stored, $texts ) : null;
		$given   = $request->get_param( Rev::FIELD ) ?? ( $attrs[ Rev::FIELD ] ?? null );
		if ( null === $attrs || self::token( get_post( $id ), $this->save_id( $route ), self::token_names( $given ) ) !== $given ) {
			return null;
		}
		$fields  = $this->component_fields( $page, false );
		$changed = array();
		foreach ( array_intersect_key( $texts, $fields ) as $name => $value ) {
			[ $file, $key, $field ] = $fields[ $name ];
			if ( ( $this->component_overrides( $file )[ $key ] ?? $field['default'] ) !== $value ) {
				$changed[ $name ] = $value;
			}
		}
		if ( self::breaks_page( $route, $attrs, self::complete( $page, $stored ), $changed ) ) {
			return new \WP_Error( 'invalid_tsx_page', __( 'The page cannot be shown with these values. Undo your last change, then save again.' ), array( 'status' => 422 ) );
		}

		return $this->breaks_others( $fields, $changed )
			? new \WP_Error( 'invalid_tsx_page', __( 'Visitors would not see the page with these values. Undo your last change, then save again.' ), array( 'status' => 422 ) )
			: null;
	}

	/**
	 * Also cover classic saves and revision restores, which skip the REST controller. This sees every
	 * post of the site: core takes `$sent` as an object or a query string too, and a plugin can have
	 * put anything in place of `$data`.
	 */
	public function protect_post( mixed $data, array $postarr = array(), mixed $sent = array() ): mixed {
		if ( ! is_array( $data ) || ! isset( $data['post_type'] ) ) {
			return $data;
		}
		$data = $this->protected_post( $data, $postarr, wp_parse_args( $sent ) );
		$id   = (int) ( 'revision' === $data['post_type'] ? $data['post_parent'] ?? 0 : $postarr['ID'] ?? 0 );
		$type = 'revision' === $data['post_type'] ? get_post_type( $id ) : $data['post_type'];
		if ( self::POST_TYPE !== $type && self::TEXT_TYPE !== $type ) {
			return $data;
		}
		$part = self::POST_TYPE === $type ? 'post_excerpt' : 'post_content';

		// A new document has no meta yet, and this runtime writes none with text.
		return $id > 0 && isset( $data[ $part ] ) ? array( $part => wp_slash( $this->put_away( wp_unslash( $data[ $part ] ), $id ) ) ) + $data : $data;
	}

	private function protected_post( array $data, array $postarr, array $sent ): array {
		if ( self::TEXT_TYPE === $data['post_type'] ) {
			return $this->protect_text( $data, $postarr, $sent );
		}
		if ( 'revision' === $data['post_type'] ) {
			$parent = get_post( $data['post_parent'] );
			if ( ! in_array( $parent?->post_type, array( self::POST_TYPE, self::TEXT_TYPE ), true ) ) {
				return $data;
			}
			// Someone restores what the history holds, so nothing else may be moved or written into it.
			$stored = empty( $postarr['ID'] ) ? null : get_post( (int) $postarr['ID'] );
			if ( null !== $stored && ( 'revision' !== $stored->post_type || $stored->post_parent !== $parent->ID ) ) {
				$data['post_parent'] = 'revision' === $stored->post_type ? $stored->post_parent : 0;
				return $data;
			}
			if ( str_contains( $data['post_name'], '-autosave' ) ) {
				return $this->protect_autosave( $data, $parent, $sent );
			}
			foreach ( array( 'post_content', 'post_excerpt' ) as $part ) {
				$data[ $part ] = wp_slash( ( $stored ?? $parent )->$part );
			}
			return $data;
		}
		if ( self::POST_TYPE !== $data['post_type'] ) {
			return $data;
		}
		$data['post_status'] = 'private';
		$data['post_parent'] = 0;
		if ( ! empty( $postarr['ID'] ) ) {
			$id       = (int) $postarr['ID'];
			$route    = get_post_meta( $id, self::ROUTE_META, true );
			$page     = $this->pages[ $route ] ?? null;
			$document = get_post( $id );
			$incoming = $this->unfiltered( $document, 'post_content', $data, $sent );
			$stored   = self::is_revision_content( $id, $incoming ) ? array() : self::stored_attributes( $id );
			$attrs    = null === $page ? null : self::document( $page, $incoming, $stored );
			if ( null === $attrs ) {
				$data['post_content'] = wp_slash( $document->post_content );
			} else {
				$data['post_content'] = wp_slash( self::stored_content( $page, $attrs ) );
			}
			if ( null !== $page ) {
				$data['post_title']   = wp_slash( self::label( $page['path'] ) );
				$data['post_excerpt'] = wp_slash( $this->restored_texts( $page, $id, $this->unfiltered( $document, 'post_excerpt', $data, $sent ) ) );
			}
			$this->track_write( $id, $route );
		}

		return $data;
	}

	/**
	 * Core caches the new post before save_post and before any override filters run.
	 * Track the write even if a hook stops it before on_save() reaches store().
	 */
	private function track_write( int $id, mixed $owner ): void {
		$blog = get_current_blog_id();
		$this->plugin->connection()->onRollback(
			function () use ( $blog, $id, $owner ): void {
				$this->seen = array();
				// Connection already cleared posts on the blog that rolled back.
				if ( get_current_blog_id() === $blog ) {
					return;
				}
				unset( $this->values[ $blog ][ $owner ] );
				try {
					Runtime::on_blog( $blog, static fn () => clean_post_cache( $id ) );
				} catch ( \Throwable $error ) {
					// Keep the original save error and let the other rollback callbacks run.
					error_log( '[spacepress] TSX page ' . $id . ' rolled back but cache cleanup failed: ' . $error::class );
				}
			}
		);
		wp_save_post_revision( $id );
	}

	public function on_save( int $id, \WP_Post $post ): void {
		if ( self::TEXT_TYPE === $post->post_type ) {
			$this->on_text_save( $post );
			return;
		}
		if ( self::POST_TYPE !== $post->post_type || 'private' !== $post->post_status ) {
			return;
		}
		$route = get_post_meta( $id, self::ROUTE_META, true );
		$page  = $this->pages[ $route ] ?? null;
		if ( null === $page || self::post_id( $route ) !== $id ) {
			return;
		}
		$attrs = self::document( $page, $post->post_content );
		if ( null === $attrs ) {
			return;
		}
		$entry     = $this->entry( $route );
		$overrides = array();
		foreach ( $page['fields'] as $key => $field ) {
			// Preserve a deliberate revert even when a previous sync already pulled the first edit.
			if ( $field['default'] !== $attrs[ $key ] || isset( $entry['overrides'][ $key ] ) ) {
				$overrides[ $key ] = $attrs[ $key ];
			}
		}
		foreach ( $this->own_files( $page ) as $file ) {
			$texts = $this->stored_texts( $file, $post->post_excerpt, $id );
			if ( null !== $texts ) {
				$this->store_texts( $file, $texts );
			}
		}
		// The same text saved again still purges: the last purge may not have reached the host.
		if ( $overrides !== $entry['overrides'] ) {
			$this->store( $route, $id, $overrides, $entry, array_intersect_key( $entry, array( 'before' => true ) ) );
			// The dispatch job and its Action Scheduler delivery must commit with the document.
			GitDispatch::notify();
		}
		// Purges collects URLs now and flushes them only after the transaction commits.
		// The page's own address needs no record, and copies cached before text was recorded have none.
		$url = home_url( $page['path'] );
		Purges::announce( array( $url, trailingslashit( $url ) ) );
		Cache::pageWritten( $page['path'] );
		Cache::optionWritten( $this->option( $route ) );
	}

	public static function can_export(): bool {
		return null !== self::$instance && is_user_logged_in() && null !== CoreAccess::viewer()
			&& current_user_can( 'edit_pages' ) && current_user_can( 'publish_pages' ) && AgentScope::may( 'personal' )
			&& ( array() !== self::$instance->pages || array() !== self::$instance->left_behind() );
	}

	/** Bounded like ContentPages::changes(), with offsets relative to the TSX routes. */
	public static function changes( int $after = 0, bool $history = false, int $limit = 50, bool $components = true ): array {
		if ( ! self::can_export() ) {
			throw Access::deny( CoreAccess::viewer()?->user, 'sync pages' );
		}
		$self    = self::$instance;
		$records = array();
		$seen    = 0;
		foreach ( array_slice( $self->pages, $after, $limit, true ) as $route => $page ) {
			$route   = (string) $route;
			$waiting = $self->waiting( $route, $page );
			$entry   = $self->stored( $route ); // It names the document, whichever edits wait.
			$has     = null !== self::route_document( $route, $entry['post'] ?? 0 );
			++$seen;
			// Nobody can open the document of a page that no longer opts in, and its history with it. Its
			// edits go to whoever could open it before: a page can hold a text that it shows to staff only.
			$may = self::is_open( $page )
				? ( $has ? self::can_access( $route, $entry['post'] ) : ! $history && current_user_can( 'edit_others_pages' ) && AppRouter::instance()?->can_edit_tsx( $route ) )
				: ! $history && current_user_can( 'edit_private_pages' ) && current_user_can( 'read_private_pages' );
			if ( $may && $self->is_damaged( $self->option( $route ) ) ) {
				throw self::unreadable_export( $self->option( $route ), $page['file'] );
			}
			if ( ! $may || array() === $waiting ) {
				continue;
			}
			$record = array(
				'kind'  => 'tsx',
				'route' => $route,
				'file'  => $page['file'],
			);
			if ( $history ) {
				$post      = get_post( $entry['post'] );
				$records[] = $record + array(
					'postId'     => $post->ID,
					'title'      => $post->post_title,
					'modifiedAt' => str_replace( ' ', 'T', $post->post_modified_gmt ) . '.000Z',
					'revisions'  => RevisionVersions::recent( $post ),
				);
				continue;
			}
			if ( ! $components && count( $waiting ) > 1 ) {
				// An earlier CLI takes one record for a file. It pulls the pages before this one, then stops here.
				if ( $seen > 1 ) {
					return array(
						'records' => $records,
						'next'    => $after + $seen - 1,
					);
				}
				throw self::update_required( 'edits to one page that were made to different versions of its code' );
			}
			array_push( $records, ...self::exported( $record, $waiting ) );
		}
		$pages = count( $self->pages );
		if ( $after + $limit > $pages ) {
			$from = max( 0, $after - $pages );
			foreach ( array_slice( array_keys( $self->files ), $from, $after + $limit - $pages - $from ) as $file ) {
				try {
					$changes = $self->component_changes( $file, $history );
				} catch ( HttpError $error ) {
					if ( $components || ( array() === $records && $after >= $pages ) ) {
						throw $error;
					}
					$changes = array( array() );
				}
				if ( array() === $changes ) {
					continue;
				}
				if ( ! $components ) {
					// An earlier CLI pulls the pages it knows, then stops here instead of missing these.
					if ( array() !== $records || $after < $pages ) {
						return array(
							'records' => $records,
							'next'    => $pages,
						);
					}
					if ( $history ) {
						break;
					}
					throw self::update_required();
				}
				array_push( $records, ...$changes );
			}
		}

		$known = $pages + count( $self->files );
		$left  = $history ? array() : $self->left_behind();
		if ( array() !== $left && $after + $limit > $known ) {
			if ( ! $components ) {
				if ( array() !== $records || $after < $known ) {
					return array(
						'records' => $records,
						'next'    => $known,
					);
				}
				throw self::update_required();
			}
			$from = max( 0, $after - $known );
			foreach ( array_slice( $left, $from, $after + $limit - $known - $from ) as $record ) {
				if ( isset( $record['unreadable'] ) ) {
					throw self::unreadable_export( $record['unreadable'], $record['file'] );
				}
				$records[] = $record;
			}
		}

		return array(
			'records' => $records,
			'next'    => $after + $limit < $known + count( $left ) ? $after + $limit : null,
		);
	}

	private const SYNC_COMMAND = 'spacepress sync';

	/** The command that pulls edits to pages into the project. A host with a CLI of its own names that one. */
	private static function sync_command(): string {
		$command = apply_filters( 'sp_sync_command', self::SYNC_COMMAND );

		return is_string( $command ) && '' !== trim( $command ) ? trim( $command ) : self::SYNC_COMMAND;
	}

	public static function update_required( string $pending = 'edits to text in component files' ): HttpError {
		$command = self::sync_command();
		// An older CLI of a host can have the same command, without knowing these edits.
		$todo = self::SYNC_COMMAND === $command ? "Update the SpacePress CLI and run $command" : "Update your CLI first, then run $command";

		return new HttpError( 409, 'tsx_sync_required', "This site has pending $pending. $todo before pushing." );
	}

	/** One record for each version of the code, so that a sync tells where a text belongs. */
	private static function exported( array $record, array $waiting ): array {
		return array_map(
			static fn ( array $entry ): array => $record + array(
				'base'      => $entry['sourceHash'],
				'overrides' => (object) $entry['overrides'],
			),
			$waiting
		);
	}

	/** Remember the exact save incorporated by this build, even if nobody opens its editor
	 * before the next build changes the same field again. Never mutate the saved document. */
	public static function install(): void {
		$self = self::$instance;
		foreach ( $self?->unnoted() ?? array() as $owner => $entry ) {
			$owner = (string) $owner;
			$wait  = 'sp_tsx_note_' . substr( hash( 'sha256', $self->option( $owner ) ), 0, 32 );
			if ( ! Runtime::managed() ) {
				if ( false !== get_transient( $wait ) ) {
					continue;
				}
				// While one visit tries, or after it failed, the others go on. The database can keep each waiting.
				set_transient( $wait, 1, 5 * MINUTE_IN_SECONDS );
			}
			try {
				\SpacePress\Render\Prebuilt::forget_builds();
				$self->mark_published( $owner, $entry );
				// A page rendered in the meantime still had the edit.
				\SpacePress\Render\Prebuilt::forget_builds();
				if ( ! Runtime::managed() ) {
					delete_transient( $wait );
				}
			} catch ( \Throwable $error ) {
				if ( Runtime::managed() && ! $error instanceof NoteRefused ) {
					throw $error;
				}
				// A visit shows the page without the note. A later one tries again ({@see installed()}).
				error_log( '[spacepress] Could not note that a build has the saved edits of ' . $self->option( $owner ) . ': ' . $error->getMessage() );
			}
		}
	}

	/** What {@see install()} leaves: nothing to note. */
	public static function installed(): bool {
		return array() === ( self::$instance?->unnoted() ?? array() );
	}

	/** @return array<string, array> The entries whose edits a build has in its code, and that don't say so yet or whose document doesn't. */
	private function unnoted(): array {
		$out = array();
		if ( null !== self::in_code() ) {
			return $out; // The version's own list says it, and another version must not read it.
		}
		foreach ( $this->files as $file => $spec ) {
			$out[ self::FILE . $file ] = $spec;
		}
		$entries = array();
		$marked  = array();
		foreach ( $out + $this->pages as $owner => $spec ) {
			$entry             = $this->stored( (string) $owner );
			$entries[ $owner ] = $entry;
			if ( isset( $this->pages[ $owner ] ) && ! empty( $entry['overrides'] ) && self::is_marked( $entry ) ) {
				$marked[] = $entry['post'];
			}
		}
		$published = $this->published( $marked );
		foreach ( $out + $this->pages as $owner => $spec ) {
			$entry = $entries[ $owner ];
			// A request can end between the note in the option and the one in the document.
			if ( ! empty( $entry['overrides'] ) && ( self::is_marked( $entry ) ? $this->lacks_mark( (string) $owner, $entry, $published ) : self::incorporated( $spec, $entry ) ) ) {
				$out[ $owner ] = $entry;
			} else {
				unset( $out[ $owner ] );
			}
		}

		return $out;
	}

	private static function incorporated( array $page, array $entry ): bool {
		if ( $entry['sourceHash'] === $page['sourceHash'] ) {
			return false;
		}
		foreach ( $entry['overrides'] as $key => $value ) {
			if ( ( $page['fields'][ $key ]['default'] ?? null ) !== $value ) {
				return false;
			}
		}

		return true;
	}

	/** Reverting source can restore the same hash after a build already published this save. */
	private static function current( array $page, array $entry ): bool {
		return ( $entry['sourceHash'] ?? null ) === $page['sourceHash']
			&& ( empty( $entry['overrides'] ) || self::pending( $page, $entry ) );
	}

	private static function pending( array $page, array $entry ): bool {
		return ! empty( $entry['overrides'] ) && ! self::incorporated( $page, $entry )
			&& ! self::$instance->is_published( $entry );
	}

	/** An earlier runtime noted a published save with the document only, and that goes with it. */
	public function keep_mark( int $id, \WP_Post $post ): void {
		$route = self::POST_TYPE === $post->post_type ? get_post_meta( $id, self::ROUTE_META, true ) : null;
		$entry = is_string( $route ) ? $this->stored( $route ) : array();
		if ( ( $entry['post'] ?? null ) === $id && ! self::is_marked( $entry ) && $this->is_noted( $entry ) ) {
			$blog  = get_current_blog_id();
			$write = function () use ( $route, $entry ): void {
				try {
					$this->write_mark( $route, $entry );
				} catch ( \Throwable $error ) {
					error_log( '[spacepress] Could not keep the note that a build has the saved edits of ' . $this->option( $route ) . ': ' . $error->getMessage() );
				}
			};
			// Not in a transaction that someone may have open: a write that MariaDB refuses can end theirs. The
			// note stays true if they take the deletion back.
			add_action( 'shutdown', static fn () => Runtime::on_blog( $blog, $write ), PHP_INT_MAX );
		}
	}

	private function is_published( array $entry ): bool {
		return self::is_listed( $entry ) || $this->is_noted( $entry );
	}

	/** An earlier runtime noted it with the document only. */
	private function is_noted( array $entry ): bool {
		return self::is_marked( $entry ) || ( $entry['post'] > 0 && ( $this->published( array( $entry['post'] ) )[ $entry['post'] ] ?? null ) === $entry['save'] );
	}

	/**
	 * The saves whose edits this version has in its code. A host that keeps versions gives each its own
	 * list ({@see \SpacePress\Loader\Loader::initialize()}), so a version that fails or is rolled back
	 * takes it along. Null without one: then a note in the database says it for every version.
	 *
	 * @return ?array<string, true>
	 */
	private static function in_code(): ?array {
		if ( null === self::$in_code ) {
			$list   = null;
			$loaded = class_exists( \SpacePress\Loader\Loader::class, false ) ? \SpacePress\Loader\Loader::loaded() : null;
			if ( null !== $loaded ) {
				try {
					$list = \SpacePress\Loader\Store::receipt( $loaded['root'], $loaded['build'] )['editsInCode'] ?? null;
				} catch ( \JsonException $error ) {
					error_log( '[spacepress] The receipt of the build ' . $loaded['build'] . ' cannot be read: ' . $error->getMessage() );
				}
			}
			self::$in_code = is_array( $list ) ? array_fill_keys( array_filter( $list, is_string( ... ) ), true ) : false;
		}

		return false === self::$in_code ? null : self::$in_code;
	}

	/**
	 * Gives the version that is being installed its list: what the version it follows had in its code, and
	 * what its own code has now. Only saves that the database still has are passed on.
	 *
	 * @param array $before The list of the version that is live, or of the one that this version restores.
	 * @return list<string>
	 */
	public static function list_edits( array $before ): array {
		wp_cache_delete( 'alloptions', 'options' );
		$self          = self::$instance;
		$before        = array_fill_keys( array_filter( $before, is_string( ... ) ), true );
		self::$in_code = array();
		foreach ( null === $self ? array() : array_keys( wp_load_alloptions() ) as $name ) {
			if ( ! str_starts_with( (string) $name, $self->prefix() ) ) {
				continue;
			}
			$entry = get_option( $name );
			foreach ( array( $entry, is_array( $entry ) ? $entry['before'] ?? null : null ) as $edit ) {
				if ( self::has_edits( $edit ) && isset( $before[ $edit['save'] ] ) ) {
					self::$in_code[ $edit['save'] ] = true;
				}
			}
		}
		foreach ( $self?->specs() ?? array() as $owner => $spec ) {
			$entry = $self->stored( (string) $owner );
			if ( ! empty( $entry['overrides'] ) && self::incorporated( $spec, $entry ) ) {
				self::$in_code[ $entry['save'] ] = true;
			}
			// Later edits can have replaced a part of the earlier ones, or all of them.
			$older = self::earlier( $entry );
			$rest  = self::rest( $entry );
			if ( null !== $older && ( self::incorporated( $spec, $rest ?? $older ) || ( null === $rest && ! self::pending( $spec, $entry ) ) ) ) {
				self::$in_code[ $older['save'] ] = true;
			}
		}
		if ( null !== $self ) {
			$self->values = array();
			$self->seen   = array();
		}
		ksort( self::$in_code, SORT_STRING );

		return array_map( strval( ... ), array_keys( self::$in_code ) );
	}

	/** Two versions with the same files show different texts when their lists differ. Empty without a list, or with an empty one. */
	public static function list_id(): string {
		$list = array() === ( self::$instance?->pages ?? array() ) ? array() : array_keys( self::in_code() ?? array() );
		sort( $list, SORT_STRING );

		return array() === $list ? '' : hash( 'sha256', implode( "\n", $list ) );
	}

	/** @return array<string, array> Every page and component file with text, by owner. */
	private function specs(): array {
		$out = $this->pages;
		foreach ( $this->files as $file => $spec ) {
			$out[ self::FILE . $file ] = $spec;
		}

		return $out;
	}

	private static function is_listed( array $entry ): bool {
		return isset( self::in_code()[ $entry['save'] ] );
	}

	/** Whether the entry says that a build published its edits. */
	private static function is_marked( array $entry ): bool {
		return true === ( $entry['published'] ?? null );
	}

	/**
	 * The save of each document that a build published. Visits ask this, and get_post_meta() would load
	 * every copy of the history with it.
	 *
	 * @param list<int> $ids
	 * @return array<int, string>
	 */
	private function published( array $ids ): array {
		if ( array() === $ids ) {
			return array();
		}
		$wpdb = $this->plugin->connection()->wpdb();
		$out  = array();
		foreach ( $wpdb->get_results( $wpdb->prepare( "SELECT post_id, meta_value FROM {$wpdb->postmeta} WHERE meta_key = '_sp_tsx_published' AND post_id IN (" . implode( ',', array_fill( 0, count( $ids ), '%d' ) ) . ') ORDER BY meta_id', $ids ) ) as $row ) { // phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared, WordPress.DB.PreparedSQLPlaceholders.UnfinishedPrepare -- One placeholder for each ID.
			// WordPress reads the first of several.
			$out[ (int) $row->post_id ] ??= (string) $row->meta_value;
		}

		return $out;
	}

	/** Changes with every saved text, so `<Live>` knows an answer from before a save. */
	public static function version(): string {
		$self = self::$instance;
		if ( null === $self || array() === $self->pages ) {
			return '';
		}
		$prefix = $self->prefix();
		$saved  = array_filter( wp_load_alloptions(), static fn ( string $name ): bool => str_starts_with( $name, $prefix ), ARRAY_FILTER_USE_KEY );
		ksort( $saved, SORT_STRING );

		return hash( 'sha256', serialize( $saved ) . self::list_id() );
	}

	private function prefix(): string {
		return 'sp_' . $this->plugin->schema->name() . '_tsx_';
	}

	private function option( string $route ): string {
		return $this->prefix() . hash( 'sha256', $route );
	}

	/** The edits of this version: those saved last, or the ones before when only those were made to its code. */
	private function entry( string $route ): array {
		return $this->revived( $route ) ?? $this->stored( $route );
	}

	/**
	 * The edits before the last ones, when only those were made to the code of this version. An editor
	 * opened or changed the page on another version, and that one was rolled back.
	 */
	private function revived( string $route ): ?array {
		$entry = $this->stored( $route );
		$older = self::earlier( $entry );
		$spec  = $this->pages[ $route ] ?? $this->files[ substr( $route, strlen( self::FILE ) ) ] ?? null;
		// Later edits of the same code took their place, also when a build has published those.
		if ( null === $older || ( $spec['sourceHash'] ?? null ) !== $older['sourceHash'] || ( ! empty( $entry['overrides'] ) && $entry['sourceHash'] === $older['sourceHash'] ) || $this->is_published( $older ) ) {
			return null;
		}

		// A text that the last edits put back is in this code, so the one that they replaced is over here too.
		$waits = self::pending( $spec, $entry );
		$over  = array_filter(
			self::replaced( $older, $entry ),
			static fn ( mixed $text, string $key ): bool => ! $waits || ( $spec['fields'][ $key ]['default'] ?? null ) === $text,
			ARRAY_FILTER_USE_BOTH
		);
		$texts = array_diff_key( $older['overrides'], $over );

		return array() === $texts ? null : array( 'overrides' => $texts ) + $older;
	}

	private static function earlier( array $entry ): ?array {
		$older = $entry['before'] ?? null;

		return self::has_edits( $older ) && ! empty( $older['overrides'] ) && is_int( $older['post'] ?? null ) ? $older : null;
	}

	/** What the last edits left of the earlier ones. Null when nothing is left. */
	private static function rest( array $entry ): ?array {
		$older = self::earlier( $entry );
		if ( null === $older || ( ! empty( $entry['overrides'] ) && $entry['sourceHash'] === $older['sourceHash'] ) ) {
			return null;
		}
		$texts = array_diff_key( $older['overrides'], self::replaced( $older, $entry ) );

		return array() === $texts ? null : array( 'overrides' => $texts ) + $older;
	}

	/** The last edits of the same texts. The names of the fields count from the top, so in other code the same one can be another text. */
	private static function replaced( array $older, array $entry ): array {
		return array_diff_key( $entry['overrides'], array_fill_keys( array_filter( (array) ( $older['apart'] ?? array() ), is_string( ... ) ), true ) );
	}

	/** An entry as the earlier edits of the next one, with the fields that hold another text in the code of that. */
	private static function set_back( array $spec, array $entry ): array {
		$apart = array_filter( array_keys( $entry['overrides'] ), static fn ( string $key ): bool => ( $spec['fields'][ $key ]['default'] ?? null ) !== $entry['overrides'][ $key ] );

		return array_diff_key( $entry, array_fill_keys( array( 'before', 'apart' ), true ) ) + ( array() === $apart ? array() : array( 'apart' => array_values( $apart ) ) );
	}

	/**
	 * The edits that a sync has to bring into the code, the earlier ones first. After a rollback, these can
	 * be live while the last ones wait.
	 *
	 * @return list<array>
	 */
	private function waiting( string $route, array $spec ): array {
		$edits = $this->unsynced( $route, $spec );
		if ( count( $edits ) < 2 || array() === array_intersect_key( $edits[0]['overrides'], $edits[1]['overrides'] ) ) {
			return $edits;
		}

		// A field takes one text. The edits that visitors see go first, and the next sync has the others.
		return array( $edits[1]['sourceHash'] === $spec['sourceHash'] ? $edits[1] : $edits[0] );
	}

	/**
	 * A host without lists cannot tell earlier edits from those that its code had.
	 *
	 * @return list<array>
	 */
	private function unsynced( string $route, array $spec ): array {
		$entry = $this->stored( $route );
		// What visitors see comes first, with every text of it.
		$older = $this->revived( $route ) ?? self::rest( $entry );
		if ( null === self::in_code() && null !== $older && $older['sourceHash'] !== $spec['sourceHash'] ) {
			$older = null;
		}

		return array_values( array_filter( array( $older ?? array(), $entry ), static fn ( array $edits ): bool => self::pending( $spec, $edits ) ) );
	}

	/** Whether edits of other code wait here. They must reach the code before anything replaces them. */
	private function is_held( string $route, array $spec ): bool {
		foreach ( $this->unsynced( $route, $spec ) as $edits ) {
			if ( $edits['sourceHash'] !== $spec['sourceHash'] ) {
				return true;
			}
		}

		return false;
	}

	/** What an entry that takes the place of `$entry` keeps beside its own edits: one earlier edit, for a rollback to its version. */
	private function succession( array $spec, array $entry, ?array $revived ): array {
		$older = null === $revived ? self::earlier( $entry ) : null;
		// Edits that are noted in the database stay published in every version.
		if ( ! empty( $entry['overrides'] ) && ! $this->is_noted( $entry ) && ( null !== self::in_code() || ! self::incorporated( $spec, $entry ) ) ) {
			$older = $entry;
		}

		// The same edits keep their save, so a version that has them in its code still knows them.
		return ( null === $revived ? array() : array( 'save' => $revived['save'] ) ) + ( null === $older ? array() : array( 'before' => self::set_back( $spec, $older ) ) );
	}

	/** The entry as it is stored, whichever version its edits were made on. */
	private function stored( string $route ): array {
		$key = $this->option( $route );

		// Explicit autoload means an unopened route is a cache miss, not a query per page.
		$entry = isset( wp_load_alloptions()[ $key ] ) ? get_option( $key ) : array();

		// A database export can mask the value. require_readable() keeps one that is only damaged.
		if ( ! self::has_edits( $entry ) ) {
			return array();
		}
		// The edits stay live without their document. No post has the ID 0.
		if ( ! is_int( $entry['post'] ?? null ) ) {
			$entry['post'] = 0;
		}

		return $entry;
	}

	/** Whether an option has every part that a visit reads. Another tool can have written it. */
	private static function has_edits( mixed $entry ): bool {
		return is_array( $entry ) && is_array( $entry['overrides'] ?? null )
			&& is_string( $entry['sourceHash'] ?? null ) && is_string( $entry['save'] ?? null );
	}

	/**
	 * Whether edits wait here that cannot be read. `$document`: whether opening the editor would lose
	 * something, which includes the history of a document that the entry can no longer name.
	 */
	private function is_damaged( string $key, bool $document = false ): bool {
		$raw = wp_load_alloptions()[ $key ] ?? null;
		// WordPress does not call a value that was cut off serialized. A cut can leave nothing at all.
		if ( ! is_string( $raw ) || 1 !== preg_match( '/^([as](:|$)|$)/', $raw ) ) {
			return false;
		}
		$entry = get_option( $key );
		if ( ! $document && is_array( $entry ) && ( array() === ( $entry['overrides'] ?? null ) || self::is_marked( $entry ) || ( is_string( $entry['save'] ?? null ) && self::is_listed( $entry ) ) ) ) {
			return false;
		}

		return ! self::has_edits( $entry ) || ( $document && ( ! is_int( $entry['post'] ?? null ) || ! is_int( $entry['record'] ?? 0 ) ) );
	}

	/** Sync stops here. A publish from this code could otherwise hide the edits for good, and nobody was told. */
	private static function unreadable_export( string $key, string $file ): HttpError {
		self::log_unreadable( $key );

		return new HttpError( 409, 'tsx_edits_unreadable', "The saved edits of $file cannot be read, so sync stopped. The site log names the option. Ask an administrator to repair or delete it." );
	}

	private static function log_unreadable( string $key ): void {
		error_log( "[spacepress] The option $key holds edits that cannot be read. Repair or delete it to edit this text again." );
	}

	/** Saved edits that are only damaged are never replaced. */
	private function require_readable( string $key ): void {
		if ( $this->is_damaged( $key, true ) ) {
			self::log_unreadable( $key );
			throw new HttpError( 500, 'tsx_edits_unreadable', __( 'The saved edits of this text cannot be read, so they were not replaced. Ask an administrator to check the site log.' ) );
		}
	}

	/** `$route` can also be a component file ({@see ComponentTexts}). */
	private function store( string $route, int $id, array $overrides, ?array $previous = null, array $more = array() ): void {
		unset( $this->values[ get_current_blog_id() ][ $route ] );
		$this->seen = array();
		$key   = $this->option( $route );
		$db    = $this->plugin->connection();
		$entry = array(
			'post'       => $id,
			'save'       => $more['save'] ?? wp_generate_uuid4(),
			'sourceHash' => ( $this->pages[ $route ] ?? $this->files[ substr( $route, strlen( self::FILE ) ) ] )['sourceHash'],
			'overrides'  => $overrides,
		) + $more + ( isset( $this->pages[ $route ] ) ? array() : array( 'file' => substr( $route, strlen( self::FILE ) ) ) );
		$db->touchOption( $key );
		$saved = null !== $previous && $db->inTransaction()
			? $this->update_in_transaction( $route, $key, $previous, $entry )
			: update_option( $key, $entry, true );
		if ( ! $saved || $this->stored( $route ) !== $entry ) {
			throw new HttpError( 500, 'tsx_save_failed', __( 'The page could not be saved. Try again.' ) );
		}
	}

	/** update_option() would publish the pending override to other requests before commit. */
	private function update_in_transaction( string $route, string $key, array $previous, array $entry ): bool {
		$blog  = get_current_blog_id();
		$value = apply_filters( "pre_update_option_{$key}", sanitize_option( $key, $entry ), $previous, $key );
		if ( apply_filters( 'pre_update_option', $value, $key, $previous ) !== $entry ) {
			return false;
		}
		do_action( 'update_option', $key, $previous, $entry );
		$db        = $this->plugin->connection();
		$wpdb      = $db->wpdb();
		$committed = wp_load_alloptions()[ $key ];
		// Even a cold cache rebuilt on this connection must only contain the committed copy.
		$mask = static function ( array $options ) use ( $blog, $key, $committed ): array {
			if ( get_current_blog_id() === $blog ) {
				$options[ $key ] = $committed;
			}

			return $options;
		};
		// Earlier rollback hooks can read the option before this filter is removed.
		$read   = static fn ( $value ) => get_current_blog_id() === $blog && $db->inTransaction() ? $entry : $value;
		$evict  = static function () use ( $key ): void {
			wp_cache_delete( $key, 'options' );
			wp_cache_delete( 'alloptions', 'options' );
		};
		$finish = function ( bool $saved ) use ( $blog, $key, $route, $mask, $read, $evict ): void {
			remove_filter( 'pre_cache_alloptions', $mask, PHP_INT_MAX );
			remove_filter( "option_{$key}", $read, PHP_INT_MIN );
			try {
				if ( $saved ) {
					Runtime::on_blog( $blog, $evict );
				}
			} finally {
				unset( $this->values[ $blog ][ $route ] );
				$this->seen = array();
			}
		};
		add_filter( 'pre_cache_alloptions', $mask, PHP_INT_MAX );
		$db->onRollback( static fn () => $finish( false ) );
		$db->afterCommit( static fn () => $finish( true ) );
		$updated = $wpdb->update(
			$wpdb->options,
			array( 'option_value' => maybe_serialize( $entry ) ),
			array(
				'option_name'  => $key,
				'option_value' => maybe_serialize( $previous ),
			)
		);
		if ( 1 !== $updated ) {
			return false;
		}
		// Only reads in this request, including the REST save response, see the pending revision.
		add_filter( "option_{$key}", $read, PHP_INT_MIN );
		do_action( "update_option_{$key}", $previous, $entry, $key );
		do_action( 'updated_option', $key, $previous, $entry );

		return true;
	}

	private static function label( string $path ): string {
		return '/' === $path ? __( 'Home' ) : ucwords( str_replace( array( '-', '_' ), ' ', basename( $path ) ) );
	}
}
