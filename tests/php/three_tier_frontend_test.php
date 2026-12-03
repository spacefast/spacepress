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
check( 'Tabs sets default active context', str_contains( $tabs, 'data-wp-context="{&quot;active&quot;:&quot;two&quot;}"' ) );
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
check( 'ThemeToggle respects dark defaultTheme SSR', str_contains( $theme, 'aria-pressed="true" data-theme="dark"' ) && str_contains( $theme, '>Dark</span>' ) );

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
check( 'Dynamic React island excludes children from data-sp-props', str_contains( $dynamic_html, 'data-sp-props="{&quot;title&quot;:&quot;Nav&quot;}"' ) );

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
check( 'Scalar children preserved in data-sp-props', str_contains( $scalar_children, 'data-sp-props="{&quot;children&quot;:&quot;hello&quot;}"' ) );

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
