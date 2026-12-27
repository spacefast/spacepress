<?php

declare(strict_types=1);

namespace SpacePress\Wp\Agents;

use AgentsAPI\AI\Tools\WP_Agent_Tool_Executor;
use AgentsAPI\AI\Tools\WP_Agent_Tool_Declaration as Declaration;
use AgentsAPI\AI\Tools\WP_Agent_Tool_Result as Result;
use AgentsAPI\AI\WP_Agent_Message as Message;
use SpacePress\HttpError;
use SpacePress\Wp\Abilities\Register;
use SpacePress\Wp\Abilities\SpacePressAbility;
use SpacePress\Wp\Facade;
use SpacePress\Wp\Plugin;

/** Only the agent's explicitly referenced app actions can enter the loop. */
final class Tools implements WP_Agent_Tool_Executor {

	private array $actions     = array();
	public array $declarations = array();
	public ?array $pending     = null;

	public function __construct( private readonly Plugin $plugin, array $names ) {
		$schema = $plugin->schema;
		foreach ( $names as $action ) {
			$spec    = $schema->actions()[ $action ] ?? null;
			$name    = Register::kebab( $action );
			$ability = wp_get_ability( Register::kebab( $schema->name() ) . '/' . $name );
			if ( null === $spec || ! ( $spec['agents'] ?? true ) || isset( $spec['signature'] )
				|| ( empty( $spec['readonly'] ) && empty( $spec['idempotent'] ) )
				|| ! $ability instanceof SpacePressAbility || ( $ability->get_meta_item( 'spacepress' )['action'] ?? null ) !== $action ) {
				throw new HttpError( 503, 'agent_tool_unavailable', 'An agent tool is unavailable.' );
			}
			$this->actions[ $name ]      = $action;
			$this->declarations[ $name ] = array(
				'name'        => $name,
				'source'      => 'spacepress',
				'description' => $ability->get_description(),
				'parameters'  => $ability->get_input_schema(),
			);
		}
	}

	public function executeWP_Agent_Tool_Call( array $tool_call, array $tool_definition, array $context = array() ): array { // phpcs:ignore WordPress.NamingConventions.ValidFunctionName.MethodNameInvalid -- Agents API interface.
		$name   = $tool_call['tool_name'];
		$input  = $tool_call['parameters'];
		$action = $this->actions[ $name ] ?? null;
		if ( null === $action || $tool_definition['name'] !== $name ) {
			return Result::error( $name, 'Unknown tool.' );
		}
		if ( ! empty( $this->plugin->schema->actions()[ $action ]['readonly'] ) ) {
			return $this->invoke( $name, $input );
		}

		$ability = wp_get_ability( Register::kebab( $this->plugin->schema->name() ) . '/' . $name );
		if ( true !== $ability->check_permissions( $input ) || is_wp_error( rest_validate_value_from_schema( $input, $ability->get_input_schema(), 'input' ) ) ) {
			return Result::error( $name, 'This change is not available with the supplied input.' );
		}
		// The model can ask for a write. Only the authenticated decision path below runs it.
		$id            = wp_generate_uuid4();
		$this->pending = array(
			'id'    => $id,
			'tool'  => $action,
			'input' => $input,
		);
		return Result::success( $name, Message::approvalRequired( 'Review this change.', array( 'action_id' => $id ) ) );
	}

	public function resolve( array &$messages, array $pending, string $decision ): void {
		$approval = array_pop( $messages );
		$call     = end( $messages );
		$name     = Register::kebab( $pending['tool'] );
		if ( Message::TYPE_APPROVAL_REQUIRED !== $approval['type'] || $pending['id'] !== $approval['payload']['action_id']
			|| Message::TYPE_TOOL_CALL !== $call['type'] || Declaration::canonicalNameForProviderToolName( $call['payload']['tool_name'], $this->declarations ) !== $name
			|| ( $this->actions[ $name ] ?? null ) !== $pending['tool'] ) {
			throw new HttpError( 409, 'agent_changed', 'The pending action no longer matches this agent.' );
		}
		$result     = 'approve' === $decision
			? $this->invoke( $name, $pending['input'], 'agent-' . $pending['id'] )
			: Result::error( $name, 'The user declined. Leave it unchanged and do not retry.' );
		$messages[] = Message::toolResult( wp_json_encode( $result ), $call['payload']['tool_name'], $result, array( 'tool_call_id' => $call['metadata']['tool_call_id'] ) );
	}

	private function invoke( string $name, array $input, ?string $receipt = null ): array {
		try {
			$output = Facade::ability( $this->plugin, $name, wp_json_encode( (object) $input ), 'Unknown tool.', $receipt );
			return Result::success( $name, $output );
		} catch ( HttpError $error ) {
			if ( $error->status >= 500 ) {
				throw $error;
			}
			return Result::error( $name, 'The action was refused.' );
		}
	}
}
