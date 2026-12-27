"use client";
/** @jsxImportSource react */

import { EventType } from "@tanstack/ai/client";
import { useChat, type UIMessage } from "@tanstack/ai-react";
import { useEffect, useRef, useState } from "react";
import { conversation, type Conversation, type Turn } from "./conversation";

export const islandRuntime = "react";

function history({ messages }: Conversation): UIMessage[] {
  return messages.map(({ role, content }, i) => ({
    id: String(i), role, parts: [{ type: "text", content }],
  }));
}

export function Chat() {
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState<Conversation["pending"]>(null);
  const [busy, setBusy] = useState(true);
  const [failure, setFailure] = useState("");
  const log = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, isLoading, setMessages } = useChat({
    threadId: "support",
    // WordPress owns history. Only the new message crosses the network.
    async *fetcher({ messages, threadId, runId }, { signal }) {
      const part = messages.at(-1)?.parts.find((part) => part.type === "text");
      if (!part) throw new Error("Enter a question about an order.");
      yield { type: EventType.RUN_STARTED, threadId, runId };
      const result = await conversation({ message: part.content }, signal);
      setPending(result.pending);
      yield {
        type: EventType.MESSAGES_SNAPSHOT,
        messages: result.messages.map((message, i) => ({ ...message, id: String(i) })),
      };
      yield { type: EventType.RUN_FINISHED, threadId, runId };
    },
    onError: (error) => setFailure(error.message),
  });

  async function load(turn?: Turn, signal?: AbortSignal) {
    setBusy(true);
    try {
      const result = await conversation(turn, signal);
      setMessages(history(result));
      setPending(result.pending);
      setFailure("");
    } catch (error) {
      if (!signal?.aborted) setFailure(error instanceof Error ? error.message : "Couldn’t load the conversation.");
    } finally {
      if (!signal?.aborted) setBusy(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    void load(undefined, controller.signal);
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, pending, isLoading]);

  const waiting = isLoading || busy;
  const removing = pending?.input.flagged === false;
  return (
    <section aria-label="Order conversation">
      <div ref={log} role="log" aria-label="Messages">
        {!messages.length && !waiting && !failure && (
          <div className="welcome">
            <h1>Which order can I help with?</h1>
            <p>Check its status or flag it for follow-up. I’ll ask before making any change.</p>
            <button type="button" onClick={() => void sendMessage("Where’s order 7?")}>Where’s order 7?</button>
          </div>
        )}
        {messages.map(({ id, role, parts }) => (
          <div key={id} className={role}>
            <strong>{role === "user" ? "You" : "Order support"}</strong>
            <p>{parts.map((part) => part.type === "text" ? part.content : "").join("")}</p>
          </div>
        ))}
        {waiting && <p role="status">{isLoading ? "Checking…" : "Loading conversation…"}</p>}
      </div>
      {failure ? (
        <div role="alert">
          <p>{failure}</p>
          <button type="button" disabled={waiting} onClick={() => void load()}>Reload conversation</button>
        </div>
      ) : pending ? (
        <div className="review">
          {pending.tool === "flagOrder" && pending.input.orderId === 7
            && (pending.input.flagged === undefined || typeof pending.input.flagged === "boolean") ? (
            <>
              <h2>{removing ? "Remove the follow-up flag from order #7?" : "Flag order #7 for follow-up?"}</h2>
              <button type="button" className="primary" disabled={waiting}
                onClick={() => void load({ approvalId: pending.id, decision: "approve" })}>{removing ? "Remove flag" : "Flag order"}</button>
            </>
          ) : <p>This action isn’t supported here.</p>}
          <button type="button" disabled={waiting}
            onClick={() => void load({ approvalId: pending.id, decision: "deny" })}>Keep unchanged</button>
        </div>
      ) : (
        <form onSubmit={(event) => {
          event.preventDefault();
          if (!waiting && draft.trim()) {
            void sendMessage(draft.trim());
            setDraft("");
          }
        }}>
          <input aria-label="Message" value={draft} placeholder="Ask about an order…" autoComplete="off"
            onChange={(event) => setDraft(event.currentTarget.value)} />
          <button className="primary" type="submit" disabled={waiting || !draft.trim()}>Send</button>
        </form>
      )}
    </section>
  );
}
