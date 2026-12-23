<?php
// Test hook for browser.mjs, served by tests/php/serve_built.php (SP_SERVE_MU). Never shipped.
// The test site keeps private files outside the folder its web server serves, as a host does.
add_filter( 'sp_private_dir', static fn () => dirname( ABSPATH ) . '/private-files' );
