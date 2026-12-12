"use client";

import { useRef, useState } from "react";

export function PublishingDemo() {
  const [editor, setEditor] = useState(false);

  return (
    <div className="demo-surface demo-notes">
      <div className="demo-row">
        <strong>Field notes</strong>
        <div className="demo-switch" role="group" aria-label="Preview as">
          <button type="button" aria-pressed={!editor} onClick={() => setEditor(false)}>Visitor</button>
          <button type="button" aria-pressed={editor} onClick={() => setEditor(true)}>Editor</button>
        </div>
      </div>
      <div aria-live="polite">
        <div className="demo-row"><span>Finding the North Star</span><small>Published</small></div>
        <div className="demo-access">
          <div aria-hidden={editor}><p>Visitors can read published guides. One draft and a private note are visible only to editors.</p></div>
          <div aria-hidden={!editor}>
            <div className="demo-row"><span>August sky map</span><small>Draft</small></div>
            <p>Editor’s note · Check moonrise before publishing.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function StoreDemo({ planet }: { planet: string }) {
  const [quantity, setQuantity] = useState(1);
  return (
    <div className="demo-surface demo-store">
      <div className="demo-row">
        <div className="demo-print"><img src={planet} alt="" /></div>
        <div><strong>Saturn print</strong><p>Archival paper · $24 each</p></div>
      </div>
      <div className="demo-row">
        <div className="demo-quantity">
          <button type="button" aria-label="Remove a print" disabled={quantity === 0} onClick={() => setQuantity(quantity - 1)}>−</button>
          <span>{quantity}</span>
          <button type="button" aria-label="Add a print" onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>
        <strong role="status">Subtotal ${quantity * 24}</strong>
      </div>
    </div>
  );
}

export function ScheduleDemo() {
  const delay = useRef<HTMLSelectElement>(null);
  const [minutes, setMinutes] = useState(30);
  return (
    <div className="demo-surface demo-job">
      <div className="demo-row">
        <strong>Open registration</strong>
        <select ref={delay} aria-label="Delay before opening registration" value={String(minutes)} onChange={() => {
          setMinutes(Number(delay.current?.value));
        }}>
          <option value="15">After 15 minutes</option>
          <option value="30">After 30 minutes</option>
          <option value="60">After 1 hour</option>
        </select>
      </div>
      <div className="demo-row" role="status">
        <div><small>Queued</small><strong>6:00 PM</strong></div>
        <span>{`${minutes * 60}s delay`}</span>
        <div><small>Due</small><strong>{minutes === 60 ? "7:00 PM" : `6:${minutes} PM`}</strong></div>
      </div>
    </div>
  );
}

export function ApiDemo() {
  const [pending, setPending] = useState(false);
  const [output, setOutput] = useState("");
  const load = async () => {
    setPending(true);
    try {
      const response = await fetch("/wp-json/spacepress/v1/posts?limit=3", { credentials: "omit" });
      if (!response.ok) throw new Error();
      const body = await response.json();
      const posts = body.data.map((post: { title: string; slug: string }) => ({ title: post.title, slug: post.slug }));
      setOutput(JSON.stringify(posts, null, 2));
    } catch {
      setOutput("Couldn’t load the posts. Try again.");
    }
    setPending(false);
  };

  return (
    <div className="demo-surface demo-api">
      <div className="demo-row">
        <strong>GET /posts</strong>
        <button type="button" disabled={pending} onClick={load}>Fetch posts</button>
      </div>
      <pre role="status">{pending ? "Loading posts…" : output || "Fetch public posts to see their titles and slugs."}</pre>
    </div>
  );
}
