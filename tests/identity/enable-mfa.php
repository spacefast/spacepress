<?php
// Enroll TOTP for the user whose email is on stdin; prints one recovery code (flow.test.ts).
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';
use SpacePress\Identity\Plugin;

ob_start();
$uid   = Plugin::$accounts->owner( trim( stream_get_contents( STDIN ) ) );
$codes = enroll_totp( $uid, 'Flow' )->recoveryCodes( $uid );
ob_end_clean();
echo $codes[0];
