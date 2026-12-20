<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/**
 * Core `meta` for a SpacePress taxonomy (ruling 25): every authored field is registered term meta
 * (`sp_<field>`, `show_in_rest` under its own name), so `/wp/v2/sp_<name>` reads `meta.<field>`
 * in SpacePress's value form, with the fields this viewer may not read left out. Writes never go through
 * core's generic meta path (`auth_callback` false): {@see TermsController} reads `meta` and saves it
 * through SpacePress's pipeline.
 */
final class TermMeta extends \WP_REST_Term_Meta_Fields {

	public function __construct( string $taxonomy, private readonly string $collection ) {
		parent::__construct( $taxonomy );
	}

	/** register_term_meta for every authored field of a taxonomy (init). */
	public static function register( array $spec ): void {
		foreach ( self::fields( $spec ) as $col => $def ) {
			register_term_meta( $spec['wp']['taxonomy'], $spec['wp']['metaPrefix'] . $col, PostMeta::metaArgs( (string) $col, $def ) );
		}
	}

	/** @return array<string, array> the authored fields, kept as term meta */
	public static function fields( array $spec ): array {
		return array_filter( $spec['columns'], static fn ( string $col ) => WpTermStore::isMeta( $spec, $col ), ARRAY_FILTER_USE_KEY );
	}

	/** The request's `meta`, read from a JSON body with SpacePress's decoder (core's turns `{}` into `[]`). */
	public static function input( \WP_REST_Request $request ): ?array {
		$meta = PostMeta::input( $request );

		return is_array( $meta ) ? $meta : null;
	}

	public function get_value( $object_id, $request ) {
		$plugin = Plugin::required();
		$spec   = $plugin->schema->collection( $this->collection );
		$fields = array_keys( self::fields( $spec ) );
		$viewer = CoreAccess::viewer();
		$db     = $plugin->db();
		// The term as this viewer reads it: a field its rules hide is left out.
		$row     = null === $viewer ? null : $db->findFirst( $this->collection, array( 'where' => array( $spec['primaryKey'] => (int) $object_id ) ), $viewer );
		$visible = null === $row ? array() : array_intersect_key( $row, array_flip( $fields ) );

		return PostMeta::row( $this->collection, $visible );
	}
}
