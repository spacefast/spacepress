<?php
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';

$input = json_decode( stream_get_contents( STDIN ), true, 32, JSON_THROW_ON_ERROR );
echo $GLOBALS['wpdb']->get_var( 'SELECT CONNECTION_ID()' ), "\n";
fflush( STDOUT );
ob_start();
$data = identity_call(
	'sign-in/password',
	array(
		'login'    => $input['login'],
		'password' => $input['password'],
	)
);
ob_end_clean();
echo ( $data['error']['code'] ?? $data['data']['kind'] ?? 'unknown' ), "\n";
