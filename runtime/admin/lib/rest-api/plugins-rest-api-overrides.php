<?php
/**
 * WP-Admin polyfills.
 *
 * Provides server-side polyfills for behaviors that wp-admin normally handles
 * during classic page loads, but which do not fire in a JavaScript SPA context or organically.
 * These ensure parity when actions are performed via REST or other async flows.
 *
 * @package SpacePress_Admin
 * @since 1.0.0
 */

/**
 * Change the recently_activated option for the site or the network, writing it back only when
 * the change returns a different list.
 *
 * @param bool     $network Whether to change the network option (Multisite) instead of the site's.
 * @param callable $change  Takes the current list and returns the new one.
 */
function sp_admin_update_recently_activated( bool $network, callable $change ): void {
	$recent  = (array) ( $network ? get_site_option( 'recently_activated', array() ) : get_option( 'recently_activated', array() ) );
	$updated = $change( $recent );
	if ( $updated === $recent ) {
		return;
	}
	if ( $network ) {
		update_site_option( 'recently_activated', $updated );
	} else {
		update_option( 'recently_activated', $updated, false );
	}
}

/**
 * Handles the activated_plugin action to maintain the recently_activated option.
 *
 * When a plugin is activated, it should be removed from the recently_activated
 * list (both on single site and on Multisite network admin when applicable),
 * mirroring the behavior in wp-admin/plugins.php. This ensures the REST-driven
 * flows keep parity with classic admin flows.
 *
 * @since 1.0.0
 *
 * @param string $plugin        Path to the main plugin file from the plugins directory.
 * @param bool   $network_wide  Whether the plugin is being activated for all sites in the network.
 *                              This parameter is only meaningful on Multisite.
 * @return void
 */
function sp_admin_handle_activated_plugin( $plugin, $network_wide ) {
	// When a plugin is activated, remove it from the recently_activated list.
	sp_admin_update_recently_activated( is_multisite() && $network_wide, static fn ( $recent ) => array_diff_key( $recent, array( $plugin => true ) ) );
}
add_action( 'activated_plugin', 'sp_admin_handle_activated_plugin', 10, 2 );

/**
 * Handles the deactivated_plugin action to maintain the recently_activated option.
 *
 * When a plugin is deactivated, it should be added (or updated) in the
 * recently_activated list with the current timestamp, both on single site and
 * Multisite when deactivated network-wide. This mirrors wp-admin/plugins.php
 * behavior so that REST-driven flows remain consistent.
 *
 * @since 1.0.0
 *
 * @param string $plugin                 Path to the main plugin file from the plugins directory.
 * @param bool   $network_deactivating   Whether the plugin is being deactivated for all sites in the network.
 *                                       This parameter is only meaningful on Multisite.
 * @return void
 */
function sp_admin_handle_deactivated_plugin( $plugin, $network_deactivating ) {
	// When a plugin is deactivated, add/update its timestamp in recently_activated.
	sp_admin_update_recently_activated( is_multisite() && $network_deactivating, static fn ( $recent ) => array( $plugin => time() ) + $recent );
}
add_action( 'deactivated_plugin', 'sp_admin_handle_deactivated_plugin', 10, 2 );
