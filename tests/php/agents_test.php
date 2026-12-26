<?php

declare(strict_types=1);

/*
 * Build examples/agent-support with --out /tmp/agent-runtime-built --frozen.
 * SP_AGENT_BUILD=/tmp/agent-runtime-built tests/php/run.sh agents
 * The build pins the Agents API plugin. Only the provider transport is deterministic.
 */

use SpacePress\App;
use SpacePress\HttpError;
use SpacePress\Wp\Facade;
use WordPress\AiClient\Messages\DTO\MessagePart;
use WordPress\AiClient\Messages\DTO\ModelMessage;
use WordPress\AiClient\Providers\DTO\ProviderMetadata;
use WordPress\AiClient\Providers\Enums\ProviderTypeEnum;
use WordPress\AiClient\Providers\Models\DTO\ModelMetadata;
use WordPress\AiClient\Results\DTO\Candidate;
use WordPress\AiClient\Results\DTO\GenerativeAiResult;
use WordPress\AiClient\Results\DTO\TokenUsage;
use WordPress\AiClient\Results\Enums\FinishReasonEnum;
use WordPress\AiClient\Tools\DTO\FunctionCall;

require __DIR__ . '/wp.php';
require __DIR__ . '/harness.php';

// Exit after WordPress commits the mutation, before the conversation can save the result.
// Running in a child leaves the interrupted request's lease and recovery action intact.
if ( 'interrupt' === ( $argv[1] ?? '' ) ) {
	wpDefine( $argv[2] );
	require ABSPATH . 'wp-settings.php';
	wp_set_current_user( (int) $argv[3] );
	add_action(
		'wp_after_execute_ability',
		static function ( string $name ): void {
			if ( 'agent-support/flag-order' === $name ) {
				exit( 75 );
			}
		}
	);
	add_filter( 'wp_agent_provider_turn_dispatch', static fn () => static fn () => new WP_Error( 'unexpected_turn' ) );
	Facade::route( \SpacePress\Wp\Plugin::instance(), 'POST', '/agents/support', array(), $argv[4] );
	exit( 1 );
}

if ( 'upgrading' === ( $argv[1] ?? '' ) ) {
	wpDefine( $argv[2] );
	require ABSPATH . 'wp-settings.php';
	\SpacePress\Wp\Plugin::instance()->refuse( 'Storage upgrade in progress.' );
	do_action_ref_array( 'sp_agent_recover', json_decode( $argv[3], true, 512, JSON_THROW_ON_ERROR ) );
	exit( 0 );
}

$build = getenv( 'SP_AGENT_BUILD' );
if ( ! $build || ! is_file( "$build/spacepress-manifest.json" ) ) {
	throw new RuntimeException( 'Set SP_AGENT_BUILD to the built agent-support wp-content directory.' );
}
$site = wpSite( 'agents', array( 'wpContent' => realpath( $build ) ) );

function agent_answer( FunctionCall|string $part ): GenerativeAiResult {
	$reason = $part instanceof FunctionCall ? FinishReasonEnum::toolCalls() : FinishReasonEnum::stop();
	return new GenerativeAiResult(
		wp_generate_uuid4(),
		array( new Candidate( new ModelMessage( array( new MessagePart( $part ) ) ), $reason ) ),
		new TokenUsage( 0, 0, 0 ),
		new ProviderMetadata( 'test', 'Test', ProviderTypeEnum::server() ),
		new ModelMetadata( 'orders', 'Orders', array(), array() )
	);
}

add_filter(
	'wp_agent_provider_turn_dispatch',
	static fn () => static function ( array $turn ): GenerativeAiResult {
		$part     = $turn['prompt_parts'][0];
		$response = $part->getFunctionResponse();
		if ( null !== $response ) {
			$call = end( $turn['history'] )->getParts()[0]->getFunctionCall();
			eq( 'A tool response matches the calling function and ID', array( $response->getName(), $response->getId() ), array( $call->getName(), $call->getId() ) );
			$payload = $response->getResponse();
			if ( ! $payload['success'] ) {
				return agent_answer( 'No change.' );
			}
			$result = $payload['result'];

			return agent_answer( $result['status'] ?? ( $result['flagged'] ? 'Flagged.' : 'Unflagged.' ) );
		}
		$args = array( 'orderId' => 7 );
		$tool = match ( $part->getText() ) {
			'Where is order 7?' => 'find__order',
			'Flag order 7.'     => 'flag__order',
			'What can you do?'  => null,
			default             => 'unlisted',
		};
		if ( null === $tool ) {
			eq( 'The model receives the compiled instructions', $turn['system_prompt'], file_get_contents( dirname( __DIR__, 2 ) . '/examples/agent-support/sp/instructions.md' ) );
			$names = array_map( static fn ( $declaration ) => $declaration->getName(), $turn['function_declarations'] );
			sort( $names );

			return agent_answer( implode( ', ', $names ) );
		}

		return agent_answer( new FunctionCall( wp_generate_uuid4(), $tool, $args ) );
	}
);

$request = static function ( ?array $turn = null ) use ( $site ): array {
	try {
		[$status, , $body] = Facade::route( $site->plugin(), null === $turn ? 'GET' : 'POST', '/agents/support', array(), null === $turn ? '' : wp_json_encode( $turn ) );
		$json              = json_decode( $body, true, 512, JSON_THROW_ON_ERROR );

		return array( $status, $json['data'] ?? $json );
	} catch ( HttpError $e ) {
		return array( $e->status, App::problem( $e ) );
	}
};
$flagged = static fn () => wp_get_ability( 'agent-support/find-order' )->execute( array( 'orderId' => 7 ) )['flagged'];
$ask     = static function ( string $message ) use ( $request ): array {
	[$status, $state] = $request( array( 'message' => $message ) );
	check( "Turn completed: $message", 200 === $status && false === ( $state['running'] ?? null ), $state );

	return $state;
};

$site->actAs( null );
eq( 'A visitor cannot read history', $request()[0], 401 );
eq( 'A visitor cannot start a turn', $request( array( 'message' => 'Where is order 7?' ) )[0], 401 );

$site->actAs( 'subscriber' );
$empty = $request();
eq( 'A new conversation has no history', $empty[1]['messages'], array() );
eq( 'The named agent is registered', wp_get_agent( 'spacepress-agent-support-support' )->get_label(), 'support' );
eq( 'Blank messages are refused', $request( array( 'message' => '   ' ) )[0], 422 );
eq( 'The raw message length is bounded', $request( array( 'message' => str_repeat( 'a', 4000 ) . ' ' ) )[0], 422 );
$tools = $ask( 'What can you do?' );
eq( 'Only the declared actions reach the model', end( $tools['messages'] )['content'], 'find__order, flag__order' );
$read = $ask( 'Where is order 7?' );
eq(
	'History includes the actual query result and omits the internal tool messages',
	$read['messages'],
	array(
		array(
			'role'    => 'user',
			'content' => 'What can you do?',
		),
		array(
			'role'    => 'assistant',
			'content' => 'find__order, flag__order',
		),
		array(
			'role'    => 'user',
			'content' => 'Where is order 7?',
		),
		array(
			'role'    => 'assistant',
			'content' => 'Order 7 left the warehouse on Tuesday.',
		),
	)
);

$unknown = $ask( 'Try a tool outside your list.' );
eq( 'An undeclared call returns an error to the model', end( $unknown['messages'] )['content'], 'No change.' );
eq( 'An undeclared call cannot create a pending action', $unknown['pending'], null );

$waiting = $ask( 'Flag order 7.' );
$pending = $waiting['pending'];
eq( 'A write first presents the proposed change', array( $pending['tool'], $pending['input']['orderId'], $flagged() ), array( 'flagOrder', 7, false ) );
eq( 'Reload keeps the full history and pending approval', $request(), array( 200, $waiting ) );
$decision = array(
	'approvalId' => $pending['id'],
	'decision'   => 'approve',
);
eq( 'The caller cannot replace stored inputs', $request( $decision + array( 'input' => array( 'orderId' => 8 ) ) )[0], 422 );
$site->actAs( 'editor' );
eq( 'A different user sees an empty conversation', $request(), $empty );
eq( "That user cannot approve on the shopper's behalf", $request( $decision )[0], 409 );
eq( 'Their own shipment remains unflagged', $flagged(), false );

$site->actAs( 'subscriber' );
eq( 'A new message cannot take the place of a decision', $request( array( 'message' => 'Flag order 7.' ) )[0], 409 );
$decision['decision'] = 'deny';
[$status, $denied]    = $request( $decision );
eq( 'Deny resumes without changing the shipment', array( $status, $denied['pending'], $flagged(), end( $denied['messages'] )['content'] ), array( 200, null, false, 'No change.' ) );

$next                 = $ask( 'Flag order 7.' );
$decision['decision'] = 'approve';
eq( 'An old approval cannot authorize the next request', $request( $decision )[0], 409 );
eq( 'No change occurred', $flagged(), false );
$decision['approvalId'] = $next['pending']['id'];
// Even a caller choosing the same key for the same action owns a different receipt.
$_SERVER['HTTP_IDEMPOTENCY_KEY'] = 'agent-' . $decision['approvalId'];
$direct = Facade::ability( $site->plugin(), 'flag-order', '{"orderId":7,"flagged":false}', 'Unknown tool.' );
unset( $_SERVER['HTTP_IDEMPOTENCY_KEY'] );
eq( 'A direct run can use the same key with its own inputs', $direct['flagged'], false );
[$status, $approved]    = $request( $decision );
eq( 'Approval applies the tool and resumes with its result', array( $status, $approved['pending'], $flagged(), end( $approved['messages'] )['content'] ), array( 200, null, true, 'Flagged.' ) );
$site->actAs( 'editor' );
eq( 'The flag belongs only to the shopper who approved', $flagged(), false );
$site->actAs( 'subscriber' );

// A later change must survive redelivery, even though setting the same flag twice looks harmless.
wp_get_ability( 'agent-support/flag-order' )->execute(
	array(
		'orderId' => 7,
		'flagged' => false,
	)
);
eq( 'The shopper clears the flag directly', $flagged(), false );
eq( 'A duplicate decision is rejected and leaves the newer state alone', array( $request( $decision )[0], $flagged() ), array( 409, false ) );
eq( 'Replay leaves the completed conversation unchanged', $request(), array( 200, $approved ) );

$next                   = $ask( 'Flag order 7.' );
$decision['approvalId'] = $next['pending']['id'];
$deliveries             = static fn () => as_get_scheduled_actions(
	array(
		'hook'     => 'sp_agent_recover',
		'status'   => 'pending',
		'per_page' => -1,
	)
);
$store = \AgentsAPI\Core\Database\Chat\WP_Agent_Conversation_Sessions::get_store();
$interrupt = static function ( array $decision ) use ( $site, $deliveries, $flagged, $request, $store ) {
	$before = $deliveries();
	$child  = proc_open( array( PHP_BINARY, '-d', 'memory_limit=512M', __FILE__, 'interrupt', $site->dir, (string) get_current_user_id(), wp_json_encode( $decision ) ), array(), $pipes );
	eq( 'Interrupt the approval after the write commits', proc_close( $child ), 75 );
	eq( 'The flag was set but the approval response is unfinished', array( $flagged(), $request()[1]['running'] ), array( true, true ) );
	$recovery = array_diff_key( $deliveries(), $before );
	eq( 'The interrupted turn has a scheduled recovery', count( $recovery ), 1 );
	// Advance the abandoned lease instead of waiting for wall time.
	eq( 'Expire the interrupted request’s lease', $GLOBALS['wpdb']->update( $store->table_name(), array( 'lock_expires_at' => 0 ), array( 'owner_key' => (string) get_current_user_id() ) ), 1 );
	return reset( $recovery );
};
$original = $interrupt( $decision );
$before   = $deliveries();
$child    = proc_open( array( PHP_BINARY, '-d', 'memory_limit=512M', __FILE__, 'upgrading', $site->dir, wp_json_encode( $original->get_args() ) ), array(), $pipes );
eq( 'A recovery arrives during a storage upgrade', proc_close( $child ), 0 );
$recovery = array_diff_key( $deliveries(), $before );
eq( 'Storage upgrades keep the same run and deadline', array_map( static fn ( $delivery ) => $delivery->get_args(), array_values( $recovery ) ), array( $original->get_args() ) );

// A later edit makes an accidental second execution observable.
wp_get_ability( 'agent-support/flag-order' )->execute(
	array(
		'orderId' => 7,
		'flagged' => false,
	)
);
eq( 'The shopper clears the flag before recovery', $flagged(), false );

$site->actAs( null );
reset( $recovery )->execute();
eq( 'The recovery restores the scheduler’s original identity', get_current_user_id(), 0 );
$site->actAs( 'subscriber' );
[$status, $recovered] = $request();
eq( 'Recovery resumes the original result without overwriting the later edit', array( $status, $recovered['running'], $recovered['pending'], end( $recovered['messages'] )['content'], $flagged() ), array( 200, false, null, 'Flagged.', false ) );
reset( $recovery )->execute();
eq( 'Late delivery does not repeat the turn', $request(), array( 200, $recovered ) );

$waiting = $ask( 'Flag order 7.' );
$decision['approvalId'] = $waiting['pending']['id'];
$interrupted = $interrupt( $decision );
$deny = static fn ( mixed $allowed, string $name ): mixed => 'agent-support/flag-order' === $name ? false : $allowed;
add_filter( 'wp_ability_permission_result', $deny, 10, 2 );
$interrupted->execute();
remove_filter( 'wp_ability_permission_result', $deny, 10 );
$after = $request()[1];
eq( 'A denied retry cannot claim the earlier write failed or reveal its result', array( $flagged(), $after['running'], end( $after['messages'] )['content'] ), array( true, false, 'The request was interrupted. Check the current state before trying again.' ) );
wp_get_ability( 'agent-support/flag-order' )->execute( array( 'orderId' => 7, 'flagged' => false ) );
$waiting = $ask( 'Flag order 7.' );
$decision['approvalId'] = $waiting['pending']['id'];
$fail = static fn () => static fn () => new WP_Error( 'offline', 'Provider unavailable.' );
add_filter( 'wp_agent_provider_turn_dispatch', $fail, 20 );
[$status, $receipt] = $request( $decision );
eq( 'An unavailable model cannot hide a committed change', array( $status, $flagged(), end( $receipt['messages'] )['content'] ), array( 200, true, 'The approved action completed.' ) );
eq( 'The receipt remains visible after reload', $request(), array( 200, $receipt ) );
eq( 'A failed model request reports a provider error', $request( array( 'message' => 'Where is order 7?' ) )[0], 502 );
eq( 'A failed model request leaves the conversation idle', $request()[1]['running'], false );
remove_filter( 'wp_agent_provider_turn_dispatch', $fail, 20 );

$waiting = $ask( 'Flag order 7.' );
$decision['approvalId'] = $waiting['pending']['id'];
$session = $store->list_sessions( \AgentsAPI\Core\Workspace\WP_Agent_Workspace_Scope::from_parts( 'spacepress', 'agent-support' ), get_current_user_id() )[0];
$functions = $site->plugin()->dir . '/sp/app/functions.php';
$original_functions = file_get_contents( $functions );
file_put_contents( $functions, $original_functions . "\n// New build.\n" );
eq( 'Reading after a changed build retires the approval', $request()[1]['pending'], null );
file_put_contents( $functions, $original_functions );
eq( 'A rollback does not restore an expired proposal', $request()[1]['pending'], null );
eq( 'A changed build invalidates the approval', $request( $decision )[0], 409 );
$waiting = $ask( 'Flag order 7.' );
$session = $store->get_session( $session['session_id'] );
$metadata = $session['metadata'];
$metadata['spacepress']['run'] = wp_generate_uuid4();
$metadata['spacepress']['decision'] = 'approve';
$metadata['spacepress']['expires'] = time() - 1;
$store->update_session_summary( $session['session_id'], $metadata, '', '' );
wp_get_ability( 'agent-support/flag-order' )->execute( array( 'orderId' => 7, 'flagged' => false ) );
eq( 'Missed recovery does not strand a thread', $request()[1]['running'], false );
do_action( 'sp_agent_recover', 'agent-support', 'support', get_current_user_id(), $metadata['spacepress']['run'] );
eq( 'An expired delivery never runs the mutation', $flagged(), false );
$read = $ask( 'Where is order 7?' );
eq( 'A new turn works after expiration', end( $read['messages'] )['content'], 'Order 7 left the warehouse on Tuesday.' );

finish( 'agents' );
