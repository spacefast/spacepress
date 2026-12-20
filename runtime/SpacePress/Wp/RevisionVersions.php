<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/** The serving build is provenance for a content revision, never an instruction to publish or restore code. */
final class RevisionVersions {
	private const KEY = '_sp_spacefast_version';

	public static function current(): ?string {
		$id = $GLOBALS['SPACEFAST_SPACEPRESS_CONTEXT']['version_id'] ?? null;

		return is_string( $id ) && preg_match( '/^[a-zA-Z0-9_-]{1,128}$/D', $id ) ? $id : null;
	}

	public static function stamp( int $revision, int $post_id ): void {
		$version = self::current();
		if ( null === $version || wp_is_post_autosave( $revision ) ) {
			return;
		}
		$type = get_post_type( $post_id );
		if ( 'page' === $type || EditableTsx::POST_TYPE === $type || ( $type && null !== CoreAccess::collection( $type ) ) ) {
			// update_post_meta redirects writes on revisions to their parent.
			add_metadata( 'post', $revision, self::KEY, $version, true );
		}
	}

	/** Exclude private autosaves before limiting. Never load revision bodies or field values. */
	public static function recent( \WP_Post $post ): array {
		global $wpdb;
		if ( ! wp_revisions_enabled( $post ) ) {
			return array();
		}
		$rows  = $wpdb->get_results(
			$wpdb->prepare(
				"SELECT p.ID, p.post_date_gmt, m.meta_value AS version_id FROM {$wpdb->posts} p
				LEFT JOIN {$wpdb->postmeta} m ON m.post_id = p.ID AND m.meta_key = %s
				WHERE p.post_parent = %d AND p.post_type = 'revision' AND p.post_status = 'inherit'
				AND p.post_name NOT LIKE %s ORDER BY p.post_date DESC, p.ID DESC LIMIT 5",
				self::KEY,
				$post->ID,
				$wpdb->esc_like( "$post->ID-autosave" ) . '%'
			)
		);
		$dates = array();
		foreach ( $rows as $row ) {
			$item = array(
				'id'   => (int) $row->ID,
				'date' => str_replace( ' ', 'T', $row->post_date_gmt ) . '.000Z',
			);
			if ( null !== $row->version_id ) {
				$item['versionId'] = $row->version_id;
			}
			$dates[] = $item;
		}

		return $dates;
	}
}
