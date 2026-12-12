"use client";

import { useRef, useState } from "react";
import { useMount } from "spacepress/react";

export function PublishingDemo() {
  const [editor, setEditor] = useState(false);
  return (
    <div className="demo-surface demo-notes">
      <div className="demo-bar">
        <strong>Field guides</strong>
        <div className="demo-switch" role="group" aria-label="Preview as">
          <button type="button" aria-pressed={!editor} onClick={() => setEditor(false)}>Visitor</button>
          <button type="button" aria-pressed={editor} onClick={() => setEditor(true)}>Editor</button>
        </div>
      </div>
      <div className="demo-content" aria-live="polite">
        <div className="demo-row"><small>Title</small><small>Status</small></div>
        <div className="demo-row"><span>Finding the North Star</span><em>Published</em></div>
        <div className="demo-row"><span>Photographing the moon</span><em>Published</em></div>
        <div className="demo-row" hidden={!editor}><span>August sky map</span><em className="draft">Draft</em></div>
        <div className="demo-private" hidden={!editor}>
          <small>Private · deskNotes</small>
          <p>Check moonrise before publishing.</p>
        </div>
      </div>
      <div className="demo-foot">{editor ? "3 guides · 1 private note" : "2 published guides"}</div>
    </div>
  );
}

export function StoreDemo({ planet }: { planet: string }) {
  const [quantity, setQuantity] = useState(1);
  return (
    <div className="demo-surface demo-store">
      <div className="demo-bar"><strong>Observatory shop</strong><span>Cart ({quantity})</span></div>
      <div className="demo-content">
        <div className="demo-row">
          <div className="demo-print"><img src={planet} alt="Saturn against the night sky" /><span>Saturn</span></div>
          <div>
            <strong>Saturn print</strong>
            <p>Archival paper · $24 each</p>
            <div className="demo-quantity">
              <button type="button" aria-label="Remove a print" disabled={quantity === 0} onClick={() => setQuantity(quantity - 1)}>−</button>
              <span>{quantity}</span>
              <button type="button" aria-label="Add a print" disabled={quantity === 12} onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>
        </div>
        <div className="demo-row"><span>Available after purchase</span><span>{12 - quantity} of 12</span></div>
        <div className="demo-row"><span>Shipping</span><span>Free</span></div>
      </div>
      <div className="demo-foot"><strong role="status">Subtotal ${quantity * 24}</strong></div>
    </div>
  );
}

export function ScheduleDemo() {
  const delay = useRef<HTMLSelectElement>(null);
  const [minutes, setMinutes] = useState(30);
  return (
    <div className="demo-surface demo-job">
      <div className="demo-bar"><strong>Scheduled actions</strong><em className="draft">Pending</em></div>
      <div className="demo-content">
        <div className="demo-row">
          <label htmlFor="open-delay">Open registration</label>
          <select ref={delay} id="open-delay" aria-label="Delay before opening registration" value={String(minutes)} onChange={() => {
            setMinutes(Number(delay.current?.value));
          }}>
            <option value="15">After 15 minutes</option>
            <option value="30">After 30 minutes</option>
            <option value="60">After 1 hour</option>
          </select>
        </div>
        <div className="job-times" role="status">
          <div><small>Queued</small><strong>6:00 PM</strong></div>
          <span>{`${minutes * 60}s delay`}</span>
          <div><small>Due</small><strong>{minutes === 60 ? "7:00 PM" : `6:${minutes} PM`}</strong></div>
        </div>
        <div className="demo-row"><span>Job</span><code>open</code></div>
        <div className="demo-row"><span>Arguments</span><code>{'{ "id": 42 }'}</code></div>
      </div>
      <div className="demo-foot">Action Scheduler preview · Up to 3 retries</div>
    </div>
  );
}

export function ApiDemo() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const [output, setOutput] = useState("");
  const load = async () => {
    setPending(true);
    let result = "Failed";
    try {
      const response = await fetch("/wp-json/spacepress/v1/posts?limit=3", { credentials: "omit" });
      result = String(response.status);
      if (!response.ok) throw new Error();
      const body = await response.json();
      const posts = body.data.map((post: { title: string; slug: string }) => ({ title: post.title, slug: post.slug }));
      setOutput(JSON.stringify(posts, null, 2));
    } catch {
      setOutput("Couldn’t load the posts. Try sending the request again.");
    }
    setStatus(result);
    setPending(false);
  };

  useMount(() => { void load(); });

  return (
    <div className="demo-surface demo-api">
      <div className="demo-bar">
        <strong>REST client</strong>
        <button type="button" disabled={pending} onClick={load}>Send request</button>
      </div>
      <div className="demo-content">
        <div className="request-path"><b>GET</b> /wp-json/spacepress/v1/posts?limit=3</div>
        <div className="demo-row"><strong>Response</strong><span>{pending ? "Sending…" : status}</span></div>
        <pre role="status">{output}</pre>
      </div>
      <div className="demo-foot">Public posts · title and slug</div>
    </div>
  );
}
