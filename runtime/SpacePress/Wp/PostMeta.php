<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\HttpError;
use SpacePress\Js;
use SpacePress\Schema;
use SpacePress\Wp\Abilities\JsonSchema;

/**
 * Core `meta` for a SpacePress post type (spec §3a): every field is registered post meta (`show_in_rest`,
 * with its JSON Schema) under its own name, so `/wp/v2/<type>` reads and writes `meta.<field>`.
 *
 * Values are SpacePress's, not raw postmeta: a read is the decoded row (a group or repeater is one value,
 * not SCF's sub-field rows); a write goes through SpacePress's codec and rules and the post store's write
 * path (unique checks, SCF storage forms). Who may read or write a field is not decided here:
 * {@see CoreAccess::strip()} drops hidden fields from responses and {@see EditorSave} authorizes the
 * save, `meta` included ({@see CoreAccess::incoming()}).
 */
final class PostMeta extends \WP_REST_Post_Meta_Fields {

	public function __construct( string $postType, private readonly string $collection ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		parent::__construct( $postType ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	/** register_post_meta for every field of a post-backed collection (init). */
	public static function register( array $spec ): void {
		foreach ( self::fields( $spec ) as $col => $def ) {
			register_post_meta( $spec['wp']['postType'], $spec['wp']['metaPrefix'] . $col, self::metaArgs( (string) $col, $def ) );
		}
	}

	/** register_post_meta/register_term_meta arguments for one SpacePress field. */
	public static function metaArgs( string $col, array $def ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match SpacePress camelCase public API.
		$schema = JsonSchema::column( $def, true );
		$types  = array_values( array_diff( (array) $schema['type'], array( 'null' ) ) );

		return array(
			'single'        => true,
			// register_meta's own type is one name; the schema carries the full (nullable) type.
			'type'          => count( $types ) === 1 ? $types[0] : 'object',
			'label'         => (string) ( $def['ui']['label'] ?? $col ),
			'show_in_rest'  => array(
				'name'   => $col,
				'schema' => $schema,
			),
			// Never written through core's generic meta path (it would bypass SpacePress's codec).
			'auth_callback' => '__return_false',
		);
	}

	/**
	 * Register WordPress's native `footnotes` post meta for every SpacePress post-backed collection
	 * (custom CPTs and extended native posts) with a `richText` content field, so Gutenberg's
	 * Footnotes toolbar button and `core/footnotes` block work natively with SpacePress field-level
	 * read/write access enforcement and `wp_kses_post` sanitization.
	 */
	public static function registerFootnotes( array $spec ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match SpacePress camelCase public API.
		$content = $spec['content'] ?? null;
		if ( null === $content || 'richText' !== ( $spec['columns'][ $content ]['type'] ?? null ) ) {
			return;
		}
		$type = (string) ( $spec['wp']['postType'] ?? '' );
		if ( '' === $type || isset( $spec['columns']['footnotes'] ) ) {
			return;
		}
		if ( registered_meta_key_exists( 'post', 'footnotes', $type ) ) {
			unregister_post_meta( $type, 'footnotes' );
		}
		$content_col = (string) $content;
		register_post_meta(
			$type,
			'footnotes',
			array(
				'show_in_rest'      => true,
				'single'            => true,
				'type'              => 'string',
				'default'           => '',
				'revisions_enabled' => post_type_supports( $type, 'revisions' ),
				'sanitize_callback' => array( self::class, 'sanitizeFootnotes' ),
				'auth_callback'     => static function ( bool $allowed, string $meta_key, int $object_id, int $user_id ) use ( $type, $content_col ): bool {
					if ( $user_id <= 0 ) {
						return false;
					}
					$type_obj = get_post_type_object( $type );
					$edit_cap = is_string( $type_obj?->cap?->edit_posts ?? null ) ? $type_obj->cap->edit_posts : ( 'edit_' . $type );
					$can_edit = $object_id > 0
						? user_can( $user_id, 'edit_post', $object_id )
						: user_can( $user_id, $edit_cap );
					if ( ! $can_edit ) {
						return false;
					}
					$collection = CoreAccess::collection( $type );
					if ( null === $collection ) {
						return true;
					}
					$viewer = CoreAccess::viewerFor( $user_id );
					if ( null === $viewer || null === $viewer->user ) {
						return false;
					}
					$plugin = Plugin::instance();
					if ( null === $plugin ) {
						return false;
					}
					$db       = $plugin->db();
					$creating = $object_id <= 0 || EditorSave::isCreating( $collection, $object_id );
					$stored   = $creating ? null : $db->editorRow( $collection, $object_id );
					$op       = null === $stored ? 'create' : 'update';
					// Pass a distinct sentinel for the content column so `unchanged_visible()` in
					// FieldAccess::guard() cannot bypass an explicit write rule on `$content_col`.
					$sentinel             = 'update' === $op && null !== ( $stored[ $content_col ] ?? null )
						? ( (string) $stored[ $content_col ] ) . "\0"
						: "\0";
					$data                 = ( null !== $stored ? $stored : array() );
					$data[ $content_col ] = $sentinel;
					try {
						$db->current(
							static function () use ( $op, $collection, &$data, $stored, $viewer, $content_col ): void {
								\SpacePress\FieldAccess::checkWrite( $op, $collection, $data, $stored, $viewer, array( $content_col => true ) );
							}
						);
					} catch ( HttpError ) {
						return false;
					}

					return true;
				},
			)
		);
	}

	/** Sanitize the native WordPress `footnotes` JSON post meta array (`[{"id":"...","content":"..."}]`). */
	public static function sanitizeFootnotes( mixed $value ): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match SpacePress camelCase public API.
		if ( ! is_string( $value ) || '' === trim( $value ) ) {
			return '';
		}

		return \SpacePress\Sync\Markdown::encodeFootnotes( \SpacePress\Sync\Markdown::decodeFootnotes( $value ) );
	}

	/**
	 * The request's `meta`, read from the JSON body with SpacePress's decoder when there is one: core's
	 * parser turns `{}` into `[]`, which a json() field keeps apart.
	 */
	public static function input( \WP_REST_Request $request ): mixed {
		$body = (string) $request->get_body();
		if ( ( $request->get_content_type()['value'] ?? null ) === 'application/json' && trim( $body ) !== '' ) {
			try {
				$decoded = \SpacePress\Seam::container( Js::decodeJson( $body ) );
				if ( is_array( $decoded ) && array_key_exists( 'meta', $decoded ) ) {
					return \SpacePress\Seam::container( $decoded['meta'] );
				}
			} catch ( \JsonException ) {
			}
		}

		return $request->get_param( 'meta' );
	}

	/** @var ?array the current save's `meta`, as {@see input()} read it */
	private ?array $input     = null;
	private int $saving_depth = 0;
	/** @var array<int, array{stamped: array<string, array{by: ?int, at: string, digest: string, revision: ?int}>, created_revision: ?int}> */
	private array $pending_attestations    = array();
	private ?\Closure $on_revision_created = null;
	private ?\Closure $on_after_insert     = null;

	/** Run a create or update with $request's `meta` read by {@see input()}. */
	public function saving( \WP_REST_Request $request, callable $save ): mixed {
		$previous    = $this->input;
		$input       = self::input( $request );
		$this->input = is_array( $input ) ? $input : null;
		if ( 0 === $this->saving_depth ) {
			$this->on_revision_created = function ( int $revision_id, int $post_id ): void {
				if ( isset( $this->pending_attestations[ $post_id ] ) && ! wp_is_post_autosave( $revision_id ) ) {
					$this->pending_attestations[ $post_id ]['created_revision'] = $revision_id;
				}
			};
			$this->on_after_insert     = function ( int $post_id ): void {
				if ( ! isset( $this->pending_attestations[ $post_id ] ) ) {
					return;
				}
				$pending = $this->pending_attestations[ $post_id ];
				unset( $this->pending_attestations[ $post_id ] );
				$this->anchor_attestations( $post_id, $pending['stamped'], $pending['created_revision'] );
			};
			add_action( '_wp_put_post_revision', $this->on_revision_created, 20, 2 );
			// Run at priority 10: after fillEditorDefaults (8), wp_save_post_revision_on_insert (9),
			// and EditorSave::check (9), and before afterEditorSave (20) and prepare_item_for_response().
			add_action( 'wp_after_insert_post', $this->on_after_insert, 10, 1 );
		}
		++$this->saving_depth;
		try {
			return $save();
		} finally {
			--$this->saving_depth;
			if ( 0 === $this->saving_depth ) {
				if ( null !== $this->on_revision_created ) {
					remove_action( '_wp_put_post_revision', $this->on_revision_created, 20 );
					$this->on_revision_created = null;
				}
				if ( null !== $this->on_after_insert ) {
					remove_action( 'wp_after_insert_post', $this->on_after_insert, 10 );
					$this->on_after_insert = null;
				}
				$this->pending_attestations = array();
			}
			$this->input = $previous;
		}
	}

	/**
	 * Fields of $row as SpacePress's API encodes them (shape-aware: a group stays an object even when every
	 * sub-field is hidden, a json() value keeps `{}` apart from `[]`), for core's JSON encoder.
	 *
	 * @param list<string> $fields
	 * @return array<string, mixed>
	 */
	public static function values( string $collection, array $row, array $fields ): array {
		$js = Js::jsonTree( \SpacePress\Seam::rowToJs( $collection, array_intersect_key( $row, array_flip( $fields ) ) ) );
		$js = $js instanceof \stdClass ? get_object_vars( $js ) : (array) $js;

		return array_intersect_key( $js, array_flip( $fields ) );
	}

	/**
	 * Every field of $row, as {@see values()} gives them.
	 *
	 * @return array<string, mixed>
	 */
	public static function row( string $collection, array $row ): array {
		return self::values( $collection, $row, array_map( 'strval', array_keys( $row ) ) );
	}

	/** @return array<string, array> the columns that live in postmeta, by name */
	public static function fields( array $spec ): array {
		$out = array();
		foreach ( $spec['columns'] as $col => $def ) {
			$col = (string) $col;
			// A `terms` field is core's own taxonomy field on the post (`sp_<taxonomy>`), not post meta.
			if ( $col !== $spec['primaryKey'] && $col !== ( $spec['title'] ?? null ) && $col !== ( $spec['content'] ?? null ) // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				&& $col !== ( $spec['slug'] ?? null ) && $col !== ( $spec['excerpt'] ?? null ) && ! ( $def['system'] ?? false ) && ! self::terms( $def ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				$out[ $col ] = $def;
			}
		}

		return $out;
	}

	/** Whether a column is a `terms` field: its links are the post's term relationships. */
	public static function terms( array $def ): bool {
		return str_starts_with( (string) ( $def['references']['join'] ?? '' ), 'term:' );
	}

	/** True while core's own code handles the meta that isn't SpacePress's (other plugins' registered keys). */
	private bool $others = false;

	protected function get_registered_fields() {
		$spec  = $this->spec();
		$first = array();
		foreach ( self::fields( $spec ) as $col => $def ) {
			$first[ $spec['wp']['metaPrefix'] . $col ] = array(
				'name'             => $col,
				'single'           => true,
				'schema'           => array( 'default' => null ) + JsonSchema::column( $def, true ),
				'prepare_callback' => null,
			);
		}
		$others = array_diff_key( parent::get_registered_fields(), $first );

		return $this->others ? $others : $first + $others;
	}

	/** Core's handling, for the registered meta that isn't a SpacePress field. */
	private function others( callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		$this->others = true;
		try {
			return $fn();
		} finally {
			$this->others = false;
		}
	}

	/** @var array{int, ?array}|null the row being prepared, so a response reads it once */
	private ?array $row = null;

	/** Run $prepare with $row as post $id's stored row (the controller already read it). */
	public function with( int $id, ?array $row, callable $prepare ): mixed {
		$previous  = $this->row;
		$this->row = array( $id, $row );
		try {
			return $prepare();
		} finally {
			$this->row = $previous;
		}
	}

	public function get_value( $object_id, $request ) {
		$spec   = $this->spec();
		$row    = ( null !== $this->row && $this->row[0] === (int) $object_id ? $this->row[1]
			: Plugin::instance()?->db()->editorRow( $this->collection, (int) $object_id ) ) ?? array();
		$row    = \SpacePress\Attestation::hydrateRow( $spec, $row );
		$fields = array_keys( self::fields( $spec ) );
		$out    = array_replace( array_fill_keys( $fields, null ), self::values( $this->collection, $row, $fields ) );

		return $out + $this->others( fn () => parent::get_value( $object_id, $request ) );
	}

	public function update_value( $meta, $object_id ) {
		if ( ! is_array( $meta ) ) {
			return null;
		}
		$spec   = $this->spec();
		$fields = self::fields( $spec );
		$rest   = array_diff_key( $meta, $fields );
		// Persist non-SpacePress registered meta (including WordPress `footnotes`) first so any
		// attestation stamped in the same request hashes the updated footnotes value.
		$rest_result = array() === $rest ? null : $this->others( fn () => parent::update_value( $rest, $object_id ) );
		if ( is_wp_error( $rest_result ) ) {
			return $rest_result;
		}
		$values  = $norms = array(); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		$first   = $this->input ?? $meta;
		$db      = Plugin::required()->db();
		$viewer  = CoreAccess::viewer();
		$before  = null;
		$stamped = array();
		foreach ( array_intersect_key( $first, $fields ) as $col => $v ) {
			$col = (string) $col;
			$def = $fields[ $col ];
			$ptr = HttpError::seg( $col );
			$v   = \SpacePress\Seam::toPhp( $v, $def );
			if ( 'group' === $def['type'] && null !== $viewer ) {
				// A partial group keeps the stored sub-fields this viewer can't read or set, as in SpacePress's write pipeline.
				$before ??= $db->editorRow( $this->collection, (int) $object_id ) ?? array();
				$v        = $db->current( static fn () => \SpacePress\FieldAccess::effectiveGroup( 'update', $def, $v, $before[ $col ] ?? null, $viewer ) );
			}
			$norm           = Schema::normalize( $def, $v, $col, $ptr );
			$norms[ $col ]  = $norm;
			$values[ $col ] = Schema::store( $def, $norm );
		}
		if ( array() !== $norms ) {
			// Rules see the row as it will be, as Db::checkValues gives them: a rule may read another field.
			$before ??= $db->editorRow( $this->collection, (int) $object_id ) ?? array();
			$full     = $norms + $before;
			$ctx      = array(
				'data' => $full,
				'user' => WpAuth::current(),
			);
			foreach ( $norms as $col => $norm ) {
				Schema::checkRules( $fields[ $col ], $norm, (string) $col, HttpError::seg( (string) $col ), $ctx, $spec['columns'] );
			}
			foreach ( $norms as $col => $norm ) {
				if ( 'attestation' === $fields[ $col ]['type'] && is_array( $norm ) ) {
					// Initial stamp before core's revision save; finalized after revision creation.
					$att             = \SpacePress\Attestation::stamp( $spec, $fields[ $col ], $norm, $full, WpAuth::current(), null );
					$stamped[ $col ] = $att;
					$norms[ $col ]   = $att;
					$values[ $col ]  = Schema::store( $fields[ $col ], $att );
				}
			}
		}
		// Media ids must name attachments (of an accepted kind), as every other write path checks.
		$db->checkMedia( $fields, $norms );
		// A many-ref's links live in a join table, not in post meta, so the store's update can't write them.
		$links  = array_filter( $norms, static fn ( string $col ): bool => 'refList' === $fields[ $col ]['type'], ARRAY_FILTER_USE_KEY );
		$values = array_diff_key( $values, $links );
		$db->writeLinks( $fields, (int) $object_id, array_map( static fn ( ?array $ids ): array => $ids ?? array(), $links ) );
		if ( array() !== $values ) {
			self::wp_store( $db )->posts->update( $this->collection, (int) $object_id, $values );
			if ( array() !== $stamped ) {
				if ( $this->saving_depth > 0 ) {
					$this->pending_attestations[ (int) $object_id ] = array(
						'stamped'          => $stamped,
						'created_revision' => null,
					);
				} else {
					$this->anchor_attestations( (int) $object_id, $stamped, null );
				}
			}
		}

		return $rest_result;
	}

	private static function wp_store( \SpacePress\Db $db ): CompositeStore {
		$store = $db->store();

		return $store instanceof CompositeStore ? $store : throw new \LogicException( 'SpacePress post meta needs the WordPress store' );
	}

	/**
	 * Finalize stamped attestations from the persisted post row (after SCF/meta normalization and
	 * WordPress 7.2's `wp_after_insert_post` revision save), updating live meta and — only when
	 * this save created a new revision — that new revision snapshot.
	 *
	 * @param array<string, array{by: ?int, at: string, digest: string, revision: ?int}> $stamped
	 */
	private function anchor_attestations( int $post_id, array $stamped, ?int $created_revision ): void {
		$db    = Plugin::required()->db();
		$store = self::wp_store( $db );
		$spec  = $this->spec();
		$row  = $db->editorRow( $this->collection, $post_id );
		if ( null === $row ) {
			return;
		}
		$rev_id = null;
		if ( $spec['revisions'] ?? false ) {
			if ( null !== $created_revision ) {
				$rev_id = $created_revision;
			} else {
				$revs   = $store->revisions( $this->collection, $post_id );
				$rev_id = isset( $revs[0]['id'] ) && is_numeric( $revs[0]['id'] ) ? (int) $revs[0]['id'] : null;
			}
		}
		$patch = array();
		foreach ( $stamped as $col => $att ) {
			$def             = $spec['columns'][ $col ];
			$tracks          = is_array( $def['attestation']['tracks'] ?? null ) ? $def['attestation']['tracks'] : array();
			$att['digest']   = \SpacePress\Attestation::digest( $spec, $row, $tracks );
			$att['revision'] = $rev_id;
			$patch[ $col ]   = Schema::store( $def, $att );
		}
		$store->posts->update( $this->collection, $post_id, $patch );
		if ( null !== $created_revision ) {
			$store->posts->updateRevisionFields( $this->collection, $created_revision, $patch );
		}
		clean_post_cache( $post_id );
		\SpacePress\Access::clearCache();
	}

	private function spec(): array {
		return Plugin::required()->schema->collection( $this->collection );
	}
}
