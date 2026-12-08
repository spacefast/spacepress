(() => {
  if (window.top !== window.self) return;
  const source = new URL(document.currentScript.src);
  const state = new URL(new URL('live.json', source).pathname, location.origin);
  const rendered = source.searchParams.get('build');
  let loaded = rendered;
  const QUICK = 250;
  const SLOW = 3000;
  const RELOADED = 'spacepress-dev-reloaded';
  let overlay;
  let shown = '';
  let dismissed = '';
  let waiting = false;

  const dismiss = () => {
    dismissed = shown;
    overlay?.remove();
    overlay = undefined;
  };

  function show(diagnostics) {
    const key = diagnostics.length ? JSON.stringify(diagnostics) : '';
    if (key === shown) return;
    shown = key;
    overlay?.remove();
    overlay = undefined;
    if (!key || key === dismissed) return;
    dismissed = '';

    overlay = document.createElement('spacepress-dev-error');
    const root = overlay.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = `
      :host { position: fixed; inset: 0; z-index: 2147483647; display: grid;
        align-items: start; overflow: auto; background: #120e18df; color: #fff; }
      section { box-sizing: border-box; width: min(48rem, calc(100% - 2rem));
        margin: 8vh auto; padding: 1.5rem; border: 1px solid #69465a;
        border-top: .25rem solid #ff8c9b; border-radius: .5rem; background: #221b27;
        font: 1rem/1.5 system-ui, sans-serif; overflow-wrap: anywhere; }
      header { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; margin: 0 0 1rem; }
      h1 { margin: 0; font-size: 1.25rem; }
      button { padding: .25rem .75rem; border: 1px solid #69465a; border-radius: .25rem;
        background: none; color: inherit; font: inherit; cursor: pointer; }
      button:hover, button:focus-visible { border-color: #ffadb6; }
      a { color: #ffadb6; }
      code, pre { font-family: ui-monospace, monospace; }
      pre { white-space: pre-wrap; }
    `;
    const panel = document.createElement('section');
    panel.setAttribute('role', 'alert');
    const top = document.createElement('header');
    const heading = document.createElement('h1');
    heading.textContent = 'SpacePress build failed';
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'Dismiss';
    close.addEventListener('click', dismiss);
    top.append(heading, close);
    panel.append(top);
    for (const diagnostic of diagnostics) {
      const { code, location: place, message, help } = diagnostic;
      if (code) {
        const link = document.createElement('a');
        link.href = `https://spacepress.dev/docs/reference/language-support#:~:text=${encodeURIComponent(code)}`;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = `error[${code}]`;
        panel.append(link);
      }
      if (place) {
        const file = document.createElement('p');
        const label = document.createElement('code');
        label.textContent = `${place.file}:${place.line}:${place.column}`;
        file.append(label);
        panel.append(file);
      }
      const detail = document.createElement('pre');
      detail.textContent = help ? `${message}\n\n${help}` : message;
      panel.append(detail);
    }
    root.append(style, panel);
    document.body.append(overlay);
  }

  function settled() {
    try {
      sessionStorage.removeItem(RELOADED);
    } catch {
    }
  }

  function reloadedFor(build) {
    try {
      if (sessionStorage.getItem(RELOADED) === build) return true;
      sessionStorage.setItem(RELOADED, build);
    } catch {
      // No storage (a sandboxed page): reload, as a page with storage does the first time.
    }
    return false;
  }

  async function check() {
    if (document.hidden) {
      waiting = true;
      return;
    }
    let live = null;
    try {
      const response = await fetch(state, { cache: 'no-store' });
      if (response.ok) live = await response.json();
    } catch {
    }
    if (live) {
      const build = `${live.session}.${live.revision}`;
      if (build === rendered) settled();
      if (build !== loaded) {
        if (!reloadedFor(build)) {
          // A reload can be cancelled (the block editor asks before it drops unsaved changes): the
          // page stays, so it keeps asking. A reload that goes ahead drops this timer with the page.
          setTimeout(check, QUICK);
          location.reload();
          return;
        }
        loaded = build;
      }
      show(live.diagnostics ?? []);
    }
    setTimeout(check, live ? QUICK : SLOW);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && waiting) {
      waiting = false;
      void check();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay) dismiss();
  });
  void check();
})();
