<?php

declare(strict_types=1);

namespace SpacePress\Wp\Agents;

use AgentsAPI\AI\WP_Agent_Conversation_Loop as Loop;
use AgentsAPI\AI\WP_Agent_Message as Message;
use AgentsAPI\AI\WP_Agent_Default_Provider_Turn_Adapter as Provider;
use AgentsAPI\Core\Database\Chat\WP_Agent_Conversation_Sessions as Sessions;
use AgentsAPI\Core\Database\Chat\WP_Agent_Table_Conversation_Store as Store;
use AgentsAPI\Core\Workspace\WP_Agent_Workspace_Scope as Workspace;
use SpacePress\HttpError;
use SpacePress\Wp\AgentScope;
use SpacePress\Wp\Jobs\ActionSchedulerQueue;
use SpacePress\Wp\Plugin;
use SpacePress\Wp\WpAuth;

/** One private thread per app, named agent and signed-in WordPress user. */
final class Conversation {

	private const RECOVER = 'sp_agent_recover';
	private readonly Store $store;
	private readonly Workspace $workspace;
	private readonly string $id;
	private readonly string $slug;
	private readonly string $revision;
	private readonly array $agent;
	private int $lease_end;

	public static function register( Plugin $plugin ): void {
		add_action(
			'wp_agents_api_init',
			static function () use ( $plugin ): void {
				foreach ( array_keys( $plugin->schema->raw()['agents'] ) as $name ) {
					// Tool authority belongs to the SpacePress request, never the generic chat handler.
					wp_register_agent(
						self::slug( $plugin, $name ),
						array(
							'label' => $name,
							'meta'  => array( 'source_plugin' => 'spacepress-runtime' ),
						)
					);
				}
			}
		);
		add_action(
			self::RECOVER,
			static function ( string $app, string $name, int $user, string $run, int $expires = 0 ) use ( $plugin ): void {
				if ( $plugin->schema->name() !== $app || ! isset( $plugin->schema->raw()['agents'][ $name ] ) ) {
					return;
				}
				if ( null !== $plugin->unavailable() ) {
					// Keep the same run through a storage upgrade, bounded by its original deadline.
					$retry = time() + MINUTE_IN_SECONDS;
					$args  = array( $app, $name, $user, $run, $expires );
					if ( $retry < $expires && ! as_schedule_single_action( $retry, self::RECOVER, $args, ActionSchedulerQueue::group( $plugin ) ) ) {
						throw self::unavailable();
					}
					return;
				}
				$previous = get_current_user_id();
				try {
					wp_set_current_user( $user );
					$thread = new self( $plugin, $name, $user );
					$thread->locked( null, $run );
				} finally {
					wp_set_current_user( $previous );
				}
			},
			10,
			5
		);
	}

	private static function slug( Plugin $plugin, string $name ): string {
		return 'spacepress-' . $plugin->schema->name() . '-' . strtolower( $name );
	}

	private function __construct( private readonly Plugin $plugin, private readonly string $name, private readonly int $user ) {
		$this->agent = $plugin->schema->raw()['agents'][ $name ];
		if ( ! $user || ( WpAuth::current()['id'] ?? null ) !== $user ) {
			throw new HttpError( 401, 'unauthenticated', 'Sign in to use this agent.' );
		}
		if ( 'authenticated' !== $this->agent['access'] || null !== AgentScope::current() ) {
			throw new HttpError( 403, 'forbidden', 'This agent requires a signed-in user.' );
		}
		$this->slug = self::slug( $plugin, $name );
		if ( ! function_exists( 'wp_get_agent' ) || ! wp_get_agent( $this->slug ) || ! class_exists( Sessions::class )
			|| ! class_exists( Loop::class ) || ! function_exists( 'as_schedule_single_action' ) ) {
			throw new HttpError( 503, 'agent_unavailable', 'Activate Agents API and Action Scheduler to run this agent.' );
		}
		$store = Sessions::get_store();
		if ( ! $store instanceof Store ) {
			throw new HttpError( 503, 'agent_storage_unavailable', 'Enable the Agents API table conversation store.' );
		}
		$this->store     = $store;
		$this->workspace = Workspace::from_parts( 'spacepress', $plugin->schema->name() );
		$this->id        = 'sp-' . hash( 'sha256', $this->slug . ':' . $user );
		$this->revision  = $plugin->buildHash() . ':' . hash_file( 'sha256', $plugin->dir . '/sp/app/functions.php' );
	}

	public static function request( Plugin $plugin, string $name, ?array $turn ): array {
		$thread = new self( $plugin, $name, get_current_user_id() );
		if ( null !== $turn ) {
			$thread->locked( $turn, null );
		}
		return self::view( $thread->read() );
	}

	private function read( bool $locked = false ): ?array {
		$session = Sessions::get_owned_session( $this->store, $this->id, $this->workspace, Store::user_owner( $this->user ) );
		if ( null !== $session && ( $session['agent_slug'] !== $this->slug || ! is_array( $session['messages'] ) ) ) {
			throw self::unavailable();
		}
		$state = $session['metadata']['spacepress'] ?? array();
		if ( isset( $state['revision'] ) && ( $state['revision'] !== $this->revision || ( isset( $state['run'] ) && time() >= $state['expires'] ) ) ) {
			// Retire the proposal durably before reporting expiry, even on a read. Otherwise
			// rolling back the build could make the same approval valid again.
			if ( ! $locked ) {
				return $this->with_lock( 30, fn () => $this->read( true ) );
			}
			$notice = match ( true ) {
				'approve' === ( $state['decision'] ?? null ) => 'The request was interrupted. Check the current state before trying again.',
				isset( $state['pending'] ) => 'This request expired without approval. No change was made.',
				default => 'The request was interrupted. Please try again.',
			};
			if ( isset( $state['pending'] ) ) {
				array_pop( $session['messages'] );
				$call                  = end( $session['messages'] );
				$session['messages'][] = Message::toolResult(
					$notice,
					$call['payload']['tool_name'],
					array(
						'success' => false,
						'error'   => $notice,
					),
					array( 'tool_call_id' => $call['metadata']['tool_call_id'] )
				);
			}
			$session['messages'][]             = Message::text( 'assistant', $notice );
			$session['metadata']['spacepress'] = array();
			$this->save( $session['messages'], $session['metadata'] );
		}
		return $session;
	}

	private static function view( ?array $session ): array {
		$messages = array();
		foreach ( $session['messages'] ?? array() as $message ) {
			if ( Message::TYPE_TEXT === $message['type'] && in_array( $message['role'], array( 'assistant', 'user' ), true ) ) {
				$messages[] = array(
					'role'    => $message['role'],
					'content' => $message['content'],
				);
			}
		}
		$state   = $session['metadata']['spacepress'] ?? array();
		$running = isset( $state['run'] );
		$pending = $running ? null : ( $state['pending'] ?? null );
		if ( null !== $pending && array() === $pending['input'] ) {
			$pending['input'] = new \SpacePress\JsObject();
		}
		return array(
			'messages' => $messages,
			'pending'  => $pending,
			'running'  => $running,
		);
	}

	private static function unavailable(): HttpError {
		return new HttpError( 503, 'agent_storage_unavailable', 'Could not load or save this conversation.' );
	}

	private function save( array $messages, array $metadata ): void {
		if ( time() >= $this->lease_end || ! $this->store->update_session( $this->id, $messages, $metadata ) ) {
			throw self::unavailable();
		}
	}

	private function locked( ?array $turn, ?string $recovery ): void {
		$summary = $this->store->get_session( $this->id, false );
		if ( null !== $recovery && ( $summary['metadata']['spacepress']['run'] ?? null ) !== $recovery ) {
			return;
		}
		if ( null === $summary && '' === $this->store->create_named_session( $this->id, $this->workspace, Store::user_owner( $this->user ), $this->slug ) ) {
			throw self::unavailable();
		}
		// One 30s dispatch per step, with headroom for the WordPress calls.
		$ttl = 60 + 35 * $this->agent['maxSteps'];
		$this->with_lock(
			$ttl,
			function () use ( $turn, $recovery, $ttl ): void {
				$session  = $this->read( true ) ?? throw self::unavailable();
				$metadata = $session['metadata'];
				$messages = $session['messages'];
				$state    = $metadata['spacepress'] ?? array();
				if ( null !== $recovery ) {
					if ( ( $state['run'] ?? null ) !== $recovery ) {
						return;
					}
				} else {
					if ( isset( $state['run'] ) ) {
						throw new HttpError( 409, 'agent_busy', 'This conversation is still running.' );
					}
					$this->start( $turn, $state, $messages );
					$state['run']      = wp_generate_uuid4();
					$state['revision'] = $this->revision;
					$state['expires']  = time() + 2 * $ttl + 60;
					// Arm a single recovery before recording the intent. A late delivery for a
					// completed or superseded turn does nothing, even after a process restart.
					$args = array( $this->plugin->schema->name(), $this->name, $this->user, $state['run'], $state['expires'] );
					if ( ! as_schedule_single_action( time() + $ttl + 1, self::RECOVER, $args, ActionSchedulerQueue::group( $this->plugin ) ) ) {
						throw self::unavailable();
					}
					$metadata['spacepress'] = $state;
					$this->save( $messages, $metadata );
				}
				$this->run( $messages, $metadata, null !== $recovery );
			}
		);
	}

	private function with_lock( int $ttl, callable $work ): mixed {
		$this->lease_end = time() + $ttl;
		$token           = $this->store->acquire_session_lock( $this->id, $ttl );
		if ( null === $token ) {
			throw new HttpError( 409, 'agent_busy', 'This conversation is busy. Reload it to continue.' );
		}
		try {
			return $work();
		} finally {
			$this->store->release_session_lock( $this->id, $token );
		}
	}

	private function start( array $turn, array &$state, array &$messages ): void {
		if ( 1 === count( $turn ) && is_string( $turn['message'] ?? null ) ) {
			if ( isset( $state['pending'] ) ) {
				throw new HttpError( 409, 'approval_required', 'Review the pending change first.' );
			}
			$message = trim( $turn['message'] );
			if ( ! preg_match( '/\S/u', $message ) || mb_strlen( $turn['message'] ) > 4000 ) {
				throw HttpError::invalidInput( 'Enter a message of 1 to 4000 characters.', '/message' );
			}
			$messages[] = Message::text( 'user', $message );
			return;
		}
		if ( 2 !== count( $turn ) || ! is_string( $turn['approvalId'] ?? null ) || ! in_array( $turn['decision'] ?? null, array( 'approve', 'deny' ), true ) ) {
			throw HttpError::invalidInput( 'Send a message or an approval ID and decision.', '' );
		}
		if ( ( $state['pending']['id'] ?? null ) !== $turn['approvalId'] ) {
			throw new HttpError( 409, 'approval_expired', 'This approval is no longer available.' );
		}
		$state['decision'] = $turn['decision'];
	}

	private function run( array $messages, array $metadata, bool $recovering ): void {
		$state = $metadata['spacepress'];
		$tools = new Tools( $this->plugin, $this->agent['tools'] );
		// Let WordPress select a configured model with function support.
		$options = array(
			'provider_turn_adapter' => new Provider(
				'',
				'',
				$this->agent['instructions'],
				array(
					'request_timeout'    => 30.0,
					'retry_max_attempts' => 1,
				)
			),
		);
		if ( isset( $state['decision'] ) ) {
			// A receipt and its write commit together. Recovery uses the same approval ID.
			$tools->resolve( $messages, $state['pending'], $state['decision'] );
			if ( $recovering && 'approve' === $state['decision'] && ! end( $messages )['payload']['success'] ) {
				// Permission to read the receipt may have changed after a successful commit.
				// Never turn a failed retry into a claim that the original write was refused.
				$messages[]             = Message::text( 'assistant', 'The request was interrupted. Check the current state before trying again.' );
				$metadata['spacepress'] = array();
				$this->save( $messages, $metadata );
				return;
			}
			$options['max_turns'] = 1;
		} else {
			$options['max_turns']         = $this->agent['maxSteps'];
			$options['tool_executor']     = $tools;
			$options['tool_declarations'] = $tools->declarations;
		}
		$result                 = Loop::run( $messages, null, $options );
		$metadata['spacepress'] = array();
		if ( 'approval_required' === ( $result['status'] ?? null ) && null !== $tools->pending ) {
			$metadata['spacepress'] = array(
				'pending'  => $tools->pending,
				'revision' => $this->revision,
			);
		} elseif ( ! $result['completed'] || Message::TYPE_TEXT !== end( $result['messages'] )['type'] ) {
			if ( isset( $state['decision'] ) ) {
				// The provider can fail after commit. The execution result still answers the user.
				$notice = match ( true ) {
					'deny' === $state['decision'] => 'You declined the change.',
					end( $messages )['payload']['success'] => 'The approved action completed.',
					default => 'The action was refused.',
				};
				$messages[] = Message::text( 'assistant', $notice );
				$this->save( $messages, $metadata );
				return;
			}
			$this->save( $messages, $metadata );
			throw new HttpError( 502, 'agent_failed', 'The agent could not finish. Check the configured WordPress AI provider.' );
		}
		$this->save( $result['messages'], $metadata );
	}
}
