export function PublishingDemo() {
  return (
    <div className="demo-surface demo-notes">
      <div className="demo-bar">
        <strong>Field guides</strong>
        <div className="demo-switch" role="group" aria-label="Preview as">
          <button type="button" value="visitor" aria-pressed="true">Visitor</button>
          <button type="button" value="editor" aria-pressed="false">Editor</button>
        </div>
      </div>
      <div className="demo-content" aria-live="polite">
        <div className="demo-row"><small>Title</small><small>Status</small></div>
        <div className="demo-row" data-status="published"><span>Finding the North Star</span><em>Published</em></div>
        <div className="demo-row" data-status="published"><span>Photographing the moon</span><em>Published</em></div>
        <div className="demo-row" data-status="draft" hidden><span>August sky map</span><em className="draft">Draft</em></div>
        <div className="demo-private" hidden>
          <small>Private · deskNotes</small>
          <p>Check moonrise before publishing.</p>
        </div>
        <div className="demo-fields"></div>
      </div>
      <div className="demo-foot">2 published guides</div>
    </div>
  );
}

export function StoreDemo({ planet }: { planet: string }) {
  return (
    <div className="demo-surface demo-store">
      <div className="demo-bar"><strong>Observatory shop</strong><span>Cart (1)</span></div>
      <div className="demo-content">
        <div className="demo-row">
          <div className="demo-print"><img src={planet} alt="Saturn against the night sky" /><span>Saturn</span></div>
          <div>
            <strong>Saturn print</strong>
            <p>Archival paper · $24 each</p>
            <div className="demo-quantity">
              <button type="button" aria-label="Remove a print" value="-1">−</button>
              <span>1</span>
              <button type="button" aria-label="Add a print" value="1">+</button>
            </div>
          </div>
        </div>
        <div className="demo-row demo-stock"><span>Available after purchase</span><span>11 of 12</span></div>
        <div className="demo-row"><span>Shipping</span><span>Free</span></div>
      </div>
      <div className="demo-foot"><strong role="status">Subtotal $24</strong></div>
    </div>
  );
}

export function ScheduleDemo() {
  return (
    <div className="demo-surface demo-job">
      <div className="demo-bar"><strong>Scheduled actions</strong><em className="draft">Pending</em></div>
      <div className="demo-content">
        <div className="demo-row">
          <label htmlFor="open-delay">Open registration</label>
          <select id="open-delay" aria-label="Delay before opening registration" defaultValue="30">
            <option value="15">After 15 minutes</option>
            <option value="30">After 30 minutes</option>
            <option value="60">After 1 hour</option>
          </select>
        </div>
        <div className="job-times" role="status">
          <div><small>Queued</small><strong>6:00 PM</strong></div>
          <span>1800s delay</span>
          <div><small>Due</small><strong>6:30 PM</strong></div>
        </div>
        <div className="demo-row"><span>Job</span><code>open</code></div>
        <div className="demo-row"><span>Arguments</span><code>{'{ "id": 42 }'}</code></div>
      </div>
      <div className="demo-foot">Action Scheduler preview · Up to 3 retries</div>
    </div>
  );
}

export function ApiDemo() {
  return (
    <div className="demo-surface demo-api">
      <div className="demo-bar">
        <strong>REST client</strong>
        <button type="button">Send request</button>
      </div>
      <div className="demo-content">
        <div className="request-path"><b>GET</b> <span>/wp-json/spacepress/v1/posts?limit=3</span></div>
        <div className="demo-row"><strong>Response</strong><span>Sending…</span></div>
        <pre role="status"></pre>
      </div>
      <div className="demo-foot">Public posts · title and slug</div>
    </div>
  );
}
