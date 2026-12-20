<?php
// A guest with Bearer tokens for app_identity_flow, as the SpacePress runtime would mint (flow.test.ts).
declare(strict_types=1);
require __DIR__ . '/bootstrap.php';
use SpacePress\Identity\Plugin;

ob_start();
$guest = make_guest( 'zf_' . bin2hex( random_bytes( 4 ) ) );
do_action( 'sp_runtime_loaded' );
$tokens = Plugin::$accounts->issueForUser( $guest, 'app_identity_flow' );
ob_end_clean();
echo json_encode( $tokens + array( 'uid' => $guest ) );
