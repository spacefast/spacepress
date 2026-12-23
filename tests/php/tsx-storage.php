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
	$req->set_body_params( $params );
	return rest_do_request( $req );
};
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
$cleared             = $block['attrs'];
$cleared[ $heading ] = '';
$cleared[ $list ]    = array( 'Print', '' );
$html                = $rest(
	'POST',
	'block-renderer/' . $block['blockName'],
	array(
		'post_id'    => $id,
		'context'    => 'edit',
		'spEdit'     => 1,
		'attributes' => $cleared,
	)
)->get_data()['rendered'] ?? '';
check( 'Emptied text and a new list item keep their marks, so both can be typed into', 1 === preg_match( '~<h1>\x{2063}[^<]*\x{2062}\x{2064}</h1>~u', $html ) && 1 === preg_match( '~<p>\x{2063}[^<]*\x{2062}\x{2064}</p>~u', $html ), $html );
$save                      = static fn ( array $doc ) => $rest( 'POST', "sp-tsx-pages/$id", array( 'content' => serialize_block( $doc ) ) );
$invalid                   = $block;
$invalid['attrs'][ $link ] = "java\tscript:alert(1)";
eq( 'Unsafe protocols are rejected by the editor save', $save( $invalid )->get_status(), 422 );
$invalid                   = $block;
$invalid['attrs'][ $list ] = array();
eq( 'A list cannot lose its last typed item', $save( $invalid )->get_status(), 422 );
$invalid                       = $block;
$invalid['attrs']['_spSource'] = str_repeat( '0', 64 );
eq( 'A stale tab cannot replace the active source version', $save( $invalid )->get_status(), 422 );
$older = $block;
unset( $older['attrs'][ $link ] );
eq( 'A save that lost a field is refused, never filled in', $save( $older )->get_status(), 422 );
eq( 'A failed edit leaves the previous document intact', get_post( $id )->post_content, $original->post_content );
$save_result = $save( $block );
eq( 'Gutenberg saves the literal edits', $save_result->get_status(), 200 );
eq( 'The saved text is live without a rebuild', EditableTsx::text( $route, $heading, 'Studio hours' ), $block['attrs'][ $heading ] );
$change = EditableTsx::changes()['records'][0] ?? array();
eq( 'Only the changed heading is sent to source sync', (array) ( $change['overrides'] ?? array() ), array( $heading => $block['attrs'][ $heading ] ) );
$revisions = wp_get_post_revisions( $id, array( 'order' => 'ASC' ) );
$before    = reset( $revisions );
eq( 'The initial page is retained as a revision', $before->post_content ?? null, $original->post_content );
wp_restore_post_revision( $before->ID );
eq( 'Restoring the original revision also reverts an earlier sync', (array) ( EditableTsx::changes()['records'][0]['overrides'] ?? array() ), array( $heading => 'Studio hours' ) );
// A newer compiler finds a field that this document was saved without.
$current = parse_blocks( get_post( $id )->post_content )[0];
$older   = $current;
unset( $older['attrs'][ $link ] );
$GLOBALS['wpdb']->update( $GLOBALS['wpdb']->posts, array( 'post_content' => serialize_block( $older ) ), array( 'ID' => $id ) );
clean_post_cache( $id );
$pending = wp_json_encode( EditableTsx::changes()['records'] );
eq( 'Opening an older document keeps its post', EditableTsx::ensure_post( $route ), $id );
$opened = parse_blocks( get_post( $id )->post_content )[0]['attrs'];
eq( 'A newly found field starts at its value in the code', $opened[ $link ] ?? null, '/about' );
eq( 'The saved fields are untouched', array_diff_key( $opened, array( $link => '' ) ), $older['attrs'] );
eq( 'Finding a field is not an edit to sync', wp_json_encode( EditableTsx::changes()['records'] ), $pending );
