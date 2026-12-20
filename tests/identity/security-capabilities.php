<?php
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';
use SpacePress\Identity\{Plugin, Security, Mfa, Organizations, Privacy};
$db    = Plugin::$db;
$uid   = Plugin::$accounts->emailLogin( 'security-' . bin2hex( random_bytes( 5 ) ) . '@example.test' );
$mfa   = new Mfa( $db, Plugin::$security );
$setup = $mfa->setup( $uid, 'Test' );
$otp   = \SpacePress\Identity\Vendor\OTPHP\TOTP::createFromSecret( $setup['secret'] );
$code  = $otp->now();
check( ! $mfa->verify( $uid, '000000', true ), 'incorrect authenticator enrollment rejected' );
check( $mfa->verify( $uid, $code, true ), 'real TOTP enrollment' );
check( ! $mfa->verify( $uid, $code ), 'TOTP timestep replay rejected' );
$codes = $mfa->recoveryCodes( $uid );
check( $mfa->verify( $uid, $codes[0] ), 'recovery code signs in' );
check( ! $mfa->verify( $uid, $codes[0] ), 'recovery code one-use' );
$orgs = new Organizations( $db, Plugin::$security, Plugin::$accounts );
$r    = new WP_REST_Request( 'POST' );
$r->set_body_params(
	array(
		'name'            => 'Contract organization',
		'idempotency_key' => Security::token(),
	)
);
$org = $orgs->handle( 'organizations', 'POST', $r, $uid );
check( $org === $orgs->handle( 'organizations', 'POST', $r, $uid ), 'organization creation is idempotent' );
$r = new WP_REST_Request( 'POST' );
$r->set_body_params(
	array(
		'organization_id' => $org['id'],
		'user_id'         => (string) $uid,
		'role'            => 'member',
	)
);
rejects( fn () => $orgs->handle( 'organizations/role', 'POST', $r, $uid ), 'last_owner', 'last organization owner protected' );
$session               = Plugin::$sessions->create( $uid );
$_COOKIE['zi_session'] = $session['secret'];
$response              = identity_call( 'account/delete', array( 'confirmation' => 'DELETE' ), array( 'X-Identity-CSRF' => $session['session']['csrf'] ) );
check( ( $response['error']['code'] ?? '' ) === 'last_owner' && 'active' === Plugin::$accounts->profile( $uid )['status'], 'sole owner can still sign in to transfer ownership before deletion' );
$member = Plugin::$accounts->emailLogin( 'member-' . bin2hex( random_bytes( 5 ) ) . '@example.test' );
$email  = Plugin::$accounts->profile( $member )['emails'][0]['email'];
$secret = Security::token();
$id     = Plugin::$security->challenge(
	'invitation',
	$uid,
	'',
	array(
		'organization_id' => $org['id'],
		'email'           => $email,
	),
	$secret,
	600
);
$r      = new WP_REST_Request( 'POST' );
$r->set_body_params( array( 'invitation' => $id . '.' . $secret ) );
rejects( fn () => $orgs->handle( 'organizations/accept', 'POST', $r, $uid ), 'invitation_email_required', 'invitation requires owned verified address' );
check( $orgs->handle( 'organizations/accept', 'POST', $r, $member )['joined'], 'verified invited account joins' );
$r = new WP_REST_Request( 'POST' );
$r->set_body_params(
	array(
		'organization_id' => $org['id'],
		'user_id'         => (string) $member,
		'role'            => 'owner',
	)
);
$orgs->handle( 'organizations/role', 'POST', $r, $uid );
$post = wp_insert_post(
	array(
		'post_title'  => 'Retained authorship',
		'post_author' => $uid,
		'post_status' => 'draft',
	)
);
Plugin::$accounts->suspend( $uid, true );
$db->run( "UPDATE {$db->prefix}accounts SET status='deletion_requested' WHERE wp_user_id=%d", $uid );
$privacy = new Privacy( $db, Plugin::$security );
check( $privacy->erase( $uid )['erased'], 'requested identity erasure completes' );
clean_user_cache( $uid );
$user = get_userdata( $uid );
check( '' === $user->user_email && 'Deleted account' === $user->display_name && array() === $user->roles && (int) get_post( $post )->post_author === $uid, 'erasure removes identity and preserves anonymized authorship' );
check( ! $db->row( "SELECT id FROM {$db->prefix}emails WHERE wp_user_id=%d", $uid ), 'erasure releases verified email ownership' );
check( $privacy->erase( $uid )['erased'], 'erasure retry is idempotent' );
