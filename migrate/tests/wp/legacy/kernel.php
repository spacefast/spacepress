<?php
declare(strict_types=1);

$release = getenv( 'ZERO_LEGACY_RELEASE' );
if ( ! is_string( $release ) || '' === $release ) {
	return;
}
$revision                                        = 'sha256:' . basename( $release );
$GLOBALS['SPACEFAST_CONTENT_SPACE_ID']           = 'legacy-space';
$GLOBALS['SPACEFAST_CONTENT_MODEL_RELEASE_ROOT'] = $release;
$GLOBALS['SPACEFAST_CONTENT_MODEL_REVISION']     = $revision;
$GLOBALS['SPACEFAST_CONTENT_WORDPRESS_ROLE']     = 'administrator';
$GLOBALS['SPACEFAST_CONTENT_PRIVATE_ROOT'] = WP_CONTENT_DIR . '/.stattic/storage';
require WP_CONTENT_DIR . '/legacy-engine/wordpress/content-kernel.php';
