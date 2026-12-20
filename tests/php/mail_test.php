<?php

declare(strict_types=1);

/*
 * mail.send from "spacepress/server" on an in-process WordPress (tests/php/wp.php): message
 * normalization, header and address safety, the transactional queue, wp_mail hand-off arguments,
 * the host transport filter and retries. Delivery is drained through Action Scheduler.
 */

use SpacePress\HttpError;
use SpacePress\JsObject;
use SpacePress\Mail;

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

$schema                      = require dirname( __DIR__ ) . '/fixtures/blog/schema.php';
$schema['actions']['notify'] = array(
	'input'      => array(
		'to'    => array(
			'type'    => 'text',
			'notNull' => true,
		),
		'fail'  => array( 'type' => 'boolean' ),
		'files' => array( 'type' => 'json' ),
	),
	'handler'    => 'action__notify',
	'access'     => array( 'role' => 'anyone' ),
	'agents'     => false,
	'idempotent' => false,
	'signature'  => null,
);
$functions                   = file_get_contents( dirname( __DIR__ ) . '/fixtures/blog/functions.php' ) . <<<'PHP'

function action__notify($ctx, \SpacePress\JsObject $input)
{
    $queued = \SpacePress\Mail::send(new \SpacePress\JsObject(['to' => $input->p['to'], 'subject' => 'Hello', 'text' => 'plain', 'html' => '<p>rich</p>', 'attachments' => $input->p['files'] ?? null]));
    if (($input->p['fail'] ?? false) === true) {
        throw new \SpacePress\HttpError(409, 'rolled_back', 'after queueing');
    }
    return $queued->p['id'];
}
PHP;

$wp = wpSite(
	'mail',
	array(
		'schema'    => $schema,
		'functions' => $functions,
	)
);
// The in-process site answers on a dotless host, which is no sending domain; name one.
\SpacePress\Env::isolate( array( 'SP_MAIL_SENDER_DOMAIN' => 'Example.Test' ) );
$jobs    = static fn () => $wp->sql( "SELECT `id`, `state`, `attempts`, `lastError` FROM {prefix}sp__jobs WHERE `job` = 'spacepress.mail' ORDER BY `createdAt`, `id`" );
$drain   = static fn () => ActionScheduler_QueueRunner::instance()->run( 'SpacePress tests' );
$refusal = static function ( mixed $message ): string {
	try {
		Mail::payload( $message );
		return 'ok';
	} catch ( HttpError $e ) {
		return $e->pointer . ' ' . $e->getMessage();
	}
};

// ---- normalization, field for field
eq(
	'addresses coerce to { email, name? } lists and trim; text and html both travel',
	Mail::payload(
		array(
			'from'    => ' app@example.test ',
			'to'      => 'a@example.test',
			'subject' => 'S',
			'text'    => 't',
			'html'    => '<b>h</b>',
			'cc'      => array(
				array(
					'email' => 'c@example.test',
					'name'  => 'Cé',
				),
			),
			'replyTo' => 'r@example.test',
		)
	),
	array(
		'from'    => array( 'email' => 'app@example.test' ),
		'to'      => array( array( 'email' => 'a@example.test' ) ),
		'subject' => 'S',
		'text'    => 't',
		'html'    => '<b>h</b>',
		'cc'      => array(
			array(
				'email' => 'c@example.test',
				'name'  => 'Cé',
			),
		),
		'replyTo' => array( 'email' => 'r@example.test' ),
	)
);
eq(
	'a field holding undefined is a field left out, in the message and in an address',
	Mail::payload(
		\SpacePress\Seam::toPhp(
			new JsObject(
				array(
					'from'    => 'app@example.test',
					'to'      => new JsObject(
						array(
							'email' => 'a@example.test',
							'name'  => \SpacePress\JsUndefined::Value,
						)
					),
					'subject' => 'S',
					'text'    => 't',
					'replyTo' => \SpacePress\JsUndefined::Value,
					'cc'      => \SpacePress\JsUndefined::Value,
					'headers' => \SpacePress\JsUndefined::Value,
				)
			)
		)
	),
	array(
		'from'    => array( 'email' => 'app@example.test' ),
		'to'      => array( array( 'email' => 'a@example.test' ) ),
		'subject' => 'S',
		'text'    => 't',
	)
);
$sender = static function ( string $configured, string $host, bool $local ): string {
	try {
		return Mail::sender( $configured, $host, $local )['email'];
	} catch ( HttpError $e ) {
		return $e->pointer . ' ' . $e->getMessage();
	}
};
eq(
	'the default sender is noreply@ the configured domain, else the site host; a local site on a host that is no mail domain uses the reserved name',
	array( $sender( 'Example.Test', '127.0.0.1', false ), $sender( '', 'kitchen.example', false ), $sender( '', '127.0.0.1', true ), $sender( '', 'localhost', true ) ),
	array( 'noreply@example.test', 'noreply@kitchen.example', Mail::LOCAL_SENDER, Mail::LOCAL_SENDER )
);
eq(
	'anywhere else, a host that is no mail domain is refused with what to set',
	array( $sender( '', '127.0.0.1', false ), $sender( 'localhost', 'kitchen.example', true ) ),
	array(
		'/from This site\'s host (127.0.0.1) is not a domain email can be sent from. Set `from` on the message, or set SP_MAIL_SENDER_DOMAIN to the sending domain.',
		'/from SP_MAIL_SENDER_DOMAIN (localhost) is not a domain email can be sent from. Set `from` on the message, or set SP_MAIL_SENDER_DOMAIN to the sending domain.',
	)
);
eq(
	'bad messages are refused at send, with a pointer',
	array_map(
		$refusal,
		array(
			null,
			array(
				'to'   => 'a@example.test',
				'text' => 'x',
			),
			array(
				'to'      => 'a@example.test',
				'subject' => "two\r\nlines",
				'text'    => 'x',
			),
			array(
				'to'      => 'a@example.test',
				'subject' => 'S',
			),
			array(
				'to'      => array(),
				'subject' => 'S',
				'text'    => 'x',
			),
			array(
				'to'      => 'not-an-address',
				'subject' => 'S',
				'text'    => 'x',
			),
			array(
				'to'      => 'a,b@example.test',
				'subject' => 'S',
				'text'    => 'x',
			),
			array(
				'to'      => array(
					'email' => 'a@example.test',
					'name'  => "Evil\r\nBcc: x@example.test",
				),
				'subject' => 'S',
				'text'    => 'x',
			),
			array(
				'to'      => 'a@example.test',
				'subject' => 'S',
				'text'    => 'x',
				'headers' => array( 'Bcc' => 'x@example.test' ),
			),
			array(
				'to'      => 'a@example.test',
				'subject' => 'S',
				'text'    => 'x',
				'headers' => array( 'X-Ok' => "v\nInjected: 1" ),
			),
			array(
				'to'      => array_fill( 0, 51, 'a@example.test' ),
				'subject' => 'S',
				'text'    => 'x',
			),
			array(
				'to'      => 'a@example.test',
				'subject' => 'S',
				'text'    => 'x',
				'path'    => '/note.txt',
			),
		)
	),
	array(
		' A message object is required.',
		'/subject Message subject is required and must be one line.',
		'/subject Message subject is required and must be one line.',
		'/text Message must carry text, html, or both.',
		'/to At least one address is required.',
		'/to/0 Not a valid email address.',
		'/to/0 Not a valid email address.',
		'/to/0/name A display name is one line of UTF-8.',
		'/headers/Bcc Header Bcc is not a header a message may set.',
		'/headers/X-Ok Header X-Ok must be a single-line string.',
		'/to A message may have at most 50 recipients.',
		'/path Unknown message field path.',
	)
);
$message = array(
	'to'      => 'a@example.test',
	'subject' => 'Receipt',
	'text'    => 'Attached',
);
$file    = array(
	'filename'      => 'receipt.pdf',
	'contentType'   => 'application/pdf',
	'contentBase64' => base64_encode( "\0\xff\xfePDF" ),
);
$note    = array(
	'filename'      => 'Résumé (1).txt',
	'contentType'   => 'text/plain',
	'contentBase64' => 'SGk=',
);
foreach ( array( null, array(), \SpacePress\JsUndefined::Value ) as $absent ) {
	check( 'no attachments keeps the old host payload', ! isset( Mail::payload( $message + array( 'attachments' => $absent ) )['attachments'] ) );
}
$reject_files = static function ( string $label, mixed $files, string $suffix = '' ) use ( $message ): void {
	problem( $label, static fn () => Mail::send( $message + array( 'attachments' => $files ) ), 422, 'invalid_input', '/attachments' . $suffix );
};
$reject_files( 'a list is required', $file );
$reject_files( 'at most ten attachments', array_fill( 0, 11, $file ) );
$reject_files( 'no paths', array( 'file.txt' ), '/0' );
$reject_files( 'unknown attachment fields', array( $file + array( 'path' => '/etc/hosts' ) ), '/0' );
foreach ( array(
	'filename'      => array( null, '', '..', '../file', 'a/b', 'a\\b', "a\0b", "a\r\nBcc: other", 'a"b', 'a.', str_repeat( 'x', 256 ) ),
	'contentType'   => array( null, 'text', 'text/*', 'text/plain; charset=UTF-8', "text/plain\n", "a/b\r\nX: y" ),
	'contentBase64' => array( null, 123, '', 'data:text/plain;base64,SGk=', 'AA_=', "SGk=\n", 'SGk', 'SGm=', '!!!!' ),
) as $key => $invalid ) {
	foreach ( $invalid as $bad ) {
		$reject_files( "invalid $key", array( $file, array( $key => $bad ) + $note ), '/1/' . $key );
	}
}
$mib   = 1024 * 1024;
$large = static fn ( int $size ) => array( 'contentBase64' => base64_encode( str_repeat( "\xff", $size ) ) ) + $file;
$reject_files( 'one byte over the decoded limit, even with the same encoded length', array( $large( $mib + 1 ) ), '/0/contentBase64' );
$reject_files( 'oversized encoded input', array( $large( $mib + 3 ) ), '/0/contentBase64' );
$pair = array( $large( $mib ), array( 'filename' => 'second.pdf' ) + $large( $mib ) );
$reject_files( 'over the decoded total across files', array( ...$pair, array( 'contentBase64' => 'AA==' ) + $note ) );
eq( 'validation never queues a job', $jobs(), array() );

eq(
	'wp_mail arguments: encoded display names, html with a text alternative, custom headers last',
	Mail::wpMailArguments(
		Mail::payload(
			array(
				'from'    => array(
					'email' => 'app@example.test',
					'name'  => 'SpacePress, Inc.',
				),
				'to'      => array( 'a@example.test' ),
				'subject' => 'S',
				'text'    => 'alt',
				'html'    => '<p>h</p>',
				'bcc'     => array( 'b@example.test' ),
				'headers' => array( 'X-App' => 'first' ),
			)
		)
	),
	array(
		'to'      => array( 'a@example.test' ),
		'subject' => 'S',
		'message' => '<p>h</p>',
		'headers' => array(
			'From: =?UTF-8?B?' . base64_encode( 'SpacePress, Inc.' ) . '?= <app@example.test>',
			'Reply-To: =?UTF-8?B?' . base64_encode( 'SpacePress, Inc.' ) . '?= <app@example.test>',
			'Bcc: b@example.test',
			'Content-Type: text/html; charset=UTF-8',
			'X-App: first',
		),
		'alt'     => 'alt',
	)
);
eq(
	'from defaults to noreply@ the sending domain',
	Mail::payload(
		array(
			'to'      => 'a@example.test',
			'subject' => 'S',
			'text'    => 'x',
		)
	)['from'],
	array( 'email' => 'noreply@example.test' )
);

// ---- transactional queue: a rollback sends nothing
$sent    = array();
$capture = static function ( $short, array $atts ) use ( &$sent ) {
	$sent[] = $atts;
	return true;
};
remove_all_filters( 'pre_wp_mail' );
add_filter( 'pre_wp_mail', $capture, 10, 2 );
[$status] = $wp->handle(
	'POST',
	'/actions/notify',
	json_encode(
		array(
			'to'    => 'rolled@example.test',
			'files' => array( $file ),
			'fail'  => true,
		)
	)
);
eq( 'a handler that throws after send queues nothing', array( $status, count( $jobs() ) ), array( 409, 0 ) );
[$status, , $raw] = $wp->handle( 'POST', '/actions/notify', json_encode( array( 'to' => 'ok@example.test' ) ) );
$id               = json_decode( $raw, true )['data'];
eq( 'send returns the queued delivery id and nothing is sent before the queue runs', array( $status, $jobs()[0]['id'] === $id, $sent ), array( 200, true, array() ) );
$drain();
eq(
	'the queue hands the message to wp_mail once',
	array( count( $sent ), $sent[0]['to'], $sent[0]['subject'], $sent[0]['message'], $jobs()[0]['state'] ),
	array( 1, array( 'ok@example.test' ), 'Hello', '<p>rich</p>', 'done' )
);

// ---- one PHPMailer serves the whole queue run: a text alternative never carries over
// WordPress's own mailer; preSend() builds each message, nothing is sent.
remove_all_filters( 'pre_wp_mail' );
$bodies = array();
add_action(
	'phpmailer_init',
	static function ( $mailer ): void {
		$mailer->isSendmail();
		$mailer->Sendmail = '/usr/bin/true';
	},
	PHP_INT_MIN
);
add_action(
	'phpmailer_init',
	static function ( $mailer ) use ( &$bodies ): void {
		$bodies[] = array(
			'to'  => array_keys( $mailer->getAllRecipientAddresses() )[0],
			'alt' => $mailer->AltBody,
		);
	},
	PHP_INT_MAX
);
// The queued job input is the normalized message send() stores.
$rich  = static fn ( string $to ) => array(
	'message' => Mail::payload(
		array(
			'to'      => $to,
			'subject' => 'S',
			'html'    => '<p>rich</p>',
			'text'    => "private text for $to",
		)
	),
);
$plain = static fn ( string $to ) => array(
	'message' => Mail::payload(
		array(
			'to'      => $to,
			'subject' => 'S',
			'html'    => '<p>html only</p>',
		)
	),
);
Mail::deliver( $rich( 'first@example.test' ), array() );
Mail::deliver( $plain( 'second@example.test' ), array() );
eq(
	'a later html-only message does not inherit the previous message\'s text part',
	$bodies,
	array(
		array(
			'to'  => 'first@example.test',
			'alt' => 'private text for first@example.test',
		),
		array(
			'to'  => 'second@example.test',
			'alt' => '',
		),
	)
);
global $phpmailer;
eq( 'the shared mailer is left as it was found', $phpmailer->AltBody, '' );

// WordPress builds real MIME with in-memory parts. A plugin's nested mail must not see them.
$nested = static function ( $atts ) {
	if ( 'Receipt' === $atts['subject'] ) {
		wp_mail( 'nested@example.test', 'Nested', 'Unrelated' );
	}
	return $atts;
};
$parts = array();
add_filter( 'wp_mail', $nested );
add_action(
	'phpmailer_init',
	static function ( $mailer ) use ( &$parts ): void {
		$parts[] = array_map( static fn ( $a ) => array( $a[0], $a[1], $a[4], $a[5] ), $mailer->getAttachments() );
	},
	PHP_INT_MAX
);
Mail::deliver( array( 'message' => Mail::payload( $message + array( 'attachments' => array( $file, $note ) ) ) ), array() );
remove_filter( 'wp_mail', $nested );
$mime = $phpmailer->getSentMIMEMessage();
check( 'the text-only body and binary file form a MIME message', str_contains( $mime, 'multipart/mixed' ) && str_contains( $mime, 'Content-Type: application/pdf' ) && str_contains( $mime, $file['contentBase64'] ) );
Mail::deliver( $plain( 'after@example.test' ), array() );
eq(
	'only the intended message has the two string attachments, in order',
	$parts,
	array( array(), array( array( "\0\xff\xfePDF", 'receipt.pdf', 'application/pdf', true ), array( 'Hi', 'Résumé (1).txt', 'text/plain', true ) ), array() )
);

// A send during phpmailer_init happens after WordPress has populated the
// outer mailer's recipients. Test callbacks both before and after configuration.
foreach ( array( 5, 15 ) as $priority ) {
	$inside_init = static function ( $mailer ): void {
		if ( 'S' === $mailer->Subject ) {
			wp_mail( 'nested@example.test', 'Nested', 'Unrelated' );
		}
	};
	$bodies = array();
	$parts  = array();
	add_action( 'phpmailer_init', $inside_init, $priority );
	$outer = $rich( 'outer@example.test' );
	$outer['message']['attachments'] = array( $file );
	Mail::deliver( $outer, array() );
	remove_action( 'phpmailer_init', $inside_init, $priority );
	$mime = $GLOBALS['phpmailer']->getSentMIMEMessage();
	check(
		"the shared mailer contains the outer message after nested delivery at priority $priority",
		str_contains( $mime, 'outer@example.test' ) && ! str_contains( $mime, 'nested@example.test' ) && str_contains( $mime, $file['contentBase64'] )
	);
	eq(
		"nested initialization at priority $priority keeps recipients and alternative text separate",
		$bodies,
		array(
			array( 'to' => 'nested@example.test', 'alt' => '' ),
			array( 'to' => 'outer@example.test', 'alt' => 'private text for outer@example.test' ),
		)
	);
	eq(
		"only the outer recipient receives the attachment at priority $priority",
		$parts,
		array( array(), array( array( "\0\xff\xfePDF", 'receipt.pdf', 'application/pdf', true ) ) )
	);
}

// The deployment plugin also registers a fallback transport for older builds.
require_once dirname( __DIR__, 2 ) . '/runtime/spacepress-plugin/src/Mount.php';
add_filter( 'sp_mail_transport', array( \SpacePressPlugin\Mount::class, 'mail' ), PHP_INT_MAX, 2 );
$wp->handle( 'POST', '/actions/notify', json_encode( array( 'to' => 'plugin@example.test', 'files' => array( $file ) ) ) );
$drain();
eq( 'plugin delivery keeps the alternative and attachment', array( $phpmailer->AltBody, end( $parts ) ), array( 'plain', array( array( "\0\xff\xfePDF", 'receipt.pdf', 'application/pdf', true ) ) ) );
remove_all_filters( 'sp_mail_transport' );
remove_all_actions( 'phpmailer_init' );
add_filter( 'pre_wp_mail', $capture, 10, 2 );

// ---- a host transport at priority 0 is still the transport (has_filter() answers 0)
$first = array();
add_filter(
	'sp_mail_transport',
	static function ( $accepted, array $payload ) use ( &$first ) {
		$first[] = $payload['to'][0]['email'];
		return true;
	},
	0,
	2
);
$sent = array();
Mail::deliver( $plain( 'first@example.test' ), array() );
eq( 'a priority-0 transport receives the message and wp_mail is not used', array( $first, $sent ), array( array( 'first@example.test' ), array() ) );
remove_all_filters( 'sp_mail_transport' );

// ---- the host transport replaces wp_mail and a refusal is retried
$offered = array();
$accept  = false;
add_filter(
	'sp_mail_transport',
	static function ( $accepted, array $payload ) use ( &$offered, &$accept ) {
		$offered[] = $payload;
		return $accept;
	},
	10,
	2
);
[, , $raw] = $wp->handle( 'POST', '/actions/notify', json_encode( array( 'to' => 'host@example.test', 'files' => array( $file, $note ) ) ) );
$sent      = array();
$drain();
$row = array_values( array_filter( $jobs(), static fn ( $j ) => $j['id'] === json_decode( $raw, true )['data'] ) )[0];
eq(
	'a refusing host transport fails the attempt for a retry, and wp_mail is never used',
	array( count( $offered ), $offered[0]['to'], $row['state'], (int) $row['attempts'], str_contains( (string) $row['lastError'], 'did not accept' ), $sent ),
	array( 1, array( array( 'email' => 'host@example.test' ) ), 'failed', 1, true, array() )
);
$accept = true;
$wp->sql( "UPDATE {prefix}sp__jobs SET `runAt` = '2000-01-01T00:00:00.000Z' WHERE `id` = ?", array( $row['id'] ) );
\SpacePress\Jobs\Runner::run( $row['id'] );
eq( 'the retry reaches the host transport and completes', array( count( $offered ), $wp->sql( 'SELECT `state` FROM {prefix}sp__jobs WHERE `id` = ?', array( $row['id'] ) )[0]['state'] ), array( 2, 'done' ) );

eq( 'both attempts receive identical base64 descriptors', array_column( $offered, 'attachments' ), array( array( $file, $note ), array( $file, $note ) ) );
Mail::send( $message + array( 'attachments' => $pair ) );
$drain();
check( 'the full decoded limit survives job serialization and delivery', ( $offered[2]['attachments'] ?? null ) === $pair );

// ---- the host transport is optional: a transport that takes nothing leaves the message to wp_mail
remove_all_filters( 'sp_mail_transport' );
$declined = array();
add_filter(
	'sp_mail_transport',
	static function ( $accepted, array $payload ) use ( &$declined ) {
		$declined[] = $payload['to'][0]['email'];
		return $accepted;
	},
	10,
	2
);
$sent = array();
Mail::deliver( $plain( 'passthrough@example.test' ), array() );
eq(
	'a transport that answers null is asked, then wp_mail sends the message',
	array( $declined, array_column( $sent, 'to' ) ),
	array( array( 'passthrough@example.test' ), array( array( 'passthrough@example.test' ) ) )
);
remove_all_filters( 'sp_mail_transport' );

// ---- a managed build with no host transport sends through wp_mail (WP Cloud, Pressable, VIP mail)
$managed = new \ReflectionProperty( \SpacePress\Wp\Runtime::class, 'managed' );
$managed->setValue( null, true );
try {
	$sent = array();
	Mail::deliver( $plain( 'managed@example.test' ), array() );
	eq( 'a managed build without sp_mail_transport hands the message to wp_mail', array( \SpacePress\Wp\Runtime::managed(), array_column( $sent, 'to' ) ), array( true, array( array( 'managed@example.test' ) ) ) );
	// ...and a refusing wp_mail is still a failed attempt for the runner to retry.
	remove_all_filters( 'pre_wp_mail' );
	add_filter( 'pre_wp_mail', static fn () => false );
	$refused = null;
	try {
		Mail::deliver( $plain( 'refused@example.test' ), array() );
	} catch ( \RuntimeException $e ) {
		$refused = $e->getMessage();
	}
	eq( 'a managed build whose wp_mail refuses fails the attempt', $refused, 'Mail transport did not accept the message' );
} finally {
	$managed->setValue( null, false );
}

finish( 'mail' );
