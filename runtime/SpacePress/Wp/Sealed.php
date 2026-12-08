<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Schema;

/**
 * Sealed mode (`defineConfig({ sealed: true })`, docs/sealed.md): the only code that runs as a plugin
 * is SpacePress's own plugins, the platform plugins SpacePress pins, the plugins the config declares (exact
 * versions, checksums in the committed lock) and plugin packages (compiled into the app plugin).
 *
 * What this class can do is limited by where it runs. WordPress loads drop-ins, then mu-plugins, then
 * network-active and active plugins, each before SpacePress's app plugin, and nothing an ordinary plugin
 * does stops another plugin WordPress has already loaded in the same request. So on a plain WordPress
 * host sealed mode is:
 *
 * - a refusal to activate anything not on the list: wp-admin (one, bulk, network), core's REST
 *   plugins route and WP-CLI, all of which go through `activate_plugin()` and its requirement check;
 * - a refusal, in wp-admin and REST, to deactivate the plugins the app runs on (SpacePress's own and the
 *   platform's): with the app stopped nothing would refuse anything;
 * - a report: the active plugins that aren't on the list, and every must-use plugin, drop-in and theme
 *   PHP file WordPress loads, in `GET /wp-json/spacepress/v1` under `runtime.wp.sealed` and `spacepress doctor`.
 *
 * Someone with a shell (WP-CLI with `--skip-plugins`, the database, the file system) is outside all of
 * this. Nothing is deactivated or deleted. A host that mounts SpacePress through the build store reads the same
 * list from the build manifest and can enforce it before any plugin loads.
 */
final class Sealed {

	public const DENIED = array( 'vip-block-data-api', 'vip-decoupled-bundle' );

	private static ?array $allowed = null;
	private static array $required = array();

	public static function apply( Schema $schema ): void {
		$listed = $schema->sealed();
		if ( null === $listed ) {
			return;
		}
		self::$allowed = self::listed( $listed );
		self::$required = array_fill_keys(
			array_filter(
				$listed,
				static fn ( string $slug ): bool => in_array( $slug, array( 'spacepress', 'spacepress-runtime', 'spacepress-identity', 'spacepress-app-' . $schema->name() ), true )
				|| isset( Platform::PLUGINS[ $slug ] )
			),
			true
		);
		// Every activation path (wp-admin's single, bulk and network screens, core's REST plugins
		// route, WP-CLI) calls activate_plugin(), which asks this filter before it loads the plugin.
		add_filter( 'validate_plugin_requirements', array( self::class, 'requirements' ), PHP_INT_MAX, 2 );
		// The screens and the REST route also ask the capability first: answer there too, so the
		// Activate link is gone and REST refuses with its own 403 before the plugin is read.
		add_filter( 'map_meta_cap', array( self::class, 'capability' ), PHP_INT_MAX, 4 );
		add_filter( 'plugin_action_links', array( self::class, 'actionLinks' ), PHP_INT_MAX, 2 );
		add_filter( 'network_admin_plugin_action_links', array( self::class, 'actionLinks' ), PHP_INT_MAX, 2 );
		add_action( 'admin_notices', array( self::class, 'notice' ) );
		add_action( 'network_admin_notices', array( self::class, 'notice' ) );
	}

	public static function listed( array $listed ): array {
		return array_diff_key( array_fill_keys( $listed, true ), array_fill_keys( self::DENIED, true ) );
	}

	/**
	 * map_meta_cap. Activating a plugin that isn't listed is refused. So is deactivating one the app
	 * can't run without (SpacePress's own and the platform's), from wp-admin and REST: with the app stopped
	 * nothing would refuse anything, so that would be the way around the list. WP-CLI doesn't ask
	 * capabilities; it stays the operator's way to take a site out of service.
	 *
	 * @param list<string> $caps
	 */
	public static function capability( mixed $caps, mixed $cap, mixed $user = null, mixed $args = array() ): mixed {
		$plugin = is_array( $args ) && is_string( $args[0] ?? null ) ? $args[0] : null;
		if ( null === $plugin ) {
			return $caps;
		}
		$refused = match ( $cap ) {
			'activate_plugin' => ! self::allows( $plugin ),
			'deactivate_plugin' => isset( self::$required[ self::slug( $plugin ) ] ),
			default => false,
		};

		return $refused ? array( 'do_not_allow' ) : $caps;
	}

	public static function allows( string $plugin ): bool {
		return null === self::$allowed || isset( self::$allowed[ self::slug( $plugin ) ] );
	}

	private static function slug( string $plugin ): string {
		$plugin = plugin_basename( $plugin );

		return preg_match( '#\A([^/]+)/[^/]+\.php\z#D', $plugin, $m ) === 1 && '..' !== $m[1] && '.' !== $m[1] ? $m[1] : '';
	}

	public static function requirements( mixed $valid, mixed $plugin ): mixed {
		// WP-CLI's `plugin activate` comes through here too. (`wp --skip-plugins` loads no plugin, SpacePress
		// included, so nothing is asked: that is the operator's shell, like editing the option.)
		if ( true !== $valid || ! is_string( $plugin ) || self::allows( $plugin ) ) {
			return $valid;
		}

		return new \WP_Error( 'sp_sealed', self::message( $plugin ), array( 'status' => 403 ) );
	}

	public static function message( string $plugin ): string {
		if ( in_array( self::slug( $plugin ), self::DENIED, true ) ) {
			return "Refused: this site is sealed (sealed: true in spacepress.config.ts), and a sealed site never runs $plugin: it serves stored content around SpacePress's read rules. Turn sealed mode off to run it.";
		}

		return "Refused: this site is sealed (sealed: true in spacepress.config.ts), and $plugin isn't one of the plugins it runs. Declare it under `plugins` in spacepress.config.ts and deploy, or turn sealed mode off.";
	}

	public static function actionLinks( mixed $links, mixed $plugin ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! is_array( $links ) || ! is_string( $plugin ) ) {
			return $links;
		}
		if ( ! self::allows( $plugin ) ) {
			unset( $links['activate'], $links['network_activate'] );
			$links['sp_sealed'] = '<span title="' . esc_attr( self::message( $plugin ) ) . '">Sealed: not in spacepress.config.ts</span>';
		} elseif ( isset( self::$required[ self::slug( $plugin ) ] ) ) {
			unset( $links['deactivate'], $links['network_deactivate'] );
			$links['sp_sealed'] = '<span title="' . esc_attr( 'This sealed site runs on this plugin. Turn sealed mode off in spacepress.config.ts to deactivate it here.' ) . '">Sealed: required</span>';
		}

		return $links;
	}

	public static function notice(): void {
		$report   = self::report();
		$unlisted = null === $report ? array() : array( ...$report['plugins'], ...$report['networkPlugins'] );
		if ( array() === $unlisted || ! current_user_can( 'activate_plugins' ) ) {
			return;
		}
		echo '<div class="notice notice-warning"><p><strong>This site is sealed</strong> (sealed: true in spacepress.config.ts), and plugins it doesn\'t list are active: '
			. esc_html( implode( ', ', $unlisted ) ) . '. SpacePress doesn\'t stop or remove them. Deactivate them, or declare them under <code>plugins</code> in spacepress.config.ts and deploy.</p></div>';
	}

	public static function report(): ?array {
		if ( null === self::$allowed ) {
			return null;
		}
		$unlisted = static fn ( array $plugins ): array => array_values( array_filter( array_map( 'plugin_basename', array_filter( $plugins, 'is_string' ) ), static fn ( string $p ): bool => ! self::allows( $p ) ) );
		$network  = is_multisite() ? array_keys( (array) get_site_option( 'active_sitewide_plugins', array() ) ) : array();

		return array(
			'plugins'        => $unlisted( (array) get_option( 'active_plugins', array() ) ),
			'networkPlugins' => $unlisted( $network ),
			'muPlugins'      => array_values( array_map( 'basename', wp_get_mu_plugins() ) ),
			'dropins'        => self::dropins(),
			'theme'          => self::theme(),
			'enforced'       => defined( 'SP_SEALED_ENFORCED' ) && SP_SEALED_ENFORCED ? 'host' : 'report',
		);
	}

	private static function dropins(): array {
		if ( ! function_exists( '_get_dropins' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}
		$found = array();
		foreach ( array_keys( _get_dropins() ) as $file ) {
			if ( is_file( WP_CONTENT_DIR . '/' . $file ) ) {
				$found[] = $file;
			}
		}

		return $found;
	}

	private static function theme(): array {
		$found = array();
		foreach ( array_unique( array( get_stylesheet_directory(), get_template_directory() ) ) as $dir ) {
			if ( str_starts_with( wp_normalize_path( $dir ), wp_normalize_path( dirname( __DIR__ ) . '/theme/' ) ) ) {
				continue;
			}
			if ( is_file( $dir . '/functions.php' ) ) {
				$found[] = basename( $dir ) . '/functions.php';
			}
			$patterns = count( glob( $dir . '/patterns/*.php' ) ?: array() ); // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
			if ( $patterns > 0 ) {
				$found[] = basename( $dir ) . "/patterns/*.php ($patterns)";
			}
		}

		return $found;
	}
}
