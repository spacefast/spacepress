<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$admin = var_export( dirname( __DIR__, 2 ) . '/runtime/admin/spacepress-admin.php', true );
$grant = array( 'role' => 'editor', 'contributor' => 'sp_contribute_guides' );
$site  = wpSite(
	'contributor-editor',
	array(
		'muPlugins' => array( 'admin' => "<?php require_once $admin;" ),
		'users'     => array( 'writer' => 'subscriber', 'peer' => 'subscriber', 'reviewer' => 'editor' ),
		'schema'    => array(
			'name'        => 'contributor-editor',
			'blocks'      => array(
				'contributor-editor/callout' => array(
					'tag'        => 'Callout',
					'component'  => 'components/Callout.tsx#Callout',
					'attributes' => array(
						'type' => array(
							'type' => 'string',
							'enum' => array( 'info', 'warning' ),
						),
					),
					'required'   => array( 'type' ),
					'children'   => true,
				),
			),
			'collections' => array(
				'guides' => array(
					'primaryKey' => 'id',
					'title'      => 'title',
					'content'    => 'body',
					'wp'         => array( 'postType' => 'sp_guides', 'groupKey' => 'group_sp_guides', 'metaPrefix' => 'sp_', 'fieldKeyPrefix' => 'sp_' ),
					'drafts'     => true,
					'revisions'  => true,
					'api'        => array( 'list' => true, 'get' => true, 'create' => true, 'update' => true, 'delete' => true ),
					'columns'    => array(
						'id'     => array( 'type' => 'integer', 'autoIncrement' => true ),
						'title'  => array( 'type' => 'text', 'notNull' => true ),
						'body'   => array( 'type' => 'richText' ),
						'summary' => array( 'type' => 'text' ),
						'status' => array( 'type' => 'text', 'enum' => array( 'draft', 'pending', 'published' ), 'system' => true ),
						'publishedAt' => array( 'type' => 'timestamp', 'system' => true ),
						'author' => array( 'type' => 'integer', 'readOnly' => true, 'system' => true ),
					),
					'access'     => array( 'read' => array( 'role' => 'anyone' ), 'create' => $grant, 'update' => $grant, 'delete' => array( 'role' => 'editor' ) ),
				),
			),
		),
	)
);

function editor_request( string $method, string $path, array $params = array() ): WP_REST_Response {
	$request = new WP_REST_Request( $method, "/wp/v2/$path" );
	if ( 'GET' === $method ) {
		$request->set_query_params( $params );
	} else {
		$request->set_header( 'Content-Type', 'application/json' );
		$request->set_body( wp_json_encode( $params ) );
	}

	return rest_do_request( $request );
}

$writer = get_userdata( $site->userId( 'writer' ) );
$writer->add_cap( 'sp_contribute' );
get_userdata( $site->userId( 'peer' ) )->add_cap( 'sp_contribute_guides' );
$site->actAs( 'writer' );
$type = editor_request( 'GET', 'types/sp_guides', array( 'context' => 'edit' ) )->get_data();
eq( 'Gutenberg discovers Notes on this collection', $type['supports']['editor'][0]['notes'] ?? null, true );
eq( 'Notes do not enable public comments', post_type_supports( 'sp_guides', 'comments' ), false );
$new = editor_request( 'POST', 'sp_guides', array( 'title' => 'Auto Draft', 'content' => '', 'status' => 'auto-draft' ) );
check( 'New opens a native auto-draft', 201 === $new->get_status(), $new->get_data() );
$id = $new->get_data()['id'] ?? 0;
if ( ! $id ) {
	finish( 'contributor editor' );
}
eq( 'the writer can edit the auto-draft', editor_request( 'GET', "sp_guides/$id", array( 'context' => 'edit' ) )->get_status(), 200 );
add_filter(
	'block_editor_settings_all',
	static function ( $settings, $context ) {
		$settings['testPost'] = $context->post->ID ?? null;

		return $settings;
	},
	10,
	2
);
$settings = editor_request( 'GET', 'editor/settings', array( 'post' => $id ) );
eq( 'editor settings use this exact post', $settings->get_data()['testPost'] ?? null, $id );
$assets = editor_request( 'GET', 'editor/assets', array( 'post' => $id ) );
check( 'writer can load Gutenberg', 200 === $assets->get_status() && ! empty( $assets->get_data()['scripts'] ), $assets->get_status() );
eq( 'unscoped editor access is still denied', editor_request( 'GET', 'editor/assets' )->get_status(), 403 );
$body = '<!-- wp:paragraph --><p>A draft</p><!-- /wp:paragraph -->';
$save = editor_request( 'POST', "sp_guides/$id", array( 'title' => 'First guide', 'content' => $body, 'status' => 'pending' ) );
check( 'submit for review preserves the blocks', 200 === $save->get_status() && 'pending' === get_post_status( $id ) && get_post( $id )->post_content === $body, $save->get_data() );
$query = array( 'type' => 'note', 'post' => $id, 'status' => 'all', 'context' => 'edit' );
$site->actAs( 'reviewer' );
$note = editor_request( 'POST', 'comments', array( 'post' => $id, 'type' => 'note', 'content' => 'Please add a screenshot.', 'status' => 'hold' ) );
check( 'reviewer can leave a private note', 201 === $note->get_status(), $note->get_data() );
$note_id = $note->get_data()['id'] ?? 0;
$site->actAs( 'writer' );
$notes = editor_request( 'GET', 'comments', $query );
check( 'the writer sees the reviewer note', 200 === $notes->get_status() && array( $note_id ) === array_column( $notes->get_data(), 'id' ), $notes->get_data() );
eq( 'reviewer contact and device details stay private', array_intersect( array_keys( $notes->get_data()[0] ?? array() ), array( 'author_email', 'author_ip', 'author_user_agent' ) ), array() );
$reply = editor_request( 'POST', 'comments', array( 'post' => $id, 'type' => 'note', 'content' => 'Added it.', 'parent' => $note_id, 'status' => 'hold' ) );
check( 'the contributor can reply', 201 === $reply->get_status() && $note_id === $reply->get_data()['parent'], $reply->get_data() );
foreach ( array( array( 'post' => array() ), array( 'post' => array( $id, 1 ) ), array( 'author_email' => 'private@example.test' ), array( 'search' => 'reviewer@example.test' ), array( 'type' => 'comment' ) ) as $params ) {
	eq( 'no broader comment queries', editor_request( 'GET', 'comments', $params + $query )->get_status(), 403 );
}
$site->actAs( 'peer' );
eq( 'another writer cannot read the notes', editor_request( 'GET', 'comments', $query )->get_status(), 403 );
eq( 'another writer cannot load editor settings', editor_request( 'GET', 'editor/settings', array( 'post' => $id ) )->get_status(), 403 );
eq( 'another writer cannot load editor assets', editor_request( 'GET', 'editor/assets', array( 'post' => $id ) )->get_status(), 403 );
$site->actAs( 'writer' );
[$status, $live] = $site->call( 'POST', '/guides', array( 'title' => 'Published guide', 'status' => 'published' ), 'reviewer' );
check( 'a reviewer can publish', 201 === $status, $live );
$live_id = $live['id'];
$site->actAs( 'writer' );
$patch = array( 'title' => 'A correction', '_rev' => \SpacePress\Wp\Rev::live( 'guides', $live_id ) );
\SpacePress\Wp\Staged::stage( 'guides', $live_id, $patch, \SpacePress\Wp\CoreAccess::viewer() );
$review = array( 'sp_review' => '1' );
eq( 'the writer cannot discover pending reviews', editor_request( 'GET', 'sp_guides', $review )->get_headers()['X-SpacePress-Proposals'] ?? null, null );
$site->actAs( 'reviewer' );
eq( 'ordinary lists omit review data', editor_request( 'GET', 'sp_guides' )->get_headers()['X-SpacePress-Proposals'] ?? null, null );
eq( 'the native list identifies pending suggestions', editor_request( 'GET', 'sp_guides', $review )->get_headers()['X-SpacePress-Proposals'] ?? null, (string) $live_id );
[$status, , $body] = \SpacePress\Wp\Facade::route( $site->plugin(), 'GET', '/guides', $review, '' );
eq( 'the dashboard list shows the same suggestions', json_decode( $body, true )['proposalIds'] ?? null, array( $live_id ) );
// An old editor can create an independent ordinary stage during a rollback.
$reviewer = \SpacePress\Wp\CoreAccess::viewer();
$preview = \SpacePress\Wp\Staged::preview( 'guides', $live_id, null, $reviewer );
$other = $site->plugin()->db()->store()->posts->stagedWrite( 'guides', $live_id, null, array( 'title' => 'Separate edit' ), $site->userId( 'reviewer' ) );
update_metadata( 'post', $other, \SpacePress\Wp\Staged::META, wp_slash( wp_json_encode( array( 'fields' => array( 'title' ) ) ) ) );
$shown = \SpacePress\Wp\Staged::previewed( 'guides', $live_id, $preview['token'] );
eq( 'the preview still shows the original proposal', $shown['row']['title'], 'A correction' );
try {
	\SpacePress\Wp\Staged::promote( 'guides', $live_id, $reviewer, $shown['_rev'] );
	check( 'the preview must not approve the other revision', false );
} catch ( \SpacePress\HttpError $e ) {
	eq( 'the preview cannot approve the other revision', $e->status, 409 );
}
$other_edit = \SpacePress\Wp\Staged::get( 'guides', $live_id, $reviewer );
eq( 'the newer stage remains independent', $other_edit['row']['title'], 'Separate edit' );
\SpacePress\Wp\Staged::discard( 'guides', $live_id, $reviewer, $other_edit['_rev'] );
eq( 'the proposal returns after the other edit is resolved', \SpacePress\Wp\Staged::proposal_ids( array( $live_id ) ), array( $live_id ) );
eq( 'the reviewer can move the post back to drafts', editor_request( 'POST', "sp_guides/$live_id", array( 'status' => 'draft' ) )->get_status(), 200 );
$changes = \SpacePress\Wp\Staged::compare( 'guides', $live_id, $reviewer );
\SpacePress\Wp\Staged::promote( 'guides', $live_id, $reviewer, $changes['_rev'] );
eq( 'accepting a suggestion preserves draft status', array( get_post( $live_id )->post_title, get_post_status( $live_id ) ), array( 'A correction', 'draft' ) );

// Contributor Markdown+JSX staging via REST (?format=markdown) and WordPress 7.2 Abilities.
[$status, $md_live] = $site->call(
	'POST',
	'/guides',
	array(
		'title'   => 'Contributor Guide',
		'body'    => \SpacePress\Sync\Markdown::toBlocks( "## Original\n\nLive guide text.\n" ),
		'summary' => 'Original summary',
		'status'  => 'published',
	),
	'reviewer'
);
check( 'reviewer publishes guide for contributor Markdown tests', 201 === $status, $md_live );
$md_guide_id = $md_live['id'];

$site->actAs( 'writer' );
eq( 'contributor is offered guides-stage-markdown', rest_do_request( new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/contributor-editor/guides-stage-markdown' ) )->get_status(), 200 );
eq( 'contributor is NOT offered guides-staged-promote', rest_do_request( new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/contributor-editor/guides-staged-promote' ) )->get_status(), 404 );
$writer_read = wp_get_ability( 'contributor-editor/guides-read-markdown' )->execute( array( 'id' => $md_guide_id ) );
check(
	'contributor reads published guide via guides-read-markdown',
	is_array( $writer_read )
		&& 'markdown' === ( $writer_read['format'] ?? null )
		&& str_contains( (string) ( $writer_read['content'] ?? '' ), '## Original' ),
	$writer_read
);
$writer_rev = (string) ( $writer_read['_rev'] ?? '' );

// Contributor cannot set non-title/content field (`summary`) or `takeover` via stage-markdown or frontmatter.
$bad_field = wp_get_ability( 'contributor-editor/guides-stage-markdown' )->execute(
	array(
		'id'      => $md_guide_id,
		'_rev'    => $writer_rev,
		'content' => "## Attempt\n",
		'fields'  => array( 'summary' => 'Blocked' ),
	)
);
eq( 'contributor cannot stage disallowed field via stage-markdown (403)', is_wp_error( $bad_field ) ? $bad_field->get_error_data()['status'] ?? null : null, 403 );
$bad_takeover = wp_get_ability( 'contributor-editor/guides-stage-markdown' )->execute(
	array(
		'id'       => $md_guide_id,
		'_rev'     => $writer_rev,
		'content'  => "## Attempt\n",
		'takeover' => true,
	)
);
eq( 'contributor cannot use takeover via stage-markdown (403)', is_wp_error( $bad_takeover ) ? $bad_takeover->get_error_data()['status'] ?? null : null, 403 );
$bad_doc_field = wp_get_ability( 'contributor-editor/guides-stage-markdown' )->execute(
	array(
		'id'       => $md_guide_id,
		'_rev'     => $writer_rev,
		'document' => "---\nsummary: Blocked via frontmatter\n---\n\n## Attempt\n",
	)
);
eq( 'contributor cannot stage disallowed field via document frontmatter (403)', is_wp_error( $bad_doc_field ) ? $bad_doc_field->get_error_data()['status'] ?? null : null, 403 );
$stale_bomb = wp_get_ability( 'contributor-editor/guides-stage-markdown' )->execute(
	array(
		'id'       => $md_guide_id,
		'_rev'     => 'stale-rev',
		'document' => "---\na: &a [\"x\"]\nb: [*a]\n---\n\nBody\n",
	)
);
eq( 'contributor stale _rev is checked (409) before YAML frontmatter parsing', is_wp_error( $stale_bomb ) ? $stale_bomb->get_error_data()['status'] ?? null : null, 409 );

// Contributor stages valid Markdown+JSX proposal with <Callout> via PATCH .../staged?format=markdown.
[$code, , $raw_resp] = \SpacePress\Wp\Facade::route(
	$site->plugin(),
	'PATCH',
	"/guides/$md_guide_id/staged",
	array( 'format' => 'markdown' ),
	(string) json_encode(
		array(
			'_rev'  => $writer_rev,
			'title' => 'Contributor Proposed Guide',
			'body'  => "## Proposed\n\n<Callout type=\"info\">\nSuggested **change**.\n</Callout>\n",
		)
	)
);
$staged_json = json_decode( (string) $raw_resp, true );
check(
	'contributor stages Markdown+JSX proposal via PATCH /guides/<id>/staged?format=markdown',
	200 === $code
		&& 'markdown' === ( $staged_json['format'] ?? null )
		&& 'Contributor Proposed Guide' === ( $staged_json['data']['row']['title'] ?? null )
		&& str_contains( (string) ( $staged_json['data']['row']['body'] ?? '' ), '<Callout type="info">' ),
	$staged_json
);
check( 'live guide stays untouched during contributor proposal', str_contains( (string) get_post( $md_guide_id )->post_content, 'Live guide text.' ) );

// Contributor updates their own proposal via guides-stage-markdown ability (must pass updated staged _rev).
$stale_prop = wp_get_ability( 'contributor-editor/guides-stage-markdown' )->execute(
	array(
		'id'      => $md_guide_id,
		'_rev'    => $writer_rev,
		'content' => "## Stale\n",
	)
);
eq( 'contributor stage-markdown rejects stale _rev (409)', is_wp_error( $stale_prop ) ? $stale_prop->get_error_data()['status'] ?? null : null, 409 );
$prop_rev   = (string) ( $staged_json['data']['_rev'] ?? '' );
$prop_stage_raw = wp_get_ability( 'contributor-editor/guides-stage-markdown' )->execute(
	array(
		'id'      => $md_guide_id,
		'_rev'    => $prop_rev,
		'content' => "## Proposed v2\n\n<Callout type=\"warning\">\nRefined **change**.\n</Callout>\n",
	)
);
$prop_stage     = is_wp_error( $prop_stage_raw ) ? $prop_stage_raw : json_decode( (string) wp_json_encode( $prop_stage_raw ), true );
check(
	'contributor updates proposal via guides-stage-markdown ability',
	is_array( $prop_stage )
		&& str_contains( (string) ( $prop_stage['row']['body'] ?? '' ), '## Proposed v2' )
		&& str_contains( (string) ( $prop_stage['row']['body'] ?? '' ), '<Callout type="warning">' ),
	$prop_stage
);

// Another contributor cannot read or overwrite writer's proposal.
$site->actAs( 'peer' );
$peer_read = wp_get_ability( 'contributor-editor/guides-read-markdown' )->execute(
	array(
		'id'     => $md_guide_id,
		'staged' => true,
	)
);
eq( 'peer contributor cannot read another writer\'s staged proposal (404)', is_wp_error( $peer_read ) ? $peer_read->get_error_data()['status'] ?? null : null, 404 );

// Reviewer reviews and promotes the contributor's Markdown+JSX proposal.
$site->actAs( 'reviewer' );
$review_md = wp_get_ability( 'contributor-editor/guides-read-markdown' )->execute(
	array(
		'id'     => $md_guide_id,
		'staged' => true,
	)
);
check(
	'reviewer reads contributor proposal via guides-read-markdown (staged: true)',
	is_array( $review_md )
		&& str_contains( (string) ( $review_md['content'] ?? '' ), '## Proposed v2' ),
	$review_md
);
\SpacePress\Wp\Staged::promote( 'guides', $md_guide_id, \SpacePress\Wp\CoreAccess::viewer(), $review_md['_rev'] );
check(
	'reviewer promoting contributor Markdown+JSX proposal publishes converted Gutenberg blocks',
	'Contributor Proposed Guide' === get_post( $md_guide_id )->post_title
		&& str_contains( (string) get_post( $md_guide_id )->post_content, '<!-- wp:contributor-editor/callout' )
		&& 1 === preg_match( '/Refined <(b|strong)>change<\/\1>\./', (string) get_post( $md_guide_id )->post_content ),
	get_post( $md_guide_id )->post_content
);

$site->actAs( 'writer' );
$writer->remove_cap( 'sp_contribute' );
eq( 'revocation blocks the next settings request', editor_request( 'GET', 'editor/settings', array( 'post' => $id ) )->get_status(), 403 );
eq( 'revocation blocks the next assets request', editor_request( 'GET', 'editor/assets', array( 'post' => $id ) )->get_status(), 403 );
eq( 'revocation blocks the next notes request', editor_request( 'GET', 'comments', $query )->get_status(), 403 );
finish( 'contributor editor' );
