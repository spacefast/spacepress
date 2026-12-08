<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\HttpError;
use SpacePress\Js;
use SpacePress\Schema;
use SpacePress\Wp\Abilities\JsonSchema;

final class PostMeta extends \WP_REST_Post_Meta_Fields {

	public function __construct( string $postType, private readonly string $collection ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		parent::__construct( $postType ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	public static function register( array $spec ): void {
		foreach ( self::fields( $spec ) as $col => $def ) {
			$schema = JsonSchema::column( $def, true );
			$types  = array_values( array_diff( (array) $schema['type'], array( 'null' ) ) );
			register_post_meta(
				$spec['wp']['postType'],
				$spec['wp']['metaPrefix'] . $col,
				array(
					'single'        => true,
					// register_meta's own type is one name; the schema carries the full (nullable) type.
					'type'          => count( $types ) === 1 ? $types[0] : 'object',
					'label'         => (string) ( $def['ui']['label'] ?? $col ),
					'show_in_rest'  => array(
						'name'   => $col,
						'schema' => $schema,
					),
					'auth_callback' => '__return_false',
				)
			);
		}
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

	private ?array $input = null;

	public function saving( \WP_REST_Request $request, callable $save ): mixed {
		$previous    = $this->input;
		$input       = self::input( $request );
		$this->input = is_array( $input ) ? $input : null;
		try {
			return $save();
		} finally {
			$this->input = $previous;
		}
	}

	public static function values( string $collection, array $row, array $fields ): array {
		$js = Js::jsonTree( \SpacePress\Seam::rowToJs( $collection, array_intersect_key( $row, array_flip( $fields ) ) ) );
		$js = $js instanceof \stdClass ? get_object_vars( $js ) : (array) $js;

		return array_intersect_key( $js, array_flip( $fields ) );
	}

	public static function fields( array $spec ): array {
		$out = array();
		foreach ( $spec['columns'] as $col => $def ) {
			$col = (string) $col;
			if ( $col !== $spec['primaryKey'] && $col !== ( $spec['title'] ?? null ) && $col !== ( $spec['content'] ?? null ) // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				&& $col !== ( $spec['slug'] ?? null ) && $col !== ( $spec['excerpt'] ?? null ) && ! ( $def['system'] ?? false ) && ! self::terms( $def ) ) { // phpcs:ignore WordPress.PHP.YodaConditions.NotYoda -- Preserve the existing comparison order.
				$out[ $col ] = $def;
			}
		}

		return $out;
	}

	public static function terms( array $def ): bool {
		return str_starts_with( (string) ( $def['references']['join'] ?? '' ), 'term:' );
	}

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

	private function others( callable $fn ): mixed { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP parameter name.
		$this->others = true;
		try {
			return $fn();
		} finally {
			$this->others = false;
		}
	}

	private ?array $row = null;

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
		$out    = array();
		$row    = ( null !== $this->row && $this->row[0] === (int) $object_id ? $this->row[1]
			: Plugin::instance()?->db()->editorRow( $this->collection, (int) $object_id ) ) ?? array();
		$fields = array_keys( self::fields( $spec ) );
		$out    = array_fill_keys( $fields, null );
		foreach ( self::values( $this->collection, $row, $fields ) as $col => $v ) {
			$out[ $col ] = $v;
		}

		return $out + $this->others( fn () => parent::get_value( $object_id, $request ) );
	}

	public function update_value( $meta, $object_id ) {
		if ( ! is_array( $meta ) ) {
			return null;
		}
		$fields = self::fields( $this->spec() );
		$values = $norms = array(); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		$first  = $this->input ?? $meta;
		$db     = Plugin::instance()?->db() ?? throw new \LogicException( 'No SpacePress app' );
		$viewer = CoreAccess::viewer();
		$before = null;
		foreach ( array_intersect_key( $first, $fields ) as $col => $v ) {
			$col = (string) $col;
			$def = $fields[ $col ];
			$ptr = HttpError::seg( $col );
			$v   = \SpacePress\Seam::toPhp( $v, $def );
			if ( 'group' === $def['type'] && null !== $viewer ) {
				$before ??= $db->editorRow( $this->collection, (int) $object_id ) ?? array();
				$v        = $db->current( static fn () => \SpacePress\FieldAccess::effectiveGroup( 'update', $def, $v, $before[ $col ] ?? null, $viewer ) );
			}
			$norm           = Schema::normalize( $def, $v, $col, $ptr );
			$norms[ $col ]  = $norm;
			$values[ $col ] = Schema::store( $def, $norm );
		}
		if ( array() !== $norms ) {
			$before ??= $db->editorRow( $this->collection, (int) $object_id ) ?? array();
			$ctx      = array(
				'data' => $norms + $before,
				'user' => WpAuth::current(),
			);
			foreach ( $norms as $col => $norm ) {
				Schema::checkRules( $fields[ $col ], $norm, (string) $col, HttpError::seg( (string) $col ), $ctx, $this->spec()['columns'] );
			}
		}
		$db->checkMedia( $fields, $norms );
		if ( array() !== $values ) {
			$store = $db->store();
			if ( ! $store instanceof CompositeStore ) {
				throw new \LogicException( 'SpacePress post meta needs the WordPress store' );
			}
			$store->posts->update( $this->collection, (int) $object_id, $values );
		}
		$rest = array_diff_key( $meta, $fields );

		return array() === $rest ? null : $this->others( fn () => parent::update_value( $rest, $object_id ) );
	}

	private function spec(): array {
		return Plugin::instance()?->schema->collection( $this->collection ) ?? throw new \LogicException( 'No SpacePress app' );
	}
}
