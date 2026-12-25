<?php

declare(strict_types=1);

/*
 * Component blocks without WordPress (runtime/SpacePress/Content/Blocks.php): a Markdown tag's
 * attributes, lists and objects as JSON included; the check of a value against a prop's schema; a
 * stored list or object as the JavaScript value the component reads; and the marks the editor's
 * preview carries, whose spelling runtime/SpacePress/Content/client/inline.js reads
 * (tests/content-blocks/inline.test.mjs checks the same vector).
 */

require __DIR__ . '/../../runtime/SpacePress/bootstrap.php';
require __DIR__ . '/harness.php';

use SpacePress\Content\Blocks;
use SpacePress\Content\Code;
use SpacePress\JsArray;
use SpacePress\JsObject;

$call = static fn ( string $method, mixed ...$args ): mixed => ( new ReflectionMethod( Blocks::class, $method ) )->invoke( null, ...$args );
$tag  = static function ( string $line ) use ( $call ): mixed {
	$open = $call( 'open_tag', $line );
	return null === $open ? null : $open->getArrayCopy();
};

eq( 'a tag with text, a switch, a number and a boolean', $tag( '<Badge label="New &amp; hot" live count={3} wide={false} />' ), array( 'Badge', array( 'label' => 'New & hot', 'live' => true, 'count' => 3, 'wide' => false ), true ) );
eq( 'an opening tag', $tag( '<Callout type="warning">' ), array( 'Callout', array( 'type' => 'warning' ), false ) );
eq(
	'a list of objects as JSON, with braces and quotes inside its strings',
	$tag( '<Pricing heading="Plans" tiers={[{"name":"Pro {beta}","price":9,"features":["a \\"b\\" }"]}]} />' ),
	array(
		'Pricing',
		array(
			'heading' => 'Plans',
			'tiers'   => array(
				array(
					'name'     => 'Pro {beta}',
					'price'    => 9,
					'features' => array( 'a "b" }' ),
				),
			),
		),
		true,
	)
);
eq( 'an object as JSON', $tag( '<Hero cta={{"label":"Go","href":"/start"}}>' ), array( 'Hero', array( 'cta' => array( 'label' => 'Go', 'href' => '/start' ) ), false ) );
eq( 'not a tag: text after it', $tag( '<Callout type="note"> and more' ), null );
eq( 'not a tag: an unclosed expression', $tag( '<Pricing tiers={[{"name":"Pro"}] />' ), null );
eq( 'not a tag: lowercase', $tag( '<div class="x">' ), null );
try {
	$tag( '<Badge count={two} />' );
	check( 'an expression that is no value is refused', false );
} catch ( \SpacePress\HttpError $e ) {
	eq( 'an expression that is no value is refused', $e->getMessage(), 'count={two} isn\'t a value a block holds: use "text", {true}, {false}, a number, or a list or object as JSON' );
}

$tiers = array(
	'type'  => 'array',
	'items' => array(
		'type'       => 'object',
		'properties' => array(
			'name'     => array( 'type' => 'string' ),
			'price'    => array( 'type' => 'number' ),
			'features' => array(
				'type'  => 'array',
				'items' => array( 'type' => 'string' ),
			),
		),
	),
);
eq( 'a list that fits', $call( 'fits', array( array( 'name' => 'Pro', 'price' => 9, 'features' => array( 'a' ) ), array( 'name' => 'Free' ) ), $tiers ), true );
eq( 'an empty list fits', $call( 'fits', array(), $tiers ), true );
eq( 'an item with a field the prop has not', $call( 'fits', array( array( 'colour' => 'red' ) ), $tiers ), false );
eq( 'an item with a wrong type', $call( 'fits', array( array( 'price' => '9' ) ), $tiers ), false );
eq( 'an object where a list goes', $call( 'fits', array( 'name' => 'Pro' ), $tiers ), false );
eq(
	'a choice',
	array(
		$call(
			'fits',
			'note',
			array(
				'type' => 'string',
				'enum' => array( 'note', 'warning' ),
			)
		),
		$call(
			'fits',
			'tip',
			array(
				'type' => 'string',
				'enum' => array( 'note', 'warning' ),
			)
		),
	),
	array( true, false )
);
eq( 'what a list takes', $call( 'takes', $tiers ), 'a list of an object with name, price, features' );

$js = $call( 'js', array( array( 'name' => 'Pro', 'features' => array( 'a', 'b' ) ) ), $tiers );
check( 'a stored list is a JavaScript array of objects', $js instanceof JsArray && $js->a[0] instanceof JsObject && $js->a[0]->p['features'] instanceof JsArray && array( 'a', 'b' ) === $js->a[0]->p['features']->a, $js );
$object = $call(
	'js',
	array(),
	array(
		'type'       => 'object',
		'properties' => array(),
	)
);
check( 'an empty stored object is an object', $object instanceof JsObject );

// The shared vector: `title` → U+2063, two bits per byte in U+200B/U+200C/U+200D/U+2060, U+2062, the
// text, U+2064; a URL is followed by its mark.
$fields = array(
	'kind'   => 'object',
	'fields' => array(),
);
eq( 'a text prop is wrapped in its mark', bin2hex( $call( 'mark', 'Hi', array( 'kind' => 'text' ), 't' ) ), bin2hex( "\u{2063}\u{200C}\u{2060}\u{200C}\u{200B}\u{2062}Hi\u{2064}" ) );
eq( 'a URL is followed by its mark', bin2hex( $call( 'mark', '/a', array( 'kind' => 'url' ), 't' ) ), bin2hex( "/a\u{2063}\u{200C}\u{2060}\u{200C}\u{200B}\u{2064}" ) );
eq( 'a number, a choice and an empty text are not marked', array( $call( 'mark', 3, array( 'kind' => 'number' ), 'n' ), $call( 'mark', 'a', array( 'kind' => 'choice' ), 'c' ), $call( 'mark', '', array( 'kind' => 'text' ), 'e' ) ), array( 3, 'a', '' ) );
$marked = $call(
	'mark',
	array(
		array(
			'name'     => 'Pro',
			'price'    => 9,
			'features' => array( 'Fast' ),
		),
	),
	array(
		'kind' => 'list',
		'item' => array(
			'kind'   => 'object',
			'fields' => array(
				'name'     => array( 'kind' => 'text' ),
				'price'    => array( 'kind' => 'number' ),
				'features' => array(
					'kind' => 'list',
					'item' => array( 'kind' => 'text' ),
				),
			),
		),
	),
	'tiers'
);
$path = static function ( string $marked ): string {
	preg_match( "/\u{2063}([\u{200B}\u{200C}\u{200D}\u{2060}]*)/u", $marked, $m );
	$digits = array_map( static fn ( string $c ): int => array_search( $c, array( "\u{200B}", "\u{200C}", "\u{200D}", "\u{2060}" ), true ), mb_str_split( $m[1] ) );
	$out    = '';
	foreach ( array_chunk( $digits, 4 ) as $byte ) {
		$out .= chr( ( $byte[0] << 6 ) | ( $byte[1] << 4 ) | ( $byte[2] << 2 ) | $byte[3] );
	}
	return $out;
};
eq( 'each item field is marked with its path', array( $path( $marked[0]['name'] ), $marked[0]['price'], $path( $marked[0]['features'][0] ) ), array( 'tiers.0.name', 9, 'tiers.0.features.0' ) );

eq( 'a non-ASCII path is marked as its UTF-8 bytes, as inline.js decodes them', $path( $call( 'mark', 'x', array( 'kind' => 'text' ), 'başlık' ) ), 'başlık' );

// An object's `required` fields (Rust content_blocks: the members that aren't optional) must be there.
$tier = array(
	'type'       => 'object',
	'properties' => array(
		'name'  => array( 'type' => 'string' ),
		'price' => array( 'type' => 'number' ),
		'plan'  => array( 'type' => 'string' ),
	),
	'required'   => array( 'name', 'price' ),
);
eq( 'an object with its required fields fits', $call( 'fits', array( 'name' => 'Pro', 'price' => 9 ), $tier ), true );
eq( 'cleared required fields keep their empty values and fit', $call( 'fits', array( 'name' => '', 'price' => 0 ), $tier ), true );
eq( 'an object missing a required field does not fit', $call( 'fits', array( 'name' => 'Pro' ), $tier ), false );
eq( 'nor one whose required field is null', $call( 'fits', array( 'name' => 'Pro', 'price' => null ), $tier ), false );
eq( 'a list item missing a required field does not fit', $call( 'fits', array( array( 'name' => 'Pro' ) ), array( 'type' => 'array', 'items' => $tier ) ), false );
eq( 'what the object takes names its required fields', $call( 'takes', $tier ), 'an object with name, price, plan (name, price required)' );

// The editor and live region updates can introduce a block that was absent at first render.
$font      = array( 'file' => 'font.woff2', 'type' => 'font/woff2' );
$card      = array(
	'component'   => 'components/Card.tsx#Card',
	'reactIsland' => 'demo/Card',
	'styles'      => array( 'shared.css', 'card.css' ),
	'preloads'    => array( $font ),
);
$badge     = array(
	'component'   => 'components/Badge.tsx#Badge',
	'reactIsland' => 'demo/Badge',
	'styles'      => array( 'shared.css', 'badge.css' ),
	'preloads'    => array( $font ),
);
$available = array( 'demo/card' => $card, 'demo/badge' => $badge );
$render    = static fn ( array $spec ) => $call( 'render', $spec, array(), '<div data-sp-react-island="' . $spec['reactIsland'] . '"></div>' );

Blocks::begin_style_capture();
$render( $card );
$render( $card );
eq( 'ordinary pages use only rendered block styles and fonts', Blocks::end_style_capture( $available ), array( array( 'shared.css', 'card.css' ), array( $font ) ) );
Blocks::begin_style_capture();
$render( $card );
Blocks::begin_style_capture();
$render( $badge );
eq( 'a nested render collects its own styles', Blocks::end_style_capture( $available ), array( array( 'shared.css', 'badge.css' ), array( $font ) ) );
$all_styles = array( 'shared.css', 'card.css', 'badge.css' );
eq( 'a containing render includes nested blocks and deduplicates dependencies', Blocks::end_style_capture( $available ), array( $all_styles, array( $font ) ) );
Blocks::begin_style_capture();
eq( 'a page without blocks starts empty', Blocks::end_style_capture( $available ), array( array(), array() ) );
Blocks::begin_style_capture();
\SpacePress\Render\Live::region( 'feed', static fn () => '' );
eq( 'an empty live region can receive either block without preloading unused fonts', Blocks::end_style_capture( $available ), array( $all_styles, array() ) );

// Simulate a persistent WordPress object cache and per-request esc_html filters.
$code_cache      = array();
$escape_prefix   = '';
$enqueued_styles = array();
function esc_html( string $text ): string {
	global $escape_prefix;
	return $escape_prefix . htmlspecialchars( $text, ENT_QUOTES | ENT_HTML5, 'UTF-8' );
}
function esc_attr( string $text ): string {
	return htmlspecialchars( $text, ENT_QUOTES | ENT_HTML5, 'UTF-8' );
}
function wp_register_style( string $handle, string $url ): void {}
function wp_enqueue_style( string $handle ): void {
	global $enqueued_styles;
	$enqueued_styles[] = $handle;
}
function plugins_url( string $path ): string {
	return 'http://example.test/' . ltrim( $path, '/' );
}
function wp_cache_get( string $key, string $group = '' ): mixed {
	global $code_cache;
	return $code_cache[ $group ][ $key ]['value'] ?? false;
}
function wp_cache_set( string $key, mixed $data, string $group = '', int $expire = 0 ): bool {
	global $code_cache;
	$code_cache[ $group ][ $key ] = array( 'value' => $data, 'ttl' => $expire );
	return true;
}

$raw_block = '<pre class="wp-block-code"><code>const answer = 42;</code></pre>';
$block     = array( 'attrs' => array( 'className' => 'language-ts' ) );
$skipped   = Code::without_highlight( static fn (): string => Code::render( $raw_block, $block ) );
eq( 'heading scans leave code untouched without CSS or cache writes', array( $skipped, $enqueued_styles, $code_cache ), array( $raw_block, array(), array() ) );
$highlighted = Code::render( $raw_block, $block );
check( 'normal render highlights tokens and enqueues styles', str_contains( $highlighted, 'hljs-' ) && array( 'spacepress-code' ) === $enqueued_styles );
Code::render( str_replace( 'answer', 'privateValue', $raw_block ), $block );
eq( 'rendering alone keeps highlighted code request-local', $code_cache, array() );
Code::cache_public_blocks( $highlighted );
eq( 'only the code in the final public response is shared', count( $code_cache['spacepress_code'] ), 1 );
$key = array_key_first( $code_cache['spacepress_code'] );
check( 'the public code is cached without the discarded render', str_contains( $code_cache['spacepress_code'][ $key ]['value'], 'answer' ) && ! str_contains( $code_cache['spacepress_code'][ $key ]['value'], 'privateValue' ) );
check( 'highlighted HTML has an expiry', $code_cache['spacepress_code'][ $key ]['ttl'] > 0 );

$cache_prop = new ReflectionProperty( Code::class, 'cache' );
$cache_prop->setValue( null, array() );
$code_cache['spacepress_code'][ $key ]['value'] = 'cached tokens';
check( 'the next request uses the cached highlighted HTML', str_contains( Code::render( $raw_block, $block ), 'cached tokens' ) );

$marked = Code::render( $raw_block, array( 'attrs' => $block['attrs'] + array( 'highlight' => '1' ) ) );
check( 'different line marks never reuse the unmarked rendering', str_contains( $marked, 'spacepress-code-marked' ) );
$unknown = array( 'attrs' => array( 'className' => 'language-unknown-example' ) );
foreach ( array( 'first-', 'second-' ) as $escape_prefix ) {
	$html = Code::render( '<pre><code>&lt;example&gt;</code></pre>', $unknown );
	check( 'unknown language escapes in the current request', str_contains( $html, $escape_prefix . '&lt;example&gt;' ) );
}
Code::cache_public_blocks( $html );
eq( 'escaped fallbacks never enter the shared cache', array_keys( $code_cache['spacepress_code'] ), array( $key ) );

// Document query extractors (Code::parse, Document::extractAccordion/Quote/Table/Footnotes/walk_blocks, Blocks::extractProps).
use SpacePress\Content\Document;

eq(
	'Code::parse extracts code, language, title, highlight and group',
	Code::parse(
		array(
			'blockName' => 'core/code',
			'attrs'     => array(
				'className' => 'language-TS',
				'title'     => 'app.ts',
				'highlight' => '1,3-4',
				'group'     => 'setup',
			),
			'innerHTML' => '<pre class="wp-block-code"><code>const a = 1 &lt; 2;<br />const b = &quot;ok&quot;;</code></pre>',
		)
	),
	array(
		'code'      => "const a = 1 < 2;\nconst b = \"ok\";",
		'language'  => 'ts',
		'title'     => 'app.ts',
		'highlight' => '1,3-4',
		'group'     => 'setup',
	)
);

eq(
	'Code::parse is non-greedy across multiple code elements and reads attrs.language',
	Code::parse(
		array(
			'blockName' => 'core/code',
			'attrs'     => array( 'language' => 'Rust' ),
			'innerHTML' => '<pre><code>fn a() {}</code></pre><figcaption>See <code>fn b()</code></figcaption>',
		)
	),
	array(
		'code'     => 'fn a() {}',
		'language' => 'rust',
	)
);
check(
	'Code::render uses attrs.language consistently with Code::parse',
	str_contains( Code::render( '<pre class="wp-block-code"><code>let x = 1;</code></pre>', array( 'attrs' => array( 'language' => 'rs' ) ) ), 'language-rs' )
);

eq(
	'Document::extractAccordion parses heading toggle-title without icon and panel inner blocks',
	Document::extractAccordion(
		array(
			'blockName'   => 'core/accordion',
			'innerBlocks' => array(
				array(
					'blockName'   => 'core/accordion-item',
					'attrs'       => array(),
					'innerBlocks' => array(
						array(
							'blockName' => 'core/accordion-heading',
							'attrs'     => array(),
							'innerHTML' => '<h3 class="wp-block-accordion-heading"><button class="wp-block-accordion-heading__toggle"><span class="wp-block-accordion-heading__toggle-title">What is SpacePress?</span><span class="wp-block-accordion-heading__toggle-icon" aria-hidden="true">+</span></button></h3>',
						),
						array(
							'blockName'   => 'core/accordion-panel',
							'attrs'       => array(),
							'innerBlocks' => array(
								array(
									'blockName' => 'core/paragraph',
									'innerHTML' => '<p>A WordPress compiler.</p>',
								),
							),
						),
					),
				),
				array(
					'blockName'   => 'core/accordion-item',
					'attrs'       => array(),
					'innerBlocks' => array(
						array(
							'blockName' => 'core/accordion-heading',
							'attrs'     => array(),
							'innerHTML' => '<h3 class="wp-block-accordion-heading"><button class="wp-block-accordion-heading__toggle"><span class="wp-block-accordion-heading__toggle-title">What is SpacePress?</span><span class="wp-block-accordion-heading__toggle-icon">+</span></button></h3>',
						),
						array(
							'blockName' => 'core/accordion-panel',
							'attrs'     => array(),
							'innerHTML' => '<div class="wp-block-accordion-panel"><p>Second answer.</p></div>',
						),
					),
				),
			),
		)
	),
	array(
		array(
			'id'      => 'what-is-spacepress',
			'heading' => 'What is SpacePress?',
			'content' => '<p>A WordPress compiler.</p>',
		),
		array(
			'id'      => 'what-is-spacepress-1',
			'heading' => 'What is SpacePress?',
			'content' => '<p>Second answer.</p>',
		),
	)
);

eq(
	'Document::extractQuote extracts plain-text citation and preserves html',
	Document::extractQuote(
		array( 'blockName' => 'core/quote' ),
		'<blockquote class="wp-block-quote"><p>Simplicity is hard.</p><cite>Edsger &amp; <em>Friends</em></cite></blockquote>'
	),
	array(
		'html'     => '<blockquote class="wp-block-quote"><p>Simplicity is hard.</p><cite>Edsger &amp; <em>Friends</em></cite></blockquote>',
		'citation' => 'Edsger & Friends',
	)
);

eq(
	'Document::extractTable extracts plain-text caption and omits it when absent',
	array(
		Document::extractTable( array( 'blockName' => 'core/table' ), '<figure class="wp-block-table"><table><tr><td>1</td></tr></table><figcaption>Latency (ms)</figcaption></figure>' ),
		Document::extractTable( array( 'blockName' => 'core/table' ), '<figure class="wp-block-table"><table><tr><td>1</td></tr></table></figure>' ),
	),
	array(
		array(
			'html'    => '<figure class="wp-block-table"><table><tr><td>1</td></tr></table><figcaption>Latency (ms)</figcaption></figure>',
			'caption' => 'Latency (ms)',
		),
		array(
			'html' => '<figure class="wp-block-table"><table><tr><td>1</td></tr></table></figure>',
		),
	)
);

eq(
	'Document::extractFootnotes parses fallback li elements and strips back-reference links',
	Document::extractFootnotes( 0, '<ol class="wp-block-footnotes"><li id="fn-1">First note <a href="#fn-1-link" aria-label="Jump">↩︎</a></li></ol>' ),
	array(
		array(
			'id'      => 'fn-1',
			'content' => 'First note',
		),
	)
);

eq(
	'Document::extractFootnotes handles nested li elements and > inside attribute values without truncation',
	Document::extractFootnotes(
		0,
		'<ol class="wp-block-footnotes"><li id="fn-nested" data-expr="a > b">Outer<ul><li>Nested item</li></ul> <a href="#fn-nested-link">↩︎</a></li><li id="fn-2">Second <a href="#fn-2-link">↩︎</a></li></ol>'
	),
	array(
		array(
			'id'      => 'fn-nested',
			'content' => 'Outer<ul><li>Nested item</li></ul>',
		),
		array(
			'id'      => 'fn-2',
			'content' => 'Second',
		),
	)
);

eq(
	'Document::walk_blocks descends recursively into nested innerBlocks',
	array_column(
		Document::walk_blocks(
			array(
				array(
					'blockName'   => 'core/group',
					'innerBlocks' => array(
						array(
							'blockName'   => 'core/columns',
							'innerBlocks' => array(
								array( 'blockName' => 'demo/faq', 'attrs' => array( 'id' => 1 ) ),
							),
						),
					),
				),
				array( 'blockName' => 'demo/faq', 'attrs' => array( 'id' => 2 ) ),
			),
			'demo/faq'
		),
		'attrs'
	),
	array( array( 'id' => 1 ), array( 'id' => 2 ) )
);

$extracted_props = Blocks::extractProps(
	array(
		'attributes' => array(
			'type'  => array(
				'type' => 'string',
				'enum' => array( 'note', 'warning' ),
			),
			'tiers' => $tiers,
		),
		'required'   => array( 'type' ),
	),
	array(
		'tiers' => array( array( 'name' => 'Pro', 'price' => 9 ) ),
	)
);
check(
	'Blocks::extractProps fills required choice defaults and converts nested values to JsArray/JsObject',
	'note' === $extracted_props['type']
		&& $extracted_props['tiers'] instanceof JsArray
		&& $extracted_props['tiers']->a[0] instanceof JsObject
		&& 'Pro' === $extracted_props['tiers']->a[0]->p['name']
);

// Looks: Gutenberg's own style attributes on the component's root element, and nothing without them.
$note  = array( 'tag' => 'Note', 'attributes' => array( 'tone' => array( 'type' => 'string' ) ), 'fields' => array(), 'children' => true );
$names = static fn ( array $extra = array(), array $props = array() ): array => $call( 'style_attributes', array( 'attributes' => $note['attributes'] + $props ) + $extra + $note );
eq( 'A component takes a background, text color, corners and spacing', $names(), array( 'style', 'backgroundColor', 'textColor' ) );
eq( 'Its own prop named style keeps the name', $names( array(), array( 'style' => array( 'type' => 'string' ) ) ), array() );
eq( 'So do its own colors', $names( array(), array( 'backgroundColor' => array( 'type' => 'string' ) ) ), array( 'style' ) );
eq( 'A React island and a page of code have none', array( $names( array( 'reactIsland' => 'app/x' ) ), $names( array( 'editableTsx' => true ) ) ), array( array(), array() ) );
eq( 'Declared supports stay as they are', $call( 'supports', array( 'supports' => array( 'html' => false, 'color' => false ) ) + $note )['color'], false );
eq( 'Without looks the markup is untouched', $call( 'styled', $note, array( 'tone' => 'reed' ), "<section class='a'>x</section>" ), "<section class='a'>x</section>" );

finish( "content blocks" );
