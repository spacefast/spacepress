<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\App;
use SpacePress\Db;
use SpacePress\HttpError;
use SpacePress\Schema;
use SpacePress\Viewer;

/**
 * The app bootstrap (§4.9). Runtime::app constructs it after compatibility checks;
 * the App (Db pipeline + stores) is booted lazily, the first time a request or an editor save needs it.
 */
final class Plugin {

	/** What callers outside wp-admin's notices see while storage is behind; the detail is for admins. */
	public const UNAVAILABLE = 'Storage is being upgraded; try again shortly';
	private const ROLE_SYNC_PENDING = 'Pending SpacePress role sync requires explicit execution (wp spacepress migrate).';
	/** Action Scheduler hook for batched member default/role backfill. */
	public const BACKFILL_HOOK       = 'sp_backfill_members_batch';
	public const BACKFILL_BATCH_SIZE = 200;
	/** Stock WP-Cron hook that promotes due scheduled rows in table-backed drafts collections. */
	public const PROMOTE_DUE_HOOK = 'sp_promote_due';

	private static ?self $instance   = null;
	private static ?bool $has_ledger = null;

	private ?App $app = null;
	private string $mainFile; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	private ?Connection $connection = null;
	/** Why storage is behind this build (a failed or contended upgrade); SpacePress's REST refuses meanwhile. */
	private ?string $unavailable = null;
	/** @var array<int, ?array> post id → row before an editor update (null = treat as create) */
	private array $before = array();
	/** @var array<int, array{string, array}> post id → [collection, row] captured before an editor delete */
	private array $deleting = array();
	/** @var array<int, bool> posts WP cron is publishing right now (`publish_future_post`) => whether `onPublish` is still to run */
	private array $promoting = array();
	/** @var array<int, int> posts core must not publish => how many `publish_future_post` events run for them, one inside another */
	private static array $withheld = array();
	/** @var array<int, list<string>> post id → columns fillEditorDefaults generated in this save */
	private array $filled = array();
	/** @var array<string, int> `--drop` confirmations for this process's migration (SchemaCheck) */
	private array $drops = array();
	/** @var array<string, list<int>> Pending post IDs captured before `delete_post_meta_by_key()` deletes rows. */
	private array $pending_bulk_meta_deletes = array();
	/** @var array<int, array{post_id: int, original_key: string, target_key: string}> Pending key renames captured before `update_metadata_by_mid()` runs. */
	private array $pending_mid_renames = array();
	/** Re-entrancy guard while wrapping direct `add_post_meta`/`update_post_meta` in a transaction. */
	private bool $wrapping_shadow_meta = false;
	/** Re-entrancy guard while wrapping direct `update_metadata_by_mid('post', ...)` in a transaction. */
	private ?int $wrapping_shadow_meta_mid = null;
	private ?PostMetaShadow $shadow        = null;

	/** A standalone deploy can replace schema.php mid-request. A managed build's files are immutable. */
	private ?string $loadedHash       = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	private ?string $loadedSchemaHash = null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.

	public function __construct( public readonly string $dir, string $mainFile, public readonly Schema $schema ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( ! Runtime::managed() ) {
			$this->buildHash();
		}
		self::$instance = $this;
		$this->mainFile = $mainFile; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP property name. Preserve the existing PHP variable name.
		if ( $this->schema->commerce() !== null ) {
			\SpacePress\Commerce\Module::register( $this ); }
		DestructiveMigrations::registerFor( $this );
		Hardening::apply( $schema );
		Sealed::apply( $schema );
		if ( ! Runtime::managed() ) {
			InstallMarker::register();
		}
		add_action( 'init', array( $this, 'registerPostTypes' ), 0 );
		// Re-apply after WordPress core's `register_block_core_footnotes_post_meta` (priority 20)
		// so every richText collection keeps SpacePress's footnotes default, sanitization, and auth.
		add_action( 'init', array( $this, 'registerFootnotesMeta' ), 25 );
		NativePosts::register( $schema );
		add_action( 'acf/init', array( $this, 'registerFields' ), 5 );
		if ( ( $this->schema->auth()['collection'] ?? null ) !== null ) {
			add_action( 'acf/init', fn () => WpUserStore::registerFields( $this->schema ), 5 );
			add_action( self::BACKFILL_HOOK, array( $this, 'backfillMembersBatch' ), 10, 3 );
			WpUserStore::trackRoles();
			// Users created outside SpacePress become members with the collection's defaults.
			add_action(
				'user_register',
				function ( int $userId ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					if ( ! $this->connection()->busy() ) {
						WpUserStore::fillDefaults( $this->schema, $userId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					}
				}
			);
		}
		CoreAccess::register();
		Coediting::register();
		AgentScope::register();
		$this->register_editor_save();
		if ( ( $this->schema->auth()['collection'] ?? null ) !== null ) {
			ProfileForm::register();
			UserMeta::register();
		}
		IdentityBridge::hook( $this );
		add_action( 'rest_api_init', fn () => TableController::registerAll( $this ) );
		// While storage is behind, SpacePress collections' posts can't be written by any path (core REST,
		// wp-admin, other plugins): their hooks would run against tables the build doesn't match.
		// Last, so no later callback (SCF's `_acf_changed` one returns false) can undo the refusal.
		add_filter( 'wp_insert_post_empty_content', fn ( $empty, $post ) => $empty || ( $this->unavailable() !== null && $this->touches_collection( $post ) ), PHP_INT_MAX, 2 ); // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.emptyFound -- Preserve the existing PHP parameter name.
		$refuseDelete = fn ( $check, $post ) => $this->unavailable() !== null && $post instanceof \WP_Post && $this->touches_collection( (array) $post ) ? false : $check; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		// WordPress empties its trash on a schedule (wp_scheduled_delete), with nobody there to read a
		// refusal. For SpacePress post types with softDelete enabled, block wp_scheduled_delete so
		// SpacePress's own `retention` policy (default `"forever"`) governs trash lifetime.
		add_filter(
			'pre_delete_post',
			function ( $check, $post ) use ( $refuseDelete ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				if ( $post instanceof \WP_Post && doing_action( 'wp_scheduled_delete' ) && Retention::blocksWpScheduledDelete( $this->schema, $post->post_type ) ) {
					return false;
				}
				if ( null === $check && $post instanceof \WP_Post && ! wp_doing_cron() && $this->soft_delete_refused( $post, 'purge' ) ) {
					return false;
				}

				return $refuseDelete( $check, $post ) ?? $this->prepareDelete( $check, $post ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			},
			PHP_INT_MAX,
			2
		);
		// The run's last prepared delete, if a later filter declined it, ends with the run.
		add_action( 'wp_scheduled_delete', array( EditorSave::class, 'abandonPrepared' ), PHP_INT_MAX, 0 );
		add_filter( 'pre_trash_post', $refuseDelete, PHP_INT_MAX, 2 ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		// wp_untrash_post deletes the trash metadata before its update; refuse before that.
		add_filter(
			'pre_untrash_post',
			function ( $check, $post ) {
				if ( $this->unavailable() !== null && $post instanceof \WP_Post && $this->touches_collection( (array) $post ) ) {
					return false;
				}
				if ( null === $check && $post instanceof \WP_Post && $this->soft_delete_refused( $post, 'restore' ) ) {
					return false;
				}

				return $check;
			},
			PHP_INT_MAX,
			2
		);
		// Keep SpacePress soft-delete metadata and shadow index `_live` in sync when a post is trashed or untrashed via wp-admin or core REST.
		add_action(
			'trashed_post',
			function ( int $postId ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				if ( $this->connection()->busy() ) {
					return;
				}
				$collection = $this->collection_of( $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				if ( null === $collection ) {
					return;
				}
				if ( null === $this->unavailable() ) {
					$this->post_meta_shadow()->set_live( $collection, $postId, false ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				}
				if ( ! ( $this->schema->collection( $collection )['softDelete'] ?? false ) ) {
					return;
				}
				update_post_meta( $postId, WpPostStore::DELETED_AT_META, \SpacePress\Js::iso( \SpacePress\Js::now() ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$uid = get_current_user_id();
				if ( $uid > 0 ) {
					update_post_meta( $postId, WpPostStore::DELETED_BY_META, (string) $uid ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				} else {
					delete_post_meta( $postId, WpPostStore::DELETED_BY_META ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				}
			},
			10,
			1
		);
		add_action(
			'untrashed_post',
			function ( int $postId ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				if ( $this->connection()->busy() ) {
					return;
				}
				$collection = $this->collection_of( $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				if ( null === $collection ) {
					return;
				}
				if ( null === $this->unavailable() ) {
					try {
						$this->post_meta_shadow()->set_live( $collection, $postId, true ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					} catch ( HttpError | DbError $e ) {
						EditorSave::fail( $e ); // rethrows when no editor save is open
					}
				}
				if ( ! ( $this->schema->collection( $collection )['softDelete'] ?? false ) ) {
					return;
				}
				delete_post_meta( $postId, WpPostStore::DELETED_AT_META ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				delete_post_meta( $postId, WpPostStore::DELETED_BY_META ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				delete_post_meta( $postId, WpPostStore::DELETED_GROUP_META ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			},
			10,
			1
		);
		add_filter( 'rest_pre_dispatch', array( $this, 'refuseCoreWrites' ), 10, 3 );
		// wp_delete_user deletes the user (and identity its credentials) whatever happens to their
		// posts, so refuse deleting anyone who owns SpacePress posts before any of it starts.
		add_action(
			'delete_user',
			function ( int $id ): void {
				if ( $this->unavailable() !== null && $this->owns_collection_posts( $id ) ) {
					wp_die(
						esc_html( self::UNAVAILABLE ),
						'SpacePress',
						array(
							'response'  => 503,
							'back_link' => true,
						)
					);
				}
			},
			PHP_INT_MIN
		);
		// A scheduled SpacePress post that falls due while storage is behind publishes once it has caught
		// up: put its cron event back a minute instead of letting core publish it now.
		// Only this post is withheld from core, so others in the same cron run still publish.
		add_action(
			'publish_future_post',
			function ( int $id ): void {
				if ( $this->unavailable() !== null && $this->is_collection_type( (string) get_post_type( $id ) ) ) {
					self::withhold_core_publish( $id );
					wp_schedule_single_event( time() + 60, 'publish_future_post', array( $id ) );
				}
			},
			0
		);
		add_action(
			'current_screen',
			function ( \WP_Screen $screen ): void {
				if ( 'post' === $screen->base && $this->unavailable() !== null && $this->is_collection_type( (string) $screen->post_type ) ) {
					wp_die(
						esc_html( self::UNAVAILABLE ),
						'SpacePress',
						array(
							'response'  => 503,
							'back_link' => true,
						)
					);
				}
			}
		);
		Facade::register( $this );
		\SpacePress\Render\Cache::watch();
		AppRouter::register( $this );
		ThemeStyles::register( $this );
		SiteMeta::register( $this );
		\SpacePress\Render\Prebuilt::boot( $this );
		NginxStatic::register();
		PublicFiles::register( $this );
		Comments::register( $this );
		// Code blocks: highlighted with their title and marked lines, grouped into tabs (no script).
		add_filter( 'render_block_core/code', array( \SpacePress\Content\Code::class, 'render' ), 10, 2 );
		add_filter( 'the_content', array( \SpacePress\Content\Code::class, 'groups' ), 20 );
		\SpacePress\Render\ContentImages::register( $this );
		// Component blocks and current-record fields for the block editor.
		add_action( 'init', array( \SpacePress\Content\Blocks::class, 'register' ), 5 );
		add_action( 'init', array( FieldBindings::class, 'register' ), 5 );
		ContentPages::register( $this );
		RoutePages::register( $this );
		EditableTsx::register( $this );
		// Before KindUrls, whose rewrite rules include each kind's feed.
		Feeds::register( $this );
		add_action( 'init', array( \SpacePress\Render\CollectionLoop::class, 'register' ), 5 );
		KindUrls::register( $this );
		Listings::register( $this );
		// Before the twins: `/.well-known/agent-skills/<slug>/SKILL.md` is a skill, never a twin path.
		$skills = $this->schema->raw()['agentSkills'] ?? null;
		if ( is_string( $skills ) && $this->schema->hasCollection( $skills ) ) {
			AgentSkills::register( $skills );
		}
		MarkdownTwins::register( $this->mainFile ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		Sitemap::register( $this );
		SearchHandler::register( $this );
		Purges::register( $this );
		Staged::register( $this );
		add_filter( 'rest_pre_dispatch', array( Rev::class, 'restLock' ), 20, 3 );
		// A build mounted to inspect it (Loader::load `inspect`) runs none of the app's own code.
		if ( ! Runtime::inspecting() ) {
			Hooks::register( $this );
		}
		add_action( 'admin_menu', array( $this, 'adminMenu' ), 9 );
		add_action( 'sp_admin_screens', array( $this, 'registerScreens' ) );
		add_action( 'sp_admin_dashboards', array( $this, 'registerDashboards' ) );
		// A plugin updated by copying files in has no activation; the first request of any kind
		// (REST, front end, cron, CLI, admin) applies its pending migrations before SpacePress serves it.
		add_action( 'init', array( $this, 'maybeMigrate' ), 1 );
		if ( ! Runtime::managed() && is_file( $this->dir . '/sp/app/seed-version.php' ) ) {
			// Commerce finishes setting up its kinds at init 20.
			add_action( 'init', array( $this, 'installSeed' ), 21 );
		}

		// Editor saves (wp-admin, core /wp/v2/<type>): hooks run after the post and its fields are saved.
		// Shadow index rows sync at priority 7 before defaults (8), authorization (9), and after hooks (20).
		add_action( 'pre_post_update', array( $this, 'capturePrevious' ), 10, 1 );
		add_action( 'wp_after_insert_post', array( $this, 'sync_shadow_post' ), 7, 4 );
		add_action( 'wp_after_insert_post', array( $this, 'fillEditorDefaults' ), 8, 4 );
		add_action( 'wp_after_insert_post', array( $this, 'afterEditorSave' ), 20, 4 );
		// Direct postmeta & post deletion write-through for `{prefix}sp__meta_<kind>` shadow index tables.
		add_filter( 'add_post_metadata', array( $this, 'wrap_direct_add_meta' ), PHP_INT_MAX, 5 );
		add_filter( 'update_post_metadata', array( $this, 'wrap_direct_update_meta' ), PHP_INT_MAX, 5 );
		add_filter( 'update_post_metadata_by_mid', array( $this, 'wrap_direct_update_meta_by_mid' ), PHP_INT_MAX, 4 );
		add_filter( 'delete_post_metadata', array( $this, 'refuse_unavailable_delete_meta' ), PHP_INT_MAX, 5 );
		add_filter( 'delete_post_metadata_by_mid', array( $this, 'refuse_unavailable_delete_meta_by_mid' ), PHP_INT_MAX, 2 );
		add_action( 'delete_post_meta', array( $this, 'capture_bulk_shadow_meta_delete' ), 10, 4 );
		add_action( 'added_post_meta', array( $this, 'sync_shadow_meta' ), 10, 4 );
		add_action( 'updated_post_meta', array( $this, 'sync_shadow_meta' ), 10, 4 );
		add_action( 'deleted_post_meta', array( $this, 'sync_shadow_meta' ), 10, 4 );
		add_action( 'delete_post', array( $this, 'delete_shadow_post' ), 10, 1 );
		// Action Scheduler / WP-Cron batched backfill for `{prefix}sp__meta_<kind>` shadow index tables.
		add_action(
			PostMetaShadow::BACKFILL_HOOK,
			function ( string $collection, int $after_id = 0, int $batch_size = PostMetaShadow::DEFAULT_BATCH_SIZE, ?string $signature = null ): void {
				if ( null !== $this->unavailable() ) {
					PostMetaShadow::schedule_batch( $this->schema->name(), $collection, $after_id, $batch_size, $signature, time() + 60 );

					return;
				}
				$this->post_meta_shadow()->run_batch( $collection, $after_id, $batch_size, true, $signature );
			},
			10,
			4
		);
		// §6.3: WP cron's scheduled publish is promotion, not an edit: no hooks, no generated values, no revision.
		add_action( 'publish_future_post', array( $this, 'promoting' ), 9, 1 );
		add_action( 'publish_future_post', array( $this, 'promoted' ), 11, 1 );
		add_action(
			self::PROMOTE_DUE_HOOK,
			function (): void {
				if ( null === $this->unavailable() ) {
					$this->app()->db->transaction( fn () => $this->app()->db->promoteDue() );
				}
			}
		);
		add_filter( 'wp_revisions_to_keep', array( $this, 'revisionsToKeep' ), PHP_INT_MAX, 2 );
		add_filter( 'wp_save_post_revision_post_has_changed', array( $this, 'revisionHasChanged' ), 10, 3 );
		add_action( '_wp_put_post_revision', array( $this, 'snapshotRevision' ), 10, 2 );
		add_action( '_wp_put_post_revision', array( RevisionVersions::class, 'stamp' ), 10, 2 );
		add_action( 'before_delete_post', array( $this, 'beforeEditorDelete' ), 10, 2 );
		add_action( 'deleted_post', array( $this, 'afterEditorDelete' ), 10, 2 );
	}

	private function register_editor_save(): void {
		add_filter( 'pre_wp_unique_post_slug', array( EditorSave::class, 'uniqueSlug' ), PHP_INT_MAX, 5 );
		// First, so EditorSave and other plugins see the text that will be stored.
		add_filter( 'wp_insert_post_data', array( WpPostStore::class, 'keep_unedited' ), PHP_INT_MIN, 3 );
		add_filter( 'wp_insert_post_data', array( EditorSave::class, 'begin' ), PHP_INT_MAX, 4 );
		// Learn the newly inserted post ID on transition_post_status (before status/save hooks can run
		// nested writes) without reacting to unrelated clean_post_cache() events from metadata hooks.
		add_action( 'transition_post_status', array( EditorSave::class, 'transitioned' ), PHP_INT_MIN, 3 );
		add_action( 'wp_insert_post', array( EditorSave::class, 'inserted' ), PHP_INT_MIN, 3 );
		// After fillEditorDefaults (8) and core's revision (9), before SpacePress's after hooks (20).
		add_action( 'wp_after_insert_post', array( EditorSave::class, 'check' ), 9, 1 );
		add_action( 'wp_after_insert_post', array( EditorSave::class, 'end' ), PHP_INT_MAX, 1 );
		add_action( 'check_admin_referer', array( EditorSave::class, 'beginRestore' ), 10, 2 );
		// A permanent delete: beforeDelete, FK actions, core's delete and afterDelete, all or nothing.
		add_action( 'before_delete_post', array( EditorSave::class, 'beginDelete' ), 0, 1 );
		add_action( 'deleted_post', array( EditorSave::class, 'endDelete' ), PHP_INT_MAX, 1 );
		add_action( 'wp_restore_post_revision', array( EditorSave::class, 'endRestore' ), PHP_INT_MAX, 1 );
		// Keep the rollback in its original shutdown order without autoloading the editor on reads.
		register_shutdown_function(
			static function (): void {
				if ( class_exists( EditorSave::class, false ) ) {
					EditorSave::shutdown();
				}
			}
		);
	}

	/**
	 * `wp spacepress <find|insert|update|delete|action> <name> [json...]` and `wp spacepress migrate`: the
	 * standalone CLI's trusted surface (no access checks) on WordPress.
	 *
	 * @param list<string> $args
	 */
	public function cli( array $args, array $assocArgs = array() ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		foreach ( $assocArgs as $name => $value ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$args[] = '--' . $name . ( true === $value ? '' : '=' . ( false === $value ? 'false' : (string) $value ) );
		}
		// (Runtime's `wp spacepress` dispatcher already refused everything but `migrate` while storage is behind.)
		if ( ( $args[0] ?? '' ) === 'danger' ) {
			[$code, $out] = DestructiveMigrations::wpCli( $this, array_slice( $args, 1 ), $assocArgs ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		} elseif ( ( $args[0] ?? '' ) === 'backfill-meta' ) {
			try {
				$target       = isset( $args[1] ) && ! str_starts_with( $args[1], '--' ) ? $args[1] : null;
				$batch_size   = isset( $assocArgs['batch-size'] ) ? max( 1, (int) $assocArgs['batch-size'] ) : PostMetaShadow::DEFAULT_BATCH_SIZE; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$shadow       = $this->post_meta_shadow();
				$result       = null !== $target
					? array( $target => $shadow->backfill_all( $target, $batch_size ) )
					: $shadow->backfill_all_collections( $batch_size );
				[$code, $out] = array( 0, \SpacePress\Js::jsonStringify( array( 'data' => $result ) ) );
			} catch ( \Throwable $e ) {
				[$code, $out] = array( 1, \SpacePress\Js::jsonStringify( array( 'error' => \SpacePress\App::problem( $e ) ) ) );
			}
		} elseif ( ( $args[0] ?? '' ) === 'migrate' ) {
			try {
				// `--drop=likes=1204,likes.note=12`: WP-CLI keeps the last of repeated flags, so values are comma-separated.
				$this->drops = SchemaCheck::drops( array_key_exists( 'drop', $assocArgs ) ? array( $assocArgs['drop'] ) : array() ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				$mark        = $assocArgs['mark-applied'] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				if ( is_string( $mark ) ) {
					Migrator::locked( $this->connection(), $this->schema_option(), fn () => $this->migrator()->markApplied( $mark ) );
				}
				if ( get_option( 'sp_runtime_tables' ) !== Runtime::tablesVersion() && ! BrandUpgrade::pending() ) {
					Migrator::locked( $this->connection(), 'sp_runtime_tables', array( Runtime::class, 'applySystemTables' ) );
				}
				$applied           = $this->migrate_locked();
				$this->unavailable = null;
				// With runtimeSchema: what this build leaves to the site's own schema versions (spec §2.10).
				$runtime      = SchemaVersions::of( $this )?->deployCheck();
				[$code, $out] = array( 0, \SpacePress\Js::jsonStringify( array( 'data' => array( 'applied' => $applied ) + ( null === $runtime ? array() : array( 'runtimeSchema' => array_diff_key( $runtime, array( 'refusals' => true ) ) ) ) ) ) );
			} catch ( \Throwable $e ) {
				[$code, $out] = array( 1, \SpacePress\Js::jsonStringify( array( 'error' => \SpacePress\App::problem( $e ) ) ) );
			}
		} else {
			[$code, $out] = $this->app()->cli( $args );
		}
		\WP_CLI::line( (string) $out );
		if ( 0 !== $code ) {
			\WP_CLI::halt( $code );
		}
	}

	/** Null when storage matches this build; otherwise why SpacePress operations are refused for now. */
	public function unavailable(): ?string {
		return Runtime::unavailable() ?? $this->unavailable;
	}

	/** A later spacepress-request step (Polylang languages) failed: refuse SpacePress operations for this request too. */
	public function refuse( string $problem ): void {
		$this->unavailable ??= $problem;
	}

	/** rest_pre_dispatch: core /wp/v2 writes to a SpacePress collection get a 503 while storage is behind. */
	public function refuseCoreWrites( mixed $result, \WP_REST_Server $server, \WP_REST_Request $request ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( null !== $result || $request->get_method() === 'GET' || $this->unavailable() === null ) {
			return $result;
		}
		foreach ( $this->post_backed() as $spec ) {
			// WordPress matches routes case-insensitively, so this does too.
			$object = get_post_type_object( $spec['wp']['postType'] );
			if ( preg_match( '#^/wp/v2/' . preg_quote( (string) ( $object?->rest_base ?: $spec['wp']['postType'] ), '#' ) . '(/|$)#i', $request->get_route() ) ) { // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
				return new \WP_Error( 'sp_unavailable', self::UNAVAILABLE, array( 'status' => 503 ) );
			}
		}

		return $result;
	}

	/**
	 * A signed-in wp-admin or core REST purge/restore ($op) of a soft-deletable collection's post that
	 * the collection's own access rules don't permit.
	 */
	private function soft_delete_refused( \WP_Post $post, string $op ): bool {
		if ( $this->connection()->busy() || ! ( is_admin() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) || get_current_user_id() <= 0 ) {
			return false;
		}
		$collection = $this->collection_of( $post->ID );
		if ( null === $collection || ! ( $this->schema->collection( $collection )['softDelete'] ?? false ) ) {
			return false;
		}
		$viewer = CoreAccess::viewer();

		return null === $viewer || ! $this->withTrash( fn () => $this->app()->db->permits( $collection, $op, $post->ID, $viewer ) );
	}

	/**
	 * A write that touches a SpacePress collection: the incoming post is one (or a revision/autosave of one),
	 * or it updates a post that is one now (so changing its type can't move it out of the collection).
	 */
	private function touches_collection( array $post ): bool {
		// The incoming post and, for an update, the post as stored: type and parent from both, so
		// neither a new type nor a new parent can move a post or revision out of a collection.
		$candidates = array( array( (string) ( $post['post_type'] ?? '' ), (int) ( $post['post_parent'] ?? 0 ) ) );
		$stored     = (int) ( $post['ID'] ?? 0 ) > 0 ? get_post( (int) $post['ID'] ) : null;
		if ( $stored instanceof \WP_Post ) {
			$candidates[] = array( $stored->post_type, (int) $stored->post_parent );
		}
		foreach ( $candidates as [$type, $parent] ) {
			if ( in_array( $type, array( 'revision' ), true ) && $parent > 0 ) {
				$type = (string) get_post_type( $parent );
			}
			if ( $this->is_collection_type( $type ) ) {
				return true;
			}
		}

		return false;
	}

	private function owns_collection_posts( int $userId ): bool { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		global $wpdb;
		$types = array_map( static fn ( array $spec ): string => (string) $spec['wp']['postType'], $this->post_backed() );
		if ( array() === $types ) {
			return false;
		}
		$in = implode( ', ', array_fill( 0, count( $types ), '%s' ) );

		return (bool) $wpdb->get_var( $wpdb->prepare( "SELECT 1 FROM {$wpdb->posts} WHERE post_author = %d AND post_type IN ($in) LIMIT 1", $userId, ...$types ) ); // phpcs:ignore WordPress.DB.PreparedSQLPlaceholders.ReplacementsWrongNumber, WordPress.DB.PreparedSQL.InterpolatedNotPrepared, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- The IN list contains generated placeholders with bound values. Preserve the existing PHP variable name.
	}

	private function is_collection_type( string $type ): bool {
		return null !== $this->collection_for_type( $type );
	}

	public static function instance(): ?self {
		return self::$instance;
	}

	/** The booted plugin; a LogicException when there is none. */
	public static function required(): self {
		return self::$instance ?? throw new \LogicException( 'No SpacePress app' );
	}

	public function connection(): Connection {
		global $wpdb;
		if ( null === $this->connection ) {
			$this->connection = new Connection( $wpdb, $this->requireWritableStorage( ... ) );
			$cache_key        = $this->storage_verified_cache_key();
			$this->connection->on_schema_invalidate(
				static function () use ( $cache_key ): void {
					wp_cache_delete( $cache_key, 'spacepress' );
				}
			);
		}

		return $this->connection;
	}

	/** A URL inside the app plugin's directory (its compiled client modules). */
	public function url( string $path ): string {
		return plugins_url( $path, $this->mainFile ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	public function app(): App {
		if ( null === $this->app ) {
			$db        = $this->connection();
			$store     = CompositeStore::create( $this->schema, $db );
			$this->app = App::boot( $this->dir, $this->schema, $store, new WpAuth(), new WpMedia( $db, $store->dialect() ) );
			\SpacePress\Auth\Module::use( IdentityBridge::available() ? new IdentityBridge( $db ) : null );
		}

		return $this->app;
	}

	public function activate(): void {
		InstallMarker::forget();
		\SpacePress\Sync\Seed::retry( $this );
		require_once ABSPATH . 'wp-admin/includes/upgrade.php';
		try {
			$this->migrate_locked();
		} catch ( SchemaRefused $refused ) {
			// The plugin stays active with SpacePress's routes refusing, so `wp spacepress migrate --drop=…` can
			// confirm what was refused; deactivating would leave no way to run it. Each request
			// reports the refusal (see maybeMigrate).
			$this->hold( $this->remember( $refused ) );
		} catch ( \Throwable $error ) {
			deactivate_plugins( plugin_basename( $this->mainFile ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			wp_die( esc_html( $error->getMessage() ), 'SpacePress', array( 'back_link' => true ) );
		}
		// migrateLocked() already provisioned identity and backfilled members.
		PublicFiles::syncSymlinks( $this );
	}

	/**
	 * Existing WordPress users are members too (§6.2): give them the member columns' defaults in
	 * bounded keyset-paginated batches instead of loading every user at once (`number => -1`).
	 * Explicit migrations (`$defer_first_batch === false`) drain every batch inline before returning
	 * success; live-traffic `init` requests (`$defer_first_batch === true`) enqueue async Action Scheduler
	 * / WP-Cron continuations when more than one batch exists and preserve progress if scheduling fails.
	 */
	private function backfill_members( bool $defer_first_batch = false ): void {
		if ( ( $this->schema->auth()['collection'] ?? null ) === null ) {
			return;
		}
		$schema_hash = $this->schemaHash();
		if ( ! $defer_first_batch ) {
			$after = 0;
			while ( true ) {
				['lastId' => $after, 'hasMore' => $has_more] = $this->run_backfill_batch( $after, self::BACKFILL_BATCH_SIZE );
				if ( ! $has_more ) {
					break;
				}
			}
			delete_option( $this->backfill_cursor_option() );
			WpUserStore::markRolesCurrent();

			return;
		}
		$saved = get_option( $this->backfill_cursor_option() );
		$after = is_array( $saved ) && ( $saved['schema'] ?? null ) === $schema_hash ? max( 0, (int) ( $saved['after'] ?? 0 ) ) : 0;
		global $wpdb;
		$remaining = (int) $wpdb->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$wpdb->users} WHERE ID > %d", $after ) );
		if ( $remaining > self::BACKFILL_BATCH_SIZE ) {
			update_option(
				$this->backfill_cursor_option(),
				array(
					'after'  => $after,
					'schema' => $schema_hash,
					'size'   => self::BACKFILL_BATCH_SIZE,
				),
				false
			);
			if ( $this->schedule_backfill_batch( $after, $schema_hash, self::BACKFILL_BATCH_SIZE ) ) {
				return;
			}
		}
		$this->backfillMembersBatch( $after, $schema_hash, self::BACKFILL_BATCH_SIZE );
	}

	/**
	 * Backfill one bounded batch of WordPress users (`ID > $afterId`), scheduling the next batch via
	 * Action Scheduler (or WP-Cron fallback) when more users remain. Ignores jobs enqueued for a
	 * different schema generation, persists the cursor after every non-final batch so failed or
	 * interrupted continuations resume automatically on the next request, and throws if scheduling fails.
	 */
	public function backfillMembersBatch( int $afterId = 0, ?string $schemaHash = null, int $batchSize = self::BACKFILL_BATCH_SIZE ): int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP naming style.
		if ( ( $this->schema->auth()['collection'] ?? null ) === null ) {
			return 0;
		}
		$current_hash = $this->schemaHash();
		if ( null !== $schemaHash && $schemaHash !== $current_hash ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return 0;
		}
		$limit = max( 1, $batchSize ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		['count' => $processed, 'lastId' => $last_id, 'hasMore' => $has_more] = $this->run_backfill_batch( $afterId, $limit ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( $has_more ) {
			update_option(
				$this->backfill_cursor_option(),
				array(
					'after'  => $last_id,
					'schema' => $current_hash,
					'size'   => $limit,
				),
				false
			);
			if ( ! $this->schedule_backfill_batch( $last_id, $current_hash, $limit ) ) {
				throw new \RuntimeException( "Cannot schedule remaining SpacePress member backfill batch after user ID $last_id." );
			}
		} else {
			delete_option( $this->backfill_cursor_option() );
			WpUserStore::markRolesCurrent();
		}

		return $processed;
	}

	/** Whether a deferred member backfill cursor for this schema generation is still unfinished. */
	public function hasPendingBackfill( bool $fresh = false ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name style.
		if ( ( $this->schema->auth()['collection'] ?? null ) === null ) {
			return false;
		}
		if ( $fresh ) {
			wp_cache_delete( $this->backfill_cursor_option(), 'options' );
		}
		$saved = get_option( $this->backfill_cursor_option() );

		return is_array( $saved ) && ( $saved['schema'] ?? null ) === $this->schemaHash();
	}

	/** Re-enqueue an interrupted or failed deferred member backfill batch from its last saved cursor. */
	private function ensure_pending_backfill(): void {
		if ( ( $this->schema->auth()['collection'] ?? null ) === null ) {
			return;
		}
		$saved       = get_option( $this->backfill_cursor_option() );
		$schema_hash = $this->schemaHash();
		if ( ! is_array( $saved ) || ( $saved['schema'] ?? null ) !== $schema_hash ) {
			return;
		}
		$after = max( 0, (int) ( $saved['after'] ?? 0 ) );
		$size  = max( 1, (int) ( $saved['size'] ?? self::BACKFILL_BATCH_SIZE ) );
		$this->schedule_backfill_batch( $after, $schema_hash, $size );
	}

	/**
	 * Processes one keyset-paginated batch of users (`ID > $after_id`), fetching `$limit + 1` rows
	 * so `$hasMore` accurately reflects whether additional users remain.
	 *
	 * @return array{count: int, lastId: int, hasMore: bool}
	 */
	private function run_backfill_batch( int $after_id, int $limit ): array {
		global $wpdb;
		$fetch = $limit + 1;
		if ( is_multisite() ) {
			$cap_key = $wpdb->get_blog_prefix() . 'capabilities';
			$ids     = $wpdb->get_col(
				$wpdb->prepare(
					"SELECT u.ID FROM {$wpdb->users} u INNER JOIN {$wpdb->usermeta} m ON m.user_id = u.ID AND m.meta_key = %s WHERE u.ID > %d ORDER BY u.ID ASC LIMIT %d",
					$cap_key,
					$after_id,
					$fetch
				)
			);
		} else {
			$ids = $wpdb->get_col(
				$wpdb->prepare(
					"SELECT ID FROM {$wpdb->users} WHERE ID > %d ORDER BY ID ASC LIMIT %d",
					$after_id,
					$fetch
				)
			);
		}
		$ids      = is_array( $ids ) ? array_map( 'intval', $ids ) : array();
		$has_more = count( $ids ) > $limit;
		$batch    = $has_more ? array_slice( $ids, 0, $limit ) : $ids;
		$last_id  = $after_id;
		foreach ( $batch as $id ) {
			WpUserStore::fillDefaults( $this->schema, $id );
			if ( ! WpUserStore::syncRole( $id ) ) {
				throw new \RuntimeException( 'Failed to synchronize sp_role for user #' . $id );
			}
			$last_id = $id;
		}

		return array(
			'count'   => count( $batch ),
			'lastId'  => $last_id,
			'hasMore' => $has_more,
		);
	}

	private function backfill_cursor_option(): string {
		return 'sp_' . $this->schema->name() . '_backfill_after';
	}

	/** Enqueue a member backfill batch into Action Scheduler (with WP-Cron fallback). */
	private function schedule_backfill_batch( int $after_id, string $schema_hash, int $batch_size ): bool {
		$args  = array( $after_id, $schema_hash, $batch_size );
		$group = Jobs\ActionSchedulerQueue::group( $this );
		if ( function_exists( 'as_enqueue_async_action' ) && class_exists( \ActionScheduler::class ) && \ActionScheduler::is_initialized() ) {
			if ( function_exists( 'as_has_scheduled_action' ) && as_has_scheduled_action( self::BACKFILL_HOOK, $args, $group ) ) {
				return true;
			}

			return as_enqueue_async_action( self::BACKFILL_HOOK, $args, $group ) > 0;
		}
		if ( wp_next_scheduled( self::BACKFILL_HOOK, $args ) ) {
			return true;
		}

		return wp_schedule_single_event( time(), self::BACKFILL_HOOK, $args ) === true;
	}

	/** One-time `sp_role` recomputation on runtime-only upgrades when `WpAuth::map()` changed. */
	private function maybe_sync_roles(): void {
		if ( null !== $this->unavailable || ( $this->schema->auth()['collection'] ?? null ) === null || $this->hasPendingBackfill() || WpUserStore::rolesCurrent() ) {
			return;
		}
		$this->unavailable = Migrator::upgrade(
			$this->connection(),
			WpUserStore::ROLE_VERSION_OPTION,
			static fn (): bool => WpUserStore::rolesCurrent( true ),
			static fn () => WpUserStore::syncAllRoles(),
		);
	}

	public function maybeMigrate(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! Runtime::installs() ) {
			return;
		}
		if ( $this->current() ) {
			if ( Runtime::autoMigrates() || ( defined( 'WP_CLI' ) && WP_CLI ) ) {
				$this->ensure_pending_backfill();
				$this->maybe_sync_roles();
			} elseif ( ( $this->schema->auth()['collection'] ?? null ) !== null && ! WpUserStore::rolesCurrent() ) {
				$this->hold( self::ROLE_SYNC_PENDING );
			}

			return;
		}
		if ( ! Runtime::autoMigrates() && ! ( defined( 'WP_CLI' ) && WP_CLI ) ) {
			try {
				$runtime = SchemaVersions::of( $this )?->verify();
				if ( ( $runtime['refusals'] ?? array() ) !== array() ) {
					$this->hold( self::refusal_problem( new SchemaRefused( array_map( static fn ( array $r ): array => $r + array( 'rows' => 0 ), $runtime['refusals'] ) ) ) );

					return;
				}
			} catch ( \Throwable $error ) {
				$this->hold( $error->getMessage() );

				return;
			}
			if ( $this->pendingMigrations() !== array() ) {
				$this->hold( 'Pending SpacePress migrations require explicit execution (wp spacepress migrate).' );
			} elseif ( ( $this->schema->auth()['collection'] ?? null ) !== null && ! WpUserStore::rolesCurrent() ) {
				$this->hold( self::ROLE_SYNC_PENDING );
			}

			return;
		}
		// A schema refusal holds until someone confirms or changes something: this build, or the
		// ledger (`wp spacepress migrate` records progress there). Requests meanwhile skip the lock and the
		// row counts and report it, rather than recounting large tables on every page load.
		$refused = get_option( $this->refusal_option() );
		if ( is_array( $refused ) && ( $refused['state'] ?? null ) === $this->refusal_state() ) {
			$this->hold( (string) $refused['problem'] );

			return;
		}
		// Concurrent first requests queue on one lock; whoever gets it after the holder sees the
		// new hash. A failure or timeout leaves the hash stale, so the next request retries.
		$this->unavailable = Migrator::upgrade(
			$this->connection(),
			$this->schema_option(),
			fn () => $this->current( true ),
			function (): void {
				try {
					$this->migrate_now( true );
				} catch ( SchemaRefused $refused ) {
					// upgrade() reports it (log and notice) from the message remember() builds.
					throw new \RuntimeException( $this->remember( $refused ), 0, $refused );
				}
			}
		);
		$this->maybe_sync_roles();
	}

	public function installSeed(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( $this->unavailable() !== null ) {
			return;
		}
		try {
			// A refusal an earlier request found for this build: reported, not run again.
			$problem = \SpacePress\Sync\Seed::install( $this, $this->dir . '/sp/app/seed-version.php' );
			if ( null === $problem ) {
				return;
			}
		} catch ( \Throwable $error ) {
			$problem = $error->getMessage();
			InstallMarker::forget();
			error_log( '[spacepress] ' . $problem );
		}
		$this->refuse( $problem );
		Migrator::notice( $problem );
	}

	/** Keeps a refusal for this build and ledger, with the command that confirms it; returns the report. */
	private function remember( SchemaRefused $refused ): string {
		$problem = self::refusal_problem( $refused );
		update_option(
			$this->refusal_option(),
			array(
				'state'   => $this->refusal_state(),
				'problem' => $problem,
			),
			false
		);

		return $problem;
	}

	/** The report of a schema refusal, with the command that confirms it. */
	private static function refusal_problem( SchemaRefused $refused ): string {
		$drop = $refused->drops();

		return 'Schema change refused: ' . $refused->getMessage()
			. ( array() === $drop ? '' : ' To confirm: wp spacepress migrate --drop=' . implode( ',', $drop ) );
	}

	/** Refuse SpacePress operations for this request, and tell administrators why. */
	private function hold( string $problem ): void {
		$this->unavailable = $problem;
		Migrator::notice( $problem );
	}

	private function refusal_option(): string {
		return 'sp_' . $this->schema->name() . '_refused';
	}

	/** This build and the app's ledger rows: either changing means the refusal may no longer hold. */
	private function refusal_state(): string {
		$migrator = $this->migrator();
		$done     = $migrator->hasLedger() ? $migrator->applied() : array();

		return hash( 'sha256', $this->schemaHash() . "\0" . implode( "\n", $done ) );
	}

	/**
	 * Explicit host initialization; failures propagate without wp-admin or activation hooks.
	 * `$drops` are the deploy's `--drop` confirmations (SchemaCheck::drops); a SchemaRefused carries
	 * the refusals to report.
	 *
	 * @param array<string, int> $drops
	 */
	public function initialize( array $drops = array() ): array {
		$this->drops = SchemaCheck::drops( $drops );
		$bad         = $this->storageProblems();
		if ( array() !== $bad ) {
			throw new \RuntimeException( 'SpacePress requires InnoDB and utf8mb4: ' . implode( ', ', $bad ) );
		}
		return $this->migrate_locked();
	}

	/**
	 * What {@see initialize()} would do to this site's storage for this build, computed without
	 * changing anything: the app's pending migrations after the deploy-time schema check with
	 * `$drops`, and the runtime-schema comparison (read through {@see SchemaVersions::verify()}, which
	 * never repairs the option). Refusals are returned, all of them at once, not thrown.
	 *
	 * @param array<string, int> $drops
	 * @return array{migrations: list<array{id: string, sql: string, statements: list<int>}>, runtimeSchema: ?array, refusals: list<array>}
	 */
	public function inspect( array $drops = array() ): array {
		$refusals = array();
		$runtime  = null;
		try {
			$runtime  = SchemaVersions::of( $this )?->verify();
			$refusals = $runtime['refusals'] ?? array();
		} catch ( \SpacePress\HttpError $e ) {
			$refusals[] = array(
				'code'    => $e->errorCode, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				'message' => $e->getMessage(),
			);
		}
		$migrations = array();
		$bad        = $this->storageProblems();
		if ( array() !== $bad ) {
			$refusals[] = array(
				'code'    => 'incompatible_tables',
				'message' => 'SpacePress requires InnoDB and utf8mb4: ' . implode( ', ', $bad ),
			);
		}
		try {
			$migrations = ( new Migrator( $this->connection(), $this->dir . '/sp/app/migrations', $this->schema, SchemaCheck::drops( $drops ) ) )->plan();
		} catch ( SchemaRefused $refused ) {
			array_push( $refusals, ...$refused->refusals );
		} catch ( \SpacePress\HttpError $e ) {
			// An existingTable this site may not bind (SpacePress\Wp\Guard), refused before anything is read.
			$refusals[] = array(
				'code'    => $e->errorCode, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				'message' => $e->getMessage(),
			);
		}

		return array(
			'migrations'    => $migrations,
			'runtimeSchema' => null === $runtime ? null : array_diff_key( $runtime, array( 'refusals' => true ) ),
			'refusals'      => $refusals,
		);
	}

	/** `wp spacepress migrate` and activation: the same locked path as the first request. */
	private function migrate_locked(): array {
		return Migrator::locked( $this->connection(), $this->schema_option(), fn () => $this->migrate_now() );
	}

	private function migrate_now( bool $defer_backfill = false ): array {
		InstallMarker::forget();
		// A build that reads a runtime field's stored values as another type is refused before any
		// table changes, with the rest of the deploy's refusals (spec §2.10).
		$runtime = SchemaVersions::of( $this )?->deployCheck();
		if ( ( $runtime['refusals'] ?? array() ) !== array() ) {
			throw new SchemaRefused( array_map( static fn ( array $r ): array => $r + array( 'rows' => 0 ), $runtime['refusals'] ) );
		}
		$applied = $this->migrator()->migrate();
		NativePosts::adopt( $this );
		if ( ( $compiled = \SpacePress\RuntimeSchema\Loader::compiled() ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			// `runtimeSchema`: runtime changes are checked against the fields of every build that ran here.
			\SpacePress\RuntimeSchema\Loader::rememberDeclared( $compiled );
		}
		delete_option( $this->refusal_option() );
		IdentityBridge::provision();
		$this->backfill_members( $defer_backfill );
		$schemaHash = $this->schemaHash(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		NativePosts::rememberPostTypes( $this->schema, $schemaHash ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		update_option( $this->schema_option(), $schemaHash, false ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$this->loadedSchemaHash = $schemaHash; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP property name. Preserve the existing PHP variable name.
		// A record of a passing storage check let writes reach a table converted to MyISAM outside
		// SpacePress; none is kept any more, and a site that has one drops it here.
		delete_option( 'sp_' . $this->schema->name() . '_storage_ok' );
		wp_cache_delete( $this->storage_verified_cache_key(), 'spacepress' );

		return $applied;
	}

	/**
	 * Storage matches this build: nothing refused or held back, and every migration file of the build
	 * is in the ledger. A build whose migrations haven't all run (WP-CLI before `spacepress migrate`, a
	 * refused or held-back build, a ledger rewound by hand) may name tables that don't exist yet.
	 * One ledger read: call it where something is about to change, not on every request.
	 */
	public function migrated(): bool {
		return $this->unavailable() === null && $this->pendingMigrations() === array();
	}

	/** Storage matches this build, read past the option cache: what the install marker records. */
	public function installed(): bool {
		return $this->current( true ) && ! $this->hasPendingBackfill( true );
	}

	private function current( bool $fresh = false ): bool {
		if ( $fresh ) {
			wp_cache_delete( $this->schema_option(), 'options' );
			self::$has_ledger = null;
		}
		if ( get_option( $this->schema_option() ) !== $this->schemaHash() ) {
			return false;
		}

		return self::$has_ledger ??= $this->migrator()->hasLedger();
	}

	private function migrator(): Migrator {
		return new Migrator( $this->connection(), $this->dir . '/sp/app/migrations', $this->schema, $this->drops );
	}

	public function pendingMigrations(): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->migrator()->pending();
	}

	public function storageProblems(): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->migrator()->nonInnoDb();
	}

	/**
	 * Verify InnoDB + utf8mb4 storage. The connection calls this before the first write or locking
	 * read of each outer app transaction (nested savepoints share it), so a table converted to MyISAM
	 * outside SpacePress is refused at the next transaction that writes, whatever ran before in the
	 * same request, job batch or CLI run, as docs/operations/deploy-self-hosted.md promises.
	 *
	 * On managed hosts ({@see Runtime::managed()}), where initialize() already verified storage and
	 * the platform enforces InnoDB, or when an operator explicitly configures `SPACEPRESS_STORAGE_CHECK_TTL`
	 * / `spacepress_storage_check_ttl`, a passing check is cached in the object cache for that bounded
	 * TTL and invalidated on migrations, DDL, or cache flush.
	 */
	public function requireWritableStorage(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$ttl       = $this->storage_check_ttl();
		$cache_key = $this->storage_verified_cache_key();
		$version   = $ttl > 0 ? $this->storage_verified_version() : null;
		if ( null !== $version && wp_cache_get( $cache_key, 'spacepress' ) === $version ) {
			return;
		}
		$bad = $this->storageProblems();
		if ( array() !== $bad ) {
			wp_cache_delete( $cache_key, 'spacepress' );
			error_log( '[spacepress] SpacePress requires InnoDB and utf8mb4: ' . implode( ', ', $bad ) );
			throw new \SpacePress\HttpError( 503, 'unavailable', self::UNAVAILABLE );
		}
		if ( null !== $version ) {
			wp_cache_set( $cache_key, $version, 'spacepress', $ttl );
		}
	}

	private function storage_check_ttl(): int {
		$default = Runtime::managed()
			? 60
			: ( defined( 'SPACEPRESS_STORAGE_CHECK_TTL' ) ? max( 0, (int) SPACEPRESS_STORAGE_CHECK_TTL ) : 0 );

		return max( 0, (int) apply_filters( 'spacepress_storage_check_ttl', $default, $this->schema->name() ) );
	}

	private function storage_verified_cache_key(): string {
		return 'sp_' . $this->schema->name() . '_storage_verified';
	}

	private function storage_verified_version(): string {
		$loaded = $this->loadedSchemaHash ??= $this->schemaHash(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.

		return $loaded . ':' . $this->connection()->prefix();
	}

	/**
	 * The named lock a deploy holds while it checks and migrates storage. Applying a runtime schema
	 * change takes the same lock (spec §2.10), so it never interleaves with a deploy.
	 */
	public function schemaLock(): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return $this->schema_option();
	}

	/**
	 * Whether the build this request loaded is still the one the site runs: the build hash the last
	 * deploy recorded (migrateNow), read fresh. On a managed build store a deploy changes which
	 * build's directory is mounted and never rewrites the file this request loaded, so the recorded
	 * hash, not the file, says what is live. Also false when a deploy replaced the file in place.
	 */
	public function buildIsCurrent(): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		wp_cache_delete( 'alloptions', 'options' );
		wp_cache_delete( $this->schema_option(), 'options' );
		clearstatcache( true, $this->dir . '/sp/app/schema.php' );

		$loaded = $this->loadedSchemaHash ??= $this->schemaHash(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		return get_option( $this->schema_option() ) === $loaded && $this->schemaHash() === $loaded;
	}

	private function schema_option(): string {
		return 'sp_' . $this->schema->name() . '_schema';
	}

	private function schemaHash(): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Unavailable build files contribute an empty digest.
		$parts    = array( (string) @hash_file( 'sha256', $this->dir . '/sp/app/schema.php' ) );
		$migFiles = glob( $this->dir . '/sp/app/migrations/*/migration.sql' ) ?: array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase, Universal.Operators.DisallowShortTernary.Found -- Preserve the existing PHP variable name. Keep the existing falsey fallback.
		sort( $migFiles, SORT_STRING ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		foreach ( $migFiles as $file ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- Unavailable build files contribute an empty digest.
			$parts[] = basename( dirname( $file ) ) . ':' . (string) @hash_file( 'sha256', $file );
		}

		return count( $parts ) === 1 ? $parts[0] : hash( 'sha256', implode( "\n", $parts ) );
	}

	/** Identifies the compiled schema this request runs: what a runtime schema version was validated on. */
	public function buildHash(): string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		// phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged, WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Unavailable build files contribute an empty digest.
		return $this->loadedHash ??= (string) @hash_file( 'sha256', $this->dir . '/sp/app/schema.php' );
	}

	/** The manifest for this exact immutable app tree, when the build loader mounted it. */
	public function mountedManifest(): ?array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! Runtime::managed() || ! class_exists( \SpacePress\Loader\Loader::class, false ) ) {
			return null;
		}
		$build = \SpacePress\Loader\Loader::loaded();
		if ( null === $build ) {
			return null;
		}
		$manifest = $build['manifest'];
		$app      = $build['root'] . '/app/' . $manifest['app'] . '/plugins/spacepress-app-' . $manifest['name'];
		return $this->dir === $app ? $manifest : null;
	}

	public function registerPostTypes(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		foreach ( $this->post_backed() as $name => $spec ) {
			if ( $spec['native'] ?? false ) {
				// WordPress's own posts (`wp.posts.extend()`): core registers the type; the app's fields
				// are its post meta, and NativePosts gives core's type SpacePress's REST controller.
				$native_object = get_post_type_object( (string) $spec['wp']['postType'] );
				if ( $native_object instanceof \WP_Post_Type ) {
					foreach ( self::template_args( $spec ) as $arg => $value ) {
						$native_object->$arg = $value;
					}
				}
				PostMeta::register( $spec );
				PostMeta::registerFootnotes( $spec );
				continue;
			}
			$label          = (string) ( $spec['label'] ?? $name );
			$type           = $spec['wp']['postType'];
			$post_type_args = array(
				'label'                 => $label,
				'labels'                => array(
					'name'          => $label,
					'singular_name' => $label,
					'menu_name'     => $label,
					'all_items'     => $label,
				),
				'public'                => false,
				'show_ui'               => true,
				'show_in_menu'          => true,
				'show_in_rest'          => true,
				'rest_base'             => $type,
				'menu_icon'             => 'dashicons-database',
				'supports'              => array_values( array_filter( array( 'title', ( $spec['content'] ?? null ) !== null ? 'editor' : null, ( $spec['revisions'] ?? false ) ? 'revisions' : null, ( $spec['comments'] ?? false ) ? 'comments' : null, 'author', 'custom-fields', ( $spec['hierarchical'] ?? false ) ? 'page-attributes' : null ) ) ),
				// Singular differs from plural so `edit_<type>` stays a primitive cap. Every cap of the type
				// is answered from the collection's access rules (CoreAccess::mapMetaCap), not from roles.
				'capability_type'       => array( $type . '_item', $type ),
				'capabilities'          => array( 'create_posts' => 'create_' . $type ),
				'map_meta_cap'          => true,
				'rest_controller_class' => PostsController::class,
				// A hierarchical kind's items nest (`parent`, `order`), so the editor offers a parent and an order.
				'hierarchical'          => (bool) ( $spec['hierarchical'] ?? false ),
				'has_archive'           => false,
				'rewrite'               => false,
				'query_var'             => false,
				// A kind with a `url` has public items: WordPress resolves its URLs (KindUrls) and the
				// theme renders them; access rules still decide who reads which item.
				'publicly_queryable'    => is_string( $spec['url'] ?? null ),
				// Core's content abilities (core/content-query, WordPress 7.2) read a post type's posts
				// directly, without the kind's access rules or field permissions. A kind's items reach
				// agents through the app's own abilities only.
				'show_in_abilities'     => false,
			);
			register_post_type( $type, self::template_args( $spec ) + $post_type_args );
			if ( isset( $spec['content'], $spec['access']['update']['contributor'] ) ) {
				add_post_type_support( $type, 'editor', array( 'notes' => true ) );
				add_filter( 'rest_endpoints', array( ContributorEditor::class, 'endpoints' ) );
				add_filter( 'rest_prepare_comment', array( ContributorEditor::class, 'note' ), 10, 2 );
			}
			// Set after registration too: a register_post_type_args filter that exposes every post type
			// must not expose a kind. Core resolves the exposure from this property on every call.
			$object = get_post_type_object( $type );
			if ( null !== $object ) {
				$object->show_in_abilities = false;
			}
			PostMeta::register( $spec );
			PostMeta::registerFootnotes( $spec );
		}
		$this->register_taxonomies();
	}

	/**
	 * A spec's editor starter template as post type args: `template` (normalized) and `template_lock`,
	 * each only when the spec sets it.
	 *
	 * @return array{template?: list<array<int, mixed>>, template_lock?: mixed}
	 */
	public static function template_args( array $spec ): array {
		$args = array();
		if ( isset( $spec['template'] ) && is_array( $spec['template'] ) ) {
			$args['template'] = self::normalize_template( $spec['template'] );
		}
		if ( array_key_exists( 'templateLock', $spec ) && null !== $spec['templateLock'] ) {
			$args['template_lock'] = $spec['templateLock'];
		}

		return $args;
	}

	/**
	 * Normalize a WordPress CPT starter block template so empty attribute arrays serialize as JSON
	 * `{}` (not `[]`) in REST responses and Gutenberg's `synchronizeBlocksWithTemplate`.
	 *
	 * @param array<int, mixed> $template
	 * @return list<array<int, mixed>>
	 */
	public static function normalize_template( array $template ): array {
		$out = array();
		foreach ( $template as $entry ) {
			if ( ! is_array( $entry ) || ! isset( $entry[0] ) || ! is_string( $entry[0] ) ) {
				continue;
			}
			$tuple = array( $entry[0] );
			if ( array_key_exists( 1, $entry ) ) {
				$attrs   = $entry[1];
				$tuple[] = array() === $attrs ? (object) array() : $attrs;
			}
			if ( isset( $entry[2] ) && is_array( $entry[2] ) ) {
				if ( ! array_key_exists( 1, $tuple ) ) {
					$tuple[] = (object) array();
				}
				$tuple[] = self::normalize_template( $entry[2] );
			}
			$out[] = $tuple;
		}

		return $out;
	}

	/** Ensure native WordPress `footnotes` post meta is registered on every richText SpacePress CPT. */
	public function registerFootnotesMeta(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method naming convention.
		$managed = array();
		foreach ( $this->post_backed() as $spec ) {
			$type = (string) ( $spec['wp']['postType'] ?? '' );
			if ( '' !== $type ) {
				$managed[ $type ] = true;
			}
			PostMeta::registerFootnotes( $spec );
		}
		// CoreAccess::protectedMeta() hides raw `footnotes` JSON from the Classic Editor Custom Fields
		// metabox, which causes core's `register_block_core_footnotes_post_meta()` (priority 20) to
		// default its `auth_callback` to `__return_false` on unextended native post types (`post`, `page`).
		// Restore core's `edit_post` authorization on those post types while keeping `footnotes` protected.
		foreach ( get_post_types( array( 'show_in_rest' => true ) ) as $post_type ) {
			if ( isset( $managed[ $post_type ] ) || ! registered_meta_key_exists( 'post', 'footnotes', $post_type ) ) {
				continue;
			}
			$args = get_registered_meta_keys( 'post', $post_type )['footnotes'] ?? null;
			if ( is_array( $args ) && '__return_false' === ( $args['auth_callback'] ?? null ) ) {
				unregister_post_meta( $post_type, 'footnotes' );
				$args['auth_callback'] = static function ( bool $allowed, string $meta_key, int $object_id, int $user_id ) use ( $post_type ): bool {
					if ( $user_id <= 0 ) {
						return false;
					}
					$type_obj = get_post_type_object( $post_type );
					$edit_cap = is_string( $type_obj?->cap?->edit_posts ?? null ) ? $type_obj->cap->edit_posts : 'edit_posts';

					return $object_id > 0 ? user_can( $user_id, 'edit_post', $object_id ) : user_can( $user_id, $edit_cap );
				};
				register_post_meta( $post_type, 'footnotes', $args );
			}
		}
	}

	/**
	 * `taxonomy()` kinds (docs/decisions/2026-11-11-authoring-surface.md, ruling 25): `sp_<name>` for
	 * the kinds with its terms field, served by core at `/wp/v2/sp_<name>` ({@see TermsController}),
	 * its fields as term meta. Every capability is answered from the taxonomy's rules
	 * ({@see CoreAccess::mapMetaCap()}); a `url` makes it public, so core's sitemap and template
	 * hierarchy serve its terms ({@see KindUrls}).
	 */
	private function register_taxonomies(): void {
		foreach ( $this->schema->taxonomies() as $name => $spec ) {
			if ( isset( $spec['commerce'] ) ) {
				continue; }
			$label    = (string) ( $spec['label'] ?? $name );
			$taxonomy = (string) $spec['wp']['taxonomy'];
			$types    = array_values( array_map( fn ( string $kind ): string => (string) $this->schema->collection( $kind )['wp']['postType'], $spec['wp']['on'] ?? array() ) );
			$public   = is_string( $spec['url'] ?? null );
			register_taxonomy(
				$taxonomy,
				$types,
				array(
					'label'                 => $label,
					'labels'                => array(
						'name'          => $label,
						'singular_name' => $label,
						'menu_name'     => $label,
					),
					'public'                => $public,
					'publicly_queryable'    => $public,
					'show_ui'               => true,
					'show_in_menu'          => true,
					'show_in_nav_menus'     => $public,
					'show_admin_column'     => true,
					'show_in_rest'          => true,
					'rest_base'             => $taxonomy,
					'rest_controller_class' => TermsController::class,
					'hierarchical'          => (bool) ( $spec['hierarchical'] ?? false ),
					'rewrite'               => false,
					'query_var'             => false,
					// An item's terms keep the order they were written in (ruling 28).
					'sort'                  => true,
					'args'                  => array( 'orderby' => 'term_order' ),
					'capabilities'          => array(
						'manage_terms' => "manage_$taxonomy",
						'edit_terms'   => "edit_$taxonomy",
						'delete_terms' => "delete_$taxonomy",
						'assign_terms' => "assign_$taxonomy",
					),
				)
			);
			TermMeta::register( $spec );
		}
	}

	public function registerFields(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		Scf::register( $this->schema );
		Scf::registerFilters();
	}

	/**
	 * The app's own wp-admin menu: the parent of its globals (SCF options pages) and of SpacePress Admin's
	 * table screens (runtime/admin/lib/screens.php), so it exists when the app has either.
	 */
	public function adminMenu(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		// The kinds SpacePress Admin gives a classic list screen (runtime/admin/lib/screens.php uses the same test).
		$tables = array_filter(
			$this->schema->collections(),
			static fn ( array $c ): bool => ! isset( $c['wp']['postType'] ) && empty( $c['auth'] )
			&& ( $c['api']['list'] ?? true ) !== false && ( $c['agents'] ?? true ) !== false
		);
		if ( $this->schema->globals() === array() && ( array() === $tables || ! function_exists( 'sp_admin_register_screen' ) ) ) {
			return;
		}
		$slug = 'spacepress-' . $this->schema->name();
		$hook = add_menu_page( ucfirst( $this->schema->name() ), ucfirst( $this->schema->name() ), 'edit_others_posts', $slug, static fn () => self::renderAppMenuPage( $slug ), 'dashicons-admin-settings' );
		// The entry itself has nothing of its own: with SpacePress Admin, it opens the app's collections there.
		add_action(
			'load-' . $hook,
			static function (): void {
				if ( function_exists( 'sp_admin_url' ) ) {
					wp_safe_redirect( sp_admin_url( '/collections' ) );
					exit;
				}
			}
		);
	}

	/**
	 * The app's own wp-admin page without SpacePress Admin (`admin: false`): a list of the pages under it,
	 * the app's globals and table screens, so the entry is never an empty page.
	 */
	public static function renderAppMenuPage( string $slug ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		echo '<div class="wrap"><h1>' . esc_html( get_admin_page_title() ) . '</h1><ul>';
		foreach ( $GLOBALS['submenu'][ $slug ] ?? array() as $item ) {
			if ( ( $item[2] ?? $slug ) === $slug || ! current_user_can( (string) ( $item[1] ?? 'do_not_allow' ) ) ) {
				continue;
			}
			echo '<li><a href="' . esc_url( admin_url( 'admin.php?page=' . rawurlencode( (string) $item[2] ) ) ) . '">' . esc_html( wp_strip_all_tags( (string) $item[0] ) ) . '</a></li>';
		}
		echo '</ul></div>';
	}

	/**
	 * The app's `adminScreen()` exports, compiled into schema.php, declared in SpacePress Admin's one
	 * registry (runtime/admin/lib/screens.php) like any PHP screen. Without SpacePress Admin
	 * (`admin: false`) nothing listens for `sp_admin_screens`, and the function is absent.
	 */
	public function registerScreens(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( ! function_exists( 'sp_admin_register_screen' ) ) {
			return;
		}
		foreach ( $this->schema->screens() as $id => $screen ) {
			sp_admin_register_screen( (string) $id, $screen );
		}
	}

	/**
	 * The app's `adminWidget()` and `adminDashboard()` exports, compiled into schema.php.
	 */
	public function registerDashboards(): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( function_exists( 'sp_admin_register_declarative_widget' ) ) {
			foreach ( $this->schema->widgets() as $id => $widget ) {
				sp_admin_register_declarative_widget( (string) $id, $widget );
			}
		}
		if ( function_exists( 'sp_admin_register_dashboard' ) ) {
			foreach ( $this->schema->dashboards() as $id => $dashboard ) {
				sp_admin_register_dashboard( (string) $id, $dashboard );
			}
		}
	}

	// ================================================================ editor hooks (§4.9)

	public function capturePrevious( int $postId ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$collection = $this->collection_of( $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null === $collection || $this->connection()->busy() || $this->unavailable() !== null ) {
			return;
		}
		$post = get_post( $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		// A trashed post is read too: its untrash is an update of a row that exists, never a create.
		$this->before[ $postId ] = $post instanceof \WP_Post && 'auto-draft' !== $post->post_status // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			? ( 'trash' === $post->post_status ? $this->app()->db->editorRowIncludingTrash( $collection, $postId ) : $this->app()->db->editorRow( $collection, $postId ) ) // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			: null;
	}

	/** Run $fn with trashed posts readable ({@see WpPostStore::withTrash()}): a move into the trash re-reads the row. */
	private function withTrash( callable $fn ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, Universal.NamingConventions.NoReservedKeywordParameterNames.fnFound -- Preserve the existing PHP method name. Preserve the existing PHP parameter name.
		$store = $this->app()->db->store();

		return $store instanceof CompositeStore ? $store->posts->withTrash( $fn ) : $fn();
	}

	public function afterEditorSave( int $postId, \WP_Post $post, bool $update, ?\WP_Post $before ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$collection = $this->collection_of( $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null === $collection || isset( $this->promoting[ $postId ] ) || $this->connection()->busy() || $this->unavailable() !== null || in_array( $post->post_status, array( 'auto-draft', 'inherit' ), true ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return;
		}
		$previous = $this->editor_previous( $postId, $before ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		unset( $this->before[ $postId ] ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		// WordPress's trash is not a delete: the row stays and an untrash brings it back. Into or out of
		// the trash, the move is reported as the status change it is for visitors (a published item
		// leaving or entering the published set, as an unpublish or a publish is), and is nothing to
		// them otherwise. Delete hooks and referential actions run only on a permanent delete.
		$trash = 'trash' === $post->post_status || 'trash' === $before?->post_status;
		if ( $trash && ( 'publish' === $before?->post_status ) === ( 'publish' === $post->post_status ) ) {
			return;
		}
		$app = $this->app();
		try {
			$save = fn () => $app->db->transaction( fn () => $app->db->afterEditorSave( $collection, $postId, $previous, WpAuth::current() ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$trash ? $this->withTrash( $save ) : $save();
		} catch ( \Throwable $e ) {
			EditorSave::fail( $e );
		}
	}

	/**
	 * `pre_delete_post` in cron: open the item's own transaction and run its before half (referential
	 * actions, beforeDelete). Refused or thrown: that item rolls back, is logged, and core skips it
	 * (false). Passed: before_delete_post finds the half done and doesn't run it again.
	 */
	private function prepareDelete( mixed $check, mixed $post ): mixed { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		if ( null !== $check || ! $post instanceof \WP_Post || ! wp_doing_cron() ) {
			return $check;
		}
		$collection = $this->collection_of( $post->ID );
		if ( null === $collection || $this->connection()->busy() || $this->unavailable() !== null || ! EditorSave::prepareDelete( $collection, $post->ID ) ) {
			return $check;
		}
		try {
			$this->beforeEditorDelete( $post->ID, $post, true );
		} catch ( \Throwable $e ) {
			EditorSave::abandonDelete();
			$problem = App::problem( $e );
			error_log( sprintf( '[spacepress] %s #%d stays in the trash: %s: %s', $collection, $post->ID, $problem['code'] ?? 'error', $problem['detail'] ?? $e->getMessage() ) );

			return false;
		}

		return $check;
	}

	public function beforeEditorDelete( int $postId, ?\WP_Post $post = null, bool $prepared = false ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		if ( isset( $this->deleting[ $postId ] ) && ! $prepared ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return; // its before half ran at pre_delete_post
		}
		$collection = $this->collection_of( $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null === $collection || $this->connection()->busy() || $this->unavailable() !== null ) {
			return;
		}
		$db = $this->app()->db;
		// A post deleted from the trash is still the row it was: the delete runs its lifecycle here, once.
		$row = $db->editorRowIncludingTrash( $collection, $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null !== $row ) {
			$this->deleting[ $postId ] = array( $collection, $row ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			try {
				$user = WpAuth::current();
				$db->beforeEditorDelete( $collection, $row, null === $user ? null : new Viewer( $user ) );
			} catch ( \Throwable $e ) {
				unset( $this->deleting[ $postId ] ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				if ( $prepared ) {
					throw $e;
				}
				EditorSave::fail( $e );
			}
		}
	}

	public function afterEditorDelete( int $postId, ?\WP_Post $post = null ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		if ( ! isset( $this->deleting[ $postId ] ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return;
		}
		[$collection, $row] = $this->deleting[ $postId ]; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		unset( $this->deleting[ $postId ] ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		try {
			$this->app()->db->afterEditorDelete( $collection, $row, WpAuth::current() );
		} catch ( \Throwable $e ) {
			EditorSave::fail( $e );
		}
	}

	/**
	 * Core publishes a due post without claiming it, so two cron runs can both publish it. Ours is
	 * published here, one request at a time, and only the one that published it goes on to
	 * {@see promoted()}. Core's callback runs next and finds nothing left to do.
	 */
	public function promoting( mixed $post ): void {
		$id   = (int) ( $post instanceof \WP_Post ? $post->ID : $post );
		$core = false !== has_action( 'publish_future_post', 'check_and_publish_future_post' ) || array() !== self::$withheld;
		// Withheld at priority 0 while storage is behind.
		if ( ! $core || $this->unavailable() !== null || $this->collection_of( $id ) === null ) {
			return;
		}
		// A callback of this post's event delivered it again: what the outer delivery decided stands.
		if ( isset( $this->promoting[ $id ] ) ) {
			return;
		}
		if ( isset( self::$withheld[ $id ] ) ) {
			self::withhold_core_publish( $id );
			return;
		}
		$connection = $this->connection();
		try {
			$connection->locked(
				$connection->siteLockName( 'sp:publish:', (string) $id ),
				5,
				function () use ( $id ): void {
					clean_post_cache( $id );
					$due                    = 'future' === get_post_status( $id );
					$this->promoting[ $id ] = true;
					check_and_publish_future_post( $id );
					if ( ! $due || 'publish' !== get_post_status( $id ) ) {
						unset( $this->promoting[ $id ] );
					}
				}
			);
		} catch ( LockBusy ) {
			// The request that holds the lock is publishing it, or stopped before it could.
			unset( $this->promoting[ $id ] );
			self::withhold_core_publish( $id );
			clean_post_cache( $id );
			if ( 'future' === get_post_status( $id ) && ! wp_next_scheduled( 'publish_future_post', array( $id ) ) ) {
				// This delivery used up the post's event. The next one comes after an abandoned lock expires.
				$later = 5 * MINUTE_IN_SECONDS + (int) ini_get( 'max_execution_time' );
				wp_schedule_single_event( time() + $later, 'publish_future_post', array( $id ) );
			}
		}
	}

	/**
	 * Keep core from publishing post $id in the `publish_future_post` event that is running for it. A
	 * callback of that event can deliver another post's event, which core still publishes.
	 */
	private static function withhold_core_publish( int $id ): void {
		if ( array() === self::$withheld ) {
			if ( ! remove_action( 'publish_future_post', 'check_and_publish_future_post' ) ) {
				return;
			}
			add_action( 'publish_future_post', array( self::class, 'publish_unless_withheld' ) );
			add_action( 'publish_future_post', array( self::class, 'end_withholding' ), PHP_INT_MAX );
		}
		self::$withheld[ $id ] = ( self::$withheld[ $id ] ?? 0 ) + 1;
	}

	/** Core's callback, while a post is withheld from it. */
	public static function publish_unless_withheld( mixed $post ): void {
		if ( ! isset( self::$withheld[ (int) ( $post instanceof \WP_Post ? $post->ID : $post ) ] ) ) {
			check_and_publish_future_post( $post );
		}
	}

	/** The event of a withheld post is over: put core's callback back once none is left. */
	public static function end_withholding( mixed $post ): void {
		$id = (int) ( $post instanceof \WP_Post ? $post->ID : $post );
		if ( ( self::$withheld[ $id ] ?? 0 ) > 1 ) {
			--self::$withheld[ $id ];
			return;
		}
		unset( self::$withheld[ $id ] );
		if ( array() === self::$withheld ) {
			remove_action( 'publish_future_post', array( self::class, 'publish_unless_withheld' ) );
			remove_action( 'publish_future_post', array( self::class, 'end_withholding' ), PHP_INT_MAX );
			add_action( 'publish_future_post', 'check_and_publish_future_post' );
		}
	}

	public function promoted( mixed $post ): void {
		$id = (int) ( $post instanceof \WP_Post ? $post->ID : $post );
		if ( false === ( $this->promoting[ $id ] ?? null ) ) {
			return; // Delivered again from its own `onPublish`.
		}
		if ( isset( $this->promoting[ $id ] ) && ( $collection = $this->collection_of( $id ) ) !== null ) { // phpcs:ignore Generic.CodeAnalysis.AssignmentInCondition.Found, Squiz.PHP.DisallowMultipleAssignments.FoundInControlStructure -- Keep the assignment and its test together.
			$this->promoting[ $id ] = false;
			// Promotion runs no write hooks but `onPublish`; watchers still need to see the row appear.
			$db = $this->app()->db;
			$db->current( static fn () => \SpacePress\Realtime\Module::promoted( $collection, array( $id ) ) );
			try {
				$db->transaction( static fn () => $db->current( static fn () => $db->afterPromotion( $collection, $id ) ) );
			} catch ( \Throwable $e ) {
				// A scheduled publish has no request to refuse: core has published the post already.
				error_log( '[spacepress] onPublish failed for ' . $collection . ' #' . $id . ': ' . $e->getMessage() );
			}
		}
		unset( $this->promoting[ $id ] );
	}

	public function revisionsToKeep( int $keep, \WP_Post $post ): int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return isset( $this->promoting[ $post->ID ] ) ? 0 : $keep;
	}

	/** Every revision of a First post, whoever saved it, carries the full row (§4.7). Autosaves keep their own meta. */
	public function snapshotRevision( int $revisionId, int $postId ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		$collection = $this->collection_of( $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null === $collection || wp_is_post_autosave( $revisionId ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return;
		}
		CompositeStore::create( $this->schema, $this->connection() )->posts->snapshotRevision( $collection, $revisionId, $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	/** Core only compares title/content/excerpt; a change to any other First column also earns a revision. */
	public function revisionHasChanged( bool $changed, \WP_Post $latest, \WP_Post $post ): bool { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$collection = $this->collection_of( $post->ID );
		if ( $changed || null === $collection ) {
			return $changed;
		}

		return CompositeStore::create( $this->schema, $this->connection() )->posts->revisionDiffers( $collection, $post->ID, $latest->ID );
	}

	/**
	 * wp-admin knows nothing of SpacePress's generated values: on an editor save, write `default` for meta
	 * columns that have none yet and `onUpdate` on every update, so editor rows decode like API rows.
	 * SCF keeps an unchecked true_false and an emptied list as '', so for those types only a missing
	 * meta row means "no value"; a '' boolean is stored as false, which is what SCF means by it.
	 */
	public function fillEditorDefaults( int $postId, \WP_Post $post, bool $update, ?\WP_Post $before ): void { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		\SpacePress\Js::atInstant( fn () => $this->fill_editor_defaults_at( $postId, $post, $before ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	private function fill_editor_defaults_at( int $postId, \WP_Post $post, ?\WP_Post $before ): void { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$collection = $this->collection_of( $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null === $collection || isset( $this->promoting[ $postId ] ) || $this->connection()->busy() || $this->unavailable() !== null || in_array( $post->post_status, array( 'auto-draft', 'trash', 'inherit' ), true ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			return;
		}
		$created = $this->editor_previous( $postId, $before ) === null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$spec    = $this->schema->collection( $collection );
		$store   = CompositeStore::create( $this->schema, $this->connection() )->posts;
		$values  = array();
		// The signed-in viewer, resolved on first use (a suspended account throws there).
		$resolved = false;
		$viewer   = null;
		$viewerOf = static function () use ( &$resolved, &$viewer ): ?Viewer { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Matches the file's camelCase locals.
			if ( ! $resolved ) {
				$viewer   = get_current_user_id() === 0 ? null : CoreAccess::requireViewer();
				$resolved = true;
			}

			return $viewer;
		};
		foreach ( $spec['columns'] as $col => $def ) {
			$col = (string) $col;
			if ( ! $store->isMeta( $spec, $col ) ) {
				continue;
			}
			$generation = ! $created && isset( $def['onUpdate'] ) ? $def['onUpdate'] : ( $def['default'] ?? null );
			if ( null !== $generation ) {
				try {
					$this->db()->requireGeneratedVisibility( $collection, array( $col => $generation ), $viewerOf() ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Matches the file's camelCase locals.
				} catch ( HttpError $e ) {
					EditorSave::fail( $e );
				}
			}
			$key    = $spec['wp']['metaPrefix'] . $col;
			$exists = metadata_exists( 'post', $postId, $key ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$raw    = $exists ? get_post_meta( $postId, $key, true ) : null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$empty  = ! $exists || ( ! in_array( $def['type'], array( 'boolean', 'select', 'mediaList' ), true ) && in_array( $raw, array( '', false ), true ) );
			if ( ! $created && isset( $def['onUpdate'] ) ) {
				$values[ $col ] = self::generated( $def, Schema::generate( $def['onUpdate'], $def ), $col );
			} elseif ( isset( $def['default'] ) && $empty ) {
				$values[ $col ] = self::generated( $def, Schema::generate( $def['default'], $def ), $col );
			} elseif ( 'boolean' === $def['type'] && '' === $raw ) {
				$values[ $col ] = Schema::store( $def, false );
			}
		}
		$this->filled[ $postId ] = array_map( 'strval', array_keys( $values ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( array() !== $values ) {
			try {
				$viewer = $viewerOf(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Matches the file's camelCase locals.
				$this->db()->requireUniqueVisibility( $collection, $values, $viewer );
				$this->db()->validateWriteReferences( $collection, $values, $viewer );
				$store->update( $collection, $postId, $values ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			} catch ( HttpError | DbError $e ) {
				EditorSave::fail( $e );
			}
		}
	}

	/** @return list<string> columns this request's editor save of $postId generated (trusted, not input) */
	public function editorFilled( int $postId ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid, WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP method name. Preserve the existing PHP variable name.
		return $this->filled[ $postId ] ?? array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	/**
	 * A generated default/onUpdate value in storage form, through the same codec as API writes (a
	 * bare-date timestamp default becomes full ISO). The post is already saved when this runs, so a
	 * value the codec refuses is stored raw as before rather than turning the editor save into a 500.
	 */
	private static function generated( array $def, mixed $v, string $col ): int|float|string|null {
		try {
			return Schema::encode( $def, $v, $col, HttpError::seg( $col ) );
		} catch ( HttpError ) {
			return Schema::store( $def, $v );
		}
	}

	/** The row captured before this editor save, or null when the save created the post. */
	private function editor_previous( int $postId, ?\WP_Post $before ): ?array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		return null === $before || 'auto-draft' === $before->post_status ? null : ( $this->before[ $postId ] ?? null ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	/** @return array<string, array> post-backed collections */
	private function post_backed(): array {
		return array_filter( $this->schema->collections(), CompositeStore::postBackedSpec( ... ) );
	}

	private function collection_of( int $postId ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		return $this->collection_for_type( (string) get_post_type( $postId ) ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
	}

	/** 1:1 shadow index coordinator for post-backed collections. */
	public function post_meta_shadow(): PostMetaShadow {
		return $this->shadow ??= new PostMetaShadow( $this->connection(), $this->schema );
	}

	/**
	 * Wrap direct `add_post_meta()` calls outside an open transaction when writing a shadowed column
	 * so a shadow SQL `UNIQUE` violation rolls back both `wp_postmeta` and its cache atomically, and
	 * refuse writes to shadowed columns while storage is unavailable.
	 */
	public function wrap_direct_add_meta( mixed $check, mixed $object_id, mixed $meta_key, mixed $meta_value, mixed $unique ): mixed {
		return $this->wrap_shadow_meta_write( $check, $object_id, $meta_key, static fn ( int $post_id ): mixed => add_metadata( 'post', $post_id, wp_slash( $meta_key ), wp_slash( $meta_value ), (bool) $unique ) );
	}

	/**
	 * Wrap direct `update_post_meta()` calls outside an open transaction when writing a shadowed column
	 * so a shadow SQL `UNIQUE` violation rolls back both `wp_postmeta` and its cache atomically, and
	 * refuse writes to shadowed columns while storage is unavailable.
	 */
	public function wrap_direct_update_meta( mixed $check, mixed $object_id, mixed $meta_key, mixed $meta_value, mixed $prev_value ): mixed {
		return $this->wrap_shadow_meta_write( $check, $object_id, $meta_key, static fn ( int $post_id ): mixed => update_metadata( 'post', $post_id, wp_slash( $meta_key ), wp_slash( $meta_value ), $prev_value ) );
	}

	/**
	 * The shared guard of the two wrappers above: run `$write` (given the post id) in its own
	 * transaction when it writes a shadowed column outside one, refuse it while storage is behind.
	 *
	 * @param callable(int): mixed $write
	 */
	private function wrap_shadow_meta_write( mixed $check, mixed $object_id, mixed $meta_key, callable $write ): mixed {
		if ( null !== $check || $this->wrapping_shadow_meta || ! is_string( $meta_key ) ) {
			return $check;
		}
		$conn = $this->connection();
		if ( $conn->busy() ) {
			return $check;
		}
		$post_id    = (int) $object_id;
		$collection = $this->collection_of( $post_id );
		if ( null === $collection || ! $this->post_meta_shadow()->owns_meta_key( $collection, $meta_key ) ) {
			return $check;
		}
		if ( null !== $this->unavailable() ) {
			return false;
		}
		if ( $conn->inTransaction() ) {
			return $check;
		}
		$conn->watchPostWrites();
		$this->wrapping_shadow_meta = true;
		try {
			return $conn->transaction(
				static function () use ( $conn, $post_id, $write ): mixed {
					$conn->touchPost( $post_id );

					return $write( $post_id );
				}
			);
		} finally {
			$this->wrapping_shadow_meta = false;
		}
	}

	/**
	 * Wrap direct `update_metadata_by_mid('post', ...)` calls so postmeta updates and shadow
	 * synchronization share one transaction boundary, key renames resync both original and target
	 * keys, and shadowed mutations are refused while storage is unavailable.
	 */
	public function wrap_direct_update_meta_by_mid( mixed $check, mixed $meta_id, mixed $meta_value, mixed $meta_key ): mixed {
		$mid = is_numeric( $meta_id ) ? (int) $meta_id : 0;
		if ( null !== $check || $mid <= 0 || $this->wrapping_shadow_meta_mid === $mid ) {
			return $check;
		}
		$conn = $this->connection();
		if ( $conn->busy() ) {
			return $check;
		}
		$meta = get_metadata_by_mid( 'post', $mid );
		if ( ! is_object( $meta ) ) {
			return $check;
		}
		$post_id      = (int) ( $meta->post_id ?? 0 );
		$original_key = is_string( $meta->meta_key ?? null ) ? $meta->meta_key : '';
		$target_key   = false === $meta_key ? $original_key : ( is_string( $meta_key ) ? $meta_key : null );
		if ( $post_id <= 0 || '' === $original_key || null === $target_key ) {
			return $check;
		}
		$collection = $this->collection_of( $post_id );
		if ( null === $collection ) {
			return $check;
		}
		$shadow         = $this->post_meta_shadow();
		$original_owned = $shadow->owns_meta_key( $collection, $original_key );
		$target_owned   = $target_key === $original_key ? $original_owned : $shadow->owns_meta_key( $collection, $target_key );
		if ( ! $original_owned && ! $target_owned ) {
			return $check;
		}
		if ( null !== $this->unavailable() ) {
			return false;
		}
		if ( $original_owned && $target_key !== $original_key ) {
			$this->pending_mid_renames[ $mid ] = array(
				'post_id'      => $post_id,
				'original_key' => $original_key,
				'target_key'   => $target_key,
			);
		} else {
			unset( $this->pending_mid_renames[ $mid ] );
		}
		if ( $conn->inTransaction() ) {
			return $check;
		}
		$conn->watchPostWrites();
		$prev_mid                       = $this->wrapping_shadow_meta_mid;
		$this->wrapping_shadow_meta_mid = $mid;
		try {
			return $conn->transaction(
				static function () use ( $conn, $post_id, $mid, $meta_value, $meta_key ): bool {
					$conn->touchPost( $post_id );

					return update_metadata_by_mid( 'post', $mid, $meta_value, $meta_key );
				}
			);
		} finally {
			unset( $this->pending_mid_renames[ $mid ] );
			$this->wrapping_shadow_meta_mid = $prev_mid;
		}
	}

	/**
	 * Refuse direct `delete_post_meta()` / `delete_post_meta_by_key()` on shadowed columns while
	 * storage is unavailable so ready shadow collections cannot diverge from `wp_postmeta`.
	 */
	public function refuse_unavailable_delete_meta( mixed $check, mixed $object_id, mixed $meta_key, mixed $meta_value, mixed $delete_all ): mixed {
		if ( null !== $check || $this->connection()->busy() || null === $this->unavailable() || ! is_string( $meta_key ) ) {
			return $check;
		}
		$shadow = $this->post_meta_shadow();
		if ( (bool) $delete_all ) {
			return $shadow->has_any_shadow_owner( $meta_key ) ? false : $check;
		}
		$collection = $this->collection_of( (int) $object_id );
		if ( null !== $collection && $shadow->owns_meta_key( $collection, $meta_key ) ) {
			return false;
		}

		return $check;
	}

	/**
	 * Refuse direct `delete_metadata_by_mid('post', ...)` on shadowed columns while storage is
	 * unavailable so ready shadow collections cannot diverge from `wp_postmeta`.
	 */
	public function refuse_unavailable_delete_meta_by_mid( mixed $check, mixed $meta_id ): mixed {
		if ( null !== $check || $this->connection()->busy() || null === $this->unavailable() ) {
			return $check;
		}
		$mid = is_numeric( $meta_id ) ? (int) $meta_id : 0;
		if ( $mid <= 0 ) {
			return $check;
		}
		$meta = get_metadata_by_mid( 'post', $mid );
		if ( ! is_object( $meta ) || ! is_string( $meta->meta_key ?? null ) ) {
			return $check;
		}
		$post_id    = (int) ( $meta->post_id ?? 0 );
		$collection = $post_id > 0 ? $this->collection_of( $post_id ) : null;
		if ( null !== $collection && $this->post_meta_shadow()->owns_meta_key( $collection, $meta->meta_key ) ) {
			return false;
		}

		return $check;
	}

	/**
	 * Capture affected post IDs before bulk metadata deletion (`delete_post_meta_by_key()`), where
	 * WordPress fires `delete_post_meta` / `deleted_post_meta` with `$object_id === 0`.
	 */
	public function capture_bulk_shadow_meta_delete( mixed $meta_ids, mixed $object_id, mixed $meta_key, mixed $meta_value = null ): void {
		if ( 0 !== (int) $object_id || ! is_array( $meta_ids ) || array() === $meta_ids || ! is_string( $meta_key ) ) {
			return;
		}
		if ( $this->connection()->busy() || null !== $this->unavailable() ) {
			return;
		}
		if ( ! $this->post_meta_shadow()->has_any_shadow_owner( $meta_key ) ) {
			return;
		}
		$ids = array_values( array_unique( array_filter( array_map( 'intval', $meta_ids ), static fn ( int $id ): bool => $id > 0 ) ) );
		if ( array() === $ids ) {
			return;
		}
		$placeholders = implode( ', ', array_fill( 0, count( $ids ), '?' ) );
		$postmeta_tbl = Connection::quoteIdent( $this->connection()->wpdb()->postmeta );
		$rows         = $this->connection()->run_on_primary(
			"SELECT DISTINCT post_id FROM $postmeta_tbl WHERE meta_id IN ($placeholders)",
			$ids,
			$this->connection()->wpdb()->postmeta
		);
		$post_ids     = array_values( array_unique( array_filter( array_map( static fn ( array $r ): int => (int) ( $r['post_id'] ?? 0 ), $rows ), static fn ( int $id ): bool => $id > 0 ) ) );
		if ( array() !== $post_ids ) {
			$this->pending_bulk_meta_deletes[ self::bulk_meta_token( $ids, $meta_key ) ] = $post_ids;
		}
	}

	/** @param list<int> $meta_ids */
	private static function bulk_meta_token( array $meta_ids, string $meta_key ): string {
		sort( $meta_ids, SORT_NUMERIC );

		return $meta_key . "\0" . implode( ',', $meta_ids );
	}

	/** Write-through sync for `added_post_meta`, `updated_post_meta`, and `deleted_post_meta`. */
	public function sync_shadow_meta( mixed $meta_id, mixed $object_id, mixed $meta_key, mixed $meta_value = null ): void {
		if ( $this->connection()->busy() || null !== $this->unavailable() || ! is_string( $meta_key ) ) {
			return;
		}
		$post_id = (int) $object_id;
		if ( 0 === $post_id && is_array( $meta_id ) ) {
			$ids   = array_values( array_unique( array_filter( array_map( 'intval', $meta_id ), static fn ( int $id ): bool => $id > 0 ) ) );
			$token = self::bulk_meta_token( $ids, $meta_key );
			$pids  = $this->pending_bulk_meta_deletes[ $token ] ?? array();
			unset( $this->pending_bulk_meta_deletes[ $token ] );
			foreach ( $pids as $pid ) {
				$collection = $this->collection_of( $pid );
				if ( null !== $collection ) {
					$this->post_meta_shadow()->sync_meta_key( $collection, $pid, $meta_key );
				}
			}

			return;
		}
		$mid          = doing_action( 'updated_post_meta' ) && is_numeric( $meta_id ) ? (int) $meta_id : 0;
		$renamed_from = null;
		if ( $mid > 0 && isset( $this->pending_mid_renames[ $mid ] ) ) {
			$pending = $this->pending_mid_renames[ $mid ];
			unset( $this->pending_mid_renames[ $mid ] );
			if ( $pending['post_id'] === $post_id && $pending['target_key'] === $meta_key && $pending['original_key'] !== $meta_key ) {
				$renamed_from = $pending['original_key'];
			}
		}
		$collection = $this->collection_of( $post_id );
		if ( null === $collection ) {
			return;
		}
		try {
			$shadow = $this->post_meta_shadow();
			$shadow->sync_meta_key( $collection, $post_id, $meta_key );
			if ( null !== $renamed_from ) {
				$shadow->sync_meta_key( $collection, $post_id, $renamed_from );
			}
		} catch ( HttpError | DbError $e ) {
			EditorSave::fail( $e ); // rethrows when no editor save is open
		}
	}

	/** Write-through sync on `wp_after_insert_post` (ensures shadow row + `_live` status match `wp_posts`). */
	public function sync_shadow_post( int $post_id, \WP_Post $post, bool $update = false, ?\WP_Post $before = null ): void {
		if ( $this->connection()->busy() || null !== $this->unavailable() ) {
			return;
		}
		$collection      = $this->collection_for_type( (string) $post->post_type );
		$prev_collection = null !== $before ? $this->collection_for_type( (string) $before->post_type ) : null;
		if ( null !== $prev_collection && $prev_collection !== $collection ) {
			$this->post_meta_shadow()->delete_row( $prev_collection, $post_id );
		}
		if ( null === $collection ) {
			return;
		}
		if ( in_array( $post->post_status, array( 'auto-draft', 'inherit' ), true ) ) {
			if ( null !== $before && ! in_array( $before->post_status, array( 'auto-draft', 'inherit' ), true ) ) {
				$this->post_meta_shadow()->set_live( $collection, $post_id, false );
			}

			return;
		}
		try {
			$this->post_meta_shadow()->sync_post( $collection, $post_id );
		} catch ( HttpError | DbError $e ) {
			EditorSave::fail( $e ); // rethrows when no editor save is open
		}
	}

	/** Resolve the SpacePress post-backed collection name for a WordPress `post_type`, or null. */
	private function collection_for_type( string $type ): ?string {
		return CoreAccess::collectionIn( $this->schema, $type );
	}

	/** Remove `{prefix}sp__meta_<kind>` row when a post is permanently deleted (`delete_post`). */
	public function delete_shadow_post( int $post_id ): void {
		if ( $this->connection()->busy() || null !== $this->unavailable() ) {
			return;
		}
		$collection = $this->collection_of( $post_id );
		if ( null === $collection ) {
			return;
		}
		$this->post_meta_shadow()->delete_row( $collection, $post_id );
	}

	/** Db for code that runs outside a First request (WP-CLI helpers, tests). */
	public function db(): Db {
		return $this->app()->db;
	}
}
