<?php
/**
 * Plugin Name: SpacePress Runtime
 * Version: {{spVersion}}
 * Requires at least: {{wpVersion}}
 * Requires PHP: {{phpVersion}}
 * Requires Plugins: {{runtimeRequires}}
 * License: GPL-2.0-or-later
 */
declare(strict_types=1);
defined( 'ABSPATH' ) || exit;
// WordPress checks `Requires PHP` when a plugin is activated, not when its files are replaced.
if ( version_compare( PHP_VERSION, '{{phpVersion}}', '<' ) ) {
	add_action( 'admin_notices', static fn () => printf( '<div class="notice notice-error"><p>%s</p></div>', esc_html( 'SpacePress Runtime needs PHP {{phpVersion}} or later and is not running. This site has PHP ' . PHP_VERSION . '.' ) ) );
	return;
}
// The runtime's files, by content: what a prebuilt page was rendered with (SpacePress\Render\Prebuilt).
defined( 'SP_RUNTIME_HASH' ) || define( 'SP_RUNTIME_HASH', '{{runtimeHash}}' );
require_once __DIR__ . '/sp/bootstrap.php';
\SpacePress\Wp\Runtime::boot( __FILE__ );
