<?php

declare(strict_types=1);

/*
 * WordPress runtime tests for typed document queries (`Document::blocks`, `Document::componentBlocks`,
 * `Document::footnotes`) and MDX-style `<Content value={...} components={{ ... }} />` render overrides
 * (`Markup::content`), booted on real WordPress 7.2 via wp.php.
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

use SpacePress\Content\Document;
use SpacePress\Html;
use SpacePress\JsArray;
use SpacePress\JsObject;
use SpacePress\Render\Markup;

$site = wpSite(
	'document-blocks',
	array(
		'schema' => array(
			'name'        => 'docapp',
			'collections' => array(),
			'blocks'      => array(
				'docapp/faq'     => array(
					'tag'        => 'Faq',
					'component'  => 'components/Faq.tsx#Faq',
					'attributes' => array(
						'items' => array(
							'type'  => 'array',
							'items' => array(
								'type'       => 'object',
								'properties' => array(
									'q' => array( 'type' => 'string' ),
									'a' => array( 'type' => 'string' ),
								),
								'required'   => array( 'q', 'a' ),
							),
						),
					),
					'fields'     => array(),
					'required'   => array( 'items' ),
					'children'   => false,
				),
				'docapp/callout' => array(
					'tag'        => 'Callout',
					'component'  => 'components/Callout.tsx#Callout',
					'attributes' => array(
						'type'  => array(
							'type' => 'string',
							'enum' => array( 'note', 'warning' ),
						),
						'title' => array( 'type' => 'string' ),
					),
					'fields'     => array(),
					'required'   => array( 'type' ),
					'children'   => true,
				),
			),
		),
	)
);

$content = <<<'HTML'
<!-- wp:group -->
<div class="wp-block-group">
<!-- wp:accordion -->
<div role="group" class="wp-block-accordion">
<!-- wp:accordion-item -->
<div class="wp-block-accordion-item">
<!-- wp:accordion-heading {"anchor":"install-step"} -->
<h3 class="wp-block-accordion-heading" id="install-step"><button class="wp-block-accordion-heading__toggle"><span class="wp-block-accordion-heading__toggle-title">How do I install?</span><span class="wp-block-accordion-heading__toggle-icon" aria-hidden="true">+</span></button></h3>
<!-- /wp:accordion-heading -->
<!-- wp:accordion-panel -->
<div role="region" class="wp-block-accordion-panel">
<!-- wp:paragraph -->
<p>Run <code>spacepress build</code>.</p>
<!-- /wp:accordion-panel -->
<!-- /wp:paragraph -->
</div>
<!-- /wp:accordion-panel -->
</div>
<!-- /wp:accordion-item -->
<!-- wp:accordion-item -->
<div class="wp-block-accordion-item">
<!-- wp:accordion-heading -->
<h3 class="wp-block-accordion-heading"><button class="wp-block-accordion-heading__toggle"><span class="wp-block-accordion-heading__toggle-title">Does it use <script>alert(1)</script> JS?</span><span class="wp-block-accordion-heading__toggle-icon" aria-hidden="true">+</span></button></h3>
<!-- /wp:accordion-heading -->
<!-- wp:accordion-panel -->
<div role="region" class="wp-block-accordion-panel">
<!-- wp:paragraph -->
<p>Zero runtime JS by default.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:accordion-panel -->
</div>
<!-- /wp:accordion-item -->
</div>
<!-- /wp:accordion -->

<!-- wp:columns -->
<div class="wp-block-columns">
<!-- wp:column -->
<div class="wp-block-column">
<!-- wp:code {"className":"language-ts","title":"guide.ts","highlight":"2","group":"cli"} -->
<pre class="wp-block-code language-ts"><code>const x = 1 &lt; 2;
const y = "&lt;script&gt;bad()&lt;/script&gt;";</code></pre>
<!-- /wp:code -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</div>
<!-- /wp:group -->

<!-- wp:quote -->
<blockquote class="wp-block-quote"><p>Make it work, make it right.</p><cite>Kent Beck</cite></blockquote>
<!-- /wp:quote -->

<!-- wp:table -->
<figure class="wp-block-table"><table><tbody><tr><td>A</td><td>1</td></tr></tbody></table><figcaption class="wp-element-caption">Benchmark Results</figcaption></figure>
<!-- /wp:table -->

<!-- wp:vendor/card {"label":"Highlight","count":3} -->
<div class="vendor-card"><p>Card body</p></div>
<!-- /wp:vendor/card -->

<!-- wp:group -->
<div class="wp-block-group">
<!-- wp:docapp/faq {"items":[{"q":"Fast?","a":"Yes."}]} /-->
<!-- wp:docapp/callout {"title":"Heads up"} -->
<!-- wp:paragraph --><p>Mind the <strong>gap</strong>.</p><!-- /wp:paragraph -->
<!-- /wp:docapp/callout -->
</div>
<!-- /wp:group -->

<!-- wp:footnotes /-->
HTML;

// Fix minor comment nesting in the first accordion panel so parse_blocks parses cleanly.
$content = str_replace(
	"<!-- wp:paragraph -->\n<p>Run <code>spacepress build</code>.</p>\n<!-- /wp:accordion-panel -->\n<!-- /wp:paragraph -->",
	"<!-- wp:paragraph -->\n<p>Run <code>spacepress build</code>.</p>\n<!-- /wp:paragraph -->",
	$content
);

$post_id = wp_insert_post(
	array(
		'post_type'    => 'post',
		'post_status'  => 'publish',
		'post_title'   => 'Document API Test',
		'post_content' => $content,
	),
	true
);
check( 'test post created', is_int( $post_id ) && $post_id > 0 );

$footnotes_meta = array(
	array(
		'id'      => 'fn-alpha',
		'content' => 'See the <em>official</em> docs.<script>alert("xss")</script>',
	),
	array(
		'id'      => 'fn-beta',
		'content' => 'Measured on PHP 8.4.',
	),
);
update_post_meta( $post_id, 'footnotes', wp_slash( wp_json_encode( $footnotes_meta ) ) );

$row = new JsObject(
	array(
		'id'      => $post_id,
		'content' => $content,
	)
);

// 1. Document::blocks(row, 'content', 'core/accordion') finds nested accordion inside core/group.
$accordions = Document::blocks( $row, 'content', 'core/accordion' );
eq( 'blocks(core/accordion) finds nested accordion', count( $accordions->a ), 1 );
$acc_items = $accordions->a[0]->p['items']->a;
eq( 'accordion has 2 items', count( $acc_items ), 2 );
eq( 'first accordion item preserves anchor id and heading without toggle icon', array( $acc_items[0]->p['id'], $acc_items[0]->p['heading'] ), array( 'install-step', 'How do I install?' ) );
eq( 'first accordion panel contains rendered inner paragraph', $acc_items[0]->p['content'], '<p class="wp-block-paragraph">Run <code>spacepress build</code>.</p>' );
eq( 'second accordion item generates slug id and strips script tag', array( $acc_items[1]->p['id'], $acc_items[1]->p['heading'] ), array( 'does-it-use-js', 'Does it use JS?' ) );

// 2. Document::blocks(row, 'content', 'core/code') finds nested code block inside core/columns.
$codes = Document::blocks( $row, 'content', 'core/code' );
eq( 'blocks(core/code) finds nested code block', count( $codes->a ), 1 );
eq(
	'code block extracts decoded source, language, title, highlight, group',
	$codes->a[0]->p,
	array(
		'code'      => "const x = 1 < 2;\nconst y = \"<script>bad()</script>\";",
		'language'  => 'ts',
		'title'     => 'guide.ts',
		'highlight' => '2',
		'group'     => 'cli',
	)
);

// 3. Document::blocks(row, 'content', 'vendor/card') returns generic ParsedBlock.
$cards = Document::blocks( $row, 'content', 'vendor/card' );
eq( 'blocks(vendor/card) finds custom block', count( $cards->a ), 1 );
eq( 'generic block has name, attrs JsObject, and innerHtml', array( $cards->a[0]->p['name'], $cards->a[0]->p['attrs']->p, $cards->a[0]->p['innerHtml'] ), array( 'vendor/card', array( 'label' => 'Highlight', 'count' => 3 ), '<div class="vendor-card"><p>Card body</p></div>' ) );

// 3b. Document::componentBlocks(row, 'content', 'docapp/faq' | 'docapp/callout') finds nested component blocks.
$faqs = Document::componentBlocks( $row, 'content', 'docapp/faq' );
eq( 'componentBlocks(docapp/faq) finds nested faq', count( $faqs->a ), 1 );
check(
	'componentBlocks(docapp/faq) returns typed JsArray/JsObject props without innerHtml',
	$faqs->a[0]->p['items'] instanceof JsArray
		&& 'Fast?' === $faqs->a[0]->p['items']->a[0]->p['q']
		&& 'Yes.' === $faqs->a[0]->p['items']->a[0]->p['a']
		&& ! array_key_exists( 'innerHtml', $faqs->a[0]->p )
);

$callouts = Document::componentBlocks( $row, 'content', 'docapp/callout' );
eq( 'componentBlocks(docapp/callout) finds nested callout with default required choice and innerHtml', array( $callouts->a[0]->p['type'], $callouts->a[0]->p['title'], $callouts->a[0]->p['innerHtml'] ), array( 'note', 'Heads up', '<p class="wp-block-paragraph">Mind the <strong>gap</strong>.</p>' ) );

// 4. Document::footnotes(row) reads and sanitizes native footnotes meta.
$notes = Document::footnotes( $row );
eq( 'footnotes() returns 2 items', count( $notes->a ), 2 );
eq( 'first footnote strips script tag via wp_kses_post while keeping inline em', array( $notes->a[0]->p['id'], $notes->a[0]->p['content'] ), array( 'fn-alpha', 'See the <em>official</em> docs.' ) );
eq( 'second footnote matches', array( $notes->a[1]->p['id'], $notes->a[1]->p['content'] ), array( 'fn-beta', 'Measured on PHP 8.4.' ) );

// Password-protected post must not leak footnotes.
$secret_id = wp_insert_post(
	array(
		'post_type'     => 'post',
		'post_status'   => 'publish',
		'post_title'    => 'Protected',
		'post_password' => 'secret123',
		'post_content'  => '<!-- wp:footnotes /-->',
	),
	true
);
update_post_meta( $secret_id, 'footnotes', wp_slash( wp_json_encode( array( array( 'id' => 's1', 'content' => 'Top secret' ) ) ) ) );
eq( 'footnotes() returns empty array for password-protected post', Document::footnotes( new JsObject( array( 'id' => $secret_id ) ) )->a, array() );

// 5. Markup::content($value, $components) overrides core blocks with compiled-style JSX renderers.
global $post;
$post = get_post( $post_id );
setup_postdata( $post );

$rendered = Markup::content(
	$content,
	array(
		'core/code'      => static function ( JsObject $props ): Html {
			return Html::element(
				'div',
				array(
					'className' => 'custom-code',
					'data-lang' => $props->p['language'] ?? '',
					'data-title' => $props->p['title'] ?? '',
				),
				new JsArray(
					array(
						Html::element(
							'button',
							array( 'className' => 'copy-btn' ),
							Html::element( 'svg', array( 'viewBox' => '0 0 16 16' ), Html::element( 'path', array( 'd' => 'M0 0h16v16H0z' ) ) )
						),
						Html::element( 'pre', array(), Html::element( 'code', array(), $props->p['code'] ?? '' ) ),
					)
				)
			);
		},
		'core/accordion' => static function ( JsObject $props ): Html {
			$children = array();
			foreach ( $props->p['items']->a as $item ) {
				$children[] = Html::element(
					'details',
					array( 'id' => $item->p['id'] ),
					new JsArray(
						array(
							Html::element( 'summary', array(), $item->p['heading'] ),
							Html::raw( $item->p['content'] ),
						)
					)
				);
			}
			return Html::element( 'section', array( 'className' => 'custom-accordion' ), new JsArray( $children ) );
		},
		'core/footnotes' => static function ( JsObject $props ): Html {
			$lis = array();
			foreach ( $props->p['items']->a as $fn ) {
				$lis[] = Html::element( 'li', array( 'id' => 'custom-' . $fn->p['id'] ), Html::raw( $fn->p['content'] ) );
			}
			return Html::element( 'aside', array( 'className' => 'custom-footnotes' ), Html::element( 'ol', array(), new JsArray( $lis ) ) );
		},
		'core/quote'     => static function ( JsObject $props ): Html {
			return Html::element(
				'figure',
				array(
					'className'     => 'custom-quote',
					'data-citation' => $props->p['citation'] ?? '',
				),
				Html::raw( $props->p['html'] )
			);
		},
		'core/table'     => static function ( JsObject $props ): Html {
			return Html::element(
				'div',
				array(
					'className'    => 'custom-table',
					'data-caption' => $props->p['caption'] ?? '',
				),
				Html::raw( $props->p['html'] )
			);
		},
		'vendor/card'    => static function ( JsObject $props ): Html {
			return Html::element(
				'article',
				array(
					'data-block' => $props->p['name'],
					'data-label' => $props->p['attrs']->p['label'] ?? '',
				),
				Html::raw( $props->p['innerHtml'] )
			);
		},
	)
)->html();

check( 'code override renders custom wrapper with SVG preserved and escapes script tag in code', str_contains( $rendered, '<div class="custom-code" data-lang="ts" data-title="guide.ts">' ) && str_contains( $rendered, '<svg viewBox="0 0 16 16">' ) && str_contains( $rendered, '&lt;script&gt;bad()&lt;/script&gt;' ) );
check( 'code override suppresses default SpacePress Code double-wrapping', ! str_contains( $rendered, 'spacepress-code-block' ) );
check( 'accordion override renders details/summary with parsed items', str_contains( $rendered, '<section class="custom-accordion"><details id="install-step"><summary>How do I install?</summary><p class="wp-block-paragraph">Run <code>spacepress build</code>.</p></details>' ) );
check( 'footnotes override renders aside with sanitized meta items', str_contains( $rendered, '<aside class="custom-footnotes"><ol><li id="custom-fn-alpha">See the <em>official</em> docs.' ) && ! str_contains( $rendered, '<script>alert("xss")</script>' ) );
check( 'quote override receives citation and html', str_contains( $rendered, '<figure class="custom-quote" data-citation="Kent Beck">' ) );
check( 'table override receives caption and html', str_contains( $rendered, '<div class="custom-table" data-caption="Benchmark Results">' ) );
check( 'custom vendor/card override receives name, attrs, and innerHtml', str_contains( $rendered, '<article data-block="vendor/card" data-label="Highlight"><div class="vendor-card"><p>Card body</p></div></article>' ) );

// 6. After Markup::content finishes, normal <Content> has NO leftover override filter and runs default Code::render.
$default_code = Markup::content( '<!-- wp:code {"className":"language-ts"} --><pre class="wp-block-code language-ts"><code>const ok = true;</code></pre><!-- /wp:code -->' )->html();
check( 'default Content after overridden Content runs normal Code::render', str_contains( $default_code, 'spacepress-code-block' ) && str_contains( $default_code, 'hljs-' ) );

// 7. Re-entrancy: outer override renders nested Content (no overrides) and nested Content (different override).
$nested_html = Markup::content(
	'<!-- wp:code {"className":"language-ts"} --><pre class="wp-block-code"><code>outer()</code></pre><!-- /wp:code -->',
	array(
		'core/code' => static function ( JsObject $props ): Html {
			$inner_default = Markup::content( '<!-- wp:code {"className":"language-ts"} --><pre class="wp-block-code"><code>innerDefault()</code></pre><!-- /wp:code -->' );
			$inner_quote   = Markup::content(
				'<!-- wp:quote --><blockquote class="wp-block-quote"><p>Nested</p><cite>Inner</cite></blockquote><!-- /wp:quote -->',
				array(
					'core/quote' => static fn ( JsObject $q ): Html => Html::element( 'div', array( 'className' => 'inner-quote' ), $q->p['citation'] ?? '' ),
				)
			);
			return Html::element( 'div', array( 'className' => 'outer-code' ), new JsArray( array( $props->p['code'], $inner_default, $inner_quote ) ) );
		},
	)
)->html();
check( 'nested default Content inside outer code override uses default Code::render', str_contains( $nested_html, '<div class="outer-code">outer()' ) && str_contains( $nested_html, 'spacepress-code-block' ) && str_contains( $nested_html, 'innerDefault' ) );
check( 'nested Content with its own override applies it cleanly', str_contains( $nested_html, '<div class="inner-quote">Inner</div>' ) );

// 8. Exception safety: a throwing override still cleans up the stack and removes render_block filter.
$caught = false;
try {
	Markup::content(
		'<!-- wp:code --><pre class="wp-block-code"><code>boom()</code></pre><!-- /wp:code -->',
		array(
			'core/code' => static function (): Html {
				throw new \RuntimeException( 'boom' );
			},
		)
	);
} catch ( \RuntimeException $e ) {
	$caught = 'boom' === $e->getMessage();
}
check( 'throwing override propagates error and restores clean state', $caught && ! Markup::overridesBlock( 'core/code' ) && ! has_filter( 'render_block', array( Markup::class, 'filter_block' ) ) );

wp_reset_postdata();

// 9. Field-level access.read: footnotes() returns [] when content column is stripped from the row.
eq( 'footnotes() returns empty array when content column is absent/stripped', Document::footnotes( new JsObject( array( 'id' => $post_id ) ), 'content', 'id' )->a, array() );
eq( 'footnotes() returns items when content column is present', count( Document::footnotes( $row, 'content', 'id' )->a ), 2 );

// 10. Scoped post context outside WordPress main loop AND when $GLOBALS['post'] points to a different post.
$other_id = wp_insert_post(
	array(
		'post_type'    => 'post',
		'post_status'  => 'publish',
		'post_title'   => 'Other Post',
		'post_content' => '<!-- wp:footnotes /-->',
	),
	true
);
update_post_meta( $other_id, 'footnotes', wp_slash( wp_json_encode( array( array( 'id' => 'other-fn', 'content' => 'Other post note.' ) ) ) ) );

$fn_override = array(
	'core/footnotes' => static function ( JsObject $props ): Html {
		$lis = array();
		foreach ( $props->p['items']->a as $fn ) {
			$lis[] = Html::element( 'li', array( 'data-fn' => $fn->p['id'] ), Html::raw( $fn->p['content'] ) );
		}
		return Html::element( 'ol', array( 'className' => 'scoped-fn' ), new JsArray( $lis ) );
	},
);

// Outside main loop ($GLOBALS['post'] is null).
$post = null;
$outside_override = Markup::content( '<!-- wp:footnotes /-->', $fn_override, $post_id )->html();
check( 'footnotes override resolves post meta outside main loop via explicit post_id', str_contains( $outside_override, 'data-fn="fn-alpha"' ) && null === $post );
$outside_default = Markup::content( '<!-- wp:footnotes /-->', null, $post_id )->html();
check( 'default core/footnotes renders outside main loop via explicit post_id', str_contains( $outside_default, 'id="fn-alpha"' ) && null === $post );

// With $GLOBALS['post'] pointing to $other_id, rendering $post_id uses $post_id's footnotes and restores $other_id.
$post = get_post( $other_id );
setup_postdata( $post );
$cross_post = Markup::content( '<!-- wp:footnotes /-->', $fn_override, $post_id )->html();
check( 'cross-post Content uses target post footnotes instead of global $post', str_contains( $cross_post, 'data-fn="fn-alpha"' ) && ! str_contains( $cross_post, 'other-fn' ) );
eq( 'global $post is restored to previous post after cross-post Content', $post instanceof \WP_Post ? $post->ID : null, $other_id );

// Password-protected target post must not leak footnotes even when global $post is a public post.
$cross_secret = Markup::content( '<!-- wp:footnotes /-->', $fn_override, $secret_id )->html();
eq( 'password-protected target post renders empty footnotes even when global $post is public', trim( $cross_secret ), '' );
eq( 'global $post restored after password-protected Content', $post instanceof \WP_Post ? $post->ID : null, $other_id );
wp_reset_postdata();
$post = null;

// 11. Placeholder protection: do_shortcode and wptexturize must NOT mutate override component HTML.
add_shortcode( 'sp_test_sc', static fn (): string => 'SHORTCODE_EXPANDED' );
$sc_content  = "<!-- wp:paragraph --><p>[sp_test_sc] \"outside\" -- text</p><!-- /wp:paragraph -->\n<!-- wp:code {\"className\":\"language-ts\"} --><pre class=\"wp-block-code\"><code>const s = \"[sp_test_sc] -- 'raw'\";</code></pre><!-- /wp:code -->";
$sc_rendered = Markup::content(
	$sc_content,
	array(
		'core/code' => static fn ( JsObject $props ): Html => Html::element(
			'div',
			array(
				'className'     => 'island-code',
				'data-sp-props' => wp_json_encode( array( 'code' => $props->p['code'], 'tag' => '[sp_test_sc] -- "quoted"' ) ),
			),
			'[sp_test_sc] "keep-straight" -- ' . $props->p['code']
		),
	)
)->html();
check( 'normal paragraph still runs do_shortcode outside overrides', str_contains( $sc_rendered, 'SHORTCODE_EXPANDED' ) );
check( 'override component HTML is untouched by do_shortcode and wptexturize', str_contains( $sc_rendered, '[sp_test_sc] &quot;keep-straight&quot; -- const s = &quot;[sp_test_sc] -- &#x27;raw&#x27;&quot;;' ) && ! str_contains( $sc_rendered, 'data-sp-props="SHORTCODE' ) );
remove_shortcode( 'sp_test_sc' );

// 12. Nested override: core/code inside an overridden core/accordion panel applies BOTH overrides.
$acc_with_code = <<<'HTML'
<!-- wp:accordion -->
<div role="group" class="wp-block-accordion">
<!-- wp:accordion-item -->
<div class="wp-block-accordion-item">
<!-- wp:accordion-heading -->
<h3 class="wp-block-accordion-heading"><button class="wp-block-accordion-heading__toggle"><span class="wp-block-accordion-heading__toggle-title">Code Example</span><span class="wp-block-accordion-heading__toggle-icon">+</span></button></h3>
<!-- /wp:accordion-heading -->
<!-- wp:accordion-panel -->
<div role="region" class="wp-block-accordion-panel">
<!-- wp:code {"className":"language-ts"} -->
<pre class="wp-block-code language-ts"><code>const nested = 1;</code></pre>
<!-- /wp:code -->
</div>
<!-- /wp:accordion-panel -->
</div>
<!-- /wp:accordion-item -->
</div>
<!-- /wp:accordion -->
HTML;
$nested_acc = Markup::content(
	$acc_with_code,
	array(
		'core/code'      => static fn ( JsObject $c ): Html => Html::element( 'div', array( 'className' => 'nested-code-override' ), $c->p['code'] ),
		'core/accordion' => static function ( JsObject $a ): Html {
			$item = $a->p['items']->a[0];
			return Html::element( 'section', array( 'className' => 'nested-acc-override' ), Html::raw( $item->p['content'] ) );
		},
	)
)->html();
check( 'code block inside overridden accordion applies both overrides cleanly', str_contains( $nested_acc, '<section class="nested-acc-override"><div class="nested-code-override">const nested = 1;</div></section>' ) );

// 13. Sanitization of user-authored quote/table HTML extracted into props.
$dirty_quote = Document::extractQuote( array(), '<blockquote><p>Hi</p><script>evil()</script><cite>Author</cite></blockquote>' );
check( 'extractQuote sanitizes script tags from html prop', ! str_contains( $dirty_quote['html'], '<script>' ) && 'Author' === $dirty_quote['citation'] );
$dirty_table = Document::extractTable( array(), '<figure><table><tr><td>1</td></tr></table><script>evil()</script><figcaption>Cap</figcaption></figure>' );
check( 'extractTable sanitizes script tags from html prop', ! str_contains( $dirty_table['html'], '<script>' ) && 'Cap' === $dirty_table['caption'] );

finish( 'document blocks' );
