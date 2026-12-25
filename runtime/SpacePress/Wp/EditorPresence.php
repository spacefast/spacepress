<?php

declare(strict_types=1);

namespace SpacePress\Wp;

/**
 * Who has which page open in the editor. Each open editor says so every few seconds, and is told about the
 * others on pages that this person may edit too. Nobody hears of someone on a page they may not edit.
 * What people type, and where their pointers are, goes over the page's own channel and is never kept here.
 */
final class EditorPresence {

	private const OPTION  = 'sp_editing';
	private const SECONDS = 35;
	private const TABS    = 8;

	/**
	 * @param int $post The page that is open, or 0 when this editor closes.
	 * @return array{allowed: bool, people: list<array{tab: string, user: int, name: string, avatar: string, page: string}>, versions: string}
	 */
	public static function here( string $tab, int $post ): array {
		$user    = get_current_user_id();
		$allowed = 0 !== $post && self::may_edit( $post );
		$tabs    = self::recent( get_user_option( self::OPTION, $user ) );
		unset( $tabs[ $tab ] );
		if ( $allowed ) {
			$tabs = array_slice( array( $tab => array( $post, time() ) ) + $tabs, 0, self::TABS, true );
		}
		update_user_option( $user, self::OPTION, $tabs );

		return array(
			'allowed'  => $allowed,
			'people'   => $allowed ? self::others( $tab ) : array(),
			'versions' => PageReviews::stamp(),
		);
	}

	private static function others( string $tab ): array {
		global $wpdb;
		// phpcs:ignore WordPress.DB.DirectDatabaseQuery -- Other people's presence changes under this request's cache. One row for each editor.
		$rows  = $wpdb->get_results( $wpdb->prepare( "SELECT user_id, meta_value FROM $wpdb->usermeta WHERE meta_key = %s ORDER BY umeta_id LIMIT 500", $wpdb->get_blog_prefix() . self::OPTION ) );
		$found = array();
		foreach ( $rows as $row ) {
			foreach ( self::recent( maybe_unserialize( $row->meta_value ) ) as $other => [ $post, $at ] ) {
				$person = get_userdata( (int) $row->user_id );
				if ( $tab === (string) $other || ! $person instanceof \WP_User || ! self::may_edit( $post ) || ! user_can( $person, 'edit_post', $post ) ) {
					continue;
				}
				$found[] = array(
					'tab'    => (string) $other,
					'user'   => $person->ID,
					'name'   => $person->display_name,
					'avatar' => (string) get_avatar_url( $person->ID, array( 'size' => 48 ) ),
					'page'   => get_post_type( $post ) . '/' . $post,
				);
			}
		}

		return array_slice( $found, 0, 50 );
	}

	private static function may_edit( int $post ): bool {
		return null !== get_post( $post ) && current_user_can( 'read_post', $post ) && current_user_can( 'edit_post', $post );
	}

	/** @return array<string, array{int, int}> Tab => page and time. */
	private static function recent( mixed $tabs ): array {
		return array_filter( is_array( $tabs ) ? $tabs : array(), static fn ( mixed $entry ): bool => is_array( $entry ) && is_int( $entry[0] ?? null ) && is_int( $entry[1] ?? null ) && $entry[1] > time() - self::SECONDS );
	}
}
