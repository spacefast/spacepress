<?php

declare(strict_types=1);

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$admin = var_export( dirname( __DIR__, 2 ) . '/runtime/admin/spacepress-admin.php', true );
$site  = wpSite(
	'admin-home',
	array(
		'base'      => '/blog',
		'schema'    => array(
			'name'        => 'admin-home',
			'collections' => array(
				'events' => array(
					'primaryKey' => 'id',
					'label'      => 'Events',
					'columns'    => array( 'id' => array( 'type' => 'integer', 'autoIncrement' => true ) ),
					'ui'         => array( 'singularLabel' => 'Appointment' ),
					'access'     => array( 'read' => array( 'role' => 'anyone' ), 'create' => array( 'role' => 'author' ) ),
				),
			),
		),
		'muPlugins' => array( 'admin' => "<?php require_once $admin;" ),
	)
);
require_once ABSPATH . 'wp-admin/includes/admin.php';

wp_set_current_user( 1 );
$own   = wp_insert_post(
	array(
		'post_author' => $site->userId( 'author' ),
		'post_title'  => 'Writing & editing',
		'post_status' => 'draft',
	)
);
$other = wp_insert_post(
	array(
		'post_title'  => 'Private draft',
		'post_status' => 'draft',
	)
);

sp_admin_register_screen( 'review', array( 'view' => array( 'ability' => 'admin-home/review' ) ) );
sp_admin_register_screen( 'hidden', array( 'menu' => false, 'view' => array( 'ability' => 'admin-home/hidden' ) ) );
$views = array(
	array( 'to' => '/screens/review', 'label' => 'Review' ),
	array( 'to' => '/screens/hidden', 'label' => 'Hidden' ),
	array( 'to' => '/screens/unknown', 'label' => 'Unknown' ),
);
eq( 'Data offers only registered, visible app views', sp_admin_home_data( $views )['homeItems'], array(
	array( 'path' => '/screens/review', 'label' => 'Review', 'section' => 'data' ),
) );
$posts = array( array( 'to' => '/types/post', 'label' => 'Posts' ) );
$empty = array( 'homeItems' => array(), 'homeActions' => array() );
eq( 'removing the posts menu also removes native post actions and recent titles', sp_admin_home_data( array() ), $empty );
$site->actAs( 'subscriber' );
eq( 'a reader cannot discover a restricted view through Home', sp_admin_home_data( $views ), $empty );
eq( 'a reader has no post links', sp_admin_home_data( $posts ), $empty );
$events = array( array( 'to' => '/collections/events', 'label' => 'Events' ) );
eq( 'read-only access offers no creation', sp_admin_home_data( $events )['homeActions'], array() );
ob_start();
sp_admin_render_home( $empty, array() );
$reader = (string) ob_get_clean();
check( 'a reader sees an empty state without the new post action', str_contains( $reader, 'no tools' ) && ! str_contains( $reader, '<a ' ) );
$site->actAs( 'author' );
$author = sp_admin_home_data( $posts );
eq( 'an author only sees editable recent posts', array_column( $author['homeItems'], 'path' ), array( '/types/post', "/types/post/edit/$own" ) );
eq( 'an author can write a new post', $author['homeActions'], array( array( 'path' => '/types/post/new', 'label' => 'New Post' ) ) );
$calendar = sp_admin_home_data( $events );
eq( 'a collection works without native posts', $calendar['homeActions'], array( array( 'path' => '/collections/events/-/new', 'label' => 'New Appointment' ) ) );
ob_start();
sp_admin_render_home( $calendar, array( 'return_path' => '/calendar' ) );
$single = (string) ob_get_clean();
check( 'a single create link preserves the standalone return path', str_contains( $single, esc_url( sp_admin_url( '/collections/events/-/new?return=%2Fcalendar' ) ) ) && str_contains( $single, 'New Appointment' ) );
add_filter( 'gettext_spacepress-admin', static fn( $translated, $text ) => 'Data' === $text ? 'Arts & Crafts' : $translated, 10, 2 );

wp_set_current_user( 1 );
$front = wp_insert_post( array( 'post_type' => 'page', 'post_title' => 'Home', 'post_status' => 'publish' ) );
update_option( 'show_on_front', 'page' );
update_option( 'page_on_front', $front );
$pages = array( array( 'to' => '/types/page', 'label' => 'Pages' ) );
eq( 'removing Pages removes its canvas launch', sp_admin_home_data( array() ), $empty );
eq( 'the authorized homepage launches its editor before the native Pages list', sp_admin_home_data( $pages )['homeItems'], array(
	array( 'path' => "/types/page/edit/$front", 'label' => 'Open Space Canvas', 'section' => 'pages' ),
	array( 'path' => '/types/page', 'label' => 'Pages', 'section' => 'pages' ),
) );
$commerce = array(
	array( 'to' => '/types/product/list', 'label' => 'Products' ),
	array( 'to' => '/types/shop_order', 'label' => 'Orders' ),
);
foreach ( array( 'product', 'shop_order' ) as $type ) {
	register_post_type( $type, array( 'show_ui' => true, 'show_in_rest' => true, 'capabilities' => array( 'edit_posts' => 'manage_options' ) ) );
}
eq( 'Data uses the final commerce paths and offers no native commerce creation', sp_admin_home_data( $commerce ), array(
	'homeItems'   => array(
		array( 'path' => '/types/product/list', 'label' => 'Products', 'section' => 'data' ),
		array( 'path' => '/types/shop_order', 'label' => 'Orders', 'section' => 'data' ),
	),
	'homeActions' => array(),
) );
eq( 'a filtered order link stays absent', array_column( sp_admin_home_data( array( $commerce[0] ) )['homeItems'], 'path' ), array( '/types/product/list' ) );
$site->actAs( 'author' );
eq( 'an author cannot open commerce or the homepage even with stale menu entries', sp_admin_home_data( array_merge( $commerce, $pages ) ), $empty );
wp_set_current_user( 1 );
add_menu_page( 'Jetpack', 'Jetpack', 'read', 'jetpack' );
$_GET['page']           = 'spacepress-admin';
$_GET['p']              = '/';
$_SERVER['REQUEST_URI'] = '/blog/wp-admin/admin.php?page=spacepress-admin&p=%2F';
ob_start();
require dirname( __DIR__, 2 ) . '/runtime/admin/lib/pages/admin.php';
$html = (string) ob_get_clean();
$doc  = new DOMDocument();
$doc->loadHTML( $html, LIBXML_NOERROR | LIBXML_NOWARNING | LIBXML_NONET );
check( 'a self-hosted site keeps its plugin menu', in_array( 'Jetpack', array_column( $sp_admin_menu, 'label' ), true ) );
$root = $doc->getElementById( 'spacepress-admin-app' );
check( 'the app root contains one server-rendered heading before scripts run', 1 === $root->getElementsByTagName( 'h1' )->length && 'SpacePress' === $root->getElementsByTagName( 'h1' )[0]->textContent );
$links = array();
foreach ( $root->getElementsByTagName( 'a' ) as $link ) {
	$links[ $link->getAttribute( 'href' ) ] = trim( $link->textContent );
}
foreach ( array(
	'/types/post/new'       => 'New Post',
	"/types/post/edit/$own" => 'Writing & editing',
	"/types/post/edit/$other" => 'Private draft',
	'/settings/reading'     => 'Reading',
) as $path => $label ) {
	eq( "the server renders $path under the standalone mount", $links[ sp_admin_url( $path ) ] ?? null, $label );
}
check( 'the server includes home styles before the client script runs', str_contains( $html, 'build/home.css' ) );
$boot = spAdminBoot( $html );
$sections = array_column( $boot['homeItems'], 'section', 'path' );
eq( 'native Posts and collections share Data', array( $sections['/types/post/list'], $sections['/collections/events'] ), array( 'data', 'data' ) );
eq( 'the native homepage is visible in Space Pages', $sections[ "/types/page/edit/$front" ], 'pages' );
eq( 'the client receives translated headings', $boot['homeLabels']['data'], 'Arts & Crafts' );
check( 'the server escapes translated headings and landmarks', str_contains( $html, 'aria-label="Arts &amp; Crafts"' ) && str_contains( $html, 'Arts &amp; Crafts</h2>' ) );
check( 'the server renders the custom create destination', in_array( 'New Appointment', $links, true ) );
eq( 'the standalone client uses the server heading', $boot['homeTitle'], $root->getElementsByTagName( 'h1' )[0]->textContent );
eq( 'the standalone landmark uses the same name', $root->getElementsByTagName( 'nav' )[0]->getAttribute( 'aria-label' ), $boot['homeTitle'] );
eq( 'the standalone document keeps the admin title', $doc->getElementsByTagName( 'title' )[0]->textContent, 'SpacePress Admin' );
$design = array_filter( $sp_admin_menu, static fn( $item ) => 'design' === ( $item['parent'] ?? null ) || 'design' === ( $item['id'] ?? null ) );
eq( 'the sidebar has no Design theme menus', array_values( $design ), array() );
$settings_labels = array_column(
	array_filter( $sp_admin_menu, static fn( $item ) => 'settings' === ( $item['parent'] ?? null ) ),
	'label'
);
check( 'classic clutter (Permalinks, Writing, Privacy, Tools) stays hidden outside developer mode', ! in_array( 'Permalinks', $settings_labels, true ) && ! in_array( 'Writing', $settings_labels, true ) && ! in_array( 'Privacy', $settings_labels, true ) );
$client_links = array();
foreach ( array_merge( $boot['homeItems'], $boot['homeActions'] ) as $item ) {
	$client_links[ sp_admin_url( $item['path'] ) ] = $item['label'];
}
ksort( $links );
ksort( $client_links );
eq( 'all server-rendered shortcuts match the interactive admin', $links, $client_links );

finish( 'admin_home' );
