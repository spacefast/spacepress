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

/**
 * Text that a page takes from component files. The file owns its text: one autoloaded option per
 * edited file holds the changed fields, so every page that renders the file shows the same value.
 *
 * A file that several pages render is a private "Shared content" record with its own revisions, which
 * the editor saves apart from the page. Text of a file that only one page renders is saved with that
 * page: its document keeps it in the excerpt, which earlier runtimes neither read nor change.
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
	private const FILE    = 'file:';
	private const SOURCES = '_spFiles';
	/** Names the page document a shared record is read for. */
	private const PAGE_PARAM = 'sp_page';
	/** Renders spent on finding props that a component tests instead of showing. */
	private const PROP_RENDERS = 12;

	/** @var array<int, list<string>> Record id → the fields its save may answer with. */
	private array $answering = array();
	/** @var array<string, array> What {@see visible()} found, by blog, user and route. */
	private array $seen = array();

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
				'show_in_rest'    => true,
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

	/** A component field as an attribute of the page's block and a property of its shared record. */
	private static function attribute_name( string $file, string $key ): string {
		return 'c_' . substr( hash( 'sha256', $file ), 0, 8 ) . '_' . $key;
	}

	/** @return array<string, array{string, string, array}> attribute name → file, field key and field */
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
		return array_map( static fn ( array $at ): array => self::attribute( $at[2] ), $this->component_fields( $page ) );
	}

	/** Every attribute a shared record can store, for the KSES filters. */
	public static function text_block(): array {
		$attributes = array();
		foreach ( self::$instance?->files ?? array() as $file => $spec ) {
			foreach ( $spec['fields'] as $key => $field ) {
				$attributes[ self::attribute_name( $file, $key ) ] = self::attribute( $field );
			}
		}

		return array() === $attributes ? array() : array( self::TEXT_BLOCK => array( 'attributes' => $attributes ) );
	}

	/** The edits of a file that are live: made to this version of it, and not yet part of the code. */
	private function component_overrides( string $file ): array {
		$entry = $this->entry( self::FILE . $file );

		return ( $entry['sourceHash'] ?? null ) === $this->files[ $file ]['sourceHash'] && empty( $entry['published'] ) ? $entry['overrides'] : array();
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
			return $value;
		}
		$name                                = self::attribute_name( $file, $key );
		self::$preview['evaluated'][ $name ] = true;
		$value                               = self::$preview['texts'][ $name ] ?? $value ?? $field['default'];

		return isset( self::$preview['marks'][ $name ] ) ? Blocks::mark( $value, $field, $name, $displayed ) : $value;
	}

	/** One property of an object of texts. The object says which literal it holds. */
	public static function copy( mixed $texts, string $property, mixed $value, bool $shown ): mixed {
		[ $owner, $keys ] = $texts instanceof JsObject && null !== $texts->copy ? $texts->copy : array( '', array() );
		$key              = $keys[ $property ] ?? null;
		// Code can have assigned another value.
		if ( null === $key || ( self::$instance?->files[ substr( $owner, strlen( self::FILE ) ) ]['fields'][ $key ]['default'] ?? null ) !== $value ) {
			return $value;
		}

		return self::value( $owner, $key, $shown ) ?? $value;
	}

	// ================================================================ what an editor may see

	/**
	 * The component fields whose text the page shows this viewer now, with their values, and the
	 * page's sections in reading order. A field needs both its mark in a render that is otherwise the
	 * same as the plain one, and its text in the plain one, which the viewer can already read.
	 *
	 * @return array{values: array<string, mixed>, sections: list<list<list<string>>>}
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
		);
		$fields = array_filter( $this->component_fields( $page ), fn ( array $at ): bool => ! $this->held( $at[0] ) );
		if ( array() === $fields ) {
			return $none;
		}
		$entry  = $this->entry( $route );
		$own    = ( self::current( $page, $entry ) ? $entry['overrides'] : array() ) + array_map( static fn ( array $field ): mixed => $field['default'], $page['fields'] );
		$render = function ( array $marks ) use ( $route, $own ): ?string {
			ob_start();
			try {
				return self::render_with( $route, $own, $marks );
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
		$specs     = array_map( static fn ( array $at ): array => $at[2], $fields );
		$marks     = array_filter( $specs, static fn ( array $field ): bool => empty( $field['prop'] ) )
			+ array_filter( $page['fields'], static fn ( array $field ): bool => empty( $field['added'] ) && empty( $field['prop'] ) );
		$html      = $render( $marks );
		if ( null === $html ) {
			return $none;
		}
		if ( Blocks::unmark( $html ) === $plain ) {
			// A component can test a prop or use it as a key, which a marked value never matches.
			$queue = array( array_filter( $specs, static fn ( array $field, string $name ): bool => ! empty( $field['prop'] ) && isset( $evaluated[ $name ] ), ARRAY_FILTER_USE_BOTH ) );
			for ( $left = self::PROP_RENDERS; $left > 0 && array() !== $queue; --$left ) {
				$props = array_shift( $queue );
				if ( array() === $props ) {
					continue;
				}
				$next = $render( $marks + $props );
				if ( null !== $next && Blocks::unmark( $next ) === $plain ) {
					$html   = $next;
					$marks += $props;
				} elseif ( count( $props ) > 1 ) {
					array_push( $queue, ...array_chunk( $props, (int) ceil( count( $props ) / 2 ), true ) );
				}
			}
		}
		$values = array();
		foreach ( $fields as $name => [ $file, $key, $field ] ) {
			$edited = $this->component_overrides( $file )[ $key ] ?? null;
			$value  = $edited ?? $field['default'];
			// A comma between two links is no text to edit. It stays a field, so keys never move.
			if ( null === $edited && 'text' === $field['kind'] && 1 === preg_match( '/^[\p{P}\p{S}\s]+$/u', $value ) ) {
				continue;
			}
			if ( isset( $evaluated[ $name ], $marks[ $name ] ) && self::shows( $html, $plain, $name, $field, $value ) ) {
				$values[ $name ] = $value;
			}
		}

		return $this->seen[ $id ] = array( // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its return together.
			'values'   => $values,
			'sections' => self::sections_of( $html, $values + $page['fields'] ),
		);
	}

	/** Whether every text in this value is on the page. An emptied one has nothing to give away. */
	private static function shows( string $html, string $plain, string $path, array $field, mixed $value ): bool {
		if ( is_array( $value ) ) {
			foreach ( $value as $key => $member ) {
				if ( ! self::shows( $html, $plain, "$path.$key", $field['item'] ?? $field['fields'][ $key ], $member ) ) {
					return false;
				}
			}
			return true;
		}

		return '' === $value || ( str_contains( $html, Html::escape( Blocks::mark( $value, $field, $path ) ) ) && str_contains( $plain, Html::escape( $value ) ) );
	}

	/**
	 * The marked fields of a page by section and sentence, in reading order. The compiler groups the
	 * fields of one file the same way (`editable_tsx::group`). Only rendering joins several files.
	 */
	private static function sections_of( string $html, array $fields ): array {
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
				$key = explode( '.', Blocks::marked_path( $mark ) )[0];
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
		$entry = $this->entry( self::FILE . $file );

		return $this->component_pending( $file, $entry ) && $entry['sourceHash'] !== $this->files[ $file ]['sourceHash'];
	}

	private function component_pending( string $file, array $entry ): bool {
		return ! empty( $entry['overrides'] ) && empty( $entry['published'] ) && ! self::incorporated( $this->files[ $file ], $entry );
	}

	/** Whether a save of this file has somewhere to go. Only opening the editor makes it so. */
	private function provisioned( string $file ): bool {
		$entry = $this->entry( self::FILE . $file );

		return ( $entry['sourceHash'] ?? null ) === $this->files[ $file ]['sourceHash'] && empty( $entry['published'] )
			&& ( ! $this->files[ $file ]['shared'] || self::TEXT_TYPE === get_post_type( $entry['post'] ) );
	}

	/** Prepares the files whose text this editor sees on the page. */
	private function provision( string $route, int $page_id ): void {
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
		$entry = $this->entry( self::FILE . $file );
		if ( $this->provisioned( $file ) || $this->held( $file ) ) {
			return;
		}
		$overrides = $this->component_overrides( $file );
		$record    = $entry['record'] ?? 0;
		$post      = $page_id;
		if ( $this->files[ $file ]['shared'] ) {
			if ( self::TEXT_TYPE !== get_post_type( $record ) ) {
				$record = wp_insert_post(
					wp_slash(
						array(
							'post_type'    => self::TEXT_TYPE,
							'post_status'  => 'private',
							'post_title'   => $this->files[ $file ]['name'],
							'post_content' => $this->text_document( self::TEXT_BLOCK, array( $file => $overrides ) ),
						)
					)
				);
				if ( ! $record ) {
					return;
				}
				update_post_meta( $record, self::FILE_META, wp_slash( $file ) );
			}
			$post = $record;
		}
		$this->store( self::FILE . $file, $post, $overrides, null, array_filter( array( 'record' => $record ) ) );
	}

	/** @param array<string, array<string, mixed>> $files The edits of each file. */
	private function text_document( string $block, array $files ): string {
		$attrs = array( self::SOURCES => array() );
		foreach ( $files as $file => $overrides ) {
			$attrs[ self::SOURCES ][ $file ] = $this->files[ $file ]['sourceHash'];
			foreach ( $overrides as $key => $value ) {
				$attrs[ self::attribute_name( $file, $key ) ] = $value;
			}
		}

		return get_comment_delimited_block_content( $block, $attrs, '' );
	}

	/** The texts a stored copy has for a file, or null when it is not a copy of this version. */
	private function stored_texts( string $file, string $content ): ?array {
		$attrs = ( new \WP_Block_Parser() )->parse( $content )[0]['attrs'] ?? array();
		if ( ( $attrs[ self::SOURCES ][ $file ] ?? null ) !== $this->files[ $file ]['sourceHash'] ) {
			return null;
		}
		$texts = array();
		foreach ( $this->files[ $file ]['fields'] as $key => $field ) {
			$name = self::attribute_name( $file, $key );
			if ( array_key_exists( $name, $attrs ) ) {
				if ( ! self::fits( $field, $attrs[ $name ] ) ) {
					return null;
				}
				$texts[ $key ] = $attrs[ $name ];
			}
		}

		return $texts;
	}

	/** Preserve a deliberate revert even when a sync already pulled the first edit. */
	private function component_edits( string $file, array $texts ): array {
		$before = $this->component_overrides( $file );
		$after  = array();
		foreach ( $this->files[ $file ]['fields'] as $key => $field ) {
			$value = $texts[ $key ] ?? $field['default'];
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

		return array() === array_filter( $files ) ? '' : $this->text_document( $page['block'], $files );
	}

	/** The page's own component text for this reader: as it is now, or as a revision's excerpt has it. */
	private function given_texts( string $route, ?string $excerpt = null ): array {
		$fields = $this->component_fields( $this->pages[ $route ], false );
		$out    = array();
		foreach ( array_intersect_key( $this->visible( $route )['values'], $fields ) as $name => $value ) {
			[ $file, $key, $field ] = $fields[ $name ];
			if ( ! $this->provisioned( $file ) ) {
				continue;
			}
			$texts        = '' === $excerpt ? array() : ( null === $excerpt ? null : $this->stored_texts( $file, $excerpt ) );
			$out[ $name ] = null === $texts ? $value : ( $texts[ $key ] ?? $field['default'] );
		}

		return $out;
	}

	/** What a write of the page document does to its component text. Only a restored revision differs from both. */
	private function restored_texts( array $page, string $incoming, string $stored ): string {
		$files = array();
		foreach ( $this->own_files( $page ) as $file ) {
			$texts          = $incoming === $stored ? null : ( '' === $incoming ? array() : $this->stored_texts( $file, $incoming ) );
			$files[ $file ] = null === $texts ? $this->component_overrides( $file ) : $this->component_edits( $file, $texts );
		}

		return array() === array_filter( $files ) ? '' : $this->text_document( $page['block'], $files );
	}

	/** Also cover PHP saves and revision restores of a shared record, which skip the REST controller. */
	private function protect_text( array $data, array $postarr ): array {
		$data['post_status']  = 'private';
		$data['post_excerpt'] = '';
		$id                   = (int) ( $postarr['ID'] ?? 0 );
		if ( 0 === $id ) {
			return $data;
		}
		$file  = get_post_meta( $id, self::FILE_META, true );
		$texts = $this->is_record( $file, $id ) ? $this->stored_texts( $file, wp_unslash( $data['post_content'] ) ) : null;
		// Another version's text could land on another literal. Keep the copy that is live.
		$data['post_content'] = wp_slash( null === $texts ? get_post( $id )->post_content : $this->text_document( self::TEXT_BLOCK, array( $file => $this->component_edits( $file, $texts ) ) ) );
		if ( isset( $this->files[ $file ] ) ) {
			$data['post_title'] = wp_slash( $this->files[ $file ]['name'] );
		}
		$this->track_write( $id, self::FILE . $file );

		return $data;
	}

	private function store_texts( string $file, array $overrides ): void {
		$owner = self::FILE . $file;
		$entry = $this->entry( $owner );
		if ( $overrides !== $entry['overrides'] ) {
			$this->store( $owner, $entry['post'], $overrides, $entry, array_intersect_key( $entry, array( 'record' => true ) ) );
			GitDispatch::notify();
		}
		Cache::optionWritten( $this->option( $owner ) );
	}

	/** After a write of a shared record: its text is live on every page that renders the file. */
	private function on_text_save( \WP_Post $post ): void {
		$file  = get_post_meta( $post->ID, self::FILE_META, true );
		$texts = $this->is_record( $file, $post->ID ) ? $this->stored_texts( $file, $post->post_content ) : null;
		if ( null === $texts ) {
			return;
		}
		$this->store_texts( $file, $this->component_edits( $file, $texts ) );
		// The read index names every copy. These pages may have one from before their text was recorded.
		$paths = array_unique( array_merge( ...$this->files[ $file ]['pages'] ) );
		Purges::announce( array_map( static fn ( string $path ): string => home_url( AppRouter::address( $path ) ), array_values( $paths ) ) );
	}

	private function is_record( mixed $file, int $id ): bool {
		return is_string( $file ) && ! empty( $this->files[ $file ]['shared'] ) && $this->provisioned( $file )
			&& ( $this->entry( self::FILE . $file )['post'] ?? null ) === $id;
	}

	/** An editor of any page that renders the file may open its record, as they may open that page. */
	private function can_edit_text( int $id ): bool {
		$file = get_post_meta( $id, self::FILE_META, true );
		if ( ! $this->is_record( $file, $id ) ) {
			return false;
		}
		foreach ( $this->pages as $route => $page ) {
			if ( isset( $page['components'][ $file ] ) && AppRouter::instance()?->can_edit_tsx( (string) $route ) ) {
				return true;
			}
		}

		return false;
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

		return Rev::document( $post, $save . '|' . get_current_user_id() . '|' . $claim ) . '.' . Base64Url::encode( $claim );
	}

	private static function token_names( mixed $token ): array {
		$claim = is_string( $token ) && str_contains( $token, '.' ) ? json_decode( (string) Base64Url::decode( explode( '.', $token, 2 )[1] ), true ) : null;

		return is_array( $claim ) && array_is_list( $claim ) ? array_filter( $claim, is_string( ... ) ) : array();
	}

	/** Text saved with the page counts as part of its document. */
	private function save_id( string $route ): string {
		$id = $this->entry( $route )['save'];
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
			'tsxHeld'     => array(),
		);
		$shared = array();
		foreach ( $seen['values'] as $name => $value ) {
			[ $file, , $field ] = $fields[ $name ];
			if ( ! $this->provisioned( $file ) ) {
				continue;
			}
			$spec                      = $this->files[ $file ];
			$out['tsxFields'][ $name ] = array_diff_key( $field, array_flip( array( 'default', 'prop', 'on', 'more' ) ) )
				+ ( 'list' === $field['kind'] ? array( 'minItems' => 1 ) : array() )
				+ array( 'file' => $file );
			if ( $spec['shared'] ) {
				$out['tsxFields'][ $name ] += array(
					'sharedName' => $spec['name'],
					'sharedWith' => $this->shared_with( $spec, $field, $this->pages[ $route ]['path'] ),
					'record'     => $this->entry( self::FILE . $file )['post'],
				) + ( empty( $field['more'] ) ? array() : array( 'sharedMore' => true ) );
				$shared[ $file ][ $name ]   = $value;
			}
		}
		foreach ( $shared as $file => $values ) {
			$post               = get_post( $this->entry( self::FILE . $file )['post'] );
			$out['tsxShared'][] = $values + array(
				'id'       => $post->ID,
				'type'     => $post->post_type,
				'status'   => $post->post_status,
				'title'    => array(
					'raw'      => $post->post_title,
					'rendered' => $post->post_title,
				),
				Rev::FIELD => self::token( $post, $this->entry( self::FILE . $file )['save'], array_keys( $values ) ),
			);
		}
		foreach ( array_keys( $this->pages[ $route ]['components'] ?? array() ) as $file ) {
			if ( isset( $this->files[ $file ] ) && $this->held( $file ) ) {
				$out['tsxHeld'][] = $this->files[ $file ]['name'];
			}
		}

		return $out;
	}

	/** The other pages that can show a field. One this viewer cannot open is never named. */
	private function shared_with( array $spec, array $field, string $path ): array {
		$router = AppRouter::instance();
		$others = array_merge( $spec['pages'][ $field['on'] ], array_filter( $spec['guarded'][ $field['on'] ], $router->may_open( ... ) ) );
		sort( $others );

		return array_map( AppRouter::address( ... ), array_values( array_diff( $others, array( $path ) ) ) );
	}

	/** The fields of a record that the page named in the request shows this viewer. */
	private function names_for( string $file, \WP_REST_Request $request ): array {
		$page_id = (int) $request->get_param( self::PAGE_PARAM );
		$route   = $page_id > 0 ? get_post_meta( $page_id, self::ROUTE_META, true ) : null;
		if ( ! is_string( $route ) || self::post_id( $route ) !== $page_id ) {
			return array();
		}
		$fields = $this->component_fields( $this->pages[ $route ], true );

		return array_values( array_filter( array_keys( $this->visible( $route )['values'] ), static fn ( string $name ): bool => ( $fields[ $name ][0] ?? null ) === $file ) );
	}

	/** A record alone says nothing about its text. Only a page can tell what this viewer may see. */
	public function prepare_text( \WP_REST_Response $response, \WP_Post $post, \WP_REST_Request $request ): \WP_REST_Response {
		$file = get_post_meta( $post->ID, self::FILE_META, true );
		if ( 'edit' !== $request['context'] || ! $this->is_record( $file, $post->ID ) ) {
			return $response;
		}
		$names = $this->answering[ $post->ID ] ?? $this->names_for( $file, $request );
		if ( array() !== $names ) {
			$response->data               = $this->named_texts( $file, $this->component_overrides( $file ), $names ) + $response->data;
			$response->data[ Rev::FIELD ] = self::token( $post, $this->entry( self::FILE . $file )['save'], $names );
		}

		return $response;
	}

	private function prepare_text_revision( \WP_REST_Response $response, \WP_Post $revision, \WP_REST_Request $request ): \WP_REST_Response {
		$file = get_post_meta( $revision->post_parent, self::FILE_META, true );
		if ( 'edit' === $request['context'] && $this->is_record( $file, $revision->post_parent ) ) {
			$texts          = $this->stored_texts( $file, $revision->post_content );
			$response->data = ( null === $texts ? array() : $this->named_texts( $file, $texts, $this->names_for( $file, $request ) ) ) + $response->data;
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

	public function validate_text( object $prepared, \WP_REST_Request $request ): object {
		if ( is_wp_error( $prepared ) ) {
			return $prepared;
		}
		$id   = $prepared->ID ?? 0;
		$file = get_post_meta( $id, self::FILE_META, true );
		if ( ! $this->is_record( $file, $id ) || 'private' !== ( $prepared->post_status ?? 'private' ) ) {
			return new \WP_Error( 'source_conflict', __( 'Open the current page before saving.' ), array( 'status' => 409 ) );
		}
		$expected = $request->get_param( Rev::FIELD );
		$names    = self::token_names( $expected );
		if ( self::token( get_post( $id ), $this->entry( self::FILE . $file )['save'], $names ) !== $expected ) {
			/* translators: %s: Name of shared content, such as Closing banner. */
			return new \WP_Error( 'sp_stale_revision', sprintf( __( '%s has changed. Copy your edits, reload the page, then reapply them.' ), $this->files[ $file ]['name'] ), array( 'status' => 409 ) );
		}
		$changes = array_filter( $request->get_params(), static fn ( string $name ): bool => str_starts_with( $name, 'c_' ), ARRAY_FILTER_USE_KEY );
		$texts   = $this->component_overrides( $file );
		foreach ( $this->files[ $file ]['fields'] as $key => $field ) {
			$name = self::attribute_name( $file, $key );
			if ( array_key_exists( $name, $changes ) && in_array( $name, $names, true ) && self::fits( $field, $changes[ $name ] ) ) {
				$texts[ $key ] = $changes[ $name ];
				unset( $changes[ $name ] );
			}
		}
		if ( array() !== $changes ) {
			return new \WP_Error( 'invalid_tsx_page', __( 'Check the text and links, then reopen the page if its code has changed.' ), array( 'status' => 422 ) );
		}
		$page_id = (int) $request->get_param( self::PAGE_PARAM );
		$route   = $page_id > 0 ? get_post_meta( $page_id, self::ROUTE_META, true ) : '';
		if ( is_string( $route ) && self::post_id( $route ) === $page_id ) {
			$own     = self::document( $this->pages[ $route ], get_post( $page_id )->post_content ) ?? array();
			$changed = $this->named_texts( $file, $texts, $names );
			if ( self::breaks_page( $route, $own, $own, $changed ) ) {
				return new \WP_Error( 'invalid_tsx_page', __( 'The page cannot be shown with these values. Undo your last change, then save again.' ), array( 'status' => 422 ) );
			}
		}
		$prepared->post_content = $this->text_document( self::TEXT_BLOCK, array( $file => $this->component_edits( $file, $texts ) ) );
		$this->answering[ $id ] = $names;

		return $prepared;
	}

	/** A stored text must not answer a search: a match would say that text nobody was shown exists. */
	public function search_columns( array $columns, string $search, \WP_Query $query ): array {
		$types = (array) $query->get( 'post_type' );
		if ( in_array( self::TEXT_TYPE, $types, true ) ) {
			return array( 'post_title' );
		}

		return in_array( self::POST_TYPE, $types, true ) ? array_values( array_diff( $columns, array( 'post_excerpt' ) ) ) : $columns;
	}

	public function hide_xmlrpc_text( array $data, array $post ): array {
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
	public function hide_revision_text( mixed $value, string $field, mixed $revision ): mixed {
		$parent = $revision instanceof \WP_Post ? get_post_type( $revision->post_parent ?: $revision->ID ) : null; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- The live post has no parent.

		return self::TEXT_TYPE === $parent || ( self::POST_TYPE === $parent && 'post_excerpt' === $field ) ? '' : $value;
	}

	// ================================================================ sync

	/** Pending edits of component files, by path. Never the default of a field nobody changed. */
	private function component_change( string $file, bool $history ): ?array {
		$entry = $this->entry( self::FILE . $file );
		if ( ! $this->component_pending( $file, $entry ) ) {
			return null;
		}
		$record = array(
			'kind' => 'tsx-file',
			'file' => $file,
		);
		if ( $history ) {
			$post = get_post( $entry['post'] );
			// The edits are live and exported even if someone deleted their document.
			return null === $post ? null : $record + array(
				'postId'     => $post->ID,
				'title'      => $post->post_title,
				'modifiedAt' => str_replace( ' ', 'T', $post->post_modified_gmt ) . '.000Z',
				'revisions'  => RevisionVersions::recent( $post ),
			);
		}
		if ( ! $this->may_export( $file, $entry['overrides'] ) ) {
			throw new HttpError( 403, 'component_text_hidden', 'This site has pending edits to text in ' . $file . ' that this account cannot see. Run spacepress sync as an administrator.' );
		}

		return $record + array(
			'base'      => $entry['sourceHash'],
			'overrides' => (object) $entry['overrides'],
		);
	}

	/** An administrator can always pull. Anyone else only text that a page shows them. */
	private function may_export( string $file, array $overrides ): bool {
		if ( current_user_can( 'manage_options' ) ) {
			return true;
		}
		$missing = array_flip( array_map( static fn ( string $key ): string => self::attribute_name( $file, $key ), array_keys( $overrides ) ) );
		foreach ( $this->pages as $route => $page ) {
			if ( isset( $page['components'][ $file ] ) && AppRouter::instance()?->can_edit_tsx( (string) $route ) ) {
				$missing = array_diff_key( $missing, $this->visible( (string) $route )['values'] );
			}
			if ( array() === $missing ) {
				return true;
			}
		}

		return false;
	}

	private function install_texts(): void {
		foreach ( $this->files as $file => $spec ) {
			$owner = self::FILE . $file;
			$entry = $this->entry( $owner );
			if ( empty( $entry['overrides'] ) || ! empty( $entry['published'] ) || ! self::incorporated( $spec, $entry ) ) {
				continue;
			}
			Migrator::locked(
				$this->plugin->connection(),
				$this->option( $owner ),
				function () use ( $owner, $entry ): void {
					wp_cache_delete( 'alloptions', 'options' );
					if ( $this->entry( $owner ) === $entry ) {
						update_option( $this->option( $owner ), $entry + array( 'published' => true ), true );
						unset( $this->values[ get_current_blog_id() ][ $owner ] );
						$this->seen = array();
					}
				}
			);
		}
	}
}
