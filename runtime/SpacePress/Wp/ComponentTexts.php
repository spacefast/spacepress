<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Access;
use SpacePress\Base64Url;
use SpacePress\Content\Blocks;
use SpacePress\Html;
use SpacePress\HttpError;
use SpacePress\JsObject;
use SpacePress\Render\Cache;
use SpacePress\Render\Reads;
use SpacePress\Sync\GitDispatch;
use SpacePress\Viewer;

/**
 * Text that a page takes from component files. The file owns its text: one autoloaded option per
 * edited file holds the changed fields, so every page that renders the file shows the same value.
 *
 * A file that several pages render is a private "Shared content" record with its own revisions, which
 * the editor saves apart from the page. Text of a file that only one page renders is saved with that
 * page: its document has it in the excerpt. An earlier runtime can print or search both, so they only
 * name the text ({@see put_away()}).
 *
 * A component's text can sit in a branch that only some people see. An editor receives a field only
 * when its text is in the page just rendered for them ({@see visible()}).
 */
trait ComponentTexts {

	public const TEXT_TYPE   = 'sp_tsx_text';
	private const TEXT_BASE  = 'sp-tsx-text';
	private const TEXT_BLOCK = 'sp-tsx/text';
	private const FILE_META  = '_sp_tsx_file';
	/** Owners in compiled code: `file:components/hero.tsx`. A route id never holds a colon. */
	private const FILE = 'file:';
	/** The one attribute of a copy: the version and the edits of each file it has text of, or once stored their name. */
	private const STORED = '_spFiles';
	/** The document's meta with the copies that it and its revisions name. */
	private const COPIES = '_sp_tsx_texts';
	/** Marks a revision, as the editor gets it, whose copy is gone. */
	private const GONE = '_spGone';
	/** Names the page document a shared record is read for. */
	private const PAGE_PARAM = 'sp_page';
	/** Every record has this title. A file's own name can tell what it holds, so an answer adds it. */
	private const TEXT_TITLE = 'Shared content';
	/** Renders spent on finding text that a component tests instead of showing. A fast page gets more. */
	private const MARK_RENDERS      = 16;
	private const MARK_RENDERS_FAST = 96;
	private const MARK_SECONDS      = 1;
	/** What a search of these documents may be ordered by: nothing that depends on a hidden text. */
	private const ORDERS = array( 'date', 'post_date', 'modified', 'post_modified', 'title', 'post_title', 'name', 'post_name', 'author', 'post_author', 'ID', 'menu_order', 'post__in' );
	/** Seconds to spend on what the other pages show, and on whether they allow a read or a save. */
	private const LOOK_SECONDS  = 1;
	private const CHECK_SECONDS = 5;

	/** @var array<int, list<string>> Document id → the fields the save in progress may change. */
	private array $answering = array();
	/** @var array<string, array> What {@see visible()} found, by blog, user and route. */
	private array $seen = array();
	/** The page the last REST request named: the likely one to show a record, so the first to try. */
	private ?string $asked = null;
	/** Seconds {@see read_on()} and {@see can_edit_text()} have taken in this request. */
	private float $looked = 0;
	private float $judged = 0;

	private function register_text_type(): void {
		register_post_type(
			self::TEXT_TYPE,
			array(
				'labels'          => array(
					'name'          => __( 'Shared content' ),
					'singular_name' => __( 'Shared content' ),
				),
				'public'          => false,
				'show_ui'         => false,
				'show_in_rest'    => array() !== $this->pages,
				'can_export'      => false,
				'rest_base'       => self::TEXT_BASE,
				'capability_type' => 'page',
				'capabilities'    => array( 'create_posts' => 'do_not_allow' ),
				'map_meta_cap'    => true,
				// Without `editor`, core never puts the stored text in a response or keeps autosaves.
				'supports'        => array( 'title', 'revisions' ),
			)
		);
	}

	// ================================================================ names and values

	/**
	 * A component field as an attribute of the page's block and a property of its shared record. The
	 * block registry names every one, and a file or prop can be named after what it hides, so without
	 * the site's secret nobody can check a guess. Stored copies keep the plain names: the secret can change.
	 */
	private static function attribute_name( string $file, string $key ): string {
		return 'c_' . substr( hash_hmac( 'sha256', "$file#$key", 'sp-tsx-text' . wp_salt( 'auth' ) ), 0, 20 );
	}

	/**
	 * @param array $page A page, or `components` alone: the field keys of each file.
	 * @return array<string, array{string, string, array}> attribute name → file, field key and field
	 */
	private function component_fields( array $page, ?bool $shared = null ): array {
		$out = array();
		foreach ( $page['components'] ?? array() as $file => $keys ) {
			$spec = $this->files[ $file ] ?? null;
			if ( null === $spec || ( null !== $shared && $shared !== $spec['shared'] ) ) {
				continue;
			}
			foreach ( $keys as $key ) {
				$out[ self::attribute_name( $file, $key ) ] = array( $file, $key, $spec['fields'][ $key ] );
			}
		}

		return $out;
	}

	/** Attributes for the block registry. The fields themselves travel with the document. */
	private function component_attributes( array $page ): array {
		return array_map( static fn ( array $at ): array => self::component_attribute( $at[2] ), $this->component_fields( $page ) );
	}

	private static function component_attribute( array $field ): array {
		return array(
			'type' => match ( $field['kind'] ) {
				'list'   => 'array',
				'object' => 'object',
				default  => 'string',
			},
		);
	}

	/** The block that stores component text, for the KSES filters. */
	public static function text_block(): array {
		return empty( self::$instance?->files ) ? array() : array( self::TEXT_BLOCK => array( 'attributes' => array( self::STORED => array( 'type' => 'object' ) ) ) );
	}

	/**
	 * One part of a write to this document, with each text that KSES changed put back when the document
	 * holds or held it in the same place: whoever saves it again did not write it. An ordinary post with
	 * such a block gets nothing back, or its author could tell what a hidden text says.
	 *
	 * @param string $part post_content or post_excerpt.
	 * @param array  $data The slashed post after KSES.
	 * @param array  $sent The same before it.
	 */
	private function unfiltered( \WP_Post $document, string $part, array $data, array $sent ): string {
		$clean = wp_unslash( (string) $data[ $part ] );
		$sent  = wp_unslash( (string) ( $sent[ $part ] ?? '' ) );
		if ( $clean === $sent ) {
			return $clean;
		}
		$attrs = static fn ( string $content ): array => self::opened( ( new \WP_Block_Parser() )->parse( $content )[0]['attrs'] ?? array(), $document->ID );
		$block = ( new \WP_Block_Parser() )->parse( trim( $clean ) );
		if ( 1 !== count( $block ) || null === $block[0]['blockName'] || $block[0]['innerBlocks'] ) {
			return $clean;
		}
		// Component text put back where a page has its own text would reach a reader unchecked.
		if ( ( self::TEXT_BLOCK === $block[0]['blockName'] ) !== ( 'post_excerpt' === $part || self::TEXT_TYPE === $document->post_type ) ) {
			return $clean;
		}
		$name = self::TEXT_BLOCK === $block[0]['blockName'] ? self::named( trim( $clean ) ) : null;
		if ( null !== $name && self::named( trim( $sent ) ) === $name ) {
			// It holds no text to put back, and its texts in its place would be a change.
			return get_comment_delimited_block_content( self::TEXT_BLOCK, array( self::STORED => $name ), '' );
		}
		$known = array( $attrs( $document->$part ) );
		foreach ( wp_get_post_revisions( $document->ID ) as $revision ) {
			$known[] = $attrs( $revision->$part );
		}
		$default = static fn ( array $fields ): array => array_map( static fn ( array $field ): mixed => $field['default'], $fields );
		$route   = get_post_meta( $document->ID, self::ROUTE_META, true );
		if ( self::TEXT_BLOCK !== $block[0]['blockName'] ) {
			$known[] = $default( $this->pages[ $route ]['fields'] ?? array() );
			$known[] = $this->entry( (string) $route )['overrides'] ?? array();
		} else {
			foreach ( $this->files as $file => $spec ) {
				$known[] = array( self::STORED => array( $file => array( 'texts' => $default( $spec['fields'] ) ) ) );
				$known[] = array( self::STORED => array( $file => array( 'texts' => $this->component_overrides( $file ) ) ) );
			}
		}

		return self::storable( get_comment_delimited_block_content( $block[0]['blockName'], self::put_back( self::opened( $block[0]['attrs'], $document->ID ), $attrs( trim( $sent ) ), $known ), $block[0]['innerHTML'] ) );
	}

	/** Core has already encoded emoji for a table that cannot hold them, so do that again. */
	private static function storable( string $content ): string {
		global $wpdb;

		return in_array( $wpdb->get_col_charset( $wpdb->posts, 'post_content' ), array( 'utf8', 'utf8mb3' ), true ) ? wp_encode_emoji( $content ) : $content;
	}

	/** @param list<mixed> $known What this place holds or held. An item of a list can move. */
	private static function put_back( mixed $clean, mixed $sent, array $known ): mixed {
		if ( ! is_array( $clean ) || ! is_array( $sent ) ) {
			return in_array( $sent, $known, true ) ? $sent : $clean;
		}
		$known = array_values( array_filter( $known, 'is_array' ) );
		$items = array_is_list( $sent ) ? array_merge( ...array_map( 'array_values', $known ) ) : null;
		foreach ( array_intersect_key( $clean, $sent ) as $key => $value ) {
			$clean[ $key ] = self::put_back( $value, $sent[ $key ], $items ?? array_column( $known, $key ) );
		}

		return $clean;
	}

	/**
	 * Write a document whose text the code or an earlier save holds, whoever opens the page.
	 *
	 * @return int|\WP_Error
	 */
	private static function write_document( array $post ): int|\WP_Error {
		$content = wp_slash( $post['post_content'] );

		return Hooks::with(
			'wp_insert_post_data',
			static fn ( array $data, array $postarr, array $sent ): array => ( $sent['post_content'] ?? null ) === $content ? array( 'post_content' => wp_slash( self::storable( $post['post_content'] ) ) ) + $data : $data,
			9,
			3,
			static fn () => wp_insert_post( wp_slash( $post ), true )
		);
	}

	/** The edits of a file that are live: made to this version of it, and not yet part of the code. */
	private function component_overrides( string $file ): array {
		$entry = $this->entry( self::FILE . $file );

		return ( $entry['sourceHash'] ?? null ) === $this->files[ $file ]['sourceHash'] && ! self::is_marked( $entry ) && ! self::is_listed( $entry ) ? $entry['overrides'] : array();
	}

	private function component_value( string $file, string $key, bool $displayed ): mixed {
		$field = $this->files[ $file ]['fields'][ $key ] ?? null;
		if ( null === $field ) {
			return null;
		}
		$owner = self::FILE . $file;
		$blog  = get_current_blog_id();
		if ( null === self::$preview || self::$preview['blog'] !== $blog ) {
			Reads::option( $this->option( $owner ) );
		}
		$this->values[ $blog ][ $owner ] ??= $this->component_overrides( $file );
		$value                             = $this->values[ $blog ][ $owner ][ $key ] ?? null;
		if ( null === self::$preview || self::$preview['blog'] !== $blog ) {
			return self::edited( $value );
		}
		$name                                = self::attribute_name( $file, $key );
		self::$preview['evaluated'][ $name ] = true;
		$value                               = self::$preview['texts'][ $name ] ?? $value ?? $field['default'];

		return isset( self::$preview['marks'][ $name ] ) ? Blocks::mark( $value, $field, self::$preview['nonce'] . $name, $displayed ) : $value;
	}

	/** One property of an object of texts. The object says which literal it holds. */
	public static function copy( mixed $texts, string $property, mixed $value, bool $shown ): mixed {
		[ $owner, $key ] = $texts instanceof JsObject ? $texts->copy[ $property ] ?? array( '', null ) : array( '', null );
		// Code can have assigned another value.
		if ( null === $key || ( self::$instance?->files[ substr( $owner, strlen( self::FILE ) ) ]['fields'][ $key ]['default'] ?? null ) !== $value ) {
			return $value;
		}

		return self::value( $owner, $key, $shown ) ?? $value;
	}

	// ================================================================ what an editor may see

	/**
	 * The component fields whose text the page shows this viewer now, with their values, and the
	 * page's sections in reading order. A field needs both its mark in the marked page and its text in
	 * the plain one, which the viewer can already read. `held` names the files they would see text of,
	 * if its edits did not wait for a sync. `tested` has the page's own fields that its components test.
	 *
	 * @return array{values: array<string, mixed>, sections: list<list<list<string>>>, held: list<string>, tested: array}
	 */
	private function visible( string $route ): array {
		$id = get_current_blog_id() . ':' . get_current_user_id() . ':' . $route;
		if ( isset( $this->seen[ $id ] ) ) {
			return $this->seen[ $id ];
		}
		$page   = $this->pages[ $route ];
		$none   = array(
			'values'   => array(),
			'sections' => $page['sections'] ?? array(),
			'held'     => array(),
			'tested'   => array(),
		);
		$fields = $this->component_fields( $page );
		if ( array() === $fields ) {
			return $none;
		}
		$entry = $this->entry( $route );
		$own   = ( self::current( $page, $entry ) ? $entry['overrides'] : array() ) + array_map( static fn ( array $field ): mixed => $field['default'], $page['fields'] );
		// A text on the page can contain a mark that someone wrote. Nobody can write this check's marks.
		$nonce  = bin2hex( random_bytes( 6 ) );
		$render = function ( array $marks, array $texts = array() ) use ( $route, $own, $nonce ): ?string {
			ob_start();
			try {
				return self::render_with( $route, $own, $marks, $texts, $nonce );
			} catch ( DbError $error ) {
				if ( $error->is_transient() ) {
					throw $error;
				}
				return null;
			} catch ( \Throwable ) {
				return null;
			} finally {
				ob_end_clean();
			}
		};
		$plain  = $render( array() );
		if ( null === $plain || '' === $plain ) {
			return $none;
		}
		$evaluated = self::$evaluated;
		$specs     = array_map( static fn ( array $at ): array => $at[2], array_intersect_key( $fields, $evaluated ) );
		$prop      = static fn ( array $field ): bool => ! empty( $field['prop'] );
		$text      = static fn ( array $field ): bool => empty( $field['prop'] ) && empty( $field['added'] );
		$html      = $plain;
		$marks     = array();
		$more      = self::mark_budget();
		// A text can hold a character that marks are made of.
		$bare = Blocks::unmark( $plain );
		// Code can test a text or use it as a key, which a marked one never matches. Leave those out.
		$texts = array_filter( $specs, $text ) + array_filter( $page['fields'], $text );
		$next  = array() === $texts ? $plain : $render( $texts );
		// A page can differ on every render. Then its texts only have to render, and its props get no mark.
		$same = null !== $next && Blocks::unmark( $next ) === $bare || $render( array() ) === $plain ? $bare : null;
		if ( null !== $next && ( null === $same || Blocks::unmark( $next ) === $same ) ) {
			$html  = $next;
			$marks = $texts;
			$texts = array();
		}
		$tested = array();
		if ( null === $same ) {
			self::add_marks( $render, null, self::halves( $texts ), $marks, $html, $more );
		} else {
			// The props first: untested ones take one render, and a search through many texts takes them all.
			$tested = self::add_marks( $render, $same, array_filter( array( array_filter( $specs, $prop ), ...self::halves( $texts ) ) ), $marks, $html, $more );
			// Last, the page's own props, only for their place on it.
			$tested += self::add_marks( $render, $same, array_filter( array( array_filter( $page['fields'], static fn ( array $field ): bool => ! $text( $field ) ) ) ), $marks, $html, $more );
		}
		$shown  = array();
		$filled = array();
		foreach ( array_intersect_key( $fields, $evaluated, $marks ) as $name => [ $file, $key, $field ] ) {
			$edited = $this->component_overrides( $file )[ $key ] ?? null;
			$value  = $edited ?? $field['default'];
			// A comma between two links is no text to edit. It stays a field, so keys never move.
			if ( null === $edited && 'text' === $field['kind'] && 1 === preg_match( '/^[\p{P}\p{S}\s]+$/u', $value ) ) {
				continue;
			}
			if ( self::shows( $html, $plain, $nonce . $name, $field, $value ) ) {
				$shown[ $name ] = $value;
			} elseif ( self::fill( $field, $value ) !== $value ) {
				$filled[ $name ] = self::fill( $field, $value );
			}
		}
		// An emptied text leaves no trace. See whether the page would show this viewer another one there.
		$next = array() === $filled ? null : $render( $marks, $filled );
		foreach ( null === $next ? array() : $filled as $name => $value ) {
			[ $file, $key, $field ] = $fields[ $name ];
			if ( self::shows( $next, Blocks::unmark( $next ), $nonce . $name, $field, $value ) ) {
				$shown[ $name ] = $this->component_overrides( $file )[ $key ] ?? $field['default'];
			}
		}
		$held   = array_filter( $shown, fn ( string $name ): bool => $this->held( $fields[ $name ][0] ), ARRAY_FILTER_USE_KEY );
		$values = array_diff_key( $shown, $held );

		return $this->seen[ $id ] = array( // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its return together.
			'values'   => $values,
			'sections' => self::sections_of( $html, $values + $page['fields'], $nonce ),
			'held'     => array_values( array_unique( array_map( static fn ( string $name ): string => $fields[ $name ][0], array_keys( $held ) ) ) ),
			'tested'   => array_intersect_key( $tested, $page['fields'] ),
		);
	}

	/** Whether every text in this value is on the page. An empty one shows only by its mark. */
	private static function shows( string $html, string $plain, string $path, array $field, mixed $value ): bool {
		if ( is_array( $value ) ) {
			foreach ( $value as $key => $member ) {
				if ( ! self::shows( $html, $plain, "$path.$key", $field['item'] ?? $field['fields'][ $key ], $member ) ) {
					return false;
				}
			}
			return true;
		}
		$mark = Html::escape( Blocks::mark( $value, $field, $path, true ) );

		return '' !== $mark && str_contains( $html, $mark ) && str_contains( $plain, Html::escape( $value ) );
	}

	/** This value with something in place of each empty text. */
	private static function fill( array $field, mixed $value ): mixed {
		if ( is_array( $value ) ) {
			foreach ( $value as $key => $member ) {
				$value[ $key ] = self::fill( $field['item'] ?? $field['fields'][ $key ], $member );
			}
			return $value;
		}

		return '' === $value ? ( 'text' === $field['kind'] ? 'text' : '/text' ) : $value;
	}

	/**
	 * Those of these fields of a file that no page shows this user. A write of a document can name any
	 * field, so what they cannot see stays as it is.
	 *
	 * @param list<string> $keys
	 * @return list<string>
	 */
	private function unseen( string $file, array $keys ): array {
		if ( array() === $keys || current_user_can( 'manage_options' ) ) {
			return array();
		}
		$missing = array_combine( array_map( static fn ( string $key ): string => self::attribute_name( $file, $key ), $keys ), $keys );
		foreach ( $this->pages as $route => $page ) {
			if ( array() === $missing ) {
				break;
			}
			if ( isset( $page['components'][ $file ] ) && AppRouter::instance()?->can_edit_tsx( (string) $route ) ) {
				$missing = array_diff_key( $missing, $this->visible( (string) $route )['values'] );
			}
		}

		return array_values( $missing );
	}

	// ================================================================ the other pages

	/** Renders a whole page as this viewer sees it, with these texts. Keeps which ones it read. */
	private static function render_at( string $path, Viewer $viewer, array $texts = array() ): void {
		$user = get_current_user_id();
		if ( null === $viewer->user && 0 !== $user ) {
			// Code can also ask WordPress who is looking.
			wp_set_current_user( 0 );
		}
		self::$preview = array(
			'blog'      => get_current_blog_id(),
			'route'     => '',
			'values'    => array(),
			'texts'     => $texts,
			'marks'     => array(),
			'evaluated' => array(),
		);
		try {
			AppRouter::instance()->render_fixed_page( Address::of( $path ), $viewer );
		} finally {
			self::$evaluated = self::$preview['evaluated'];
			self::$preview   = null;
			if ( get_current_user_id() !== $user ) {
				wp_set_current_user( $user );
			}
		}
	}

	/** The paths that can show a field: open pages, and guarded ones this viewer may open. */
	private function paths( array $spec, array $field ): array {
		return array_merge( $spec['pages'][ $field['on'] ], array_diff( $spec['guarded'][ $field['on'] ], $this->closed( $spec, $field ) ) );
	}

	/** The guarded paths this viewer may not open. */
	private function closed( array $spec, array $field ): array {
		return array_filter( $spec['guarded'][ $field['on'] ], static fn ( string $path ): bool => ! AppRouter::instance()->may_open( Address::of( $path ) ) );
	}

	/**
	 * The component fields a page reads for this viewer, by name. The build knows only what the code of
	 * a page could reach: a component that holds two languages reaches both on every page. Null when
	 * the page cannot say.
	 */
	private function read_on( string $path ): ?array {
		$id = get_current_blog_id() . ':' . get_current_user_id() . ':at:' . $path;
		if ( ! array_key_exists( $id, $this->seen ) ) {
			$viewer = CoreAccess::viewer();
			if ( null === $viewer || $this->looked > self::LOOK_SECONDS ) {
				return null;
			}
			$start             = microtime( true );
			$this->seen[ $id ] = null === self::failure( static fn () => self::render_at( $path, $viewer ) ) ? self::$evaluated : null;
			$this->looked     += microtime( true ) - $start;
		}

		return $this->seen[ $id ];
	}

	/**
	 * Whether another page, or this one for a visitor, fails with these texts. What this cannot tell,
	 * as for a page with a pattern for its path, {@see with_edits()} covers.
	 *
	 * @param array<string, array> $fields {@see component_fields()}
	 * @param array<string, mixed> $texts  The fields whose text changes, by name.
	 */
	private function breaks_others( array $fields, array $texts ): bool {
		$fields = array_intersect_key( $fields, $texts );
		$public = array();
		$all    = array();
		foreach ( $fields as [ $file, , $field ] ) {
			$spec   = $this->files[ $file ];
			$public = array_merge( $public, $spec['pages'][ $field['on'] ] );
			$all    = array_merge( $all, $this->paths( $spec, $field ) );
		}
		$start = microtime( true );
		foreach ( array_unique( $all ) as $path ) {
			$viewer = in_array( $path, $public, true ) ? new Viewer( null ) : CoreAccess::viewer();
			if ( null === $viewer ) {
				continue;
			}
			if ( microtime( true ) - $start > self::CHECK_SECONDS ) {
				break;
			}
			if ( self::breaks( $path, static fn () => self::render_at( $path, $viewer, $texts ), static fn () => self::render_at( $path, $viewer ) ) ) {
				return true;
			}
		}

		return false;
	}

	/**
	 * The marked fields of a page by section and sentence, in reading order. The compiler groups the
	 * fields of one file the same way (`editable_tsx::group`). Only rendering joins several files.
	 */
	private static function sections_of( string $html, array $fields, string $nonce ): array {
		$void  = array( 'br', 'img', 'input', 'hr', 'source', 'link', 'meta', 'wbr', 'col', 'area', 'embed', 'track' );
		$lines = array( 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'li', 'blockquote', 'figcaption', 'button', 'td', 'th', 'dt', 'dd' );
		$stack = array();
		$found = array();
		preg_match_all( '~<(/?)([a-z][a-z0-9-]*)\b[^>]*>|\x{2063}[^\x{2062}\x{2064}<]*~iu', $html, $tokens, PREG_SET_ORDER );
		foreach ( $tokens as $at => $token ) {
			$tag = strtolower( $token[2] ?? '' );
			if ( '/' === ( $token[1] ?? '' ) ) {
				$open = array_search( $tag, array_reverse( array_column( $stack, 0 ), true ), true );
				if ( false !== $open ) {
					array_splice( $stack, $open );
				}
				continue;
			}
			if ( '' !== $tag ) {
				$stack[] = array( $tag, $at );
			}
			preg_match_all( '~\x{2063}[^\x{2062}\x{2064}<]*[\x{2062}\x{2064}]?~u', $token[0], $marks );
			foreach ( $marks[0] as $mark ) {
				$path = Blocks::marked_path( $mark );
				if ( ! str_starts_with( $path, $nonce ) ) {
					continue;
				}
				$key = explode( '.', substr( $path, strlen( $nonce ) ) )[0];
				if ( ! isset( $fields[ $key ] ) || isset( $found[ $key ] ) ) {
					continue;
				}
				$place = array(
					'sections' => array(),
					'line'     => null,
					'heading'  => false,
				);
				foreach ( $stack as [ $name, $id ] ) {
					if ( in_array( $name, array( 'section', 'article', 'header', 'footer', 'aside', 'nav' ), true ) ) {
						$place['sections'][] = $id;
					}
					if ( in_array( $name, $lines, true ) ) {
						$place['line']    = $id;
						$place['heading'] = in_array( $name, array( 'h1', 'h2' ), true );
					} elseif ( null === $place['line'] && in_array( $name, array( 'a', 'img' ), true ) ) {
						$place['line'] = $id;
					}
				}
				$found[ $key ] = $place;
			}
			if ( in_array( $tag, $void, true ) || str_ends_with( $token[0], '/>' ) ) {
				array_pop( $stack );
			}
		}
		$shared = 0;
		$first  = reset( $found );
		while ( false !== $first && isset( $first['sections'][ $shared ] )
			&& array_unique( array_map( static fn ( array $place ) => $place['sections'][ $shared ] ?? null, array_values( $found ) ) ) === array( $first['sections'][ $shared ] ) ) {
			++$shared;
		}
		$out  = array();
		$last = null;
		foreach ( $found as $key => $place ) {
			$owner = $place['sections'][ $shared ] ?? null;
			$same  = null !== $last && null !== $place['line'] && $last['line'] === $place['line'];
			if ( null === $last || $last['owner'] !== $owner || ( null === $owner && $place['heading'] && ! $same ) ) {
				$out[] = array();
			}
			$section = array_key_last( $out );
			if ( $same && array() !== $out[ $section ] ) {
				$out[ $section ][ array_key_last( $out[ $section ] ) ][] = $key;
			} else {
				$out[ $section ][] = array( $key );
			}
			$last = $place + array( 'owner' => $owner );
		}

		return $out;
	}

	// ================================================================ records

	/** Edits wait here when the file changed in code before they were synced. */
	private function held( string $file ): bool {
		return $this->is_held( self::FILE . $file, $this->files[ $file ] );
	}

	/** Whether a save of this file has somewhere to go. Only opening the editor makes it so. */
	private function provisioned( string $file ): bool {
		$entry = $this->stored( self::FILE . $file );

		return ( $entry['sourceHash'] ?? null ) === $this->files[ $file ]['sourceHash'] && ! self::is_marked( $entry ) && ! self::is_listed( $entry )
			&& null === $this->revived( self::FILE . $file ) && $this->keeps( $entry['post'], $file );
	}

	/** Whether this document is the one that keeps the file's text. Another page can start or stop using a file that stays as it is. */
	private function keeps( int $id, string $file ): bool {
		return $this->files[ $file ]['shared'] ? self::is_text( $id, $file ) && 'trash' !== get_post_status( $id ) : $id > 0 && isset( $this->pages[ get_post_meta( $id, self::ROUTE_META, true ) ]['components'][ $file ] );
	}

	/** Whether this is the record of this file. WordPress takes the ID 0 for its current post, which can be another record. */
	private static function is_text( int $id, string $file ): bool {
		return $id > 0 && self::TEXT_TYPE === get_post_type( $id ) && get_post_meta( $id, self::FILE_META, true ) === $file;
	}

	/**
	 * A write of this document leaves out the text of a file whose saved edits were lost, also of one
	 * that this editor is not shown.
	 */
	private function keep_lost_texts( int $id ): void {
		foreach ( self::opened( self::attributes_in( get_post( $id )->post_excerpt ), $id )[ self::STORED ] ?? array() as $file => $stored ) {
			if ( ! empty( $stored['texts'] ) && array() === $this->entry( self::FILE . $file ) ) {
				$this->keep_document( $id );
				return;
			}
		}
	}

	/** Whether a document or its history has edits of this file. Those of an earlier runtime hold the texts themselves. */
	private static function had_texts( int $id, string $file ): bool {
		$post = $id > 0 ? get_post( $id ) : null;
		if ( null === $post ) {
			return false;
		}
		$part = self::TEXT_TYPE === $post->post_type ? 'post_content' : 'post_excerpt';
		$kept = self::copies( $id );
		foreach ( array( $post, ...wp_get_post_revisions( $id ) ) as $copy ) {
			$kept[] = self::attributes_in( $copy->$part )[ self::STORED ] ?? null;
		}
		foreach ( $kept as $files ) {
			if ( is_array( $files ) && ! empty( $files[ $file ]['texts'] ) ) {
				return true;
			}
		}

		return false;
	}

	/** Prepares the files whose text this editor sees on the page. */
	private function provision( string $route, int $page_id ): void {
		$this->keep_lost_texts( $page_id );
		$fields = $this->component_fields( $this->pages[ $route ] );
		$files  = array_unique( array_map( static fn ( string $name ): string => $fields[ $name ][0], array_keys( $this->visible( $route )['values'] ) ) );
		foreach ( $files as $file ) {
			if ( ! $this->provisioned( $file ) ) {
				Migrator::locked( $this->plugin->connection(), $this->option( self::FILE . $file ), fn () => $this->provision_file( $file, $page_id ) );
			}
		}
	}

	private function provision_file( string $file, int $page_id ): void {
		// Another editor may have created the record while we waited for the lease.
		wp_cache_delete( 'alloptions', 'options' );
		$entry = $this->stored( self::FILE . $file );
		if ( $this->provisioned( $file ) || $this->held( $file ) ) {
			return;
		}
		$this->require_readable( $this->option( self::FILE . $file ) );
		$overrides = $this->component_overrides( $file );
		$record    = is_int( $entry['record'] ?? null ) ? $entry['record'] : 0;
		$post      = $page_id;
		$older     = ! empty( $entry['older'] );
		$shared    = $this->files[ $file ]['shared'];
		if ( array() === $entry ) {
			$record = self::older_document( self::TEXT_TYPE, self::FILE_META, $file );
			// A page can use a file for a while before anyone edits its text.
			$holder = $shared ? $record : $page_id;
			$older  = self::had_texts( $holder, $file );
			if ( $older ) {
				self::log_lost( $this->option( self::FILE . $file ), $holder );
				if ( $shared ) {
					$this->keep_document( $record );
				}
			}
		}
		$replaced = ! empty( $entry['overrides'] ) && $overrides !== $entry['overrides'];
		if ( $shared ) {
			if ( self::is_text( $record, $file ) ) {
				$this->take_out_of_trash( $record );
			} else {
				$record = $this->recover_document(
					array(
						'post_type'    => self::TEXT_TYPE,
						'post_status'  => 'private',
						'post_title'   => self::TEXT_TITLE,
						'post_content' => '',
					),
					self::FILE_META,
					$file,
					function ( int $id ) use ( $file, $entry, $overrides, $replaced ): void {
						if ( $replaced ) {
							$this->keep_file_text( $file, $entry, $id );
						}
						$this->write_text( $id, 'post_content', $this->text_document( array( $file => $overrides ) ) );
					}
				);
				if ( is_wp_error( $record ) || ! $record ) {
					return;
				}
				$replaced = false;
			}
			$post = $record;
		}
		if ( $replaced ) {
			$this->keep_file_text( $file, $entry, $post );
		}
		// Another document can take over edits that stay live. Those aren't an earlier edit.
		$revived = $this->revived( self::FILE . $file );
		$kept    = array() !== $overrides && null === $revived ? array_intersect_key( $entry, array_fill_keys( array( 'save', 'before' ), true ) ) : $this->succession( $this->files[ $file ], $entry, $revived );
		$this->store( self::FILE . $file, $post, $overrides, null, array_filter( array( 'record' => $record, 'older' => $older ) ) + $kept );
		// A publish that changed the code is a step in the record's history, as it is in a page's. So is text
		// that a page kept while it alone showed the file: any later write makes the record's copy live.
		if ( $post === $record && $overrides !== $this->stored_texts( $file, get_post( $record )->post_content, $record ) ) {
			wp_update_post(
				wp_slash(
					array(
						'ID'           => $record,
						'post_content' => $this->text_document( array( $file => $overrides ) ),
					)
				)
			);
		}
	}

	/** A recovery document exists only if its earlier text can be kept. */
	private function recover_document( array $data, string $meta, string $owner, callable $keep ): int|\WP_Error {
		$db = $this->plugin->connection();

		return $db->transaction(
			static function () use ( $db, $data, $meta, $owner, $keep ): int|\WP_Error {
				$id = self::write_document( $data );
				if ( ! is_wp_error( $id ) && $id > 0 ) {
					$db->touchPost( $id );
					update_post_meta( $id, $meta, wp_slash( $owner ) );
					$keep( $id );
				}
				return $id;
			}
		);
	}

	/** A revision of this document with the edits that the file's entry has now. */
	private function keep_file_text( string $file, array $entry, int $id ): void {
		$part  = self::TEXT_TYPE === get_post_type( $id ) ? 'post_content' : 'post_excerpt';
		$files = static fn ( \WP_Post $copy ): array => self::opened( self::attributes_in( $copy->$part ), $id )[ self::STORED ] ?? array();
		$saved = array(
			$file => array(
				'source' => $entry['sourceHash'],
				'texts'  => $entry['overrides'],
			),
		) + $files( get_post( $id ) );
		// As JSON gives them back.
		$wanted = json_decode( (string) wp_json_encode( $entry['overrides'] ), true );
		$this->keep_text(
			$id,
			$part,
			get_comment_delimited_block_content( self::TEXT_BLOCK, array( self::STORED => $saved ), '' ),
			static fn ( \WP_Post $copy ): bool => ( $files( $copy )[ $file ]['texts'] ?? null ) === $wanted
		);
	}

	/** @param array<string, array<string, mixed>> $files The edits of each file. */
	private function text_document( array $files ): string {
		$stored = array();
		foreach ( $files as $file => $overrides ) {
			$stored[ $file ] = array(
				'source' => $this->files[ $file ]['sourceHash'],
				'texts'  => $overrides,
			);
		}

		return array() === $stored ? '' : get_comment_delimited_block_content( self::TEXT_BLOCK, array( self::STORED => $stored ), '' );
	}

	/**
	 * A document as it is stored. Before this runtime, nothing kept its text from a reader who is not
	 * shown it, and such a runtime can serve the site again. It prints and searches the content and the
	 * excerpt, but no protected meta. So the text goes there, and the document and its revisions name it.
	 * The text a document has keeps its name, or every save would add a revision. An older text gets a new
	 * one: someone can delete the last revision that names it while someone else restores it.
	 *
	 * @param int $id The document, also for one of its revisions.
	 */
	private function put_away( string $content, int $id ): string {
		$files = ( new \WP_Block_Parser() )->parse( $content )[0]['attrs'][ self::STORED ] ?? null;
		if ( ! is_array( $files ) ) {
			return $content;
		}
		$post = get_post( $id );
		$name = self::named( self::TEXT_TYPE === $post->post_type ? $post->post_content : $post->post_excerpt );
		if ( null === $name || ( self::copies( $id )[ $name ] ?? null ) !== $files ) {
			// It says nothing about the text, unlike a hash that a guess can be checked against.
			$name = bin2hex( random_bytes( 16 ) );
			$this->plugin->connection()->touchPost( $id );
			// JSON holds an emoji also where the table cannot. A tool that changes the site's address finds it here.
			if ( ! add_post_meta( $id, self::COPIES, wp_slash( (string) wp_json_encode( array( $name, $files ), JSON_UNESCAPED_SLASHES ) ) ) ) {
				throw new HttpError( 500, 'tsx_save_failed', __( 'The page could not be saved. Try again.' ) );
			}
		}

		return get_comment_delimited_block_content( self::TEXT_BLOCK, array( self::STORED => $name ), '' );
	}

	/** The name in a stored document or revision. */
	private static function named( string $content ): ?string {
		$name = ( new \WP_Block_Parser() )->parse( $content )[0]['attrs'][ self::STORED ] ?? null;

		return is_string( $name ) ? $name : null;
	}

	/** The copies kept for a document and its revisions, by name. */
	private static function copies( int $id ): array {
		$copies = array();
		foreach ( get_post_meta( $id, self::COPIES ) as $row ) {
			$row = is_string( $row ) ? json_decode( $row, true ) : null;
			if ( is_string( $row[0] ?? null ) && is_array( $row[1] ?? null ) ) {
				$copies[ $row[0] ] = $row[1];
			}
		}

		return $copies;
	}

	/** The attributes of a stored or an incoming copy of this document, with its files. One that is gone says nothing, and the live text stays. */
	private static function opened( array $attrs, int $id ): array {
		$name = $attrs[ self::STORED ] ?? null;
		if ( ! is_string( $name ) ) {
			return $attrs;
		}
		$files = self::copies( $id )[ $name ] ?? null;
		if ( null === $files ) {
			error_log( "[spacepress] The document $id names a copy of component text that is not in its meta " . self::COPIES . '. The live text stays.' );
		}

		return array( self::STORED => $files ?? array() ) + $attrs;
	}

	/** Whether this copy names texts that the document does not have. */
	private static function gone( string $content, int $id ): bool {
		$name = self::named( $content );

		return null !== $name && ! isset( self::copies( $id )[ $name ] );
	}

	/** The document that a post is, or is a revision of. */
	private static function document_of( \WP_Post $post ): int {
		return 'revision' === $post->post_type ? $post->post_parent : $post->ID;
	}

	/**
	 * The text of a document as it is now, with the component text that it only names. A copy of its own
	 * outlives the revisions that keep those names.
	 *
	 * @return array{post_title: string, post_content: string, post_excerpt: string}
	 */
	public static function readable( \WP_Post $post ): array {
		$open = static function ( string $content ) use ( $post ): string {
			$block = ( new \WP_Block_Parser() )->parse( $content )[0] ?? null;

			return is_string( $block['attrs'][ self::STORED ] ?? null )
				? get_comment_delimited_block_content( $block['blockName'], self::opened( $block['attrs'], self::document_of( $post ) ), $block['innerHTML'] )
				: $content;
		};

		return array(
			'post_title'   => $post->post_title,
			'post_content' => $open( $post->post_content ),
			'post_excerpt' => $open( $post->post_excerpt ),
		);
	}

	/** The copy that nothing names any more goes, after core deleted a revision or wrote over a post, as over an autosave. */
	private function drop_copy( mixed $post ): void {
		if ( ! $post instanceof \WP_Post ) {
			return;
		}
		$parent = self::document_of( $post );
		if ( ! in_array( get_post_type( $parent ), array( self::POST_TYPE, self::TEXT_TYPE ), true ) ) {
			return;
		}
		$part = self::POST_TYPE === get_post_type( $parent ) ? 'post_excerpt' : 'post_content';
		$name = self::named( $post->$part );
		if ( null === $name || ! isset( self::copies( $parent )[ $name ] ) ) {
			return;
		}
		$wpdb = $this->plugin->connection()->wpdb();
		// EXISTS always answers 1 or 0, so any other answer means that the query failed.
		$used = $wpdb->get_var( $wpdb->prepare( "SELECT EXISTS( SELECT 1 FROM {$wpdb->posts} WHERE ( ID = %d OR post_parent = %d ) AND $part LIKE %s )", $parent, $parent, '%' . $wpdb->esc_like( $name ) . '%' ) ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- One of two column names.
		if ( '0' === (string) $used ) {
			$this->plugin->connection()->touchPost( $parent );
			foreach ( $wpdb->get_col( $wpdb->prepare( "SELECT meta_id FROM {$wpdb->postmeta} WHERE post_id = %d AND meta_key = %s AND meta_value LIKE %s", $parent, self::COPIES, $wpdb->esc_like( '["' . $name . '",' ) . '%' ) ) as $row ) {
				delete_metadata_by_mid( 'post', (int) $row );
			}
		}
	}

	/** The texts a copy of a document has for a file, or null when it is not a copy of this version. */
	private function stored_texts( string $file, string $content, int $id ): ?array {
		$stored = self::opened( ( new \WP_Block_Parser() )->parse( $content )[0]['attrs'] ?? array(), $id )[ self::STORED ][ $file ] ?? null;
		$texts  = $stored['texts'] ?? null;
		if ( ( $stored['source'] ?? null ) !== $this->files[ $file ]['sourceHash'] || ! is_array( $texts ) ) {
			return null;
		}
		foreach ( $texts as $key => $value ) {
			$field = $this->files[ $file ]['fields'][ $key ] ?? null;
			if ( null === $field || ! self::fits( $field, $value ) ) {
				return null;
			}
		}

		return $texts;
	}

	/**
	 * What a write leaves of a file's text. A field its writer cannot see keeps the text it has, unless
	 * the save was checked against the fields its copy was read with.
	 *
	 * @param list<string> $checked
	 */
	private function component_edits( string $file, array $texts, array $checked = array() ): array {
		$before  = $this->component_overrides( $file );
		$after   = array();
		$changed = array();
		foreach ( $this->files[ $file ]['fields'] as $key => $field ) {
			if ( ( $texts[ $key ] ?? $field['default'] ) !== ( $before[ $key ] ?? $field['default'] ) && ! in_array( self::attribute_name( $file, $key ), $checked, true ) ) {
				$changed[] = $key;
			}
		}
		$kept = array_flip( $this->unseen( $file, $changed ) );
		if ( array() !== $kept ) {
			error_log( '[spacepress] A write by user ' . get_current_user_id() . ' left out component text that no page shows them.' );
		}
		$texts = array_intersect_key( $before, $kept ) + array_diff_key( $texts, $kept );
		// Preserve a deliberate revert even when a sync already pulled the first edit.
		foreach ( $this->files[ $file ]['fields'] as $key => $field ) {
			$value = $texts[ $key ] ?? $field['default'];
			// The compiler reads `{" "}` as space between texts, so a sync could not write it.
			$value = is_string( $value ) && $value !== $field['default'] && 1 === preg_match( '/^[\s\p{Z}\x{85}]*$/u', $value ) ? '' : $value;
			if ( $value !== $field['default'] || isset( $before[ $key ] ) ) {
				$after[ $key ] = $value;
			}
		}

		return $after;
	}

	/** Files whose text only this page renders, and which can be saved with it. */
	private function own_files( array $page ): array {
		return array_values( array_filter( array_keys( $page['components'] ?? array() ), fn ( string $file ): bool => isset( $this->files[ $file ] ) && ! $this->files[ $file ]['shared'] && $this->provisioned( $file ) ) );
	}

	/** The page's component text as its document stores it, with these changes. */
	private function own_texts( array $page, array $changes = array() ): string {
		$fields = $this->component_fields( $page, false );
		$files  = array();
		foreach ( $this->own_files( $page ) as $file ) {
			$files[ $file ] = $this->component_overrides( $file );
		}
		foreach ( $changes as $name => $value ) {
			[ $file, $key, $field ] = $fields[ $name ];
			if ( isset( $files[ $file ] ) && ( $value !== $field['default'] || isset( $files[ $file ][ $key ] ) ) ) {
				$files[ $file ][ $key ] = $value;
			}
		}

		return $this->text_document( $files );
	}

	/**
	 * The page's own component text for this reader: as it is now, or as a revision has it.
	 *
	 * @param ?list<string> $names The fields to give, when that is known without a render.
	 */
	private function given_texts( string $route, ?\WP_Post $revision = null, ?array $names = null ): array {
		$fields = $this->component_fields( $this->pages[ $route ], false );
		$out    = array();
		foreach ( $names ?? array_keys( $this->visible( $route )['values'] ) as $name ) {
			[ $file, $key, $field ] = $fields[ $name ] ?? array( null, null, null );
			if ( null === $file || ! $this->provisioned( $file ) ) {
				continue;
			}
			$texts        = null === $revision ? null : $this->stored_texts( $file, $revision->post_excerpt, self::document_of( $revision ) );
			$out[ $name ] = ( $texts ?? $this->component_overrides( $file ) )[ $key ] ?? $field['default'];
		}

		return $out;
	}

	/**
	 * What a write of the page document does to its component text. A copy that does not list a file, as
	 * one from when other pages showed it too, says nothing about its text.
	 */
	private function restored_texts( array $page, int $id, string $incoming ): string {
		$files = array();
		$same  = $this->is_unchanged( $id, $incoming, get_post( $id )->post_excerpt );
		foreach ( $this->own_files( $page ) as $file ) {
			$texts          = $same ? null : $this->stored_texts( $file, $incoming, $id );
			$files[ $file ] = null === $texts ? $this->component_overrides( $file ) : $this->component_edits( $file, $texts, $this->answering[ $id ] ?? array() );
		}

		return $this->text_document( $files );
	}

	/**
	 * A write that hands back the copy the document has changes no text. The live text can be newer than
	 * that copy. A document of an earlier runtime can hold the texts themselves. A checked save always means them.
	 */
	private function is_unchanged( int $id, string $incoming, string $stored ): bool {
		$name = self::named( $incoming );

		return null === $name ? $incoming === $stored && ! isset( $this->answering[ $id ] ) : self::named( $stored ) === $name;
	}

	/** The first save keeps this copy as a revision, so it has to hold the text the page has now. */
	private function record_texts( string $route, int $id ): void {
		$attrs = static fn ( string $content ): array => ( new \WP_Block_Parser() )->parse( $content )[0]['attrs'] ?? array();
		$has   = get_post( $id )->post_excerpt;
		$needs = $this->own_texts( $this->pages[ $route ] );
		// Only the lock below may add a copy, or two people who open the page would each add one.
		if ( $has === $needs || ( is_string( $attrs( $has )[ self::STORED ] ?? null ) && self::opened( $attrs( $has ), $id ) === $attrs( $needs ) ) ) {
			return;
		}
		Migrator::locked(
			$this->plugin->connection(),
			$this->option( $route ),
			function () use ( $route, $id ): void {
				wp_cache_delete( 'alloptions', 'options' );
				$this->write_text( $id, 'post_excerpt', $this->own_texts( $this->pages[ $route ] ) );
			}
		);
	}

	/** Nobody changed the document, so this is no revision of it. */
	private function write_text( int $id, string $part, string $content ): void {
		$wpdb = $this->plugin->connection()->wpdb();
		$wpdb->update( $wpdb->posts, array( $part => $this->put_away( $content, $id ) ), array( 'ID' => $id ) );
		clean_post_cache( $id );
	}

	/** Also cover PHP saves and revision restores of a shared record, which skip the REST controller. */
	private function protect_text( array $data, array $postarr, array $sent ): array {
		$data['post_status']  = 'private';
		$data['post_parent']  = 0;
		$data['post_excerpt'] = '';
		$data['post_title']   = self::TEXT_TITLE;
		$id                   = (int) ( $postarr['ID'] ?? 0 );
		if ( 0 === $id ) {
			return $data;
		}
		$data['post_content'] = wp_slash( $this->restored_text( $id, $this->unfiltered( get_post( $id ), 'post_content', $data, $sent ) ) );
		$this->track_write( $id, self::FILE . get_post_meta( $id, self::FILE_META, true ) );

		return $data;
	}

	/** What a write of a shared record leaves in it. */
	private function restored_text( int $id, string $incoming ): string {
		$stored = get_post( $id )->post_content;
		$file   = get_post_meta( $id, self::FILE_META, true );
		if ( ! $this->is_record( $file, $id ) ) {
			return $stored;
		}
		$texts = $this->is_unchanged( $id, $incoming, $stored ) ? null : $this->stored_texts( $file, $incoming, $id );

		// A copy can be gone, and another version's text could land on another literal. Keep the live text then.
		// The record's own copy can be older.
		return $this->text_document( array( $file => null === $texts ? $this->component_overrides( $file ) : $this->component_edits( $file, $texts, $this->answering[ $id ] ?? array() ) ) );
	}

	/** Someone else can restore an autosave, so it may hold no text that its writer cannot see. */
	private function protect_autosave( array $data, \WP_Post $document, array $sent ): array {
		if ( self::TEXT_TYPE === $document->post_type ) {
			$data['post_content'] = wp_slash( $this->restored_text( $document->ID, $this->unfiltered( $document, 'post_content', $data, $sent ) ) );
			$data['post_excerpt'] = '';
		} elseif ( self::POST_TYPE === $document->post_type ) {
			$page                 = $this->pages[ get_post_meta( $document->ID, self::ROUTE_META, true ) ] ?? null;
			$data['post_content'] = wp_slash( $this->unfiltered( $document, 'post_content', $data, $sent ) );
			$data['post_excerpt'] = null === $page ? '' : wp_slash( $this->restored_texts( $page, $document->ID, $this->unfiltered( $document, 'post_excerpt', $data, $sent ) ) );
		}

		return $data;
	}

	private function store_texts( string $file, array $overrides ): void {
		$owner = self::FILE . $file;
		$entry = $this->entry( $owner );
		if ( $overrides !== $entry['overrides'] ) {
			$this->store( $owner, $entry['post'], $overrides, $entry, array_intersect_key( $entry, array_fill_keys( array( 'record', 'before' ), true ) ) );
			GitDispatch::notify();
		}
		Cache::optionWritten( $this->option( $owner ) );
	}

	/** After a write of a shared record: its text is live on every page that renders the file. */
	private function on_text_save( \WP_Post $post ): void {
		$file  = get_post_meta( $post->ID, self::FILE_META, true );
		$texts = $this->is_record( $file, $post->ID ) ? $this->stored_texts( $file, $post->post_content, $post->ID ) : null;
		if ( null === $texts ) {
			return;
		}
		$this->store_texts( $file, $texts );
		// The read index names every copy. These pages may have one from before their text was recorded.
		$paths = array_unique( array_merge( ...$this->files[ $file ]['pages'] ) );
		Purges::announce( array_map( static fn ( string $path ): string => home_url( AppRouter::address( $path ) ), array_values( $paths ) ) );
	}

	private function is_record( mixed $file, int $id ): bool {
		return is_string( $file ) && ! empty( $this->files[ $file ]['shared'] ) && $this->provisioned( $file )
			&& ( $this->entry( self::FILE . $file )['post'] ?? null ) === $id;
	}

	/**
	 * An editor may open the record of a file that a page they can edit shows them text of. When it
	 * takes too long to find one they may not. The page an editor has open is tried first.
	 */
	private function can_edit_text( int $id ): bool {
		$file = get_post_meta( $id, self::FILE_META, true );
		if ( ! $this->is_record( $file, $id ) ) {
			return false;
		}
		// The save in progress was allowed, and its answer renders nothing.
		$all = isset( $this->answering[ $id ] ) || current_user_can( 'manage_options' );
		foreach ( array_intersect_key( $this->pages, array( (string) $this->asked => true ) ) + $this->pages as $route => $page ) {
			if ( ! isset( $page['components'][ $file ] ) || ! AppRouter::instance()?->can_edit_tsx( (string) $route ) ) {
				continue;
			}
			if ( $all ) {
				return true;
			}
			if ( $this->judged > self::CHECK_SECONDS && (string) $route !== $this->asked ) {
				break;
			}
			$start         = microtime( true );
			$shown         = $this->shown_of( $file, (string) $route );
			$this->judged += microtime( true ) - $start;
			if ( array() !== $shown ) {
				return true;
			}
		}

		return false;
	}

	/** A list leaves out what its reader may not open, but its total would still count it. */
	public function list_texts( array $args ): array {
		$ids = array();
		foreach ( $this->files as $file => $spec ) {
			if ( $spec['shared'] && $this->provisioned( $file ) ) {
				$ids[] = $this->entry( self::FILE . $file )['post'];
			}
		}

		return self::only_listed( $args, $ids );
	}

	public function list_pages( array $args ): array {
		return self::only_listed( $args, array_filter( array_map( static fn ( int|string $route ): ?int => self::post_id( (string) $route ), array_keys( $this->pages ) ) ) );
	}

	/** @param list<int> $ids */
	private static function only_listed( array $args, array $ids ): array {
		if ( ! empty( $args['post__in'] ) ) {
			$ids = array_intersect( array_map( intval( ... ), $args['post__in'] ), $ids );
		}
		// Core ignores the one when it has the other.
		$ids              = array_diff( $ids, array_map( intval( ... ), $args['post__not_in'] ?? array() ) );
		$args['post__in'] = array_values( array_filter( $ids, static fn ( int $id ): bool => current_user_can( 'edit_post', $id ) ) ) ?: array( 0 ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Core lists everything for an empty list.

		return $args;
	}

	// ================================================================ revisions of what was read

	/**
	 * The revision of a copy, bound to its reader and to the component fields they were given. A save
	 * can name no other field, and its answer needs no other.
	 *
	 * @param list<string> $names
	 */
	private static function token( \WP_Post $post, string $save, array $names ): string {
		if ( array() === $names ) {
			return Rev::document( $post, $save );
		}
		sort( $names );
		$claim = (string) wp_json_encode( $names );

		// Someone whose role changed may no longer be shown these fields.
		return Rev::document( $post, $save . '|' . get_current_user_id() . '|' . self::rights() . '|' . $claim ) . '.' . Base64Url::encode( $claim );
	}

	/** What the current user may do, also by a plugin's word. */
	private static function rights(): string {
		$user = wp_get_current_user();
		$caps = (array) apply_filters( 'user_has_cap', $user->allcaps, array( 'manage_options' ), array( 'manage_options', $user->ID ), $user ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound -- Core's filter, asked as core asks it.
		ksort( $caps );

		return (string) wp_json_encode( array( CoreAccess::viewer()?->user['role'] ?? null, $caps ) );
	}

	private static function token_names( mixed $token ): array {
		$claim = is_string( $token ) && str_contains( $token, '.' ) ? json_decode( (string) Base64Url::decode( explode( '.', $token, 2 )[1] ), true ) : null;

		return is_array( $claim ) && array_is_list( $claim ) ? array_filter( $claim, is_string( ... ) ) : array();
	}

	/** Text saved with the page counts as part of its document. */
	private function save_id( string $route ): string {
		$id = $this->entry( $route )['save'] ?? '';
		foreach ( $this->own_files( $this->pages[ $route ] ) as $file ) {
			$id .= ':' . $this->entry( self::FILE . $file )['save'];
		}

		return $id;
	}

	// ================================================================ REST

	/** What the editor needs beside the page's own fields. */
	private function describe_components( string $route ): array {
		$fields = $this->component_fields( $this->pages[ $route ] );
		$seen   = $this->visible( $route );
		$out    = array(
			'tsxFields'   => array(),
			'tsxSections' => $seen['sections'],
			'tsxShared'   => array(),
			'tsxHeld'     => array_map( fn ( string $file ): string => $this->files[ $file ]['name'], $seen['held'] ),
			// Whose history can have edits that were lost, until someone edits the text again.
			'tsxOlder'    => array(
				'page'   => ! empty( $this->entry( $route )['older'] ),
				'shared' => array(),
			),
		);
		$shared = array();
		foreach ( $seen['values'] as $name => $value ) {
			[ $file, , $field ] = $fields[ $name ];
			if ( ! $this->provisioned( $file ) ) {
				continue;
			}
			$spec                      = $this->files[ $file ];
			$out['tsxFields'][ $name ] = array_diff_key( $field, array_flip( array( 'default', 'prop', 'on', 'more', 'usedOn' ) ) )
				+ ( 'list' === $field['kind'] ? array( 'minItems' => 1 ) : array() )
				+ array( 'file' => $file );
			if ( $spec['shared'] ) {
				$out['tsxFields'][ $name ] += array(
					'sharedName' => $spec['name'],
					'record'     => $this->entry( self::FILE . $file )['post'],
				) + $this->shared_with( $spec, $field, $name, $this->pages[ $route ]['path'] );
				$shared[ $file ][ $name ]   = $value;
			}
		}
		foreach ( array_unique( array_map( static fn ( string $name ): string => $fields[ $name ][0], array_keys( $out['tsxFields'] ) ) ) as $file ) {
			if ( empty( $this->entry( self::FILE . $file )['older'] ) ) {
				continue;
			}
			if ( $this->files[ $file ]['shared'] ) {
				$out['tsxOlder']['shared'][] = $this->files[ $file ]['name'];
			} else {
				$out['tsxOlder']['page'] = true;
			}
		}
		foreach ( $shared as $file => $values ) {
			$post               = get_post( $this->entry( self::FILE . $file )['post'] );
			$out['tsxShared'][] = $values + array(
				'id'       => $post->ID,
				'type'     => $post->post_type,
				'status'   => $post->post_status,
				'title'    => array(
					'raw'      => $this->files[ $file ]['name'],
					'rendered' => $this->files[ $file ]['name'],
				),
				Rev::FIELD => self::token( $post, $this->entry( self::FILE . $file )['save'], array_keys( $values ) ),
			);
		}

		return $out;
	}

	/**
	 * What an editor learns about the other pages that show a field, or whose code uses its text in a
	 * way a render does not tell. Only a page that renders for this viewer is named: its code can hide
	 * it from them, as a guard can.
	 */
	private function shared_with( array $spec, array $field, string $name, string $path ): array {
		$more   = ! empty( $field['more'] ) || array() !== $this->closed( $spec, $field );
		$others = array();
		foreach ( array_diff( $this->paths( $spec, $field ), array( $path ) ) as $other ) {
			$read = $this->read_on( $other );
			if ( null === $read ) {
				$more = true;
			} elseif ( isset( $read[ $name ] ) || in_array( $other, $field['usedOn'] ?? array(), true ) ) {
				$others[] = $other;
			}
		}
		sort( $others );

		return array( 'sharedWith' => array_map( AppRouter::address( ... ), $others ) ) + ( $more ? array( 'sharedMore' => true ) : array() );
	}

	/** The fields of a shared file that a page shows this viewer. */
	private function shown_of( string $file, string $route ): array {
		$fields = $this->component_fields( $this->pages[ $route ], true );

		return array_values( array_filter( array_keys( $this->visible( $route )['values'] ), static fn ( string $name ): bool => ( $fields[ $name ][0] ?? null ) === $file ) );
	}

	/**
	 * The shared content that a page shows this viewer, by name: its document, and a reader of the texts
	 * they may see in one of its revisions.
	 *
	 * @return array<string, array{\WP_Post, callable(\WP_Post): list<string>}>
	 */
	public static function shared_documents( int $page_id ): array {
		$self  = self::$instance;
		$route = get_post_meta( $page_id, self::ROUTE_META, true );
		$found = array();
		if ( null === $self || ! is_string( $route ) || self::post_id( $route ) !== $page_id ) {
			return $found;
		}
		foreach ( array_unique( array_column( $self->component_fields( $self->pages[ $route ], true ), 0 ) ) as $file ) {
			$names = $self->shown_of( $file, $route );
			$post  = get_post( $self->entry( self::FILE . $file )['post'] ?? 0 );
			if ( array() === $names || ! $post instanceof \WP_Post || ! $self->is_record( $file, $post->ID ) ) {
				continue;
			}
			$found[ $self->files[ $file ]['name'] ] = array(
				$post,
				static function ( \WP_Post $revision ) use ( $self, $file, $names ): array {
					$stored = $self->stored_texts( $file, $revision->post_content, self::document_of( $revision ) );

					return null === $stored ? array() : self::flat( $self->named_texts( $file, $stored, $names ) );
				},
			);
		}

		return $found;
	}

	/** The text a revision of a page holds for components only that page shows, as this viewer may see it. */
	public static function component_words( int $page_id, \WP_Post $revision ): array {
		$route = get_post_meta( $page_id, self::ROUTE_META, true );

		return null === self::$instance || ! is_string( $route ) || self::post_id( $route ) !== $page_id ? array()
			: self::flat( self::$instance->given_texts( $route, $revision ) );
	}

	/**
	 * Where else a change to shared content shows, as far as this viewer may know.
	 *
	 * @param array<string, string> $before @param array<string, string> $after Post fields.
	 * @return array{pages: list<string>, more: bool}
	 */
	public static function shown_on( int $id, int $page_id, array $before, array $after ): array {
		$self  = self::$instance;
		$file  = get_post_meta( $id, self::FILE_META, true );
		$route = get_post_meta( $page_id, self::ROUTE_META, true );
		$where = array(
			'pages' => array(),
			'more'  => false,
		);
		if ( null === $self || ! $self->is_record( $file, $id ) || ! is_string( $route ) || self::post_id( $route ) !== $page_id ) {
			return array( 'more' => true ) + $where;
		}
		$fields = $self->component_fields( $self->pages[ $route ], true );
		$texts  = static fn ( array $copy ): array => $self->named_texts( $file, $self->stored_texts( $file, $copy['post_content'] ?? '', $id ) ?? array(), $self->shown_of( $file, $route ) );
		$old    = $texts( $before );
		foreach ( $texts( $after ) as $name => $value ) {
			if ( ( $old[ $name ] ?? null ) !== $value ) {
				$found          = $self->shared_with( $self->files[ $file ], $fields[ $name ][2], $name, $self->pages[ $route ]['path'] );
				$where['pages'] = array_values( array_unique( array_merge( $where['pages'], $found['sharedWith'] ) ) );
				$where['more']  = $where['more'] || ! empty( $found['sharedMore'] );
			}
		}

		return $where;
	}

	/** What people call a piece of shared content: the name of its file. */
	public static function shared_name( int $id ): ?string {
		$file = get_post_meta( $id, self::FILE_META, true );

		return null !== self::$instance && self::$instance->is_record( $file, $id ) ? self::$instance->files[ $file ]['name'] : null;
	}

	private static function flat( array $values ): array {
		$texts = array();
		array_walk_recursive(
			$values,
			static function ( mixed $value ) use ( &$texts ): void {
				$texts[] = (string) $value;
			}
		);

		return $texts;
	}

	public function note_request( mixed $response, array $handler, \WP_REST_Request $request ): mixed {
		// A page can make requests of its own while it is rendered for this one.
		if ( null === self::$preview ) {
			$this->asked  = self::requested_route( $request );
			$this->looked = 0;
			$this->judged = 0;
		}

		return $response;
	}

	/** The page a request reads or saves a record for. */
	private static function requested_route( \WP_REST_Request $request ): ?string {
		$page_id = (int) $request->get_param( self::PAGE_PARAM );
		$route   = $page_id > 0 ? get_post_meta( $page_id, self::ROUTE_META, true ) : null;

		return is_string( $route ) && self::post_id( $route ) === $page_id ? $route : null;
	}

	/** The fields of a record that the page named in the request shows this viewer. */
	private function names_for( string $file, \WP_REST_Request $request ): array {
		$route = self::requested_route( $request );

		return null === $route ? array() : $this->shown_of( $file, $route );
	}

	/** A record alone says nothing about its text. Only a page can tell what this viewer may see. */
	public function prepare_text( \WP_REST_Response $response, \WP_Post $post, \WP_REST_Request $request ): \WP_REST_Response {
		$file = get_post_meta( $post->ID, self::FILE_META, true );
		if ( 'edit' !== $request['context'] || ! $this->is_record( $file, $post->ID ) ) {
			return $response;
		}
		$names = $this->answering[ $post->ID ] ?? $this->names_for( $file, $request );
		if ( array() !== $names ) {
			$name                         = $this->files[ $file ]['name'];
			$response->data               = $this->named_texts( $file, $this->component_overrides( $file ), $names ) + $response->data;
			$response->data['title']      = array(
				'raw'      => $name,
				'rendered' => $name,
			);
			$response->data[ Rev::FIELD ] = self::token( $post, $this->entry( self::FILE . $file )['save'], $names );
		}

		return $response;
	}

	private function prepare_text_revision( \WP_REST_Response $response, \WP_Post $revision, \WP_REST_Request $request ): \WP_REST_Response {
		$file = get_post_meta( $revision->post_parent, self::FILE_META, true );
		if ( 'edit' === $request['context'] && $this->is_record( $file, $revision->post_parent ) ) {
			$texts          = $this->stored_texts( $file, $revision->post_content, $revision->post_parent );
			$response->data = ( null === $texts ? array() : $this->named_texts( $file, $texts, $this->names_for( $file, $request ) ) )
				+ array(
					'versionId' => RevisionVersions::of( $revision->ID ),
					'textGone'  => self::gone( $revision->post_content, $revision->post_parent ),
				) + $response->data;
		}

		return $response;
	}

	private function named_texts( string $file, array $texts, array $names ): array {
		$out = array();
		foreach ( $this->files[ $file ]['fields'] as $key => $field ) {
			$name = self::attribute_name( $file, $key );
			if ( in_array( $name, $names, true ) ) {
				$out[ $name ] = $texts[ $key ] ?? $field['default'];
			}
		}

		return $out;
	}

	/** Every text of a file once this request is saved, or null when it names or holds what it cannot. */
	private function sent_texts( string $file, array $names, \WP_REST_Request $request ): ?array {
		$changes = array_filter( $request->get_params(), static fn ( string $name ): bool => str_starts_with( $name, 'c_' ), ARRAY_FILTER_USE_KEY );
		$texts   = $this->component_overrides( $file );
		foreach ( $this->files[ $file ]['fields'] as $key => $field ) {
			$name = self::attribute_name( $file, $key );
			if ( array_key_exists( $name, $changes ) && in_array( $name, $names, true ) && self::fits( $field, $changes[ $name ] ) ) {
				$texts[ $key ] = $changes[ $name ];
				unset( $changes[ $name ] );
			}
		}

		return array() === $changes ? $texts : null;
	}

	public function validate_text( object $prepared, \WP_REST_Request $request ): object {
		if ( is_wp_error( $prepared ) ) {
			return $prepared;
		}
		$id       = $prepared->ID ?? 0;
		$file     = get_post_meta( $id, self::FILE_META, true );
		$route    = self::requested_route( $request );
		$expected = $request->get_param( Rev::FIELD );
		$names    = self::token_names( $expected );
		// Without a page, nothing checked the change.
		if ( ! $this->is_record( $file, $id ) || 'private' !== ( $prepared->post_status ?? 'private' ) || null === $route ) {
			return new \WP_Error( 'source_conflict', __( 'Open the current page before saving.' ), array( 'status' => 409 ) );
		}
		if ( self::token( get_post( $id ), $this->entry( self::FILE . $file )['save'], $names ) !== $expected ) {
			$name = array() === $this->shown_of( $file, $route ) ? __( 'Shared content' ) : $this->files[ $file ]['name'];
			/* translators: %s: Name of shared content, such as Closing banner. */
			return new \WP_Error( 'sp_stale_revision', sprintf( __( '%s has changed. Copy your edits, reload the page, then reapply them.' ), $name ), array( 'status' => 409 ) );
		}
		$texts = $this->sent_texts( $file, $names, $request );
		if ( null === $texts ) {
			return new \WP_Error( 'invalid_tsx_page', __( 'Check the text and links, then reopen the page if its code has changed.' ), array( 'status' => 422 ) );
		}
		$prepared->post_content = $this->text_document( array( $file => $this->component_edits( $file, $texts, $names ) ) );
		$this->answering[ $id ] = $names;

		return $prepared;
	}

	/** {@see breaking_save()} for a shared record. */
	private function breaking_text( string $file, \WP_REST_Request $request ): ?\WP_Error {
		$expected = $request->get_param( Rev::FIELD );
		$names    = self::token_names( $expected );
		$route    = self::requested_route( $request );
		$texts    = $this->sent_texts( $file, $names, $request );
		if ( null === $route || null === $texts || self::token( get_post( (int) $request['id'] ), $this->entry( self::FILE . $file )['save'], $names ) !== $expected ) {
			return null;
		}
		$live    = $this->named_texts( $file, $this->component_overrides( $file ), $names );
		$changed = array_filter( $this->named_texts( $file, $texts, $names ), static fn ( mixed $value, string $name ): bool => $value !== $live[ $name ], ARRAY_FILTER_USE_BOTH );
		if ( array() === $changed ) {
			return null;
		}
		$own = self::document( $this->pages[ $route ], get_post( self::post_id( $route ) )->post_content ) ?? array();
		if ( self::breaks_page( $route, $own, $own, $changed ) ) {
			return new \WP_Error( 'invalid_tsx_page', __( 'The page cannot be shown with these values. Undo your last change, then save again.' ), array( 'status' => 422 ) );
		}

		// The edit can have begun on another page, so check wherever the file is shown.
		$fields = $this->component_fields( array( 'components' => array( $file => array_keys( $this->files[ $file ]['fields'] ) ) ) );

		return $this->breaks_others( $fields, $changed )
			? new \WP_Error( 'invalid_tsx_page', __( 'Another page that shows this text cannot be shown with it. Undo your last change, then save again.' ), array( 'status' => 422 ) )
			: null;
	}

	/** The types of post a query can find text of. */
	private static function searched_types( ?\WP_Query $query ): array {
		if ( null === $query ) {
			return array();
		}
		$types = array_filter( (array) $query->get( 'post_type' ) );
		if ( in_array( 'revision', $types, true ) ) {
			$parents = array_filter( array( $query->get( 'post_parent' ), ...(array) $query->get( 'post_parent__in' ) ) );

			return array() === $parents ? array( self::TEXT_TYPE ) : array_map( get_post_type( ... ), $parents );
		}

		return $types;
	}

	/** A stored text must not answer a search: a match would say that text nobody was shown exists. */
	public function search_columns( mixed $columns, mixed $search = '', ?\WP_Query $query = null ): array {
		// Core casts what the filters return.
		$columns = (array) $columns;
		$types   = self::searched_types( $query );
		$hidden  = in_array( self::TEXT_TYPE, $types, true ) ? array( 'post_content', 'post_excerpt' ) : ( in_array( self::POST_TYPE, $types, true ) ? array( 'post_excerpt' ) : array() );

		if ( array() === $hidden ) {
			return $columns;
		}

		// Core searches every column when none is left.
		return array_values( array_diff( $columns, $hidden ) ) ?: array( 'post_title' ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- An empty list is what to replace.
	}

	/**
	 * Core ranks matches by the excerpt and content, also when it was told not to search them, for an
	 * order that is empty in any way or names relevance in any encoding. Lists of revisions skip the
	 * filter for that order, but not this action.
	 */
	public function search_order( \WP_Query $query ): void {
		if ( '' === (string) $query->get( 's' ) || ! array_intersect( self::searched_types( $query ), array( self::POST_TYPE, self::TEXT_TYPE ) ) ) {
			return;
		}
		$order = $query->get( 'orderby' );
		$names = is_array( $order ) ? array_keys( $order ) : explode( ' ', (string) $order );
		if ( array() === $names || array() !== array_diff( $names, self::ORDERS ) ) {
			$query->set( 'orderby', 'date ID' );
		}
	}

	/** A list of posts in wp-admin can print it. */
	public function hide_excerpt( mixed $excerpt, mixed $post = null ): mixed {
		// Themes also pass an ID, an array or nothing.
		$post = get_post( is_array( $post ) ? ( $post['ID'] ?? null ) : $post );
		return in_array( get_post_type( 'revision' === $post?->post_type ? $post->post_parent : $post ), array( self::POST_TYPE, self::TEXT_TYPE ), true ) ? '' : $excerpt;
	}

	/** Another filter may have refused the post already, with an error in place of its data. */
	public function hide_xmlrpc_text( mixed $data, mixed $post = null ): mixed {
		$post = $post instanceof \WP_Post ? $post->to_array() : $post;
		if ( ! is_array( $data ) || ! isset( $post['post_type'] ) ) {
			return $data;
		}
		if ( 'revision' === $post['post_type'] ) {
			$post = get_post( $post['post_parent'], ARRAY_A ) ?? $post;
		}
		$hidden = match ( $post['post_type'] ) {
			self::TEXT_TYPE => array( 'post_content', 'post_excerpt' ),
			self::POST_TYPE => array( 'post_excerpt' ),
			default => array(),
		};

		return array_diff_key( $data, array_flip( $hidden ) );
	}

	/** wp-admin's comparison screen has no page to check the text against. */
	public function hide_revision_text( mixed $value, mixed $field = null, mixed $revision = null ): mixed {
		$parent = $revision instanceof \WP_Post ? get_post_type( 'revision' === $revision->post_type ? $revision->post_parent : $revision->ID ) : null;

		return self::TEXT_TYPE === $parent || ( self::POST_TYPE === $parent && 'post_excerpt' === $field ) ? '' : $value;
	}

	// ================================================================ sync

	/** Pending edits of component files, by path. Never the default of a field nobody changed. */
	private function component_changes( string $file, bool $history ): array {
		$waiting = $this->waiting( self::FILE . $file, $this->files[ $file ] );
		if ( ! $history && $this->is_damaged( $this->option( self::FILE . $file ) ) ) {
			// Which files hold text that no page shows this account is not theirs to know.
			throw self::unreadable_export( $this->option( self::FILE . $file ), current_user_can( 'manage_options' ) ? $file : 'a component file' );
		}
		if ( array() === $waiting ) {
			return array();
		}
		$record = array(
			'kind' => 'tsx-file',
			'file' => $file,
		);
		$hidden = array() !== $this->unseen( $file, array_keys( array_merge( ...array_column( $waiting, 'overrides' ) ) ) );
		if ( $history ) {
			$entry = $this->stored( self::FILE . $file );
			$post  = $entry['post'] > 0 ? get_post( $entry['post'] ) : null;
			// The edits are live and exported even if someone deleted their document.
			return null === $post || $hidden ? array() : array(
				$record + array(
					'postId'     => $post->ID,
					'title'      => self::TEXT_TYPE === $post->post_type ? $this->files[ $file ]['name'] : $post->post_title,
					'modifiedAt' => str_replace( ' ', 'T', $post->post_modified_gmt ) . '.000Z',
					'revisions'  => RevisionVersions::recent( $post ),
				),
			);
		}
		if ( $hidden ) {
			throw new HttpError( 403, 'component_text_hidden', 'This site has pending edits to text that no page shows this account. Run ' . self::sync_command() . ' as an administrator.' );
		}

		return self::exported( $record, $waiting );
	}

	/**
	 * Edits whose file this build no longer has text of: it moved, went away, or opted out. No page
	 * shows them, so only an administrator can tell what they are. An entry that cannot be read may
	 * have lost the name of its file, so its option stands for it.
	 */
	private function left_behind(): array {
		if ( ! current_user_can( 'manage_options' ) ) {
			return array();
		}
		$owners = array_merge( array_keys( $this->pages ), array_map( static fn ( string $file ): string => self::FILE . $file, array_keys( $this->files ) ) );
		$known  = array_flip( array_map( fn ( mixed $owner ): string => $this->option( (string) $owner ), $owners ) );
		$out    = array();
		foreach ( array_keys( wp_load_alloptions() ) as $name ) {
			$name = (string) $name;
			// Another plugin's option can begin like this too.
			if ( ! str_starts_with( $name, $this->prefix() ) || 1 !== preg_match( '/^[0-9a-f]{64}$/D', substr( $name, strlen( $this->prefix() ) ) ) || isset( $known[ $name ] ) ) {
				continue;
			}
			$entry = get_option( $name );
			$file  = is_array( $entry ) ? ( $entry['file'] ?? null ) : null;
			$waits = array_filter(
				self::has_edits( $entry ) ? array( self::rest( $entry ), $entry ) : array(),
				static fn ( ?array $edits ): bool => ! empty( $edits['overrides'] ) && ! self::is_marked( $edits ) && ! self::is_listed( $edits )
			);
			if ( $this->is_damaged( $name ) || ( array() !== $waits && null !== $file && ! is_string( $file ) ) ) {
				$out[] = array(
					'file'       => is_string( $file ) ? $file : "the option $name",
					'unreadable' => $name,
				);
			} elseif ( null !== $file ) {
				$record = array(
					'kind' => 'tsx-file',
					'file' => $file,
					'gone' => true,
				);
				array_push( $out, ...self::exported( $record, array_values( $waits ) ) );
			}
		}

		// A cursor counts them, so their order must not change between two requests.
		usort( $out, static fn ( array $a, array $b ): int => strcmp( $a['file'], $b['file'] ) );

		return $out;
	}

	/** An earlier runtime asks the document. Someone can delete that, or change a text and keep the save, so the entry comes first. */
	private function mark_published( string $owner, array $entry ): void {
		$blog = get_current_blog_id();
		$mark = function () use ( $owner, $entry ): void {
			if ( ! $this->write_mark( $owner, $entry ) || ! $this->lacks_mark( $owner, $entry ) ) {
				return;
			}
			// The database was asked, and update_post_meta() compares with the cache.
			wp_cache_delete( $entry['post'], 'post_meta' );
			$wpdb = $this->plugin->connection()->wpdb();
			update_post_meta( $entry['post'], '_sp_tsx_published', wp_slash( $entry['save'] ) );
			$failed = '' !== $wpdb->last_error;
			if ( $this->lacks_mark( $owner, $entry ) ) {
				$message = "The note of the document {$entry['post']} for the option {$this->option( $owner )} was not written.";
				// A plugin can refuse it for good. Only an earlier runtime needs it, so that may not stop an installation.
				throw $failed || '' !== $wpdb->last_error ? new \RuntimeException( $message ) : new NoteRefused( $message );
			}
		};
		$this->plugin->connection()->afterCommit( static fn () => Runtime::on_blog( $blog, $mark ) );
	}

	/**
	 * Whether a page's document is there and does not name the save that its entry says is published. One
	 * of another page keeps the note of that page: each would replace the other's on every visit.
	 *
	 * @param ?array<int, string> $published What the documents say, when that is known.
	 */
	private function lacks_mark( string $owner, array $entry, ?array $published = null ): bool {
		$id = $entry['post'];

		return isset( $this->pages[ $owner ] ) && $id > 0 && ( ( $published ?? $this->published( array( $id ) ) )[ $id ] ?? '' ) !== $entry['save']
			&& self::POST_TYPE === get_post_type( $id ) && get_post_meta( $id, self::ROUTE_META, true ) === $owner;
	}

	/**
	 * Notes it only if the option still holds this save with these texts: anyone may write meanwhile, and
	 * another tool can change a text and keep the save. The rest stays as it is stored, also a part that
	 * opening the editor has to refuse. It is about what is committed, and begins no transaction: that
	 * would end one that another plugin began.
	 *
	 * @return bool Whether the option says so now.
	 */
	private function write_mark( string $owner, array $entry ): bool {
		$key  = $this->option( $owner );
		$wpdb = $this->plugin->connection()->wpdb();
		// MySQL 9.6 has no MD5() of its own any more, and WordPress's SQLite plugin has no SHA2().
		$hash = $this->plugin->connection()->sqlite() ? 'MD5( option_value )' : 'SHA2( option_value, 256 )';
		// The table compares text without regard to case, and the database can hold it in another charset.
		$read   = static fn (): ?object => $wpdb->get_row( $wpdb->prepare( "SELECT option_value, {$hash} AS bytes FROM {$wpdb->options} WHERE option_name = %s", $key ) ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- One of two expressions.
		$is     = static fn ( mixed $saved ): bool => is_array( $saved ) && ( $saved['save'] ?? null ) === $entry['save'] && ( $saved['overrides'] ?? null ) === $entry['overrides'];
		$row    = $read();
		$saved  = maybe_unserialize( $row->option_value ?? '' );
		$same   = $is( $saved );
		$marked = $same && self::is_marked( $saved );
		$failed = '' !== $wpdb->last_error;
		if ( $same && ! $marked && ! $failed ) {
			$marked = 1 === $wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->options} SET option_value = %s WHERE option_name = %s AND {$hash} = %s", serialize( array( 'published' => true ) + $saved ), $key, (string) $row->bytes ) ); // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.serialize_serialize, WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- As update_option() stores it, and one of two expressions.
			if ( ! $marked ) {
				$failed = '' !== $wpdb->last_error;
				$now    = $failed ? null : $read();
				$failed = $failed || '' !== $wpdb->last_error || $now?->bytes === $row->bytes;
				// Another request can have noted it meanwhile, and ended before it came to the document.
				$saved  = maybe_unserialize( $now->option_value ?? '' );
				$marked = $is( $saved ) && self::is_marked( $saved );
			}
		}
		// Also when someone else wrote it: this request may have read an old copy.
		wp_cache_delete( 'alloptions', 'options' );
		unset( $this->values[ get_current_blog_id() ][ $owner ] );
		$this->seen = array();
		if ( $failed ) {
			throw new \RuntimeException( "The database did not write the option $key." );
		}

		return $marked;
	}
}
