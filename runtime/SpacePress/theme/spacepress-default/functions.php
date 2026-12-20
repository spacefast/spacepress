<?php
/**
 * Theme setup for SpacePress's minimal fallback theme.
 *
 * @package SpacePress
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action(
	'after_setup_theme',
	static function (): void {
		add_theme_support( 'title-tag' );
		add_theme_support( 'automatic-feed-links' );
	}
);
