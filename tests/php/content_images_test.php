<?php

declare(strict_types=1);

use SpacePress\Render\ContentImages;

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

// The app's own pictures in content tell the browser their shape (runtime/SpacePress/Render/ContentImages.php).
// The files exist before the plugin boots, which reads the build's list of public files once.
$wp     = wpSite(
	'content-images',
	array(
		'schema'    => require dirname( __DIR__ ) . '/fixtures/blog/schema.php',
		'functions' => file_get_contents( dirname( __DIR__ ) . '/fixtures/blog/functions.php' ),
		'muPlugins' => array(
			'pictures' => <<<'PLUGIN'
<?php
$app = glob( WP_CONTENT_DIR . '/plugins/spacepress-app-*' )[0];
$dir = $app . '/public/pictures';
if ( ! is_dir( $dir ) ) {
	mkdir( $dir, 0777, true );
	$picture = imagecreatetruecolor( 6, 4 );
	imagepng( $picture, "$dir/cover.png" );
	imagejpeg( $picture, "$dir/photo.jpg" );
	// The same photo stored on its side: an EXIF block with orientation 6 after the first marker.
	$exif = "Exif\0\0MM\0*\0\0\0\x08\0\x01\x01\x12\0\x03\0\0\0\x01\0\x06\0\0\0\0\0\0";
	$jpeg = (string) file_get_contents( "$dir/photo.jpg" );
	file_put_contents( "$dir/turned.jpg", substr( $jpeg, 0, 2 ) . "\xFF\xE1" . pack( 'n', strlen( $exif ) + 2 ) . $exif . substr( $jpeg, 2 ) );
	file_put_contents( "$dir/mark.svg", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 12"/>' );
	$files = array( 'pictures/missing.png' => 'aaaaaaaaaaaa' );
	foreach ( array( 'cover.png', 'photo.jpg', 'turned.jpg', 'mark.svg' ) as $name ) {
		$files[ "pictures/$name" ] = substr( hash_file( 'sha256', "$dir/$name" ), 0, 12 );
	}
	file_put_contents( $app . '/sp/app/public-files.json', json_encode( $files ) );
}
PLUGIN,
		),
	)
);
$public = \SpacePress\Wp\Runtime::plugin()->dir . '/public';

$render = static function ( string $html, bool $page = true ): string {
	$was = ContentImages::active( $page );
	try {
		return trim( (string) apply_filters( 'the_content', $html ) );
	} finally {
		ContentImages::active( $was );
	}
};
$tag    = static function ( string $html ): array {
	$p = new WP_HTML_Tag_Processor( $html );
	$p->next_tag( 'IMG' );
	return array( $p->get_attribute( 'width' ), $p->get_attribute( 'height' ), null !== $p->get_attribute( 'data-sp-shape' ), $p->get_attribute( 'loading' ) );
};
$none   = array( null, null, false, null );
eq( 'a picture in public/ gets its shape and no loading attribute', $tag( $render( '<p>Words</p><p><img src="/pictures/cover.png" alt=""></p>' ) ), array( '6', '4', true, null ) );
eq( 'a query string names the same picture', $tag( $render( '<img src="/pictures/cover.png?v=1" alt="">' ) ), array( '6', '4', true, null ) );
if ( function_exists( 'exif_read_data' ) ) {
	eq( 'a photo stored on its side has the shape it is displayed in', array( $tag( $render( '<img src="/pictures/photo.jpg" alt="">' ) ), $tag( $render( '<img src="/pictures/turned.jpg" alt="">' ) ) ), array( array( '6', '4', true, null ), array( '4', '6', true, null ) ) );
}
eq( 'an author\'s width is kept alone', $tag( $render( '<img src="/pictures/cover.png" width="3" alt="">' ) ), array( '3', null, false, null ) );
eq( 'a <picture> is left as written, the picture after it is not', substr_count( $render( '<picture><source srcset="/pictures/photo.jpg" width="3" height="6"><img src="/pictures/cover.png" alt=""></picture><img src="/pictures/cover.png" alt="">' ), 'data-sp-shape' ), 1 );
foreach ( array( '/pictures/mark.svg', '/pictures/missing.png', '/pictures/../../wp-config.php', '//example.com/pictures/cover.png', 'https://example.com/a.png' ) as $src ) {
	eq( "$src is left as written", $tag( $render( '<img src="' . $src . '" alt="">' ) ), $none );
}
copy( $public . '/pictures/cover.png', $public . '/pictures/missing.png' );
eq( 'a file that arrives later is measured then', $tag( $render( '<img src="/pictures/missing.png" alt="">' ) ), array( '6', '4', true, null ) );
// REST, feeds and theme pages do not print the style that keeps the displayed size.
eq( 'content rendered elsewhere is unchanged', $tag( $render( '<img src="/pictures/cover.png" alt="">', false ) ), $none );

finish( 'content_images' );
