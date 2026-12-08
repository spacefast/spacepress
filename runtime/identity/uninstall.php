<?php

declare(strict_types=1);
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit();
}
wp_clear_scheduled_hook( 'sp_identity_maintenance' );
