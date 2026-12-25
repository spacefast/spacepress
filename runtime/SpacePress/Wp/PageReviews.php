<?php

declare(strict_types=1);

namespace SpacePress\Wp;

use SpacePress\HttpError;
use SpacePress\Render\Cache;

/**
 * Unsaved changes to several pages, shared to be looked at together and published together.
 *
 * A review holds the saves the editor would have sent, one for each page or piece of shared text. The
 * editor sends them as it always does, with `sp_review` added. Core checks the person's permission, the
 * document's own validation runs, and then the save is kept here instead of made. Nothing can be added
 * once the review is sealed.
 *
 *   preview   `?sp_review=<id>` on any page of the site, for someone who may edit everything in the review.
 *             The held text takes the place of the saved text in that one render. Nothing is written.
 *   publish   every held save, by the person who publishes, in one database transaction. All of them are
 *             checked against the copy they were made from first. One that fails undoes the others, and
 *             purges and the sync job wait for the commit. A plugin that acts outside the database when a
 *             post is saved acts during the transaction, as it does for a single save.
 *
 * Only a title, content, excerpt and page text can be held. A review is never deleted: closing one keeps
 * what it held.
 */
final class PageReviews {

	public const TYPE       = 'sp_page_review';
	public const PARAM      = 'sp_review';
	private const ITEM      = '_sp_review_item';
	private const STATE     = '_sp_review_state';
	private const ITEMS     = 50;
	private const SAVES     = '#^/wp/v2/(pages|sp-tsx-pages|sp-tsx-text)/(\d+)/?$#';
	private const TYPES     = array(
		'pages'        => 'page',
		'sp-tsx-pages' => EditableTsx::POST_TYPE,
		'sp-tsx-text'  => EditableTsx::TEXT_TYPE,
	);
	private const PAGE_PART = array(
		'title'   => 'post_title',
		'content' => 'post_content',
		'excerpt' => 'post_excerpt',
	);

	/** @var array<int, array<string, string>> The page fields the review being previewed replaces. */
	private static array $shown = array();

	public static function register(): void {
		add_action(
			'init',
			static function (): void {
				register_post_type(
					self::TYPE,
					array(
						'public'       => false,
						'show_in_rest' => false,
						'can_export'   => false,
						'supports'     => array( 'title' ),
						'map_meta_cap' => false,
						'capabilities' => array_fill_keys( array( 'edit_post', 'read_post', 'delete_post', 'edit_posts', 'edit_others_posts', 'publish_posts', 'read_private_posts', 'create_posts', 'delete_posts' ), 'do_not_allow' ),
					)
				);
			}
		);
		add_filter( 'rest_dispatch_request', array( self::class, 'hold' ), 1, 2 );
		add_action( 'template_redirect', array( self::class, 'preview' ), -20 );
	}

	/** An open, empty review of this person's, which the editor's next saves fill. */
	public static function create( string $title ): int {
		self::person();
		$title = mb_substr( trim( wp_strip_all_tags( $title ) ), 0, 200 );
		$id    = wp_insert_post(
			array(
				'post_type'   => self::TYPE,
				'post_status' => 'private',
				'post_title'  => wp_slash( '' === $title ? __( 'Page changes' ) : $title ),
				'meta_input'  => array(
					self::STATE => wp_slash(
						array(
							'state'   => 'open',
							'version' => RevisionVersions::current(),
						)
					),
				),
			),
			true
		);
		if ( is_wp_error( $id ) ) {
			throw new HttpError( 500, 'review_failed', $id->get_error_message() );
		}

		return $id;
	}

	/** `rest_dispatch_request`, after core has checked that this person may save the document. */
	public static function hold( mixed $result, \WP_REST_Request $request ): mixed {
		$review = $request->get_param( self::PARAM );
		if ( null === $review || null !== $result || ! in_array( $request->get_method(), array( 'POST', 'PUT', 'PATCH' ), true ) ) {
			return $result;
		}
		// Never fall through: a save that asks to be held must not be made.
		try {
			if ( ! preg_match( self::SAVES, $request->get_route(), $save ) ) {
				throw new HttpError( 422, 'review_unsupported', __( 'Only text and layout of pages can be shared for review. Save the other changes on their own.' ) );
			}
			self::person();
			$id = (int) $save[2];
			self::mutate(
				(int) $review,
				static function () use ( $review, $id, $save, $request ): void {
					$post = get_post( $id );
					$info = self::info( (int) $review );
					if ( 'open' !== $info['state'] || get_current_user_id() !== $info['author'] || self::TYPES[ $save[1] ] !== $post?->post_type ) {
						throw self::closed();
					}
					if ( count( self::items( (int) $review ) ) >= self::ITEMS ) {
						throw new HttpError( 422, 'review_full', __( 'A review can hold 50 pages. Save some of these changes first.' ) );
					}
					$item = self::item( $save[1], $post, $request );
					if ( ! add_post_meta( (int) $review, self::ITEM, wp_slash( $item ) ) ) {
						throw self::write_failed();
					}
				}
			);

			// The editor remembers which copy a page was read from by its answer.
			return new \WP_REST_Response(
				array(
					'id'   => $id,
					'held' => true,
				) + ( null === $request['_rev'] ? array() : array( '_rev' => $request['_rev'] ) )
			);
		} catch ( \Throwable $error ) {
			return CoreAccess::problemError( $error );
		}
	}

	/** @return array{base: string, id: int, params: array, rest: string, shown: array<string, string>} */
	private static function item( string $rest, \WP_Post $post, \WP_REST_Request $request ): array {
		$sent   = array_diff_key(
			empty( $request->get_json_params() ) ? $request->get_body_params() : $request->get_json_params(),
			array(
				'id'        => 1,
				self::PARAM => 1,
			)
		);
		$params = array();
		$shown  = array();
		foreach ( $sent as $name => $value ) {
			$part = self::PAGE_PART[ $name ] ?? null;
			if ( null !== $part && 'sp-tsx-text' !== $rest ) {
				$value = is_array( $value ) ? ( $value['raw'] ?? null ) : $value;
				if ( ! is_string( $value ) ) {
					throw HttpError::invalidInput( 'Expected text', '/' . $name );
				}
				// As WordPress would store it for this person, who may not be allowed the HTML that the publisher is.
				$value           = 'pages' === $rest ? wp_unslash( sanitize_post_field( $part, wp_slash( $value ), $post->ID, 'db' ) ) : $value;
				$params[ $name ] = $value;
				$shown[ $part ]  = $value;
			} elseif ( in_array( $name, array( '_rev', 'sp_page', 'sp_base' ), true ) || ( 'sp-tsx-text' === $rest && str_starts_with( (string) $name, 'c_' ) ) ) {
				$params[ $name ] = $value;
			} else {
				/* translators: %s: Title of a page. */
				throw new HttpError( 422, 'review_unsupported', sprintf( __( '“%s” has a change to its settings. Save that on its own, then share the text and layout.' ), $post->post_title ) );
			}
		}
		if ( 'sp-tsx-pages' === $rest ) {
			$params['_rev'] ??= parse_blocks( $shown['post_content'] ?? '' )[0]['attrs']['_rev'] ?? null;
		}
		// The document's own checks, among them that the changes were made to the copy it has now.
		$prepared = EditableTsx::checked( $post, (object) ( array( 'ID' => $post->ID ) + $shown ), $request );
		if ( is_wp_error( $prepared ) ) {
			throw new HttpError( (int) ( $prepared->get_error_data()['status'] ?? 409 ), (string) $prepared->get_error_code(), $prepared->get_error_message() );
		}

		return array(
			'rest'   => $rest,
			'id'     => $post->ID,
			'params' => array_diff_key( $params, array( 'sp_base' => 1 ) ),
			'shown'  => array_map( strval( ... ), array_intersect_key( (array) $prepared, array_flip( self::PAGE_PART ) ) ),
			'base'   => Rev::page( $post ),
		);
	}

	/** Ends the filling. From here the review never changes. */
	public static function seal( int $id, int $count ): void {
		self::mutate(
			$id,
			static function () use ( $id, $count ): void {
				$info = self::info( $id );
				if ( 'open' !== $info['state'] || get_current_user_id() !== $info['author'] ) {
					throw self::closed();
				}
				if ( $count < 1 || count( self::items( $id ) ) !== $count ) {
					throw new HttpError( 409, 'review_incomplete', __( 'Some changes did not reach the review. Share them again.' ) );
				}
				self::change( $id, array( 'state' => 'ready' ) );
			}
		);
	}

	/** Reviews this person may open, newest first. */
	public static function listed(): array {
		self::person();
		$found = array();
		foreach ( get_posts(
			array(
				'post_type'        => self::TYPE,
				'post_status'      => 'private',
				'posts_per_page'   => 50,
				'suppress_filters' => true,
			)
		) as $post ) { // phpcs:ignore WordPressVIPMinimum.Performance.WPQueryParams.SuppressFilters_suppress_filters -- Private records of this class.
			$info = self::info( $post->ID );
			if ( 'ready' === $info['state'] && self::may_open( $post->ID ) ) {
				$found[] = array(
					'id'        => $post->ID,
					'title'     => $post->post_title,
					'author'    => $info['name'],
					'createdAt' => $info['createdAt'],
					'pages'     => count( self::items( $post->ID ) ),
				);
			}
		}

		return array_slice( $found, 0, 20 );
	}

	public static function describe( int $id ): array {
		$info  = self::opened( $id );
		$items = array();
		foreach ( self::items( $id ) as $item ) {
			$post    = get_post( $item['id'] );
			$shared  = EditableTsx::TEXT_TYPE === $post->post_type;
			$page    = $shared ? get_post( (int) ( $item['params']['sp_page'] ?? 0 ) ) : $post;
			$link    = $page instanceof \WP_Post ? self::link( $page ) : null;
			$items[] = array(
				'id'      => $post->ID,
				'title'   => $shared ? ( EditableTsx::shared_name( $post->ID ) ?? __( 'Shared content' ) ) : ( $item['shown']['post_title'] ?? $post->post_title ),
				'shared'  => $shared,
				'link'    => $link,
				'changes' => 'published' === $info['state'] ? null : SavedChanges::between( $post, $item['shown'], $page ),
				'stale'   => 'ready' === $info['state'] && Rev::page( $post ) !== $item['base'],
			);
		}

		return array(
			'id'        => $id,
			'title'     => get_post( $id )->post_title,
			'state'     => $info['state'],
			'author'    => $info['name'],
			'createdAt' => $info['createdAt'],
			'outdated'  => 'ready' === $info['state'] && RevisionVersions::current() !== $info['version'],
			'items'     => $items,
		);
	}

	public static function close( int $id ): void {
		self::mutate(
			$id,
			static function () use ( $id ): void {
				if ( 'ready' !== self::opened( $id )['state'] ) {
					throw self::closed();
				}
				self::change(
					$id,
					array(
						'state' => 'closed',
						'by'    => get_current_user_id(),
						'at'    => time(),
					)
				);
			}
		);
	}

	public static function publish( int $id ): void {
		self::opened( $id );
		$db     = Plugin::instance()?->connection() ?? throw self::closed();
		$items  = self::items( $id );
		$posts  = $db->wpdb()->posts;
		$rows   = array_unique( array( $id, ...array_column( $items, 'id' ) ) );
		$failed = static function ( \Throwable $error ) use ( $id ): void {
			error_log( '[spacepress] Page review ' . $id . ' is published but a callback failed: ' . $error::class );
		};
		sort( $rows ); // Two reviews with the same pages wait for each other in the same order.
		$publish = static fn () => $db->isolatingAfterCommit(
			$failed,
			static fn () => $db->transaction(
				static function () use ( $db, $id, $items, $posts, $rows ): void {
					$lock = $db->sqlite() ? '' : ' FOR UPDATE';
					$db->run( "SELECT ID FROM `$posts` WHERE ID IN (" . implode( ', ', array_fill( 0, count( $rows ), '?' ) ) . ") ORDER BY ID$lock", $rows );
					foreach ( $rows as $row ) {
						wp_cache_delete( $row, 'posts' );
						wp_cache_delete( $row, 'post_meta' );
					}
					$info = self::info( $id );
					if ( 'ready' !== $info['state'] ) {
						throw self::closed();
					}
					if ( RevisionVersions::current() !== $info['version'] ) {
						throw new HttpError( 409, 'review_outdated', __( 'A new version of the site went live after this review was made. Open the pages and share the changes again.' ) );
					}
					foreach ( $items as $item ) {
						$post = get_post( $item['id'] );
						if ( ! $post instanceof \WP_Post || Rev::page( $post ) !== $item['base'] ) {
							/* translators: %s: Title of a page. */
							throw new HttpError( 409, 'review_stale', sprintf( __( '“%s” has been saved since this review was made. Nothing was published. Open the page and share the change again.' ), $post->post_title ?? '' ) );
						}
					}
					foreach ( $items as $item ) {
						$request = new \WP_REST_Request( 'POST', '/wp/v2/' . $item['rest'] . '/' . $item['id'] );
						$request->set_header( 'Content-Type', 'application/json' );
						$request->set_body( (string) wp_json_encode( 'pages' === $item['rest'] ? $item['params'] : EditableTsx::reissue( $item['id'], $item['params'] ) ) );
						$answer = rest_do_request( $request );
						if ( $answer->is_error() ) {
							$error = $answer->as_error();
							throw new HttpError( $answer->get_status(), (string) $error->get_error_code(), $error->get_error_message() );
						}
					}
					self::change(
						$id,
						array(
							'state' => 'published',
							'by'    => get_current_user_id(),
							'at'    => time(),
						)
					);
				}
			)
		);
		self::mutate( $id, static fn () => EditableTsx::leased( $rows, $publish ) );
	}

	/** Serialize changes to the same review, including the last held save racing with seal. */
	private static function mutate( int $id, callable $write ): void {
		$db = Plugin::instance()?->connection() ?? throw self::closed();
		try {
			Migrator::locked(
				$db,
				'page_review_' . $id,
				static function () use ( $id, $write ): void {
					wp_cache_delete( $id, 'post_meta' );
					$write();
				}
			);
		} catch ( LockBusy ) {
			throw new HttpError( 409, 'sp_locked', __( 'Another save is in progress. Try again shortly.' ) );
		}
	}

	/** `template_redirect`, before the app's router answers. */
	public static function preview(): void {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Shows a private draft to someone who may edit it. It changes nothing.
		$id = $_GET[ self::PARAM ] ?? null;
		if ( null === $id ) {
			return;
		}
		nocache_headers();
		Cache::withdraw();
		add_filter( 'wp_robots', 'wp_robots_no_robots' );
		try {
			self::opened( is_string( $id ) && ctype_digit( $id ) ? (int) $id : 0 );
			foreach ( self::items( (int) $id ) as $item ) {
				if ( 'pages' === $item['rest'] ) {
					self::$shown[ $item['id'] ] = $item['shown'];
				} elseif ( ! EditableTsx::show_held( $item['id'], $item['shown'] ) ) {
					throw new HttpError( 409, 'review_outdated', __( 'A page in this review has changed in code since. Open it and share the change again.' ) );
				}
			}
		} catch ( HttpError $error ) {
			wp_die( esc_html( $error->getMessage() ), '', array( 'response' => (int) $error->status ) );
		}
	}

	/** The page as the review being previewed has it. */
	public static function shown( \WP_Post $post ): \WP_Post {
		if ( ! isset( self::$shown[ $post->ID ] ) ) {
			return $post;
		}
		$held = clone $post;
		foreach ( self::$shown[ $post->ID ] as $part => $value ) {
			$held->$part = $value;
		}

		return $held;
	}

	private static function link( \WP_Post $page ): ?string {
		if ( EditableTsx::POST_TYPE === $page->post_type ) {
			$path = EditableTsx::route_path_for_post( $page->ID );
			return null === $path ? null : home_url( AppRouter::address( $path ) );
		}
		$link = get_permalink( $page );

		return is_string( $link ) ? $link : null;
	}

	private static function person(): void {
		if ( ! is_user_logged_in() || null !== AgentScope::current() || ! current_user_can( 'edit_pages' ) ) {
			throw new HttpError( 403, 'review_forbidden', __( 'You cannot share changes to pages.' ) );
		}
	}

	private static function closed(): HttpError {
		return new HttpError( 409, 'review_closed', __( 'This review is not open any more.' ) );
	}

	/** Whoever may not edit everything in a review learns nothing about it. */
	private static function opened( int $id ): array {
		$info = is_user_logged_in() && null === AgentScope::current() ? self::info( $id ) : null;
		if ( null === $info || 'open' === $info['state'] || ! self::may_open( $id ) ) {
			throw new HttpError( 404, 'review_not_found', __( 'This review does not exist, or you cannot edit all of its pages.' ) );
		}

		return $info;
	}

	private static function may_open( int $id ): bool {
		$items = self::items( $id );
		foreach ( $items as $item ) {
			if ( ! current_user_can( 'read_post', $item['id'] ) || ! current_user_can( 'edit_post', $item['id'] ) ) {
				return false;
			}
		}

		return array() !== $items;
	}

	/** @return array{state: string, version: ?string, author: int, name: string, createdAt: string} */
	private static function info( int $id ): array {
		$post = $id > 0 ? get_post( $id ) : null;
		$info = self::TYPE === $post?->post_type ? get_post_meta( $id, self::STATE, true ) : null;
		if ( ! is_array( $info ) ) {
			throw new HttpError( 404, 'review_not_found', __( 'This review does not exist, or you cannot edit all of its pages.' ) );
		}
		$author = get_userdata( (int) $post->post_author );

		return $info + array(
			'author'    => (int) $post->post_author,
			'name'      => $author instanceof \WP_User ? $author->display_name : '',
			'createdAt' => Facade::iso_gmt( $post->post_date_gmt ),
		);
	}

	private static function items( int $id ): array {
		$items = array();
		foreach ( get_post_meta( $id, self::ITEM ) as $item ) {
			$items[ $item['id'] ] = $item; // The last copy of a document that was sent twice.
		}
		ksort( $items );

		return array_values( $items );
	}

	private static function change( int $id, array $values ): void {
		if ( ! update_post_meta( $id, self::STATE, wp_slash( $values + get_post_meta( $id, self::STATE, true ) ) ) ) {
			throw self::write_failed();
		}
	}

	private static function write_failed(): HttpError {
		return new HttpError( 500, 'review_failed', __( 'The review could not be saved. Try again.' ) );
	}
}
