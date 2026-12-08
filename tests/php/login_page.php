<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';

$base     = (string) getenv( 'LOGIN_PAGE_BASE' );
$site     = wpSite(
	'login-page',
	array(
		'wpContent' => $argv[1],
		'identity'  => true,
		'base'      => $base,
		'users'     => array( 'reader' => 'subscriber' ),
		'muPlugins' => array(
			'identity-http' => <<<'PHP'
<?php
// php -S speaks HTTP only; Identity allows that on a local site with this switch.
define('SP_IDENTITY_DEV_HTTP', true);
PHP
	,
			'early-schema'  => <<<'PHP'
<?php
// Test only: a request carrying this header sees the identity schema a managed build has before
// its initialize (version 3). The storage itself is already 4, so whatever Identity's boot reruns
// on seeing 3 changes nothing.
if (($_SERVER['HTTP_X_TEST_IDENTITY_SCHEMA'] ?? '') === '3') {
    add_filter('option_sp_identity_schema_version', static fn () => '0', PHP_INT_MAX);
    add_filter('pre_option_sp_identity_schema_version', static fn () => '0', PHP_INT_MAX);
}
PHP
	,
			'captcha'       => <<<'PHP'
<?php
// A captcha-style plugin: it adds a field to the form, a script in the head and the foot, and a
// notice above the form, only on the sign-in page (what anti-bot plugins hook).
add_action('login_form', static function (): void { echo '<input type="hidden" name="probe" value="' . esc_attr(wp_create_nonce('probe')) . '">'; });
add_action('login_head', static function (): void { echo "<meta name=\"probe-head\" content=\"1\">\n"; });
add_action('login_footer', static function (): void { echo "<script id=\"probe-foot\">1</script>\n"; });
add_filter('login_message', static fn (string $m): string => $m . '<p class="probe-notice">Members only</p>');
PHP
	,
		),
	)
);
$url      = $site->url();
$password = 'correct horse battery stapler';
$reader   = $site->addUser( 'ana', 'subscriber', $password );
$mfaUser  = $site->addUser( 'mo', 'subscriber', $password );
\SpacePress\Identity\Plugin::$accounts->ensure( $mfaUser );
$mfa  = new \SpacePress\Identity\Mfa( \SpacePress\Identity\Plugin::$db, \SpacePress\Identity\Plugin::$security );
$totp = \SpacePress\Identity\Vendor\OTPHP\TOTP::createFromSecret( $mfa->setup( $mfaUser, 'Login page' )['secret'] );
$mfa->verify( $mfaUser, $totp->now(), true ) || throw new RuntimeException( 'MFA setup failed' );
$recovery = $mfa->recoveryCodes( $mfaUser );
$emailUser = $site->addUser( 'em', 'subscriber', $password );
\SpacePress\Identity\Plugin::$accounts->ensure( $emailUser );
$emailTotp = \SpacePress\Identity\Vendor\OTPHP\TOTP::createFromSecret( $mfa->setup( $emailUser, 'Email too' )['secret'] );
$mfa->verify( $emailUser, $emailTotp->now(), true ) || throw new RuntimeException( 'MFA setup failed' );
update_user_meta( $emailUser, Two_Factor_Core::ENABLED_PROVIDERS_USER_META_KEY, array( 'Two_Factor_Email' ) );
update_user_meta( $emailUser, Two_Factor_Core::PROVIDER_USER_META_KEY, 'Two_Factor_Email' );
$app = \SpacePress\Identity\Applications::add( 'Login page app', 'http://127.0.0.1:18999/callback', 'http://127.0.0.1:18999', 'app_login_page' );
$site->actAs( null );
$site->startServer();

final class Browser {

	public array $cookies = array( 'wordpress_test_cookie' => 'WP Cookie check' );
	public string $token  = '';

	public function __construct( private readonly string $base ) {}

	public function go( string $url, ?array $post = null, array $headers = array() ): array {
		$url = str_starts_with( $url, 'http' ) ? $url : $this->base . $url;
		$ch  = curl_init( $url );
		$out = array();
		$jar = implode( '; ', array_map( static fn ( string $k, string $v ): string => "$k=$v", array_keys( $this->cookies ), $this->cookies ) );
		curl_setopt_array(
			$ch,
			array(
				CURLOPT_RETURNTRANSFER => true,
				CURLOPT_TIMEOUT        => 60,
				CURLOPT_FOLLOWLOCATION => false,
				CURLOPT_HTTPHEADER     => array( ...$headers, ...( array_filter( $headers, static fn ( string $h ): bool => stripos( $h, 'Sec-Fetch-Site:' ) === 0 ) === array() ? array( 'Sec-Fetch-Site: same-origin' ) : array() ), "Cookie: $jar" ),
				CURLOPT_HEADERFUNCTION => function ( $ch, string $line ) use ( &$out ): int {
					if ( str_contains( $line, ':' ) ) {
						[$name, $value] = explode( ':', $line, 2 );
						$name           = strtolower( trim( $name ) );
						$value          = trim( $value );
						$out[ $name ][] = $value;
						if ( 'set-cookie' === $name ) {
							[$pair]  = explode( ';', $value, 2 );
							[$k, $v] = explode( '=', $pair, 2 ) + array( 1 => '' );
							$expired = preg_match( '/expires=([^;]+)/i', $value, $m ) === 1 && strtotime( $m[1] ) < time();
							if ( $expired || '' === $v || '+' === $v || '%20' === $v ) {
								unset( $this->cookies[ $k ] );
							} else {
								$this->cookies[ $k ] = $v;
							}
						}
					}
					return strlen( $line );
				},
			)
		);
		if ( null !== $post ) {
			curl_setopt( $ch, CURLOPT_POST, true );
			curl_setopt( $ch, CURLOPT_POSTFIELDS, http_build_query( $post ) );
		}
		$body = (string) curl_exec( $ch );
		return array(
			'status'   => (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE ),
			'location' => $out['location'][0] ?? null,
			'body'     => $body,
			'headers'  => $out,
		);
	}

	public function signedIn(): bool {
		return array_filter( array_keys( $this->cookies ), static fn ( string $k ): bool => str_starts_with( $k, 'wordpress_logged_in_' ) ) !== array();
	}
}

function view( array $r ): array {
	$doc = new DOMDocument();
	$doc->loadHTML( '<?xml encoding="utf-8"?>' . $r['body'], LIBXML_NOERROR | LIBXML_NOWARNING );
	$x      = new DOMXPath( $doc );
	$texts  = static fn ( string $q ): array => array_map( static fn ( $n ) => trim( preg_replace( '/\s+/', ' ', $n->textContent ) ), iterator_to_array( $x->query( $q ) ) );
	$form   = $x->query( "//form[@id='loginform']" )->item( 0 );
	$inputs = array();
	foreach ( null === $form ? array() : $x->query( './/input', $form ) as $input ) {
		$inputs[ $input->getAttribute( 'name' ) ] = $input->getAttribute( 'type' ) === 'password' ? '' : $input->getAttribute( 'value' );
	}
	return array(
		'status'           => $r['status'],
		'app'              => $texts( "//section[@class='signin']/h1" )[0] ?? null,
		'title'            => $texts( '//title' )[0] ?? null,
		'wordpress'        => str_contains( $r['body'], 'login.min.css' ) || str_contains( $r['body'], 'class="login no-js' ),
		'action'           => $form?->getAttribute( 'action' ),
		'inputs'           => $inputs,
		'errors'           => $texts( "//p[@class='problem']" ),
		'notices'          => $texts( "//p[@class='notice']" ),
		'stylesheet'       => preg_match( '/spacepress-app-site-[0-9a-f]{16}-css/', $r['body'] ) === 1,
		'robots'           => str_contains( $r['body'], 'noindex' ),
		'cache'            => $r['headers']['cache-control'][0] ?? null,
		'methods link'     => $texts( "//p[@class='spacepress-identity-methods']/a" )[0] ?? null,
		'probes'           => array(
			'field'  => isset( $inputs['probe'] ),
			'head'   => str_contains( $r['body'], 'name="probe-head"' ),
			'foot'   => str_contains( $r['body'], 'id="probe-foot"' ),
			'notice' => str_contains( $r['body'], 'Members only' ),
		),
		'testcookie field' => isset( $inputs['testcookie'] ),
	);
}

function planted( string $url, int $uid, array $extra = array() ): Browser {
	$b       = new Browser( $url );
	$expires = time() + 3600;
	$token   = WP_Session_Tokens::get_instance( $uid )->create( $expires );
	if ( array() !== $extra ) {
		$tokens = WP_Session_Tokens::get_instance( $uid );
		$tokens->update( $token, $extra + $tokens->get( $token ) );
	}
	$b->cookies[ LOGGED_IN_COOKIE ] = rawurlencode( wp_generate_auth_cookie( $uid, $expires, 'logged_in', $token ) );
	$b->token                       = $token;
	return $b;
}

function wpSession( int $uid, string $token ): bool {
	wp_cache_flush();
	return WP_Session_Tokens::get_instance( $uid )->verify( $token );
}

function identitySessions( int $uid ): array {
	wp_cache_flush();
	$db = \SpacePress\Identity\Plugin::$db;
	return $db->rows( "SELECT id, wp_token, revoked_at FROM {$db->prefix}sessions WHERE wp_user_id=%d ORDER BY created_at DESC", $uid );
}

$out   = array();
$login = "$url/wp-login.php";
if ( '' !== $base ) {
	$r = ( new Browser( $url ) )->go( '/identity/account?tab=1' );
	parse_str( (string) parse_url( (string) $r['location'], PHP_URL_QUERY ), $q );
	$out['subdirectory'] = array(
		'status' => $r['status'],
		'login'  => strtok( (string) $r['location'], '?' ),
		'back'   => $q['redirect_to'] ?? null,
		'url'    => $url,
	);
	foreach ( array(
		'guard'       => '/account?tab=1',
		'guard slash' => '/account/?tab=1',
	) as $key => $path ) {
		$g = ( new Browser( $url ) )->go( $path );
		parse_str( (string) parse_url( (string) $g['location'], PHP_URL_QUERY ), $gq );
		$out[ $key ] = array(
			'status' => $g['status'],
			'back'   => $gq['redirect_to'] ?? null,
		);
	}
	$out['login redirect'] = ( new Browser( $url ) )->go( '/wp-login.php?redirect_to=' . rawurlencode( "$url/go-account" ) )['location'];
	echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
	$site->destroy();
	exit;
}

$b                            = new Browser( $url );
$out['get']                   = view( $b->go( '/wp-login.php' ) );
$out['wrong password']        = view(
	$b->go(
		'/wp-login.php',
		array(
			'log'         => 'ana',
			'pwd'         => 'nope',
			'testcookie'  => '1',
			'redirect_to' => "$url/account/",
		)
	)
);
$out['unknown user']          = view(
	$b->go(
		'/wp-login.php',
		array(
			'log'        => 'nobody',
			'pwd'        => 'nope',
			'testcookie' => '1',
		)
	)
);
$signin                       = $b->go(
	'/wp-login.php',
	array(
		'log'         => 'ana',
		'pwd'         => $password,
		'testcookie'  => '1',
		'redirect_to' => "$url/account/",
	)
);
$out['sign in']               = array(
	'status'    => $signin['status'],
	'location'  => $signin['location'],
	'signed in' => $b->signedIn(),
);
$out['account after sign in'] = $b->go( '/account/' )['status'];
$cookieName           = array_values( array_filter( array_keys( $b->cookies ), static fn ( string $k ): bool => str_starts_with( $k, 'wordpress_logged_in_' ) ) )[0];
$token                = wp_parse_auth_cookie( rawurldecode( $b->cookies[ $cookieName ] ), 'logged_in' )['token'];
$nonce                = substr( wp_hash( wp_nonce_tick( 'log-out' ) . "|log-out|$reader|$token", 'nonce' ), -12, 10 );
$logout               = $b->go( "/wp-login.php?action=logout&_wpnonce=$nonce" );
$out['logout']        = array(
	'status'    => $logout['status'],
	'location'  => $logout['location'],
	'signed in' => $b->signedIn(),
);
$out['loggedout']     = view( $b->go( (string) $logout['location'] ) );
$out['lost password'] = view( $b->go( '/wp-login.php?action=lostpassword' ) );
$out['checkemail']    = view( $b->go( '/wp-login.php?checkemail=confirm' ) );
$home                  = view( ( new Browser( $url ) )->go( '/?from=home' ) );
$out['form elsewhere'] = array(
	'action'           => $home['action'],
	'redirect_to'      => $home['inputs']['redirect_to'] ?? null,
	'cache'            => $home['cache'],
	'testcookie field' => $home['testcookie field'],
	'probe field'      => $home['probes']['field'],
);
$fresh                         = new Browser( $url );
$fresh->cookies                = array();
$fields                        = array(
	'log'         => 'ana',
	'pwd'         => $password,
	'redirect_to' => html_entity_decode( (string) ( $home['inputs']['redirect_to'] ?? '' ) ),
);
$fromHome                      = $fresh->go( '/wp-login.php', $fields );
$out['form elsewhere sign in'] = array(
	'status'    => $fromHome['status'],
	'location'  => $fromHome['location'],
	'signed in' => $fresh->signedIn(),
);
$guard                         = ( new Browser( $url ) )->go( '/account/' );
$out['guard']                  = array(
	'status'   => $guard['status'],
	'to login' => str_starts_with( (string) $guard['location'], $login ),
);
$guardBare         = ( new Browser( $url ) )->go( '/account' );
$out['guard bare'] = array(
	'status'   => $guardBare['status'],
	'to login' => str_starts_with( (string) $guardBare['location'], $login ),
);

$m     = new Browser( $url );
$first = $m->go(
	'/wp-login.php',
	array(
		'log'         => 'mo',
		'pwd'         => $password,
		'testcookie'  => '1',
		'redirect_to' => "$url/account/",
	)
);
preg_match( '#name="wp-auth-nonce"[^>]*value="([^"]+)"#', $first['body'], $nonce );
preg_match( '#name="provider"[^>]*value="([^"]+)"#', $first['body'], $provider );
$out['mfa password step'] = array(
	'status'      => $first['status'],
	'second step' => str_contains( $first['body'], 'validate_2fa' ),
	'provider'    => html_entity_decode( $provider[1] ?? '' ),
	'signed in'   => $m->signedIn(),
);
$wrong                    = $m->go(
	'/wp-login.php?action=validate_2fa',
	array(
		'wp-auth-id'    => (string) $mfaUser,
		'wp-auth-nonce' => $nonce[1] ?? '',
		'provider'      => html_entity_decode( $provider[1] ?? '' ),
		'authcode'      => '000000',
		'redirect_to'   => "$url/account/",
	)
);
preg_match( '#name="wp-auth-nonce"[^>]*value="([^"]+)"#', $wrong['body'], $nonce );
$out['mfa wrong code'] = array(
	'status'     => $wrong['status'],
	'signed in'  => $m->signedIn(),
	'asks again' => str_contains( $wrong['body'], 'validate_2fa' ),
);
delete_user_meta( $mfaUser, Two_Factor_Core::USER_RATE_LIMIT_KEY );
$done                     = $m->go(
	'/wp-login.php?action=validate_2fa',
	array(
		'wp-auth-id'    => (string) $mfaUser,
		'wp-auth-nonce' => $nonce[1] ?? '',
		'provider'      => html_entity_decode( $provider[1] ?? '' ),
		'authcode'      => $recovery[0],
		'redirect_to'   => "$url/account/",
	)
);
$out['mfa recovery code'] = array(
	'status'    => $done['status'],
	'location'  => $done['location'],
	'signed in' => $m->signedIn(),
);
$out['mfa identity']             = $m->go( '/identity/account' )['status'];
$out['mfa recovery code reused'] = ( static function () use ( $url, $password, $mfaUser, $recovery ): array {
	$again = new Browser( $url );
	$step  = $again->go(
		'/wp-login.php',
		array(
			'log'        => 'mo',
			'pwd'        => $password,
			'testcookie' => '1',
		)
	);
	preg_match( '#name="wp-auth-nonce"[^>]*value="([^"]+)"#', $step['body'], $n );
	preg_match( '#name="provider"[^>]*value="([^"]+)"#', $step['body'], $p );
	delete_user_meta( $mfaUser, Two_Factor_Core::USER_RATE_LIMIT_KEY );
	$again->go(
		'/wp-login.php?action=validate_2fa',
		array(
			'wp-auth-id'    => (string) $mfaUser,
			'wp-auth-nonce' => $n[1] ?? '',
			'provider'      => html_entity_decode( $p[1] ?? '' ),
			'authcode'      => $recovery[0],
		)
	);
	return array( 'signed in' => $again->signedIn() );
} )();
$GLOBALS['pagenow']        = 'xmlrpc.php';
$direct                    = wp_authenticate( 'mo', $password );
$out['mfa elsewhere']      = is_wp_error( $direct ) ? $direct->get_error_code() : 'signed in';
$out['mfa wrong password'] = ( static function () use ( $url ): array {
	$r = ( new Browser( $url ) )->go(
		'/wp-login.php',
		array(
			'log'        => 'mo',
			'pwd'        => 'nope',
			'testcookie' => '1',
		)
	);
	return array(
		'second step' => str_contains( $r['body'], 'validate_2fa' ),
		'errors'      => view( $r )['errors'],
	);
} )();

$anon                        = new Browser( $url );
$hosted                      = $anon->go( '/identity/account' );
$out['identity signed out']  = array(
	'status'   => $hosted['status'],
	'location' => $hosted['location'],
);
$methods                     = $anon->go( '/identity?methods=1' );
$out['identity methods']     = array(
	'status' => $methods['status'],
	'app'    => str_contains( $methods['body'], 'identity-root' ),
);
$verifier                    = bin2hex( random_bytes( 32 ) );
$query                       = http_build_query(
	array(
		'response_type'         => 'code',
		'client_id'             => $app['id'],
		'redirect_uri'          => 'http://127.0.0.1:18999/callback',
		'scope'                 => 'openid profile email',
		'state'                 => 'st-' . bin2hex( random_bytes( 12 ) ),
		'nonce'                 => 'n-' . bin2hex( random_bytes( 12 ) ),
		'code_challenge_method' => 'S256',
		'code_challenge'        => rtrim( strtr( base64_encode( hash( 'sha256', $verifier, true ) ), '+/', '-_' ), '=' ),
	)
);
$authorize                   = $anon->go( "/identity/authorize?$query" );
$out['authorize signed out'] = array(
	'status'   => $authorize['status'],
	'location' => $authorize['location'],
);
$loginPage                   = $anon->go( (string) $authorize['location'] );
$out['authorize login page'] = view( $loginPage );
$back                        = $anon->go(
	'/wp-login.php',
	array(
		'log'         => 'ana',
		'pwd'         => $password,
		'testcookie'  => '1',
		'redirect_to' => html_entity_decode( view( $loginPage )['inputs']['redirect_to'] ?? '' ),
	)
);
$out['authorize sign in']    = array(
	'status'   => $back['status'],
	'location' => $back['location'],
);
$consent                     = $anon->go( (string) $back['location'] );
preg_match( '#name="csrf" value="([0-9a-f]{64})"#', $consent['body'], $csrf );
$out['consent'] = array(
	'status'          => $consent['status'],
	'csrf'            => isset( $csrf[1] ),
	'identity cookie' => isset( $anon->cookies['zi_session'] ),
);
parse_str( $query, $fields );
$approved = $anon->go(
	'/identity/authorize',
	array(
		...$fields,
		'csrf' => $csrf[1] ?? '',
	),
	array( "Origin: $url" )
);
$code     = array();
parse_str( (string) parse_url( (string) $approved['location'], PHP_URL_QUERY ), $code );
$out['approved'] = array(
	'status'   => $approved['status'],
	'callback' => str_starts_with( (string) $approved['location'], 'http://127.0.0.1:18999/callback' ),
	'state'    => ( $code['state'] ?? null ) === $fields['state'],
);
$token           = ( new Browser( $url ) )->go(
	'/identity/token',
	array(
		'grant_type'    => 'authorization_code',
		'client_id'     => $app['id'],
		'redirect_uri'  => 'http://127.0.0.1:18999/callback',
		'code'          => $code['code'] ?? '',
		'code_verifier' => $verifier,
	)
);
$tokens          = json_decode( $token['body'], true );
$userinfo        = ( new Browser( $url ) )->go( '/identity/userinfo', null, array( 'Authorization: Bearer ' . ( $tokens['access_token'] ?? '' ) ) );
$out['token']    = array(
	'status' => $token['status'],
	'sub'    => json_decode( $userinfo['body'], true )['sub'] ?? null,
	'ana'    => (string) $reader,
);
$account                   = $anon->go( '/identity/account' );
$out['identity signed in'] = array(
	'status' => $account['status'],
	'app'    => str_contains( $account['body'], 'identity-root' ),
);
$me                        = $anon->go( '/wp-json/spacepress-identity/v1/account' );
$out['identity rest']      = array(
	'status' => $me['status'],
	'id'     => json_decode( $me['body'], true )['data']['account']['id'] ?? null,
);
$fresh               = $anon->go( "/identity/authorize?$query&prompt=login" );
$out['prompt login'] = array(
	'location'        => $fresh['location'],
	'identity cookie' => isset( $anon->cookies['zi_session'] ),
);
$anon->go( '/identity/account' );
preg_match( '#"csrf":"([0-9a-f]{64})"#', $anon->go( '/wp-json/spacepress-identity/v1/account' )['body'], $c );
$signout                  = $anon->go( '/wp-json/spacepress-identity/v1/sign-out', array(), array( "Origin: $url", 'X-Identity-CSRF: ' . ( $c[1] ?? '' ) ) );
$out['identity sign-out'] = array(
	'status'              => $signout['status'],
	'wordpress signed in' => $anon->signedIn(),
	'identity cookie'     => isset( $anon->cookies['zi_session'] ),
);
$after                    = $anon->go( '/identity/account' );
$out['after sign-out']    = array(
	'status'   => $after['status'],
	'to login' => str_starts_with( (string) $after['location'], $login ),
);

$step = ( new Browser( $url ) )->go(
	'/wp-login.php',
	array(
		'log'        => 'em',
		'pwd'        => $password,
		'testcookie' => '1',
	)
);
preg_match( '#name="provider"[^>]*value="([^"]+)"#', $step['body'], $p );
$out['mfa methods'] = array(
	'provider' => html_entity_decode( $p[1] ?? '' ),
	'emailed'  => str_contains( $step['body'], 'Two_Factor_Email' ),
);
$byEmail    = planted(
	$url,
	$emailUser,
	array(
		'two-factor-provider' => 'Two_Factor_Email',
		'two-factor-login'    => time(),
	)
);
$plain      = planted( $url, $mfaUser );
$withFactor = planted(
	$url,
	$mfaUser,
	array(
		'two-factor-provider' => \SpacePress\Identity\Plugin::TWO_FACTOR_KEY,
		'two-factor-login'    => time(),
	)
);
$withFormerFactor = planted(
	$url,
	$mfaUser,
	array(
		'two-factor-provider' => \SpacePress\Identity\Legacy::TWO_FACTOR_KEY,
		'two-factor-login'    => time(),
	)
);
$out['bridge']    = array(
	'other method'                 => $byEmail->go( '/wp-json/spacepress-identity/v1/account' )['status'],
	'other method page'            => str_starts_with( (string) $byEmail->go( '/identity/account' )['location'], $login ),
	'cookie only'                  => $plain->go( '/wp-json/spacepress-identity/v1/account' )['status'],
	'identity factor'              => $withFactor->go( '/identity/account' )['status'],
	'identity factor, former name' => $withFormerFactor->go( '/identity/account' )['status'],
	'no factor, no password'       => $plain->signedIn(),
);

$wpUser = $site->addUser( 'wu', 'subscriber', $password );
$h2     = planted( $url, $wpUser );
$h2->go( '/identity/account' );
$first = identitySessions( $wpUser );
unset( $h2->cookies['zi_session'] );
$h2->go( '/identity/account' );
$again        = identitySessions( $wpUser );
$out['reuse'] = array(
	'rows'   => count( $again ),
	'same'   => ( $first[0]['id'] ?? null ) === ( $again[0]['id'] ?? null ),
	'linked' => ( $first[0]['wp_token'] ?? null ) === hash( 'sha256', $h2->token ),
);
$grant            = ( static function () use ( $h2, $url, $app ): array {
	$verifier = bin2hex( random_bytes( 32 ) );
	$q        = array(
		'response_type'         => 'code',
		'client_id'             => $app['id'],
		'redirect_uri'          => 'http://127.0.0.1:18999/callback',
		'scope'                 => 'openid',
		'state'                 => 'st-' . bin2hex( random_bytes( 12 ) ),
		'nonce'                 => 'n-' . bin2hex( random_bytes( 12 ) ),
		'code_challenge_method' => 'S256',
		'code_challenge'        => rtrim( strtr( base64_encode( hash( 'sha256', $verifier, true ) ), '+/', '-_' ), '=' ),
	);
	$page     = $h2->go( '/identity/authorize?' . http_build_query( $q ) );
	preg_match( '#name="csrf" value="([0-9a-f]{64})"#', $page['body'], $c );
	$ok = $h2->go(
		'/identity/authorize',
		array(
			...$q,
			'csrf' => $c[1] ?? '',
		),
		array( "Origin: $url" )
	);
	parse_str( (string) parse_url( (string) $ok['location'], PHP_URL_QUERY ), $back );
	$t = ( new Browser( $url ) )->go(
		'/identity/token',
		array(
			'grant_type'    => 'authorization_code',
			'client_id'     => $app['id'],
			'redirect_uri'  => 'http://127.0.0.1:18999/callback',
			'code'          => $back['code'] ?? '',
			'code_verifier' => $verifier,
		)
	);
	return json_decode( $t['body'], true ) ?? array();
} )();
$refresh          = static fn ( string $r ) => ( new Browser( $url ) )->go(
	'/identity/token',
	array(
		'grant_type'    => 'refresh_token',
		'client_id'     => $app['id'],
		'refresh_token' => $r,
	)
);
$out['h2 tokens'] = array(
	'access'  => isset( $grant['access_token'] ),
	'refresh' => isset( $grant['refresh_token'] ),
);
wp_cache_flush();
$other = WP_Session_Tokens::get_instance( $wpUser )->create( time() + 3600 );
WP_Session_Tokens::get_instance( $wpUser )->destroy_others( $other );
$userinfo              = ( new Browser( $url ) )->go( '/identity/userinfo', null, array( 'Authorization: Bearer ' . ( $grant['access_token'] ?? '' ) ) );
$out['destroy others'] = array(
	'identity rest'   => $h2->go( '/wp-json/spacepress-identity/v1/account' )['status'],
	'userinfo'        => $userinfo['status'],
	'refresh'         => $refresh( (string) ( $grant['refresh_token'] ?? '' ) )['status'],
	'session revoked' => null !== array_values( array_filter( identitySessions( $wpUser ), static fn ( array $r ): bool => $r['wp_token'] === hash( 'sha256', $h2->token ) ) )[0]['revoked_at'],
);
WP_Session_Tokens::get_instance( $wpUser )->destroy_all();
$h3 = planted( $url, $wpUser );
$h3->go( '/identity/account' );
$row = array_values( array_filter( identitySessions( $wpUser ), static fn ( array $r ): bool => $r['wp_token'] === hash( 'sha256', $h3->token ) ) )[0];
wp_cache_flush();
\SpacePress\Identity\Plugin::$sessions->revoke( $wpUser, $row['id'] );
$out['revoke identity'] = array(
	'wordpress session' => wpSession( $wpUser, $h3->token ),
	'page'              => str_starts_with( (string) $h3->go( '/identity/account' )['location'], $login ),
);

$guest = wp_insert_user(
	array(
		'user_login' => 'sp_guest_probe',
		'user_pass'  => wp_generate_password( 32 ),
		'role'       => 'sp_guest',
	)
);
\SpacePress\Identity\Plugin::$accounts->ensure( $guest );
$guestSession              = \SpacePress\Identity\Plugin::$sessions->create( $guest );
$m5                        = planted( $url, $wpUser );
$m5->cookies['zi_session'] = $guestSession['secret'];
$me5                       = json_decode( $m5->go( '/wp-json/spacepress-identity/v1/account' )['body'], true );
$page5                     = $m5->go( '/identity/account' );
$me5                       = json_decode( $m5->go( '/wp-json/spacepress-identity/v1/account' )['body'], true );
$out['mismatch']           = array(
	'page'    => $page5['status'],
	'account' => (string) ( $me5['data']['account']['id'] ?? '' ),
	'wu'      => (string) $wpUser,
);

$l = planted( $url, $wpUser );
$l->go( '/identity/account' );
$bare = $l->go( '/identity/logout' );
preg_match( '#name="csrf" value="([^"]+)"#', $bare['body'], $n );
$out['logout link']      = array(
	'status'          => $bare['status'],
	'asks'            => str_contains( $bare['body'], 'name="confirm"' ),
	'still signed in' => wpSession( $wpUser, $l->token ),
);
$forged                  = $l->go(
	'/identity/logout',
	array(
		'confirm' => '1',
		'csrf'    => 'nope',
	),
	array( "Origin: $url" )
);
$out['logout forged']    = array(
	'status'          => $forged['status'],
	'still signed in' => wpSession( $wpUser, $l->token ),
);
$confirmed               = $l->go(
	'/identity/logout',
	array(
		'confirm' => '1',
		'csrf'    => html_entity_decode( $n[1] ?? '' ),
	),
	array( "Origin: $url" )
);
$out['logout confirmed'] = array(
	'status'            => $confirmed['status'],
	'wordpress session' => wpSession( $wpUser, $l->token ),
	'identity revoked'  => null !== array_values( array_filter( identitySessions( $wpUser ), static fn ( array $r ): bool => $r['wp_token'] === hash( 'sha256', $l->token ) ) )[0]['revoked_at'],
);

$n1 = planted( $url, $wpUser );
$n1->go( '/identity/account' );
$n1Row               = array_values( array_filter( identitySessions( $wpUser ), static fn ( array $r ): bool => $r['wp_token'] === hash( 'sha256', $n1->token ) ) )[0];
$expired             = \SpacePress\Identity\Keys::sign(
	array(
		'iss' => \SpacePress\Identity\OAuth::issuer(),
		'aud' => $app['id'],
		'sub' => (string) $wpUser,
		'sid' => $n1Row['id'],
		'iat' => time() - 7200,
		'exp' => time() - 3600,
	)
);
$silent              = $n1->go( '/identity/logout?id_token_hint=' . rawurlencode( $expired ) );
$out['expired hint'] = array(
	'status'            => $silent['status'],
	'asks'              => str_contains( $silent['body'], 'name="confirm"' ),
	'wordpress session' => wpSession( $wpUser, $n1->token ),
	'identity revoked'  => ( array_values( array_filter( identitySessions( $wpUser ), static fn ( array $r ): bool => $r['id'] === $n1Row['id'] ) )[0]['revoked_at'] ?? null ) !== null,
);
$current           = \SpacePress\Identity\Keys::sign(
	array(
		'iss' => \SpacePress\Identity\OAuth::issuer(),
		'aud' => $app['id'],
		'sub' => (string) $wpUser,
		'sid' => $n1Row['id'],
		'iat' => time(),
		'exp' => time() + 300,
	)
);
$named             = $n1->go( '/identity/logout?id_token_hint=' . rawurlencode( $current ) );
$out['named hint'] = array(
	'status'            => $named['status'],
	'wordpress session' => wpSession( $wpUser, $n1->token ),
);

$n2 = planted( $url, $wpUser );
$n2->go( '/identity/account' );
$n2Row   = array_values( array_filter( identitySessions( $wpUser ), static fn ( array $r ): bool => $r['wp_token'] === hash( 'sha256', $n2->token ) ) )[0];
$n2Grant = ( static function () use ( $n2, $url, $app ): array {
	$verifier = bin2hex( random_bytes( 32 ) );
	$q        = array(
		'response_type'         => 'code',
		'client_id'             => $app['id'],
		'redirect_uri'          => 'http://127.0.0.1:18999/callback',
		'scope'                 => 'openid',
		'state'                 => 'st-' . bin2hex( random_bytes( 12 ) ),
		'nonce'                 => 'n-' . bin2hex( random_bytes( 12 ) ),
		'code_challenge_method' => 'S256',
		'code_challenge'        => rtrim( strtr( base64_encode( hash( 'sha256', $verifier, true ) ), '+/', '-_' ), '=' ),
	);
	$page     = $n2->go( '/identity/authorize?' . http_build_query( $q ) );
	preg_match( '#name="csrf" value="([0-9a-f]{64})"#', $page['body'], $c );
	$ok = $n2->go(
		'/identity/authorize',
		array(
			...$q,
			'csrf' => $c[1] ?? '',
		),
		array( "Origin: $url" )
	);
	parse_str( (string) parse_url( (string) $ok['location'], PHP_URL_QUERY ), $back );
	$t = ( new Browser( $url ) )->go(
		'/identity/token',
		array(
			'grant_type'    => 'authorization_code',
			'client_id'     => $app['id'],
			'redirect_uri'  => 'http://127.0.0.1:18999/callback',
			'code'          => $back['code'] ?? '',
			'code_verifier' => $verifier,
		)
	);
	return json_decode( $t['body'], true ) ?? array();
} )();
$idb     = \SpacePress\Identity\Plugin::$db;
$idb->run( "UPDATE {$idb->prefix}sessions SET expires_at=%d WHERE id=%s", time() - 60, $n2Row['id'] );
$n2Cookie                 = $n2->cookies['zi_session'] ?? '';
$out['refresh after 24h'] = array(
	'refresh'        => $refresh( (string) ( $n2Grant['refresh_token'] ?? '' ) )['status'],
	'expired secret' => \SpacePress\Identity\Plugin::$sessions->find( $n2Cookie ) === null,
	'browser'        => $n2->go( '/wp-json/spacepress-identity/v1/account' )['status'],
	'new cookie'     => ( $n2->cookies['zi_session'] ?? '' ) !== $n2Cookie,
);

$n3 = planted( $url, $wpUser );
$n3->go( '/identity/account' );
$firstCookie = $n3->cookies['zi_session'] ?? '';
$second      = clone $n3;
unset( $second->cookies['zi_session'] );
$second->go( '/identity/account' );
$out['parallel first requests'] = array(
	'rotated'        => ( $second->cookies['zi_session'] ?? '' ) !== $firstCookie,
	'earlier cookie' => $n3->go( '/wp-json/spacepress-identity/v1/account' )['status'],
	'later cookie'   => $second->go( '/wp-json/spacepress-identity/v1/account' )['status'],
);

$rest                        = planted( $url, $wpUser );
$rest->cookies['zi_session'] = \SpacePress\Identity\Plugin::$sessions->create( $guest )['secret'];
$restMe                      = json_decode( $rest->go( '/wp-json/spacepress-identity/v1/account' )['body'], true );
$out['rest mismatch']        = array(
	'account' => (string) ( $restMe['data']['account']['id'] ?? '' ),
	'wu'      => (string) $wpUser,
);

$n4User    = $site->addUser( 'nf', 'subscriber', $password );
$n4        = planted( $url, $n4User );
$elsewhere = WP_Session_Tokens::get_instance( $n4User )->create( time() + 3600 );
$n4->go( '/identity/account' );
preg_match( '#"csrf":"([0-9a-f]{64})"#', $n4->go( '/wp-json/spacepress-identity/v1/account' )['body'], $nc );
$headers           = array( "Origin: $url", 'X-Identity-CSRF: ' . ( $nc[1] ?? '' ), 'Content-Type: application/json' );
$setup             = json_decode( $n4->go( '/wp-json/spacepress-identity/v1/mfa/setup', array(), $headers )['body'], true );
$code              = \SpacePress\Identity\Vendor\OTPHP\TOTP::createFromSecret( (string) ( $setup['data']['secret'] ?? 'AAAA' ) )->now();
$enable            = $n4->go( '/wp-json/spacepress-identity/v1/mfa/enable', array( 'code' => $code ), array( "Origin: $url", 'X-Identity-CSRF: ' . ( $nc[1] ?? '' ) ) );
$out['mfa enable'] = array(
	'status'          => $enable['status'],
	'this browser'    => wpSession( $n4User, $n4->token ),
	'other session'   => wpSession( $n4User, $elsewhere ),
	'still signed in' => $n4->go( '/wp-json/spacepress-identity/v1/account' )['status'],
);

$c1 = planted( $url, $wpUser );
$c1->go( '/identity/account' );
$c1Row                          = array_values( array_filter( identitySessions( $wpUser ), static fn ( array $r ): bool => $r['wp_token'] === hash( 'sha256', $c1->token ) ) )[0];
$c1Hint                         = static fn ( int $exp ): string => \SpacePress\Identity\Keys::sign(
	array(
		'iss' => \SpacePress\Identity\OAuth::issuer(),
		'aud' => $app['id'],
		'sub' => (string) $wpUser,
		'sid' => $c1Row['id'],
		'iat' => $exp - 300,
		'exp' => $exp,
	)
);
$bare                           = new Browser( $url );
$bare->cookies                  = array();
$cookieless                     = $bare->go( '/identity/logout?id_token_hint=' . rawurlencode( $c1Hint( time() - 3600 ) ), null, array( 'Sec-Fetch-Site: cross-site' ) );
$c1Revoked                      = static fn (): bool => ( array_values( array_filter( identitySessions( $wpUser ), static fn ( array $r ): bool => $r['id'] === $c1Row['id'] ) )[0]['revoked_at'] ?? null ) !== null;
$out['cookieless expired hint'] = array(
	'status'            => $cookieless['status'],
	'wordpress session' => wpSession( $wpUser, $c1->token ),
	'identity revoked'  => $c1Revoked(),
);
$current                        = $bare->go( '/identity/logout?id_token_hint=' . rawurlencode( $c1Hint( time() + 300 ) ), null, array( 'Sec-Fetch-Site: cross-site' ) );
$out['cookieless current hint'] = array(
	'status'            => $current['status'],
	'wordpress session' => wpSession( $wpUser, $c1->token ),
	'identity revoked'  => $c1Revoked(),
);

$x                                  = planted( $url, $wpUser );
$cross                              = $x->go( '/wp-json/spacepress-identity/v1/account', null, array( 'Origin: http://127.0.0.1:18999', 'Sec-Fetch-Site: same-site' ) );
$out['rest from an app origin']     = array(
	'status'          => $cross['status'],
	'csrf'            => str_contains( $cross['body'], '"csrf"' ),
	'identity cookie' => isset( $x->cookies['zi_session'] ),
);
$noHeaders                          = $x->go( '/wp-json/spacepress-identity/v1/account', null, array( 'Sec-Fetch-Site: none-given' ) );
$out['rest without fetch metadata'] = $noHeaders['status'];
$own                                = $x->go( '/wp-json/spacepress-identity/v1/account', null, array( "Origin: $url" ) );
$out['rest from the site']          = array(
	'status'          => $own['status'],
	'identity cookie' => isset( $x->cookies['zi_session'] ),
);

$early                  = planted( $url, $wpUser );
$preSchema              = array( 'X-Test-Identity-Schema: 3' );
$wait                   = $early->go( '/identity/account', null, $preSchema );
$authorizeWait          = $early->go(
	'/identity/authorize?' . http_build_query(
		array(
			'response_type'         => 'code',
			'client_id'             => $app['id'],
			'redirect_uri'          => 'http://127.0.0.1:18999/callback',
			'scope'                 => 'openid',
			'state'                 => 'st-' . bin2hex( random_bytes( 12 ) ),
			'nonce'                 => 'n-' . bin2hex( random_bytes( 12 ) ),
			'code_challenge_method' => 'S256',
			'code_challenge'        => rtrim( strtr( base64_encode( hash( 'sha256', 'v', true ) ), '+/', '-_' ), '=' ),
		)
	),
	null,
	$preSchema
);
$signedOut              = ( new Browser( $url ) )->go( '/identity/account', null, $preSchema );
$out['before schema 4'] = array(
	'status'                    => $wait['status'],
	'retry after'               => $wait['headers']['retry-after'][0] ?? null,
	'to login'                  => null !== $wait['location'],
	'authorize'                 => $authorizeWait['status'],
	'identity cookie'           => isset( $early->cookies['zi_session'] ),
	'signed out still to login' => str_starts_with( (string) $signedOut['location'], $login ),
);

echo json_encode( $out, JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT ), "\n";
$site->destroy();
