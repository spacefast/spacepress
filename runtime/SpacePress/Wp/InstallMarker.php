<?php

declare(strict_types=1);

namespace SpacePress\Wp;

final class InstallMarker {

	public const OPTION = 'sp_installed';

	private const WATCHED = array(
		'sp_runtime_tables',
		Jobs\ActionSchedulerQueue::PREPARED,
		'sp_search_shape',
		'sp_kind_urls',
		'sp_polylang_languages',
		'sp_schema_apply_granted',
		'sp_upload_namespace',
		WpUserStore::ROLE_VERSION_OPTION,
		'active_plugins',
		'active_sitewide_plugins',
		'woocommerce_custom_orders_table_enabled',
		'woocommerce_custom_orders_table_data_sync_enabled',
	);

	private static array $current = array();
	private static array $forgotten = array();
	public static ?\Closure $beforeWrite = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	public static function register(): void {
		add_action( 'added_option', static fn ( string $option ) => self::watches( $option ) && self::forget(), 10, 1 );
		add_action( 'updated_option', static fn ( string $option ) => self::watches( $option ) && self::forget(), 10, 1 );
		add_action( 'deleted_option', static fn ( string $option ) => self::watches( $option ) && self::forget(), 10, 1 );
		add_action( 'action_scheduler_canceled_action', static fn () => self::forget(), 10, 0 );
		// So does one whose next run Action Scheduler could not schedule: nothing else would.
		add_action( 'action_scheduler_failed_to_schedule_next_instance', static fn () => self::forget(), 10, 0 );
		add_action( 'wp_loaded', array( self::class, 'record' ), PHP_INT_MAX );
	}

	public static function current(): bool {
		$blog = get_current_blog_id();
		if ( isset( self::$current[ $blog ] ) ) {
			return self::$current[ $blog ];
		}
		$plugin = Plugin::instance();
		if ( null === $plugin || Runtime::managed() ) {
			return false;
		}

		return self::$current[ $blog ] = get_option( self::OPTION ) === self::key( $plugin ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
	}

	public static function forget(): bool {
		$blog                     = get_current_blog_id();
		self::$current[ $blog ]   = false;
		self::$forgotten[ $blog ] = ( self::$forgotten[ $blog ] ?? 0 ) + 1;
		// Unconditionally: this request may have cached the marker as absent (notoptions) before
		// another request wrote it. delete_option() looks the row up in the database itself (one
		// SELECT when there is none); forget() runs only on install and invalidation events.
		delete_option( self::OPTION );

		return true;
	}

	public static function record(): void {
		$plugin = Plugin::instance();
		$blog   = get_current_blog_id();
		$seen   = self::$forgotten[ $blog ] ?? 0;
		if ( null === $plugin || Runtime::managed() || Runtime::plugin() !== $plugin || self::current() || ! self::verified( $plugin ) ) {
			return;
		}
		if ( null !== self::$beforeWrite ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			( self::$beforeWrite )(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		}
		update_option( self::OPTION, self::key( $plugin ), true );
		if ( ( self::$forgotten[ $blog ] ?? 0 ) !== $seen || ! self::verified( $plugin ) ) {
			delete_option( self::OPTION );
			self::$current[ $blog ] = false;

			return;
		}
		self::$current[ $blog ] = true;
	}

	private static function watches( string $option ): bool {
		return in_array( $option, self::WATCHED, true ) || preg_match( '/\Asp_[a-z0-9_-]+_(schema|refused|route_pages|content|backfill_after)\z/', $option ) === 1;
	}

	private static function key( Plugin $plugin ): string {
		// The active plugins are part of it: a plugin the install depends on (activated, deactivated,
		// or network-activated, which on multisite changes sitemeta and fires no option hook of this
		// site) means checking again. Both lists are already loaded on every request.
		$network = is_multisite() ? array_keys( (array) get_site_option( 'active_sitewide_plugins', array() ) ) : array();
		sort( $network );

		return substr(
			hash(
				'sha256',
				implode(
					"\0",
					array(
						$plugin->schema->name(),
						$plugin->buildHash(),
						Runtime::tablesVersion(),
						Runtime::VERSION,
						defined( 'SP_RUNTIME_HASH' ) ? (string) SP_RUNTIME_HASH : '',
						gmdate( 'Y-m-d' ),
						implode( ',', (array) get_option( 'active_plugins', array() ) ),
						implode( ',', $network ),
					)
				)
			),
			0,
			32
		);
	}

	private static function verified( Plugin $plugin ): bool {
		if ( $plugin->unavailable() !== null ) {
			return false;
		}
		wp_cache_delete( 'sp_runtime_tables', 'options' );
		if ( get_option( 'sp_runtime_tables' ) !== Runtime::tablesVersion() || ! $plugin->installed() ) {
			return false;
		}
		if ( function_exists( 'as_has_scheduled_action' ) && class_exists( \ActionScheduler::class, false ) && \ActionScheduler::is_initialized()
			&& ! ( Jobs\ActionSchedulerQueue::installed() && Guests::installed() && Uploads::installed() ) ) {
			return false;
		}
		// A localized app's languages are provisioned on a request where Polylang is set up (REST,
		// cron, CLI, admin); a front-end request on a site with no language yet has no PLL(), so it
		// can't provision, and must not record the marker that would skip provisioning after it.
		$locales = $plugin->schema->locales();
		if ( null !== $locales && ! Polylang::installed( $locales ) ) {
			return false;
		}

		if ( $plugin->schema->commerce() !== null ) {
			try {
				\SpacePress\Commerce\Module::checkOrderStorage();
			} catch ( \RuntimeException ) {
				return false;
			}
		}

		if ( ( $plugin->schema->auth()['collection'] ?? null ) !== null && ! WpUserStore::rolesCurrent( true ) ) {
			return false;
		}

		return KindUrls::recorded() && ContentPages::plan() === array() && RoutePages::plan() === array()
			&& ! \SpacePress\Search\Index::shapeChanged() && \SpacePress\RuntimeSchema\Surfaces::granted();
	}
}
