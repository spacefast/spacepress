<?php

declare(strict_types=1);

/*
 * Taking WordPress's own posts and pages out of the trash and deleting them for good through SpacePress, where
 * the app's rules let every signed-in user do both: each still needs WordPress's capabilities for that post
 * type, and one that comes back published needs the one to publish (tests/compiler.rs
 * `restores_and_purges_need_wordpress_capabilities` builds the apps). The app has a `topics` kind too, whose
 * posts are trashed, restored and purged with it.
 *
 *   php tests/php/native_trash_test.php <wp-content dir> [report]
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$roles = array( 'sub' => 'subscriber', 'co' => 'contributor', 'au' => 'author', 'ed' => 'editor' );
$site  = wpSite( 'native-trash', array( 'wpContent' => $argv[1], 'users' => $roles + array( 'keeper' => 'editor' ) ) );
$db    = \SpacePress\db();
// A status of a plugin's, which WordPress shows to visitors.
register_post_status( 'shown', array( 'public' => true ) );
$types = array_intersect_key( array( 'pages' => 'page', 'posts' => 'post' ), $site->plugin()->schema->collections() );
$make  = static function ( string $type, string $status, ?string $owner ) use ( $site ): int {
	wp_set_current_user( 1 );
	$date = 'future' === $status ? array( 'post_date' => '2099-01-01 00:00:00' ) : array();
	$id   = wp_insert_post( $date + array( 'post_type' => $type, 'post_title' => 'Trashed', 'post_content' => 'Text', 'post_status' => $status, 'post_author' => null === $owner ? 1 : $site->userId( $owner ) ) );
	wp_set_current_user( 0 );
	return $id;
};
$status = static function ( int $id ): string {
	clean_post_cache( $id );
	return get_post_status( $id ) ?: 'gone';
};
$seen   = $purged = array();
foreach ( $types as $kind => $type ) {
	foreach ( array_keys( $roles ) as $who ) {
		// The status a trashed post has after $restore, or none when it is still in the trash.
		$back = static function ( string $was, bool $own, callable $restore ) use ( $db, $make, $status, $kind, $type, $who ): ?string {
			$id = $make( $type, $was, $own ? $who : null );
			$db->delete( $kind, array( 'id' => $id ) );
			$restore( $id );
			$now = $status( $id );
			return 'trash' === $now ? null : $now;
		};
		// The same for deleting one for good, from the trash or not.
		$gone   = static fn ( string $was, bool $own, bool $trashed, callable $purge ): ?string => 'gone' === ( static function () use ( $db, $make, $status, $kind, $type, $who, $was, $own, $trashed, $purge ): string {
			$id = $make( $type, $was, $own ? $who : null );
			if ( $trashed ) {
				$db->delete( $kind, array( 'id' => $id ) );
			}
			$purge( $id );
			return $status( $id );
		} )() ? 'gone' : null;
		$api    = static fn ( int $id ): array => $site->call( 'POST', "/$kind/$id/restore", null, $who );
		$action = static fn ( int $id ): array => $site->call( 'POST', '/actions/restore' . ucfirst( $type ), array( 'id' => $id ), $who );
		$routed = static function ( int $id, string $method = 'POST', string $what = 'restore' ) use ( $site, $kind, $who ): void {
			$site->actAs( $who );
			try {
				\SpacePress\Wp\Facade::route( $site->plugin(), $method, "/$kind/$id/$what", array(), '' );
			} catch ( \SpacePress\HttpError ) {
				return;
			} finally {
				wp_set_current_user( 0 );
			}
		};
		$rest   = static function ( int $id ) use ( $site, $type, $who ): void {
			$site->actAs( $who );
			$request = new WP_REST_Request( 'POST', "/wp/v2/{$type}s/$id" );
			$request->set_body_params( array( 'status' => 'publish' ) );
			rest_do_request( $request );
			wp_set_current_user( 0 );
		};
		$push   = static function ( int $id ) use ( $site, $kind, $who ): void {
			$uid = (string) get_post_meta( $id, \SpacePress\Wp\WpPostStore::UID_META, true );
			$site->call( 'POST', "/sync/$kind", array( 'record' => array( 'uid' => $uid, 'fields' => array( 'title' => 'Pushed', 'status' => 'published' ), 'body' => 'Text' ), 'expect' => 'absent' ), $who );
		};
		$api_purge    = static fn ( int $id ): array => $site->call( 'DELETE', "/$kind/$id/purge", null, $who );
		$action_purge = static fn ( int $id ): array => $site->call( 'POST', '/actions/purge' . ucfirst( $type ), array( 'id' => $id ), $who );
		$http_purge   = static fn ( int $id ) => $routed( $id, 'DELETE', 'purge' );
		$rest_purge   = static function ( int $id ) use ( $site, $type, $who ): void {
			$site->actAs( $who );
			$request = new WP_REST_Request( 'DELETE', "/wp/v2/{$type}s/$id" );
			$request->set_query_params( array( 'force' => true ) );
			rest_do_request( $request );
			wp_set_current_user( 0 );
		};
		$purged[ $kind ][ $who ] = array_filter(
			array(
				'own draft'             => $gone( 'draft', true, false, $api_purge ),
				'own published'         => $gone( 'publish', true, false, $api_purge ),
				'own draft, trashed'    => $gone( 'draft', true, true, $api_purge ),
				'own published, trashed' => $gone( 'publish', true, true, $api_purge ),
				'own, action'           => $gone( 'publish', true, false, $action_purge ),
				'own, HTTP'             => $gone( 'publish', true, true, $http_purge ),
				'own, core'             => $gone( 'publish', true, false, $rest_purge ),
				'own, core, trashed'    => $gone( 'publish', true, true, $rest_purge ),
				'other draft'           => $gone( 'draft', false, false, $api_purge ),
				'other published'       => $gone( 'publish', false, false, $api_purge ),
				'other, trashed'        => $gone( 'publish', false, true, $api_purge ),
				'other, action'         => $gone( 'publish', false, true, $action_purge ),
				'other, HTTP'           => $gone( 'publish', false, false, $http_purge ),
				'other, core'           => $gone( 'publish', false, false, $rest_purge ),
				'other, core, trashed'  => $gone( 'publish', false, true, $rest_purge ),
			)
		);
		$seen[ $kind ][ $who ] = array_filter(
			array(
				'own draft'       => $back( 'draft', true, $api ),
				'own published'   => $back( 'publish', true, $api ),
				'own scheduled'   => $back( 'future', true, $api ),
				'own private'     => $back( 'private', true, $api ),
				'own pending'     => $back( 'pending', true, $api ),
				'own shown'       => $back( 'shown', true, $api ),
				'other draft'     => $back( 'draft', false, $api ),
				'other published' => $back( 'publish', false, $api ),
				'own, action'     => $back( 'publish', true, $action ),
				'other, action'   => $back( 'publish', false, $action ),
				'own, HTTP'       => $back( 'publish', true, $routed ),
				'other, HTTP'     => $back( 'publish', false, $routed ),
				'own, core'       => $back( 'publish', true, $rest ),
				'other, core'     => $back( 'publish', false, $rest ),
				'own, sync'       => $back( 'publish', true, $push ),
				'other, sync'     => $back( 'publish', false, $push ),
			)
		);
	}
}
if ( isset( $argv[2] ) ) {
	foreach ( $seen as $kind => $by ) {
		foreach ( $by as $who => $could ) {
			echo "$kind $who restores: ", implode( ' | ', array_keys( $could ) ) ?: '-', "\n$kind $who purges: ", implode( ' | ', array_keys( $purged[ $kind ][ $who ] ) ) ?: '-', "\n";
		}
	}
	exit;
}
$every = array(
	'own draft'       => 'draft',
	'own published'   => 'publish',
	'own scheduled'   => 'future',
	'own private'     => 'private',
	'own pending'     => 'pending',
	'own shown'       => 'shown',
	'other draft'     => 'draft',
	'other published' => 'publish',
	'own, action'     => 'publish',
	'other, action'   => 'publish',
	'own, HTTP'       => 'publish',
	'other, HTTP'     => 'publish',
	'own, core'       => 'publish',
	'other, core'     => 'publish',
	'own, sync'       => 'publish',
	'other, sync'     => 'publish',
);
$own   = array_filter( $every, static fn ( string $what ): bool => str_starts_with( $what, 'own' ), ARRAY_FILTER_USE_KEY );
foreach ( $types as $kind => $type ) {
	eq( "a subscriber restores no $kind", $seen[ $kind ]['sub'], array() );
	eq( "a contributor restores of $kind only their own drafts, where WordPress lets them", $seen[ $kind ]['co'], 'post' === $type ? array( 'own draft' => 'draft', 'own pending' => 'pending' ) : array() );
	eq( "an author restores what WordPress lets them of $kind", $seen[ $kind ]['au'], 'post' === $type ? $own : array() );
	eq( "an editor restores $kind", $seen[ $kind ]['ed'], $every );
	$all = array( 'own draft', 'own published', 'own draft, trashed', 'own published, trashed', 'own, action', 'own, HTTP', 'own, core', 'own, core, trashed', 'other draft', 'other published', 'other, trashed', 'other, action', 'other, HTTP', 'other, core', 'other, core, trashed' );
	eq( "a subscriber deletes no $kind for good", $purged[ $kind ]['sub'], array() );
	eq( "a contributor deletes of $kind only their own drafts, where WordPress lets them", array_keys( $purged[ $kind ]['co'] ), 'post' === $type ? array( 'own draft', 'own draft, trashed' ) : array() );
	eq( "an author deletes for good what WordPress lets them of $kind", array_keys( $purged[ $kind ]['au'] ), 'post' === $type ? array_slice( $all, 0, 8 ) : array() );
	eq( "an editor deletes $kind for good", array_keys( $purged[ $kind ]['ed'] ), $all );
}

foreach ( $types as $kind => $type ) {
	// With a rule that covers only some rows, the ones it covers can be restored.
	foreach ( array( 'Trashed' => 'publish', 'Kept away' => 'trash' ) as $title => $expected ) {
		$id = $make( $type, 'publish', 'ed' );
		wp_update_post( array( 'ID' => $id, 'post_title' => $title ) );
		$db->delete( $kind, array( 'id' => $id ) );
		$site->call( 'POST', "/$kind/$id/restore", null, 'ed' );
		eq( "$kind: " . "a restore rule with a filter still decides: $title", $status( $id ), $expected );
	}

	// Who may change a post but not delete it can't take it out of the trash either, also not with a file push.
	foreach ( array( 'delete_', 'delete_others_', 'delete_published_', 'delete_private_' ) as $cap ) {
		get_userdata( $site->userId( 'keeper' ) )->add_cap( "$cap{$type}s", false );
	}
	$ways = array(
		'the API'     => static fn ( int $id ): array => $site->call( 'POST', "/$kind/$id/restore", null, 'keeper' ),
		'a purge'     => static fn ( int $id ): array => $site->call( 'DELETE', "/$kind/$id/purge", null, 'keeper' ),
		'a file push' => static fn ( int $id ): array => $site->call( 'POST', "/sync/$kind", array( 'record' => array( 'uid' => (string) get_post_meta( $id, \SpacePress\Wp\WpPostStore::UID_META, true ), 'fields' => array( 'title' => 'Pushed', 'status' => 'draft' ), 'body' => 'Text' ), 'expect' => 'absent' ), 'keeper' ),
	);
	foreach ( $ways as $way => $restore ) {
		$id = $make( $type, 'draft', 'keeper' );
		$db->delete( $kind, array( 'id' => $id ) );
		eq( "$kind: " . "an editor who may not delete can't restore or purge: $way", array( $restore( $id )[0], $status( $id ) ), array( 403, 'trash' ) );
	}

	// Several at once: one the user may not delete keeps them all.
	$bulk = static function ( string $op, ?string $who ) use ( $site, $db, $kind, $type, $make, $status ): array {
		$ids = array( $make( $type, 'publish', 'au' ), $make( $type, 'publish', null ), $make( $type, 'draft', 'au' ) );
		if ( 'restore' === $op ) {
			$db->delete( $kind, array( 'id' => array( 'in' => $ids ) ) );
		} else {
			$db->delete( $kind, array( 'id' => $ids[2] ) );
		}
		$site->actAs( $who );
		$viewer = null === $who ? null : \SpacePress\Wp\CoreAccess::viewer();
		$done   = did_action( 'restore' === $op ? 'untrashed_post' : 'deleted_post' );
		try {
			$db->$op( $kind, array( 'id' => array( 'in' => $ids ) ), false, $viewer );
		} catch ( \SpacePress\HttpError ) {
			// How many had gone through when it was refused.
			$refused = did_action( 'restore' === $op ? 'untrashed_post' : 'deleted_post' ) - $done;
		}
		wp_set_current_user( 0 );
		return array( array_map( $status, $ids ), $refused ?? null );
	};
	$first = 'post' === $type ? 1 : 0; // An author's own post goes through first, then the next one is refused.
	$kept  = array( 'publish', 'publish', 'trash' );
	$none  = array( array( 'gone', 'gone', 'gone' ), null );
	eq( "$kind: " . 'a purge of several asks about each', array( $bulk( 'purge', 'sub' ), $bulk( 'purge', 'au' ), $bulk( 'purge', 'ed' ), $bulk( 'purge', null ) ), array( array( $kept, 0 ), array( $kept, $first ), $none, $none ) );
	$kept = array( 'trash', 'trash', 'trash' );
	$back = array( array( 'publish', 'publish', 'draft' ), null );
	eq( "$kind: " . 'so does a restore', array( $bulk( 'restore', 'sub' ), $bulk( 'restore', 'au' ), $bulk( 'restore', 'ed' ), $bulk( 'restore', null ) ), array( array( $kept, 0 ), array( $kept, $first ), $back, $back ) );

	// What a deleted topic took along comes back with it, or nothing does.
	$family = static function ( ?string $who ) use ( $site, $db, $kind, $type, $make, $status ): array {
		$topic = $db->insert( 'topics', array( 'name' => 'Topic' ), true )[0]['id'];
		$ids   = array( $make( $type, 'publish', 'au' ), $make( $type, 'draft', null ) );
		foreach ( $ids as $id ) {
			$db->update( $kind, array( 'topic' => $topic ), array( 'id' => $id ) );
		}
		$db->delete( 'topics', array( 'id' => $topic ) );
		$gone = array_map( $status, $ids );
		if ( null === $who ) {
			$db->restore( 'topics', array( 'id' => $topic ) );
		} else {
			$site->call( 'POST', "/topics/$topic/restore", null, $who );
		}
		return array( $gone, null !== $db->findFirst( 'topics', array( 'where' => array( 'id' => $topic ) ) ), array_map( $status, $ids ) );
	};
	// A topic doesn't go for good while posts belong to it: to a user's purge they are in the way, trashed or not.
	$end = static function ( ?string $who ) use ( $site, $db, $kind, $type, $make, $status ): array {
		$topic = $db->insert( 'topics', array( 'name' => 'Topic' ), true )[0]['id'];
		$ids   = array( $make( $type, 'publish', 'au' ), $make( $type, 'draft', null ) );
		foreach ( $ids as $id ) {
			$db->update( $kind, array( 'topic' => $topic ), array( 'id' => $id ) );
		}
		null === $who ? $db->purge( 'topics', array( 'id' => $topic ) ) : $site->call( 'DELETE', "/topics/$topic/purge", null, $who );
		return array( get_post( $topic ) instanceof WP_Post, array_map( $status, $ids ) );
	};
	$live = array( 'publish', 'draft' );
	eq( "$kind: " . 'no user purges posts along with their topic', array( $end( 'sub' ), $end( 'au' ), $end( 'ed' ) ), array_fill( 0, 3, array( true, $live ) ) );
	eq( "$kind: " . 'code without a user does', $end( null ), array( false, array( 'gone', 'gone' ) ) );
	$in_trash = array( 'trash', 'trash' );
	eq( "$kind: " . 'whoever may not restore its posts restores no topic', array( $family( 'sub' ), $family( 'au' ) ), array_fill( 0, 2, array( $in_trash, false, $in_trash ) ) );
	eq( "$kind: " . 'an editor restores it with its posts, and so does code without a user', array( $family( 'ed' ), $family( null ) ), array_fill( 0, 2, array( $in_trash, true, array( 'publish', 'draft' ) ) ) );

	// With no status on record it comes back as a draft, whatever a plugin makes of that, so whoever may delete it may restore it.
	$shown = static fn (): string => 'publish';
	add_filter( 'wp_untrash_post_status', $shown, PHP_INT_MAX );
	foreach ( array( 'co' => 'post' === $type ? 'draft' : 'trash', 'ed' => 'draft' ) as $who => $expected ) {
		$id = $make( $type, 'draft', $who );
		$db->delete( $kind, array( 'id' => $id ) );
		delete_post_meta( $id, '_wp_trash_meta_status' );
		$site->call( 'POST', "/$kind/$id/restore", null, $who );
		eq( "$kind: " . "one without a status on record comes back as a draft: $who", $status( $id ), $expected );
	}
	remove_filter( 'wp_untrash_post_status', $shown, PHP_INT_MAX );

	// The app's own code, with no user, is trusted.
	$id = $make( $type, 'publish', null );
	$db->delete( $kind, array( 'id' => $id ) );
	$db->restore( $kind, array( 'id' => $id ) );
	eq( "$kind: " . 'code without a user restores', $status( $id ), 'publish' );

	// An earlier version is a change of the post, not a way out of the trash.
	$versions = static function ( string $who, bool $trashed ) use ( $site, $db, $kind, $type, $make, $status ): array {
		$id = $make( $type, 'publish', null );
		$db->update( $kind, array( 'title' => 'Second' ), array( 'id' => $id ) );
		$db->update( $kind, array( 'title' => 'Third' ), array( 'id' => $id ) );
		$version = array_values( array_filter( $db->revisions( $kind, $id ), static fn ( array $r ): bool => 'Second' === ( $db->revision( $kind, $id, $r['id'] )['title'] ?? null ) ) )[0]['id'];
		if ( $trashed ) {
			$db->delete( $kind, array( 'id' => $id ) );
		}
		$site->call( 'POST', "/$kind/$id/revisions/$version/restore", null, $who );
		return array( $status( $id ), get_post( $id )->post_title );
	};
	eq( "$kind: " . 'nobody else brings back an earlier version', array( $versions( 'sub', false ), $versions( 'au', false ) ), array_fill( 0, 2, array( 'publish', 'Third' ) ) );
	eq( "$kind: " . 'an editor does, but not of a trashed one', array( $versions( 'ed', false ), $versions( 'ed', true ) ), array( array( 'publish', 'Second' ), array( 'trash', 'Third' ) ) );
}

finish( 'native trash' );
