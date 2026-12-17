<?php

declare(strict_types=1);

/*
 * End-to-end WordPress HTTP test for compiled `blocks()`, `footnotes()`, and
 * `<Content value={...} components={{ ... }} />` (tests/app_router.rs).
 *
 *   SP_WP_THEMES=1 php tests/php/document_blocks_e2e.php <wp-content dir>
 */

require __DIR__ . '/wp.php';

$site = wpSite(
	'document-blocks-e2e',
	array(
		'wpContent' => $argv[1],
	)
);

$content = <<<'HTML'
<!-- wp:group -->
<div class="wp-block-group">
<!-- wp:docsite/faq {"items":[{"q":"Does blocks() work?","a":"Yes, typed end to end."}]} /-->
<!-- wp:docsite/callout {"type":"warning","title":"Watch out"} -->
<!-- wp:paragraph --><p>Check your <strong>config</strong>.</p><!-- /wp:paragraph -->
<!-- /wp:docsite/callout -->
<!-- wp:accordion -->
<div role="group" class="wp-block-accordion">
<!-- wp:accordion-item -->
<div class="wp-block-accordion-item">
<!-- wp:accordion-heading {"anchor":"setup-faq"} -->
<h3 class="wp-block-accordion-heading" id="setup-faq"><button class="wp-block-accordion-heading__toggle"><span class="wp-block-accordion-heading__toggle-title">How to start?</span><span class="wp-block-accordion-heading__toggle-icon" aria-hidden="true">+</span></button></h3>
<!-- /wp:accordion-heading -->
<!-- wp:accordion-panel -->
<div role="region" class="wp-block-accordion-panel">
<!-- wp:paragraph --><p>Run the build command.</p><!-- /wp:paragraph -->
</div>
<!-- /wp:accordion-panel -->
</div>
<!-- /wp:accordion-item -->
</div>
<!-- /wp:accordion -->
<!-- wp:code {"className":"language-ts","title":"index.ts","highlight":"1","group":"start"} -->
<pre class="wp-block-code language-ts"><code>export const ready = true;</code></pre>
<!-- /wp:code -->
</div>
<!-- /wp:group -->
<!-- wp:quote -->
<blockquote class="wp-block-quote"><p>Keep it simple.</p><cite>Ada Lovelace</cite></blockquote>
<!-- /wp:quote -->
<!-- wp:table -->
<figure class="wp-block-table"><table><tbody><tr><td>Metric</td><td>42</td></tr></tbody></table><figcaption>Key Metrics</figcaption></figure>
<!-- /wp:table -->
<!-- wp:vendor/badge {"label":"Beta"} -->
<span class="vendor-badge">Beta</span>
<!-- /wp:vendor/badge -->
<!-- wp:footnotes /-->
HTML;

$post_id = wp_insert_post(
	array(
		'post_type'    => 'sp_guides',
		'post_status'  => 'publish',
		'post_title'   => 'Welcome Guide',
		'post_name'    => 'welcome',
		'post_content' => $content,
	),
	true
);
if ( $post_id instanceof WP_Error ) {
	fwrite( STDERR, $post_id->get_error_message() . "\n" );
	exit( 1 );
}
update_post_meta(
	$post_id,
	'footnotes',
	wp_slash(
		wp_json_encode(
			array(
				array(
					'id'      => 'fn-1',
					'content' => 'Backed by <strong>WordPress</strong> meta.',
				),
			)
		)
	)
);

$site->actAs( null );
$site->startServer();
$url = $site->url() . '/guides/welcome/';

$ch = curl_init( $url );
curl_setopt_array(
	$ch,
	array(
		CURLOPT_RETURNTRANSFER => true,
		CURLOPT_TIMEOUT        => 60,
	)
);
$body   = (string) curl_exec( $ch );
$status = (int) curl_getinfo( $ch, CURLINFO_RESPONSE_CODE );

echo wp_json_encode(
	array(
		'status' => $status,
		'body'   => $body,
	)
) . "\n";
