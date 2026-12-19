<?php
/** Commerce installation policy. Loaded before Woo, including its first activation. */
declare(strict_types=1);
defined( 'ABSPATH' ) || exit;
global $wpdb;
if ( strlen( $wpdb->prefix ) > 20 ) {
	throw new RuntimeException( 'WooCommerce requires a WordPress table prefix of at most 20 characters' );
}
add_filter( 'woocommerce_create_pages', '__return_empty_array', PHP_INT_MAX );
add_filter( 'woocommerce_enable_hpos_by_default_for_new_shops', '__return_false', PHP_INT_MAX );
// Never switch an existing store's authoritative order storage on its behalf. A managed build stops
// here, before a host exposes it. As a must-use plugin this file must not throw for it: that would
// take wp-admin down with the shop, so the runtime reports it there (Commerce\Module::onInit).
// A loaded build has required the runtime's bootstrap, whose autoloader has the module.
if ( ! wp_installing() && class_exists( \SpacePress\Loader\Loader::class, false ) && \SpacePress\Loader\Loader::loaded() !== null ) {
	\SpacePress\Commerce\Module::checkOrderStorage();
}
