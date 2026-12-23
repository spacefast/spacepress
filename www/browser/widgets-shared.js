// DOM helpers shared by <sp-play>, <sp-sandbox> and the code blocks: element creation,
// the resizable split, copy buttons, and inline compiler diagnostics with lint auto-fixes.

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

// The row drawn under a line with a diagnostic. `onFix` applies one lint warning's fix.
export function inlineAnnotation(annotation, onFix) {
  const item = annotation.metadata;
  if (!item) return undefined;
  const isWarn = item.severity === "warning";
  const row = el("div", { className: `sp-inline-diag ${isWarn ? "is-warning" : "is-error"}` });
  row.append(
    el("span", { className: "sp-inline-diag-tag", textContent: isWarn ? item.rule : (item.code ?? "error") }),
    el("span", { className: "sp-inline-diag-msg", textContent: item.message }),
  );
  if (item.help) {
    row.append(el("span", { className: "sp-inline-diag-help", textContent: `— ${item.help}` }));
  }
  if (isWarn && item.warning?.replacement) {
    const fixBtn = el("button", { type: "button", className: "sp-sb-autofix", textContent: "Auto-fix" });
    fixBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      onFix(item.warning);
    };
    row.append(fixBtn);
  }
  return row;
}

// Editor markers and line annotations for the diagnostics and lint warnings that
// `diagnosticHere` and `warningHere` place in the open file; the rest are returned.
export function inlineMarks({ diagnostics, lintWarnings, text, diagnosticHere, warningHere }) {
  const lineCount = text.split("\n").length;
  const clampLine = (n) => Math.max(1, Math.min(lineCount, n));
  const markers = [];
  const annotations = [];
  const otherDiagnostics = [];
  const otherWarnings = [];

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
      metadata: { severity: "error", code: d.code, message: d.message, help: d.help },
    });
  }

  for (const w of lintWarnings) {
    if (!warningHere(w)) {
      otherWarnings.push(w);
      continue;
    }
    const line = clampLine(w.line);
    const startChar = Math.max(0, (w.column ?? 1) - 1);
    const endChar = startChar + (w.found?.length ?? 1);
    markers.push({
      severity: "warning",
      start: { line: line - 1, character: startChar },
      end: { line: line - 1, character: endChar },
      source: w.rule,
      message: w.message,
    });
    annotations.push({
      lineNumber: line,
      metadata: { severity: "warning", rule: w.rule, message: w.message, warning: w },
    });
  }
  return { markers, annotations, otherDiagnostics, otherWarnings };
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

// Applies the lint fixes in `warnings` to `text`, last first, skipping any that
// overlap or no longer match. All warnings must be for the same file.
export function applyFixes(text, warnings) {
  let next = text;
  let lastStart = Infinity;
  for (const w of [...warnings].sort((a, b) => b.utf16Start - a.utf16Start)) {
    if (!w.replacement || w.utf16End > lastStart) continue;
    if (next.slice(w.utf16Start, w.utf16End) !== w.found) continue;
    next = next.slice(0, w.utf16Start) + w.replacement + next.slice(w.utf16End);
    lastStart = w.utf16Start;
  }
  return next;
}

// The app's OpenAPI document from a compiler output, if it has one.
export const openapiOf = (output) =>
  Object.entries(output.appPlugin ?? {}).find(([file]) => file.endsWith("/sp/app/openapi.json"))?.[1];
