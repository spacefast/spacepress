<?php
// Test hook for browser.mjs, cached-page.mjs and uploads.mjs, served by tests/php/serve_built.php (SP_SERVE_MU). Never shipped.
// The test site keeps private files outside the folder its web server serves, as a host does.
add_filter( 'sp_private_dir', static fn () => dirname( ABSPATH ) . '/private-files' );
// What it stored, for whoever asks.
add_action( 'rest_api_init', static function () {
	register_rest_route( 'test/v1', '/stored', array(
		'permission_callback' => '__return_true',
		'callback'            => static function () {
			global $wpdb;
			return $wpdb->get_results( "SELECT f.filename, f.size, s.sha256 FROM {$wpdb->prefix}sp__files f JOIN {$wpdb->prefix}sp__file_state s ON s.id = f.id ORDER BY f.id" );
		},
	) );
} );
