<?php
declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$site = wpSite( 'editing', array( 'wpContent' => $argv[1] ) );
wp_set_current_user( 1 );
\SpacePress\db()->insert(
	'notes',
	array(
		'title'  => 'Private title',
		'slug'   => 'first',
		'status' => 'published',
	)
);
$note     = get_page_by_path( 'first', OBJECT, 'sp_notes' );
$ability  = wp_get_ability( 'journal/editing-describe' );
$describe = static function ( string $path ) use ( $ability ) {
	$result = $ability->execute( array( 'path' => $path ) );
	return is_wp_error( $result ) ? $result : json_decode( wp_json_encode( $result ), true );
};
$staff    = $describe( '/staff/contact' )['current'];
check( 'A permitted viewer can edit the guarded page', 0 < ( $staff['id'] ?? 0 ) && \SpacePress\Wp\ContentPages::pageId( '/staff/contact' ) === $staff['id'] );
$native = wp_insert_post(
	array(
		'post_type'   => 'page',
		'post_title'  => 'Independent',
		'post_status' => 'publish',
	)
);
eq( 'A native Page retains its editor beside app routes', $describe( '/independent/' )['current']['id'] ?? null, $native );
update_post_meta( $native, \SpacePress\Wp\ContentPages::META, '/staff/contact' );
eq( 'A backing Page cannot be edited by an alternate permalink', $describe( '/independent/' )['current'], null );
$site->actAs( 'editor' );
$result = $describe( '/notes/first/' );
eq(
	'Canonical article opens its editor by ID',
	$result['current'],
	array(
		'kind'       => 'record',
		'id'         => $note->ID,
		'collection' => 'notes',
		'postType'   => 'sp_notes',
		'actions'    => array( 'edit' ),
	)
);
eq( 'A dependency on the article does not make the homepage editable', $describe( '/' )['current'], null );
$about = \SpacePress\Wp\ContentPages::pageId( 'id:company.about' );
check( 'The stored Markdown Page exists', is_int( $about ) && $about > 0 );
eq(
	'Markdown opens its stable Page',
	$describe( '/about' )['current'],
	array(
		'kind'       => 'record',
		'id'         => $about,
		'collection' => null,
		'postType'   => 'page',
		'actions'    => array( 'edit' ),
	)
);
eq( 'A guarded layout can withhold an editable Page', $describe( '/staff/contact' )['current'], null );
eq( 'Missing article stays unresolved', $describe( '/notes/missing' )['current'], null );
eq( 'A callback can hide a collection', in_array( 'restricted', array_column( $result['destinations'], 'id' ), true ), false );
eq( 'Editor may create notes', $result['destinations'][0]['actions'], array( 'read', 'create' ) );
eq( 'No extra authority in input', is_wp_error( $ability->execute( array( 'viewer' => 1 ) ) ), true );
eq( 'External URLs are rejected', is_wp_error( $describe( '//example.com' ) ), true );
$run = new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/journal/editing-describe/run' );
$run->set_query_params( array( 'input' => '{"path":"/notes/first"}' ) );
$answer = apply_filters( 'rest_post_dispatch', rest_do_request( $run ), rest_get_server(), $run );
eq( 'WordPress REST resolves the same record privately', array( $answer->get_status(), $answer->get_headers()['Cache-Control'] ?? null, json_decode( wp_json_encode( $answer->get_data() ), true )['current'] ?? null ), array( 200, 'private, no-store', $result['current'] ) );
$site->actAs( 'subscriber' );
$result = $describe( '/notes/first' );
eq( 'A reader cannot edit the article', $result['current'], null );
eq( 'A reader cannot create notes', $result['destinations'][0]['actions'], array( 'read' ) );
$site->actAs( null );
eq( 'Anonymous discovery is refused', is_wp_error( $describe( '/about' ) ), true );
$site->actAs( 'editor' );
$uuid  = WP_Application_Passwords::get_user_application_passwords( get_current_user_id() )[0]['uuid'];
$scope = array(
	'write'     => false,
	'personal'  => false,
	'abilities' => array( 'journal/editing-describe', 'journal/notes-list' ),
);
eq( 'Scope the test editor to listing notes', \SpacePress\Wp\AgentScope::store( get_current_user_id(), $uuid, $scope ), true );
$GLOBALS['wp_rest_application_password_uuid'] = $uuid;
$limited                                      = $describe( '/notes/first' );
eq( 'A scoped editor sees only the allowed collection', array_column( $limited['destinations'], 'id' ), array( 'notes' ) );
eq( 'A read-only credential drops the editor’s create action', $limited['destinations'][0]['actions'], array( 'read' ) );
eq( 'A read-only credential drops the editor’s contextual action', $limited['current'], null );
finish( 'editing' );
