// <sp-sandbox>: compact, editable inline live compiler widget powered by compiler.wasm.
// Supports multiple <sp-preset> tabs, optional <sp-base> for real incremental SQL migration diffs,
// instant TS -> PHP / SQL / db.d.ts / OpenAPI / Client output tabs, unified diff toggle, and live diagnostics.
import { fileView, diffView, mountEditor } from "./highlight.js";
import { Editor } from "@pierre/diffs/edit";
import { migrationInputs } from "../lib/blueprint.ts";
import { loadCompiler } from "./compiler-shared.js";
import { applyFixes, copyWithFeedback, el, inlineAnnotation, inlineMarks, openapiOf, showAnnotations, trimBlankLines, wireSplitDivider } from "./widgets-shared.js";

const fileOptions = { themeType: "dark", overflow: "scroll" };

const TAB_LABELS = {
  "sp/app/schema.php": "schema.php",
  "sp/app/functions.php": "functions.php",
  "sp/_generated/db.d.ts": "db.d.ts",
  "sp/app/openapi.json": "openapi.json",
  "sp/_generated/client/types.ts": "client/types.ts",
};

function labelForOutput(path) {
  if (TAB_LABELS[path]) return TAB_LABELS[path];
  if (path.includes("/migrations/")) return path.split("/").slice(-2).join("/");
  return path.split("/").pop();
}

class Sandbox extends HTMLElement {
  static observedAttributes = ["data-key"];

  connectedCallback() {
    // The router can restore a DOM copy of an activated editor without its listeners.
    this.querySelector(":scope > .sp-sb-root")?.remove();
    this.classList.remove("sp-sb-ready");
    delete this.dataset.ready;
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== null && oldValue !== newValue) this.teardown();
  }

  disconnectedCallback() {
    this.teardown();
  }

  teardown() {
    this.revision = (this.revision ?? 0) + 1;
    this.preparing = null;
    clearTimeout(this.timer);
    this.detachEditor?.();
    this.detachEditor = undefined;
    this.editor = undefined;
    this.sourceView?.cleanUp();
    this.sourceView = undefined;
    this.outView?.cleanUp();
    this.outView = undefined;
    this.uiRoot?.remove();
    this.uiRoot = undefined;
    this.compiler = null;
    delete this.dataset.ready;
    this.classList.remove("sp-sb-ready");
  }

  activate(preset) {
    this.teardown();

    const defs = this.querySelector(":scope > .sp-sb-defs") ?? this;
    const baseNode = defs.querySelector(":scope > sp-base");
    this.baseSource = baseNode ? trimBlankLines(baseNode.textContent) : null;
    this.baseFile = baseNode?.getAttribute("file") ?? "spacepress.config.ts";

    const presetNodes = [...defs.querySelectorAll("sp-preset")];
    if (presetNodes.length === 0) {
      const text = trimBlankLines(defs.textContent);
      this.presets = [{
        label: this.getAttribute("label") ?? "spacepress.config.ts",
        file: this.getAttribute("file") ?? "spacepress.config.ts",
        description: this.getAttribute("description") ?? "",
        defaultOutput: this.getAttribute("output") ?? "",
        code: text,
      }];
    } else {
      this.presets = presetNodes.map((n, i) => ({
        label: n.getAttribute("label") ?? `Example ${i + 1}`,
        file: n.getAttribute("file") ?? "spacepress.config.ts",
        description: n.getAttribute("description") ?? "",
        defaultOutput: n.getAttribute("output") ?? "",
        code: trimBlankLines(n.textContent),
      }));
    }

    this.activePreset = Number(preset ?? 0);
    this.currentCode = this.presets[this.activePreset].code;
    this.showDiff = this.hasAttribute("diff");
    this.selectedOutput = "";
    this.outputs = {};
    this.baselineOutputs = {};
    this.previousOutputs = {};
    this.baseMigrations = {};

    this.uiRoot = el("div", { className: "sp-sb-root" });
    this.append(this.uiRoot);
    this.buildChrome();
    this.renderSourceEditor(preset === undefined);
    if (preset !== undefined) this.presetButtons[this.activePreset].focus({ preventScroll: true });
    this.compileCurrent(true);
  }

  buildChrome() {
    const header = el("div", { className: "sp-sb-head" });
    const leftHead = el("div", { className: "sp-sb-presets" });

    if (this.presets.length > 1) {
      this.presetButtons = this.presets.map((preset, idx) => {
        const btn = el("button", {
          type: "button",
          className: `sp-sb-preset${idx === this.activePreset ? " is-active" : ""}`,
          textContent: preset.label,
        });
        btn.onclick = () => this.selectPreset(idx);
        return btn;
      });
      leftHead.append(...this.presetButtons);
    } else {
      leftHead.append(el("span", { className: "sp-sb-title", textContent: this.getAttribute("title") ?? this.presets[0].label }));
    }

    const actions = el("div", { className: "sp-sb-actions" });
    this.statusBadge = el("button", { type: "button", className: "sp-sb-status", textContent: "Ready to compile", disabled: true });
    this.statusBadge.setAttribute("aria-live", "polite");
    this.statusBadge.onclick = () => {
      if (!this.compiler) return this.compileCurrent(true);
      const diag = this.uiRoot?.querySelector(".sp-inline-diag");
      if (diag) diag.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    this.diffBtn = el("button", { type: "button", className: "sp-sb-btn", textContent: "Diff", disabled: true });
    this.diffBtn.setAttribute("aria-pressed", String(this.showDiff));
    this.diffBtn.onclick = () => {
      this.showDiff = !this.showDiff;
      this.diffBtn.setAttribute("aria-pressed", String(this.showDiff));
      this.renderOutput();
    };
    this.resetBtn = el("button", { type: "button", className: "sp-sb-btn", textContent: "Reset", disabled: true });
    this.resetBtn.onclick = () => {
      this.currentCode = this.presets[this.activePreset].code;
      this.updateResetState();
      this.renderSourceEditor();
      this.compileCurrent(true);
    };
    actions.append(this.statusBadge, this.diffBtn, this.resetBtn);

    const playExample = this.getAttribute("play-example");
    if (playExample) {
      actions.append(el("a", {
        className: "sp-sb-link",
        href: `/play?example=${encodeURIComponent(playExample)}`,
        textContent: "Full Playground →",
      }));
    }

    header.append(leftHead, actions);

    this.descBar = el("div", { className: "sp-sb-desc" });
    this.updateDescription();

    this.problems = el("ul", { className: "sp-sb-problems", hidden: true });
    this.problems.setAttribute("role", "alert");

    this.warningsEl = el("ul", { className: "sp-sb-warnings", hidden: true });
    this.warningsEl.setAttribute("role", "status");

    const sourcePane = el("div", { className: "sp-sb-pane sp-sb-source" });
    const sourceHead = el("div", { className: "sp-sb-pane-bar" },
      el("span", { className: "sp-sb-file-label", textContent: this.presets[this.activePreset].file }),
      el("span", { className: "sp-sb-edit-hint", textContent: "Editable TypeScript" }),
    );
    this.sourceFileLabel = sourceHead.querySelector(".sp-sb-file-label");
    this.sourceBox = el("div", { className: "sp-sb-code" });
    sourcePane.append(sourceHead, this.sourceBox);

    const outPane = el("div", { className: "sp-sb-pane sp-sb-out" });
    const outHead = el("div", { className: "sp-sb-pane-bar sp-sb-out-bar" });
    this.outTabs = el("div", { className: "sp-sb-tabs", role: "tablist" });
    this.outTabs.addEventListener("scroll", () => this.syncTabOverflow(), { passive: true });
    this.outTabs.addEventListener("wheel", (e) => {
      if (this.outTabs.scrollWidth > this.outTabs.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        this.outTabs.scrollLeft += e.deltaY;
      }
    }, { passive: false });
    this.outTabs.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const tabs = [...this.outTabs.querySelectorAll('[role="tab"]')];
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      e.preventDefault();
      const next = tabs[(idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      next?.focus();
      next?.click();
    });
    this.copyOutBtn = el("button", { type: "button", className: "sp-sb-copy", textContent: "Copy" });
    this.copyOutBtn.onclick = () => {
      const content = this.outputs[this.selectedOutput];
      if (content) copyWithFeedback(this.copyOutBtn, content);
    };
    outHead.append(this.outTabs, this.copyOutBtn);
    this.outBox = el("div", { className: "sp-sb-code" });
    outPane.append(outHead, this.outBox);

    const divider = el("div", {
      className: "sp-split-handle",
      role: "separator",
      tabIndex: 0,
      title: "Drag to resize panes (double-click to reset)",
    });
    divider.setAttribute("aria-orientation", "vertical");

    const body = el("div", { className: "sp-sb-grid" }, sourcePane, divider, outPane);
    wireSplitDivider(body, divider, 920);
    this.uiRoot.append(header, this.descBar, this.problems, this.warningsEl, body);
    this.classList.add("sp-sb-ready");
  }

  updateDescription() {
    const desc = this.presets[this.activePreset]?.description;
    if (desc) {
      this.descBar.textContent = desc;
      this.descBar.hidden = false;
    } else {
      this.descBar.hidden = true;
    }
  }

  updateResetState() {
    if (!this.resetBtn) return;
    const dirty = this.currentCode !== this.presets[this.activePreset]?.code;
    this.resetBtn.disabled = !dirty;
  }

  selectPreset(idx) {
    this.activePreset = idx;
    this.currentCode = this.presets[idx].code;
    this.presetButtons?.forEach((b, i) => b.classList.toggle("is-active", i === idx));
    this.sourceFileLabel.textContent = this.presets[idx].file;
    this.updateDescription();
    this.updateResetState();
    this.renderSourceEditor();
    this.compileCurrent(true);
  }

  applyInlineDiagnostics(diagnostics, lintWarnings) {
    const preset = this.presets[this.activePreset];
    const { markers, annotations, otherDiagnostics } = inlineMarks({
      diagnostics,
      lintWarnings,
      text: this.currentCode,
      diagnosticHere: (d) => d.location && (!d.location.file || d.location.file === preset.file),
      warningHere: (w) => w.file === preset.file,
    });
    if (this.editor) {
      try { this.editor.setMarkers(markers); } catch {}
    } else this.pendingMarkers = markers;
    if (this.sourceView) {
      this.activeAnnotationCount = showAnnotations(this.sourceView, annotations, this.activeAnnotationCount ?? 0);
    }
    return otherDiagnostics;
  }

  renderSourceEditor(focus = false) {
    this.detachEditor?.();
    this.detachEditor = undefined;
    this.editor = undefined;
    this.sourceView?.cleanUp();
    this.sourceBox.replaceChildren();
    this.activeAnnotationCount = 0;

    const preset = this.presets[this.activePreset];
    this.sourceView = fileView({
      ...fileOptions,
      overflow: "wrap",
      disableFileHeader: true,
      renderAnnotation: (annotation) => inlineAnnotation(annotation, (w) => this.applyLintFixes([w])),
    });
    this.pendingMarkers = null;
    const active = document.activeElement;
    const editor = new Editor("file", {
      onChange: ({ file }) => {
        if (this.currentCode === file.contents) return;
        this.currentCode = file.contents;
        this.updateResetState();
        this.setStatus("building", "Compiling…");
        // Invalidate pending diagnostics immediately, including during the debounce.
        this.revision++;
        clearTimeout(this.timer);
        this.timer = setTimeout(() => this.compileCurrent(false), 120);
      },
    });
    this.detachEditor = mountEditor(this.sourceView, editor, this.sourceBox, preset.file, this.currentCode, () => {
      this.editor = editor;
      if (this.pendingMarkers) editor.setMarkers(this.pendingMarkers);
      if (focus && document.activeElement === active) editor.focus({ preventScroll: true });
    });
  }

  setStatus(state, text) {
    this.statusBadge.dataset.state = state;
    this.statusBadge.textContent = text;
    const clickable = state === "error" || state === "warn";
    this.statusBadge.disabled = !clickable;
    this.statusBadge.classList.toggle("is-clickable", clickable);
    this.statusBadge.title = clickable && this.compiler ? "Jump to diagnostic" : "";
  }

  syncTabOverflow() {
    if (!this.outTabs) return;
    const { scrollLeft, scrollWidth, clientWidth } = this.outTabs;
    this.outTabs.classList.toggle("has-overflow-left", scrollLeft > 2);
    this.outTabs.classList.toggle("has-overflow-right", scrollLeft + clientWidth < scrollWidth - 2);
  }

  updateDiffState() {
    if (!this.diffBtn) return;
    const hasChanges = Object.keys(this.outputs).some((k) => this.outputs[k] !== (this.previousOutputs[k] ?? ""));
    this.diffBtn.disabled = !hasChanges;
    this.diffBtn.title = hasChanges ? "Toggle unified diff against previous build" : "Edit code to inspect diff";
    if (!hasChanges && this.showDiff) {
      this.showDiff = false;
      this.diffBtn.setAttribute("aria-pressed", "false");
    }
  }

  async prepareCompiler() {
    const { baseFile, baseSource } = this;
    const compiler = await loadCompiler();
    const base = baseSource && await compiler.compile({
      name: "sandbox",
      files: this.buildFileMap(baseFile, baseSource),
    });
    return { compiler, baseline: base?.output };
  }

  buildFileMap(file, code) {
    if (file === "spacepress.config.ts") {
      return { "spacepress.config.ts": code };
    }
    return {
      "spacepress.config.ts": `import { defineConfig } from "spacepress";\nexport * from "./${file.replace(/\.tsx?$/, "")}";\nexport default defineConfig({ name: "sandbox" });\n`,
      [file]: code,
    };
  }

  extractOutputs(out) {
    const map = migrationInputs(out.migrations);
    if (out.schemaPhp) map["sp/app/schema.php"] = out.schemaPhp;
    if (out.functionsPhp && out.functionsPhp.trim().length > 0) map["sp/app/functions.php"] = out.functionsPhp;
    if (out.genTs) map["sp/_generated/db.d.ts"] = out.genTs;
    const openapi = openapiOf(out);
    if (openapi) map["sp/app/openapi.json"] = openapi;
    if (out.client?.["types.ts"]) map["sp/_generated/client/types.ts"] = out.client["types.ts"];
    return map;
  }

  async compileCurrent(reset) {
    clearTimeout(this.timer);
    const revision = ++this.revision;
    const preset = this.presets[this.activePreset];
    this.resetOnBuild ||= reset;
    let result, started;
    try {
      if (!this.compiler) {
        this.setStatus("loading", "Loading compiler…");
        const { compiler, baseline } = await (this.preparing ??= this.prepareCompiler());
        if (revision !== this.revision) return;
        this.preparing = null;
        this.compiler = compiler;
        if (baseline) {
          this.baseMigrations = migrationInputs(baseline.migrations);
          this.baselineOutputs = this.extractOutputs(baseline);
        }
      }
      this.setStatus("building", "Compiling…");
      started = performance.now();
      result = await this.compiler.compile({
        name: "sandbox",
        files: { ...this.buildFileMap(preset.file, this.currentCode), ...this.baseMigrations },
      });
    } catch (err) {
      if (revision !== this.revision) return;
      this.preparing = null;
      this.compiler = null;
      delete this.dataset.ready;
      this.setStatus("error", "Retry compilation");
      this.problems.replaceChildren(el("li", { textContent: String(err.message ?? err) }));
      this.problems.hidden = false;
      return;
    }
    if (revision !== this.revision) return;
    this.dataset.ready = "";
    this.problems.replaceChildren();
    this.problems.hidden = true;
    this.warningsEl.replaceChildren();
    this.warningsEl.hidden = true;
    if (!result.check.ok || !result.output) {
      const unlocated = this.applyInlineDiagnostics(result.check.diagnostics, []);
      if (unlocated.length > 0) {
        this.problems.hidden = false;
        for (const d of unlocated) {
          const loc = d.location ? `${d.location.file}:${d.location.line}:${d.location.column}` : d.code;
          const li = el("li", {}, el("code", { textContent: loc }), ` ${d.message}`);
          if (d.help) li.append(el("span", { className: "sp-sb-help", textContent: ` — ${d.help}` }));
          this.problems.append(li);
        }
      }
      const n = result.check.diagnostics.length;
      this.setStatus("error", `${n} diagnostic${n === 1 ? "" : "s"}`);
      return;
    }

    const lintWarnings = result.output.lintWarnings ?? [];
    this.applyInlineDiagnostics([], lintWarnings);

    const nextOutputs = this.extractOutputs(result.output);
    const isReset = this.resetOnBuild;
    this.resetOnBuild = false;
    this.previousOutputs = isReset ? { ...(this.baseSource ? this.baselineOutputs : nextOutputs) } : this.outputs;
    this.outputs = nextOutputs;

    const keys = Object.keys(this.outputs);
    const preferred = preset.defaultOutput || this.getAttribute("default-tab") || "";
    if (isReset || !this.selectedOutput || !(this.selectedOutput in this.outputs)) {
      const match = preferred
        ? keys.find((k) => k === preferred || labelForOutput(k) === preferred || k.includes(preferred))
        : null;
      this.selectedOutput = match ?? keys[0] ?? "";
    } else {
      const newMig = keys.find((k) => k.endsWith("/migration.sql") && !(k in this.previousOutputs));
      if (newMig) this.selectedOutput = newMig;
    }

    const ms = Math.max(1, Math.round(performance.now() - started));
    if (lintWarnings.length > 0) {
      this.setStatus("warn", `Compiled in ${ms} ms · ${lintWarnings.length} warning${lintWarnings.length === 1 ? "" : "s"}`);
    } else {
      this.setStatus("ok", `Compiled in ${ms} ms · ${keys.length} outputs`);
    }
    this.updateDiffState();
    this.renderOutputTabs();
    this.renderOutput();
  }

  applyLintFixes(warnings) {
    const preset = this.presets[this.activePreset];
    const next = applyFixes(this.currentCode, warnings.filter((w) => w.file === preset.file));
    if (next !== this.currentCode) {
      this.currentCode = next;
      this.updateResetState();
      this.renderSourceEditor();
      this.compileCurrent(false);
    }
  }

  renderOutputTabs() {
    this.outTabs.replaceChildren();
    const keys = Object.keys(this.outputs);
    for (const key of keys) {
      const changed = key in this.previousOutputs
        ? this.outputs[key] !== this.previousOutputs[key]
        : Object.keys(this.previousOutputs).length > 0;
      const btn = el("button", {
        type: "button",
        role: "tab",
        className: `sp-sb-tab${key === this.selectedOutput ? " is-active" : ""}${changed ? " is-changed" : ""}`,
        textContent: labelForOutput(key),
        title: key,
      });
      btn.setAttribute("aria-selected", String(key === this.selectedOutput));
      btn.onclick = () => {
        this.selectedOutput = key;
        this.renderOutputTabs();
        this.renderOutput();
        this.outTabs.querySelector(".is-active")?.scrollIntoView({ inline: "nearest", block: "nearest" });
      };
      this.outTabs.append(btn);
    }
    requestAnimationFrame(() => this.syncTabOverflow());
  }

  renderOutput() {
    this.outView?.cleanUp();
    this.outBox.replaceChildren();
    const name = this.selectedOutput;
    if (!name || !(name in this.outputs)) return;
    const contents = this.outputs[name];
    const prev = this.previousOutputs[name] ?? "";
    if (this.showDiff && prev !== contents) {
      this.outView = diffView({ ...fileOptions, diffStyle: "unified", hunkSeparators: "simple", disableFileHeader: true });
      this.outView.render({
        oldFile: { name, contents: prev },
        newFile: { name, contents },
        containerWrapper: this.outBox,
      });
    } else {
      this.outView = fileView({ ...fileOptions, disableFileHeader: true });
      this.outView.render({
        file: { name, contents },
        containerWrapper: this.outBox,
      });
    }
  }
}

if (!customElements.get("sp-sandbox")) customElements.define("sp-sandbox", Sandbox);
