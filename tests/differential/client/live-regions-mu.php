<?php
// Test hooks for live-regions.mjs, served by tests/php/serve_built.php (SP_SERVE_MU). Never shipped.
// `POST /__sp_test/note` makes the note to comment on; `POST /__sp_test/approve` approves a new
// comment on it the way a moderator would, through core; `GET /__sp_test/renders` is how many
// page reads the subscription endpoint rendered.
add_action(
	'sp_app_live_rendered',
	static function (): void {
		update_option( 'test_live_renders', (int) get_option( 'test_live_renders', 0 ) + 1, false );
	}
);
add_action(
	'init',
	static function (): void {
		$path = parse_url( (string) ( $_SERVER['REQUEST_URI'] ?? '' ), PHP_URL_PATH );
		if ( '/__sp_test/renders' === $path ) {
			header( 'Content-Type: application/json' );
			echo (int) get_option( 'test_live_renders', 0 );
			exit;
		}
		if ( ( $_SERVER['REQUEST_METHOD'] ?? '' ) !== 'POST' || ! in_array( $path, array( '/__sp_test/note', '/__sp_test/approve', '/__sp_test/draft' ), true ) ) {
			return;
		}
		wp_set_current_user( 1 );
		if ( '/__sp_test/draft' === $path ) {
			\SpacePress\Wp\Runtime::plugin()->app();
			\SpacePress\db()->insert(
				'notes',
				array(
					'title'  => 'Secret draft',
					'slug'   => 'secret-draft',
					'status' => 'draft',
				)
			);
		} elseif ( '/__sp_test/note' === $path ) {
			\SpacePress\Wp\Runtime::plugin()->app();
			\SpacePress\db()->insert(
				'notes',
				array(
					'title'  => 'One',
					'slug'   => 'one',
					'status' => 'published',
				)
			);
		} else {
			$post = get_page_by_path( 'one', OBJECT, 'sp_notes' );
			$id   = (int) wp_insert_comment(
				array(
					'comment_post_ID'  => $post->ID,
					'comment_content'  => 'Approved live',
					'comment_author'   => 'admin',
					'user_id'          => 1,
					'comment_approved' => 0,
				)
			);
			wp_set_comment_status( $id, 'approve' );
		}
		status_header( 204 );
		exit;
	},
	99
);
// `POST /__sp_test/signatures?op=reset|add|rename|remove|list`: another visitor's writes, for live-rows.mjs.
add_action(
	'init',
	static function (): void {
		if ( '/__sp_test/signatures' !== parse_url( (string) ( $_SERVER['REQUEST_URI'] ?? '' ), PHP_URL_PATH ) ) {
			return;
		}
		wp_set_current_user( 1 );
		\SpacePress\Wp\Runtime::plugin()->app();
		$db   = \SpacePress\db();
		$id   = array( 'id' => (int) ( $_GET['id'] ?? 0 ) );
		$name = array( 'name' => (string) ( $_GET['name'] ?? '' ) );
		$rows = static fn (): array => $db->findMany( 'signatures', array( 'orderBy' => array( 'id' => 'asc' ) ) );
		$out  = true;
		switch ( $_GET['op'] ?? '' ) {
			case 'reset':
				foreach ( $rows() as $row ) {
					$db->delete( 'signatures', array( 'id' => (int) $row['id'] ), true );
				}
				foreach ( array( 'A', 'B', 'C' ) as $letter ) {
					$db->insert( 'signatures', array( 'name' => $letter ) );
				}
				$out = array_map( static fn ( $row ): int => (int) $row['id'], $rows() );
				break;
			case 'add':
				$db->insert( 'signatures', $name );
				break;
			case 'rename':
				$db->update( 'signatures', $name, $id );
				break;
			case 'remove':
				$db->delete( 'signatures', $id, true );
				break;
			case 'list':
				$out = array_map( static fn ( $row ): string => (string) $row['name'], $rows() );
				break;
		}
		header( 'Content-Type: application/json' );
		echo json_encode( $out );
		exit;
	},
	99
);
