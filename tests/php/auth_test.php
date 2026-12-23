<?php

declare(strict_types=1);

/*
 * `auth: true` collections on WordPress (§6.2), in-process (tests/php/wp.php): members are WordPress
 * users, the row is the user plus usermeta, hidden columns (passwordHash, suspendedAt, guest) never
 * leave the runtime, "self" rules, role is admin-only, passwords are WordPress's. Sign-in, tokens,
 * guests and suspension belong to spacepress-identity and are proven in tests/wp/auth.test.ts and
 * tests/identity; here the viewer is the WordPress user, as a cookie or application password gives it.
 */

use SpacePress\Viewer;

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$schema = json_decode( file_get_contents( dirname( __DIR__ ) . '/fixtures/auth/schema.json' ), true, 512, JSON_THROW_ON_ERROR );
// Two unique columns beside the email: one the viewer may read, one hidden from everyone.
$schema['collections']['members']['columns']['handle'] = array(
	'type'   => 'text',
	'unique' => true,
);
$schema['collections']['members']['columns']['secret'] = array(
	'type'   => 'text',
	'unique' => true,
	'access' => array( 'read' => array( 'allow' => false ) ),
);
$wp  = wpSite(
	'auth',
	array(
		'schema'    => $schema,
		'functions' => '',
		'identity'  => true,
		'server'    => true,
		'muPlugins' => array( 'identity-cookie' => "<?php\nadd_filter( 'sp_identity_rest_cookie_auth', static fn (): bool => isset( \$_SERVER['HTTP_X_TEST_IDENTITY_COOKIE'] ) );\nadd_filter( 'sp_api_namespace', static fn ( string \$ns ): string => \$_SERVER['HTTP_X_TEST_NAMESPACE'] ?? \$ns );\n" ),
	)
);
$app = $wp->app();
$db  = $app->db;

/** @return array{int, mixed} [status, decoded body] as the WordPress user $as (an id or test user name; null anonymous) */
$call   = static function ( string $method, string $path, mixed $body = null, string|int|null $as = null, array $query = array() ) use ( $wp ): array {
	[$status, , , $payload] = $wp->call( $method, $path, $body, $as, $query );

	return array( $status, json_decode( $payload, true ) );
};
$hidden = array( 'passwordHash', 'suspendedAt', 'guest' );
$leaks  = static function ( mixed $data ) use ( $hidden ): bool {
	$json = json_encode( $data );
	foreach ( $hidden as $col ) {
		if ( str_contains( $json, "\"$col\":" ) ) {
			return true;
		}
	}

	return str_contains( $json, '$2y$' ) || str_contains( $json, '$wp$' ) || str_contains( $json, '$P$' );
};

// ================================================================ members are WordPress users

// Members read "self", so a public create would answer whether an email is taken (#72): sign-up is
// spacepress-identity's; here the trusted pipeline creates members.
$ana = array(
	'data' => $db->insert(
		'members',
		array(
			'email'    => 'ana@example.test',
			'name'     => 'Ana',
			'password' => 'correct horse battery',
		),
		true
)[0],
);
check( 'trusted creation hashes a write-only password and strips hidden columns', 'subscriber' === $ana['data']['role'] && ! $leaks( $ana ) && ! array_key_exists( 'password', $ana['data'] ), $ana );
$anaId = (int) $ana['data']['id'];
$user  = get_userdata( $anaId );
check( 'the row is a WordPress user: id, email, display name, role', $user instanceof WP_User && 'ana@example.test' === $user->user_email && 'Ana' === $user->display_name && in_array( 'subscriber', $user->roles, true ), $user?->to_array() );
check( 'the password is stored as a WordPress hash that checks out', str_starts_with( $user->user_pass, '$' ) && wp_check_password( 'correct horse battery', $user->user_pass, $anaId ) && ! wp_check_password( 'wrong', $user->user_pass, $anaId ) );
eq( 'WordPress authenticates the member with it', wp_authenticate( 'ana@example.test', 'correct horse battery' )->ID ?? null, $anaId );
eq( 'member columns live in usermeta with the collection\'s defaults', get_user_meta( $anaId, 'sp_plan', true ), 'free' );
problem(
	'a short password is refused',
	fn () => $db->insert(
		'members',
		array(
			'email'    => 'x@example.test',
			'name'     => 'X',
			'password' => 'short',
		),
		true,
		new Viewer( null )
	),
	422,
	'invalid_input',
	'/password'
);
problem(
	'a password with NUL is refused before hashing',
	fn () => $db->insert(
		'members',
		array(
			'email'    => 'nul@example.test',
			'name'     => 'N',
			'password' => "long password\0with nul",
		),
		true,
		new Viewer( null )
	),
	422,
	'invalid_input',
	'/password'
);
problem(
	'a taken email is a unique violation',
	fn () => $db->insert(
		'members',
		array(
			'email'    => 'ana@example.test',
			'name'     => 'Ana 2',
			'password' => 'another long one',
		)
	),
	409,
	'unique_violation',
	'/email'
);

// ================================================================ /me and "self"

eq( '/me carries the member row, as the user\'s WordPress identity', array( $call( 'GET', '/me', null, $anaId )[1]['data']['id'] ?? null, $call( 'GET', '/me', null, $anaId )[1]['data']['member']['plan'] ?? null ), array( $anaId, 'free' ) );
check( '/me never exposes hidden columns', ! $leaks( $call( 'GET', '/me', null, $anaId )[1] ) );
$boId       = (int) $db->insert(
	'members',
	array(
		'email'    => 'bo@example.test',
		'name'     => 'Bo',
		'password' => 'another long one',
	),
	true
)[0]['id'];
[$s, $list] = $call( 'GET', '/members', null, $anaId );

// A public create on a collection whose read rule is "self" would reveal whether an email is taken: it
// is refused before any lookup, whatever the email.
foreach ( array( 'ana@example.test', 'free@example.test' ) as $email ) {
	eq(
		'self-read cannot expose uniqueness through anonymous creation',
		$call(
			'POST',
			'/members',
			array(
				'email'    => $email,
				'name'     => 'Probe',
				'password' => 'another long one',
			)
		)[0],
		401
	);
}
check( '"self" read: a member lists only their own row', 200 === $s && array_column( $list['data'], 'email' ) === array( 'ana@example.test' ) && ! $leaks( $list ), $list );
eq( '"self" read: anonymous → 401', $call( 'GET', '/members' )[0], 401 );
eq( '"self" update: another member\'s row is not found', $call( 'PATCH', "/members/$boId", array( 'name' => 'Hacked' ), $anaId )[0], 404 );
eq( '"self" read: another member\'s row is not found', $call( 'GET', "/members/$boId", null, $anaId )[0], 404 );
eq( '"self" is a filter, not a ladder: an administrator lists their own row only', array_column( $call( 'GET', '/members', null, 'admin' )[1]['data'], 'id' ), array( $wp->userId( 'admin' ) ) );
// WordPress's Users screen shows every email to whoever may list users, so for them a unique write
// of `email` answers plainly. Everyone else, and every other unique column, is refused as before.
$probe                 = static fn ( array $more, string|int $as ): array => $call(
	'POST',
	'/members',
	$more + array(
		'name'     => 'Probe',
		'password' => 'another long one',
	),
	$as
);
[$takenStatus, $taken] = $probe( array( 'email' => 'ana@example.test' ), 'admin' );
eq( 'an administrator is told an email is taken', array( $takenStatus, $taken['code'] ?? null, $taken['pointer'] ?? null ), array( 409, 'unique_violation', '/email' ) );
eq( 'an administrator creates a member with an email', $probe( array( 'email' => 'made-by-admin@example.test' ), 'admin' )[0], 201 );
$madeId = (int) ( get_user_by( 'email', 'made-by-admin@example.test' )->ID ?? 0 );
check( 'and the member is a WordPress user', $madeId > 0 );
$db->delete( 'members', array( 'id' => $madeId ) );
foreach ( array( 'bo@example.test', 'free@example.test' ) as $email ) {
	[$status, $refused] = $probe( array( 'email' => $email ), 'editor' );
	eq( 'an editor, who lists no users, is refused for a taken and a free email alike', array( $status, $refused['pointer'] ?? null, $refused['detail'] ?? null ), array( 403, '/email', "You can't set email" ) );
}
// A scoped application password of the administrator: it creates no user and changes none of its
// own sign-in fields, through SpacePress's abilities as through core's users route.
[$scopedPassword, $scopedItem] = \WP_Application_Passwords::create_new_application_password( $wp->userId( 'admin' ), array( 'name' => 'scoped agent' ) );
\SpacePress\Wp\AgentScope::store(
	$wp->userId( 'admin' ),
	$scopedItem['uuid'],
	array(
		'write'     => true,
		'personal'  => true,
		'abilities' => null,
	)
);
$ability   = static function ( string $name, array $input, string $credential ) use ( $wp ): array {
	$ch = curl_init( $wp->url() . "/wp-json/wp-abilities/v1/abilities/club/$name/run" );
	curl_setopt_array(
		$ch,
		array(
			CURLOPT_CUSTOMREQUEST  => 'POST',
			CURLOPT_RETURNTRANSFER => true,
			CURLOPT_TIMEOUT        => 60,
			CURLOPT_HTTPHEADER     => array(
				'Content-Type: application/json',
				'Authorization: Basic ' . base64_encode( $credential ),
			),
			CURLOPT_POSTFIELDS     => json_encode( array( 'input' => $input ) ),
		)
	);
	$out = curl_exec( $ch );

	return array( (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ), is_string( $out ) ? json_decode( $out, true ) : null );
};
$scoped    = 'admin:' . $scopedPassword;
$adminHash = get_userdata( $wp->userId( 'admin' ) )->user_pass;
foreach ( array(
	array( 'email' => 'ana@example.test' ),
	array( 'email' => 'by-scope@example.test' ),
	array(
		'email' => 'by-scope-admin@example.test',
		'role'  => 'admin',
	),
) as $more ) {
	[$status, $refused] = $ability(
		'members-create',
		$more + array(
			'name'     => 'Scoped',
			'password' => 'another long one',
		),
		$scoped
	);
	// The email is refused first, for a taken and a free value alike: the exception is not for a scope.
	eq( 'a scoped credential creates no user through an ability', array( $status, $refused['code'] ?? null, $refused['data']['pointer'] ?? null ), array( 403, 'sp_forbidden', '/email' ) );
}
[$status, $refused] = $ability(
	'members-update',
	array(
		'id'    => $wp->userId( 'admin' ),
		'patch' => array( 'email' => 'moved@example.test' ),
	),
	$scoped
);
eq( 'nor changes its own email', array( $status, $refused['code'] ?? null, $refused['data']['pointer'] ?? null ), array( 403, 'sp_forbidden', '/email' ) );
foreach ( array( array( 'password' => 'a brand new password' ), array( 'role' => 'editor' ) ) as $field ) {
	[$status, $refused] = $ability(
		'members-update',
		array(
			'id'    => $wp->userId( 'admin' ),
			'patch' => $field,
		),
		$scoped
	);
	eq( 'nor its ' . key( $field ), array( $status, $refused['code'] ?? null ), array( 403, 'sp_scope' ) );
}
eq(
	'it still edits the rest of its profile',
	$ability(
		'members-update',
		array(
			'id'    => $wp->userId( 'admin' ),
			'patch' => array( 'name' => 'Renamed by scope' ),
		),
		$scoped
	)[0],
	200
);
wp_cache_flush();
eq( 'and nothing was written', array( get_user_by( 'email', 'by-scope@example.test' ), get_user_by( 'email', 'by-scope-admin@example.test' ), get_userdata( $wp->userId( 'admin' ) )->user_pass === $adminHash ), array( false, false, true ) );
eq(
	'the same ability with the unscoped credential still creates the member',
	$ability(
		'members-create',
		array(
			'email'    => 'by-unscoped@example.test',
			'name'     => 'Unscoped',
			'password' => 'another long one',
		),
		$wp->appPassword( 'admin' )
	)[0],
	200
);
wp_cache_flush();
$db->delete( 'members', array( 'id' => (int) ( get_user_by( 'email', 'by-unscoped@example.test' )->ID ?? 0 ) ) );
foreach ( array( 'ana-handle', 'free-handle' ) as $handle ) {
	[$status, $refused] = $call( 'PATCH', "/members/{$wp->userId('admin')}", array( 'handle' => $handle ), 'admin' );
	eq( 'a unique column the Users screen does not show stays refused to an administrator', array( $status, $refused['pointer'] ?? null ), array( 403, '/handle' ) );
	[$status, $refused] = $call( 'PATCH', "/members/{$wp->userId('admin')}", array( 'secret' => $handle ), 'admin' );
	eq( 'and so does a unique column hidden from them', array( $status, $refused['pointer'] ?? null ), array( 403, '/secret' ) );
}
eq( 'existing WordPress users became members with the collection\'s defaults when the app activated', $call( 'GET', "/members/{$wp->userId('admin')}", null, 'admin' )[1]['data']['plan'] ?? null, 'free' );

// ================================================================ hidden columns never leave the runtime

[$s, $note] = $call(
	'POST',
	'/notes',
	array(
		'body'     => 'hi',
		'memberId' => $anaId,
	),
	$anaId
);
[$s, $with] = $call( 'GET', '/notes', null, $anaId, array( 'with' => 'memberId' ) );
check( 'with: a related member never exposes hidden columns', 200 === $s && ( $with['data'][0]['memberId']['email'] ?? null ) === 'ana@example.test' && ! $leaks( $with ), $with );
[$s, $revs] = $call( 'PATCH', '/notes/' . $note['data']['id'], array( 'body' => 'edited' ), $anaId );
check( 'write results never expose hidden columns', 200 === $s && ! $leaks( $revs ), $revs );
$probe = static fn ( array $query, string|int|null $as = null ): array => $call( 'GET', str_contains( json_encode( $query ), 'member' ) && ! isset( $query['orderBy'] ) ? '/notes' : '/members', null, $as, $query );
eq(
	'filtering on a hidden column is refused (403, §4.3)',
	array_intersect_key(
		$probe( array( 'where' => json_encode( array( 'passwordHash' => array( 'like' => '$2y%' ) ) ) ), $anaId )[1],
		array(
			'status'  => 1,
			'code'    => 1,
			'pointer' => 1,
		)
	),
	array(
		'status'  => 403,
		'code'    => 'forbidden',
		'pointer' => '/where/passwordHash',
	)
);
eq( 'filtering through a relation onto a hidden column is refused', $probe( array( 'where' => json_encode( array( 'memberId' => array( 'passwordHash' => array( 'isNotNull' => true ) ) ) ) ) )[1]['pointer'] ?? null, '/where/memberId/passwordHash' );
eq( 'nested OR/NOT filters are checked too', $probe( array( 'where' => json_encode( array( 'OR' => array( array( 'NOT' => array( 'suspendedAt' => null ) ) ) ) ) ), $anaId )[1]['pointer'] ?? null, '/where/OR/0/NOT/suspendedAt' );
eq( 'ordering on a hidden column is refused', $probe( array( 'orderBy' => 'guest' ), $anaId )[1]['pointer'] ?? null, '/orderBy/guest' );
problem( 'selecting a hidden column is refused (403, §4.3)', fn () => $db->findMany( 'members', array( 'columns' => array( 'passwordHash' => true ) ), new Viewer( $wp->user( 'admin' ) ) ), 403, 'forbidden', '/columns/passwordHash' );
eq( 'hidden columns are unknown to direct writes', $call( 'PATCH', "/members/$anaId", array( 'passwordHash' => 'x' ), $anaId )[1]['pointer'] ?? null, '/passwordHash' );
problem( 'a mutation filtered on a hidden column is refused too', fn () => $db->update( 'members', array( 'name' => 'x' ), array( 'passwordHash' => array( 'isNotNull' => true ) ), true, new Viewer( $wp->user( 'admin' ) ) ), 403, 'forbidden', '/where/passwordHash' );
problem( '… also through a relation', fn () => $db->delete( 'notes', array( 'memberId' => array( 'passwordHash' => array( 'isNotNull' => true ) ) ), true, new Viewer( $wp->user( 'admin' ) ) ), 403, 'forbidden', '/where/memberId/passwordHash' );
$trusted = $db->findMany( 'members' );
check( 'trusted reads (hooks, CLI) never carry the auth secrets either', ! $leaks( $trusted ) && count( $trusted ) >= 2, $trusted );
$revisionList = $call( 'GET', '/notes/' . $note['data']['id'] . '/revisions', null, $anaId )[1]['data'] ?? array();
$revision     = $call( 'GET', '/notes/' . $note['data']['id'] . '/revisions/' . ( $revisionList[0]['id'] ?? 0 ), null, $anaId );
check( 'revision reads never expose hidden columns', 200 === $revision[0] && ! $leaks( $revision ), $revision );
$describe = json_encode( $call( 'GET', '/_schema' )[1] );
check( '/_schema never names hidden columns', ! str_contains( $describe, 'passwordHash' ) && ! str_contains( $describe, 'suspendedAt' ), $describe );

// ================================================================ role and password

eq( 'role is admin-only: a member can\'t promote themself', $call( 'PATCH', "/members/$anaId", array( 'role' => 'admin' ), $anaId )[0], 403 );
problem( '… and even an admin can\'t clear it: role is never null', fn () => $db->update( 'members', array( 'role' => null ), array( 'id' => $wp->userId( 'admin' ) ), false, new Viewer( $wp->user( 'admin' ) ) ), 422, 'invalid_input', '/role' );
$promoted = $db->update( 'members', array( 'role' => 'editor' ), array( 'id' => $boId ), true )[0];
eq( 'a role change is the WordPress role, and the one SpacePress authenticates with', array( $promoted['role'], ( new WP_User( $boId ) )->roles, \SpacePress\Wp\WpAuth::map( new WP_User( $boId ) )['role'] ), array( 'editor', array( 'editor' ), 'editor' ) );
( new WP_User( $boId ) )->set_role( 'administrator' );
eq( 'a role given by WordPress is the member\'s role', array( $db->findFirst( 'members', array( 'where' => array( 'id' => $boId ) ) )['role'], $call( 'GET', '/me', null, $boId )[1]['data']['member']['role'] ?? null ), array( 'admin', 'admin' ) );
[$s, $renamed] = $call(
	'PATCH',
	"/members/$anaId",
	array(
		'name'     => 'Ana B',
		'password' => 'a brand new password',
	),
	$anaId
);
check( 'a member updates their own row and password', 200 === $s && 'Ana B' === $renamed['data']['name'] && ! $leaks( $renamed ), $renamed );
eq( 'the new password is the one WordPress checks', array( wp_check_password( 'a brand new password', get_userdata( $anaId )->user_pass, $anaId ), wp_check_password( 'correct horse battery', get_userdata( $anaId )->user_pass, $anaId ) ), array( true, false ) );
eq( 'the display name followed', get_userdata( $anaId )->display_name, 'Ana B' );

// ================================================================ rollback and delete

try {
	$db->transaction(
		static function () use ( $db, $anaId ): void {
			$db->update( 'members', array( 'plan' => 'pro' ), array( 'id' => $anaId ) );
			get_user_meta( $anaId, 'sp_plan', true ); // a hook reads the new value
			throw new RuntimeException( 'rollback' );
		}
	);
} catch ( RuntimeException ) {
}
eq( 'a rolled-back member update leaves no usermeta in WordPress\'s cache', array( get_user_meta( $anaId, 'sp_plan', true ), $db->findFirst( 'members', array( 'where' => array( 'id' => $anaId ) ) )['plan'] ), array( 'free', 'free' ) );
$gone = $db->insert(
	'members',
	array(
		'email'    => 'gone@example.test',
		'name'     => 'Gone',
		'password' => 'gone password 1',
	),
	true
)[0];
$db->delete( 'members', array( 'id' => $gone['id'] ) );
eq( 'deleting a member deletes the WordPress user', array( get_userdata( (int) $gone['id'] ), $db->findFirst( 'members', array( 'where' => array( 'id' => $gone['id'] ) ) ) ), array( false, null ) );

// ================================================================ search over members

$prefix  = $wp->connection()->prefix();
$entries = static fn ( int $id ): array => array_column( $wp->sql( "SELECT `field`, `body` FROM `{$prefix}sp__search` WHERE `kind` = ? AND `item` = ?", array( new \SpacePress\Wp\Bytes( 'members' ), new \SpacePress\Wp\Bytes( (string) $id ) ) ), 'body', 'field' );
/** @return array{list<int>|int, string} the ids core's users route returns for a search and its X-WP-Total, or the error's status and code */
$coreUsers = static function ( array $params, string|int $as ) use ( $wp ): array {
	$wp->actAs( $as );
	try {
		$request = new WP_REST_Request( 'GET', '/wp/v2/users' );
		$request->set_query_params( $params );
		$response = rest_do_request( $request );
	} finally {
		wp_set_current_user( 0 );
	}
	if ( $response->is_error() ) {
		return array( $response->get_status(), (string) ( $response->as_error()->get_error_code() ) );
	}
	$ids = array_map( static fn ( array $u ): int => (int) $u['id'], (array) $response->get_data() );
	sort( $ids );

	return array( $ids, (string) ( $response->get_headers()['X-WP-Total'] ?? '' ) );
};
// A user changed by WordPress itself (wp-admin's user screen, another plugin) is re-indexed: core's
// user hooks report it, as SpacePress's own writes do.
wp_update_user(
	array(
		'ID'           => $boId,
		'display_name' => 'Bo Zephyr',
	)
);
eq( 'a core user update re-indexes the member', $entries( $boId )['name'] ?? null, 'Bo Zephyr' );
eq( 'the member finds themself by the new name', array_column( $call( 'GET', '/members', null, $boId, array( 'search' => 'zephyr' ) )[1]['data'] ?? array(), 'id' ), array( $boId ) );
// Core's users route searches through SpacePress as the reader: the read rule ("self") decides, not core's
// `list_users`, and core's own search over login and email (fields no reader is matched on) is off.
eq( 'core /wp/v2/users?search= finds the reader\'s own row', $coreUsers( array( 'search' => 'zephyr' ), $boId ), array( array( $boId ), '1' ) );
eq( 'an administrator, whom "self" limits too, finds nobody else and counts nobody', $coreUsers( array( 'search' => 'zephyr' ), 'admin' ), array( array(), '0' ) );
eq( 'nor by email, which is not a searchable field', $coreUsers( array( 'search' => 'bo@example.test' ), 'admin' ), array( array(), '0' ) );
eq(
	'search_columns=name searches the name',
	$coreUsers(
		array(
			'search'         => 'zephyr',
			'search_columns' => array( 'name' ),
		),
		$boId
	),
	array( array( $boId ), '1' )
);
eq(
	'search_columns=email matches nothing: email is not a searchable field',
	$coreUsers(
		array(
			'search'         => 'bo',
			'search_columns' => array( 'email' ),
		),
		$boId
	),
	array( array(), '0' )
);
$late = wp_insert_user(
	array(
		'user_login'   => 'late',
		'user_email'   => 'late@example.test',
		'user_pass'    => 'late password 1',
		'display_name' => 'Late Quokka',
	)
);
eq( 'a user created by WordPress is indexed', $entries( $late )['name'] ?? null, 'Late Quokka' );
require_once ABSPATH . 'wp-admin/includes/user.php';
wp_delete_user( $late );
eq( 'a user deleted by WordPress leaves no entries', $entries( $late ), array() );

// ================================================================ sign-in doesn't reveal which accounts exist

// The loginErrors switch (Hardening::loginErrors), with spacepress-identity active. wp-login.php itself
// (the form, lost password, "check your email") is proven over HTTP in tests/wp/hardening.
$generic     = __( '<strong>Error:</strong> Invalid username, email address or incorrect password.' );
$loginErrors = static function ( string ...$codes ): string {
	$GLOBALS['errors'] = new WP_Error();
	foreach ( $codes as $code ) {
		$GLOBALS['errors']->add( $code, "core's $code message" );
	}
	try {
		return apply_filters( 'login_errors', "core's message" );
	} finally {
		unset( $GLOBALS['errors'] );
	}
};
eq(
	'wp-login.php: an unknown username, an unknown email, a wrong password and an unknown lost-password account read the same',
	array_map( $loginErrors, array( 'invalid_username', 'invalid_email', 'incorrect_password', 'invalidcombo' ) ),
	array_fill( 0, 4, $generic )
);
eq( '… while errors that say nothing about the account stay core\'s', $loginErrors( 'empty_password' ), "core's message" );
$_GET['checkemail'] = 'confirm';
$confirm            = apply_filters( 'wp_login_errors', new WP_Error( 'confirm', 'Check your email for the confirmation link', 'message' ), '' );
unset( $_GET['checkemail'] );
check( '"check your email" says the email goes out only if the account exists', str_starts_with( $confirm->get_error_message( 'confirm' ), 'If there is an account associated' ) && $confirm->get_error_data( 'confirm' ) === 'message', $confirm->get_error_messages() );

/** What wp_authenticate() costs: password checks and hashes, by core's own filters. */
$cost  = static function ( string $login, string $password ): array {
	$checks = 0;
	$hashes = 0;
	$check  = static function ( mixed $ok ) use ( &$checks ): mixed {
		++$checks;
		return $ok;
	};
	$hash   = static function ( mixed $algorithm ) use ( &$hashes ): mixed {
		++$hashes;
		return $algorithm;
	};
	add_filter( 'check_password', $check );
	add_filter( 'wp_hash_password_algorithm', $hash );
	try {
		$result = wp_authenticate( $login, $password );
	} finally {
		remove_filter( 'check_password', $check );
		remove_filter( 'wp_hash_password_algorithm', $hash );
	}

	return array( is_wp_error( $result ) ? $result->get_error_code() : 'signed in', $checks + $hashes );
};
$pass  = 'correct horse battery stapler';
$known = $wp->addUser( 'known', 'subscriber', $pass );
eq( 'an unknown username is a wrong password, and costs one password hash like one', array( $cost( 'nobody', 'guess' ), $cost( 'known', 'guess' ) ), array( array( 'incorrect_password', 1 ), array( 'incorrect_password', 1 ) ) );
eq(
	'so is an unknown email, and a wrong password for a known email is checked once (not again by spacepress-identity)',
	array( $cost( 'nobody@example.test', 'guess' ), $cost( 'known@example.test', 'guess' ) ),
	array( array( 'incorrect_password', 1 ), array( 'incorrect_password', 1 ) )
);
$twin = wp_insert_user(
	array(
		'user_login' => 'twin@example.test',
		'user_email' => 'twin@example.test',
		'user_pass'  => $pass,
		'role'       => 'subscriber',
	)
);
eq( 'a login that is also the same user\'s email is checked once, not by both of core\'s checks', array( $cost( 'twin@example.test', 'guess' ), $cost( 'twin@example.test', $pass )[0] ), array( array( 'incorrect_password', 1 ), 'signed in' ) );
eq( 'the right password still signs in, by username or email', array( $cost( 'known@example.test', $pass )[0], $cost( 'known', $pass )[0] ), array( 'signed in', 'signed in' ) );

// spacepress-identity's second factor: outside wp-login.php (here, a direct wp_authenticate) a password
// alone is refused, and only after it checks out, so a wrong password doesn't reveal the account or its
// factor. On wp-login.php it leads to Two Factor's second step instead (tests/php/login_page.php).
\SpacePress\Identity\Plugin::$accounts->ensure( $known );
$mfa  = new \SpacePress\Identity\Mfa( \SpacePress\Identity\Plugin::$db, \SpacePress\Identity\Plugin::$security );
$totp = \SpacePress\Identity\Vendor\OTPHP\TOTP::createFromSecret( $mfa->setup( $known, 'Login errors' )['secret'] );
check( 'the account has a second factor', $mfa->verify( $known, $totp->now(), true ) );
eq(
	'with a second factor, a wrong password is a wrong password (one check), and the right one asks for the factor',
	array( $cost( 'known@example.test', 'guess' ), $cost( 'known', $pass )[0] ),
	array( array( 'incorrect_password', 1 ), 'identity_mfa_required' )
);

// Application passwords: core answers REST with the error's code, which said "unknown user" apart from "wrong password".
$appPassword = static function ( string $login ): string {
	add_filter( 'application_password_is_api_request', '__return_true' );
	try {
		$result = wp_authenticate_application_password( null, $login, 'abcd efgh ijkl mnop qrst uvwx' );
	} finally {
		remove_filter( 'application_password_is_api_request', '__return_true' );
	}

	return is_wp_error( $result ) ? implode( ',', $result->get_error_codes() ) : 'signed in';
};
$guestId     = wp_insert_user(
	array(
		'user_login' => 'zg_probe',
		'user_pass'  => wp_generate_password( 32 ),
		'role'       => 'sp_guest',
	)
);
eq(
	'an application password for an unknown user or email, or for a guest who may not use one, gets the wrong-password error',
	array_map( $appPassword, array( 'nobody', 'nobody@example.test', 'zg_probe', 'admin' ) ),
	array_fill( 0, 4, 'incorrect_password' )
);
add_filter( 'wp_is_application_passwords_available', '__return_false' );
eq( 'with application passwords off, every user gets "not available"', array_map( $appPassword, array( 'nobody', 'admin' ) ), array( 'application_passwords_disabled', 'application_passwords_disabled' ) );
remove_filter( 'wp_is_application_passwords_available', '__return_false' );

// The limiter on this harness's database (SQLite, through WordPress's MySQL translation): one row per
// bucket, a window that starts at the first attempt and restarts once it has ended. tests/identity
// proves the same on MariaDB.
$security   = \SpacePress\Identity\Plugin::$security;
$identityDb = \SpacePress\Identity\Plugin::$db;
$epoch      = 2_000_000_100;
$at         = static function ( int $seconds ) use ( $epoch ): void {
	\SpacePress\Identity\Security::$clock = static fn (): int => $epoch + $seconds;
};
$attempt    = static function ( string $bucket, int $max ) use ( $security ): string {
	try {
		$security->limit( $bucket, $max );
		return 'ok';
	} catch ( \SpacePress\Identity\Failure $e ) {
		return $e->kind;
	}
};
$stored     = static fn (): array => array_map( static fn ( array $r ): array => array( (int) $r['hits'], (int) $r['expires_at'] ), $identityDb->rows( "SELECT hits, expires_at FROM {$identityDb->prefix}limits WHERE id=%s", \SpacePress\Identity\Security::hash( 'corpus-probe' ) ) );
$identityDb->run( "DELETE FROM {$identityDb->prefix}limits" );
$at( 299 );
eq( 'limiter: three attempts pass and the fourth is refused', array( $attempt( 'corpus-probe', 3 ), $attempt( 'corpus-probe', 3 ), $attempt( 'corpus-probe', 3 ), $attempt( 'corpus-probe', 3 ) ), array( 'ok', 'ok', 'ok', 'rate_limited' ) );
eq( 'limiter: one row, counted, ending a window after the first attempt', $stored(), array( array( 4, $epoch + 599 ) ) );
eq( 'limiter: reading it counts nothing', array( $security->limited( 'corpus-probe', 3 ), $security->limited( 'corpus-probe', 5 ), $stored() ), array( true, false, array( array( 4, $epoch + 599 ) ) ) );
$at( 301 );
eq( 'limiter: not reset by the clock passing a multiple of the window', array( $attempt( 'corpus-probe', 3 ), $stored() ), array( 'rate_limited', array( array( 5, $epoch + 599 ) ) ) );
$at( 599 );
eq( 'limiter: full through the last second of its window', $security->limited( 'corpus-probe', 3 ), true );
$at( 600 );
eq( 'limiter: an ended window holds nothing', $security->limited( 'corpus-probe', 3 ), false );
eq( 'limiter: the next attempt starts a new window from one', array( $attempt( 'corpus-probe', 3 ), $stored() ), array( 'ok', array( array( 1, $epoch + 900 ) ) ) );
\SpacePress\Identity\Security::$clock = null;
$identityDb->run( "DELETE FROM {$identityDb->prefix}limits" );

// ================================================================ batched member backfill

( static function () use ( $wp ): void {
	$plugin = $wp->plugin();
	$created = array();
	for ( $i = 1; $i <= 5; $i++ ) {
		$uid = wp_create_user( "batch_member_$i", 'batch-password-123', "batch_member_$i@example.test" );
		// Clear sp_plan so we can verify backfillMembersBatch() populates defaults in batches.
		delete_user_meta( (int) $uid, 'sp_plan' );
		$created[] = (int) $uid;
	}
	$min_id      = min( $created );
	$schema_hash = (string) get_option( 'sp_' . $plugin->schema->name() . '_schema' );
	eq( 'backfillMembersBatch ignores stale schema hash without writing', $plugin->backfillMembersBatch( $min_id - 1, 'stale-schema-hash', 2 ), 0 );
	eq( 'stale schema hash did not backfill users', get_user_meta( $created[0], 'sp_plan', true ), '' );
	$first_run = $plugin->backfillMembersBatch( $min_id - 1, $schema_hash, 2 );
	eq( 'backfillMembersBatch processes exactly one bounded batch of 2 users', $first_run, 2 );
	eq( 'first 2 users received defaults while later users await the next batch', array( get_user_meta( $created[0], 'sp_plan', true ), get_user_meta( $created[1], 'sp_plan', true ), get_user_meta( $created[4], 'sp_plan', true ) ), array( 'free', 'free', '' ) );
	$group     = 'spacepress-' . $plugin->schema->name();
	$scheduled = function_exists( 'as_has_scheduled_action' )
		&& as_has_scheduled_action( \SpacePress\Wp\Plugin::BACKFILL_HOOK, array( $created[1], $schema_hash, 2 ), $group );
	check( 'follow-up backfill batch is queued in Action Scheduler when more users remain', $scheduled );
	check( 'pending backfill cursor is persisted until the final batch finishes', $plugin->hasPendingBackfill( true ) );
	// Simulate an interrupted/failed queued batch by unscheduling it while the schema hash is already recorded.
	if ( function_exists( 'as_unschedule_all_actions' ) ) {
		as_unschedule_all_actions( \SpacePress\Wp\Plugin::BACKFILL_HOOK, array( $created[1], $schema_hash, 2 ), $group );
	}
	check( 'unscheduled continuation is absent before next request', ! function_exists( 'as_has_scheduled_action' ) || ! as_has_scheduled_action( \SpacePress\Wp\Plugin::BACKFILL_HOOK, array( $created[1], $schema_hash, 2 ), $group ) );
	// A normal subsequent request (maybeMigrate) re-enqueues the interrupted backfill from the saved cursor.
	\SpacePress\Wp\InstallMarker::forget();
	$plugin->maybeMigrate();
	$resumed = function_exists( 'as_has_scheduled_action' )
		&& as_has_scheduled_action( \SpacePress\Wp\Plugin::BACKFILL_HOOK, array( $created[1], $schema_hash, 2 ), $group );
	check( 'maybeMigrate re-enqueues an interrupted deferred backfill batch automatically', $resumed );
	// Drain remaining batches.
	$second_run = $plugin->backfillMembersBatch( $created[1], $schema_hash, 2 );
	$third_run  = $plugin->backfillMembersBatch( $created[3], $schema_hash, 2 );
	eq( 'subsequent batches drain the remaining 3 users', array( $second_run, $third_run ), array( 2, 1 ) );
	check( 'pending backfill cursor is cleared once the final batch finishes', ! $plugin->hasPendingBackfill( true ) );
	eq( 'all 5 users have their defaults populated after draining batches', array_map( static fn ( int $id ): mixed => get_user_meta( $id, 'sp_plan', true ), $created ), array_fill( 0, 5, 'free' ) );
	foreach ( $created as $id ) {
		wp_delete_user( $id );
	}
} )();

// A host that lets Identity's cookie sign in on the REST API: a static page's client keeps to that account.
( static function () use ( $wp, $identityDb ): void {
	$get    = static function ( string $path, array $headers, ?string $post = null ) use ( $wp ): array {
		$ch = curl_init( $wp->url() . $path );
		curl_setopt_array(
			$ch,
			array(
				CURLOPT_RETURNTRANSFER => true,
				CURLOPT_TIMEOUT        => 60,
				CURLOPT_HTTPHEADER     => $headers,
			) + ( null === $post ? array() : array( CURLOPT_POSTFIELDS => $post ) )
		);
		$out = curl_exec( $ch );

		return array( (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ), is_string( $out ) ? json_decode( $out, true ) : null );
	};
	$cookie = static function ( int $user ): array {
		\SpacePress\Identity\Plugin::$accounts->ensure( $user );

		return array( 'X-Test-Identity-Cookie: 1', 'Cookie: ' . \SpacePress\Identity\Sessions::cookieName() . '=' . \SpacePress\Identity\Plugin::$sessions->create( $user )['secret'] );
	};
	$ask    = '/wp-admin/admin-ajax.php?action=spacepress_client';
	$editor = $wp->userId( 'editor' );
	$own    = $cookie( $editor );

	[$status, $data] = $get( $ask, $own );
	eq( 'an Identity cookie names its account to a static page, with no nonce', array( $status, $data['user'] ?? null, isset( $data['nonce'] ) ), array( 200, $editor, false ) );
	$as            = 'X-SpacePress-User: ' . ( $data['user'] ?? '' );
	[$status, $me] = $get( '/wp-json/spacepress/v1/me', array( ...$own, $as ) );
	eq( 'its requests run as that account', array( $status, $me['data']['id'] ?? null ), array( 200, $editor ) );
	[$status, $me] = $get( '/wp-json/spacepress/v1/me', array( ...$cookie( $wp->userId( 'admin' ) ), $as ) );
	eq( 'and are refused under another one', array( $status, $me['code'] ?? null ), array( 409, 'session_changed' ) );
	eq( 'another origin is not told whose cookie it is', $get( $ask, array( ...$own, 'Sec-Fetch-Site: same-site' ) )[1]['user'] ?? null, 0 );
	eq( 'nor is a host that did not opt in', $get( $ask, array( $own[1] ) )[1]['user'] ?? null, 0 );
	$renamed         = array( ...$own, 'X-Test-Namespace: acme/v2' );
	[$status, $data] = $get( $ask, $renamed );
	eq( 'a host\'s own API namespace is named', array( $status, $data['api'] ?? null, $data['user'] ?? null ), array( 200, '/acme/v2', $editor ) );
	[$status, $me] = $get( '/wp-json/acme/v2/me', array( ...$renamed, $as ) );
	eq( 'and takes the same cookie', array( $status, $me['data']['id'] ?? null ), array( 200, $editor ) );

	\SpacePress\Identity\Plugin::$accounts->ensure( $wp->userId( 'admin' ) );
	$token         = \SpacePress\Identity\Plugin::$accounts->issueForUser( $wp->userId( 'admin' ), \SpacePress\Wp\IdentityBridge::GUEST_CLIENT )['access_token'];
	[$status, $me] = $get( '/wp-json/spacepress/v1/me', array( ...$own, $as, "Authorization: Bearer $token" ) );
	eq( 'a Bearer is its own account, whatever the page\'s', array( $status, $me['data']['id'] ?? null ), array( 200, $wp->userId( 'admin' ) ) );

	[$status, $me] = $get( '/wp-json/spacepress/v1/me', array( $as, 'Authorization: Bearer expired' ) );
	eq( 'a failed Bearer says so', array( $status, $me['code'] ?? null ), array( 401, 'unauthenticated' ) );
	// Identity takes its cookie for reads but not writes on another hostname: no account fits both.
	[$status, $data] = $get( $ask, array( ...$own, 'Host: www.example.test' ) );
	eq( 'on another hostname an Identity cookie names no account', array( $status, isset( $data['root'] ), array_key_exists( 'user', (array) $data ) ), array( 200, true, false ) );
	foreach ( array( 'http://www.example.test' => null, \SpacePress\Identity\Sessions::siteOrigin() => $editor ) as $from => $runs_as ) {
		[$status, $me] = $get( '/wp-json/spacepress/v1/me?_method=GET', array( ...$own, "Origin: $from" ), '' );
		eq( "a write from $from runs as " . ( $runs_as ?? 'nobody' ), array( $status, $me['data']['id'] ?? null ), array( 200, $runs_as ) );
	}
	eq( 'and a signed-out page still does', $get( $ask, array( 'Host: www.example.test' ) )[1]['user'] ?? null, 0 );

	// A cached page names no account, and asks before its first write with how long ago it was opened.
	$page = static function () use ( $own ): array {
		$_SERVER['HTTP_X_TEST_IDENTITY_COOKIE'] = '1';
		$user                                   = get_current_user_id();
		wp_set_current_user( 0 );
		$data = \SpacePress\Islands::clientData( array() );
		wp_set_current_user( $user );
		unset( $_SERVER['HTTP_X_TEST_IDENTITY_COOKIE'] );

		return $data;
	};
	eq( 'a signed-out render says where to ask who its visitor is, and names nobody', array_intersect_key( $page(), array_flip( array( 'session', 'user', 'nonce' ) ) ), array( 'session' => $ask ) );
	eq( 'on a host that did not opt in it says nothing', array_key_exists( 'session', \SpacePress\Islands::clientData( array() ) ), false );
	$began = static fn ( array $as, int $ago ) => $identityDb->run( "UPDATE {$identityDb->prefix}sessions SET created_at=%d WHERE secret_hash=%s", time() - $ago, \SpacePress\Identity\Sessions::digest( substr( $as[1], strlen( 'Cookie: ' . \SpacePress\Identity\Sessions::cookieName() . '=' ) ) ) );
	$began( $own, 100 );
	$other = $cookie( $wp->userId( 'admin' ) );
	$began( $other, 20 );
	$open = "$ask&age=60";
	eq( 'the login the page was opened with is named', array( ( $answer = $get( $open, $own ) )[0], $answer[1]['user'] ?? null ), array( 200, $editor ) );
	eq( 'one that began after the page was opened is refused', array( ( $answer = $get( $open, $other ) )[0], $answer[1]['code'] ?? null, isset( $answer[1]['user'] ) ), array( 409, 'session_changed', false ) );
	eq( 'and named to a page opened since', $get( "$ask&age=5", $other )[1]['user'] ?? null, $wp->userId( 'admin' ) );
	// Both logins began within the second the page was opened in.
	$at    = static fn ( array $session ): float => \SpacePress\Identity\Sessions::began( $session );
	$row   = static fn ( array $as ): array => $identityDb->row( "SELECT * FROM {$identityDb->prefix}sessions WHERE secret_hash=%s", \SpacePress\Identity\Sessions::digest( substr( $as[1], strlen( 'Cookie: ' . \SpacePress\Identity\Sessions::cookieName() . '=' ) ) ) );
	$_SERVER['HTTP_X_TEST_IDENTITY_COOKIE'] = '1';
	$first = $cookie( $editor );
	usleep( 20_000 );
	$opened = microtime( true );
	usleep( 20_000 );
	$second = $cookie( $wp->userId( 'admin' ) );
	eq( 'a login\'s start is known within its second', array( $at( $row( $first ) ) < $opened, $at( $row( $second ) ) > $opened ), array( true, true ) );
	foreach ( array( array( $first, $editor ), array( $second, 'sp_session_changed' ) ) as [$as, $expected] ) {
		$_COOKIE[ \SpacePress\Identity\Sessions::cookieName() ] = substr( $as[1], strlen( 'Cookie: ' . \SpacePress\Identity\Sessions::cookieName() . '=' ) );
		$_SERVER['HTTP_HOST']                                    = (string) wp_parse_url( home_url(), PHP_URL_HOST ) . ':' . wp_parse_url( home_url(), PHP_URL_PORT );
		$named = \SpacePress\Wp\IdentityBridge::cookie_user( $opened );
		eq( 'and decides whose page it is', is_wp_error( $named ) ? $named->get_error_code() : $named, $expected );
	}
	unset( $_COOKIE[ \SpacePress\Identity\Sessions::cookieName() ], $_SERVER['HTTP_X_TEST_IDENTITY_COOKIE'], $_SERVER['HTTP_HOST'] );
	$early = array( 'id' => str_repeat( 'f', 32 ) ) + $row( $second );
	eq( 'one an earlier build recorded counts from the end of its second', $at( $early ), $early['created_at'] + 1.0 );
	eq( 'a signed-out one is nobody\'s', $get( $open, array( $own[0] ) )[1]['user'] ?? null, 0 );

	// Unreadable accounts are no sign-out: the client must ask again, not go on as a visitor.
	$login = 'Cookie: ' . LOGGED_IN_COOKIE . '=' . rawurlencode( wp_generate_auth_cookie( $editor, time() + HOUR_IN_SECONDS, 'logged_in', \WP_Session_Tokens::get_instance( $editor )->create( time() + HOUR_IN_SECONDS ) ) );
	eq( 'a login cookie names its account', $get( $ask, array( $login ) )[1]['user'] ?? null, $editor );
	$table = $identityDb->prefix . 'accounts';
	$raw   = new PDO( 'sqlite:' . DB_PATH );
	$raw->exec( "ALTER TABLE $table RENAME TO {$table}_unavailable" );
	try {
		eq( 'with accounts unreadable, a login cookie gets an error', $get( $ask, array( $login ) )[0], 503 );
		eq( 'and so does an Identity cookie', $get( $ask, $own )[0], 503 );
	} finally {
		$raw->exec( "ALTER TABLE {$table}_unavailable RENAME TO $table" );
	}
	eq( 'once readable, the account is back', $get( $ask, array( $login ) )[1]['user'] ?? null, $editor );
} )();
$statusEditor = wpAppPassword( $wp->addUser( 'status-ed', 'editor' ), 'status-ed' );
eq( '/wp/v2/users ignores sp_status', wpCoreList( $wp, $statusEditor, 'users', 'sp_status=draft' ), wpCoreList( $wp, $statusEditor, 'users' ) );

require dirname( __DIR__ ) . '/identity/native-auth-storage.php';
finish( 'auth_test' );
