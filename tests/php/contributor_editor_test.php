<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$admin = var_export( dirname( __DIR__, 2 ) . '/runtime/admin/spacepress-admin.php', true );
$grant = array( 'role' => 'editor', 'contributor' => 'sp_contribute_guides' );
$site  = wpSite(
	'contributor-editor',
	array(
		'muPlugins' => array(
			'admin' => "<?php require_once $admin;",
			'rules' => '<?php namespace SpacePressApp; function bulletins__verifiedBadge_read( $ctx ) { $fc = $ctx->p["data"]->p["factChecked"] ?? null; return $fc instanceof \SpacePress\JsObject && true === ( $fc->p["current"] ?? null ); }',
		),
		'users'     => array( 'writer' => 'subscriber', 'peer' => 'subscriber', 'reviewer' => 'editor' ),
		'schema'    => array(
			'name'        => 'contributor-editor',
			'files'       => array(
				'decks' => array(
					'accept'   => array( 'text/plain' ),
					'maxBytes' => 1048576,
					'access'   => array(
						'read'   => array( 'role' => 'anyone' ),
						'create' => array( 'role' => 'editor' ),
						'delete' => array( 'role' => 'editor' ),
					),
				),
			),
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
				'people'    => array(
					'primaryKey' => 'id',
					'title'      => 'name',
					'wp'         => array( 'postType' => 'sp_people', 'groupKey' => 'group_sp_people', 'metaPrefix' => 'sp_', 'fieldKeyPrefix' => 'sp_' ),
					'api'        => array( 'list' => true, 'get' => true, 'create' => true, 'update' => true, 'delete' => true ),
					'columns'    => array(
						'id'   => array( 'type' => 'integer', 'autoIncrement' => true ),
						'name' => array( 'type' => 'text', 'notNull' => true ),
						'role' => array( 'type' => 'text' ),
					),
					'access'     => array( 'read' => array( 'role' => 'anyone' ), 'create' => array( 'role' => 'editor' ), 'update' => array( 'role' => 'editor' ), 'delete' => array( 'role' => 'editor' ) ),
				),
				'guides'    => array(
					'primaryKey' => 'id',
					'title'      => 'title',
					'content'    => 'body',
					'wp'         => array( 'postType' => 'sp_guides', 'groupKey' => 'group_sp_guides', 'metaPrefix' => 'sp_', 'fieldKeyPrefix' => 'sp_' ),
					'drafts'     => true,
					'revisions'  => true,
					'api'        => array( 'list' => true, 'get' => true, 'create' => true, 'update' => true, 'delete' => true ),
					'columns'    => array(
						'id'            => array( 'type' => 'integer', 'autoIncrement' => true ),
						'title'         => array( 'type' => 'text', 'notNull' => true ),
						'body'          => array( 'type' => 'richText' ),
						'summary'       => array( 'type' => 'text' ),
						'dek'           => array(
							'type'   => 'text',
							'access' => array(
								'update'  => array( 'role' => 'editor' ),
								'propose' => $grant,
							),
						),
						'category'      => array( 'type' => 'text' ),
						'factChecked'   => array(
							'type'        => 'attestation',
							'attestation' => array(
								'by'     => 'people',
								'tracks' => array( 'title', 'body' ),
							),
							'access'      => array(
								'create'  => array( 'role' => 'editor' ),
								'update'  => array( 'role' => 'editor' ),
								'propose' => array( 'allow' => false ),
							),
						),
						'legalApproved' => array(
							'type'        => 'attestation',
							'attestation' => array(
								'by'     => null,
								'tracks' => array( 'title' ),
							),
							'access'      => array(
								'create' => array( 'role' => 'editor' ),
								'update' => array( 'role' => 'editor' ),
							),
						),
						'deck'          => array(
							'type'   => 'file',
							'bucket' => 'decks',
						),
						'deckReviewed'  => array(
							'type'        => 'attestation',
							'attestation' => array(
								'by'     => 'people',
								'tracks' => array( 'deck' ),
							),
							'access'      => array(
								'create' => array( 'role' => 'editor' ),
								'update' => array( 'role' => 'editor' ),
							),
						),
						'reviewedAt'    => array( 'type' => 'timestamp' ),
						'metaCheck'     => array(
							'type'        => 'attestation',
							'attestation' => array(
								'by'     => 'people',
								'tracks' => array( 'body', 'reviewedAt' ),
							),
							'access'      => array(
								'create' => array( 'role' => 'editor' ),
								'update' => array( 'role' => 'editor' ),
							),
						),
						'status'        => array( 'type' => 'text', 'enum' => array( 'draft', 'pending', 'published' ), 'system' => true ),
						'publishedAt'   => array( 'type' => 'timestamp', 'system' => true ),
						'author'        => array( 'type' => 'integer', 'readOnly' => true, 'system' => true ),
					),
					'access'     => array( 'read' => array( 'role' => 'anyone' ), 'create' => $grant, 'update' => $grant, 'delete' => array( 'role' => 'editor' ) ),
				),
				'bulletins' => array(
					'primaryKey' => 'id',
					'title'      => 'title',
					'content'    => 'body',
					'wp'         => array( 'postType' => 'sp_bulletins', 'groupKey' => 'group_sp_bulletins', 'metaPrefix' => 'sp_', 'fieldKeyPrefix' => 'sp_' ),
					'drafts'     => true,
					'revisions'  => true,
					'api'        => array( 'list' => true, 'get' => true, 'create' => true, 'update' => true, 'delete' => true ),
					'columns'    => array(
						'id'          => array( 'type' => 'integer', 'autoIncrement' => true ),
						'title'       => array(
							'type'    => 'text',
							'notNull' => true,
							'access'  => array(
								'propose' => array( 'allow' => false ),
							),
						),
						'body'          => array( 'type' => 'richText' ),
						'factChecked'   => array(
							'type'        => 'attestation',
							'attestation' => array(
								'by'     => 'people',
								'tracks' => array( 'title', 'body' ),
							),
							'access'      => array(
								'create' => array( 'role' => 'editor' ),
								'update' => array( 'role' => 'editor' ),
							),
						),
						'verifiedBadge' => array(
							'type'   => 'text',
							'access' => array(
								'read' => array( 'fn' => 'bulletins__verifiedBadge_read' ),
							),
						),
						'status'        => array( 'type' => 'text', 'enum' => array( 'draft', 'pending', 'published' ), 'system' => true ),
						'publishedAt' => array( 'type' => 'timestamp', 'system' => true ),
						'author'      => array( 'type' => 'integer', 'readOnly' => true, 'system' => true ),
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

// ================================================================ Schema-driven Contributor propose + Attestations
[$p_status, $person] = $site->call( 'POST', '/people', array( 'name' => 'Dr. Ada Lovelace', 'role' => 'Fact Checker' ), 'reviewer' );
check( 'reviewer creates person for attestation reference', 201 === $p_status, $person );
$person_id = $person['id'];

[$a_status, $att_live] = $site->call(
	'POST',
	'/guides',
	array(
		'title'    => 'Verified Guide',
		'body'     => \SpacePress\Sync\Markdown::toBlocks( "## Verified\n\nChecked facts.\n" ),
		'dek'      => 'Original dek',
		'category' => 'science',
		'status'   => 'published',
	),
	'reviewer'
);
check( 'reviewer publishes guide for propose and attestation tests', 201 === $a_status, $att_live );
$att_id = $att_live['id'];

// 1. Contributor can propose a field with propose: "contributor" (`dek`), even though its update rule is "editor".
$site->actAs( 'writer' );
eq( 'contributor is NOT offered guides-attest ability', rest_do_request( new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/contributor-editor/guides-attest' ) )->get_status(), 404 );
$att_rev              = \SpacePress\Wp\Rev::live( 'guides', $att_id );
[$st_dek, , $dek_raw] = \SpacePress\Wp\Facade::route(
	$site->plugin(),
	'PATCH',
	"/guides/$att_id/staged",
	array(),
	(string) json_encode(
		array(
			'_rev' => $att_rev,
			'dek'  => 'Proposed clearer dek',
		)
	)
);
$dek_json             = json_decode( (string) $dek_raw, true );
check(
	'contributor can propose field with propose: "contributor" via PATCH /staged',
	200 === $st_dek && 'Proposed clearer dek' === ( $dek_json['data']['row']['dek'] ?? null ),
	$dek_json
);

// Contributor can also propose `dek` via stage-markdown (`fields` and `document` frontmatter) and see it in compare.
$dek_rev     = (string) ( $dek_json['data']['_rev'] ?? '' );
$md_dek_res  = wp_get_ability( 'contributor-editor/guides-stage-markdown' )->execute(
	array(
		'id'       => $att_id,
		'_rev'     => $dek_rev,
		'document' => "---\ndek: Proposed via frontmatter\n---\n\n## Verified\n\nChecked facts.\n",
	)
);
$md_dek_json = is_wp_error( $md_dek_res ) ? $md_dek_res : json_decode( (string) wp_json_encode( $md_dek_res ), true );
check(
	'contributor can propose field with propose: "contributor" via stage-markdown document frontmatter',
	is_array( $md_dek_json ) && 'Proposed via frontmatter' === ( $md_dek_json['row']['dek'] ?? null ),
	$md_dek_json
);
$cmp_writer = \SpacePress\Wp\Staged::compare( 'guides', $att_id, \SpacePress\Wp\CoreAccess::viewer() );
$cmp_fields = array_column( $cmp_writer['changes'] ?? array(), 'field' );
check( 'Staged::compare includes proposed dek field', in_array( 'dek', $cmp_fields, true ), $cmp_writer );

// Contributor CANNOT propose editor-only attestation field (`factChecked`, propose: false) or field omitting propose (`category`).
$dek_rev2 = (string) ( $md_dek_json['_rev'] ?? '' );
$route_status = static function ( string $method, string $path, array $body ) use ( $site ): int {
	try {
		[$code] = \SpacePress\Wp\Facade::route( $site->plugin(), $method, $path, array(), (string) json_encode( $body ) );

		return $code;
	} catch ( \SpacePress\HttpError $e ) {
		return $e->status;
	}
};
foreach ( array(
	'factChecked (propose: false)' => array( '_rev' => $dek_rev2, 'factChecked' => array( 'by' => $person_id ) ),
	'category (propose omitted)'   => array( '_rev' => $dek_rev2, 'category' => 'tampered' ),
) as $label => $bad_patch ) {
	eq( "contributor cannot propose $label (403)", $route_status( 'PATCH', "/guides/$att_id/staged", $bad_patch ), 403 );
}

// Explicit propose: false on `title` overrides the default title proposability.
[$b_status, $bulletin] = $site->call(
	'POST',
	'/bulletins',
	array(
		'title'  => 'Locked Title',
		'body'   => \SpacePress\Sync\Markdown::toBlocks( "Body.\n" ),
		'status' => 'published',
	),
	'reviewer'
);
check( 'reviewer publishes bulletin with title propose: false', 201 === $b_status, $bulletin );
$site->actAs( 'writer' );
$b_rev = \SpacePress\Wp\Rev::live( 'bulletins', $bulletin['id'] );
eq( 'propose: false on title rejects contributor proposal (403)', $route_status( 'PATCH', "/bulletins/{$bulletin['id']}/staged", array( '_rev' => $b_rev, 'title' => 'Blocked Title Change' ) ), 403 );
eq( 'body without propose: false stays proposable on the same collection (200)', $route_status( 'PATCH', "/bulletins/{$bulletin['id']}/staged", array( '_rev' => $b_rev, 'body' => \SpacePress\Sync\Markdown::toBlocks( "Allowed body edit.\n" ) ) ), 200 );

// Reviewer promotes contributor's dek proposal.
$site->actAs( 'reviewer' );
\SpacePress\Wp\Staged::promote( 'guides', $att_id, \SpacePress\Wp\CoreAccess::viewer(), $dek_rev2 );
[, $after_dek] = $site->call( 'GET', "/guides/$att_id", null, 'reviewer' );
eq( 'promoted dek proposal updates live post', $after_dek['dek'] ?? null, 'Proposed via frontmatter' );

// 2. Attesting a post via PATCH sets current: true with by, at, revision (no digest leaked).
[$st_att, $attested] = $site->call(
	'PATCH',
	"/guides/$att_id",
	array(
		'factChecked' => array( 'by' => $person_id ),
	),
	'reviewer'
);
check(
	'PATCH attestation stamps current: true with by, at, revision and omits digest',
	200 === $st_att
		&& is_array( $attested['factChecked'] ?? null )
		&& $person_id === ( $attested['factChecked']['by'] ?? null )
		&& is_string( $attested['factChecked']['at'] ?? null )
		&& '' !== $attested['factChecked']['at']
		&& is_int( $attested['factChecked']['revision'] ?? null )
		&& $attested['factChecked']['revision'] > 0
		&& true === ( $attested['factChecked']['current'] ?? null )
		&& ! array_key_exists( 'digest', $attested['factChecked'] ),
	$attested['factChecked'] ?? $attested
);
$first_rev_id = $attested['factChecked']['revision'];
$first_at     = $attested['factChecked']['at'];

// Non-existent `by` ref target ID is rejected on write.
[$bad_ref_status] = $site->call(
	'PATCH',
	"/guides/$att_id",
	array(
		'factChecked' => array( 'by' => 999999 ),
	),
	'reviewer'
);
eq( 'attestation rejects nonexistent by reference target (409)', $bad_ref_status, 409 );

// `with: { factChecked: true }` populates `by` with the target `people` row, and `columns` projection still computes `current`.
[, $with_att] = $site->call( 'GET', "/guides/$att_id", null, 'reviewer', array( 'with' => 'factChecked' ) );
check(
	'GET ?with=factChecked populates by with target person row and keeps current: true',
	is_array( $with_att['factChecked']['by'] ?? null )
		&& 'Dr. Ada Lovelace' === ( $with_att['factChecked']['by']['name'] ?? null )
		&& true === ( $with_att['factChecked']['current'] ?? null ),
	$with_att['factChecked'] ?? $with_att
);
$site->actAs( 'reviewer' );
$projected_row = $site->plugin()->db()->findMany(
	'guides',
	array(
		'where'   => array( 'id' => $att_id ),
		'columns' => array( 'id' => true, 'factChecked' => true ),
	),
	\SpacePress\Wp\CoreAccess::viewer()
)[0] ?? array();
check(
	'columns projection omitting tracked fields still computes current: true accurately',
	true === ( $projected_row['factChecked']['current'] ?? null )
		&& ! array_key_exists( 'body', $projected_row ),
	$projected_row
);

// Core REST /wp/v2/sp_guides/<id> returns hydrated attestation (current, no digest).
$core_att_resp = editor_request( 'GET', "sp_guides/$att_id" );
$core_att_raw  = $core_att_resp->get_data()['meta']['factChecked'] ?? null;
$core_att      = null === $core_att_raw ? null : json_decode( (string) wp_json_encode( $core_att_raw ), true );
check(
	'core REST /wp/v2 meta exposes hydrated attestation without digest',
	200 === $core_att_resp->get_status()
		&& is_array( $core_att )
		&& $person_id === ( $core_att['by'] ?? null )
		&& true === ( $core_att['current'] ?? null )
		&& ! array_key_exists( 'digest', $core_att ),
	$core_att
);

// 3. Editing a non-tracked field (`category`) keeps `current: true`.
[$st_cat, $after_cat] = $site->call( 'PATCH', "/guides/$att_id", array( 'category' => 'physics' ), 'reviewer' );
check(
	'editing a non-tracked field keeps attestation current: true',
	200 === $st_cat
		&& 'physics' === ( $after_cat['category'] ?? null )
		&& true === ( $after_cat['factChecked']['current'] ?? null )
		&& $first_rev_id === ( $after_cat['factChecked']['revision'] ?? null ),
	$after_cat['factChecked'] ?? $after_cat
);

// 4. Editing WordPress `footnotes` post meta flips `current: false` (because `body` is tracked) without losing history!
update_post_meta( $att_id, 'footnotes', wp_slash( wp_json_encode( array( array( 'id' => 'fn-1', 'content' => 'New source citation' ) ) ) ) );
[, $after_fn] = $site->call( 'GET', "/guides/$att_id", null, 'reviewer' );
check(
	'editing post footnotes flips current: false while preserving by, at, revision',
	false === ( $after_fn['factChecked']['current'] ?? null )
		&& $person_id === ( $after_fn['factChecked']['by'] ?? null )
		&& $first_at === ( $after_fn['factChecked']['at'] ?? null )
		&& $first_rev_id === ( $after_fn['factChecked']['revision'] ?? null ),
	$after_fn['factChecked'] ?? $after_fn
);
delete_post_meta( $att_id, 'footnotes' );
[, $restored_fn] = $site->call( 'GET', "/guides/$att_id", null, 'reviewer' );
eq( 'restoring footnotes restores current: true', $restored_fn['factChecked']['current'] ?? null, true );

// Editing a tracked field (`body`) flips `current: false` without losing attestation history.
[$st_body, $after_body] = $site->call(
	'PATCH',
	"/guides/$att_id",
	array( 'body' => \SpacePress\Sync\Markdown::toBlocks( "## Verified\n\nUpdated claim needing re-check.\n" ) ),
	'reviewer'
);
check(
	'editing a tracked field flips current: false while preserving by, at, revision',
	200 === $st_body
		&& false === ( $after_body['factChecked']['current'] ?? null )
		&& $person_id === ( $after_body['factChecked']['by'] ?? null )
		&& $first_at === ( $after_body['factChecked']['at'] ?? null )
		&& $first_rev_id === ( $after_body['factChecked']['revision'] ?? null ),
	$after_body['factChecked'] ?? $after_body
);

// 5. Re-attesting via `<app>/<kind>-attest` WordPress 7.2 Ability flips `current` back to `true` on the new revision,
//    while anonymous (401) and contributor (403) callers fail closed.
$site->actAs( null );
$anon_att = wp_get_ability( 'contributor-editor/guides-attest' )->execute(
	array(
		'id'    => $att_id,
		'field' => 'factChecked',
		'by'    => $person_id,
	)
);
eq( 'anonymous caller to guides-attest fails closed (401)', is_wp_error( $anon_att ) ? $anon_att->get_error_data()['status'] ?? null : null, 401 );

$site->actAs( 'writer' );
$writer_att = wp_get_ability( 'contributor-editor/guides-attest' )->execute(
	array(
		'id'    => $att_id,
		'field' => 'factChecked',
		'by'    => $person_id,
	)
);
eq( 'contributor caller to guides-attest fails closed (403)', is_wp_error( $writer_att ) ? $writer_att->get_error_data()['status'] ?? null : null, 403 );

$site->actAs( 'reviewer' );
eq( 'editor is offered guides-attest ability', rest_do_request( new WP_REST_Request( 'GET', '/wp-abilities/v1/abilities/contributor-editor/guides-attest' ) )->get_status(), 200 );
$reattest_raw = wp_get_ability( 'contributor-editor/guides-attest' )->execute(
	array(
		'id'    => $att_id,
		'field' => 'factChecked',
		'by'    => $person_id,
	)
);
$reattest     = is_wp_error( $reattest_raw ) ? $reattest_raw : json_decode( (string) wp_json_encode( $reattest_raw ), true );
check(
	'guides-attest ability flips current back to true on the newer revision',
	is_array( $reattest )
		&& true === ( $reattest['factChecked']['current'] ?? null )
		&& $person_id === ( $reattest['factChecked']['by'] ?? null )
		&& is_int( $reattest['factChecked']['revision'] ?? null )
		&& $reattest['factChecked']['revision'] > $first_rev_id
		&& ! array_key_exists( 'digest', $reattest['factChecked'] ),
	$reattest
);

// Attestation without `by` collection defaults `by` to acting WP user ID.
$legal_raw = wp_get_ability( 'contributor-editor/guides-attest' )->execute(
	array(
		'id'    => $att_id,
		'field' => 'legalApproved',
	)
);
$legal     = is_wp_error( $legal_raw ) ? $legal_raw : json_decode( (string) wp_json_encode( $legal_raw ), true );
check(
	'attestation omitting by target defaults by to acting WP user ID',
	is_array( $legal )
		&& $site->userId( 'reviewer' ) === ( $legal['legalApproved']['by'] ?? null )
		&& true === ( $legal['legalApproved']['current'] ?? null ),
	$legal
);

// 6. Contributor creating a draft CANNOT self-attest (`create` defaults to editor).
[$draft_att_code] = $site->call(
	'POST',
	'/guides',
	array(
		'title'       => 'Contributor Self-Attest Attempt',
		'status'      => 'draft',
		'factChecked' => array( 'by' => $person_id ),
	),
	'writer'
);
eq( 'contributor cannot self-attest on draft POST (403)', $draft_att_code, 403 );

// 7. Staging an attestation field as an editor is rejected with 422 invalid_input.
$site->actAs( 'reviewer' );
$live_rev_for_stage = \SpacePress\Wp\Rev::live( 'guides', $att_id );
$stage_att_status   = $route_status(
	'PATCH',
	"/guides/$att_id/staged",
	array(
		'_rev'        => $live_rev_for_stage,
		'factChecked' => array( 'by' => $person_id ),
	)
);
eq( 'staging an attestation field is rejected with 422 invalid_input', $stage_att_status, 422 );

// 8. SCF field groups exclude attestation fields (preventing wp-admin breakage & stamping bypass).
$acf_fields      = function_exists( 'acf_get_fields' ) ? acf_get_fields( 'group_sp_guides' ) : array();
$acf_field_names = is_array( $acf_fields ) ? array_column( $acf_fields, 'name' ) : array();
check(
	'SCF field group excludes attestation columns',
	! in_array( 'sp_factChecked', $acf_field_names, true )
		&& ! in_array( 'sp_legalApproved', $acf_field_names, true ),
	$acf_field_names
);

// 9. Core REST /wp/v2/<type> writes to meta.<attestation> + meta.footnotes in one request succeed and stamp the NEW footnotes digest.
$fn_json = wp_json_encode( array( array( 'id' => 'fn-rest', 'content' => 'Verified source via REST' ) ) );
$core_save = editor_request(
	'POST',
	"sp_guides/$att_id",
	array(
		'meta' => array(
			'footnotes'   => $fn_json,
			'factChecked' => array( 'by' => $person_id ),
		),
	)
);
$core_save_att = json_decode( (string) wp_json_encode( $core_save->get_data()['meta']['factChecked'] ?? null ), true );
check(
	'core REST /wp/v2 write of meta.footnotes + meta.factChecked succeeds and stamps new footnotes digest (current: true)',
	200 === $core_save->get_status()
		&& is_array( $core_save_att )
		&& $person_id === ( $core_save_att['by'] ?? null )
		&& true === ( $core_save_att['current'] ?? null )
		&& ! array_key_exists( 'digest', $core_save_att ),
	array( $core_save->get_status(), $core_save->get_data()['meta'] ?? $core_save->get_data() )
);
// External /wp/v2/<type> callers STILL cannot inject digest/revision/current.
$core_bad_att = editor_request(
	'POST',
	"sp_guides/$att_id",
	array(
		'meta' => array(
			'factChecked' => array(
				'by'     => $person_id,
				'digest' => str_repeat( '0', 64 ),
			),
		),
	)
);
eq( 'core REST /wp/v2 rejects external digest injection on attestation (422)', $core_bad_att->get_status(), 422 );

// 10 & 11. Recorded revision snapshot carries anchored revision ID & its own historical footnotes even after live footnotes change.
$attested_rev_id = (int) ( $reattest['factChecked']['revision'] ?? 0 );
$rev_before_fn   = $site->plugin()->db()->revision( 'guides', $att_id, $attested_rev_id, \SpacePress\Wp\CoreAccess::viewer() );
check(
	'historical revision snapshot keeps anchored revision ID and computes current: true against revision footnotes (not live)',
	is_array( $rev_before_fn['factChecked'] ?? null )
		&& $attested_rev_id === ( $rev_before_fn['factChecked']['revision'] ?? null )
		&& true === ( $rev_before_fn['factChecked']['current'] ?? null ),
	$rev_before_fn['factChecked'] ?? $rev_before_fn
);

// 12. Db::restoreRevision() restores historical content without failing on stored digest and leaves live attestation intact (current: false).
$revs_list      = $site->plugin()->db()->revisions( 'guides', $att_id, \SpacePress\Wp\CoreAccess::viewer() );
$oldest_rev_id  = (int) ( $revs_list[ count( $revs_list ) - 1 ]['id'] ?? 0 );
$restored_guide = $site->plugin()->db()->restoreRevision( 'guides', $att_id, $oldest_rev_id, \SpacePress\Wp\CoreAccess::viewer() );
check(
	'restoreRevision succeeds without 422 and flips live attestation current: false against restored older content',
	is_array( $restored_guide )
		&& str_contains( (string) ( $restored_guide['body'] ?? '' ), 'Checked facts.' )
		&& is_array( $restored_guide['factChecked'] ?? null )
		&& $person_id === ( $restored_guide['factChecked']['by'] ?? null )
		&& false === ( $restored_guide['factChecked']['current'] ?? null ),
	$restored_guide['factChecked'] ?? $restored_guide
);

// 13. Attestation tracking an f.file() column stays current: true when queried with `with: { deck: true }`.
$deck1_id = \SpacePress\Media\Files::storage()->insert(
	array(
		'bucket'    => 'decks',
		'filename'  => 'deck-v1.txt',
		'mime'      => 'text/plain',
		'size'      => 7,
		'sha256'    => hash( 'sha256', 'deck v1' ),
		'path'      => 'decks/deck-v1.txt',
		'ownerId'   => $site->userId( 'reviewer' ),
		'createdAt' => '2026-06-15T00:00:00.000Z',
	)
);
$deck2_id = \SpacePress\Media\Files::storage()->insert(
	array(
		'bucket'    => 'decks',
		'filename'  => 'deck-v2.txt',
		'mime'      => 'text/plain',
		'size'      => 7,
		'sha256'    => hash( 'sha256', 'deck v2' ),
		'path'      => 'decks/deck-v2.txt',
		'ownerId'   => $site->userId( 'reviewer' ),
		'createdAt' => '2026-06-15T00:00:01.000Z',
	)
);
[, $deck_stamped] = $site->call(
	'PATCH',
	"/guides/$att_id",
	array(
		'deck'         => $deck1_id,
		'deckReviewed' => array( 'by' => $person_id ),
	),
	'reviewer'
);
$with_deck = $site->plugin()->db()->findFirst(
	'guides',
	array(
		'where' => array( 'id' => $att_id ),
		'with'  => array( 'deck' => true ),
	),
	\SpacePress\Wp\CoreAccess::viewer()
);
check(
	'attestation tracking f.file() stays current: true when queried with with: { deck: true }',
	is_array( $with_deck['deck'] ?? null )
		&& $deck1_id === ( $with_deck['deck']['id'] ?? null )
		&& true === ( $with_deck['deckReviewed']['current'] ?? null ),
	array( 'deck' => $with_deck['deck'] ?? null, 'deckReviewed' => $with_deck['deckReviewed'] ?? null )
);
$site->call( 'PATCH', "/guides/$att_id", array( 'deck' => $deck2_id ), 'reviewer' );
$with_deck2 = $site->plugin()->db()->findFirst(
	'guides',
	array(
		'where' => array( 'id' => $att_id ),
		'with'  => array( 'deck' => true ),
	),
	\SpacePress\Wp\CoreAccess::viewer()
);
check(
	'changing tracked f.file() flips attestation current: false even with with: { deck: true }',
	is_array( $with_deck2['deck'] ?? null )
		&& $deck2_id === ( $with_deck2['deck']['id'] ?? null )
		&& false === ( $with_deck2['deckReviewed']['current'] ?? null ),
	$with_deck2['deckReviewed'] ?? null
);

// 14. Core REST /wp/v2/<type> update anchors attestation to the NEWLY created revision ID and hashes
//     the finalized persisted row (including normalized timestamp milliseconds), without mutating earlier revisions.
$site->actAs( 'reviewer' );
$revs_before_core = $site->plugin()->db()->revisions( 'guides', $att_id, \SpacePress\Wp\CoreAccess::viewer() );
$prev_core_rev_id = (int) ( $revs_before_core[0]['id'] ?? 0 );
$prev_core_snap   = $site->plugin()->db()->revision( 'guides', $att_id, $prev_core_rev_id, \SpacePress\Wp\CoreAccess::viewer() );
$core_update_resp = editor_request(
	'POST',
	"sp_guides/$att_id",
	array(
		'content' => '<!-- wp:paragraph --><p>Updated via /wp/v2 with ms timestamp.</p><!-- /wp/v2 -->',
		'meta'    => array(
			'reviewedAt' => '2026-06-15T12:34:56.789Z',
			'metaCheck'  => array( 'by' => $person_id ),
		),
	)
);
$revs_after_core = $site->plugin()->db()->revisions( 'guides', $att_id, \SpacePress\Wp\CoreAccess::viewer() );
$new_core_rev_id = (int) ( $revs_after_core[0]['id'] ?? 0 );
$core_att_after  = json_decode( (string) wp_json_encode( $core_update_resp->get_data()['meta']['metaCheck'] ?? null ), true );
$new_core_snap   = $site->plugin()->db()->revision( 'guides', $att_id, $new_core_rev_id, \SpacePress\Wp\CoreAccess::viewer() );
$prev_core_after = $site->plugin()->db()->revision( 'guides', $att_id, $prev_core_rev_id, \SpacePress\Wp\CoreAccess::viewer() );
check(
	'core REST /wp/v2 update anchors attestation to newly created revision ID and hashes finalized timestamp with milliseconds',
	200 === $core_update_resp->get_status()
		&& $new_core_rev_id > $prev_core_rev_id
		&& is_array( $core_att_after )
		&& $new_core_rev_id === ( $core_att_after['revision'] ?? null )
		&& true === ( $core_att_after['current'] ?? null )
		&& $new_core_rev_id === ( $new_core_snap['metaCheck']['revision'] ?? null )
		&& true === ( $new_core_snap['metaCheck']['current'] ?? null )
		&& ( $prev_core_snap['metaCheck'] ?? null ) === ( $prev_core_after['metaCheck'] ?? null ),
	array(
		'status'          => $core_update_resp->get_status(),
		'prev_rev_id'     => $prev_core_rev_id,
		'new_rev_id'      => $new_core_rev_id,
		'response_att'    => $core_att_after,
		'new_rev_att'     => $new_core_snap['metaCheck'] ?? null,
		'prev_rev_before' => $prev_core_snap['metaCheck'] ?? null,
		'prev_rev_after'  => $prev_core_after['metaCheck'] ?? null,
	)
);

// 15. CoreAccess hydrates attestations BEFORE evaluating FieldAccess read rules (ctx.data.<att>.current).
[, $bulletin_row] = $site->call(
	'POST',
	'/bulletins',
	array(
		'title'         => 'Verified Bulletin',
		'body'          => '<!-- wp:paragraph --><p>Original bulletin.</p><!-- /wp:paragraph -->',
		'verifiedBadge' => 'gold-seal',
		'factChecked'   => array( 'by' => $person_id ),
		'status'        => 'published',
	),
	'reviewer'
);
$bulletin_id    = (int) $bulletin_row['id'];
$site->actAs( 'reviewer' );
$bulletin_fresh = editor_request( 'GET', "sp_bulletins/$bulletin_id" );
check(
	'CoreAccess evaluates FieldAccess read rule against hydrated attestation current: true',
	200 === $bulletin_fresh->get_status()
		&& 'gold-seal' === ( $bulletin_fresh->get_data()['meta']['verifiedBadge'] ?? null ),
	$bulletin_fresh->get_data()['meta'] ?? $bulletin_fresh->get_data()
);
$site->call(
	'PATCH',
	"/bulletins/$bulletin_id",
	array( 'body' => '<!-- wp:paragraph --><p>Edited after review.</p><!-- /wp:paragraph -->' ),
	'reviewer'
);
$site->actAs( 'reviewer' );
$bulletin_stale = editor_request( 'GET', "sp_bulletins/$bulletin_id" );
check(
	'CoreAccess strips field when read rule sees hydrated attestation current: false',
	200 === $bulletin_stale->get_status()
		&& ! array_key_exists( 'verifiedBadge', $bulletin_stale->get_data()['meta'] ?? array() ),
	$bulletin_stale->get_data()['meta'] ?? $bulletin_stale->get_data()
);

// 16. WpPostStore verifies attestation metadata persistence (throws on failed write/delete, allows unchanged no-op).
$store_posts    = $site->plugin()->db()->store()->posts;
$raw_att_before = (string) get_metadata( 'post', $att_id, 'sp_factChecked', true );
$store_posts->update( 'guides', $att_id, array( 'factChecked' => $raw_att_before ) );
check( 'WpPostStore allows unchanged attestation metadata value as a no-op', true );

$block_update = static function ( mixed $check, int $object_id, string $meta_key ) use ( $att_id ): mixed {
	return $object_id === $att_id && 'sp_factChecked' === $meta_key ? false : $check;
};
add_filter( 'update_post_metadata', $block_update, 10, 3 );
$update_threw = false;
try {
	$store_posts->update( 'guides', $att_id, array( 'factChecked' => '{"by":1,"at":"2026-06-15T00:00:00.000Z","digest":"' . str_repeat( 'a', 64 ) . '","revision":null}' ) );
} catch ( \RuntimeException ) {
	$update_threw = true;
} finally {
	remove_filter( 'update_post_metadata', $block_update, 10 );
}
check( 'WpPostStore throws RuntimeException when attestation metadata update fails', $update_threw );

$block_delete = static function ( mixed $check, int $object_id, string $meta_key ) use ( $att_id ): mixed {
	return $object_id === $att_id && 'sp_factChecked' === $meta_key ? false : $check;
};
add_filter( 'delete_post_metadata', $block_delete, 10, 3 );
$delete_threw = false;
try {
	$store_posts->update( 'guides', $att_id, array( 'factChecked' => null ) );
} catch ( \RuntimeException ) {
	$delete_threw = true;
} finally {
	remove_filter( 'delete_post_metadata', $block_delete, 10 );
}
check( 'WpPostStore throws RuntimeException when attestation metadata delete fails', $delete_threw );

$site->actAs( 'writer' );
$writer->remove_cap( 'sp_contribute' );
eq( 'revocation blocks the next settings request', editor_request( 'GET', 'editor/settings', array( 'post' => $id ) )->get_status(), 403 );
eq( 'revocation blocks the next assets request', editor_request( 'GET', 'editor/assets', array( 'post' => $id ) )->get_status(), 403 );
eq( 'revocation blocks the next notes request', editor_request( 'GET', 'comments', $query )->get_status(), 403 );
finish( 'contributor editor' );
