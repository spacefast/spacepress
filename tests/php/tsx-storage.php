<?php

declare(strict_types=1);

use SpacePress\Wp\AppRouter;
use SpacePress\Wp\EditableTsx;
use SpacePress\Wp\Editing;

$route = AppRouter::instance()->editable_tsx_route( '/studio/' );
$id    = EditableTsx::ensure_post( $route );
eq( 'Reopening a React page reuses its private revision history', EditableTsx::ensure_post( $route ), $id );
eq( 'The current record points to the React page', Editing::describe( '/studio/' )['current']['id'] ?? null, $id );
eq( 'Opening the editor produces no edits to sync', EditableTsx::changes()['records'], array() );
$original = get_post( $id );
eq( 'No new public WP page', array( $original->post_type, $original->post_status ), array( EditableTsx::POST_TYPE, 'private' ) );
$block   = parse_blocks( $original->post_content )[0];
$heading = array_search( 'Studio hours', $block['attrs'], true );
$link    = array_search( '/about', $block['attrs'], true );
$list    = array_search( array( 'Print', 'Bind' ), $block['attrs'], true );
check( 'The mapped list is editable', is_string( $list ) && 'list' === ( EditableTsx::blocks()[ $block['blockName'] ]['fields'][ $list ]['kind'] ?? null ) );
$rest   = static function ( string $method, string $endpoint, array $params = array() ): WP_REST_Response {
	$req = new WP_REST_Request( $method, '/wp/v2/' . $endpoint );
	if ( 'GET' === $method ) {
		$req->set_query_params( $params );
	} else {
		$req->set_body_params( $params );
	}

	return rest_do_request( $req );
};
$read   = static fn () => $rest( 'GET', "sp-tsx-pages/$id", array( 'context' => 'edit' ) )->get_data();
$editor = get_current_user_id();
wp_set_current_user( 0 );
eq( 'An anonymous reader cannot retrieve the backing document', $rest( 'GET', "sp-tsx-pages/$id" )->get_status(), 401 );
eq( 'An anonymous reader cannot open the editor', EditableTsx::ensure_post( $route ), null );
wp_set_current_user( $editor );
eq( 'Pasting an editor block in another post never executes the route', do_blocks( $original->post_content ), '' );
$block['attrs'][ $heading ] = 'Open "today" & tomorrow';
$preview_attrs              = $block['attrs'];
$preview_attrs[ array_search( 'Upcoming classes', $preview_attrs, true ) ] = 'Open workshops';
$preview_attrs[ array_search( '/poster.png', $preview_attrs, true ) ]      = '/spring.png';
$preview_attrs[ array_search( 'Class poster', $preview_attrs, true ) ]     = 'Spring poster';
$preview = $rest(
	'POST',
	'block-renderer/' . $block['blockName'],
	array(
		'post_id'    => $id,
		'context'    => 'edit',
		'spEdit'     => 1,
		'attributes' => $preview_attrs,
	)
);
$html    = $preview->get_data()['rendered'] ?? '';
check( 'The block preview marks edited text inside the actual component', str_contains( $html, '<main><h1>' ) && str_contains( $html, "\u{2063}" ) && str_contains( $html, 'tomorrow' ), $preview->get_data() );
check( 'Image and component props reach the compiled elements', str_contains( $html, '<h2>' ) && str_contains( $html, 'Open workshops' ) && str_contains( $html, '/spring.png' ) && str_contains( $html, 'Spring poster' ), $html );
eq( 'Preview changes never reach the live route', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Studio hours' );
$initial = $read();
$save    = static fn ( array $doc, array $copy ) => $rest(
	'POST',
	"sp-tsx-pages/$id",
	array(
		'content' => serialize_block( $doc ),
		'_rev'    => $copy['_rev'],
	)
);
$site->actAs( 'subscriber' );
eq( 'A revision token grants no write permission', $save( $block, $initial )->get_status(), 403 );
wp_set_current_user( $editor );
$invalid                   = $block;
$invalid['attrs'][ $link ] = "java\tscript:alert(1)";
eq( 'Unsafe protocols are rejected by the editor save', $save( $invalid, $initial )->get_status(), 422 );
$invalid                   = $block;
$invalid['attrs'][ $list ] = array();
eq( 'A list cannot lose its last typed item', $save( $invalid, $initial )->get_status(), 422 );
$invalid                       = $block;
$invalid['attrs']['_spSource'] = str_repeat( '0', 64 );
eq( 'A stale tab cannot replace the active source version', $save( $invalid, $initial )->get_status(), 422 );
eq( 'A failed edit leaves the previous document intact', get_post( $id )->post_content, $original->post_content );
$save_result = $save( $block, $initial );
eq( 'Gutenberg saves the literal edits', $save_result->get_status(), 200 );
eq( 'The saved text is live without a rebuild', EditableTsx::text( $route, $heading, 'Studio hours' ), $block['attrs'][ $heading ] );
$change = EditableTsx::changes()['records'][0] ?? array();
eq( 'Only the changed heading is sent to source sync', (array) ( $change['overrides'] ?? array() ), array( $heading => $block['attrs'][ $heading ] ) );
$revisions = wp_get_post_revisions( $id, array( 'order' => 'ASC' ) );
$before    = reset( $revisions );
eq( 'The initial page is retained as a revision', $before->post_content ?? null, $original->post_content );
// Keep two open copies from the first save, then undo the heading in the original editor.
$edited = $save_result->get_data();
check( 'The save response advances the editing revision', is_string( $edited['_rev'] ?? null ) && $edited['_rev'] !== $initial['_rev'] );
$second = $site->addUser( 'second-editor', 'editor' );
wp_set_current_user( $second );
$other = $read();
eq( 'The second editor can read the same document', $other['content']['raw'], $edited['content']['raw'] );
wp_set_current_user( $editor );
$undo                      = parse_blocks( $edited['content']['raw'] )[0];
$undo['attrs'][ $heading ] = 'Studio hours';
eq( 'A fresh save can undo the heading', $save( $undo, $edited )->get_status(), 200 );
$current   = $read();
$paragraph = array_search( 'Visit on Saturday', $undo['attrs'], true );
$history   = array_keys( wp_get_post_revisions( $id ) );
foreach ( array(
	$editor => $edited,
	$second => $other,
) as $user => $copy ) {
	wp_set_current_user( $user );
	$stale                        = parse_blocks( $copy['content']['raw'] )[0];
	$stale['attrs'][ $paragraph ] = 'Visit on Sunday';
	$result                       = $save( $stale, $copy );
	eq( "Editor $user cannot restore a stale heading with a paragraph edit", $result->get_status(), 409 );
	eq( 'The conflict identifies the outdated document', $result->get_data()['code'] ?? null, 'sp_stale_revision' );
	check( 'The editor gets recovery instructions', str_contains( $result->get_data()['message'] ?? '', 'reload' ) );
	eq( 'No change to the stored document', get_post( $id )->post_content, $current['content']['raw'] );
	eq( 'No new revision', array_keys( wp_get_post_revisions( $id ) ), $history );
	eq( 'The public heading stays reverted', EditableTsx::text( $route, $heading, 'Studio hours' ), 'Studio hours' );
	eq( 'The public paragraph stays unchanged', EditableTsx::text( $route, $paragraph, 'Visit on Saturday' ), 'Visit on Saturday' );
	eq( 'Only the revert is pending for export', (array) EditableTsx::changes()['records'][0]['overrides'], array( $heading => 'Studio hours' ) );
}
$current                    = $read();
$fresh                      = parse_blocks( $current['content']['raw'] )[0];
$fresh['attrs'][ $heading ] = 'Weekend hours';
$content_only               = static fn ( array $doc ) => $rest( 'POST', "sp-tsx-pages/$id", array( 'content' => serialize_block( $doc ) ) );
eq( 'A stale content-only write also conflicts', $content_only( $stale )->get_status(), 409 );
$missing                    = $fresh;
unset( $missing['attrs']['_rev'] );
eq( 'A missing revision cannot bypass the guard', $content_only( $missing )->get_status(), 409 );
eq( 'Undo does not revive the initial revision token', $save( $fresh, $initial )->get_status(), 409 );
eq( 'An existing content-only writer can save after reloading', $content_only( $fresh )->get_status(), 200 );
wp_set_current_user( $editor );
wp_restore_post_revision( $before->ID );
eq( 'Restoring the original revision also reverts an earlier sync', (array) ( EditableTsx::changes()['records'][0]['overrides'] ?? array() ), array( $heading => 'Studio hours' ) );

$restored = $read();
eq( 'Restoring a revision never revives its previous edit token', $save( $block, $initial )->get_status(), 409 );

// Core submits per-user autosaves without the post's extra REST fields.
$autosave = $rest( 'POST', "sp-tsx-pages/$id/autosaves", array( 'content' => serialize_block( $fresh ) ) );
eq( 'Gutenberg can keep a private autosave', $autosave->get_status(), 200 );
eq( 'An autosave does not advance the live revision', $read()['_rev'], $restored['_rev'] );
