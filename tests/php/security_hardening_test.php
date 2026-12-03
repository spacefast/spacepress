<?php

declare(strict_types=1);

/*
 * Phase 4 security, authorization, EditorSave, and spacepress-identity hardening tests:
 *  1. XML-RPC default-off (`Schema::xmlrpc()`, `Hardening::switches()`) and `xmlrpc_prepare_post` /
 *     `xmlrpc_prepare_user` field stripping when `xmlrpc: true`.
 *  2. Contributor privilege escalation fix (`WpAuth::map()`, `WpUserStore::firstRole()`, access rules).
 *  3. `Bearer::resolve()` returns 0 (never falls back to cookie user) on invalid/expired/revoked/suspended Bearer.
 *  4. `EditorSave` enforces column/field/reference validation even when `get_current_user_id() === 0`
 *     (unless explicitly flagged via `EditorSave::asSystem()`), and uses a stack so nested `save_post`
 *     writes inside hooks/plugins are also validated and authorized properly.
 *  5. `spacepress-identity` versioned wrapping key (`SP_IDENTITY_MASTER_KEY` / key ring) + fallback +
 *     lazy re-seal, atomic login rate limiting (`Security::reserve()` / `release()`), and proxy-aware
 *     client IP resolution (`SP_TRUSTED_PROXIES`).
 */

use SpacePress\Identity\{Bearer, Keys, Mfa, OAuth, Plugin as IdentityPlugin, Security};
use SpacePress\Schema;
use SpacePress\Wp\{CoreAccess, EditorSave, Hardening, WpAuth, WpUserStore};

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

// Boot a real WordPress site with identity, members (auth: true), and post-backed collections with
// hidden fields, rules, and references, with `xmlrpc: true` to verify XML-RPC field stripping.
$blog   = require dirname( __DIR__ ) . '/fixtures/blog/schema.php';
$auth   = json_decode( (string) file_get_contents( dirname( __DIR__ ) . '/fixtures/auth/schema.json' ), true, 512, JSON_THROW_ON_ERROR );
$schema = $blog;
$schema['xmlrpc']                      = true;
$schema['auth']                        = $auth['auth'];
$schema['collections']['members']      = $auth['collections']['members'];
// Restrict members.email to admin-only reads so xmlrpc_prepare_user must strip it for editors.
$schema['collections']['members']['access']['read']                      = array( 'role' => 'authenticated' );
$schema['collections']['members']['columns']['email']['access']['read']  = array( 'role' => 'admin' );
// Add an author-gated collection to prove Contributor cannot escalate to author.
$schema['collections']['authorDocs'] = array(
	'key'        => 'authorDocs',
	'label'      => 'Author Docs',
	'editor'     => true,
	'drafts'     => false,
	'revisions'  => false,
	'primaryKey' => 'id',
	'title'      => 'title',
	'content'    => 'body',
	'excerpt'    => 'summary',
	'slug'       => 'slug',
	'columns'    => array(
		'id'       => array( 'type' => 'integer', 'autoIncrement' => true, 'notNull' => true ),
		'title'    => array( 'type' => 'text', 'notNull' => true, 'rules' => array( 'max' => 40 ) ),
		'slug'     => array( 'type' => 'slug', 'unique' => true ),
		'body'     => array( 'type' => 'richText', 'rules' => array( 'min' => 5 ), 'access' => array( 'read' => array( 'role' => 'editor' ) ) ),
		'summary'  => array( 'type' => 'text' ),
		'secret'   => array( 'type' => 'text', 'access' => array( 'read' => array( 'role' => 'admin' ) ) ),
		'score'    => array( 'type' => 'integer', 'rules' => array( 'min' => 0, 'max' => 100 ) ),
		'contact'  => array( 'type' => 'email' ),
		'authorId' => array( 'type' => 'integer', 'references' => array( 'collection' => 'authors', 'column' => 'id' ) ),
	),
	'access'     => array(
		'read'   => array( 'role' => 'author' ),
		'create' => array( 'role' => 'author' ),
		'update' => array( 'role' => 'author' ),
		'delete' => array( 'role' => 'editor' ),
	),
	'wp'         => array(
		'postType'       => 'sp_author_docs',
		'groupKey'       => 'group_sp_author_docs',
		'metaPrefix'     => 'sp_',
		'fieldKeyPrefix' => 'field_sp_author_docs_',
	),
);
// Second collection restricted to admin writes to test nested save_post authorization.
$schema['collections']['adminAudit'] = array(
	'key'        => 'adminAudit',
	'label'      => 'Admin Audit',
	'editor'     => true,
	'drafts'     => false,
	'revisions'  => false,
	'primaryKey' => 'id',
	'title'      => 'title',
	'slug'       => 'slug',
	'columns'    => array(
		'id'    => array( 'type' => 'integer', 'autoIncrement' => true, 'notNull' => true ),
		'title' => array( 'type' => 'text', 'notNull' => true, 'rules' => array( 'max' => 20 ) ),
		'slug'  => array( 'type' => 'slug' ),
	),
	'access'     => array(
		'read'   => array( 'role' => 'admin' ),
		'create' => array( 'role' => 'admin' ),
		'update' => array( 'role' => 'admin' ),
		'delete' => array( 'role' => 'admin' ),
	),
	'wp'         => array(
		'postType'       => 'sp_admin_audit',
		'groupKey'       => 'group_sp_admin_audit',
		'metaPrefix'     => 'sp_',
		'fieldKeyPrefix' => 'field_sp_admin_audit_',
	),
);

$wp = wpSite(
	'security_hardening',
	array(
		'schema'    => $schema,
		'functions' => file_get_contents( dirname( __DIR__ ) . '/fixtures/blog/functions.php' ),
		'identity'  => true,
		'users'     => array(
			'ed'      => 'editor',
			'alice'   => 'author',
			'contrib' => 'contributor',
			'sub'     => 'subscriber',
		),
	)
);
$app       = $wp->app();
$db        = \SpacePress\db();
$adminId   = $wp->userId( 'admin' );
$editorId  = $wp->userId( 'ed' );
$authorId  = $wp->userId( 'alice' );
$contribId = $wp->userId( 'contrib' );
$subId     = $wp->userId( 'sub' );

// ---------------------------------------------------------------- 1a. Schema::xmlrpc() & Hardening::switches()
$default_schema = new Schema( array( 'version' => 5, 'runtime' => Schema::SERIES ) );
eq( 'Schema::xmlrpc() defaults to false when omitted', $default_schema->xmlrpc(), false );
check( 'Hardening::switches() includes xmlrpc by default', in_array( 'xmlrpc', Hardening::switches( $default_schema ), true ) );

$false_schema = new Schema( array( 'version' => 5, 'runtime' => Schema::SERIES, 'xmlrpc' => false ) );
eq( 'Schema::xmlrpc() is false when explicitly false', $false_schema->xmlrpc(), false );
check( 'Hardening::switches() includes xmlrpc when false', in_array( 'xmlrpc', Hardening::switches( $false_schema ), true ) );

$true_schema = new Schema( array( 'version' => 5, 'runtime' => Schema::SERIES, 'xmlrpc' => true ) );
eq( 'Schema::xmlrpc() is true when explicitly enabled', $true_schema->xmlrpc(), true );
check( 'Hardening::switches() omits xmlrpc when explicitly enabled', ! in_array( 'xmlrpc', Hardening::switches( $true_schema ), true ) );

// ---------------------------------------------------------------- 2. Contributor privilege escalation fix
eq( 'WordPress contributor maps to subscriber (not author)', WpAuth::map( get_userdata( $contribId ) )['role'], 'subscriber' );
eq( 'WordPress author (with publish_posts) maps to author', WpAuth::map( get_userdata( $authorId ) )['role'], 'author' );
eq( 'WordPress editor maps to editor', WpAuth::map( get_userdata( $editorId ) )['role'], 'editor' );
eq( 'WordPress admin maps to admin', WpAuth::map( get_userdata( $adminId ) )['role'], 'admin' );
eq( 'WpUserStore::firstRole(contributor) returns null (not author)', WpUserStore::firstRole( 'contributor' ), null );
eq( 'WpUserStore::firstRole(author) returns author', WpUserStore::firstRole( 'author' ), 'author' );

// An author stripped of publish_posts drops to subscriber even if they retain edit_posts.
$demoted = get_userdata( $authorId );
$demoted->add_cap( 'publish_posts', false );
eq( 'author without publish_posts maps to subscriber despite edit_posts', WpAuth::map( get_userdata( $authorId ) )['role'], 'subscriber' );
$demoted->remove_cap( 'publish_posts' );
eq( 'restoring author capability maps back to author', WpAuth::map( get_userdata( $authorId ) )['role'], 'author' );

// Contributor cannot read or create on an author-gated collection.
[$st] = $wp->call( 'POST', '/authorDocs', array( 'title' => 'Escalation attempt' ), 'contrib' );
eq( 'contributor is refused on author-only create (403)', $st, 403 );
[$st] = $wp->call( 'GET', '/authorDocs', null, 'contrib' );
eq( 'contributor is refused on author-only read (403)', $st, 403 );
[$st] = $wp->call( 'POST', '/authorDocs', array( 'title' => 'Author doc' ), 'alice' );
eq( 'real author succeeds on author-only create (201)', $st, 201 );

// Runtime-only upgrade backfills stale sp_role values for existing Contributors without a schema change.
// First verify a failed role write does NOT mark roles current and propagates failure into Plugin::unavailable().
update_user_meta( $contribId, WpUserStore::ROLE_META, 'author' );
delete_option( WpUserStore::ROLE_VERSION_OPTION );
\SpacePress\Wp\InstallMarker::forget();
$blockRoleMeta = static fn ( mixed $check, int $objectId, string $metaKey ): mixed => WpUserStore::ROLE_META === $metaKey ? false : $check;
add_filter( 'update_user_metadata', $blockRoleMeta, PHP_INT_MAX, 3 );
try {
	\SpacePress\Wp\Plugin::instance()->maybeMigrate();
} finally {
	remove_filter( 'update_user_metadata', $blockRoleMeta, PHP_INT_MAX );
}
eq( 'failed role write leaves role mapping version unmarked', WpUserStore::rolesCurrent( true ), false );
check( 'failed role upgrade propagates failure into Plugin::unavailable()', \SpacePress\Wp\Plugin::instance()->unavailable() !== null );

// Clear unavailable for the next simulated request and verify retry succeeds.
$unavailableProp = new \ReflectionProperty( \SpacePress\Wp\Plugin::class, 'unavailable' );
$unavailableProp->setValue( \SpacePress\Wp\Plugin::instance(), null );
\SpacePress\Wp\InstallMarker::forget();
\SpacePress\Wp\Plugin::instance()->maybeMigrate();
eq( 'runtime-only upgrade recomputes stale contributor sp_role to subscriber', get_user_meta( $contribId, WpUserStore::ROLE_META, true ), 'subscriber' );
eq( 'runtime-only upgrade records current role mapping version', (int) get_option( WpUserStore::ROLE_VERSION_OPTION, 0 ), WpUserStore::ROLE_VERSION );
eq( 'successful role upgrade leaves Plugin::unavailable() null', \SpacePress\Wp\Plugin::instance()->unavailable(), null );

// ---------------------------------------------------------------- 1b. XML-RPC method filtering, search restriction, revisions & stripping
$filteredMethods = apply_filters(
	'xmlrpc_methods',
	array(
		'wp.getPost'               => 'this:wp_getPost',
		'wp.getPosts'              => 'this:wp_getPosts',
		'wp.getRevisions'          => 'this:wp_getRevisions',
		'wp.getUser'               => 'this:wp_getUser',
		'metaWeblog.getPost'       => 'this:mw_getPost',
		'metaWeblog.getRecentPosts' => 'this:mw_getRecentPosts',
		'blogger.getPost'          => 'this:blogger_getPost',
		'wp.getPage'               => 'this:wp_getPage',
		'wp.getAuthors'            => 'this:wp_getAuthors',
	)
);
check(
	'xmlrpc_methods strips unfiltered legacy read methods while keeping wp.* methods',
	isset( $filteredMethods['wp.getPost'], $filteredMethods['wp.getPosts'], $filteredMethods['wp.getRevisions'], $filteredMethods['wp.getUser'] )
	&& ! array_key_exists( 'metaWeblog.getPost', $filteredMethods )
	&& ! array_key_exists( 'metaWeblog.getRecentPosts', $filteredMethods )
	&& ! array_key_exists( 'blogger.getPost', $filteredMethods )
	&& ! array_key_exists( 'wp.getPage', $filteredMethods )
	&& ! array_key_exists( 'wp.getAuthors', $filteredMethods ),
	array_keys( $filteredMethods )
);

$authorRow = $db->insert( 'authors', array( 'name' => 'Ada', 'email' => 'ada@example.test' ), true )[0];
$docRow    = $db->insert(
	'authorDocs',
	array(
		'title'    => 'Classified Brief',
		'body'     => 'Editors-only body with needle-xyz',
		'summary'  => 'Visible summary text',
		'secret'   => 'Admins-only secret',
		'score'    => 50,
		'authorId' => (int) $authorRow['id'],
	),
	true
)[0];
$docId     = (int) $docRow['id'];
$rawPost   = get_post( $docId, ARRAY_A );
$prepared  = array(
	'post_id'       => (string) $docId,
	'post_title'    => $rawPost['post_title'],
	'post_content'  => $rawPost['post_content'],
	'post_excerpt'  => 'Visible summary text',
	'post_name'     => $rawPost['post_name'],
	'link'          => 'https://example.test/doc',
	'custom_fields' => array(
		array( 'id' => '1', 'key' => 'sp_secret', 'value' => 'Admins-only secret' ),
		array( 'id' => '2', 'key' => 'sp_score', 'value' => '50' ),
	),
);

// Author cannot read body (editor-only) or secret (admin-only), so XML-RPC strips both + sp_secret custom field.
wp_set_current_user( $authorId );
$forAuthor = apply_filters( 'xmlrpc_prepare_post', $prepared, $rawPost, array( 'post', 'custom_fields' ) );
check( 'xmlrpc_prepare_post strips editor-only post_content for author', ! array_key_exists( 'post_content', $forAuthor ), $forAuthor );
eq( 'xmlrpc_prepare_post keeps readable summary excerpt for author', $forAuthor['post_excerpt'] ?? null, 'Visible summary text' );
eq( 'xmlrpc_prepare_post strips admin-only custom field for author while keeping readable meta', array_column( $forAuthor['custom_fields'], 'key' ), array( 'sp_score' ) );
eq( 'xmlrpc_prepare_post keeps readable title for author', $forAuthor['post_title'], 'Classified Brief' );

// Revisions passed to xmlrpc_prepare_post (post_type = revision) resolve parent collection and strip hidden fields.
$revisionPost = array(
	'ID'           => 999991,
	'post_type'    => 'revision',
	'post_parent'  => $docId,
	'post_title'   => 'Old Brief',
	'post_content' => 'Old editors-only body',
);
$revForAuthor = apply_filters( 'xmlrpc_prepare_post', $prepared, $revisionPost, array( 'post', 'custom_fields' ) );
check( 'xmlrpc_prepare_post strips editor-only post_content on revision for author', ! array_key_exists( 'post_content', $revForAuthor ), $revForAuthor );
eq( 'xmlrpc_prepare_post strips admin-only custom field on revision for author', array_column( $revForAuthor['custom_fields'], 'key' ), array( 'sp_score' ) );

// Editor sees body and still loses admin-only sp_secret.
wp_set_current_user( $editorId );
$forEditor = apply_filters( 'xmlrpc_prepare_post', $prepared, $rawPost, array( 'post', 'custom_fields' ) );
eq( 'xmlrpc_prepare_post keeps editor-readable post_content for editor', $forEditor['post_content'], 'Editors-only body with needle-xyz' );
eq( 'xmlrpc_prepare_post strips admin-only sp_secret for editor', array_column( $forEditor['custom_fields'], 'key' ), array( 'sp_score' ) );

// Admin sees both.
wp_set_current_user( $adminId );
$forAdmin = apply_filters( 'xmlrpc_prepare_post', $prepared, $rawPost, array( 'post', 'custom_fields' ) );
eq( 'xmlrpc_prepare_post keeps all readable fields for admin', array_column( $forAdmin['custom_fields'], 'key' ), array( 'sp_secret', 'sp_score' ) );

// Subscriber cannot read the post at all: xmlrpc_prepare_post rejects the direct read with IXR_Error(403) and zero metadata.
wp_set_current_user( $subId );
$forSub = apply_filters( 'xmlrpc_prepare_post', $prepared, $rawPost, array( 'post', 'custom_fields' ) );
check(
	'xmlrpc_prepare_post rejects unauthorized direct read with 403 IXR_Error (no metadata leaked)',
	$forSub instanceof \IXR_Error && 403 === $forSub->code,
	$forSub
);
$revForSub = apply_filters( 'xmlrpc_prepare_post', $prepared, $revisionPost, array( 'post', 'custom_fields' ) );
check(
	'xmlrpc_prepare_post rejects unauthorized revision read with 403 IXR_Error',
	$revForSub instanceof \IXR_Error && 403 === $revForSub->code,
	$revForSub
);

// xmlrpc_prepare_user: editor cannot read admin-only email, admin can, anonymous cannot read member at all.
$targetUser   = get_userdata( $authorId );
$preparedUser = array(
	'user_id'      => (string) $authorId,
	'username'     => $targetUser->user_login,
	'email'        => $targetUser->user_email,
	'display_name' => $targetUser->display_name,
	'roles'        => $targetUser->roles,
);
wp_set_current_user( $editorId );
$userForEditor = apply_filters( 'xmlrpc_prepare_user', $preparedUser, $targetUser, array( 'all' ) );
check( 'xmlrpc_prepare_user strips admin-only email for editor', ! array_key_exists( 'email', $userForEditor ) && isset( $userForEditor['display_name'] ), $userForEditor );

wp_set_current_user( $adminId );
$userForAdmin = apply_filters( 'xmlrpc_prepare_user', $preparedUser, $targetUser, array( 'all' ) );
eq( 'xmlrpc_prepare_user keeps email for admin', $userForAdmin['email'] ?? null, $targetUser->user_email );

wp_set_current_user( 0 );
$userForAnon = apply_filters( 'xmlrpc_prepare_user', $preparedUser, $targetUser, array( 'all' ) );
eq( 'xmlrpc_prepare_user strips all fields except user_id for anonymous viewer', array_keys( $userForAnon ), array( 'user_id' ) );

// ---------------------------------------------------------------- 3. Bearer::resolve() cookie-fallback leak
$savedAuth = $_SERVER['HTTP_AUTHORIZATION'] ?? null;
try {
	// Invalid Bearer (including case-insensitive scheme) alongside a WordPress login cookie ($adminId) MUST return 0.
	$_SERVER['HTTP_AUTHORIZATION'] = 'Bearer invalid.jwt.token';
	eq( 'Bearer::resolve() returns 0 (anonymous) on invalid Bearer even when cookie resolved admin', Bearer::resolve( $adminId ), 0 );
	eq( 'Bearer::failure() records invalid_token', Bearer::failure(), 'invalid_token' );
	$_SERVER['HTTP_AUTHORIZATION'] = 'bearer invalid.jwt.token';
	eq( 'Bearer::resolve() returns 0 on lowercase bearer scheme with cookie user', Bearer::resolve( $adminId ), 0 );

	// Malformed explicit Bearer credentials (non-JWT, empty token) MUST NOT fall back to cookie user.
	foreach ( array( 'Bearer invalid', 'Bearer', 'Bearer   ', 'Bearer a.b', 'bearer not-a-jwt' ) as $malformed ) {
		$_SERVER['HTTP_AUTHORIZATION'] = $malformed;
		eq( "Bearer::resolve() returns 0 on malformed header '$malformed' with cookie user", Bearer::resolve( $adminId ), 0 );
		eq( "Bearer::failure() records invalid_token for '$malformed'", Bearer::failure(), 'invalid_token' );
	}

	// Non-Bearer Authorization schemes (e.g. Basic) are ignored by Bearer::resolve().
	$_SERVER['HTTP_AUTHORIZATION'] = 'Basic dXNlcjpwYXNz';
	eq( 'Bearer::resolve() preserves cookie user on non-Bearer Authorization scheme', Bearer::resolve( $adminId ), $adminId );
	eq( 'Bearer::failure() is null on non-Bearer Authorization scheme', Bearer::failure(), null );

	// Expired / revoked / suspended Bearer alongside cookie user MUST also return 0.
	$expiredJwt = Keys::sign(
		array(
			'iss' => OAuth::issuer(),
			'sub' => (string) $authorId,
			'exp' => time() - 60,
			'iat' => time() - 120,
			'jti' => 'expired-jti',
		)
	);
	$_SERVER['HTTP_AUTHORIZATION'] = 'Bearer ' . $expiredJwt;
	eq( 'Bearer::resolve() returns 0 on expired Bearer with cookie user', Bearer::resolve( $adminId ), 0 );
	eq( 'Bearer::failure() records invalid_token for expired token', Bearer::failure(), 'invalid_token' );

	// Suspended account's signed JWT alongside cookie user returns 0 and records suspended.
	IdentityPlugin::$accounts->ensure( $subId );
	IdentityPlugin::$db->run(
		'UPDATE ' . IdentityPlugin::$db->prefix . "accounts SET status='suspended' WHERE wp_user_id=%d",
		$subId
	);
	$suspendedJwt = Keys::sign(
		array(
			'iss' => OAuth::issuer(),
			'sub' => (string) $subId,
			'exp' => time() + 300,
			'iat' => time(),
			'jti' => 'suspended-jti',
		)
	);
	$_SERVER['HTTP_AUTHORIZATION'] = 'Bearer ' . $suspendedJwt;
	eq( 'Bearer::resolve() returns 0 on suspended account Bearer with cookie user', Bearer::resolve( $adminId ), 0 );
	eq( 'Bearer::failure() records suspended', Bearer::failure(), 'suspended' );
	IdentityPlugin::$db->run(
		'UPDATE ' . IdentityPlugin::$db->prefix . "accounts SET status='active' WHERE wp_user_id=%d",
		$subId
	);

	// Without a Bearer header, the cookie user is preserved.
	unset( $_SERVER['HTTP_AUTHORIZATION'] );
	eq( 'Bearer::resolve() preserves cookie user when no Bearer header is sent', Bearer::resolve( $adminId ), $adminId );
	eq( 'Bearer::failure() is null when no Bearer header is sent', Bearer::failure(), null );
} finally {
	if ( null === $savedAuth ) {
		unset( $_SERVER['HTTP_AUTHORIZATION'] );
	} else {
		$_SERVER['HTTP_AUTHORIZATION'] = $savedAuth;
	}
	Bearer::resolve( 0 );
}

// ---------------------------------------------------------------- 4. EditorSave validation bypasses & nested stack
final class TestWpDie extends \RuntimeException {
	public function __construct( string $message, public readonly int $status = 500 ) {
		parent::__construct( $message );
	}
}
$dieHandler = static function (): callable {
	return static function ( mixed $message, mixed $title = '', mixed $args = array() ): never {
		$status = is_array( $args ) ? (int) ( $args['response'] ?? 500 ) : 500;
		throw new TestWpDie( is_string( $message ) ? $message : 'wp_die', $status );
	};
};
add_filter( 'wp_die_handler', $dieHandler, PHP_INT_MAX );

$expectDie = static function ( string $label, callable $fn, int $expectedStatus ): void {
	try {
		$fn();
		check( "$label (expected refusal $expectedStatus, succeeded)", false );
	} catch ( TestWpDie $e ) {
		eq( $label, $e->status, $expectedStatus );
	} catch ( \SpacePress\HttpError $e ) {
		eq( $label, $e->status, $expectedStatus );
	}
};

// 4a. With get_current_user_id() === 0 (WP-CLI, WP-Cron, Action Scheduler, webhooks):
wp_set_current_user( 0 );
$beforeCount = count( $db->findMany( 'authorDocs', array() ) );

// Invalid core column (title > 40 chars) is refused and rolled back even when user_id === 0.
$expectDie(
	'EditorSave refuses oversized title when user_id === 0',
	static fn () => wp_insert_post(
		array(
			'post_type'   => 'sp_author_docs',
			'post_status' => 'publish',
			'post_title'  => str_repeat( 'A', 60 ),
		)
	),
	422
);
eq( 'rolled back invalid-title insert when user_id === 0', count( $db->findMany( 'authorDocs', array() ) ), $beforeCount );

// Invalid meta field (score < 0 or bad email) is refused when user_id === 0.
$expectDie(
	'EditorSave refuses out-of-range meta field when user_id === 0',
	static fn () => wp_insert_post(
		array(
			'post_type'   => 'sp_author_docs',
			'post_status' => 'publish',
			'post_title'  => 'Bad Score',
			'meta_input'  => array( 'sp_score' => '-5' ),
		)
	),
	422
);
$expectDie(
	'EditorSave refuses invalid email meta field when user_id === 0',
	static fn () => wp_insert_post(
		array(
			'post_type'   => 'sp_author_docs',
			'post_status' => 'publish',
			'post_title'  => 'Bad Email',
			'meta_input'  => array( 'sp_contact' => 'not-an-email' ),
		)
	),
	422
);

// Broken reference (nonexistent authorId) is refused when user_id === 0.
$expectDie(
	'EditorSave refuses nonexistent reference when user_id === 0',
	static fn () => wp_insert_post(
		array(
			'post_type'   => 'sp_author_docs',
			'post_status' => 'publish',
			'post_title'  => 'Broken Ref',
			'meta_input'  => array( 'sp_authorId' => '999999' ),
		)
	),
	409
);
eq( 'all invalid user_id === 0 inserts rolled back cleanly', count( $db->findMany( 'authorDocs', array() ) ), $beforeCount );

// Valid write with user_id === 0 succeeds (CLI/cron/webhook with valid data).
$validCliId = wp_insert_post(
	array(
		'post_type'   => 'sp_author_docs',
		'post_status' => 'publish',
		'post_title'  => 'Valid Cron Doc',
		'meta_input'  => array(
			'sp_score'    => '42',
			'sp_contact'  => 'cron@example.test',
			'sp_authorId' => (string) $authorRow['id'],
		),
	)
);
check( 'valid wp_insert_post with user_id === 0 succeeds', is_int( $validCliId ) && $validCliId > 0, $validCliId );

// Invalid wp_update_post with user_id === 0 is refused and rolled back.
$expectDie(
	'EditorSave refuses invalid wp_update_post when user_id === 0',
	static fn () => wp_update_post(
		array(
			'ID'         => $validCliId,
			'post_title' => str_repeat( 'Z', 60 ),
		)
	),
	422
);
eq( 'rolled back invalid update leaves original title intact', get_post( $validCliId )->post_title, 'Valid Cron Doc' );

// Direct wp_update_post explicitly clearing an optional core column (`post_content`) with min rule is refused (not skipped).
wp_update_post(
	array(
		'ID'           => $validCliId,
		'post_content' => 'Long enough body text',
	)
);
$expectDie(
	'EditorSave refuses direct wp_update_post clearing optional core column that violates min rule',
	static fn () => wp_update_post(
		array(
			'ID'           => $validCliId,
			'post_content' => '',
		)
	),
	422
);
eq( 'rolled back empty-content clear leaves original content intact', get_post( $validCliId )->post_content, 'Long enough body text' );

// Explicit internal SpacePress system write bypasses EditorSave validation ONLY for the designated write;
// child collection writes triggered by its save_post hooks are still validated!
$sysId = EditorSave::asSystem(
	static fn () => wp_insert_post(
		array(
			'post_type'   => 'sp_author_docs',
			'post_status' => 'publish',
			'post_title'  => str_repeat( 'S', 60 ),
		)
	)
);
check( 'EditorSave::asSystem() explicitly allows internal SpacePress system writes', is_int( $sysId ) && $sysId > 0, $sysId );

$docsBeforeSysChild = count( $db->findMany( 'authorDocs', array() ) );
$pageChildHook      = static function ( int $postId, \WP_Post $post ) use ( &$pageChildHook ): void {
	if ( 'page' !== $post->post_type ) {
		return;
	}
	remove_action( 'save_post', $pageChildHook, 10 );
	wp_insert_post(
		array(
			'post_type'   => 'sp_author_docs',
			'post_status' => 'publish',
			'post_title'  => str_repeat( 'P', 60 ),
		)
	);
};
add_action( 'save_post', $pageChildHook, 10, 2 );
$expectDie(
	'child collection write from Page save_post inside EditorSave::asSystem() is still validated and refused',
	static fn () => EditorSave::asSystem(
		static fn () => wp_insert_post(
			array(
				'post_type'   => 'page',
				'post_status' => 'publish',
				'post_title'  => 'System Route Page',
			)
		),
		'page',
		null
	),
	422
);
remove_action( 'save_post', $pageChildHook, 10 );
eq( 'invalid child write inside Page asSystem() did not persist', count( $db->findMany( 'authorDocs', array() ) ), $docsBeforeSysChild );

// Unrelated clean_post_cache() inside a metadata hook must NOT steal a create scope's post ID.
$cleanOtherHook = static function ( int $metaId, int $objectId, string $metaKey ) use ( &$cleanOtherHook, $validCliId ): void {
	if ( 'sp_score' !== $metaKey || $objectId === $validCliId ) {
		return;
	}
	remove_action( 'added_post_meta', $cleanOtherHook, 10 );
	clean_post_cache( $validCliId );
};
add_action( 'added_post_meta', $cleanOtherHook, 10, 3 );
$metaCleanId = wp_insert_post(
	array(
		'post_type'   => 'sp_author_docs',
		'post_status' => 'publish',
		'post_title'  => 'Meta Clean Safe',
		'meta_input'  => array( 'sp_score' => '15' ),
	)
);
remove_action( 'added_post_meta', $cleanOtherHook, 10 );
eq( 'create scope committed cleanly despite metadata hook cleaning another post cache', \SpacePress\Wp\Plugin::instance()->connection()->inTransaction(), false );
EditorSave::shutdown();
check( 'newly inserted post persists after shutdown when metadata hook cleaned existing post cache', is_int( $metaCleanId ) && $metaCleanId > 0 && get_post( $metaCleanId ) instanceof \WP_Post );

// Joined wp_update_post(..., false, false) (omitting wp_after_insert_post) inside Db::transaction()
// MUST block commit until validation completes, while delaying wp_after_insert_post until before commit succeeds.
$skippedHooksBlocked = false;
try {
	$db->transaction(
		static function () use ( $validCliId ): void {
			wp_update_post(
				array(
					'ID'         => $validCliId,
					'post_title' => str_repeat( 'U', 60 ),
				),
				false,
				false
			);
		}
	);
} catch ( \RuntimeException $e ) {
	$skippedHooksBlocked = str_contains( $e->getMessage(), 'Cannot commit' );
}
check( 'Db::transaction() blocks commit when joined wp_update_post omits wp_after_insert_post', $skippedHooksBlocked );
eq( 'rolled back unchecked joined update leaves original title intact', get_post( $validCliId )->post_title, 'Valid Cron Doc' );

// Caller that deliberately delays wp_after_insert_post and invokes it before commit still succeeds.
$db->transaction(
	static function () use ( $validCliId ): void {
		$beforePost = get_post( $validCliId );
		wp_update_post(
			array(
				'ID'         => $validCliId,
				'post_title' => 'Delayed After Hook OK',
			),
			false,
			false
		);
		wp_after_insert_post( get_post( $validCliId ), true, $beforePost );
	}
);
eq( 'delayed wp_after_insert_post before commit succeeds', get_post( $validCliId )->post_title, 'Delayed After Hook OK' );
wp_update_post( array( 'ID' => $validCliId, 'post_title' => 'Valid Cron Doc' ) );

// 4b. Nested save_post stack:
// Nested invalid save inside save_post hook MUST be caught and roll back BOTH outer and inner writes!
wp_set_current_user( $adminId );
$docsBefore  = count( $db->findMany( 'authorDocs', array() ) );
$auditBefore = count( $db->findMany( 'adminAudit', array() ) );
$nestedInvalidHook = static function ( int $postId, \WP_Post $post ) use ( &$nestedInvalidHook ): void {
	if ( 'sp_author_docs' !== $post->post_type ) {
		return;
	}
	remove_action( 'save_post', $nestedInvalidHook, 10 );
	// Trigger a nested save on adminAudit with an oversized title (> 20 chars).
	wp_insert_post(
		array(
			'post_type'   => 'sp_admin_audit',
			'post_status' => 'publish',
			'post_title'  => str_repeat( 'X', 35 ),
		)
	);
};
add_action( 'save_post', $nestedInvalidHook, 10, 2 );
$expectDie(
	'nested save_post write violating validation is refused',
	static fn () => wp_insert_post(
		array(
			'post_type'   => 'sp_author_docs',
			'post_status' => 'publish',
			'post_title'  => 'Outer Valid',
		)
	),
	422
);
remove_action( 'save_post', $nestedInvalidHook, 10 );
// Uncaught refusal keeps transaction rollback-only until shutdown (cannot commit), then shutdown rolls back both rows.
eq( 'connection is marked rollback-only after uncaught nested validation refusal', \SpacePress\Wp\Plugin::instance()->connection()->isRollbackOnly(), true );
EditorSave::shutdown();
eq( 'connection is no longer in a transaction after shutdown rollback', \SpacePress\Wp\Plugin::instance()->connection()->inTransaction(), false );
eq( 'outer post rolled back when nested save_post failed validation', count( $db->findMany( 'authorDocs', array() ) ), $docsBefore );
eq( 'inner post rolled back when nested save_post failed validation', count( $db->findMany( 'adminAudit', array() ) ), $auditBefore );

// Nested unauthorized save inside save_post hook: author saves authorDocs (allowed), hook attempts
// to insert into admin-only adminAudit (FORBIDDEN) -> MUST be refused and roll back both!
wp_set_current_user( $authorId );
$nestedUnauthHook = static function ( int $postId, \WP_Post $post ) use ( &$nestedUnauthHook ): void {
	if ( 'sp_author_docs' !== $post->post_type ) {
		return;
	}
	remove_action( 'save_post', $nestedUnauthHook, 10 );
	wp_insert_post(
		array(
			'post_type'   => 'sp_admin_audit',
			'post_status' => 'publish',
			'post_title'  => 'Sneaky Audit',
		)
	);
};
add_action( 'save_post', $nestedUnauthHook, 10, 2 );
$expectDie(
	'nested save_post write violating access rule is refused (403)',
	static fn () => wp_insert_post(
		array(
			'post_type'   => 'sp_author_docs',
			'post_status' => 'publish',
			'post_title'  => 'Author Outer',
		)
	),
	403
);
remove_action( 'save_post', $nestedUnauthHook, 10 );
eq( 'connection is marked rollback-only after uncaught nested auth refusal', \SpacePress\Wp\Plugin::instance()->connection()->isRollbackOnly(), true );
EditorSave::shutdown();
eq( 'connection is no longer in a transaction after nested auth shutdown rollback', \SpacePress\Wp\Plugin::instance()->connection()->inTransaction(), false );
eq( 'outer post rolled back when nested save_post failed authorization', count( $db->findMany( 'authorDocs', array() ) ), $docsBefore );
eq( 'inner admin-only post not created by author via nested save_post', count( $db->findMany( 'adminAudit', array() ) ), $auditBefore );

// If a pre_post_update callback catches a refused nested save BEFORE WordPress runs $wpdb->update(),
// the outer transaction MUST stay open in rollback-only mode so the outer update rolls back too!
wp_set_current_user( $adminId );
$preUpdateSwallowed = null;
$preUpdateHook      = static function ( int $postId ) use ( &$preUpdateHook, &$preUpdateSwallowed, $validCliId ): void {
	if ( $postId !== $validCliId ) {
		return;
	}
	remove_action( 'pre_post_update', $preUpdateHook, 10 );
	try {
		wp_insert_post(
			array(
				'post_type'   => 'sp_admin_audit',
				'post_status' => 'publish',
				'post_title'  => str_repeat( 'P', 35 ),
			)
		);
	} catch ( \Throwable $e ) {
		$preUpdateSwallowed = $e;
	}
};
add_action( 'pre_post_update', $preUpdateHook, 10, 1 );
$expectDie(
	'outer wp_update_post refuses and rolls back when pre_post_update hook swallowed nested refusal',
	static fn () => wp_update_post(
		array(
			'ID'         => $validCliId,
			'post_title' => 'Must Not Persist Outside Tx',
		)
	),
	422
);
remove_action( 'pre_post_update', $preUpdateHook, 10 );
check( 'pre_post_update hook caught nested refusal', $preUpdateSwallowed instanceof \SpacePress\HttpError && 422 === $preUpdateSwallowed->status );
eq( 'connection is not in a transaction immediately after pre_post_update swallowed refusal', \SpacePress\Wp\Plugin::instance()->connection()->inTransaction(), false );
clean_post_cache( $validCliId );
eq( 'outer update did NOT persist outside transaction after pre_post_update swallowed nested refusal', get_post( $validCliId )->post_title, 'Valid Cron Doc' );
eq( 'inner row did NOT persist after pre_post_update swallowed nested refusal', count( $db->findMany( 'adminAudit', array() ) ), $auditBefore );

// Even if the enclosing save_post hook catches and swallows the nested refusal exception, the outer
// save MUST NOT commit the refused inner row (or the outer row).
wp_set_current_user( $adminId );
$swallowedError  = null;
$swallowingHook  = static function ( int $postId, \WP_Post $post ) use ( &$swallowingHook, &$swallowedError ): void {
	if ( 'sp_author_docs' !== $post->post_type ) {
		return;
	}
	remove_action( 'save_post', $swallowingHook, 10 );
	try {
		wp_insert_post(
			array(
				'post_type'   => 'sp_admin_audit',
				'post_status' => 'publish',
				'post_title'  => str_repeat( 'Y', 35 ),
			)
		);
	} catch ( \Throwable $e ) {
		$swallowedError = $e;
	}
};
add_action( 'save_post', $swallowingHook, 10, 2 );
$expectDie(
	'outer save refuses cleanly when enclosing save_post hook swallowed nested refusal',
	static fn () => wp_insert_post(
		array(
			'post_type'   => 'sp_author_docs',
			'post_status' => 'publish',
			'post_title'  => 'Outer Swallowed',
		)
	),
	422
);
remove_action( 'save_post', $swallowingHook, 10 );
check( 'enclosing hook caught nested refusal exception', $swallowedError instanceof \SpacePress\HttpError && 422 === $swallowedError->status );
eq( 'connection is not in a transaction after swallowed nested refusal', \SpacePress\Wp\Plugin::instance()->connection()->inTransaction(), false );
eq( 'outer save did not persist after swallowed nested refusal', count( $db->findMany( 'authorDocs', array() ) ), $docsBefore );
eq( 'refused inner row did not persist even when enclosing hook caught exception', count( $db->findMany( 'adminAudit', array() ) ), $auditBefore );

// Inside an external Db::transaction(), swallowing a refused nested wp_insert_post marks the
// transaction rollback-only so commit() refuses and rolls back everything.
$txFailed = false;
try {
	$db->transaction(
		static function (): void {
			try {
				wp_insert_post(
					array(
						'post_type'   => 'sp_admin_audit',
						'post_status' => 'publish',
						'post_title'  => str_repeat( 'Q', 35 ),
					)
				);
			} catch ( \Throwable ) {
				// Swallow inner failure inside outer transaction.
			}
		}
	);
} catch ( \RuntimeException $e ) {
	$txFailed = str_contains( $e->getMessage(), 'Cannot commit' );
}
check( 'Db::transaction() refuses to commit after swallowed nested EditorSave refusal', $txFailed );
eq( 'refused nested write inside Db::transaction() did not persist', count( $db->findMany( 'adminAudit', array() ) ), $auditBefore );

// Valid nested save inside save_post hook as admin succeeds and commits BOTH posts!
wp_set_current_user( $adminId );
$innerCreatedId  = 0;
$nestedValidHook = static function ( int $postId, \WP_Post $post ) use ( &$nestedValidHook, &$innerCreatedId ): void {
	if ( 'sp_author_docs' !== $post->post_type ) {
		return;
	}
	remove_action( 'save_post', $nestedValidHook, 10 );
	$innerCreatedId = (int) wp_insert_post(
		array(
			'post_type'   => 'sp_admin_audit',
			'post_status' => 'publish',
			'post_title'  => 'Valid Nested',
		)
	);
};
add_action( 'save_post', $nestedValidHook, 10, 2 );
$outerCreatedId = wp_insert_post(
	array(
		'post_type'   => 'sp_author_docs',
		'post_status' => 'publish',
		'post_title'  => 'Outer Committed',
	)
);
remove_action( 'save_post', $nestedValidHook, 10 );
check( 'valid nested save_post succeeds for both outer and inner posts', is_int( $outerCreatedId ) && $outerCreatedId > 0 && $innerCreatedId > 0 );
eq( 'outer post persisted after valid nested save', count( $db->findMany( 'authorDocs', array() ) ), $docsBefore + 1 );
eq( 'inner post persisted after valid nested save', count( $db->findMany( 'adminAudit', array() ) ), $auditBefore + 1 );

remove_filter( 'wp_die_handler', $dieHandler, PHP_INT_MAX );

// ---------------------------------------------------------------- 5a. OIDC signing key wrapping, fallback, lazy re-seal & salt rotation
delete_option( 'sp_identity_signing_keys' );
$masterKeyValue = '';
$masterKeyFilter = static function () use ( &$masterKeyValue ): string {
	return $masterKeyValue;
};
add_filter( 'sp_identity_master_key', $masterKeyFilter );

// Step A: Without SP_IDENTITY_MASTER_KEY, Keys::rotate() seals with legacy wp_salt('secure_auth').
Keys::rotate();
$storedLegacy = get_option( 'sp_identity_signing_keys' );
check( 'legacy key without SP_IDENTITY_MASTER_KEY uses legacy base64 format', ! str_starts_with( $storedLegacy[0]['private'], 'v1:' ) );
$legacyKid = $storedLegacy[0]['kid'];
$jwt1      = Keys::sign( array( 'iss' => OAuth::issuer(), 'sub' => '1', 'exp' => time() + 300 ) );
check( 'legacy salt-sealed key signs and verifies JWT', is_array( Keys::verify( $jwt1 ) ) );

// Step B: Configure SP_IDENTITY_MASTER_KEY -> existing salt-wrapped key still opens AND lazily re-seals on sign()!
$masterKeyValue = 'k1:super-secret-master-key-one';
$needsReseal    = false;
$plain          = Security::open( $storedLegacy[0]['private'], $needsReseal );
check( 'Security::open() falls back to wp_salt and flags needsReseal=true', str_contains( $plain, 'PRIVATE KEY' ) && true === $needsReseal );

$jwt2 = Keys::sign( array( 'iss' => OAuth::issuer(), 'sub' => '2', 'exp' => time() + 300 ) );
check( 'Keys::sign() succeeds with legacy key when SP_IDENTITY_MASTER_KEY is enabled', is_array( Keys::verify( $jwt2 ) ) );
$storedAfterReseal = get_option( 'sp_identity_signing_keys' );
eq( 'lazy re-seal keeps the same kid', $storedAfterReseal[0]['kid'], $legacyKid );
check( 'lazy re-seal upgraded stored ciphertext to v1:k1: format', str_starts_with( $storedAfterReseal[0]['private'], 'v1:k1:' ) );

// Step C: Rotating wp_salt('secure_auth') NEVER bricks OIDC once sealed with SP_IDENTITY_MASTER_KEY!
$saltRotate = static fn ( string $salt, string $scheme ): string => 'secure_auth' === $scheme ? 'rotated-salt-' . bin2hex( random_bytes( 8 ) ) : $salt;
add_filter( 'salt', $saltRotate, PHP_INT_MAX, 2 );
$jwt3 = Keys::sign( array( 'iss' => OAuth::issuer(), 'sub' => '3', 'exp' => time() + 300 ) );
check( 'rotating wp_salt(secure_auth) does not break OIDC signing under SP_IDENTITY_MASTER_KEY', is_array( Keys::verify( $jwt3 ) ) );
remove_filter( 'salt', $saltRotate, PHP_INT_MAX );

// Step D: Key ring rotation (k2 active, k1 previous) decrypts k1-sealed key and lazily re-seals under k2!
$masterKeyValue = 'k2:new-rotated-master-key,k1:super-secret-master-key-one';
$needsReseal2   = false;
Security::open( $storedAfterReseal[0]['private'], $needsReseal2 );
eq( 'k1-sealed key under k2,k1 ring flags needsReseal=true', $needsReseal2, true );
$jwt4 = Keys::sign( array( 'iss' => OAuth::issuer(), 'sub' => '4', 'exp' => time() + 300 ) );
check( 'Keys::sign() succeeds across master key ring rotation', is_array( Keys::verify( $jwt4 ) ) );
$storedAfterK2 = get_option( 'sp_identity_signing_keys' );
check( 'lazy re-seal re-wrapped key from k1 to k2', str_starts_with( $storedAfterK2[0]['private'], 'v1:k2:' ) );

// Step E: Once k1 is dropped from the ring, k2-sealed key still signs cleanly AND MFA authenticators
// enrolled while k1 was active STILL verify cleanly (versioned wrapping is scoped to signing keys).
$masterKeyValue = 'k1:super-secret-master-key-one';
$mfa            = new Mfa( IdentityPlugin::$db, IdentityPlugin::$security );
IdentityPlugin::$accounts->ensure( $authorId );
$mfaSetup = $mfa->setup( $authorId, 'alice@example.test' );
$mfaTotp  = \SpacePress\Identity\Vendor\OTPHP\TOTP::createFromSecret( $mfaSetup['secret'] );
$masterKeyValue = 'k2:new-rotated-master-key';
$jwt5           = Keys::sign( array( 'iss' => OAuth::issuer(), 'sub' => '5', 'exp' => time() + 300 ) );
check( 'k2-sealed key works after k1 is removed from the ring', is_array( Keys::verify( $jwt5 ) ) );
check( 'MFA authenticator enrolled under k1 still verifies after k1 is retired', $mfa->verify( $authorId, $mfaTotp->now(), true ) );

// Step F: Signing-key cache changes are published ONLY after outer commit, never polluted on rollback.
$committedKeys = get_option( 'sp_identity_signing_keys' );
$committedKid  = $committedKeys[0]['kid'];
$cacheInsideTx = null;
try {
	IdentityPlugin::$db->transaction(
		static function () use ( &$cacheInsideTx ): void {
			Keys::rotate();
			$cacheInsideTx = maybe_unserialize( wp_cache_get( 'sp_identity_signing_keys', 'options' ) );
			throw new \RuntimeException( 'rollback outer tx' );
		}
	);
} catch ( \RuntimeException ) {
	// Expected rollback.
}
eq( 'uncommitted Keys::rotate() inside outer transaction does not publish to shared option cache', $cacheInsideTx[0]['kid'] ?? null, $committedKid );
eq( 'outer transaction rollback leaves committed signing-key option cache unchanged', get_option( 'sp_identity_signing_keys' )[0]['kid'] ?? null, $committedKid );

// Same check when Keys::rotate() joins a SpacePress Db::transaction(): rollback leaves cache intact, commit publishes!
$cacheInsideSpTx = null;
try {
	$db->transaction(
		static function () use ( &$cacheInsideSpTx ): void {
			Keys::rotate();
			$cacheInsideSpTx = maybe_unserialize( wp_cache_get( 'sp_identity_signing_keys', 'options' ) );
			throw new \RuntimeException( 'rollback SpacePress tx' );
		}
	);
} catch ( \RuntimeException ) {
	// Expected rollback.
}
eq( 'uncommitted Keys::rotate() inside SpacePress transaction does not publish to shared option cache', $cacheInsideSpTx[0]['kid'] ?? null, $committedKid );
eq( 'SpacePress transaction rollback leaves committed signing-key option cache unchanged', get_option( 'sp_identity_signing_keys' )[0]['kid'] ?? null, $committedKid );

$db->transaction(
	static function (): void {
		Keys::rotate();
	}
);
check( 'SpacePress transaction commit invalidates signing-key option cache so new key is visible', get_option( 'sp_identity_signing_keys' )[0]['kid'] !== $committedKid );

// Step G: resealAll() throws Failure if SQL persistence fails, never misreporting success or 0.
$masterKeyValue = 'k3:third-master-key,k2:new-rotated-master-key';
$blockSqlUpdate = static fn ( string $sql ): string => str_starts_with( ltrim( $sql ), 'UPDATE' ) && str_contains( $sql, 'sp_identity_signing_keys' )
	? 'INVALID SQL TO SIMULATE PERSISTENCE FAILURE'
	: $sql;
add_filter( 'query', $blockSqlUpdate, PHP_INT_MAX );
$prevSuppress = $GLOBALS['wpdb']->suppress_errors( true );
$resealFailed = false;
try {
	Keys::resealAll();
} catch ( \SpacePress\Identity\Failure $e ) {
	$resealFailed = 'key_persistence_failed' === $e->kind;
} finally {
	$GLOBALS['wpdb']->suppress_errors( $prevSuppress );
	remove_filter( 'query', $blockSqlUpdate, PHP_INT_MAX );
}
check( 'Keys::resealAll() throws Failure when SQL persistence fails', $resealFailed );
eq( 'Keys::resealAll() succeeds and returns resealed count once persistence works', Keys::resealAll(), 2 );
eq( 'Keys::resealAll() returns 0 when all keys are already sealed under active key', Keys::resealAll(), 0 );

// Step H: Managed app Env::isolate() prevents Security::env() from inheriting process environment or constants.
remove_filter( 'sp_identity_master_key', $masterKeyFilter );
$envProp    = new \ReflectionProperty( \SpacePress\Env::class, 'variables' );
$savedVars  = $envProp->getValue();
$savedEnvMk = getenv( 'SP_IDENTITY_MASTER_KEY' );
putenv( 'SP_IDENTITY_MASTER_KEY=k9:host-process-secret' );
try {
	\SpacePress\Env::isolate( array() );
	eq( 'managed app with Env::isolate([]) does not inherit host SP_IDENTITY_MASTER_KEY', Security::masterKeys(), array() );
	\SpacePress\Env::isolate( array( 'SP_IDENTITY_MASTER_KEY' => 'k8:app-isolated-secret' ) );
	eq( 'managed app reads SP_IDENTITY_MASTER_KEY from its isolated env', array_keys( Security::masterKeys() ), array( 'k8' ) );
} finally {
	$envProp->setValue( null, $savedVars );
	if ( false === $savedEnvMk ) {
		putenv( 'SP_IDENTITY_MASTER_KEY' );
	} else {
		putenv( 'SP_IDENTITY_MASTER_KEY=' . $savedEnvMk );
	}
}

// ---------------------------------------------------------------- 5b. Proxy-aware client IP (SP_TRUSTED_PROXIES) & atomic login rate limiting
$savedServer = array(
	'REMOTE_ADDR'           => $_SERVER['REMOTE_ADDR'] ?? null,
	'HTTP_X_FORWARDED_FOR'  => $_SERVER['HTTP_X_FORWARDED_FOR'] ?? null,
	'HTTP_CF_CONNECTING_IP' => $_SERVER['HTTP_CF_CONNECTING_IP'] ?? null,
	'HTTP_TRUE_CLIENT_IP'   => $_SERVER['HTTP_TRUE_CLIENT_IP'] ?? null,
	'HTTP_X_REAL_IP'        => $_SERVER['HTTP_X_REAL_IP'] ?? null,
);
$trustedProxiesValue = '';
$trustedProxiesFilter = static function () use ( &$trustedProxiesValue ): string {
	return $trustedProxiesValue;
};
$trustedHeaderValue  = '';
$trustedHeaderFilter = static function () use ( &$trustedHeaderValue ): string {
	return $trustedHeaderValue;
};
add_filter( 'sp_identity_trusted_proxies', $trustedProxiesFilter );
add_filter( 'sp_identity_trusted_proxy_header', $trustedHeaderFilter );

try {
	// Without SP_TRUSTED_PROXIES, spoofed headers are completely ignored.
	$_SERVER['REMOTE_ADDR']           = '203.0.113.5';
	$_SERVER['HTTP_X_FORWARDED_FOR']  = '198.51.100.1';
	$_SERVER['HTTP_CF_CONNECTING_IP'] = '198.51.100.2';
	$_SERVER['HTTP_X_REAL_IP']        = '198.51.100.3';
	eq( 'clientIp() ignores forwarded headers when SP_TRUSTED_PROXIES is empty', Security::clientIp(), '203.0.113.5' );

	// With SP_TRUSTED_PROXIES configured, untrusted REMOTE_ADDR STILL ignores forwarded headers.
	$trustedProxiesValue = '10.0.0.0/8, 127.0.0.1, 2001:db8::/32';
	eq( 'clientIp() ignores forwarded headers when REMOTE_ADDR is not trusted', Security::clientIp(), '203.0.113.5' );

	// Trusted REMOTE_ADDR walks X-Forwarded-For right-to-left, skipping trusted proxy hops and defeating left-side spoofing.
	$_SERVER['REMOTE_ADDR']          = '10.1.2.3';
	$_SERVER['HTTP_X_FORWARDED_FOR'] = '1.2.3.4, 198.51.100.77, 10.9.8.7';
	eq( 'clientIp() returns rightmost untrusted IP from X-Forwarded-For behind trusted CIDR', Security::clientIp(), '198.51.100.77' );

	// Malformed hop in X-Forwarded-For stops right-to-left walk and falls back to REMOTE_ADDR (never skips into spoofed left hops).
	$_SERVER['HTTP_X_FORWARDED_FOR'] = '198.51.100.55, not-an-ip, 10.9.8.7';
	eq( 'clientIp() stops at malformed X-Forwarded-For hop and falls back to REMOTE_ADDR', Security::clientIp(), '10.1.2.3' );

	// Without SP_TRUSTED_PROXY_HEADER, non-authoritative headers (CF-Connecting-IP, True-Client-IP, X-Real-IP) are NEVER trusted even if XFF is absent.
	unset( $_SERVER['HTTP_X_FORWARDED_FOR'] );
	$_SERVER['REMOTE_ADDR']           = '2001:db8:abcd::1';
	$_SERVER['HTTP_CF_CONNECTING_IP'] = '198.51.100.88';
	$_SERVER['HTTP_TRUE_CLIENT_IP']   = '198.51.100.99';
	$_SERVER['HTTP_X_REAL_IP']        = '198.51.100.66';
	eq( 'clientIp() ignores CF-Connecting-IP/True-Client-IP/X-Real-IP unless explicitly configured', Security::clientIp(), '2001:db8:abcd::1' );

	// Explicit SP_TRUSTED_PROXY_HEADER=CF-Connecting-IP trusts ONLY CF-Connecting-IP behind trusted IPv6 CIDR.
	$trustedHeaderValue = 'CF-Connecting-IP';
	eq( 'clientIp() uses CF-Connecting-IP when explicitly configured as trusted proxy header', Security::clientIp(), '198.51.100.88' );
	unset( $_SERVER['HTTP_CF_CONNECTING_IP'] );
	eq( 'clientIp() does not fall back to True-Client-IP when configured for CF-Connecting-IP', Security::clientIp(), '2001:db8:abcd::1' );

	// Explicit SP_TRUSTED_PROXY_HEADER=True-Client-IP uses True-Client-IP only.
	$trustedHeaderValue = 'True-Client-IP';
	eq( 'clientIp() uses True-Client-IP when explicitly configured as trusted proxy header', Security::clientIp(), '198.51.100.99' );
	$trustedHeaderValue = '';

	// Atomic login rate limiting respects proxy-aware IP isolation and releases on success.
	$idb = IdentityPlugin::$db;
	$idb->run( "DELETE FROM {$idb->prefix}limits" );
	$trustedProxiesValue    = '10.0.0.0/8';
	$_SERVER['REMOTE_ADDR'] = '10.0.0.1';
	unset( $_SERVER['HTTP_TRUE_CLIENT_IP'], $_SERVER['HTTP_X_REAL_IP'] );

	$testLogin = 'throttle-user-' . bin2hex( random_bytes( 3 ) );
	$testPass  = 'correct-horse-battery';
	$testUid   = wp_insert_user(
		array(
			'user_login' => $testLogin,
			'user_pass'  => $testPass,
			'user_email' => "$testLogin@example.test",
			'role'       => 'subscriber',
		)
	);
	check( 'created test user for atomic login throttling', is_int( $testUid ) && $testUid > 0 );

	// Successful sign-ins release their reserved slots and leave 0 rows.
	$_SERVER['HTTP_X_FORWARDED_FOR'] = '198.51.100.10';
	for ( $i = 0; $i < 5; $i++ ) {
		$ok = wp_authenticate( $testLogin, $testPass );
		check( "successful sign-in #$i passes", $ok instanceof \WP_User && $ok->ID === $testUid );
	}
	eq( 'successful sign-ins leave 0 limit rows', (int) $idb->row( "SELECT COUNT(*) AS n FROM {$idb->prefix}limits" )['n'], 0 );

	// 10 failed attempts from forwarded client A fill client A's IP bucket; 11th is refused (429).
	for ( $i = 0; $i < 10; $i++ ) {
		wp_authenticate( "unknown-$i", 'wrong' );
	}
	$blocked = wp_authenticate( $testLogin, $testPass );
	check( '11th attempt from forwarded client A is rate_limited (429)', is_wp_error( $blocked ) && 'rate_limited' === $blocked->get_error_code() && 429 === ( $blocked->get_error_data()['status'] ?? null ) );

	// Forwarded client B behind the SAME trusted proxy IP (10.0.0.1) is NOT blocked!
	$_SERVER['HTTP_X_FORWARDED_FOR'] = '198.51.100.11';
	$clientB = wp_authenticate( $testLogin, $testPass );
	check( 'distinct forwarded client B behind same trusted proxy signs in cleanly', $clientB instanceof \WP_User && $clientB->ID === $testUid );

	// Atomic reserve() directly enforces strict cap without exceeding $max.
	$idb->run( "DELETE FROM {$idb->prefix}limits" );
	$allowedCount = 0;
	for ( $i = 0; $i < 15; $i++ ) {
		if ( IdentityPlugin::$security->reserve( 'atomic-bucket', 3, 300 )['allowed'] ) {
			++$allowedCount;
		}
	}
	eq( 'Security::reserve() allows exactly max attempts', $allowedCount, 3 );
	eq( 'Security::reserve() clamps stored hits at max', (int) $idb->row( "SELECT hits FROM {$idb->prefix}limits WHERE id=%s", Security::hash( 'atomic-bucket' ) )['hits'], 3 );

	// Window-bound release: releasing a reservation from an expired window MUST NOT erase a failure in a newer window.
	$idb->run( "DELETE FROM {$idb->prefix}limits" );
	$clock          = 10000;
	Security::$clock = static function () use ( &$clock ): int {
		return $clock;
	};
	try {
		$slotA = IdentityPlugin::$security->reserve( 'window-rollover-bucket', 10, 300 );
		check( 'window A reservation succeeds', true === $slotA['allowed'] && 10300 === $slotA['expires_at'] );
		// Advance clock past window A; request B reserves in window B and records a failure.
		$clock = 10400;
		$slotB = IdentityPlugin::$security->reserve( 'window-rollover-bucket', 10, 300 );
		check( 'window B reservation starts new window', true === $slotB['allowed'] && 10700 === $slotB['expires_at'] );
		// Request A finishes late and releases its window A reservation.
		IdentityPlugin::$security->release( 'window-rollover-bucket', $slotA['created'], $slotA['prev_expires_at'], $slotA['expires_at'] );
		$afterLateRelease = $idb->row( "SELECT hits, expires_at FROM {$idb->prefix}limits WHERE id=%s", Security::hash( 'window-rollover-bucket' ) );
		eq( 'late release from window A does not decrement window B hits', (int) $afterLateRelease['hits'], 1 );
		eq( 'late release from window A preserves window B expires_at', (int) $afterLateRelease['expires_at'], 10700 );
	} finally {
		Security::$clock = null;
	}
} finally {
	remove_filter( 'sp_identity_trusted_proxies', $trustedProxiesFilter );
	remove_filter( 'sp_identity_trusted_proxy_header', $trustedHeaderFilter );
	foreach ( $savedServer as $k => $v ) {
		if ( null === $v ) {
			unset( $_SERVER[ $k ] );
		} else {
			$_SERVER[ $k ] = $v;
		}
	}
}

// ---------------------------------------------------------------- 6. XML-RPC search restriction (defined last so XMLRPC_REQUEST doesn't alter wp_die_handler above)
if ( ! defined( 'XMLRPC_REQUEST' ) ) {
	define( 'XMLRPC_REQUEST', true );
}
wp_set_current_user( $authorId );
$authorHiddenSearch = wp_get_recent_posts(
	array(
		'post_type' => 'sp_author_docs',
		's'         => 'needle-xyz',
	)
);
eq( 'XML-RPC wp.getPosts search does not match hidden post_content for author', count( $authorHiddenSearch ), 0 );
$authorTitleSearch = wp_get_recent_posts(
	array(
		'post_type' => 'sp_author_docs',
		's'         => 'Classified',
	)
);
eq( 'XML-RPC wp.getPosts search still matches readable post_title for author', count( $authorTitleSearch ), 1 );

wp_set_current_user( $editorId );
$editorBodySearch = wp_get_recent_posts(
	array(
		'post_type' => 'sp_author_docs',
		's'         => 'needle-xyz',
	)
);
eq( 'XML-RPC wp.getPosts search matches editor-readable post_content for editor', count( $editorBodySearch ), 1 );

// Relevance ranking MUST NOT leak hidden post_content to authors while staying enabled for editors.
// With 7+ search terms, WP_Query::parse_search_order() skips title-word rules and ranks directly by
// sentence matches in post_excerpt / post_content; both titles contain all 7 words in reverse order.
$olderDocId = wp_insert_post(
	array(
		'post_type'    => 'sp_author_docs',
		'post_status'  => 'publish',
		'post_title'   => 'eta zeta eps del gam bet alp',
		'post_content' => 'Hidden body containing exact phrase alp bet gam del eps zeta eta',
		'post_date'    => '2026-01-01 00:00:00',
	)
);
$newerDocId = wp_insert_post(
	array(
		'post_type'    => 'sp_author_docs',
		'post_status'  => 'publish',
		'post_title'   => 'eta zeta eps del gam bet alp',
		'post_content' => 'Unrelated hidden body text here',
		'post_date'    => '2026-01-02 00:00:00',
	)
);
wp_set_current_user( $authorId );
$authorRelQuery = new \WP_Query(
	array(
		'post_type'      => 'sp_author_docs',
		's'              => 'alp bet gam del eps zeta eta',
		'orderby'        => 'relevance',
		'posts_per_page' => 1,
	)
);
eq( 'XML-RPC relevance query overrides orderby to date when search_columns excludes hidden content', $authorRelQuery->get( 'orderby' ), 'date' );
eq( 'XML-RPC search does not rank older post first based on hidden post_content', (int) ( $authorRelQuery->posts[0]->ID ?? 0 ), (int) $newerDocId );

wp_set_current_user( $editorId );
$editorRelQuery = new \WP_Query(
	array(
		'post_type'      => 'sp_author_docs',
		's'              => 'alp bet gam del eps zeta eta',
		'orderby'        => 'relevance',
		'posts_per_page' => 1,
	)
);
eq( 'XML-RPC relevance query preserves relevance ordering when all search columns are readable', $editorRelQuery->get( 'orderby' ), 'relevance' );
eq( 'XML-RPC relevance search ranks exact-body match first for editor', (int) ( $editorRelQuery->posts[0]->ID ?? 0 ), (int) $olderDocId );

finish( 'security_hardening_test' );
