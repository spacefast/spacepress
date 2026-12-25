<?php

declare(strict_types=1);

/*
 * Tests for Phase 2A 3-tier frontend runtime in PHP:
 * - Tier 2B (`SpacePress\Render\Ui`): zero-React SSR HTML + `@wordpress/interactivity` directives
 *   for Tabs, Disclosure, Modal, CopyButton, ThemeToggle.
 * - Tier 3 (`SpacePress\Islands::react`, `Islands::reactSsrKey`): RSC-style server-rendered
 *   `children` slots, build-time `renderToString` SSR splicing (`data-sp-ssr="1"`), canonical keys.
 * - Gutenberg `Blocks::render`: preserving serialized React island `save()` SSR HTML with zero Node.
 */

require __DIR__ . '/../../runtime/SpacePress/bootstrap.php';
require __DIR__ . '/harness.php';

use SpacePress\Content\Blocks;
use SpacePress\Html;
use SpacePress\Islands;
use SpacePress\JsArray;
use SpacePress\JsObject;
use SpacePress\Render\Ui;

// ------------------------------------------------------------------ Tier 2B: @spacepress/ui SSR

// Read the values a browser sees, including character references and both quote types.
function island_attribute( string $html, string $name ): array {
	$doc = new DOMDocument();
	$doc->loadHTML( '<!doctype html><meta charset="utf-8"><body>' . $html, LIBXML_NOERROR );
	$element = $doc->getElementsByTagName( 'body' )->item( 0 )->firstChild;
	return json_decode( $element->getAttribute( $name ), true, 512, JSON_THROW_ON_ERROR );
}

foreach ( array( 'data-wp-context', 'data-sp-props' ) as $attribute ) {
	$payload = array( 'text' => "It's \"ready\" &quot; <tag> & café", 'items' => array( 1, 2 ) );
	$json    = json_encode( $payload, JSON_THROW_ON_ERROR );
	$html    = Html::child( Html::element( 'div', array( $attribute => $json ) ) );
	eq( "$attribute preserves the complete JSON value", island_attribute( $html, $attribute ), $payload );
	check( "$attribute is smaller than fully escaped JSON", strlen( $html ) < strlen( '<div ' . $attribute . '="' . Html::escape( $json ) . '"></div>' ) );
}

Ui::reset();
check( 'Ui starts unused', ! Ui::used() );

$tabs = Html::child(
	Ui::tabs(
		array(
			'id'         => 'demo-tabs',
			'label'      => 'Demo Tabs',
			'defaultTab' => 'two',
			'items'      => new JsArray(
				array(
					new JsObject(
						array(
							'id'      => 'one',
							'label'   => 'Tab One',
							'content' => Html::element( 'p', array(), 'Panel One' ),
						)
					),
					new JsObject(
						array(
							'id'      => 'two',
							'label'   => 'Tab Two',
							'content' => Html::element( 'p', array(), 'Panel Two' ),
						)
					),
				)
			),
		)
	)
);
check( 'Tabs marks Ui used', Ui::used() );
check( 'Tabs sets interactivity namespace', str_contains( $tabs, 'data-wp-interactive="spacepress/ui"' ) );
eq( 'Tabs sets default active context', island_attribute( $tabs, 'data-wp-context' ), array( 'active' => 'two' ) );
check( 'Tabs marks active tab aria-selected=true', str_contains( $tabs, 'id="demo-tabs-tab-two" aria-controls="demo-tabs-panel-two" aria-selected="true" tabindex="0"' ) );
check( 'Tabs hides inactive panel on SSR', str_contains( $tabs, 'id="demo-tabs-panel-one" aria-labelledby="demo-tabs-tab-one" data-sp-tab-panel="one" data-wp-bind--hidden="state.isTabHidden" hidden=""' ) );
check( 'Tabs renders panel content SSR', str_contains( $tabs, '<p>Panel Two</p>' ) );

$disclosure = Html::child(
	Ui::disclosure(
		array(
			'id'          => 'faq-1',
			'summary'     => 'What is SpacePress?',
			'defaultOpen' => false,
			'children'    => Html::element( 'p', array(), 'TypeScript compiled to PHP.' ),
		)
	)
);
check( 'Disclosure sets trigger aria-expanded=false', str_contains( $disclosure, 'aria-expanded="false" aria-controls="faq-1-panel" data-wp-on--click="actions.toggleDisclosure"' ) );
check( 'Disclosure hides panel initially', str_contains( $disclosure, 'id="faq-1-panel" class="sp-disclosure-panel" data-wp-bind--hidden="state.disclosureHidden" hidden=""' ) );
check( 'Disclosure renders children SSR', str_contains( $disclosure, '<p>TypeScript compiled to PHP.</p>' ) );

$modal = Html::child(
	Ui::modal(
		array(
			'id'       => 'confirm-modal',
			'trigger'  => 'Delete',
			'title'    => 'Confirm delete',
			'children' => Html::element( 'p', array(), 'Cannot undo.' ),
		)
	)
);
check( 'Modal binds Escape listener on document', str_contains( $modal, 'data-wp-on-document--keydown="actions.onModalKeyDown"' ) );
check( 'Modal binds initModal and focusable dialog container', str_contains( $modal, 'data-wp-init="callbacks.initModal"' ) && str_contains( $modal, 'class="sp-modal-dialog" tabindex="-1"' ) );
check( 'Modal emits dialog role and aria-modal', str_contains( $modal, 'role="dialog" aria-modal="true"' ) );
check( 'Modal renders title and body SSR', str_contains( $modal, '<h2 id="confirm-modal-title" class="sp-modal-title">Confirm delete</h2>' ) && str_contains( $modal, '<p>Cannot undo.</p>' ) );

$copy = Html::child(
	Ui::copyButton(
		array(
			'id'          => 'copy-cmd',
			'text'        => 'npm i spacepress',
			'label'       => 'Copy cmd',
			'copiedLabel' => 'Copied!',
			'timeout'     => 1500,
		)
	)
);
check( 'CopyButton sets click action and label binding', str_contains( $copy, 'data-wp-on--click="actions.copy"' ) && str_contains( $copy, 'data-wp-text="state.copyLabel">Copy cmd</span>' ) );
check( 'CopyButton embeds text in context', str_contains( $copy, 'npm i spacepress' ) );

$theme = Html::child(
	Ui::themeToggle(
		array(
			'id'           => 'site-theme',
			'defaultTheme' => 'dark',
			'lightLabel'   => 'Light',
			'darkLabel'    => 'Dark',
		)
	)
);
check( 'ThemeToggle binds initTheme and toggleTheme', str_contains( $theme, 'data-wp-init="callbacks.initTheme"' ) && str_contains( $theme, 'data-wp-on--click="actions.toggleTheme"' ) );
check( 'ThemeToggle respects dark defaultTheme SSR', str_contains( $theme, 'data-theme="dark"' ) && str_contains( $theme, '>Dark</span>' ) );
check( 'ThemeToggle gives the theme once, in its name, not as a pressed state too', ! str_contains( $theme, 'aria-pressed' ), $theme );
check( 'ThemeToggle has the word it shows in its name', str_contains( $theme, 'aria-label="Dark: Toggle theme"' ) && str_contains( $theme, 'data-wp-bind--aria-label="state.themeName"' ), $theme );
check( 'ThemeToggle keeps a name that already has it', str_contains( Html::child( Ui::themeToggle( array( 'label' => 'Light theme' ) ) ), 'aria-label="Light theme"' ) );
foreach ( array( array( '', '' ), array( 'Light', ' ' ), array( 'Theme', ' Theme ' ) ) as [$light, $dark] ) {
	foreach ( array( 'light' => 'false', 'dark' => 'true' ) as $initial => $pressed ) {
		$same = Html::child( Ui::themeToggle( array( 'lightLabel' => $light, 'darkLabel' => $dark, 'defaultTheme' => $initial ) ) );
		check( "ThemeToggle keeps its name and is pressed when '$light' and '$dark' don't differ: $initial", str_contains( $same, 'aria-label="Toggle theme"' ) && str_contains( $same, 'aria-pressed="' . $pressed . '"' ) && ! str_contains( $same, 'bind--aria-label' ), $same );
	}
}
foreach ( array( 'light' => 'Light: Light / Dark', 'dark' => 'Dark: Light / Dark' ) as $initial => $name ) {
	$both = Html::child( Ui::themeToggle( array( 'label' => 'Light / Dark', 'defaultTheme' => $initial ) ) );
	check( "ThemeToggle says which theme is on when its label has both: $initial", str_contains( $both, 'aria-label="' . $name . '"' ), $both );
}

// ------------------------------------------------------------------ Tier 3: React 19 islands + SSR slots

Islands::reset();

// Canonical SSR key matches key-order independence and Rust's `loader::react_ssr_key`.
$k1 = Islands::reactSsrKey( array( 'z' => 1, 'a' => array( 'd' => true, 'b' => 'hi' ) ), false );
$k2 = Islands::reactSsrKey( array( 'a' => array( 'b' => 'hi', 'd' => true ), 'z' => 1 ), false );
$k3 = Islands::reactSsrKey( array( 'a' => array( 'b' => 'hi', 'd' => true ), 'z' => 1 ), true );
eq( 'reactSsrKey is invariant to key order', $k1, $k2 );
check( 'reactSsrKey distinguishes hasChildren', $k1 !== $k3 );
eq( 'reactSsrKey length is 16 hex chars', strlen( $k1 ), 16 );
// Exact cross-language vector: sha256('0:{"a":{"b":"hi","d":true},"z":1}')[0..16]
eq( 'reactSsrKey matches sha256 canonical vector', $k1, substr( hash( 'sha256', '0:{"a":{"b":"hi","d":true},"z":1}' ), 0, 16 ) );
// Nested empty JsObject encodes as `{}` (not `[]`) and empty JsArray encodes as `[]`, matching Rust and JS.
$k_nested = Islands::reactSsrKey(
	new JsObject(
		array(
			'meta'   => new JsObject( array() ),
			'tags'   => new JsArray( array() ),
			'offset' => -5,
			'start'  => 3,
		)
	),
	false
);
eq( 'reactSsrKey distinguishes nested empty object and array', $k_nested, substr( hash( 'sha256', '0:{"meta":{},"offset":-5,"start":3,"tags":[]}' ), 0, 16 ) );

// Without pre-rendered SSR HTML: emits RSC-style server-rendered children slot.
$dynamic_html = Html::child(
	Islands::react(
		'demo/Drawer',
		new JsObject(
			array(
				'title'    => 'Nav',
				'children' => Html::element( 'ul', array(), Html::element( 'li', array(), 'Server Item' ) ),
			)
		),
		'visible'
	)
);
check( 'Dynamic React island records namespace', in_array( 'demo/Drawer', Islands::usedReactIslands(), true ) );
check( 'Dynamic React island omits data-sp-ssr', ! str_contains( $dynamic_html, 'data-sp-ssr=' ) );
check( 'Dynamic React island preserves server children in sp-slot', str_contains( $dynamic_html, 'data-sp-has-children="1"' ) && str_contains( $dynamic_html, '<sp-slot style="display:contents"><ul><li>Server Item</li></ul></sp-slot>' ) );
check( 'Dynamic React island emits loading policy', str_contains( $dynamic_html, 'data-sp-loading="visible"' ) );
eq( 'Dynamic React island excludes children from data-sp-props', island_attribute( $dynamic_html, 'data-sp-props' ), array( 'title' => 'Nav' ) );

// With build-time renderToString SSR HTML: sets data-sp-ssr="1" and splices live PHP children into <sp-slot>.
$ssr_template = '<aside class="drawer"><h2>Nav</h2><sp-slot style="display:contents" data-sp-slot=""></sp-slot></aside>';
$ssr_html     = Html::child(
	Islands::react(
		'demo/Drawer',
		new JsObject(
			array(
				'title'    => 'Nav',
				'children' => Html::element( 'p', array(), 'Live DB row $100' ),
			)
		),
		null,
		$ssr_template
	)
);
check( 'SSR React island sets data-sp-ssr=1', str_contains( $ssr_html, 'data-sp-ssr="1"' ) );
check( 'SSR React island splices children with $ safely', str_contains( $ssr_html, '<aside class="drawer"><h2>Nav</h2><sp-slot style="display:contents"><p>Live DB row $100</p></sp-slot></aside>' ) );

// When SSR HTML omits `<sp-slot data-sp-slot>` (e.g. a closed modal/disclosure), fall back so children are never lost.
$closed_ssr = Html::child(
	Islands::react(
		'demo/Modal',
		new JsObject(
			array(
				'title'    => 'Closed',
				'children' => Html::element( 'p', array(), 'Must survive' ),
			)
		),
		null,
		'<div class="modal"><button type="button">Open</button></div>'
	)
);
check( 'SSR without slot placeholder omits data-sp-ssr', ! str_contains( $closed_ssr, 'data-sp-ssr=' ) );
check( 'SSR without slot placeholder preserves server children', str_contains( $closed_ssr, '<sp-slot style="display:contents"><p>Must survive</p></sp-slot>' ) );

// Scalar string children stay in JSON `data-sp-props` instead of being wrapped in `<sp-slot>`.
$scalar_children = Html::child(
	Islands::react(
		'demo/Label',
		new JsObject(
			array(
				'children' => 'hello',
			)
		)
	)
);
check( 'Scalar children omit data-sp-has-children and sp-slot', ! str_contains( $scalar_children, 'data-sp-has-children' ) && ! str_contains( $scalar_children, '<sp-slot' ) );
eq( 'Scalar children preserved in data-sp-props', island_attribute( $scalar_children, 'data-sp-props' ), array( 'children' => 'hello' ) );

// WordPress's router tells islands apart by `data-wp-key`: the author's `key`, and an `islandRouter`
// island's props too, so it starts again when either changes.
$plugin_property = new ReflectionProperty( \SpacePress\Wp\Runtime::class, 'plugin' );
$keyed_schema    = new \SpacePress\Schema( array( 'version' => 5, 'reactIslands' => array( 'demo/Fresh' => array( 'router' => true ) ) ) );
// Only its schema is read here. The constructor also registers the plugin with WordPress.
$keyed_plugin = ( new ReflectionClass( \SpacePress\Wp\Plugin::class ) )->newInstanceWithoutConstructor();
( new ReflectionProperty( $keyed_plugin, 'schema' ) )->setValue( $keyed_plugin, $keyed_schema );
$plugin_property->setValue( null, $keyed_plugin );
$router_key = static function ( string $namespace, int $n, ?string $key = null ): string {
	$props = new JsObject( array( 'n' => $n ) );
	$html  = Html::child( Islands::react( $namespace, null === $key ? $props : Islands::withKey( $props, $key ) ) );
	eq( "$namespace keeps its key out of the props", island_attribute( $html, 'data-sp-props' ), array( 'n' => $n ) );
	return preg_match( '/data-wp-key="([^"]+)"/', $html, $found ) === 1 ? $found[1] : '';
};
eq( 'An island with the same key keeps its element', $router_key( 'demo/Kept', 1, 'a' ), $router_key( 'demo/Kept', 2, 'a' ) );
check( 'An island with another key starts again', $router_key( 'demo/Kept', 1, 'a' ) !== $router_key( 'demo/Kept', 1, 'b' ) );
check( 'An islandRouter island with the same key and other props starts again', $router_key( 'demo/Fresh', 1, 'a' ) !== $router_key( 'demo/Fresh', 2, 'a' ) );
check( 'An islandRouter island with another key starts again', $router_key( 'demo/Fresh', 1, 'a' ) !== $router_key( 'demo/Fresh', 1, 'b' ) );
check( 'An islandRouter island without a key starts again with other props', $router_key( 'demo/Fresh', 1 ) !== $router_key( 'demo/Fresh', 2 ) );

// What the build drew for an imported app: HTML for these props anywhere, on one address, or on every address of a route.
$long     = '<p>' . str_repeat( 'long ', 300 ) . '</p>';
$dir      = sys_get_temp_dir() . '/sp-drawn-' . bin2hex( random_bytes( 6 ) );
$name     = substr( hash( 'sha256', $long ), 0, 16 );
$props    = new JsObject( array( 'n' => 1 ) );
$key      = Islands::reactSsrKey( array( 'n' => 1 ), false );
$drawings = array(
	'demo/Any'   => array( 'ssr' => array( $key => '<b>any</b>' ) ),
	'demo/Long'  => array( 'ssr' => array( $key => 'file:' . $name ) ),
	'demo/Lost'  => array( 'ssr' => array( $key => 'file:0123456789abcdef' ) ),
	'demo/Clock' => array( 'ssr' => array( $key => '<b>12:00</b>' ), 'redraw' => array( $key ) ),
	'demo/Menu'  => array(
		'ssr'    => array(
			$key . '@/a/one'   => '<b>one</b>',
			$key . '@/a/:slug' => '<a href="/a/%%sp-param:slug%%">%%sp-param:slug%%</a>',
			$key . '@*'        => '<i title="%%sp-path%%"></i>',
		),
		'redraw' => array( $key . '@/a/:slug' ),
	),
	'demo/Query' => array( 'ssr' => array( $key => '<b>no query</b>' ), 'query' => array( $key ) ),
	'demo/Data'  => array(
		'ssr'    => array( Islands::reactSsrKey( array( 'json' => new JsObject( array( 'a' => 1, 'count' => "\0sp-unknown" ) ) ), false ) => '<b>all but the count</b>' ),
		'live'   => array( array( 'count' ) ),
	),
);
mkdir( $dir . '/sp/app/drawn', 0777, true );
file_put_contents( $dir . '/sp/app/drawn/' . $name . '.php', '<?php return ' . var_export( $long, true ) . ';' );
$drawn_plugin = ( new ReflectionClass( \SpacePress\Wp\Plugin::class ) )->newInstanceWithoutConstructor();
( new ReflectionProperty( $drawn_plugin, 'schema' ) )->setValue( $drawn_plugin, new \SpacePress\Schema( array( 'version' => 5, 'reactIslands' => $drawings ) ) );
( new ReflectionProperty( $drawn_plugin, 'dir' ) )->setValue( $drawn_plugin, $dir );
$plugin_property->setValue( null, $drawn_plugin );
$here  = new ReflectionProperty( \SpacePress\Wp\AppRouter::class, 'here' );
$shown = static function ( string $island, ?array $at = null ) use ( $props, $here ): string {
	$here->setValue( null, array( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), $at ?? array( null, '*', array() ) ) );
	return Html::child( Islands::react( $island, $props ) );
};
check( 'a drawing for its props is used on any page', str_contains( $shown( 'demo/Any' ), 'data-sp-ssr="1"' ) && str_contains( $shown( 'demo/Any' ), '<b>any</b>' ) );
check( 'a long drawing comes from its file', str_contains( $shown( 'demo/Long' ), $long ) );
check( 'a drawing whose file is gone is left to the browser', ! str_contains( $shown( 'demo/Lost' ), 'data-sp-ssr' ) && ! str_contains( $shown( 'demo/Lost' ), 'file:' ) );
check( 'a drawing that changes with time is drawn again', str_contains( $shown( 'demo/Clock' ), 'data-sp-redraw="1"' ) && ! str_contains( $shown( 'demo/Any' ), 'redraw' ) );
check( 'the address picks its own drawing', str_contains( $shown( 'demo/Menu', array( '/a/one', '/a/:slug', array( 'slug' => 'one' ) ) ), '<b>one</b>' ) );
$other = $shown( 'demo/Menu', array( '/a/two-2', '/a/:slug', array( 'slug' => 'two-2' ) ) );
check( 'another address of the route fills its own part in', str_contains( $other, '<a href="/a/two-2">two-2</a>' ) && str_contains( $other, 'data-sp-redraw="1"' ), $other );
check( 'an address no page has gets the one for those', str_contains( $shown( 'demo/Menu', array( '/gone', '*', array() ) ), '<i title="/gone">' ) );
foreach ( array( '/a/javascript:alert(1)', '/a/"onload="x', '/a/<b>', "/a/x\n", '/a/é' ) as $odd ) {
	check( 'a part that could mean something in HTML or a link is never filled in: ' . json_encode( $odd ), ! str_contains( $shown( 'demo/Menu', array( $odd, '/a/:slug', array( 'slug' => substr( $odd, 3 ) ) ) ), 'data-sp-ssr' ) );
}
check( 'without an address, a drawing that needs one isn\'t used', ! str_contains( $shown( 'demo/Menu' ), 'data-sp-ssr' ) );
$data = static fn ( string $json, string $island = 'demo/Data' ): string => Html::child( Islands::react( $island, new JsObject( array( 'json' => $json ) ) ) );
$here->setValue( null, array( (string) ( $_SERVER['REQUEST_URI'] ?? '/' ), array( null, '*', array() ) ) );
foreach ( array( '{"a":1,"count":5}', '{"count":{"n":1},"a":1}', '{"a":1}' ) as $json ) {
	check( "what doesn't depend on live data shows whatever that is: $json", str_contains( $data( $json ), '<b>all but the count</b>' ) );
}
foreach ( array( '{"a":2,"count":5}', '{"a":1,"count":5,"b":1}', '{"count":5}', '[1]', 'x' ) as $json ) {
	check( "another fixed value gets no drawing: $json", ! str_contains( $data( $json ), 'data-sp-ssr' ) );
}
$asked                  = $_SERVER['REQUEST_URI'] ?? null;
$_SERVER['REQUEST_URI'] = '/?tab=2';
check( 'a drawing made without a query isn\'t used for an address with one', ! str_contains( $shown( 'demo/Query' ), 'data-sp-ssr' ) );
$_SERVER['REQUEST_URI'] = '/';
check( 'and is without one', str_contains( $shown( 'demo/Query' ), '<b>no query</b>' ) );
$_SERVER['REQUEST_URI'] = $asked;
$here->setValue( null, array( '/a/one', array( '/a/one', '/a/:slug', array( 'slug' => 'one' ) ) ) );
$asked                  = $_SERVER['REQUEST_URI'] ?? null;
$_SERVER['REQUEST_URI'] = '/b';
check( 'another address in the same request never gets the last one\'s drawing', ! str_contains( Html::child( Islands::react( 'demo/Menu', $props ) ), '<b>one</b>' ) );
$_SERVER['REQUEST_URI'] = $asked;
$here->setValue( null, null );
unlink( $dir . '/sp/app/drawn/' . $name . '.php' );
$plugin_property->setValue( null, null );

// Gutenberg block render preserves Gutenberg save() SSR HTML directly with zero Node,
// and does NOT mistake a child React island inside `$content` for the parent's own saved wrapper.
Islands::reset();
$saved_block  = '<div class="wp-block-demo-card" data-sp-react-island="demo/PricingCard" data-sp-props="{&quot;plan&quot;:&quot;Pro&quot;}" data-sp-ssr="1"><section class="pricing">Pro</section></div>';
$render_block = ( new ReflectionMethod( Blocks::class, 'render' ) )->invoke(
	null,
	array(
		'tag'         => 'PricingCard',
		'component'   => 'components/PricingCard.tsx#PricingCard',
		'reactIsland' => 'demo/PricingCard',
		'attributes'  => array( 'plan' => array( 'type' => 'string' ) ),
		'fields'      => array(),
		'children'    => false,
	),
	array( 'plan' => 'Pro' ),
	$saved_block
);
eq( 'Gutenberg React block preserves saved SSR HTML verbatim', $render_block, $saved_block );
check( 'Gutenberg React block marks island for frontend hydrateRoot', in_array( 'demo/PricingCard', Islands::usedReactIslands(), true ) );

$child_island_content = '<div data-sp-react-island="demo/ChildBadge" data-sp-props="{}"></div>';
$is_saved             = ( new ReflectionMethod( Blocks::class, 'is_saved_react_island' ) );
check( 'is_saved_react_island matches exact parent namespace', $is_saved->invoke( null, $saved_block, 'demo/PricingCard' ) );
check( 'is_saved_react_island rejects child island content for parent block', ! $is_saved->invoke( null, $child_island_content, 'demo/ParentWrapper' ) );

finish( 'three-tier frontend' );
