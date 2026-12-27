<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\Access;
use SpacePress\Html;
use SpacePress\HttpError;
use SpacePress\JsObject;
use SpacePress\Render\Halt;
use SpacePress\Seam;
use SpacePress\Sync\Markdown;

/**
 * `page.md` routes under `sp/app/`: content-owned pages (docs/spec/rendering.md §2,
 * docs/decisions/2026-11-13-content-pages.md). Each one is a real WordPress Page.
 *
 * The file is the Page's first version. The first request after a build stores each new file
 * version once: the Markdown becomes block markup, the front matter the title, excerpt and status.
 * After that the Page belongs to the site, and an editor changes it in wp-admin like any other.
 *
 * - A file version is applied once. A later version of the file replaces the Page only while
 *   nobody has edited the Page since the last one was stored; an edited (or trashed) Page keeps
 *   the site's version, except that a file which newly makes the page non-public unpublishes it.
 * - A managed build that goes live again takes its Pages back ({@see restore()}): first who may read
 *   them, then their text. The site's own edits stay, but a Page that this build keeps from visitors
 *   is closed again, and one that came with a later build is held private.
 * - A layout can keep signed-out visitors from a page in code, by redirecting them or leaving the
 *   page out. Its Page is then held private, since WordPress's REST API and search run no layout,
 *   and published again once the layouts show it. Only a Page held here is ever published again. A
 *   Page with a password is never held: WordPress drops the password of a private one.
 * - Nothing is ever deleted here: removing `page.md` leaves its Page as an ordinary WordPress Page.
 * - The route owns the URL. The Page's permalink is the route's path, whatever its slug or parent,
 *   and WordPress's own address for it redirects there.
 *
 * The app router serves the route like any other page. Its component is html() and its
 * `metadata` is metadata(), so layouts, guards, the cache policy and the Markdown twin apply
 * unchanged. Who sees what: a published Page, anyone; a Page under a layout `guard` (stored
 * private) or held private for its layouts, whoever those let in; anything else (a draft, a Page an editor made private or
 * scheduled), only a viewer WordPress lets read it. A password set in wp-admin locks the body
 * for everyone but its editors: an app page is cached for all visitors, so it never shows an
 * unlocked body to one of them.
 */
final class ContentPages {

	/** The Page's route id, so the Page can be found again if the option below is lost. */
	public const META = '_sp_route';
	/** On a Page held private for its layouts: written with the status, so neither is ever without the other. */
	private const HELD = '_sp_held';
	/** The source a deliberate revision restore returned to, even if it matches the seed. */
	private const RESTORED = '_sp_restored_page_base';
	/** File versions and build tables remembered, the last one stored at the end; '' when {@see close()} came after it. On a site that installs on requests, two live builds then never undo each other. */
	private const HISTORY = 8;
	/** Builds whose age is remembered: which of two came first, however often each went live again. */
	private const AGES = 64;

	private static ?self $instance = null;
	/** Whether the write under way is this class's own, so {@see released()} leaves it alone. */
	private static bool $saving = false;
	/** @var array<int, array<int, string>> blog id => post id => route id, for this build's routes */
	private array $byPost = array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.PropertyNotSnakeCase -- Preserve the existing PHP property name.
	/** {@see build()}: the pages are fixed for the instance. */
	private ?string $build = null;

	/** @param array<string, array{path: string, slug: string, title: string, description: ?string, status: string, digest: string, file?: string, sourceHash?: string, guarded?: bool, fixed?: array}> $pages */
	private function __construct( private readonly Plugin $plugin, private readonly array $pages ) {
	}

	public static function register( Plugin $plugin ): void {
		$pages = $plugin->schema->app()['content'] ?? array();
		if ( array() === $pages || null !== self::$instance ) {
			return;
		}
		$self = self::$instance = new self( $plugin, $pages ); // phpcs:ignore Squiz.PHP.DisallowMultipleAssignments.Found -- Keep the assignment and its test together.
		// After the seed content (21), which a layout can read: storing a page runs its layouts. A
		// managed build stores them from initialize ({@see install()}): booting it writes nothing.
		if ( Runtime::installs() ) {
			add_action( 'init', array( $self, 'store' ), 22 );
		}
		add_action( 'transition_post_status', array( $self, 'released' ), 10, 3 );
		add_action( 'wp_after_insert_post', array( $self, 'published' ), 10, 4 );
		// A client may have pulled a later edit. Returning to the seed must reach it too.
		add_action(
			'wp_restore_post_revision',
			static function ( int $id ) use ( $self ): void {
				$route = $self->routeOf( $id );
				if ( null === $route ) {
					return;
				}
				$entry = $self->state()['pages'][ $route ] ?? null;
				$post  = get_post( $id );
				if ( isset( $entry['sourceHash'] ) && $post instanceof \WP_Post && self::fingerprint( $post, self::held( $post ) ) === $entry['stored'] ) {
					update_post_meta( $id, self::RESTORED, $entry['sourceHash'] );
				}
			},
			20
		);
		// Preserve the original before the first edit. Core ignores autosaves when
		// comparing with the latest revision and skips an unchanged document.
		add_action(
			'pre_post_update',
			static function ( int $id, array $data ) use ( $self ): void {
				if ( 'page' === $data['post_type'] && null !== $self->routeOf( $id ) ) {
					wp_save_post_revision( $id );
				}
			},
			10,
			2
		);
		add_filter( 'page_link', array( $self, 'link' ), 10, 2 );
		add_action( 'template_redirect', array( $self, 'canonical' ), 0 );
		// The route renders the twin; the stored Page is listed once, under the app's pages.
		add_filter( 'sp_markdown_twin', static fn ( bool $has, \WP_Post $post ): bool => $has && $self->routeOf( $post->ID ) === null, 10, 2 );
	}

	private function option(): string {
		return 'sp_' . $this->plugin->schema->name() . '_content';
	}

	/** @return array{builds: list<string>, ages?: array<string, int>, pages: array<string, array{post: int, applied: list<string>, stored: string, sourceHash?: ?string, status?: string, closed?: string, from?: int}>} */
	private function state( bool $fresh = false ): array {
		if ( $fresh ) {
			wp_cache_delete( $this->option(), 'options' );
			wp_cache_delete( 'alloptions', 'options' );
		}
		$state = get_option( $this->option() );

		return ( is_array( $state ) ? $state : array() ) + array(
			'builds' => array(),
			'pages'  => array(),
		);
	}

	/**
	 * Whether the layouts keep signed-out visitors from a page. One that fails says nothing about who
	 * may read, so the page stays as it was: `$was_private`.
	 */
	private function holds( array $page, bool $was_private ): bool {
		// The proxy decides for each visitor, and WordPress shows a public Page to all of them.
		$address = Address::of( $page['path'] );
		return RequestRules::proxied( $this->plugin->schema, $address ) || ( AppRouter::instance()?->withheld( $address, null ) ?? $was_private );
	}

	/**
	 * Whether a stored Page's layouts now answer otherwise: true to hold it private, false to publish
	 * it again, null to leave it. `$was_private`: whether it was private before the write under way.
	 */
	private function turned( array $page, ?array $entry, ?bool $was_private = null ): ?bool {
		$post = null === $entry ? null : get_post( $entry['post'] );
		if ( ! $post instanceof \WP_Post ) {
			return null;
		}
		// The file's guard made it private, and an editor may publish it all the same. Unless the last
		// version stored had no guard: this build is an earlier one, back again.
		if ( 'private' === $page['status'] && 'publish' !== ( $entry['status'] ?? null ) ) {
			return null;
		}
		$held = self::held( $post );
		if ( ! $held && ( 'publish' !== $post->post_status || '' !== $post->post_password ) ) {
			return null;
		}
		$hold = $this->holds( $page, $was_private ?? $held );
		return $hold === $held ? null : $hold;
	}

	/**
	 * The stored Pages whose layouts now answer otherwise: route => whether to hold it private.
	 *
	 * @return array<string, bool>
	 */
	private function moved( array $state ): array {
		// Inspecting a build runs none of the app's own code.
		if ( Runtime::inspecting() ) {
			return array();
		}
		_prime_post_caches( array_column( array_intersect_key( $state['pages'], $this->pages ), 'post' ), false );
		$moved = array();
		foreach ( $this->pages as $route => $page ) {
			$hold = $this->turned( $page, $state['pages'][ $route ] ?? null );
			if ( null !== $hold ) {
				$moved[ $route ] = $hold;
			}
		}
		return $moved;
	}

	/** Whether SpacePress keeps this Page private for its layouts, rather than an editor or the file. */
	private static function held( ?\WP_Post $post ): bool {
		return 'private' === $post?->post_status && '1' === get_post_meta( $post->ID, self::HELD, true );
	}

	/**
	 * Holds a stored Page private for its layouts, or publishes it again, unless someone changed it
	 * since that was decided: an editor's own status stands. Its content stays as it is.
	 */
	private function hold( array $page, array $entry, bool $hold, ?bool $was_private = null ): void {
		$db = $this->plugin->connection();
		$db->transaction(
			function () use ( $db, $page, $entry, $hold, $was_private ): void {
				$this->lock( $entry['post'] );
				if ( $this->turned( $page, $entry, $was_private ) !== $hold ) {
					return;
				}
				if ( $hold ) {
					update_post_meta( $entry['post'], self::HELD, '1' );
				}
				self::save(
					array(
						'ID'          => $entry['post'],
						'post_status' => $hold ? 'private' : 'publish',
					)
				);
				if ( ! $hold ) {
					delete_post_meta( $entry['post'], self::HELD );
				}
			}
		);
	}

	/** The Page as it is now, which nobody else can change until the transaction under way ends. */
	private function lock( int $id ): ?\WP_Post {
		$db = $this->plugin->connection();
		$db->run( "SELECT `ID` FROM `{$db->wpdb()->posts}` WHERE `ID` = ?" . ( $db->sqlite() ? '' : ' FOR UPDATE' ), array( $id ) );
		clean_post_cache( $id );
		// A request that read the Page before the commit may have cached what it was.
		$db->afterCommit( static fn () => clean_post_cache( $id ) );
		return get_post( $id );
	}

	/** wp_after_insert_post: a Page an editor or the schedule publishes is held at once if its layouts hide it. */
	public function published( int $id, \WP_Post $post, bool $update, ?\WP_Post $before ): void {
		if ( self::$saving || 'publish' !== $post->post_status || Runtime::inspecting() ) {
			return;
		}
		$route = $this->routeOf( $id );
		if ( null === $route ) {
			return;
		}
		AppRouter::instance()?->layouts_changed();
		$entry = $this->state( true )['pages'][ $route ] ?? null;
		$was   = 'publish' !== $before?->post_status;
		if ( true === $this->turned( $this->pages[ $route ], $entry, $was ) ) {
			$this->hold( $this->pages[ $route ], $entry, true, $was );
		}
	}

	/** transition_post_status: a status someone else sets is theirs, so the Page is no longer held. */
	public function released( string $to, string $from, \WP_Post $post ): void {
		if ( ! self::$saving && $to !== $from && 'page' === $post->post_type ) {
			delete_post_meta( $post->ID, self::HELD );
		}
	}

	/**
	 * Whether the site already has this file version or build. A managed build stores its own only when it
	 * goes live, so an earlier one is stored again. Elsewhere two builds can serve at once: once is enough.
	 *
	 * @param list<string> $stored
	 */
	private static function has( array $stored, string $digest ): bool {
		return Runtime::managed() ? end( $stored ) === $digest : in_array( $digest, $stored, true );
	}

	/** @param list<string> $stored */
	private static function remember( array $stored, string $digest ): array {
		return array_slice( array( ...array_diff( $stored, array( $digest ) ), $digest ), -self::HISTORY );
	}

	/** Whether the site changed the Page since its last file version. Going back would also drop a password. */
	private static function edited( ?\WP_Post $post, bool $held, array $entry, bool $back ): bool {
		return ! $post instanceof \WP_Post || self::fingerprint( $post, $held ) !== $entry['stored'] || ( $back && '' !== $post->post_password );
	}

	/** Whether an edited Page is closed only because a later file version closed it, and this earlier one shows it. */
	private static function reopens( ?\WP_Post $post, array $page, array $entry, bool $back ): bool {
		return $back && 'publish' === $page['status'] && $post instanceof \WP_Post && isset( $entry['closed'] ) && self::fingerprint( $post, false ) === $entry['closed'];
	}

	/** This build's pages, those that visitors may not read first. */
	private function closed_first(): array {
		$closed = array_filter( $this->pages, static fn ( array $page ): bool => 'publish' !== $page['status'] );
		return $closed + $this->pages;
	}

	/**
	 * The public Pages of a later build that this one doesn't have, when it goes live again. One that the
	 * site edited stays, and so does one whose file was gone before this build.
	 *
	 * @return array<string, array{post: int}>
	 */
	private function later( array $state ): array {
		$mine = $state['ages'][ $this->build() ] ?? null;
		if ( ! Runtime::managed() || null === $mine || self::has( $state['builds'], $this->build() ) ) {
			return array();
		}
		return array_filter(
			array_diff_key( $state['pages'], $this->pages ),
			static function ( array $entry ) use ( $mine ): bool {
				$post = get_post( $entry['post'] );
				return ( $entry['from'] ?? 0 ) > $mine && 'publish' === $post?->post_status && ! self::edited( $post, false, $entry, true );
			}
		);
	}

	private function build(): string {
		return $this->build ??= substr( hash( 'sha256', (string) wp_json_encode( $this->pages ) ), 0, 16 );
	}

	/** Stores this build's file versions now, for a managed build's initialize; nothing without content pages. */
	public static function install(): void {
		self::$instance?->store();
	}

	/**
	 * For a build that goes live again: with `$close` only takes from visitors what it keeps from them,
	 * which the live build can bear; else stores its pages. Returns the steps still to do; one with
	 * `closes` leaves a Page public that this build keeps from visitors.
	 */
	public static function restore( bool $close ): array {
		if ( ! $close ) {
			self::install();
			return self::plan();
		}
		$closes = static fn (): array => array_values( array_filter( self::plan(), static fn ( array $step ): bool => isset( $step['closes'] ) ) );
		$self   = self::$instance;
		if ( null !== $self && array() !== $closes() ) {
			Migrator::upgrade( $self->plugin->connection(), $self->option(), static fn (): bool => array() === $closes(), static fn () => $self->close() );
		}
		return $closes();
	}

	/** Closes what this build keeps from visitors, and nothing else. Whichever build is stored next then stores its pages again. */
	private function close(): void {
		$state = $this->state( true );
		foreach ( $this->later( $state ) as $entry ) {
			$this->withdraw( $entry );
		}
		$state['builds'] = self::remember( $state['builds'], '' );
		foreach ( $this->pages as $route => $page ) {
			$entry = $state['pages'][ $route ] ?? null;
			$post  = null !== $entry ? get_post( $entry['post'] ) : $this->lost( $route );
			if ( ! $post instanceof \WP_Post || self::has( $entry['applied'] ?? array(), $page['digest'] ) ) {
				continue;
			}
			$held = self::held( $post );
			$was  = $entry['status'] ?? 'publish';
			if ( ! self::hides( $post, $was, $page['status'], $held ) ) {
				continue;
			}
			$edited = null === $entry || self::edited( $post, $held, $entry, true );
			$closed = $this->hide( $post, $was, $page['status'], $held );
			if ( null !== $entry ) {
				$entry['applied']         = self::remember( $entry['applied'], '' );
				$state['pages'][ $route ] = ( $edited ? $closed : array( 'stored' => self::fingerprint( get_post( $post->ID ), false ) ) ) + $entry;
			}
			$this->keep( $state );
		}
		$this->keep( $state );
		AppRouter::instance()?->layouts_changed();
		foreach ( array_filter( $this->moved( $state ) ) as $route => $hold ) {
			$this->hold( $this->pages[ $route ], $state['pages'][ $route ], $hold );
		}
	}

	/** A managed build seeds its content after {@see install()}: a layout can answer by what it holds. */
	public static function seeded(): void {
		AppRouter::instance()?->layouts_changed();
		$problem = self::$instance?->store();
		if ( null !== $problem ) {
			// The seed's receipt would say everything is done: its pending entry has to stay.
			throw new \RuntimeException( 'The seed is stored, but not the status of its pages: ' . $problem ); // phpcs:ignore WordPress.Security.EscapeOutput.ExceptionNotEscaped -- Logged, not printed.
		}
	}

	/**
	 * What {@see install()} would write, read without writing: one step per Page it would create,
	 * change, adopt or hide, as {@see apply()} decides them. Empty when this build's versions are
	 * stored. A file this build hasn't stored yet that changes no Page (the site edited it) records
	 * only the history option, which is not a step.
	 *
	 * @return list<array{kind: string, id: string, state: string}>
	 */
	public static function plan(): array {
		$self = self::$instance;
		if ( null === $self ) {
			return array();
		}
		$state = $self->state( true );
		$steps = array();
		foreach ( $self->moved( $state ) as $route => $hold ) {
			$steps[] = Runtime::step( $hold ? 'page.hide' : 'page.show', 'layouts:' . $route, array( 'post' => $state['pages'][ $route ]['post'] ) + ( $hold ? array( 'closes' => true ) : array() ) );
		}
		if ( self::has( $state['builds'], $self->build() ) ) {
			return $steps;
		}
		foreach ( $self->later( $state ) as $route => $entry ) {
			$steps[] = Runtime::step( 'page.hide', 'content:' . $route, array( 'post' => $entry['post'] ) + array( 'closes' => true ) );
		}
		foreach ( $self->closed_first() as $route => $page ) {
			$entry   = $state['pages'][ $route ] ?? null;
			$applied = $entry['applied'] ?? array();
			if ( self::has( $applied, $page['digest'] ) ) {
				continue;
			}
			$back  = in_array( $page['digest'], $applied, true );
			$was   = $entry['status'] ?? 'publish';
			$post  = null !== $entry ? get_post( $entry['post'] ) : $self->lost( $route );
			$held  = self::held( $post );
			$hides = $post instanceof \WP_Post && self::hides( $post, $was, $page['status'], $held );
			$more  = $hides ? array( 'closes' => true ) : array();
			if ( null === $entry && $post instanceof \WP_Post ) {
				$steps[] = Runtime::step( $hides ? 'page.adopt-hide' : 'page.adopt', 'content:' . $route, array( 'post' => $post->ID ) + $more );
			} elseif ( null !== $entry && self::edited( $post, $held, $entry, $back ) ) {
				if ( $hides ) {
					$steps[] = Runtime::step( 'page.hide', 'content:' . $route, array( 'post' => $post->ID ) + $more );
				} elseif ( self::reopens( $post, $page, $entry, $back ) ) {
					$steps[] = Runtime::step( 'page.show', 'content:' . $route, array( 'post' => $post->ID ) );
				}
			} else {
				$steps[] = $post instanceof \WP_Post ? Runtime::step( 'page.update', 'content:' . $route, array( 'post' => $post->ID ) + $more ) : Runtime::step( 'page.create', 'content:' . $route );
			}
		}

		return $steps;
	}

	private function current( array $state ): bool {
		return self::has( $state['builds'], $this->build() ) && array() === $this->moved( $state );
	}

	/** init: stores this build's file versions, once, whichever request comes first. Returns what failed. */
	public function store(): ?string {
		if ( $this->plugin->unavailable() !== null || $this->current( $this->state() ) ) {
			return null;
		}
		$problem = Migrator::upgrade(
			$this->plugin->connection(),
			$this->option(),
			fn (): bool => $this->current( $this->state( true ) ),
			fn () => $this->apply(),
		);
		unset( $this->byPost[ get_current_blog_id() ] ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
		return $problem;
	}

	private function apply(): void {
		$bodies = require $this->plugin->dir . '/sp/app/content.php';
		$state  = $this->state( true );
		// Who may read a page comes before any text: a failure further on leaves nothing open that this build closes.
		foreach ( $this->later( $state ) as $entry ) {
			$this->withdraw( $entry );
		}
		$ages          = $state['ages'] ?? array();
		$age           = $ages[ $this->build() ] ??= 1 + max( array( 0, ...array_values( $ages ) ) );
		$state['ages'] = array_slice( $ages, -self::AGES, null, true );
		foreach ( $this->closed_first() as $route => $page ) {
			$entry   = $state['pages'][ $route ] ?? null;
			$applied = $entry['applied'] ?? array();
			if ( self::has( $applied, $page['digest'] ) ) {
				// Pre-sync builds recorded only the page digest. An unchanged latest digest
				// identifies its source, even if an editor has since changed the stored Page.
				if ( isset( $page['sourceHash'] ) && end( $applied ) === $page['digest'] ) {
					$state['pages'][ $route ]['sourceHash'] = $page['sourceHash'];
					$post                                   = get_post( $entry['post'] );
					$held                                   = self::held( $post );
					if ( $post instanceof \WP_Post && self::fingerprint( $post, $held ) !== $entry['stored'] && self::matches_source( $route, $page, $post, $held ) ) {
						$state['pages'][ $route ]['stored'] = self::fingerprint( $post, $held );
					}
				}
				continue;
			}
			$file    = 'the page.md at ' . $route;
			$back    = in_array( $page['digest'], $applied, true );
			$history = self::remember( $applied, $page['digest'] );
			// What the last applied file said: a page only becomes non-public when it was public.
			// A record from before statuses were kept, or an adopted Page, counts as public.
			$was  = $entry['status'] ?? 'publish';
			$post = null !== $entry ? get_post( $entry['post'] ) : $this->lost( $route );
			$held = self::held( $post );
			if ( null === $entry && $post instanceof \WP_Post ) {
				// A Page this route stored before the site lost its record of it: adopted as it is.
				$state['pages'][ $route ] = array(
					'post'    => $post->ID,
					'applied' => $history,
					'stored'  => '',
					'status'  => $page['status'],
				);
				$state['pages'][ $route ] += $this->hide( $post, $was, $page['status'], $held );
				$this->keep( $state );
				continue;
			}
			if ( null !== $entry && self::edited( $post, $held, $entry, $back ) ) {
				// A publish of the exact source exported by sync establishes a fresh base without
				// rewriting the post. An editor saving again meanwhile keeps the newer revision.
				if ( $post instanceof \WP_Post && self::matches_source( $route, $page, $post, $held ) ) {
					$state['pages'][ $route ]['stored']     = self::fingerprint( $post, $held );
					$state['pages'][ $route ]['sourceHash'] = $page['sourceHash'];
				} else {
					error_log( "[spacepress] $file changed, but its Page was edited on the site; the site keeps its version" );
				}
				if ( self::reopens( $post, $page, $entry, $back ) ) {
					self::save(
						array(
							'ID'          => $post->ID,
							'post_status' => 'publish',
						)
					);
				}
				$state['pages'][ $route ]['applied'] = $history;
				$state['pages'][ $route ]['status']  = $page['status'];
				if ( $post instanceof \WP_Post ) {
					$state['pages'][ $route ] = $this->hide( $post, $was, $page['status'], $held ) + array_diff_key( $state['pages'][ $route ], 'publish' === $page['status'] ? array( 'closed' => 1 ) : array() );
				}
				$this->keep( $state );
				continue;
			}
			try {
				$converted = Markdown::toBlocksWithFootnotes( (string) ( $bodies[ $route ] ?? '' ) );
				$content   = $converted['blocks'];
				$footnotes = Markdown::encodeFootnotes( $converted['footnotes'] );
			} catch ( \SpacePress\HttpError $error ) {
				// The same file fails the same way on every request: report it once per build.
				error_log( "[spacepress] $file was not stored: " . $error->getMessage() );
				if ( $back && $post instanceof \WP_Post ) {
					$this->hide( $post, $was, $page['status'], $held );
				}
				continue;
			}
			// A Page nobody has edited, so not public until now for its file, a guard or its layouts.
			$hold   = 'publish' === $page['status'] && '' === (string) $post?->post_password
				&& $this->holds( $page, 'publish' !== $post?->post_status );
			$fields = array(
				'post_title'   => $page['title'],
				'post_excerpt' => (string) ( $page['description'] ?? '' ),
				'post_content' => $content,
				'post_status'  => $hold ? 'private' : $page['status'],
			);
			$stored = $this->plugin->connection()->transaction(
				function () use ( $route, $page, $post, $held, $hold, $fields, $footnotes ): ?array {
					$now = $post instanceof \WP_Post ? $this->lock( $post->ID ) : null;
					if ( self::fingerprint( $now, self::held( $now ) ) !== self::fingerprint( $post, $held ) || $now?->post_password !== $post?->post_password ) {
						return null;
					}
					$prev_rev = $post instanceof \WP_Post ? RevisionVersions::latestId( $post->ID ) : 0;
					// Before the route: a Page found by its route always says whether it is held.
					$meta_in = ( $hold ? array( self::HELD => '1' ) : array() ) + array( self::META => $route );
					if ( $hold && $post instanceof \WP_Post ) {
						update_post_meta( $post->ID, self::HELD, '1' );
					}
					if ( '' !== $footnotes ) {
						$meta_in['footnotes'] = $footnotes;
					}
					$id = self::save(
						$post instanceof \WP_Post ? array( 'ID' => $post->ID ) + $fields : $fields + array(
							'post_type'      => 'page',
							'post_name'      => $page['slug'],
							'comment_status' => 'closed',
							'ping_status'    => 'closed',
							'meta_input'     => $meta_in,
						)
					);
					if ( $post instanceof \WP_Post ) {
						if ( ! $hold ) {
							delete_post_meta( $id, self::HELD );
						}
						if ( '' !== $footnotes ) {
							update_post_meta( $id, 'footnotes', wp_slash( $footnotes ) );
						} else {
							delete_post_meta( $id, 'footnotes' );
						}
						// Keep any new post-update revision in sync with the updated footnotes meta without
						// touching the pre-update revision saved before the change.
						$latest_rev = RevisionVersions::latestId( $id );
						if ( $latest_rev > 0 && $latest_rev !== $prev_rev ) {
							if ( '' !== $footnotes ) {
								update_metadata( 'post', $latest_rev, 'footnotes', wp_slash( $footnotes ) );
							} else {
								delete_metadata( 'post', $latest_rev, 'footnotes' );
							}
						}
					}
					return array( $id, self::fingerprint( get_post( $id ), $hold ) );
				}
			);
			if ( null === $stored ) {
				// Someone edited the Page since it was read: decide again. What is stored so far is kept.
				$this->apply();
				return;
			}
			$state['pages'][ $route ] = array(
				'post'       => $stored[0],
				'applied'    => $history,
				'stored'     => $stored[1],
				'sourceHash' => $page['sourceHash'] ?? null,
				'status'     => $page['status'],
			) + array_filter( array( 'from' => null === $entry ? $age : ( $entry['from'] ?? null ) ) );
			// Each Page as it lands: a failure later in the loop leaves no Page the record doesn't know.
			$this->keep( $state );
		}
		// A layout can read a Page stored after the one it decided about.
		AppRouter::instance()?->layouts_changed();
		foreach ( $this->moved( $state ) as $route => $hold ) {
			$this->hold( $this->pages[ $route ], $state['pages'][ $route ], $hold );
		}
		if ( ! self::has( $state['builds'], $this->build() ) ) {
			$state['builds'] = self::remember( $state['builds'], $this->build() );
			$this->keep( $state );
		}
	}

	private function keep( array $state ): void {
		update_option( $this->option(), $state, true );
	}

	/**
	 * The one change a new file version makes to a Page the site edited: when the file newly says
	 * the page is not public (`status: draft`, or a layout `guard` above it), a published Page
	 * takes that status. Its content stays the site's, and an editor can publish it again; without
	 * this, WordPress's REST API and sitemap would keep showing a page the code took away. So does
	 * a Page `$held` private for its layouts, which was published before. A new guard also takes a
	 * Page whose file was a draft an editor published.
	 *
	 * @return array{closed?: string} for the Page's record: how it looks closed
	 */
	private function hide( \WP_Post $post, string $was, string $status, bool $held ): array {
		if ( ! self::hides( $post, $was, $status, $held ) ) {
			return array();
		}
		self::save(
			array(
				'ID'          => $post->ID,
				'post_status' => $status,
			)
		);
		delete_post_meta( $post->ID, self::HELD );
		// Closed by the file alone, so an earlier file version may open it. WordPress drops the password of
		// a private Page: that one never opens by itself.
		return '' === $post->post_password ? array( 'closed' => self::fingerprint( get_post( $post->ID ), false ) ) : array();
	}

	/** Holds a later build's Page private while an earlier build is live. Its own build publishes it again. */
	private function withdraw( array $entry ): void {
		$this->plugin->connection()->transaction(
			function () use ( $entry ): void {
				$post = $this->lock( $entry['post'] );
				if ( 'publish' !== $post?->post_status || self::edited( $post, false, $entry, true ) ) {
					return;
				}
				update_post_meta( $post->ID, self::HELD, '1' );
				self::save(
					array(
						'ID'          => $post->ID,
						'post_status' => 'private',
					)
				);
			}
		);
	}

	private static function hides( \WP_Post $post, string $was, string $status, bool $held ): bool {
		$closes = 'publish' !== $status && ( 'publish' === $was || ( 'draft' === $was && 'private' === $status ) );
		return $closes && ( 'publish' === $post->post_status || ( $held && 'private' === $post->post_status ) );
	}

	/**
	 * A Page stored for this route by a site whose option was lost: found by its meta, any status.
	 * The database may match `/Reports` for `/reports`, which can be another page with other readers.
	 */
	private function lost( string $route ): ?\WP_Post {
		$found = get_posts(
			array(
				'post_type'        => 'page',
				'post_status'      => array( 'publish', 'draft', 'pending', 'private', 'future', 'trash' ),
				'numberposts'      => -1,
				'orderby'          => 'ID',
				'order'            => 'ASC',
				'meta_key'         => self::META,
				'meta_value'       => $route,
				'suppress_filters' => true,
			)
		);

		foreach ( $found as $post ) {
			if ( get_post_meta( $post->ID, self::META, true ) === $route ) {
				return $post;
			}
		}

		return null;
	}

	/**
	 * Writes the Page as the build has it. The Markdown is the developer's own, like the code, so
	 * it is stored whole whoever's request triggers the write (kses would otherwise run for a
	 * signed-out visitor).
	 *
	 * @param array<string, mixed> $post
	 */
	private static function save( array $post ): int {
		$saving       = self::$saving;
		self::$saving = true;
		kses_remove_filters();
		try {
			$id = EditorSave::asSystem(
				static fn () => isset( $post['ID'] ) ? wp_update_post( wp_slash( $post ), true ) : wp_insert_post( wp_slash( $post ), true ),
				'page',
				isset( $post['ID'] ) ? (int) $post['ID'] : null,
			);
		} finally {
			kses_init();
			self::$saving = $saving;
		}
		if ( $id instanceof \WP_Error ) {
			throw new \RuntimeException( 'cannot store a content page: ' . $id->get_error_message() );
		}

		return (int) $id;
	}

	/**
	 * What an editor can change: any difference from the stored value means the site edited it. A Page
	 * `$held` private counts as published, so holding it is no edit and an editor's own private is.
	 */
	private static function fingerprint( ?\WP_Post $post, bool $held ): string {
		if ( null === $post ) {
			return '';
		}
		$parts     = array( $post->post_title, $post->post_excerpt, NoteAnchors::without( $post->post_content ), $held && 'private' === $post->post_status ? 'publish' : $post->post_status );
		$footnotes = (string) get_post_meta( $post->ID, 'footnotes', true );
		if ( '' !== $footnotes ) {
			$parts[] = $footnotes;
		}

		return substr( hash( 'sha256', (string) wp_json_encode( $parts ) ), 0, 16 );
	}

	/** Scope automatic source export to editable, published, unprotected app pages. */
	public static function can_export(): bool {
		// An app-defined pages collection owns its own row and field access, including sync.
		return null !== self::$instance && is_user_logged_in() && null !== CoreAccess::viewer()
			&& current_user_can( 'edit_pages' ) && AgentScope::may( 'personal' ) && null === CoreAccess::collection( 'page' );
	}

	private static function exportable( array $page, \WP_Post $post, bool $held ): bool {
		return isset( $page['file'], $page['sourceHash'] ) && ( 'publish' === $page['status']
			|| ( 'draft' === $page['status'] && false === ( $page['guarded'] ?? true ) ) )
			&& 'page' === $post->post_type && ( $held ? 'private' : 'publish' ) === $post->post_status && '' === $post->post_password;
	}

	private static function matches_source( string $route, array $page, \WP_Post $post, bool $held ): bool {
		if ( ! self::exportable( $page, $post, $held ) ) {
			return false;
		}
		try {
			return hash_equals( $page['sourceHash'], hash( 'sha256', self::source( $route, $page, $post ) ) );
		} catch ( HttpError ) {
			// A Page that cannot be exported still belongs to the site. Leave it untouched.
			return false;
		}
	}

	/** Rebuild the source from the saved editor fields and the route's code-owned metadata. */
	private static function source( string $route, array $page, \WP_Post $post ): string {
		if ( '' === trim( $post->post_title ) ) {
			throw new HttpError( 422, 'not_representable', "Give the Page at $route a title before syncing." );
		}
		$fields = array( 'title' => $post->post_title );
		if ( str_starts_with( $route, 'id:' ) ) {
			$fields['id'] = substr( $route, 3 );
		}
		if ( '' !== trim( $post->post_excerpt ) ) {
			$fields['description'] = $post->post_excerpt;
		}
		$text = "---\n";
		foreach ( $fields + $page['fixed'] as $name => $value ) {
			$text .= $name . ': ' . wp_json_encode( $value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . "\n";
		}
		return $text . "---\n\n" . self::source_body( $post->post_content, (string) get_post_meta( $post->ID, 'footnotes', true ) );
	}

	/** Serialized blocks can contain Markdown too. Only use them if a rebuild preserves the document. */
	private static function source_body( string $blocks, string $footnotes = '' ): string {
		$blocks = NoteAnchors::without( $blocks );
		try {
			$body = Markdown::fromBlocks( $blocks, $footnotes );
			// The page compiler consumes an opening H1 equal to the title.
			if ( ! preg_match( '/^\s*# /', $body ) ) {
				return $body;
			}
			$failure = new HttpError( 422, 'not_representable', 'The opening heading cannot be preserved in page.md.' );
		} catch ( HttpError $error ) {
			if ( 422 !== $error->status ) {
				throw $error;
			}
			$failure = $error;
		}
		try {
			if ( array() === Markdown::decodeFootnotes( $footnotes ) && has_blocks( $blocks ) && ! preg_match( '/^\s*# /', $blocks ) && Markdown::key( Markdown::toBlocks( $blocks ) ) === Markdown::key( $blocks ) ) {
				return $blocks;
			}
		} catch ( HttpError ) {
			// Report the original conversion failure.
		}
		throw $failure;
	}

	/** The dashboard reads revision dates and build IDs without loading revision bodies. */
	private static function history( \WP_Post $post ): array {
		return array(
			'postId'     => $post->ID,
			'title'      => $post->post_title,
			'modifiedAt' => Facade::iso_gmt( $post->post_modified_gmt ),
			'revisions'  => RevisionVersions::recent( $post ),
		);
	}

	/** Each page of this read examines a bounded slice of the build, including unchanged routes. */
	public static function changes( array $query, bool $history = false ): array {
		if ( ! self::can_export() ) {
			throw Access::deny( CoreAccess::viewer()?->user, 'sync pages' );
		}
		$after = filter_var( $query['after'] ?? 0, FILTER_VALIDATE_INT, array( 'options' => array( 'min_range' => 0 ) ) );
		if ( false === $after ) {
			throw HttpError::invalidInput( 'Expected a non-negative offset', '/after' );
		}
		$self    = self::$instance;
		$state   = $self->state();
		$records = array();
		foreach ( array_slice( $self->pages, $after, 50, true ) as $route => $page ) {
			$entry = $state['pages'][ $route ] ?? null;
			$post  = null === $entry ? null : get_post( $entry['post'] );
			if ( ! $post instanceof \WP_Post || ! self::exportable( $page, $post, self::held( $post ) )
				|| ! current_user_can( 'read_post', $post->ID ) || ! current_user_can( 'edit_post', $post->ID ) ) {
				continue;
			}
			$restored = self::fingerprint( $post, self::held( $post ) ) === $entry['stored'];
			if ( $restored && ( ! isset( $entry['sourceHash'] ) || $entry['sourceHash'] !== get_post_meta( $post->ID, self::RESTORED, true ) ) ) {
				continue;
			}
			if ( $history ) {
				$records[] = self::history( $post );
				continue;
			}
			$record = array(
				'file'   => $page['file'],
				'base'   => $entry['sourceHash'] ?? null,
				'source' => self::source( $route, $page, $post ),
			);
			// Rebuilding Markdown can change the bytes of a restored page, e.g. by quoting its title.
			if ( $restored ) {
				$record['restored'] = true;
			}
			$records[] = $record;
		}

		return array(
			'records' => $records,
			'next'    => $after + 50 < count( $self->pages ) ? $after + 50 : null,
		);
	}

	private function routeOf( int $post ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		$blog = get_current_blog_id();
		if ( ! isset( $this->byPost[ $blog ] ) ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			$this->byPost[ $blog ] = array(); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
			foreach ( $this->state()['pages'] as $route => $entry ) {
				if ( isset( $this->pages[ $route ] ) ) {
					$this->byPost[ $blog ][ (int) $entry['post'] ] = (string) $route; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
				}
			}
		}

		return $this->byPost[ $blog ][ $post ] ?? null; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.UsedPropertyNotSnakeCase -- Preserve the existing PHP property name.
	}

	/** The real Page identity behind a content route, also needed by native block integrations. */
	public static function pageId( string $route ): ?int { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Preserve the existing PHP method name.
		return self::$instance?->post( $route )?->ID;
	}

	private function post( string $route ): ?\WP_Post {
		$id   = $this->state()['pages'][ $route ]['post'] ?? null;
		$post = null === $id ? null : get_post( (int) $id );

		return $post instanceof \WP_Post && 'page' === $post->post_type ? $post : null;
	}

	/** The Page a route shows this viewer, or null when they may not see one. */
	private function visible( string $route ): ?\WP_Post {
		$post = $this->post( $route );
		if ( null === $post || 'trash' === $post->post_status ) {
			return null;
		}
		$editor = self::editor( $post );
		// Private for its guard or its layouts: the router runs both around it, for this viewer.
		$public = 'publish' === $post->post_status || ( 'private' === $post->post_status
			&& ( 'private' === ( $this->pages[ $route ]['status'] ?? null ) || self::held( $post ) ) );
		if ( ! $public && ! $editor ) {
			return null;
		}
		// The editor's Preview button, as core checks it: their unsaved changes (the autosave).
		if ( $editor && (int) ( $_GET['preview_id'] ?? 0 ) === $post->ID && wp_verify_nonce( (string) ( $_GET['preview_nonce'] ?? '' ), 'post_preview_' . $post->ID ) !== false ) {
			_set_preview( $post );
		}

		return PageReviews::shown( $post );
	}

	/** Whether the render's viewer may edit the Page, so may see it in any status. */
	private static function editor( \WP_Post $post ): bool {
		$user = Seam::viewer()?->user['id'] ?? null;

		return null !== $user && user_can( (int) $user, 'edit_post', $post->ID );
	}

	/** The compiled component of a `page.md` route: the Page's title and content as WordPress renders them. */
	public static function html( string $route ): Html {
		$post = self::$instance?->visible( $route ) ?? Halt::notFound();
		$body = '' !== $post->post_password && ! self::editor( $post )
			? '<p>' . esc_html__( 'This content is password protected.' ) . '</p>'
			: self::content( $post );

		return self::page_html( $post, $body );
	}

	/** A Page with a password is never shared ({@see AppRouter::shares_native()}), so WordPress can honor the visitor's cookie. */
	public static function native_html( \WP_Post $post ): Html {
		return self::page_html( $post, post_password_required( $post ) ? get_the_password_form( $post ) : self::content( $post ) );
	}

	private static function page_html( \WP_Post $post, string $body ): Html {
		$title = '<h1 class="wp-block-post-title">' . Html::escape( $post->post_title ) . '</h1>';

		return Html::raw( $title . '<div class="entry-content wp-block-post-content">' . $body . '</div>' );
	}

	/** `the_content` for the Page, with the post set up as on its own WordPress template. */
	private static function content( \WP_Post $subject ): string {
		return Markdown::withPost( $subject, static fn (): string => (string) apply_filters( 'the_content', $subject->post_content ) );
	}

	/**
	 * The route's `metadata`: the stored title and excerpt, so an editor's change shows; the
	 * file's `robots`; and its `canonical`, or the route's own path. Nothing of a Page the viewer
	 * may not see.
	 *
	 * @param array<string, mixed> $fixed
	 */
	public static function metadata( string $route, array $fixed ): JsObject {
		$out  = array_map( static fn ( mixed $v ): mixed => is_array( $v ) ? new JsObject( $v ) : $v, $fixed );
		$post = self::$instance?->visible( $route );
		if ( null !== $post ) {
			$out['title']       = $post->post_title;
			$out['canonical'] ??= AppRouter::address( self::$instance->pages[ $route ]['path'] );
			if ( '' !== $post->post_excerpt && '' === $post->post_password ) {
				$out['description'] = $post->post_excerpt;
			}
		}

		return new JsObject( $out );
	}

	/** `page_link`: the route's path, as the route and `<Link>` spell it, is the Page's permalink. */
	public function link( string $link, int $post ): string {
		$route = $this->routeOf( $post );

		return null === $route ? $link : $this->url( $route );
	}

	/** A write to $post, whose URL `Purges` names: a layout can page a list below the content (`/faq/?page=2`), and each variant shows the Page too. */
	public static function written( \WP_Post $post ): void {
		$route = self::$instance?->routeOf( $post->ID );
		if ( null !== $route ) {
			\SpacePress\Render\Cache::pageWritten( self::$instance->pages[ $route ]['path'] );
		}
	}

	/** The route's one address (`/about/`, AppRouter::address), which the Page's permalink is. */
	private function url( string $route ): string {
		return home_url( AppRouter::address( $this->pages[ $route ]['path'] ) );
	}

	/** template_redirect: WordPress's own address for the Page (its slug, `?page_id=`) goes to the route. */
	public function canonical(): void {
		$route = is_page() ? $this->routeOf( (int) get_queried_object_id() ) : null;
		if ( null === $route ) {
			return;
		}
		$here  = Address::here() ?? Address::of( '/' );
		$same  = trim( rawurldecode( $here->path ), '/' ) === trim( rawurldecode( Address::from( $this->url( $route ) )?->path ?? '' ), '/' );
		$query = wp_unslash( array_filter( $_GET, 'is_string' ) );
		$own   = array_intersect_key(
			$query,
			array(
				'page_id'  => 1,
				'p'        => 1,
				'pagename' => 1,
			)
		);
		// Core found the Page by its slug (`/colophon`): if one of the app's own page routes
		// serves that path, the path is that route's, whatever Page core resolved it to.
		if ( array() === $own && \SpacePress\Commerce\Module::routePath( $this->plugin, $here ) !== $here ) {
			return;
		}
		$app = $this->plugin->schema->app();
		if ( array() === $own && ! $same && ( AppRouter::match( $app['routes'], $here, $app['routeIndex'] )['route']['page'] ?? null ) !== null ) {
			return;
		}
		if ( $same && array() === $own ) {
			return;
		}
		wp_safe_redirect( add_query_arg( urlencode_deep( array_diff_key( $query, $own ) ), $this->url( $route ) ), 301 );
		exit;
	}
}
