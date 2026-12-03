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

use SpacePress\Identity\{Bearer, Keys, OAuth, Plugin as IdentityPlugin, Security};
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
	'slug'       => 'slug',
	'columns'    => array(
		'id'       => array( 'type' => 'integer', 'autoIncrement' => true, 'notNull' => true ),
		'title'    => array( 'type' => 'text', 'notNull' => true, 'rules' => array( 'max' => 40 ) ),
		'slug'     => array( 'type' => 'slug', 'unique' => true ),
		'body'     => array( 'type' => 'richText', 'access' => array( 'read' => array( 'role' => 'editor' ) ) ),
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

// ---------------------------------------------------------------- 1b. xmlrpc_prepare_post & xmlrpc_prepare_user stripping
$authorRow = $db->insert( 'authors', array( 'name' => 'Ada', 'email' => 'ada@example.test' ), true )[0];
$docRow    = $db->insert(
	'authorDocs',
	array(
		'title'    => 'Classified Brief',
		'body'     => 'Editors-only body',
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
	'post_excerpt'  => 'Derived excerpt',
	'post_name'     => $rawPost['post_name'],
	'link'          => 'https://example.test/doc',
	'custom_fields' => array(
		array( 'id' => '1', 'key' => 'sp_secret', 'value' => 'Admins-only secret' ),
		array( 'id' => '2', 'key' => 'sp_score', 'value' => '50' ),
	),
);

// Author cannot read body (editor-only) or secret (admin-only), so XML-RPC strips both + excerpt + sp_secret custom field.
wp_set_current_user( $authorId );
$forAuthor = apply_filters( 'xmlrpc_prepare_post', $prepared, $rawPost, array( 'post', 'custom_fields' ) );
check( 'xmlrpc_prepare_post strips editor-only post_content for author', ! array_key_exists( 'post_content', $forAuthor ) && ! array_key_exists( 'post_excerpt', $forAuthor ), $forAuthor );
eq( 'xmlrpc_prepare_post strips admin-only custom field for author while keeping readable meta', array_column( $forAuthor['custom_fields'], 'key' ), array( 'sp_score' ) );
eq( 'xmlrpc_prepare_post keeps readable title for author', $forAuthor['post_title'], 'Classified Brief' );

// Editor sees body, still loses admin-only sp_secret.
wp_set_current_user( $editorId );
$forEditor = apply_filters( 'xmlrpc_prepare_post', $prepared, $rawPost, array( 'post', 'custom_fields' ) );
eq( 'xmlrpc_prepare_post keeps editor-readable post_content for editor', $forEditor['post_content'], 'Editors-only body' );
eq( 'xmlrpc_prepare_post strips admin-only sp_secret for editor', array_column( $forEditor['custom_fields'], 'key' ), array( 'sp_score' ) );

// Admin sees both.
wp_set_current_user( $adminId );
$forAdmin = apply_filters( 'xmlrpc_prepare_post', $prepared, $rawPost, array( 'post', 'custom_fields' ) );
eq( 'xmlrpc_prepare_post keeps all readable fields for admin', array_column( $forAdmin['custom_fields'], 'key' ), array( 'sp_secret', 'sp_score' ) );

// Subscriber cannot read the post at all: xmlrpc_prepare_post strips all content/meta fields.
wp_set_current_user( $subId );
$forSub = apply_filters( 'xmlrpc_prepare_post', $prepared, $rawPost, array( 'post', 'custom_fields' ) );
check( 'xmlrpc_prepare_post strips content, title and custom_fields for unauthorized viewer', ! isset( $forSub['post_title'], $forSub['post_content'], $forSub['custom_fields'] ), $forSub );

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
	// Invalid Bearer alongside a WordPress login cookie ($adminId) MUST return 0, not $adminId.
	$_SERVER['HTTP_AUTHORIZATION'] = 'Bearer invalid.jwt.token';
	eq( 'Bearer::resolve() returns 0 (anonymous) on invalid Bearer even when cookie resolved admin', Bearer::resolve( $adminId ), 0 );
	eq( 'Bearer::failure() records invalid_token', Bearer::failure(), 'invalid_token' );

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

// Explicit internal SpacePress system write bypasses EditorSave validation.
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
// Ensure any open transaction rolled back cleanly (neither outer nor inner committed).
EditorSave::shutdown();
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
EditorSave::shutdown();
eq( 'outer post rolled back when nested save_post failed authorization', count( $db->findMany( 'authorDocs', array() ) ), $docsBefore );
eq( 'inner admin-only post not created by author via nested save_post', count( $db->findMany( 'adminAudit', array() ) ), $auditBefore );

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

// Step E: Once k1 is dropped from the ring, k2-sealed key still signs cleanly.
$masterKeyValue = 'k2:new-rotated-master-key';
$jwt5           = Keys::sign( array( 'iss' => OAuth::issuer(), 'sub' => '5', 'exp' => time() + 300 ) );
check( 'k2-sealed key works after k1 is removed from the ring', is_array( Keys::verify( $jwt5 ) ) );

remove_filter( 'sp_identity_master_key', $masterKeyFilter );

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
add_filter( 'sp_identity_trusted_proxies', $trustedProxiesFilter );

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

	// Trusted IPv6 proxy CIDR falls back to CF-Connecting-IP when XFF is absent.
	unset( $_SERVER['HTTP_X_FORWARDED_FOR'] );
	$_SERVER['REMOTE_ADDR']           = '2001:db8:abcd::1';
	$_SERVER['HTTP_CF_CONNECTING_IP'] = '198.51.100.88';
	eq( 'clientIp() uses CF-Connecting-IP behind trusted IPv6 CIDR', Security::clientIp(), '198.51.100.88' );

	// Falls back to True-Client-IP / X-Real-IP when CF-Connecting-IP is absent.
	unset( $_SERVER['HTTP_CF_CONNECTING_IP'] );
	$_SERVER['HTTP_TRUE_CLIENT_IP'] = '198.51.100.99';
	eq( 'clientIp() uses True-Client-IP behind trusted proxy', Security::clientIp(), '198.51.100.99' );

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
} finally {
	remove_filter( 'sp_identity_trusted_proxies', $trustedProxiesFilter );
	foreach ( $savedServer as $k => $v ) {
		if ( null === $v ) {
			unset( $_SERVER[ $k ] );
		} else {
			$_SERVER[ $k ] = $v;
		}
	}
}

finish( 'security_hardening_test' );
