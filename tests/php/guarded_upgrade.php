<?php

declare(strict_types=1);

/*
 * A site whose next build has rules that run before its files (tests/app_router.rs
 * `a_build_with_rules_closes_the_files_of_the_one_before`). Prints what each address answered: before, after the new
 * plugin folder was copied over the old one, and after the folder was replaced.
 *
 *   SP_WP_THEMES=1 php tests/php/guarded_upgrade.php <wp-content without rules> <wp-content with rules>
 */

require __DIR__ . '/wp.php';

[, $before, $after] = $argv;
$site = wpSite( 'guarded-upgrade', array( 'wpContent' => $before ) );
$site->startServer();
$name   = 'spacepress-app-gate';
$folder = $site->content . "/plugins/$name";
$root   = $site->dir . '/public-root';
$ask    = static fn ( string $path ): int => wpHttp( $site->url() . $path, 'GET' )['status'];
$ask( '/' );
file_put_contents( "$root/papers/theirs.pdf", 'a file someone else put there' );
// Their own link in the place of one of ours.
unlink( "$root/papers/moved.pdf" );
symlink( "$root/papers/theirs.pdf", "$root/papers/moved.pdf" );
$look = static fn (): array => array(
	'file'   => $ask( '/papers/plan.pdf' ),
	'link'   => is_link( "$root/papers/plan.pdf" ),
	'folder' => $ask( "/wp-content/plugins/$name/public/papers/plan.pdf" ),
	'theirs' => is_file( "$root/papers/theirs.pdf" ) && is_link( "$root/papers/moved.pdf" ),
	'logo'   => $ask( '/logo.svg' ),
);
$out = array( 'before' => $look() );
exec( 'cp -r ' . escapeshellarg( "$after/plugins/$name" ) . ' ' . escapeshellarg( dirname( $folder ) ) );
// The web server follows the old links until a request reaches PHP: here one that the proxy answers, so no page runs.
$out['first answer'] = $ask( '/teapot' );
$out['copied over']  = $look();
exec( 'rm -rf ' . escapeshellarg( $folder ) . ' && cp -r ' . escapeshellarg( "$after/plugins/$name" ) . ' ' . escapeshellarg( $folder ) );
$out['replaced']     = $look();
echo json_encode( $out, JSON_UNESCAPED_SLASHES ), "\n";
$site->destroy();
