<?php

declare(strict_types=1);

/*
 * Media sizes + focal (phase 2 §7.2) on WordPress, in-process (tests/php/wp.php). Media is attachments:
 * the configured sizes are core image sizes `sp_<name>`, rendered with the focal crop into files
 * beside the original; a new focal point writes new files inside the transaction and removes the old
 * ones after commit. Core's own regeneration passes are proven in tests/wp/media.test.ts.
 */

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$wp        = wpSite(
	'media',
	array(
		// Both the in-process client and the WordPress REST server use the same local S3 fixture.
		'muPlugins' => array(
			'storage' => <<<'PHP'
<?php
add_filter( 'sp_fetch_resolve', static fn ( $answer, $host ) => 'storage.test' === $host ? array( '127.0.0.1' ) : $answer, 10, 2 );
add_filter( 'sp_fetch_allow_address', static fn ( $open, $address, $host ) => $open || ( 'storage.test' === $host && '127.0.0.1' === $address ), 10, 3 );
PHP
		),
		'schema'    => array(
			'name'        => 'sized',
			'collections' => array(),
			'media'       => array(
				'sizes' => array(
					'thumb' => array(
						'width'  => 100,
						'height' => 100,
						'fit'    => 'cover',
					),
					'wide'  => array(
						'width'  => 200,
						'height' => null,
						'fit'    => 'inside',
					),
					'huge'  => array(
						'width'  => 4000,
						'height' => null,
						'fit'    => 'inside',
					),
				),
			),
		),
	)
);
$on_disk   = static fn ( string $url ): string => $wp->uploadPath( $url );

$png    = static function ( int $w, int $h ): string {
	$file = tempnam( sys_get_temp_dir(), 'zimg' );
	$im   = imagecreatetruecolor( $w, $h );
	imagefilledrectangle( $im, 0, 0, intdiv( $w, 2 ) - 1, $h - 1, imagecolorallocate( $im, 255, 0, 0 ) );
	imagefilledrectangle( $im, intdiv( $w, 2 ), 0, $w - 1, $h - 1, imagecolorallocate( $im, 0, 0, 255 ) );
	imagepng( $im, $file );

	return $file;
};
$upload = static fn ( string $file, string $name ) => $wp->call(
	'POST',
	'/media',
	null,
	'author',
	files: array(
		'file' => array(
			'name'     => $name,
			'tmp_name' => $file,
			'error'    => UPLOAD_ERR_OK,
		),
	)
);

[$s, $img] = $upload( $png( 400, 200 ), 'wide.png' );
[$s2, $titled] = $wp->call(
	'POST',
	'/media',
	null,
	'author',
	files: array(
		'file' => array(
			'name'     => 'titled.png',
			'tmp_name' => $png( 40, 20 ),
			'error'    => UPLOAD_ERR_OK,
		),
	),
	form: array(
		'title' => " A <b>\"wide\"</b>\n one ",
		'alt'   => 'Red and blue',
	)
);
eq( 'an upload takes its title, as one line of plain text, and its alt', array( $s2, get_post( $titled['id'] )->post_title, $titled['alt'] ), array( 201, 'A "wide" one', 'Red and blue' ) );
eq( 'without a title the file names the attachment', get_post( $img['id'] )->post_title, 'wide' );
$untitled = new class() implements \SpacePress\Media {
	public array $received = array();
	public function upload( string $tmpPath, string $filename, ?array $user, ?string $alt = null ): array {
		$this->received = func_get_args();
		return array( 'id' => 1 );
	}
	public function get( int $id ): ?array {
		return null;
	}
	public function getMany( array $ids ): array {
		return array();
	}
	public function list( array $opts ): array {
		return array();
	}
	public function delete( int $id ): void {}
	public function update( int $id, array $patch ): ?array {
		return null;
	}
};
$db       = \SpacePress\db();
$row      = ( new \SpacePress\Db( $db->store(), $db->schema(), $untitled ) )->mediaUpload( '/tmp/a.png', 'a.png', 'Red', null, 'A title' );
eq( 'a Media implementation that takes no title still stores the upload', array( $row, $untitled->received ), array( array( 'id' => 1 ), array( '/tmp/a.png', 'a.png', null, 'Red' ) ) );
$base      = substr( $img['url'], 0, -4 );
eq(
	'upload returns every configured size; a size the original fits is the original',
	array( $s, array_map( static fn ( $z ) => array( $z['width'], $z['height'] ), $img['sizes'] ), $img['sizes']['huge']['url'], $img['focal'] ),
	array(
		201,
		array(
			'thumb' => array( 100, 100 ),
			'wide'  => array( 200, 100 ),
			'huge'  => array( 400, 200 ),
		),
		$img['url'],
		null,
	)
);
check( 'size files sit next to the original as <name>-sp_<size>-…', str_starts_with( $img['sizes']['thumb']['url'], "$base-sp_thumb-" ) && str_starts_with( $img['sizes']['wide']['url'], "$base-sp_wide-" ), $img['sizes'] );
eq( '… and the attachment metadata names them beside the core sizes', array_values( array_filter( array_keys( wp_get_attachment_metadata( $img['id'] )['sizes'] ), static fn ( $k ) => str_starts_with( $k, 'sp_' ) ) ), array( 'sp_thumb', 'sp_wide' ) );
$dims        = static fn ( string $url ) => array_slice( getimagesize( $on_disk( $url ) ) ?: array(), 0, 2 );
eq( 'size files exist with their dimensions', array( $dims( $img['sizes']['thumb']['url'] ), $dims( $img['sizes']['wide']['url'] ) ), array( array( 100, 100 ), array( 200, 100 ) ) );
$thumb_bytes = file_get_contents( $on_disk( $img['sizes']['thumb']['url'] ) );
$wide_bytes  = file_get_contents( $on_disk( $img['sizes']['wide']['url'] ) );

$focal = json_encode(
	array(
		'focal' => array(
			'x' => 0,
			'y' => 0.5,
		),
		'alt'   => 'Left',
	)
);
check( 'PATCH /media needs editor', 403 === $wp->call( 'PATCH', "/media/{$img['id']}", $focal, 'author' )[0] );
[$s, $patched] = $wp->call( 'PATCH', "/media/{$img['id']}", $focal, 'editor' );
eq(
	'PATCH sets focal + alt; inside sizes keep their file',
	array( $s, $patched['focal'], $patched['alt'], $patched['sizes']['wide'] ),
	array(
		200,
		array(
			'x' => 0,
			'y' => 0.5,
		),
		'Left',
		$img['sizes']['wide'],
	)
);
check(
	'changing focal regenerates the cover size (different bytes) and removes the old crop after commit',
	file_get_contents( $on_disk( $patched['sizes']['thumb']['url'] ) ) !== $thumb_bytes
	&& ! is_file( $on_disk( $img['sizes']['thumb']['url'] ) )
	&& file_get_contents( $on_disk( $img['sizes']['wide']['url'] ) ) === $wide_bytes
);
$t   = imagecreatefrompng( $on_disk( $patched['sizes']['thumb']['url'] ) );
$red = imagecolorsforindex( $t, imagecolorat( $t, 50, 50 ) );
eq( 'the regenerated crop follows the focal point (left half is red)', array( $red['red'], $red['blue'] ), array( 255, 0 ) );
eq(
	'GET returns the stored focal',
	$wp->call( 'GET', "/media/{$img['id']}" )[1]['focal'],
	array(
		'x' => 0,
		'y' => 0.5,
	)
);
check( 'focal is validated with a pointer', ( $wp->call( 'PATCH', "/media/{$img['id']}", '{"focal":{"x":2,"y":0}}', 'editor' )[1]['pointer'] ?? null ) === '/focal/x' );
check( 'PATCH unknown media → 404', 404 === $wp->call( 'PATCH', '/media/999999', '{"alt":"x"}', 'editor' )[0] );

$txt = tempnam( sys_get_temp_dir(), 'ztxt' );
file_put_contents( $txt, 'plain text' );
$doc = $upload( $txt, 'a.txt' )[1];
check( 'a non-image has sizes: {} on the wire', str_contains( $wp->handle( 'GET', "/media/{$doc['id']}" )[2], '"sizes":{}' ) && null === $doc['focal'] );

// Attachments from before sizes existed get every size the first time their focal point is set.
$legacy        = $upload( $png( 300, 300 ), 'old.png' )[1];
$meta          = wp_get_attachment_metadata( $legacy['id'] );
$meta['sizes'] = array();
wp_update_attachment_metadata( $legacy['id'], $meta );
$upgraded = $wp->call( 'PATCH', "/media/{$legacy['id']}", '{"focal":{"x":0.5,"y":0.5}}', 'editor' )[1];
eq( 'an attachment uploaded before sizes were configured gets every size on its first focal change', array( array_keys( $upgraded['sizes'] ), array_values( array_filter( array_keys( wp_get_attachment_metadata( $legacy['id'] )['sizes'] ), static fn ( $k ) => str_starts_with( $k, 'sp_' ) ) ) ), array( array( 'thumb', 'wide', 'huge' ), array( 'sp_thumb', 'sp_wide' ) ) );
eq(
	'internal media fields are not queryable at any depth',
	array_map(
		static fn ( string $w ) => $wp->call( 'GET', '/media', query: array( 'where' => $w ) )[0],
		array( '{"focal":null}', '{"OR":[{"sizes":{"isNull":true}}]}', '{"NOT":{"path":"x"}}' ),
	),
	array( 400, 400, 400 )
);

// Focal A → B → A inside one transaction: rollback keeps the committed crop, commit the final one.
$sequence  = static function ( bool $rollback ) use ( $img, $on_disk, $base ): array {
	try {
		\SpacePress\db()->transaction(
			static function () use ( $img, $rollback ): void {
				\SpacePress\db()->media()->update(
					$img['id'],
					array(
						'focal' => array(
							'x' => 1,
							'y' => 0.5,
						),
					)
				);
				\SpacePress\db()->media()->update(
					$img['id'],
					array(
						'focal' => array(
							'x' => 0,
							'y' => 0.5,
						),
					)
				);
				if ( $rollback ) {
					throw new \RuntimeException( 'roll back' );
				}
			}
		);
	} catch ( \RuntimeException ) {
	}

	return glob( $on_disk( "$base-sp_thumb-*" ) );
};
$committed = $wp->call( 'GET', "/media/{$img['id']}" )[1]['sizes']['thumb']['url'];
eq( 'A → B → A rolled back: only the committed crop remains', $sequence( true ), array( $on_disk( $committed ) ) );
$files = $sequence( false );
$final = $wp->call( 'GET', "/media/{$img['id']}" )[1]['sizes']['thumb']['url'];
eq( 'A → B → A committed: exactly the final crop remains, and the row points at it', $files, array( $on_disk( $final ) ) );

// A size configured after the upload is filled in on the next focal change.
$meta = wp_get_attachment_metadata( $img['id'] );
unset( $meta['sizes']['sp_wide'] );
wp_update_attachment_metadata( $img['id'], $meta );
$filled = $wp->call( 'PATCH', "/media/{$img['id']}", '{"focal":{"x":0.5,"y":0.5}}', 'editor' )[1];
eq( 'a size missing from the row is rendered on the next focal change', array( $filled['sizes']['wide']['width'], $filled['sizes']['wide']['height'] ), array( 200, 100 ) );

// A size the original now fits (config changed) drops its old rendition: file and metadata entry.
$small = $upload( $png( 80, 80 ), 'small.png' )[1];
$stale = substr( $on_disk( $small['url'] ), 0, -4 ) . '-sp_thumb-stale.png';
copy( $on_disk( $small['url'] ), $stale );
$meta                      = wp_get_attachment_metadata( $small['id'] );
$meta['sizes']['sp_thumb'] = array(
	'file'      => basename( $stale ),
	'width'     => 50,
	'height'    => 50,
	'mime-type' => 'image/png',
);
wp_update_attachment_metadata( $small['id'], $meta );
$refit = $wp->call( 'PATCH', "/media/{$small['id']}", '{"focal":{"x":0.5,"y":0.5}}', 'editor' )[1];
eq( 'a size the original now fits is served by the original and its old file is gone', array( $refit['sizes']['thumb']['url'], is_file( $stale ), isset( wp_get_attachment_metadata( $small['id'] )['sizes']['sp_thumb'] ) ), array( $small['url'], false, false ) );

$final = $wp->call( 'GET', "/media/{$img['id']}" )[1];
$wp->call( 'DELETE', "/media/{$img['id']}", as: 'editor' );
check( 'deleting media removes the attachment and its size files after commit', ! is_file( $on_disk( $final['sizes']['thumb']['url'] ) ) && ! is_file( $on_disk( "$base.png" ) ) && get_post( $img['id'] ) === null );

// The rectangles are core's image_resize_dimensions(); SpacePress moves a cover crop's origin to the focal
// point. [dst_x, dst_y, src_x, src_y, dst_w, dst_h, src_w, src_h].
$rect = array( \SpacePress\Media\Images::class, 'dimensions' );
eq(
	'cover: core centres the crop without a focal point; the focal point moves it, clamped to the image',
	array(
		$rect( 400, 200, 100, 100, true ),
		$rect(
			400,
			200,
			100,
			100,
			true,
			array(
				'x' => 0,
				'y' => 0.5,
			)
		),
		$rect(
			400,
			200,
			100,
			100,
			true,
			array(
				'x' => 1,
				'y' => 0.5,
			)
		),
		$rect(
			400,
			200,
			100,
			100,
			true,
			array(
				'x' => 0.4,
				'y' => 0.5,
			)
		),
		$rect(
			200,
			400,
			100,
			100,
			true,
			array(
				'x' => 0.5,
				'y' => 0.9,
			)
		),
	),
	array(
		array( 0, 0, 100, 0, 100, 100, 200, 200 ),
		array( 0, 0, 0, 0, 100, 100, 200, 200 ),
		array( 0, 0, 200, 0, 100, 100, 200, 200 ),
		array( 0, 0, 60, 0, 100, 100, 200, 200 ),
		array( 0, 0, 0, 200, 100, 100, 200, 200 ),
	)
);
eq(
	'inside scales to the width; a size core would not make (larger, or within 1px) is null',
	array(
		$rect( 400, 200, 100, null, false ),
		$rect( 80, 60, 100, 100, true ),
		$rect( 400, 200, 399, null, false ),
	),
	array( array( 0, 0, 0, 0, 100, 50, 400, 200 ), null, null )
);
$upscale = static fn ( $out, $ow, $oh, $w, $h, $crop ) => $crop ? $out : array( 0, 0, 0, 0, $w, (int) round( $w * $oh / $ow ), $ow, $oh );
add_filter( 'image_resize_dimensions', $upscale, 10, 6 );
eq( "core's image_resize_dimensions filter decides the rectangle (a site that allows upscaling)", $rect( 40, 20, 100, null, false ), array( 0, 0, 0, 0, 100, 50, 40, 20 ) );
remove_filter( 'image_resize_dimensions', $upscale, 10 );
// The optional Jetpack Image CDN adapter builds Photon arguments from the same rectangles.
eq(
	'CDN cover args carry the focal crop rectangle; inside args fit',
	array(
		\SpacePress\Wp\Media\ImageCdn::args(
			400,
			200,
			array(
				'width'  => 100,
				'height' => 100,
				'fit'    => 'cover',
			),
			array(
				'x' => 1,
				'y' => 0,
			)
		),
		\SpacePress\Wp\Media\ImageCdn::args(
			400,
			200,
			array(
				'width'  => 100,
				'height' => null,
				'fit'    => 'inside',
			),
			null
		),
		\SpacePress\Wp\Media\ImageCdn::args(
			40,
			20,
			array(
				'width'  => 100,
				'height' => null,
				'fit'    => 'inside',
			),
			null
		),
	),
	array(
		array(
			array(
				'crop'   => '200px,0px,200px,200px',
				'resize' => '100,100',
			),
			100,
			100,
		),
		array( array( 'fit' => '100,50' ), 100, 50 ),
		array( array(), 40, 20 ),
	)
);

// Measure the database reads behind core's attachment metadata API on a cold object cache.
$batch_ids = array();
foreach ( array( 'a', 'b', 'c' ) as $name ) {
	$id = wp_insert_attachment( array( 'post_title' => $name, 'post_mime_type' => 'text/plain' ) );
	update_post_meta( $id, '_wp_attachment_image_alt', $name );
	$batch_ids[] = $id;
}
foreach ( $batch_ids as $id ) {
	clean_post_cache( $id );
}
$meta_reads = 0;
$count_meta_reads = static function ( string $sql ) use ( &$meta_reads ): string {
	global $wpdb;
	if ( str_contains( $sql, "meta_key, meta_value FROM $wpdb->postmeta WHERE post_id IN (" ) ) {
		++$meta_reads;
	}
	return $sql;
};
add_filter( 'query', $count_meta_reads );
$batch = \SpacePress\db()->media()->getMany( $batch_ids );
remove_filter( 'query', $count_meta_reads );
eq( 'one metadata read serves three cold attachments', $meta_reads, 1 );
eq( 'bulk reads preserve each attachment', array_map( static fn ( $id ) => $batch[ $id ]['alt'], $batch_ids ), array( 'a', 'b', 'c' ) );
update_post_meta( $batch_ids[0], '_wp_attachment_image_alt', 'updated' );
eq( 'a core write invalidates the primed attachment metadata', \SpacePress\db()->media()->getMany( $batch_ids )[ $batch_ids[0] ]['alt'], 'updated' );

// ---- the S3 uploads backend's egress ------------------------------------------------------------------------------
// The endpoint comes from the app's config, so the S3 client gets fetch()'s address policy: a loopback,
// private or link-local endpoint is refused before any connection, the checked address is the one
// connected to, and no redirect is followed. A local store stands in for S3: it logs each request
// line and answers with $store/status (200 unless told otherwise) and $store/location.
$store = sys_get_temp_dir() . '/spacepress-s3-store-' . bin2hex( random_bytes( 4 ) );
@mkdir( $store );
file_put_contents(
	"$store/serve.php",
	<<<'PHP'
<?php
[, $dir] = $argv;
while ($conn = stream_socket_accept(STDIN, -1)) {
    stream_set_timeout($conn, 5);
    do {
        $head = '';
        while (!str_contains($head, "\r\n\r\n") && ($c = fread($conn, 1)) !== false && $c !== '') {
            $head .= $c;
        }
        if ($head === '') {
            break;
        }
        file_put_contents("$dir/log", strtok($head, "\r\n") . "\n", FILE_APPEND);
        $status = (int) (@file_get_contents("$dir/status") ?: 200);
        $location = @file_get_contents("$dir/location");
        $keep = is_file("$dir/keepalive");
        [$method, $path] = explode(' ', $head, 3);
        $object = "$dir/object-" . hash('sha256', $path);
        $body = is_file($object) ? file_get_contents($object) : 'stored-bytes';
        if ($method === 'PUT' && preg_match('/^Content-Length:\s*(\d+)/mi', $head, $length)) {
            if (stripos($head, 'Expect: 100-continue') !== false) {
                fwrite($conn, "HTTP/1.1 100 Continue\r\n\r\n");
            }
            file_put_contents($object, stream_get_contents($conn, (int) $length[1]));
            $body = '';
        }
        fwrite($conn, "HTTP/1.1 $status X\r\n" . ($location ? "Location: $location\r\n" : '') . "Content-Type: text/plain\r\nContent-Length: " . strlen($body) . "\r\nConnection: " . ($keep ? 'keep-alive' : 'close') . "\r\n\r\n$body");
    } while ($keep);
    fclose($conn);
}
PHP
);
$serve   = static fn ( string $address ): int => wpServeScript( "$store/serve.php", array( $store ), $address );
$port    = $serve( '127.0.0.1' );
register_shutdown_function( static fn () => exec( 'rm -rf ' . escapeshellarg( $store ) ) );
$requests = static fn (): array => is_file( "$store/log" ) ? file( "$store/log", FILE_IGNORE_NEW_LINES ) : array();
$config   = static fn ( string $endpoint ): array => array(
	'backend'     => 's3',
	'bucket'      => 'bucket',
	'endpoint'    => $endpoint,
	'pathStyle'   => true,
	'credentials' => array(
		'accessKeyId'     => 'test-key',
		'secretAccessKey' => 'test-secret',
	),
);
$s3       = static fn ( string $endpoint ): \SpacePress\Media\S3 => new \SpacePress\Media\S3( $config( $endpoint ) );
$read     = static function ( \SpacePress\Media\S3 $client, string $key ): string {
	try {
		ob_start();
		( $client->stream( $key ) )();
		return ob_get_clean();
	} catch ( \SpacePress\HttpError $e ) {
		ob_end_clean();
		return $e->errorCode;
	}
};
$refused = array();
foreach ( array( "http://127.0.0.1:$port", "http://[::1]:$port", 'http://10.0.0.5:9000', 'http://169.254.169.254', 'https://uploads.space.fast' ) as $endpoint ) {
	$refused[] = $read( $s3( $endpoint ), 'k' );
	try {
		$s3( $endpoint )->delete( 'k' );
		$refused[] = 'deleted';
	} catch ( \SpacePress\HttpError $e ) {
		$refused[] = $e->errorCode;
	}
}
eq( 'an S3 endpoint on a loopback, private, link-local or platform address is refused', array_unique( $refused ), array( 'uploads_unavailable' ) );
eq( '…before any request reaches it', $requests(), array() );

// A site plugin opens one named store, as for fetch(): `storage.test` has no DNS answer, so a
// successful read proves the client connected to the checked address it was pinned to.
eq( 'a permitted S3 endpoint streams the object', $read( $s3( "http://storage.test:$port" ), 'k' ), 'stored-bytes' );
eq( '…through one pinned GET', $requests(), array( 'GET /bucket/k HTTP/1.1' ) );
file_put_contents( "$store/status", '302' );
file_put_contents( "$store/location", "http://127.0.0.1:$port/bucket/elsewhere" );
eq( 'an S3 redirect is not followed', $read( $s3( "http://storage.test:$port" ), 'k' ), 'uploads_unavailable' );
eq( '…the store saw only the first request', count( $requests() ), 2 );
unlink( "$store/status" );
unlink( "$store/location" );
unlink( "$store/log" );

$head = $s3( "http://storage.test:$port" )->stream( 'archive', head: true );
eq( 'a private S3 HEAD checks the object without transferring bytes', array( $head, $requests() ), array( '', array( 'HEAD /bucket/archive HTTP/1.1' ) ) );
unlink( "$store/log" );

// Public downloads must hash the very response they serve, without a second S3 read.
$client = $s3( "http://storage.test:$port" );
$pin    = array(
	'size'   => strlen( 'stored-bytes' ),
	'sha256' => hash( 'sha256', 'stored-bytes' ),
);
$stream = $client->stream( 'archive', $pin );
ob_start();
$stream();
eq( 'a verified S3 attachment streams from one request', array( ob_get_clean(), $requests() ), array( 'stored-bytes', array( 'GET /bucket/archive HTTP/1.1' ) ) );
try {
	$client->stream( 'archive', array( 'sha256' => str_repeat( '0', 64 ) ) + $pin );
	check( 'S3 rejects a mismatched object before returning the emitter', false );
} catch ( \SpacePress\HttpError $e ) {
	eq( 'S3 rejects a mismatched object before returning the emitter', $e->errorCode, 'download_unavailable' );
}
unset( $client );
unlink( "$store/log" );

// Only the HTTP server loads this S3-backed app update. Send binary bytes over real WP REST.
$schema                      = $wp->plugin()->schema->raw();
$schema['files']['archives'] = array(
	'accept'   => array( 'application/octet-stream' ),
	'maxBytes' => 64,
	'access'   => array(
		'create' => array( 'role' => 'author' ),
		'read'   => array( 'owner' => true ),
	),
);
$schema['uploads'] = $config( "http://storage.test:$port" );
$wp->writeSchema( array( 'uploads' => array( 'bucket' => '' ) + $schema['uploads'] ) + $schema );
$wp->startServer();
$binary = "\x00\x01\xff\x00archive\x00";
$spec   = array(
	'filename' => 'payload.bin',
	'size'     => strlen( $binary ),
	'sha256'   => hash( 'sha256', $binary ),
);
$auth  = array( 'Authorization' => 'Basic ' . base64_encode( $wp->appPassword( 'author' ) ) );
$issue = static fn () => wp_remote_post(
	\SpacePress\Wp\Facade::url( '/files/archives/upload' ),
	array(
		'headers' => $auth + array( 'Content-Type' => 'application/json' ),
		'body'    => json_encode( $spec ),
	)
);
$denied = $issue();
eq( 'misconfigured S3 refuses a grant before PUT', array( wp_remote_retrieve_response_code( $denied ), json_decode( wp_remote_retrieve_body( $denied ), true )['code'] ?? null ), array( 503, 'uploads_unavailable' ) );
$wp->writeSchema( $schema );
$issued = $issue();
$ticket = json_decode( wp_remote_retrieve_body( $issued ), true )['data'] ?? array();
eq( 'a configured S3 bucket issues a PUT grant', array( wp_remote_retrieve_response_code( $issued ), $ticket['method'] ?? null ), array( 200, 'PUT' ) );
$put = static fn () => wp_remote_request(
	$ticket['url'],
	array(
		'method'  => 'PUT',
		'headers' => array( 'Content-Type' => 'application/octet-stream' ),
		'body'    => $binary,
	)
);
$sent    = $put();
$receipt = json_decode( wp_remote_retrieve_body( $sent ), true )['data'] ?? array();
eq( 'the S3 receipt describes the complete binary body', array( wp_remote_retrieve_response_code( $sent ), $receipt['size'] ?? null, $receipt['sha256'] ?? null ), array( 201, $spec['size'], $spec['sha256'] ) );
$retry = $put();
eq( 'a replay returns the same receipt and leaves one stored object', array( wp_remote_retrieve_response_code( $retry ), json_decode( wp_remote_retrieve_body( $retry ), true )['data'] ?? null, count( glob( "$store/object-*" ) ) ), array( 201, $receipt, 1 ) );
$meta = wp_remote_get( \SpacePress\Wp\Facade::url( '/files/archives/' . $receipt['id'] ), array( 'headers' => $auth ) );
$file = wp_remote_get( json_decode( wp_remote_retrieve_body( $meta ), true )['data']['url'] );
eq( 'the owner downloads exactly the bytes persisted to S3, including NULs', array( wp_remote_retrieve_response_code( $file ), wp_remote_retrieve_body( $file ) ), array( 200, $binary ) );
$wp->stopServer();
unlink( "$store/log" );

// One client keeps its connection to the store open across requests, as S3 does. Its host is
// resolved and checked once: a later answer (S3 rotates its addresses) neither moves the pin away
// from the open connection nor fails the next request.
touch( "$store/keepalive" );
$answers = 0;
add_filter(
	'sp_fetch_resolve',
	static function ( $answer, $host ) use ( &$answers ) {
		return 'rotating.test' === $host ? array( 0 === $answers++ % 2 ? '127.0.0.1' : '127.0.0.2' ) : $answer;
	},
	10,
	2
);
add_filter( 'sp_fetch_allow_address', static fn ( $open, $address, $host ) => $open || ( 'rotating.test' === $host && in_array( $address, array( '127.0.0.1', '127.0.0.2' ), true ) ), 10, 3 );
$client = $s3( "http://rotating.test:$port" );
eq( 'a client reading through a kept-alive connection survives a rotating DNS answer', array( $read( $client, 'a' ), $read( $client, 'b' ), $read( $client, 'c' ) ), array( 'stored-bytes', 'stored-bytes', 'stored-bytes' ) );
eq( '…resolving its host once', $answers, 1 );
unset( $client );
unlink( "$store/keepalive" );
unlink( "$store/log" );

// An endpoint given as a public IPv6 literal connects to that address (nothing to resolve); `::1`
// stands in for a public address, opened as above.
$port6 = $serve( '[::1]' );
add_filter( 'sp_fetch_allow_address', static fn ( $open, $address, $host ) => $open || ( '::1' === $host && '::1' === $address ), 10, 3 );
eq( 'an IPv6-literal S3 endpoint streams the object', $read( $s3( "http://[::1]:$port6" ), 'k' ), 'stored-bytes' );
eq( '…through one GET', $requests(), array( 'GET /bucket/k HTTP/1.1' ) );
// The client is handed no resolve entry for an IP literal (libcurl can't parse an IPv6 literal as a
// CURLOPT_RESOLVE host and fails the request), and a pinned name for a host name.
$handed = array();
$egress = new \SpacePress\Media\S3Egress(
	new \SpacePress\Vendor\Symfony\Component\HttpClient\MockHttpClient(
		static function ( string $method, string $url, array $options ) use ( &$handed ) {
			$handed[] = $options['resolve'] ?? null;
			return new \SpacePress\Vendor\Symfony\Component\HttpClient\Response\MockResponse( 'ok' );
		}
	)
);
$egress->request( 'GET', 'http://[::1]/bucket/k' )->getContent();
$egress->request( 'GET', 'http://storage.test/bucket/k' )->getContent();
eq( 'S3 egress pins a host name but hands an IP literal no resolve entry', $handed, array( null, array( 'storage.test' => '127.0.0.1' ) ) );

// WP Cloud's public uploads edge accepts Photon arguments on the original site's URL.
eq( 'ordinary WordPress uses local files without Jetpack', \SpacePress\Wp\Media\ImageCdn::active(), false );
$download_headers = array(
	'X-aCcEl-ReDiReCt'  => '/internal/file',
	'X-Accel-Buffering' => 'no',
);
eq( 'self-hosted downloads retain Nginx headers', \SpacePress\Response::raw( 'file', 200, $download_headers )->headers, $download_headers );
define( 'ATOMIC_SITE_ID', '12345' );
eq(
	'WP Cloud removes internal redirects before WordPress reads operation headers',
	\SpacePress\Response::raw( 'file', 200, $download_headers )->headers,
	array( 'X-Accel-Buffering' => 'no' )
);
eq( 'WP Cloud advertises image transforms without Jetpack', \SpacePress\Wp\Media\ImageCdn::active(), true );
add_image_size( 'theme_square', 120, 120, true );
[$s, $native] = $upload( $png( 400, 200 ), 'native.png' );
$id           = $native['id'];
$url          = $native['url'];
$file         = $on_disk( $url );
$version      = filemtime( $file );
eq(
	'WP Cloud serves named crops and fits on the original host and leaves small originals alone',
	array( $s, array_column( $native['sizes'], 'url' ) ),
	array( 201, array( "$url?crop=100px,0px,200px,200px&resize=100,100&ver=$version", "$url?fit=200,100&ver=$version", $url ) )
);
eq( 'themes see the same crop and intermediate flag', wp_get_attachment_image_src( $id, 'sp_thumb' ), array( $native['sizes']['thumb']['url'], 100, 100, true ) );
eq( 'a theme requesting a larger size gets the original', wp_get_attachment_image_src( $id, 'sp_huge' ), array( $url, 400, 200, false ) );
$moved = $wp->call( 'PATCH', "/media/$id", $focal, 'editor' )[1];
eq( 'changing the focal point updates only the cover URL', array( $moved['sizes']['thumb']['url'], $moved['sizes']['wide'] ), array( "$url?crop=0px,0px,200px,200px&resize=100,100&ver=$version", $native['sizes']['wide'] ) );
eq( 'themes follow the changed focal point', wp_get_attachment_image_src( $id, 'sp_thumb' )[0], $moved['sizes']['thumb']['url'] );
$responsive = wp_get_attachment_image_srcset( $id, 'sp_thumb' );
check( 'each responsive candidate keeps the focal crop even with same-ratio theme thumbnails', is_string( $responsive ) && str_contains( $responsive, "$url?crop=0px,0px,200px,200px&resize=120,120&ver=$version 120w" ) && ! str_contains( $responsive, '-120x120' ), $responsive );
check( 'a theme thumbnail keeps its own responsive candidates', str_contains( (string) wp_get_attachment_image_srcset( $id, 'theme_square' ), 'native-120x120.png' ) );
wp_update_image_subsizes( $id );
$meta = wp_get_attachment_metadata( $id );
check( 'uploads, focal changes and missing-size regeneration keep core thumbnails and skip local SpacePress files', isset( $meta['sizes']['thumbnail'] ) && ! isset( $meta['sizes']['sp_thumb'] ) && ! isset( $meta['sizes']['sp_wide'] ) && array() === glob( dirname( $file ) . '/native-sp_*' ) );
touch( $file, $version + 10 );
clearstatcache( true, $file );
eq( 'replacing the source at the same path changes the transformed URL', \SpacePress\db()->media()->get( $id )['sizes']['wide']['url'], "$url?fit=200,100&ver=" . ( $version + 10 ) );

foreach ( array( 'https://other.example/wp-content/uploads/native.png', "$url?signature=opaque", home_url( '/__spacefast/content-media/_v/preview/native.png' ) ) as $other_url ) {
	$redirect = static fn () => $other_url;
	add_filter( 'wp_get_attachment_url', $redirect );
	eq( 'remote, signed and preview URLs stay unchanged', \SpacePress\db()->media()->get( $id )['sizes']['thumb']['url'], $other_url );
	remove_filter( 'wp_get_attachment_url', $redirect );
}
$private_parent = wp_insert_post( array( 'post_title' => 'Private', 'post_status' => 'private' ) );
wp_update_post( array( 'ID' => $id, 'post_parent' => $private_parent ) );
eq( 'an attachment of a private post never uses native transforms', \SpacePress\db()->media()->get( $id )['sizes']['thumb']['url'], $url );
wp_update_post( array( 'ID' => $id, 'post_parent' => 0 ) );
foreach ( array( 'blog_public' => -1, 'wpcom_public_coming_soon' => 1, 'wpcom_coming_soon' => 1 ) as $option => $value ) {
	$private = static fn () => $value;
	add_filter( "pre_option_$option", $private );
	eq( "$option switches native transforms off", \SpacePress\Wp\Media\ImageCdn::active(), false );
	remove_filter( "pre_option_$option", $private );
}

// An enabled Jetpack Image CDN still owns both URL rewriting and the image_downsize hook.
class MediaTestJetpack {
	public static bool $enabled = true;

	public static function is_enabled(): bool {
		return self::$enabled;
	}

	public static function cdn_url( string $url, array $args ): string {
		$args = apply_filters( 'jetpack_photon_pre_args', array( 'crop' => 'overridden' ) + $args, $url );
		return add_query_arg( $args, 'https://cdn.example/' . basename( $url ) );
	}
}
class_alias( MediaTestJetpack::class, 'Automattic\Jetpack\Image_CDN\Image_CDN' );
class_alias( MediaTestJetpack::class, 'Automattic\Jetpack\Image_CDN\Image_CDN_Core' );
eq( 'Jetpack takes priority and keeps the focal rectangle', \SpacePress\db()->media()->get( $id )['sizes']['thumb']['url'], 'https://cdn.example/native.png?crop=0px,0px,200px,200px&resize=100,100' );
eq( 'native transforms leave the Jetpack image hook alone', apply_filters( 'image_downsize', false, $id, 'sp_thumb' ), false );
MediaTestJetpack::$enabled = false;

define( 'AT_PRIVACY_MODEL', 'wp_uploads' );
$guarded = $upload( $png( 400, 200 ), 'protected.png' )[1];
check( 'protected WP Cloud uploads keep local renditions', ! \SpacePress\Wp\Media\ImageCdn::active() && isset( wp_get_attachment_metadata( $guarded['id'] )['sizes']['sp_thumb'] ) && is_file( $on_disk( $guarded['sizes']['thumb']['url'] ) ) );

// Finding 4: WpMedia::list() inside a transaction preserves WordPress filter equivalence and deterministic meta ordering.
$conn         = \SpacePress\Wp\Plugin::instance()->connection();
$guarded_id   = (int) $guarded['id'];
$in_tx_normal = $conn->transaction( static fn () => \SpacePress\db()->media()->list( array( 'where' => array( 'id' => $guarded_id ) ) ) );
eq( 'WpMedia::list() inside tx matches get() without external filters', $in_tx_normal[0]['sizes']['thumb']['url'], $guarded['sizes']['thumb']['url'] );

$meta_filter = static fn ( mixed $value, int $object_id, string $meta_key ): mixed => ( $object_id === $guarded_id && '_wp_attachment_image_alt' === $meta_key ) ? 'filtered-alt' : $value;
add_filter( 'get_post_metadata', $meta_filter, 10, 3 );
$in_tx_meta = $conn->transaction( static fn () => \SpacePress\db()->media()->list( array( 'where' => array( 'id' => $guarded_id ) ) ) );
remove_filter( 'get_post_metadata', $meta_filter, 10 );
eq( 'WpMedia::list() inside tx honors get_post_metadata filter', $in_tx_meta[0]['alt'], 'filtered-alt' );

$downsize_filter = static fn ( mixed $out, int $att_id, mixed $size ): mixed => ( $att_id === $guarded_id && 'sp_thumb' === $size ) ? array( 'https://override.example/custom-thumb.png', 111, 222, true ) : $out;
add_filter( 'image_downsize', $downsize_filter, 10, 3 );
$in_tx_downsize = $conn->transaction( static fn () => \SpacePress\db()->media()->list( array( 'where' => array( 'id' => $guarded_id ) ) ) );
remove_filter( 'image_downsize', $downsize_filter, 10 );
eq( 'WpMedia::list() inside tx honors external image_downsize filter', $in_tx_downsize[0]['sizes']['thumb']['url'], 'https://override.example/custom-thumb.png' );

finish( 'media_test' );
