<?php
// For island-moves.mjs. Plugins act on a request on `init` or `wp_loaded` (WooCommerce adds to a cart there).
foreach ( array( 'init', 'wp_loaded' ) as $hook ) {
	add_action(
		$hook,
		static function () use ( $hook ): void {
			if ( isset( $_GET['act'] ) ) {
				$option = 'acts_' . $hook . '_' . sanitize_key( $_GET['act'] );
				update_option( $option, (int) get_option( $option, 0 ) + 1, false );
			}
		},
		20
	);
}
add_action(
	'wp_loaded',
	static function (): void {
		if ( isset( $_GET['acts'] ) ) {
			nocache_headers();
			wp_send_json( array( (int) get_option( 'acts_init_' . sanitize_key( $_GET['acts'] ), 0 ), (int) get_option( 'acts_wp_loaded_' . sanitize_key( $_GET['acts'] ), 0 ) ) );
		}
	},
	30
);
// A CDN plugin: script modules are served from an address of its own.
add_filter( 'script_module_loader_src', static fn ( $src ) => str_contains( (string) $src, 'spacepress-islands' ) ? $src . '&cdn=1' : $src );
