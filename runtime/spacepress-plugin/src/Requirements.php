<?php
declare(strict_types=1);

namespace SpacePressPlugin;

final class Requirements {

	private const LABELS = array(
		'secure-custom-fields' => 'Secure Custom Fields',
		'action-scheduler'     => 'Action Scheduler',
		'mcp-adapter'          => 'MCP Adapter',
		'two-factor'           => 'Two Factor',
		'polylang'             => 'Polylang',
		'woocommerce'          => 'WooCommerce',
	);
	private const OPTIONAL = array( 'polylang' );
	private const OPTIONAL_INSTALLABLE = array( 'woocommerce' );

	private static function pins(): array {
		static $pins = null;
		$pins      ??= json_decode( (string) file_get_contents( dirname( __DIR__ ) . '/requirements.json' ), true, 8, JSON_THROW_ON_ERROR );

		return $pins;
	}

	public static function pinned(): array {
		return self::pins()['plugins'];
	}

	public static function installed(): array {
		require_once ABSPATH . 'wp-admin/includes/plugin.php';
		$installed = array();
		foreach ( get_plugins() as $file => $data ) {
			if ( str_contains( $file, '/' ) ) {
				$installed[ dirname( $file ) ] = array(
					'version' => (string) $data['Version'],
					'active'  => is_plugin_active( $file ),
				);
			}
		}

		return $installed;
	}

	public static function checks(): array {
		$pins      = self::pins();
		$wordpress = (string) get_bloginfo( 'version' );
		$checks    = array(
			array(
				'id'       => 'wordpress',
				'label'    => 'WordPress',
				'required' => $pins['wordpress'],
				'found'    => $wordpress,
				'ok'       => version_compare( $wordpress, $pins['wordpress'], '>=' ),
				'optional' => false,
				'plugin'   => false,
			),
			array(
				'id'       => 'php',
				'label'    => 'PHP',
				'required' => $pins['php'],
				'found'    => PHP_VERSION,
				'ok'       => version_compare( PHP_VERSION, $pins['php'], '>=' ),
				'optional' => false,
				'plugin'   => false,
			),
			array(
				'id'       => 'zip',
				'label'    => 'PHP zip extension',
				'required' => 'enabled',
				'found'    => class_exists( \ZipArchive::class ) ? 'enabled' : null,
				'ok'       => class_exists( \ZipArchive::class ),
				'optional' => false,
				'plugin'   => false,
			),
		);
		$installed = self::installed();
		foreach ( $pins['plugins'] as $slug => $pin ) {
			$found    = $installed[ $slug ] ?? null;
			$checks[] = array(
				'id'       => $slug,
				'label'    => self::label( $slug ),
				'required' => $pin['version'],
				'found'    => null === $found ? null : $found['version'] . ( $found['active'] ? '' : ' (inactive)' ),
				'ok'       => null !== $found && $found['active'] && version_compare( $found['version'], $pin['version'], '>=' ),
				'optional' => in_array( $slug, self::OPTIONAL, true ),
				'plugin'   => true,
			);
		}

		return $checks;
	}

	public static function label( string $slug ): string {
		return self::LABELS[ $slug ] ?? $slug;
	}

	public static function ready(): bool {
		return array_filter( self::checks(), static fn ( array $check ): bool => ! $check['ok'] && ! $check['optional'] ) === array();
	}

	public static function server(): array {
		return array_values( array_filter( self::checks(), static fn ( array $check ): bool => ! $check['plugin'] && ! $check['ok'] ) );
	}

	private static function file( string $slug ): ?string {
		wp_cache_delete( 'plugins', 'plugins' );
		foreach ( array_keys( get_plugins() ) as $file ) {
			if ( str_starts_with( $file, $slug . '/' ) ) {
				return $file;
			}
		}

		return null;
	}

	public static function install( array $pins, ?bool $network = null ): array {
		$network ??= is_multisite() && is_plugin_active_for_network( plugin_basename( SP_PLUGIN_FILE ) );
		require_once ABSPATH . 'wp-admin/includes/file.php';
		require_once ABSPATH . 'wp-admin/includes/misc.php';
		require_once ABSPATH . 'wp-admin/includes/plugin.php';
		require_once ABSPATH . 'wp-admin/includes/class-wp-upgrader.php';
		$done = array();
		foreach ( $pins as $slug => $pin ) {
			if ( ! is_string( $slug ) || preg_match( '/\A[a-z0-9][a-z0-9-]*\z/D', $slug ) !== 1 || ! is_array( $pin )
				|| ! is_string( $pin['version'] ?? null ) || preg_match( '/\A[0-9A-Za-z][0-9A-Za-z.+-]*\z/D', $pin['version'] ) !== 1 || ! Site::validId( $pin['sha256'] ?? null ) ) {
				throw new \RuntimeException( 'A plugin to install needs a slug, a version and a SHA-256' );
			}
			if ( ! isset( self::pins()['plugins'][ $slug ] ) && ! in_array( $slug, self::OPTIONAL_INSTALLABLE, true ) ) {
				throw new \RuntimeException( "$slug is not a plugin SpacePress installs" );
			}
			$label      = self::label( $slug );
			$found      = self::installed()[ $slug ] ?? null;
			$everywhere = ! $network || ( null !== $found && is_plugin_active_for_network( (string) self::file( $slug ) ) );
			if ( null !== $found && $found['active'] && $everywhere && version_compare( $found['version'], $pin['version'], '>=' ) ) {
				continue;
			}
			if ( null === $found || version_compare( $found['version'], $pin['version'], '<' ) ) {
				$package = download_url( "https://downloads.wordpress.org/plugin/$slug.{$pin['version']}.zip", 300 );
				if ( is_wp_error( $package ) ) {
					throw new \RuntimeException( "Could not download $label {$pin['version']}: " . $package->get_error_message() );
				}
				try {
					if ( ! hash_equals( $pin['sha256'], (string) hash_file( 'sha256', $package ) ) ) {
						throw new \RuntimeException( "$label {$pin['version']} from wordpress.org is not the file SpacePress pins; nothing was installed" );
					}
					$upgrader = new \Plugin_Upgrader( new \Automatic_Upgrader_Skin() );
					$result   = $upgrader->install( $package, array( 'overwrite_package' => true ) );
					if ( true !== $result ) {
						$why = is_wp_error( $result ) ? $result->get_error_message() : implode( ' ', $upgrader->skin->get_upgrade_messages() );
						throw new \RuntimeException( "Could not install $label: $why" );
					}
				} finally {
					@unlink( $package );
				}
				wp_clean_plugins_cache();
			}
			$file      = self::file( $slug );
			$activated = null === $file ? new \WP_Error( 'missing', 'its files are not there' ) : activate_plugin( $file, '', $network );
			if ( is_wp_error( $activated ) ) {
				throw new \RuntimeException( "Could not activate $label: " . $activated->get_error_message() );
			}
			// Polylang sends the next wp-admin page anyone opens to its setup wizard. SpacePress installed
			// it for the app, which configures its languages; the owner's next click stays theirs.
			delete_transient( 'pll_activation_redirect' );
			$done[] = "$label {$pin['version']}";
		}

		return $done;
	}
}
