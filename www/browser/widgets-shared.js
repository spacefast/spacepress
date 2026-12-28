// DOM helpers shared by <sp-play>, <sp-sandbox> and the code blocks: element creation,
// the resizable split, copy buttons, and inline compiler diagnostics.

export const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

// A snippet's source text, without the blank lines around it.
export const trimBlankLines = (text) => text.replace(/^\n+/, "").replace(/\n+$/, "");

export function copyWithFeedback(button, text) {
  navigator.clipboard?.writeText(text).then(() => {
    button.dataset.origLabel ??= button.textContent;
    clearTimeout(button._copyTimer);
    button.textContent = "Copied";
    button.classList.add("is-copied");
    button._copyTimer = setTimeout(() => {
      button.textContent = button.dataset.origLabel;
      button.classList.remove("is-copied");
    }, 1400);
  }, () => {});
}

// Panes stack below `stackedWidth`, so the divider does nothing there.
export function wireSplitDivider(grid, handle, stackedWidth) {
  handle.ondblclick = () => grid.style.removeProperty("--split-left");
  handle.onkeydown = (e) => {
    if (window.innerWidth <= stackedWidth) return;
    const cur = parseFloat(grid.style.getPropertyValue("--split-left")) || 50;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      grid.style.setProperty("--split-left", `${Math.max(25, cur - 5)}%`);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      grid.style.setProperty("--split-left", `${Math.min(75, cur + 5)}%`);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      grid.style.removeProperty("--split-left");
    }
  };
  handle.onpointerdown = (e) => {
    if (e.button !== 0 || window.innerWidth <= stackedWidth) return;
    e.preventDefault();
    handle.setPointerCapture?.(e.pointerId);
    handle.classList.add("is-dragging");
    const rect = grid.getBoundingClientRect();
    const onMove = (ev) => {
      const pct = Math.max(25, Math.min(75, ((ev.clientX - rect.left) / rect.width) * 100));
      grid.style.setProperty("--split-left", `${pct.toFixed(2)}%`);
    };
    const onUp = () => {
      handle.classList.remove("is-dragging");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };
}

// The row drawn under a line with a diagnostic.
export function inlineAnnotation(annotation) {
  const item = annotation.metadata;
  if (!item) return undefined;
  const row = el("div", { className: "sp-inline-diag" });
  row.append(
    el("span", { className: "sp-inline-diag-tag", textContent: item.code ?? "error" }),
    el("span", { className: "sp-inline-diag-msg", textContent: item.message }),
  );
  if (item.help) {
    row.append(el("span", { className: "sp-inline-diag-help", textContent: `— ${item.help}` }));
  }
  return row;
}

// Editor markers and line annotations for the diagnostics that `diagnosticHere`
// places in the open file; the rest are returned.
export function inlineMarks({ diagnostics, text, diagnosticHere }) {
  const lineCount = text.split("\n").length;
  const clampLine = (n) => Math.max(1, Math.min(lineCount, n));
  const markers = [];
  const annotations = [];
  const otherDiagnostics = [];

  for (const d of diagnostics) {
    if (!diagnosticHere(d)) {
      otherDiagnostics.push(d);
      continue;
    }
    const startLine = clampLine(d.location.line);
    const endLine = clampLine(d.location.endLine ?? d.location.line);
    const startChar = Math.max(0, (d.location.column ?? 1) - 1);
    const endChar = Math.max(startChar + 1, (d.location.endColumn ?? (d.location.column ?? 1) + 1) - 1);
    markers.push({
      severity: "error",
      start: { line: startLine - 1, character: startChar },
      end: { line: endLine - 1, character: endChar },
      source: d.code,
      message: d.help ? `${d.message}\n${d.help}` : d.message,
    });
    annotations.push({
      lineNumber: startLine,
      metadata: { code: d.code, message: d.message, help: d.help },
    });
  }

  return { markers, annotations, otherDiagnostics };
}

// Draws `annotations` on `view` and returns their count. A view that had none and
// still has none is left alone.
export function showAnnotations(view, annotations, previousCount) {
  if (annotations.length > 0 || previousCount > 0) {
    view.setLineAnnotations(annotations);
    view.rerender();
  }
  return annotations.length;
}

// The app's OpenAPI document from a compiler output, if it has one. The plugin's file is one line, so
// it is indented here for reading and for line diffs.
export const openapiOf = (output) => {
  const text = Object.entries(output.appPlugin ?? {}).find(([file]) => file.endsWith("/sp/app/openapi.json"))?.[1];
  return text && JSON.stringify(JSON.parse(text), null, 2);
};
