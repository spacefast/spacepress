<?php

declare(strict_types=1);

namespace SpacePress\Wp\Legacy;

use SpacePress\HttpError;
use SpacePress\Schema;

/**
 * The original Zero (0.8) content model a site was built with, mapped onto the new app's schema.
 *
 * Original Zero stored each collection as native `post` rows tagged with one term of the hidden
 * `zero_collection` taxonomy (term meta `_zero_resource_id` names the collection), every field as
 * post meta `_zero_<resource>_<field>` (dots and dashes in either part became `_`), the title in
 * `post_title`, and a reference as the target's post id. Its compiled release (`content-model.php`,
 * format `spacefast.wordpress-content-model.php` v1) names every resource and field.
 *
 * Collections map by authored key and fields by name, as `spacepress migrate config --from zero` emits them: a
 * reference field `project` becomes the column `projectId`. Anything the new schema can't hold
 * refuses the whole plan with an RFC 6901 pointer into the release.
 */
final class Model {

	public const TAXONOMY      = 'zero_collection';
	public const RESOURCE_META = '_zero_resource_id';
	/** Original Zero stamped each Space's posts and collection terms with this meta. */
	public const SPACE_META = '_spacefast_space_id';
	/** Original Zero tagged each Space's app users with this usermeta (value: the Space id). */
	public const APP_USER_META = '_spacefast_app_user';
	/** Collection designations WordPress keeps in wp_posts' own columns. */
	public const NATIVE_COLUMNS = array(
		'title'   => 'post_title',
		'content' => 'post_content',
		'slug'    => 'post_name',
	);
	private const FORMAT = 'spacefast.wordpress-content-model.php';

	/**
	 * @param array<string, array{collection: string, pointer: string, fields: array<string, array{key: string, column: string, kind: string, multiple: bool, pointer: string}>, names: array<string, string>}> $collections
	 *        resource id → mapping; `fields` excludes the native title, `names` maps a column to its field
	 */
	private function __construct( public readonly array $collections ) {
	}

	/** @param array<string, mixed> $release the original release (`require content-model.php`) */
	public static function map( array $release, Schema $schema ): self {
		if ( ( $release['format'] ?? null ) !== self::FORMAT || ( $release['version'] ?? null ) !== 1 || ! is_array( $release['postTypes'] ?? null ) ) {
			throw self::refuse( '', 'not an original Zero content-model.php release (format ' . self::FORMAT . ' v1)' );
		}
		$targets = self::targets( $schema );
		$out     = array();
		foreach ( $release['postTypes'] as $i => $resource ) {
			$at = "/postTypes/$i";
			if ( ! is_array( $resource ) || ! is_string( $resource['id'] ?? null ) ) {
				throw self::refuse( $at, 'resource has no id' );
			}
			$kind = $resource['kind'] ?? null;
			if ( 'collection' !== $kind ) {
				// posts/pages/media are WordPress's own stores; the new app never owned them.
				continue;
			}
			$id         = $resource['id'];
			$collection = $targets[ $id ] ?? null;
			if ( null === $collection ) {
				throw self::refuse( "$at/id", "collection $id has no counterpart in the new app; migrate its config first" );
			}
			$spec = $schema->collection( $collection );
			if ( ! ( $spec['editor'] ?? true ) || ( $spec['wp'] ?? null ) === null ) {
				throw self::refuse( "$at/id", "collection $id is not post-backed in the new app (a table() or WordPress users); only post-backed collections keep WordPress revisions and authors" );
			}
			if ( ( $spec['primaryKey'] ?? null ) !== 'id' ) {
				// Post ids are kept; the new collection must read them back as its `id`.
				throw self::refuse( "$at/id", "collection $id's primary key is not `id` in the new app; post ids are kept and must stay the key" );
			}
			if ( ( $spec['title'] ?? null ) === null ) {
				throw self::refuse( "$at/id", "collection $id has no title column in the new app" );
			}
			if ( ( $spec['uid'] ?? false ) || ( $spec['sync'] ?? null ) !== null ) {
				// Each record would need a stable `_zero_uid` (and sync state, §5.3).
				throw self::refuse( "$at/id", "collection $id has uid or sync in the new app; migrate first, then enable them" );
			}
			if ( ( $spec['slug'] ?? null ) !== null ) {
				// post_name has its own uniqueness and derivation rules; original posts' names
				// weren't chosen for them.
				throw self::refuse( "$at/id", "collection $id has a slug() column in the new app; migrate first, then add the slug" );
			}
			if ( $spec['localized'] ?? false ) {
				// Each record would need a Polylang language and translation group (§7.3).
				throw self::refuse( "$at/id", "collection $id is localized in the new app; migrate into an unlocalized collection, then localize" );
			}
			$fields = array();
			foreach ( is_array( $resource['fields'] ?? null ) ? $resource['fields'] : array() as $j => $field ) {
				$fat  = "$at/fields/$j";
				$name = is_array( $field ) ? ( $field['name'] ?? null ) : null;
				$key  = is_array( $field ) ? ( $field['storageName'] ?? null ) : null;
				$type = is_array( $field ) ? ( $field['definition']['type'] ?? null ) : null;
				if ( ! is_string( $name ) || ! is_string( $key ) || ! is_string( $type ) ) {
					throw self::refuse( $fat, 'field has no name, storageName or definition type' );
				}
				if ( ! empty( $field['native'] ) ) {
					if ( 'title' !== $name ) {
						throw self::refuse( "$fat/name", "native field $name has no new-Zero mapping" );
					}
					continue;
				}
				$fields[ $name ] = self::field( $spec, $id, $name, $key, $field['definition'], $fat, $targets );
			}
			self::refuseUnwritableDefaults( $spec, $id, $fields, $at );
			$names = array();
			foreach ( $fields as $name => $f ) {
				$names[ $f['column'] ] ??= (string) $name;
			}
			$out[ $id ] = array(
				'collection' => $collection,
				'pointer'    => $at,
				'fields'     => $fields,
				'names'      => $names,
			);
		}
		$mapped = array_column( $out, 'collection' );
		foreach ( $out as $c ) {
			foreach ( $c['fields'] as $f ) {
				if ( 'reference' === $f['kind'] && ! in_array( $schema->collection( $c['collection'] )['columns'][ $f['column'] ]['references']['collection'], $mapped, true ) ) {
					throw self::refuse( $f['pointer'], 'reference target is not a migrated collection' );
				}
			}
		}

		return new self( $out );
	}

	/**
	 * Releases name authored collection keys; the schema is indexed by physical storage.
	 *
	 * @return array<string, string> authored key → storage name
	 */
	public static function targets( Schema $schema ): array {
		$targets = array();
		foreach ( $schema->collections() as $storage => $spec ) {
			$targets[ $spec['key'] ?? $storage ] = (string) $storage;
		}

		return $targets;
	}

	/** `?, ?, ?`: one SQL placeholder per value. */
	public static function marks( array $values ): string {
		return implode( ', ', array_fill( 0, count( $values ), '?' ) );
	}

	/** @return array{key: string, column: string, kind: string, multiple: bool, pointer: string} */
	private static function field( array $spec, string $collection, string $name, string $key, array $def, string $at, array $targets ): array {
		$type     = $def['type'];
		$target   = $def['collection'] ?? null;
		$target   = is_string( $target ) ? ( $targets[ $target ] ?? null ) : null;
		$multiple = (bool) ( $def['multiple'] ?? false );
		$column   = 'relation' === $type ? $name . 'Id' : $name;
		$col      = $spec['columns'][ $column ] ?? null;
		if ( null === $col || ( $col['system'] ?? false ) ) {
			throw self::refuse( "$at/name", "field $name has no column $column in the new $collection collection" );
		}
		// Original fields lived in postmeta; the new app reads these columns from wp_posts instead.
		foreach ( self::NATIVE_COLUMNS as $native => $post_column ) {
			if ( ( $spec[ $native ] ?? null ) === $column ) {
				throw self::refuse( "$at/name", "field $name maps to $collection.$column, which the new app stores in $post_column; rename the column" );
			}
		}
		$have        = $col['type'];
		[$kind, $ok] = match ( $type ) {
			'text' => array( 'scalar', in_array( $have, array( 'text', 'richText' ), true ) && ! isset( $col['enum'] ) ),
			'number' => array( 'scalar', in_array( $have, array( 'real', 'integer' ), true ) ),
			'boolean' => array( 'boolean', 'boolean' === $have ),
			'datetime' => array( 'timestamp', 'timestamp' === $have ),
			'select' => $multiple
				? array( 'list', 'select' === $have && self::sameOptions( $col['enum'] ?? array(), $def['options'] ?? array() ) )
				: array( 'scalar', 'text' === $have && self::sameOptions( $col['enum'] ?? array(), $def['options'] ?? array() ) ),
			'media' => $multiple ? array( 'mediaList', 'mediaList' === $have ) : array( 'media', 'media' === $have ),
			// Post ids are kept, so the reference must target the collection's id (the post id).
			'relation' => array(
				'reference',
				! $multiple && 'integer' === $have && null !== $target && ( $col['references']['collection'] ?? null ) === $target
									&& ( $col['references']['column'] ?? null ) === 'id',
			),
			default => array( null, false ),
		};
		if ( null === $kind ) {
			throw self::refuse( "$at/definition/type", "original Zero $type fields (rich text, blocks) need a content port; they are not migrated" );
		}
		if ( ! $ok ) {
			throw self::refuse( "$at/definition", "original $type" . ( $multiple ? ' (multiple)' : '' ) . " field $name doesn't match the new $collection.$column column ($have)" );
		}

		return array(
			'key'      => $key,
			'column'   => $column,
			'kind'     => $kind,
			'multiple' => $multiple,
			'pointer'  => $at,
		);
	}

	/**
	 * Columns the original app never had are filled from their default. Only a plain postmeta value
	 * can be: post content/slug live in wp_posts, references/media/files carry integrity rules,
	 * structured fields are SCF sub-field trees. Those need no default (set them after migrating).
	 */
	private static function refuseUnwritableDefaults( array $spec, string $collection, array $fields, string $at ): void {
		$mapped = array_column( $fields, 'column' );
		foreach ( $spec['columns'] as $column => $col ) {
			$column = (string) $column;
			if ( ! isset( $col['default'] ) || in_array( $column, $mapped, true ) || ( $col['system'] ?? false )
				|| in_array( $column, array( $spec['primaryKey'], $spec['title'] ?? null ), true ) ) {
				continue;
			}
			$plain = ! in_array( $column, array( $spec['content'] ?? null, $spec['slug'] ?? null ), true ) && ! isset( $col['references'] )
				&& in_array( $col['type'], array( 'text', 'integer', 'real', 'boolean', 'timestamp', 'date', 'email', 'url', 'json', 'select' ), true );
			if ( ! $plain ) {
				throw self::refuse( "$at/id", "$collection.$column ({$col['type']}) is new in this app and has a default the migration can't write; remove the default, migrate, then set it" );
			}
		}
	}

	private static function sameOptions( array $a, array $b ): bool {
		sort( $a );
		sort( $b );

		return $a === $b;
	}

	public static function refuse( string $pointer, string $reason ): HttpError {
		return new HttpError( 422, 'legacy_unmappable', $reason, $pointer );
	}
}
