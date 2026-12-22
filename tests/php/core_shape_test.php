<?php

declare(strict_types=1);

/*
 * What SpacePress relies on in WordPress core that core does not promise to keep: the protected members
 * of core's classes SpacePress subclasses or calls, and the globals and plugin internals listed in
 * docs/wordpress-internals.md. Read by reflection from the WordPress that is installed (the pinned
 * floor here, the nightly and the next beta in .github/workflows/wordpress-ahead.yml), so a core
 * release that renames, hides or reshapes one fails here by name instead of as a 500 somewhere.
 * Each entry names the SpacePress file that uses it; the doc says what to do when one fails.
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$starter_template = array(
	array( 'core/heading', array( 'level' => 2, 'placeholder' => 'Overview' ) ),
	array( 'core/paragraph' ),
	array( 'core/group', array(), array( array( 'core/paragraph' ) ) ),
	array( 'shape/callout', array( 'tone' => 'info' ), array( array( 'core/paragraph' ) ) ),
);
$public_editor    = array(
	'read'   => array( 'role' => 'anyone' ),
	'create' => array( 'role' => 'editor' ),
	'update' => array( 'role' => 'editor' ),
	'delete' => array( 'role' => 'editor' ),
);
$all_api          = array(
	'list'   => true,
	'get'    => true,
	'create' => true,
	'update' => true,
	'delete' => true,
);

$site = wpSite(
	'core-shape',
	array(
		'users'  => array(
			'ed'    => 'editor',
			'alice' => 'author',
		),
		'schema' => array(
			'name'        => 'shape',
			'collections' => array(
				'briefs' => array(
					'primaryKey'   => 'id',
					'editor'       => true,
					'drafts'       => true,
					'revisions'    => true,
					'title'        => 'title',
					'content'      => 'content',
					'url'          => '/briefs/:slug',
					'slug'         => 'slug',
					'template'     => $starter_template,
					'templateLock' => 'insert',
					'access'       => array(
						'read'   => array( 'role' => 'anyone' ),
						'create' => array( 'role' => 'author' ),
						'update' => array( 'role' => 'author' ),
						'delete' => array( 'role' => 'editor' ),
					),
					'api'          => $all_api,
					'relations'    => array(),
					'hooks'        => array(),
					'columns'      => array(
						'id'            => array(
							'type'          => 'integer',
							'primaryKey'    => true,
							'autoIncrement' => true,
							'notNull'       => true,
						),
						'title'         => array(
							'type'    => 'text',
							'notNull' => true,
						),
						'slug'          => array(
							'type'   => 'slug',
							'source' => 'title',
						),
						'content'       => array( 'type' => 'richText' ),
						'summary'       => array(
							'type' => 'text',
							'ui'   => array( 'label' => 'Summary' ),
						),
						'sourceUrl'     => array(
							'type' => 'url',
							'ui'   => array( 'label' => 'Source URL' ),
						),
						'contact'       => array( 'type' => 'email' ),
						'publishedDate' => array( 'type' => 'date' ),
						'readMinutes'   => array( 'type' => 'integer' ),
						'rating'        => array( 'type' => 'real' ),
						'level'         => array(
							'type' => 'text',
							'enum' => array( 'intro', 'advanced' ),
						),
						'secretNote'    => array(
							'type'   => 'text',
							'access' => array( 'read' => array( 'role' => 'editor' ) ),
						),
						'editorLabel'   => array(
							'type'   => 'text',
							'access' => array( 'update' => array( 'role' => 'editor' ) ),
						),
						'hiddenCode'    => array(
							'type'   => 'text',
							'hidden' => true,
						),
						'cover'         => array(
							'type'   => 'media',
							'accept' => 'image',
						),
						'parentRef'     => array(
							'type'       => 'integer',
							'references' => array(
								'collection' => 'briefs',
								'column'     => 'id',
							),
						),
						'status'        => array(
							'type'    => 'text',
							'notNull' => true,
							'enum'    => array( 'draft', 'published', 'scheduled' ),
							'default' => array( 'value' => 'published' ),
							'system'  => true,
						),
						'publishedAt'   => array(
							'type'   => 'timestamp',
							'system' => true,
						),
					),
				),
				'memos'  => array(
					'primaryKey'   => 'id',
					'editor'       => true,
					'drafts'       => true,
					'revisions'    => true,
					'uid'          => true,
					'sync'         => array(
						'dir'    => 'content/memos',
						'format' => 'md',
					),
					'seedOnly'     => true,
					'title'        => 'title',
					'content'      => 'content',
					'template'     => array( array( 'core/paragraph' ) ),
					'templateLock' => false,
					'access'       => $public_editor,
					'api'          => $all_api,
					'relations'    => array(),
					'hooks'        => array(),
					'columns'      => array(
						'id'          => array(
							'type'          => 'integer',
							'primaryKey'    => true,
							'autoIncrement' => true,
							'notNull'       => true,
						),
						'title'       => array(
							'type'    => 'text',
							'notNull' => true,
						),
						'content'     => array( 'type' => 'richText' ),
						'mood'        => array( 'type' => 'text' ),
						'uid'         => array(
							'type'   => 'text',
							'unique' => true,
							'system' => true,
							'rules'  => array(
								'pattern' => array(
									'source' => '^zr_[0-9a-f]{20}$',
									'flags'  => '',
								),
							),
						),
						'status'      => array(
							'type'    => 'text',
							'notNull' => true,
							'enum'    => array( 'draft', 'published', 'scheduled' ),
							'default' => array( 'value' => 'published' ),
							'system'  => true,
						),
						'updatedAt'   => array(
							'type'     => 'timestamp',
							'notNull'  => true,
							'default'  => array( 'now' => true ),
							'onUpdate' => array( 'now' => true ),
							'system'   => true,
							'readOnly' => true,
						),
						'publishedAt' => array(
							'type'   => 'timestamp',
							'system' => true,
						),
					),
				),
			),
		),
	)
);

/**
 * A method: it exists, has this visibility, and accepts the argument count First passes.
 * `$args` is how many arguments SpacePress's call passes; null when SpacePress only overrides it.
 */
function method( string $class, string $name, string $visibility, ?int $args, string $usedBy ): void {
	$label = "$class::$name ($usedBy)";
	if ( ! class_exists( $class ) && ! interface_exists( $class ) ) {
		check( $label, false, "class $class is gone" );
		return;
	}
	if ( ! method_exists( $class, $name ) ) {
		check( $label, false, "method $name is gone" );
		return;
	}
	$method = new ReflectionMethod( $class, $name );
	$is     = $method->isPublic() ? 'public' : ( $method->isProtected() ? 'protected' : 'private' );
	eq( "$label is $visibility", $is, $visibility );
	if ( null !== $args ) {
		check(
			"$label takes $args argument(s)",
			$method->getNumberOfRequiredParameters() <= $args && $method->getNumberOfParameters() >= $args,
			array(
				'required' => $method->getNumberOfRequiredParameters(),
				'accepted' => $method->getNumberOfParameters(),
			)
		);
	}
	check( "$label is not final", ! $method->isFinal() || null !== $args, 'SpacePress overrides it' );
}

/** A property SpacePress reads or sets on a subclass or an instance of $class. */
function property( string $class, string $name, string $visibility, string $usedBy ): void {
	$label = "$class::\$$name ($usedBy)";
	if ( ! property_exists( $class, $name ) ) {
		check( $label, false, "property $name is gone" );
		return;
	}
	$property = new ReflectionProperty( $class, $name );
	$is       = $property->isPublic() ? 'public' : ( $property->isProtected() ? 'protected' : 'private' );
	eq( "$label is $visibility", $is, $visibility );
}

// ---------------------------------------------------------------- REST controllers SpacePress subclasses

// Wp/PostsController.php extends WP_REST_Posts_Controller and overrides or calls these.
$posts = 'WP_REST_Posts_Controller';
property( $posts, 'meta', 'protected', 'PostsController sets its PostMeta' );
property( $posts, 'post_type', 'protected', 'PostsController reads its post type' );
method( $posts, 'get_post', 'protected', 1, 'PostsController::get_item, update_item' );
method( $posts, 'get_items', 'public', 1, 'PostsController overrides' );
method( $posts, 'get_item', 'public', 1, 'PostsController overrides' );
method( $posts, 'create_item', 'public', 1, 'PostsController overrides' );
method( $posts, 'update_item', 'public', 1, 'PostsController overrides' );
method( $posts, 'delete_item', 'public', 1, 'PostsController overrides' );
method( $posts, 'get_items_permissions_check', 'public', 1, 'PostsController overrides' );
method( $posts, 'get_item_permissions_check', 'public', 1, 'PostsController overrides' );
method( $posts, 'update_item_permissions_check', 'public', 1, 'PostsController overrides' );
method( $posts, 'check_read_permission', 'public', 1, 'PostsController calls parent' );
method( $posts, 'prepare_item_for_response', 'public', 2, 'PostsController overrides' );
method( $posts, 'get_collection_params', 'public', 0, 'PostsController extends' );
method( $posts, 'handle_template', 'public', 3, 'PostsController::coreFields' );
method( 'WP_REST_Controller', 'get_fields_for_response', 'public', 1, 'PostsController, TableController' );
method( 'WP_REST_Controller', 'update_additional_fields_for_object', 'protected', 2, 'PostsController::spWrite, UserMeta::create' );
method( 'WP_REST_Controller', 'prepare_response_for_collection', 'public', 1, 'TableController' );
property( 'WP_REST_Controller', 'namespace', 'protected', 'TableController sets it' );
property( 'WP_REST_Controller', 'rest_base', 'protected', 'TableController sets it' );

// Wp/PostMeta.php extends WP_REST_Post_Meta_Fields.
method( 'WP_REST_Meta_Fields', 'get_registered_fields', 'protected', 0, 'PostMeta overrides and calls parent' );
method( 'WP_REST_Meta_Fields', 'get_value', 'public', 2, 'PostMeta overrides and calls parent' );
method( 'WP_REST_Meta_Fields', 'update_value', 'public', 2, 'PostMeta, UserMeta' );

// Wp/UserMeta.php calls the users controller's protected update_additional_fields_for_object on
// its own instance (the method is WP_REST_Controller's, checked above).
check( 'WP_REST_Users_Controller extends WP_REST_Controller (UserMeta::create)', is_subclass_of( 'WP_REST_Users_Controller', 'WP_REST_Controller' ) );
method( 'WP_REST_Users_Controller', 'prepare_item_for_response', 'public', 2, 'UserMeta::create, remove' );

// Wp/SearchHandler.php extends WP_REST_Search_Handler and sets its type and subtypes.
property( 'WP_REST_Search_Handler', 'type', 'protected', 'SearchHandler sets it' );
property( 'WP_REST_Search_Handler', 'subtypes', 'protected', 'SearchHandler sets it' );
method( 'WP_REST_Search_Handler', 'search_items', 'public', 1, 'SearchHandler overrides' );
method( 'WP_REST_Search_Handler', 'prepare_item', 'public', 2, 'SearchHandler overrides' );
method( 'WP_REST_Search_Handler', 'prepare_item_links', 'public', 1, 'SearchHandler overrides' );
method( 'WP_REST_Search_Handler', 'get_subtypes', 'public', 0, 'SearchHandler reads core\'s' );

// Wp/Abilities/SpacePressAbility.php extends WP_Ability and overrides get_meta_item.
method( 'WP_Ability', 'get_meta_item', 'public', 2, 'SpacePressAbility overrides' );
method( 'WP_Ability', 'get_name', 'public', 0, 'SpacePressAbility' );

// Wp/Sitemap.php's provider extends WP_Sitemaps_Provider.
method( 'WP_Sitemaps_Provider', 'get_url_list', 'public', 2, 'Sitemap provider overrides' );
method( 'WP_Sitemaps_Provider', 'get_max_num_pages', 'public', 1, 'Sitemap provider overrides' );
method( 'WP_Sitemaps_Provider', 'get_object_subtypes', 'public', 0, 'Sitemap::filesFor' );

// ---------------------------------------------------------------- globals and internals

// Wp/Kinds.php reads another plugin's register_rest_field registrations: core keeps them here.
global $wp_rest_additional_fields;
register_rest_field( 'post', 'sp_shape_probe', array( 'update_callback' => static fn () => true ) );
check(
	'$wp_rest_additional_fields holds register_rest_field calls (Kinds::restField)',
	isset( $wp_rest_additional_fields['post']['sp_shape_probe']['update_callback'] ),
	array_keys( $wp_rest_additional_fields['post'] ?? array() )
);

// Wp/Facade.php: an autosave is a revision named "<parent>-autosave-v1", which wp_is_post_autosave reads.
$parent = wp_insert_post(
	array(
		'post_title'  => 'Shape',
		'post_status' => 'draft',
		'post_author' => 1,
	)
);
wp_set_current_user( 1 );
require_once ABSPATH . 'wp-admin/includes/post.php';
$autosave = wp_create_post_autosave(
	array(
		'post_ID'    => $parent,
		'post_title' => 'Shape, autosaved',
		'post_type'  => 'post',
	)
);
check(
	'an autosave is a revision named "<parent>-autosave…" (Facade revisions list, WpPostStore)',
	is_int( $autosave ) && str_starts_with( (string) get_post( $autosave )->post_name, "$parent-autosave" ),
	is_int( $autosave ) ? get_post( $autosave )->post_name : $autosave
);
check( 'wp_is_post_autosave recognises it', is_int( $autosave ) && wp_is_post_autosave( $autosave ) === $parent );

// Wp/AppRouter.php replaces the main query: these globals are what the template functions read.
check( '$wp_query and $wp_the_query are WP_Query (AppRouter::mainQuery)', ( $GLOBALS['wp_query'] ?? null ) instanceof WP_Query && ( $GLOBALS['wp_the_query'] ?? null ) instanceof WP_Query );

// Wp/Connection.php: the SQLite driver's MySQL parser and its token list (the SQLite lanes only).
global $wpdb;
if ( $wpdb->dbh instanceof PDO ) {
	check( 'the SQLite driver has create_parser (Connection::tokens)', method_exists( $wpdb->dbh, 'create_parser' ) );
	if ( method_exists( $wpdb->dbh, 'create_parser' ) ) {
		$parser = $wpdb->dbh->create_parser( 'SELECT 1' );
		check( 'its parser keeps its tokens in $tokens (Connection::tokens)', property_exists( $parser, 'tokens' ), get_class( $parser ) );
	}
}

// ---------------------------------------------------------------- CPT starter templates & WP 7.2 Block Bindings

$briefs_type = get_post_type_object( 'sp_briefs' );
$memos_type  = get_post_type_object( 'sp_memos' );
$encoded_tpl = wp_json_encode( $briefs_type?->template );
check(
	'register_post_type normalizes empty template attrs to JSON {} (not [])',
	is_string( $encoded_tpl ) && str_contains( $encoded_tpl, '["core\/group",{},[["core\/paragraph"]]]' ),
	$encoded_tpl
);
eq( 'register_post_type receives template_lock from schema.php', $briefs_type?->template_lock, 'insert' );
eq( 'register_post_type receives template_lock false', $memos_type?->template_lock, false );

wp_set_current_user( $site->userId( 'ed' ) );
$type_res         = rest_do_request( new WP_REST_Request( 'GET', '/wp/v2/types/sp_briefs' ) );
$encoded_rest_tpl = wp_json_encode( $type_res->get_data()['template'] ?? null );
check(
	'REST /wp/v2/types exposes starter template with {} attrs',
	is_string( $encoded_rest_tpl ) && str_contains( $encoded_rest_tpl, '["core\/group",{},[["core\/paragraph"]]]' ),
	$encoded_rest_tpl
);
eq( 'REST /wp/v2/types exposes template_lock', $type_res->get_data()['template_lock'] ?? null, 'insert' );

// seedOnly collections refuse bidirectional /sync/<collection> routes and hide sync in describe_model(),
// while Sync\Routes::seedRecord() still seeds them cleanly.
$described = \SpacePress\Wp\Plugin::instance()->schema->describe_model();
eq( 'seedOnly collection omits sync from describe_model', $described['collections']['memos']['sync'], null );
eq( 'seedOnly collection sets seedOnly flag in describe_model', $described['collections']['memos']['seedOnly'] ?? null, true );
$sync_refused = false;
try {
	\SpacePress\Sync\Routes::dispatch( 'GET', array( 'sync', 'memos' ), array(), '', new \SpacePress\Viewer( \SpacePress\Wp\WpAuth::current() ), array(), array() );
} catch ( \SpacePress\HttpError $e ) {
	$sync_refused = 404 === $e->status;
}
check( 'seedOnly collection refuses bidirectional /sync/<collection> route with 404', $sync_refused );
$memo_spec = \SpacePress\Wp\Plugin::instance()->schema->collection( 'memos' );
eq(
	'Sync\Routes::seedRecord still seeds a seedOnly collection',
	\SpacePress\Sync\Routes::seedRecord(
		'memos',
		$memo_spec,
		array(
			'uid'    => 'zr_11111111111111111111',
			'fields' => array( 'title' => 'Seeded memo' ),
			'body'   => "Hello seeded.\n",
		)
	),
	'created'
);

// A seed file's `updatedAt` is WordPress's own modified date.
$memo_seed = static fn ( string $title, ?string $updated ): string => \SpacePress\Sync\Routes::seedRecord(
	'memos',
	$memo_spec,
	array(
		'uid'    => 'zr_11111111111111111111',
		'fields' => array( 'title' => $title ) + ( null === $updated ? array() : array( 'updatedAt' => $updated ) ),
		'body'   => "Hello seeded.\n",
	)
);
$memo_id       = (int) \SpacePress\db()->findFirst( 'memos', array( 'where' => array( 'uid' => 'zr_11111111111111111111' ) ) )['id'];
$memo_modified = static fn (): array => array( get_post( $memo_id )->post_modified_gmt, \SpacePress\db()->findFirst( 'memos', array( 'where' => array( 'id' => $memo_id ) ) )['updatedAt'] );
eq( 'a date added to an unchanged seed file is applied', array( $memo_seed( 'Seeded memo', '2026-12-04' ), ...$memo_modified() ), array( 'updated', '2026-12-04 00:00:00', '2026-12-04T00:00:00.000Z' ) );
eq( 'the same file again changes nothing', $memo_seed( 'Seeded memo', '2026-12-04' ), 'unchanged' );
eq( 'an updated seed file keeps its own date', array( $memo_seed( 'Seeded memo, revised', '2026-12-09T09:30:00Z' ), $memo_modified()[0] ), array( 'updated', '2026-12-09 09:30:00' ) );
// A save that changes nothing the file holds (the author, say) is an edit too.
wp_update_post(
	array(
		'ID'          => $memo_id,
		'post_author' => $site->userId( 'editor' ),
	)
);
$saved_at = $memo_modified()[0];
check( 'an author change dates the item', '2026-12-09 09:30:00' !== $saved_at );
eq( 'and the next import of the same file keeps that date', array( $memo_seed( 'Seeded memo, revised', '2026-12-09T09:30:00Z' ), $memo_modified()[0] ), array( 'unchanged', $saved_at ) );
eq( 'a changed file that is applied brings its own date', array( $memo_seed( 'Seeded memo, third', '2026-06-01' ), $memo_modified()[0], $memo_seed( 'Seeded memo, fourth', '2026-07-01' ), $memo_modified()[0] ), array( 'updated', '2026-06-01 00:00:00', 'updated', '2026-07-01 00:00:00' ) );
$memo_rev = static fn () => \SpacePress\db()->findFirst( 'memos', array( 'where' => array( 'id' => $memo_id ) ) );
$before   = $memo_rev();
eq( 'a repeat writes nothing', array( $memo_seed( 'Seeded memo, fourth', '2026-07-01' ), $memo_rev() ), array( 'unchanged', $before ) );
eq( 'a date with milliseconds is stored in seconds and repeats as unchanged', array( $memo_seed( 'Seeded memo, fifth', '2026-07-02T10:00:00.123Z' ), $before = $memo_rev(), $memo_seed( 'Seeded memo, fifth', '2026-07-02T10:00:00.123Z' ), $memo_rev() ), array( 'updated', $before, 'unchanged', $before ) );
// An item from before dates were remembered: the next seed remembers the one it holds.
delete_post_meta( $memo_id, \SpacePress\Wp\WpPostStore::SEED_MODIFIED_META );
$memo_seed( 'Seeded memo, fifth', null );
wp_update_post(
	array(
		'ID'          => $memo_id,
		'post_author' => $site->userId( 'alice' ),
	)
);
$saved_at = $memo_modified()[0];
eq( 'so a later save keeps its date when the file adds one', array( $memo_seed( 'Seeded memo, fifth', '2026-07-03' ), $memo_modified()[0] ), array( 'unchanged', $saved_at ) );
wp_update_post(
	array(
		'ID'         => $memo_id,
		'post_title' => 'Edited on the site',
	)
);
$edited_at = $memo_modified()[0];
eq( 'an item edited on the site keeps the date of that edit', array( $memo_seed( 'Seeded memo, again', '2026-12-10' ), $memo_modified()[0] ), array( 'skipped_existing', $edited_at ) );
// An API write to a field the file doesn't name leaves the content the file's and the date the seed's.
// Seeding again must not take that write for the file's own.
$other_seed = static fn ( array $fields, string $uid = 'zr_22222222222222222222' ): string => \SpacePress\Sync\Routes::seedRecord(
	'memos',
	$memo_spec,
	array(
		'uid'    => $uid,
		'fields' => $fields,
		'body'   => "Hello again.\n",
	)
);
$other_row  = static fn ( string $uid = 'zr_22222222222222222222' ): array => \SpacePress\db()->findFirst( 'memos', array( 'where' => array( 'uid' => $uid ) ) );
$other_seed( array( 'title' => 'Other memo' ) );
\SpacePress\db()->update( 'memos', array( 'mood' => 'calm' ), array( 'id' => $other_row()['id'] ) );
eq( 'a site edit to a field the file lacks survives a repeat and a later file change', array( $other_seed( array( 'title' => 'Other memo' ) ), $other_seed( array( 'title' => 'Other memo', 'mood' => 'busy' ) ), $other_row()['mood'] ), array( 'unchanged', 'skipped_existing', 'calm' ) );
// WordPress leaves a new draft's UTC date empty.
$draft = 'zr_33333333333333333333';
$other_seed( array( 'title' => 'Draft memo', 'status' => 'draft' ), $draft );
eq( 'a date added to a draft\'s file is applied', array( $other_seed( array( 'title' => 'Draft memo', 'status' => 'draft', 'updatedAt' => '2026-05-05' ), $draft ), $other_row( $draft )['updatedAt'] ), array( 'updated', '2026-05-05T00:00:00.000Z' ) );
problem( 'a seed date must be a timestamp', static fn () => $memo_seed( 'Seeded memo', 'last week' ), 422, 'invalid_input', '/fields/updatedAt' );

// Verify WP 7.2 block bindings supported attributes include button, paragraph, heading, image.
check(
	'WP 7.2 supports block bindings on button, paragraph, heading, and image',
	in_array( 'url', get_block_bindings_supported_attributes( 'core/button' ), true )
	&& in_array( 'text', get_block_bindings_supported_attributes( 'core/button' ), true )
	&& in_array( 'content', get_block_bindings_supported_attributes( 'core/paragraph' ), true )
	&& in_array( 'content', get_block_bindings_supported_attributes( 'core/heading' ), true )
	&& in_array( 'url', get_block_bindings_supported_attributes( 'core/image' ), true )
	&& in_array( 'alt', get_block_bindings_supported_attributes( 'core/image' ), true )
	&& in_array( 'title', get_block_bindings_supported_attributes( 'core/image' ), true )
);

// Catalogue enqueue: respects FieldAccess, excludes hidden/media/ref fields, restricts inline writable.
wp_set_current_user( $site->userId( 'alice' ) );
\SpacePress\Wp\FieldBindings::enqueue();
$before_scripts = wp_scripts()->get_data( 'spacepress-field-bindings', 'before' );
$catalogue      = json_decode( substr( end( $before_scripts ), strlen( 'window.spFieldBindings = ' ), -1 ), true );
eq(
	'FieldBindings::enqueue exposes scalar types with correct writable flags and hides restricted fields',
	$catalogue['sp_briefs'] ?? null,
	array(
		'summary'       => array( 'label' => 'Summary', 'type' => 'text', 'writable' => true ),
		'sourceUrl'     => array( 'label' => 'Source URL', 'type' => 'url', 'writable' => true ),
		'contact'       => array( 'label' => 'contact', 'type' => 'email', 'writable' => true ),
		'publishedDate' => array( 'label' => 'publishedDate', 'type' => 'date', 'writable' => false ),
		'readMinutes'   => array( 'label' => 'readMinutes', 'type' => 'integer', 'writable' => false ),
		'rating'        => array( 'label' => 'rating', 'type' => 'number', 'writable' => false ),
		'level'         => array( 'label' => 'level', 'type' => 'enum', 'writable' => false ),
		'editorLabel'   => array( 'label' => 'editorLabel', 'type' => 'text', 'writable' => false ),
	)
);

// Create a published brief and a draft brief via SpacePress API.
[$brief_status, $brief_row] = $site->call(
	'POST',
	'/briefs',
	array(
		'title'         => 'Binding Test',
		'summary'       => 'Clean & <b>escaped</b>',
		'sourceUrl'     => 'https://example.com/guide?a=1&b=2',
		'contact'       => 'team@example.com',
		'publishedDate' => '2026-12-17',
		'readMinutes'   => 12,
		'rating'        => 4.5,
		'level'         => 'advanced',
		'secretNote'    => 'Eyes only',
		'editorLabel'   => 'Editorial',
		'hiddenCode'    => 'HUSH-99',
	),
	'ed'
);
eq( 'creates published brief for binding checks', $brief_status, 201 );
$brief_id = (int) $brief_row['id'];

[$draft_status, $draft_row] = $site->call(
	'POST',
	'/briefs',
	array(
		'title'   => 'Draft Brief',
		'summary' => 'Unpublished secret',
		'status'  => 'draft',
	),
	'ed'
);
eq( 'creates draft brief for binding isolation check', $draft_status, 201 );
$draft_brief_id = (int) $draft_row['id'];

$render_bound = static function ( string $markup, int $post_id, array $context = array() ): string {
	$parsed = parse_blocks( $markup )[0];
	return ( new WP_Block( $parsed, $context + array( 'postId' => $post_id, 'postType' => 'sp_briefs' ) ) )->render();
};
/** A block's attributes binding each attribute to a SpacePress field: array( attribute => field key ). */
$bindings     = static fn ( array $fields, array $extra_args = array() ): array => array(
	'metadata' => array(
		'bindings' => array_map(
			static fn ( string $key ): array => array(
				'source' => 'spacepress/field',
				'args'   => array( 'key' => $key ) + $extra_args,
			),
			$fields
		),
	),
);
$para_bound   = static function ( int $post_id, string $key, array $context = array(), array $extra_args = array() ) use ( $render_bound, $bindings ): string {
	return wp_strip_all_tags( $render_bound( '<!-- wp:paragraph ' . wp_json_encode( $bindings( array( 'content' => $key ), $extra_args ) ) . ' --><p>Fallback</p><!-- /wp:paragraph -->', $post_id, $context ) );
};
/** A core/button with these bindings over a fallback link to https://fallback.test, rendered for $brief_id. */
$button       = static function ( array $fields, string $label ) use ( $render_bound, $bindings, $brief_id ): string {
	return $render_bound(
		'<!-- wp:button ' . wp_json_encode( $bindings( $fields ) ) . ' --><div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="https://fallback.test">' . $label . '</a></div><!-- /wp:button -->',
		$brief_id
	);
};

wp_set_current_user( 0 );
eq( 'binds text with HTML escaping', $para_bound( $brief_id, 'summary' ), 'Clean &amp; &lt;b&gt;escaped&lt;/b&gt;' );
eq( 'binds url as text content', $para_bound( $brief_id, 'sourceUrl' ), 'https://example.com/guide?a=1&amp;b=2' );
eq( 'binds email as text content', $para_bound( $brief_id, 'contact' ), 'team@example.com' );
eq( 'binds date as text content', $para_bound( $brief_id, 'publishedDate' ), '2026-12-17' );
eq( 'binds integer as text content', $para_bound( $brief_id, 'readMinutes' ), '12' );
eq( 'binds real number as text content', $para_bound( $brief_id, 'rating' ), '4.5' );
eq( 'binds enum select as text content', $para_bound( $brief_id, 'level' ), 'advanced' );

// core/button url + text bindings.
$button_html = $button(
	array(
		'url'  => 'sourceUrl',
		'text' => 'level',
	),
	'Fallback'
);
check(
	'core/button binds url and text cleanly',
	( str_contains( $button_html, 'href="https://example.com/guide?a=1&#038;b=2"' ) || str_contains( $button_html, 'href="https://example.com/guide?a=1&amp;b=2"' ) )
	&& str_contains( $button_html, '>advanced</a>' ),
	$button_html
);

// Non-URL scalar fields (integer) must not coerce into http://12 on a button url attribute.
$bad_url_html = $button( array( 'url' => 'readMinutes' ), 'Go' );
check( 'numeric field bound to url attribute keeps fallback href', str_contains( $bad_url_html, 'href="https://fallback.test"' ), $bad_url_html );

// Unsafe URL scheme (javascript:) or empty text bound to url returns null (keeps fallback href, never href="").
update_post_meta( $brief_id, 'sp_editorLabel', 'javascript:alert(1)' );
$unsafe_url_html = $button( array( 'url' => 'editorLabel' ), 'Go' );
check( 'unsafe javascript: url bound to button keeps fallback href instead of empty href', str_contains( $unsafe_url_html, 'href="https://fallback.test"' ) && ! str_contains( $unsafe_url_html, 'href=""' ), $unsafe_url_html );
update_post_meta( $brief_id, 'sp_editorLabel', 'Editorial' );

// core/heading content binding.
$heading_html = $render_bound(
	'<!-- wp:heading ' . wp_json_encode( $bindings( array( 'content' => 'editorLabel' ) ) ) . ' --><h2 class="wp-block-heading">Fallback</h2><!-- /wp:heading -->',
	$brief_id
);
check( 'core/heading binds scalar field content', str_contains( $heading_html, '>Editorial</h2>' ), $heading_html );

// core/image url, alt, title bindings.
$image_attrs = $bindings(
	array(
		'url'   => 'sourceUrl',
		'alt'   => 'editorLabel',
		'title' => 'level',
	)
);
$image_html  = $render_bound(
	'<!-- wp:image ' . wp_json_encode( $image_attrs ) . ' --><figure class="wp-block-image"><img src="https://fallback.test/a.png" alt="Fallback" title="Fallback"/></figure><!-- /wp:image -->',
	$brief_id
);
check(
	'core/image binds url, alt, and title cleanly',
	( str_contains( $image_html, 'src="https://example.com/guide?a=1&#038;b=2"' ) || str_contains( $image_html, 'src="https://example.com/guide?a=1&amp;b=2"' ) )
	&& str_contains( $image_html, 'alt="Editorial"' )
	&& str_contains( $image_html, 'title="advanced"' ),
	$image_html
);

// Access control, hidden/ref/media fields, cross-post args, and query-loop refusal.
eq( 'FieldAccess read mask hides secretNote from guests', $para_bound( $brief_id, 'secretNote' ), 'Fallback' );
eq( 'hidden field never resolves', $para_bound( $brief_id, 'hiddenCode' ), 'Fallback' );
eq( 'media field never resolves as scalar binding', $para_bound( $brief_id, 'cover' ), 'Fallback' );
eq( 'ref field never resolves as scalar binding', $para_bound( $brief_id, 'parentRef' ), 'Fallback' );
eq( 'refuses cross-post args against unpublished draft', $para_bound( $draft_brief_id, 'summary', array(), array( 'postId' => $brief_id ) ), 'Fallback' );
eq( 'refuses query-loop context', $para_bound( $brief_id, 'summary', array( 'queryId' => 1 ) ), 'Fallback' );
eq( 'refuses mismatched postType context', $para_bound( $brief_id, 'summary', array( 'postType' => 'sp_memos' ) ), 'Fallback' );

wp_set_current_user( $site->userId( 'ed' ) );
eq( 'authorized editor reads FieldAccess-restricted field', $para_bound( $brief_id, 'secretNote' ), 'Eyes only' );
wp_set_current_user( 0 );

// Polylang's internals (Wp/Polylang.php, Runtime's pll_context) are checked where Polylang runs:
// tests/wp/core-shape.test.ts, on the Docker lane.

$site->destroy();
finish( 'core_shape' );
