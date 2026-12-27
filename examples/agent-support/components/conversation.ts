export type Conversation = {
  running?: boolean;
  messages: { role: "user" | "assistant"; content: string }[];
  pending: { id: string; tool: string; input: { orderId: number; flagged?: boolean } } | null;
};
export type Turn = { message: string } | { approvalId: string; decision: "approve" | "deny" };

export async function conversation(turn?: Turn, caller?: AbortSignal): Promise<Conversation> {
  const script = document.getElementById("wp-script-module-data-@spacepress/client");
  const { root, api, nonce, user } = JSON.parse(script?.textContent || "{}");
  if (!root || !api || !nonce || !user) throw new Error("Sign in again to continue.");
  const deadline = AbortSignal.timeout(120_000);
  const signal = caller ? AbortSignal.any([caller, deadline]) : deadline;
  try {
    while (true) {
      const response = await fetch(root + api.slice(1) + "/agents/support", {
        method: turn ? "POST" : "GET",
        credentials: "same-origin",
        mode: "same-origin",
        cache: "no-store",
        headers: { "X-WP-Nonce": nonce, "X-SpacePress-User": String(user), "Content-Type": "application/json" },
        body: JSON.stringify(turn),
        signal,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || result.detail || "Couldn’t load the conversation.");
      if (!result.data.running) return result.data;
      // A disconnected browser can resume with GET. Never resend the message or decision.
      turn = undefined;
      await new Promise((resolve) => setTimeout(resolve, 1000));
      signal.throwIfAborted();
    }
  } catch (error) {
    if (deadline.aborted) throw new Error("Still working. Reload the conversation to check progress.");
    throw error;
  }
}
