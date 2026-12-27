<?php
// For island-moves.mjs. Plugins act on a request on `init` or `wp_loaded` (WooCommerce adds to a cart there).
foreach ( array( 'init', 'wp_loaded' ) as $hook ) {
	add_action(
		$hook,
		static function () use ( $hook ): void {
			$name = $_GET['act'] ?? $_GET['tab'] ?? null;
			if ( null !== $name ) {
				$option = 'acts_' . $hook . '_' . sanitize_key( $name );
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
// And one answers an app page's address itself.
add_action(
	'template_redirect',
	static function (): void {
		if ( 'taken' === ( $_GET['act'] ?? '' ) ) {
			nocache_headers();
			echo '<!doctype html><title>Taken</title><h1>Taken</h1>';
			exit;
		}
	},
	0
);
// A plugin's description belongs to the document, even on a page without an app description.
add_action(
	'wp_head',
	static function (): void {
		echo '<script>document.head.prepend(Object.assign(document.createElement("meta"), { name: "description", content: "Plugin" }));</script>';
	}
);
// A CDN plugin: script modules are served from an address of its own.
add_filter( 'script_module_loader_src', static fn ( $src ) => str_contains( (string) $src, 'spacepress-islands' ) ? $src . '&cdn=1' : $src );
