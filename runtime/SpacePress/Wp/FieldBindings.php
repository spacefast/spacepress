<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\FieldAccess;
use SpacePress\HttpError;

/**
 * Bind editor controls to fields on the current post. A binding stores only
 * the key. Core's entity save still owns authorization and revisions.
 */
final class FieldBindings {

	private const IMAGE_FIELDS = array(
		'src'    => 'text',
		'alt'    => 'text',
		'width'  => 'integer',
		'height' => 'integer',
	);

	private const BINDABLE_TYPES = array( 'text', 'url', 'email', 'date', 'integer', 'real', 'number' );
	private const WRITABLE_TYPES = array( 'text', 'url', 'email' );

	/**
	 * The canvas route already checks read_post and edit_post for this record.
	 * A media selection replaces the whole group, so every member must be editable.
	 *
	 * @return array<string, string>
	 */
	public static function image_fields( string $post_type, bool $creating = false ): array {
		$collection = CoreAccess::collection( $post_type );
		$viewer     = CoreAccess::viewer();
		if ( null === $collection || null === $viewer?->user || ! current_user_can( 'upload_files' ) ) {
			return array();
		}
		$spec = Plugin::instance()->schema->collection( $collection );
		$keys = array();
		foreach ( PostMeta::fields( $spec ) as $key => $def ) {
			if ( ! in_array( $def['type'], array( 'media', 'group' ), true ) || ! self::editable( $def ) || FieldAccess::mayHide( $def, $viewer ) || FieldAccess::unwritable( $creating ? 'create' : 'update', $def, $viewer ) ) {
				continue;
			}
			if ( 'media' === $def['type'] ) {
				if ( 'image' === ( $def['accept'] ?? null ) ) {
					$keys[ $key ] = 'media';
				}
				continue;
			}
			$fields = $def['fields'];
			if ( count( $fields ) !== count( self::IMAGE_FIELDS ) ) {
				continue;
			}
			foreach ( self::IMAGE_FIELDS as $name => $type ) {
				if ( ( $fields[ $name ]['type'] ?? null ) !== $type || ! self::editable( $fields[ $name ] ) ) {
					continue 2;
				}
			}
			$keys[ $key ] = 'group';
		}
		return $keys;
	}

	private static function editable( array $def ): bool {
		return ! isset( $def['onUpdate'] ) && empty( $def['readOnly'] ) && empty( $def['hidden'] ) && empty( $def['derived'] ) && empty( $def['system'] );
	}

	private static function bindable( array $def ): bool {
		$type = $def['type'] ?? null;
		return is_string( $type )
			&& in_array( $type, self::BINDABLE_TYPES, true )
			&& empty( $def['hidden'] )
			&& ! isset( $def['references'] );
	}

	private static function binding_type( array $def ): string {
		$type = (string) ( $def['type'] ?? 'text' );
		if ( 'text' === $type && isset( $def['enum'] ) ) {
			return 'enum';
		}
		if ( 'real' === $type ) {
			return 'number';
		}

		return $type;
	}

	private static function writable_binding( array $def, \SpacePress\Viewer $viewer ): bool {
		return in_array( self::binding_type( $def ), self::WRITABLE_TYPES, true )
			&& self::editable( $def )
			&& ! FieldAccess::unwritable( 'update', $def, $viewer );
	}

	public static function register(): void {
		register_block_bindings_source(
			'spacepress/field',
			array(
				'label'              => __( 'Collection fields', 'spacepress' ),
				'uses_context'       => array( 'postType', 'postId', 'query', 'queryId' ),
				'get_value_callback' => array( self::class, 'value' ),
			)
		);
		add_action( 'enqueue_block_editor_assets', array( self::class, 'enqueue' ) );
	}

	/** Editor assets are shared across documents. Send schema only, with no row values. */
	public static function enqueue(): void {
		$viewer = CoreAccess::viewer();
		if ( null === $viewer ) {
			return;
		}
		$fields = array();
		foreach ( Plugin::instance()?->schema->collections() ?? array() as $name => $spec ) {
			$type = $spec['wp']['postType'] ?? null;
			if ( null === $type || ! ( $spec['editor'] ?? true ) || null !== CoreAccess::readDenial( (string) $name, $viewer ) ) {
				continue;
			}
			foreach ( PostMeta::fields( $spec ) as $key => $def ) {
				if ( ! self::bindable( $def ) || FieldAccess::mayHide( $def, $viewer ) ) {
					continue;
				}
				$fields[ $type ][ $key ] = array(
					'label'    => $def['ui']['label'] ?? $key,
					'type'     => self::binding_type( $def ),
					'writable' => self::writable_binding( $def, $viewer ),
				);
			}
		}
		if ( ! $fields ) {
			return;
		}
		wp_enqueue_script( 'spacepress-field-bindings', plugins_url( 'sp/Content/client/bindings.js', Runtime::file() ), array( 'wp-block-editor', 'wp-blocks', 'wp-core-data', 'wp-editor', 'wp-hooks', 'wp-rich-text' ), null, true );
		wp_add_inline_script( 'spacepress-field-bindings', 'window.spFieldBindings = ' . wp_json_encode( $fields, JSON_HEX_TAG ) . ';', 'before' );
	}

	/** Never accept a collection or record ID from user-authored block attributes. */
	public static function value( array $args, \WP_Block $block, string $attribute ): ?string {
		$context = $block->context;
		$type    = $context['postType'] ?? null;
		$id      = $context['postId'] ?? null;
		$key     = $args['key'] ?? null;
		if ( isset( $context['query'] ) || isset( $context['queryId'] ) || ! is_string( $type ) || ! is_string( $key ) || ! is_numeric( $id ) || $id <= 0 ) {
			return null;
		}
		$plugin     = Plugin::instance();
		$collection = CoreAccess::collection( $type );
		$viewer     = CoreAccess::viewer();
		if ( null === $plugin || null === $collection || null === $viewer ) {
			return null;
		}
		$spec = $plugin->schema->collection( $collection );
		$def  = PostMeta::fields( $spec )[ $key ] ?? null;
		if ( ! is_array( $def ) || ! self::bindable( $def ) || FieldAccess::mayHide( $def, $viewer ) ) {
			return null;
		}
		$post = get_post( (int) $id );
		if ( ! $post || $type !== $post->post_type || post_password_required( $post ) || ( ! is_post_publicly_viewable( $post ) && ! current_user_can( 'read_post', $post->ID ) ) ) {
			return null;
		}

		// The same read as the app, including row filters, field access and cache dependencies.
		try {
			$row = $plugin->db()->findFirst( $collection, array( 'where' => array( $spec['primaryKey'] => $post->ID ) ), $viewer );
		} catch ( HttpError ) {
			return null;
		}
		$raw = $row[ $key ] ?? null;
		if ( is_string( $raw ) ) {
			$value = $raw;
		} elseif ( is_int( $raw ) ) {
			$value = (string) $raw;
		} elseif ( is_float( $raw ) && is_finite( $raw ) ) {
			$value = (string) $raw;
		} else {
			return null;
		}
		$field_type = self::binding_type( $def );
		return match ( $attribute ) {
			'content', 'caption', 'text' => esc_html( $value ),
			'alt', 'title', 'rel', 'linkTarget' => $value,
			'datetime' => in_array( $field_type, array( 'date', 'text' ), true ) ? $value : null,
			'url' => in_array( $field_type, array( 'url', 'text' ), true ) ? self::sanitize_url( $value ) : null,
			default => null,
		};
	}

	private static function sanitize_url( string $value ): ?string {
		$url = esc_url_raw( $value );
		return '' === $url ? null : $url;
	}
}
