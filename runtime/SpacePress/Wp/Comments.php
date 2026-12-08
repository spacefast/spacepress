<?php

declare(strict_types=1);

namespace SpacePress\Wp;

final class Comments {

	private static array $types = array();

	private static array $policies = array();

	public static function register( Plugin $plugin ): void {
		foreach ( $plugin->schema->collections() as $name => $collection ) {
			if ( ( $collection['comments'] ?? false ) === true && isset( $collection['wp']['postType'] ) ) {
				self::$types[ (string) $collection['wp']['postType'] ] = (string) $name;
				self::$policies[ (string) $name ]                      = $plugin->schema->commentPolicy( (string) $name );
			}
		}
		if ( array() === self::$types ) {
			return;
		}
		add_action(
			'transition_comment_status',
			static function ( mixed $new, mixed $old, mixed $comment ): void { // phpcs:ignore Universal.NamingConventions.NoReservedKeywordParameterNames.newFound -- Preserve the existing PHP parameter name.
				if ( $comment instanceof \WP_Comment && self::visible( (string) $old, (string) $new, $comment ) ) {
					self::seen( $comment );
				}
			},
			10,
			3
		);
		add_action(
			'wp_insert_comment',
			static function ( int $id, \WP_Comment $comment ): void {
				if ( self::visible( 'new', (string) $comment->comment_approved, $comment ) ) {
					self::seen( $comment );
				}
			},
			10,
			2
		);
		add_action(
			'edit_comment',
			static function ( int $id ): void {
				$comment = get_comment( $id );
				// An edit keeps the status (wp_set_comment_status reports the change itself): visible
				// only while approved.
				if ( $comment instanceof \WP_Comment && self::visible( (string) $comment->comment_approved, (string) $comment->comment_approved, $comment ) ) {
					self::seen( $comment );
				}
			}
		);
		add_action(
			'delete_comment',
			static function ( mixed $id, mixed $comment ): void {
				if ( $comment instanceof \WP_Comment && self::visible( (string) $comment->comment_approved, 'deleted', $comment ) ) {
					self::seen( $comment );
				}
			},
			10,
			2
		);
		add_action(
			'pre_comment_on_post',
			static function ( int $post_id ): void {
				$error = self::refusal( $post_id, (int) ( $_POST['comment_parent'] ?? 0 ), 0, (string) ( $_POST['author'] ?? '' ), (string) ( $_POST['email'] ?? '' ) );
				if ( null !== $error ) {
					wp_die(
						'<p>' . esc_html( $error->get_error_message() ) . '</p>',
						esc_html__( 'Comment Submission Failure' ),
						array(
							'response'  => (int) ( $error->get_error_data()['status'] ?? 403 ),
							'back_link' => true,
						)
					);
				}
			},
			PHP_INT_MAX
		);
		add_filter(
			'preprocess_comment',
			static function ( array $data ): array {
				$error = self::refusal( (int) ( $data['comment_post_ID'] ?? 0 ), (int) ( $data['comment_parent'] ?? 0 ), (int) ( $data['user_id'] ?? 0 ), (string) ( $data['comment_author'] ?? '' ), (string) ( $data['comment_author_email'] ?? '' ) );
				if ( null !== $error ) {
					wp_die( esc_html( $error->get_error_message() ), esc_html__( 'Comment Submission Failure' ), array( 'response' => (int) ( $error->get_error_data()['status'] ?? 403 ) ) );
				}
				return $data;
			},
			PHP_INT_MAX
		);
		add_filter(
			'rest_pre_insert_comment',
			static function ( mixed $prepared, \WP_REST_Request $request ): mixed {
				if ( ! is_array( $prepared ) || ( $prepared['comment_type'] ?? 'comment' ) === 'note' ) {
					return $prepared;
				}
				return self::refusal( (int) ( $prepared['comment_post_ID'] ?? 0 ), (int) ( $prepared['comment_parent'] ?? 0 ), (int) ( $prepared['user_id'] ?? 0 ), (string) ( $prepared['comment_author'] ?? '' ), (string) ( $prepared['comment_author_email'] ?? '' ) ) ?? $prepared;
			},
			PHP_INT_MAX,
			2
		);
		// `guests: true`: core's REST controller lets an anonymous visitor comment on that kind's items.
		add_filter(
			'rest_allow_anonymous_comments',
			static function ( mixed $allow, \WP_REST_Request $request ): mixed {
				$collection = self::collection( (int) $request->get_param( 'post' ) );
				return null === $collection ? $allow : self::policy( $collection )['guests'];
			},
			PHP_INT_MAX,
			2
		);
		// Moderation, after core's own checks (the disallowed list still sends a comment to spam).
		add_filter(
			'pre_comment_approved',
			static function ( mixed $approved, array $data ): mixed {
				$collection = self::collection( (int) ( $data['comment_post_ID'] ?? 0 ) );
				if ( null === $collection || is_wp_error( $approved ) || in_array( $approved, array( 'spam', 'trash' ), true ) ) {
					return $approved;
				}
				return self::moderate( $collection, $data );
			},
			PHP_INT_MAX,
			2
		);
	}

	public static function visible( string $from, string $to, \WP_Comment $comment ): bool {
		if ( self::collection( (int) $comment->comment_post_ID ) === null || ( '' !== $comment->comment_type && 'comment' !== $comment->comment_type ) ) {
			return false;
		}
		$approved = static fn ( string $s ): bool => in_array( $s, array( '1', 'approved', 'approve' ), true );

		return $approved( $from ) || $approved( $to );
	}

	public const NOTICE = 'wp:comments';

	private static function seen( \WP_Comment $comment ): void {
		\SpacePress\Realtime\Module::changed( self::NOTICE, 'update' );
		$post = get_post( (int) $comment->comment_post_ID );
		if ( $post instanceof \WP_Post && 'publish' === $post->post_status ) {
			$collection = self::collection( $post->ID );
			$urls       = null === $collection ? array() : \SpacePress\Render\Cache::itemUrls( $collection, $post->ID );
			$link       = get_permalink( $post );
			if ( is_string( $link ) ) {
				$urls[] = $link;
			}
			$urls[] = get_post_comments_feed_link( $post->ID );
			Purges::announce( $urls );
		}
	}

	public static function collection( int $postId ): ?string { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$type = $postId > 0 ? get_post_type( $postId ) : false; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.

		return is_string( $type ) ? ( self::$types[ $type ] ?? null ) : null;
	}

	public static function policy( string $collection ): array {
		return self::$policies[ $collection ]
			?? array(
				'guests'         => false,
				'moderation'     => 'first-time',
				'threaded'       => 3,
				'closeAfterDays' => null,
				'types'          => array(),
			);
	}

	private static function refusal( int $postId, int $parent, int $userId = 0, string $name = '', string $email = '' ): ?\WP_Error { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase, Universal.NamingConventions.NoReservedKeywordParameterNames.parentFound -- Preserve the existing PHP variable name. Preserve the existing PHP parameter name.
		$collection = self::collection( $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( null === $collection ) {
			return null;
		}
		$policy    = self::policy( $collection );
		$anonymous = max( $userId, get_current_user_id() ) === 0; // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		if ( ! $policy['guests'] && $anonymous ) {
			return new \WP_Error( 'sp_comment_sign_in', __( 'Sign in to comment.' ), array( 'status' => 401 ) );
		}
		if ( $anonymous && ( trim( $name ) === '' || ! is_email( trim( $email ) ) ) ) {
			return new \WP_Error( 'sp_comment_name_email', __( 'Please fill the required fields (name, email).' ), array( 'status' => 400 ) );
		}
		if ( $parent > 0 ) {
			$depth   = 1;
			$comment = get_comment( $parent );
			if ( ! $comment instanceof \WP_Comment || (int) $comment->comment_post_ID !== $postId ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
				return new \WP_Error( 'sp_comment_parent', __( 'The comment you reply to is not on this item.' ), array( 'status' => 400 ) );
			}
			while ( $comment instanceof \WP_Comment && (int) $comment->comment_parent > 0 && $depth < 64 ) {
				++$depth;
				$comment = get_comment( (int) $comment->comment_parent );
			}
			if ( $depth + 1 > $policy['threaded'] ) {
				/* translators: %d: Maximum depth of nested replies. */
				return new \WP_Error( 'sp_comment_depth', sprintf( __( 'Replies go %d levels deep here.' ), $policy['threaded'] ), array( 'status' => 400 ) );
			}
		}
		if ( null !== $policy['closeAfterDays'] ) {
			$post = get_post( $postId ); // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			if ( $post instanceof \WP_Post && time() - (int) strtotime( $post->post_date_gmt . ' UTC' ) > $policy['closeAfterDays'] * DAY_IN_SECONDS ) {
				return new \WP_Error( 'sp_comment_closed', __( 'Comments are closed on this item.' ), array( 'status' => 403 ) );
			}
		}
		return null;
	}

	private static function moderate( string $collection, array $data ): int {
		$user_id = (int) ( $data['user_id'] ?? 0 );
		if ( $user_id > 0 && user_can( $user_id, 'moderate_comments' ) ) {
			return 1;
		}
		return match ( self::policy( $collection )['moderation'] ) {
			'none' => 1,
			'all' => 0,
			default => $user_id > 0 && get_comments(
				array(
					'user_id' => $user_id,
					'status'  => 'approve',
					'count'   => true,
					'number'  => 1,
				)
			) > 0 ? 1 : 0,
		};
	}

	public static function thread( int $postId, int $userId ): array { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
		$args     = array(
			'post_id'                   => $postId, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			'type'                      => 'comment',
			'orderby'                   => 'comment_date_gmt',
			'order'                     => 'ASC',
			'update_comment_meta_cache' => false,
		);
		$comments = get_comments( $args + array( 'status' => 'approve' ) );
		if ( $userId > 0 ) { // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
			$comments = array(
				...$comments,
				...get_comments(
					$args + array(
						'status'  => 'hold',
						'user_id' => $userId, // phpcs:ignore WordPress.NamingConventions.ValidVariableName.VariableNotSnakeCase -- Preserve the existing PHP variable name.
					)
				),
			);
			usort( $comments, static fn ( \WP_Comment $a, \WP_Comment $b ): int => array( $a->comment_date_gmt, (int) $a->comment_ID ) <=> array( $b->comment_date_gmt, (int) $b->comment_ID ) );
		}
		return array_map(
			static fn ( \WP_Comment $c ): array => array(
				'id'         => (int) $c->comment_ID,
				'parent'     => (int) $c->comment_parent ?: null, // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
				'author'     => (int) $c->user_id ?: null, // phpcs:ignore Universal.Operators.DisallowShortTernary.Found -- Keep the existing falsey fallback.
				'authorName' => $c->comment_author,
				'content'    => $c->comment_content,
				'status'     => '1' === $c->comment_approved ? 'approved' : 'pending',
				'createdAt'  => gmdate( 'Y-m-d\TH:i:s.000\Z', (int) strtotime( $c->comment_date_gmt . ' UTC' ) ),
			),
			$comments
		);
	}
}
