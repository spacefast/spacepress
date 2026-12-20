<?php
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';

$input = json_decode( stream_get_contents( STDIN ), true, 32, JSON_THROW_ON_ERROR );
echo $GLOBALS['wpdb']->get_var( 'SELECT CONNECTION_ID()' ), "\n";
fflush( STDOUT );
ob_start();
$_COOKIE['zi_factor'] = $input['binding'];
header_remove(); // the worker is a browser response; cookies go nowhere
$data = identity_call(
	'sign-in/mfa',
	array(
		'challenge_id' => $input['challenge'],
		'code'         => $input['code'],
	)
);
ob_end_clean();
echo ( $data['error']['code'] ?? $data['data']['kind'] ?? 'unknown' ), "\n";
