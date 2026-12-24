<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

// Pair current PHP and the working dashboard scripts with a build missing its home template.
$source = var_export( dirname( __DIR__, 2 ) . '/runtime/admin', true );
$loader = <<<PHP
<?php
\$admin = __DIR__ . '/admin';
if ( ! is_dir( \$admin ) ) {
	wpCopy( $source, \$admin, array( 'apps', 'build' ) );
	wpCopy( $source . '/build', \$admin . '/build', array( 'home.php' ) );
}
require_once \$admin . '/spacepress-admin.php';
PHP;
$site = wpSite(
	'admin-home-fallback',
	array(
		'posts'     => true,
		'schema'    => array(
			'name'        => 'admin-home-fallback',
			'collections' => array(),
			'app'         => array(
				'hasPrebuilt' => false,
				'routes'      => array(
					array(
						'id'       => '/',
						'pattern'  => '/',
						'page'     => 'app/page.tsx',
						'guards'   => array(),
					),
				),
				'routeIndex'  => array( 'literal' => array( '/' => 0 ), 'dynamic' => array() ),
			),
		),
		'muPlugins' => array( 'admin' => $loader ),
	)
);
require_once ABSPATH . 'wp-admin/includes/admin.php';
wp_set_current_user( 1 );
$_GET['page']           = 'spacepress-admin';
$_GET['p']              = '/';
$_SERVER['REQUEST_URI'] = '/wp-admin/admin.php?page=spacepress-admin&p=%2F';
ob_start();
require SP_ADMIN_PLUGIN_DIR . 'lib/pages/admin.php';
$html         = (string) ob_get_clean();
$destinations = array_column( $sp_admin_menu, 'to' );
$bootstrap = spAdminBoot( $html );
eq(
	'a code-owned homepage hides Design and Reading menus',
	array_values( array_intersect( $destinations, array( '/design/styles', '/design/navigation', '/settings/reading' ) ) ),
	array()
);
eq( 'a code-owned homepage hides Reading settings', sp_admin_reading_relevant(), false );
check( 'the empty Pages list stays out of the sidebar', ! in_array( '/types/page', $destinations, true ) );
check( 'the installer post stays out of the menu', ! in_array( '/types/post/list', $destinations, true ) );
eq( 'the installer comment does not open Discussion', sp_admin_comments_relevant(), false );
eq( 'a React app cannot switch its internal theme', current_user_can( 'switch_themes' ), false );
$create_page = array( 'path' => '/types/page/new', 'label' => 'New Page' );
check( 'Home lets an editor create the first page', in_array( $create_page, $bootstrap['homeActions'], true ) );
$site->actAs( 'author' );
check( 'a post author cannot create pages from Home', ! in_array( '/types/page/new', array_column( sp_admin_home_data( $sp_admin_menu )['homeActions'], 'path' ), true ) );
// WordPress reads a signed-in viewer's saved preferences on every page, which builds their Home layout.
$lookups = static function ( callable $fn ): array {
	$seen  = array();
	$watch = static function ( string $sql ) use ( &$seen ): string {
		if ( str_contains( $sql, "post_type = 'post'" ) ) {
			$seen[] = $sql;
		}
		return $sql;
	};
	add_filter( 'query', $watch );
	$fn();
	remove_filter( 'query', $watch );
	return $seen;
};
$viewed = static fn () => get_user_meta( get_current_user_id(), $GLOBALS['wpdb']->get_blog_prefix() . 'persisted_preferences', true );
foreach ( array( 'subscriber', 'author' ) as $role ) {
	$site->actAs( $role );
	eq( "a page viewed by a signed-in $role does not look for posts", $lookups( $viewed ), array() );
}
wp_set_current_user( 1 );
wp_insert_post( array( 'post_type' => 'page', 'post_title' => 'Studio', 'post_status' => 'draft' ) );
$post_id = wp_insert_post( array( 'post_type' => 'post', 'post_title' => 'News', 'post_status' => 'publish' ) );
wp_insert_comment( array( 'comment_post_ID' => $post_id, 'comment_content' => 'Thanks!', 'comment_approved' => 0 ) );
eq( 'a pending comment needs moderation', sp_admin_comments_relevant(), true );
$sp_admin_menu_items = array();
sp_admin_register_menu_items();
$with_page = sp_admin_get_admin_menu_items();
check( 'an authored post adds Posts to the sidebar', in_array( '/types/post/list', array_column( $with_page, 'to' ), true ) );
check( 'saving a draft adds Pages to the sidebar', in_array( '/types/page', array_column( $with_page, 'to' ), true ) );
$menu = static function (): array {
	$GLOBALS['sp_admin_menu_items'] = array();
	sp_admin_register_menu_items();
	return array_column( sp_admin_get_admin_menu_items(), 'to' );
};
$ids  = static fn (): array => array_column( \SpacePress\Wp\Editing::describe()['destinations'], 'id' );
wp_trash_post( $post_id );
check( 'trashing the last authored post takes Posts away', ! in_array( '/types/post/list', $menu(), true ) && ! in_array( 'post', $ids(), true ), $ids() );
wp_untrash_post( $post_id );
check( 'restoring it brings Posts back', in_array( '/types/post/list', $menu(), true ) && in_array( 'post', $ids(), true ), $ids() );
$site->actAs( 'author' );
check( 'an author sees Posts too', in_array( 'post', $ids(), true ), $ids() );
$site->actAs( 'subscriber' );
check( 'a subscriber does not', ! in_array( 'post', $ids(), true ), $ids() );
wp_set_current_user( 1 );
wp_delete_post( $post_id, true );
check( 'deleting it takes Posts away again', ! in_array( '/types/post/list', $menu(), true ) && ! in_array( 'post', $ids(), true ), $ids() );
eq( 'Home still has a single page shortcut', array_count_values( array_column( sp_admin_home_data( $with_page )['homeActions'], 'path' ) )['/types/page/new'] ?? 0, 1 );
$doc  = new DOMDocument();
$doc->loadHTML( $html, LIBXML_NOERROR | LIBXML_NOWARNING | LIBXML_NONET );
$root = $doc->getElementById( 'spacepress-admin-app' );
check( 'the client receives an empty mount', $root && '' === trim( $root->textContent ) );
$boot = $doc->getElementById( 'spacepress-admin-prerequisites-js-after' );
check( 'the footer still starts the dashboard', $boot && str_contains( $boot->textContent, '@spacepress-admin/boot' ) && str_contains( $boot->textContent, 'spacepress-admin-dashboard' ) );
check( 'the fallback skips the server-only stylesheet', ! str_contains( $html, 'build/home.css' ) );
finish( 'admin_home_fallback' );
