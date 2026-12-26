import type { AnyAction } from "./index.d.ts";

declare const agentBrand: unique symbol;

/** A server-side registration named by its export in the app. */
export interface Agent {
  readonly [agentBrand]: true;
}

export interface AgentOptions {
  /** A nonempty string, including Markdown imported with `?raw`. */
  instructions: string;
  /** Only the listed actions are available. Mutations require `idempotent: true` and user approval. */
  tools: readonly AnyAction[];
  access: "authenticated";
  /** Maximum model steps per turn, from 1 to 20. Defaults to 6. */
  maxSteps?: number;
}

/** Register a conversational agent that uses the signed-in user's action permissions. */
export declare function agent(options: AgentOptions): Agent;
