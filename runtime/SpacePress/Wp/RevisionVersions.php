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
		if ( 'page' === $type || EditableTsx::POST_TYPE === $type || EditableTsx::TEXT_TYPE === $type || ( $type && null !== CoreAccess::collection( $type ) ) ) {
			// update_post_meta redirects writes on revisions to their parent.
			add_metadata( 'post', $revision, self::KEY, $version, true );
		}
	}

	/** The build that served the site when this revision was saved. */
	public static function of( int $revision ): ?string {
		return get_metadata( 'post', $revision, self::KEY, true ) ?: null; // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Missing metadata is an empty string.
	}

	/** The newest revision of $post_id (0 when it has none or revisions aren't loaded). */
	public static function latestId( int $post_id ): int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Match SpacePress camelCase public API.
		if ( $post_id <= 0 || ! function_exists( 'wp_get_post_revisions' ) ) {
			return 0;
		}
		$revs   = wp_get_post_revisions(
			$post_id,
			array(
				'posts_per_page' => 1,
				'orderby'        => 'ID',
				'order'          => 'DESC',
			)
		);
		$latest = reset( $revs );

		return $latest instanceof \WP_Post ? (int) $latest->ID : 0;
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
				'date' => Facade::iso_gmt( (string) $row->post_date_gmt ),
			);
			if ( null !== $row->version_id ) {
				$item['versionId'] = $row->version_id;
			}
			$dates[] = $item;
		}

		return $dates;
	}
}
