<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';

$dir  = $argv[1];
$site = json_decode( (string) file_get_contents( "$dir/site.json" ), true, 512, JSON_THROW_ON_ERROR );
wpDefine( $dir, $site['url'] );
$_SERVER['REQUEST_METHOD'] = 'GET';
$GLOBALS['wp_filter']['wp_insert_post_data'][10]['pause'] = array(
	'accepted_args' => 1,
	'function'      => static function ( array $data ): array {
		static $paused = false;
		if ( ! $paused && ( $data['post_type'] ?? null ) === 'page' ) {
			$paused = true;
			echo "storing\n";
			fgets( STDIN );
		}

		return $data;
	},
);
require_once ABSPATH . 'wp-settings.php';
echo "stored\n";
