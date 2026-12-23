// <sp-play>: full interactive SpacePress Playground component.
// Edits a real app, compiles it in-browser with compiler.wasm (src/wasm.rs), inspects every generated
// artifact and diff, shares edits via /wp-json/spacepress/v1/actions/share, and boots it in WordPress Playground.
import { fileView, diffView, mountEditor } from "./highlight.js";
import { Editor } from "@pierre/diffs/edit";
import { editedBlueprint, migrationInputs, playgroundUrl, runRequest } from "../lib/blueprint.ts";
import { filePicker, loadCompiler, loadPlayExample, loadTrees } from "./compiler-shared.js";
import { applyFixes, copyWithFeedback, el, inlineAnnotation, inlineMarks, openapiOf, showAnnotations, wireSplitDivider } from "./widgets-shared.js";

const fileOptions = { themeType: "dark", overflow: "scroll" };

const describe = (file, existed) => {
  if (file.endsWith("/schema.php")) return "Your collections, tables, fields, access rules, and routes as PHP arrays. WordPress registers post types, tables, and URLs from it.";
  if (file.endsWith("/functions.php")) return "Every hook, action, job, HTTP route, page, and component compiled to native PHP.";
  if (file.includes("/migrations/")) return existed ? "A file from the project's migration history." : "A migration file generated live for your schema change.";
  if (file.endsWith("db.d.ts")) return "Generated TypeScript definitions augmenting SpacePress Register types for ctx.db and spacepress/server.";
  if (file.endsWith("openapi.json")) return "OpenAPI 3.1 specification of the app's REST API.";
  if (file.includes("/client/")) return "Generated typed TypeScript client for browsers and external frontends.";
  return "Generated from your TypeScript source. Rebuilds automatically as you edit.";
};

class Play extends HTMLElement {
  static observedAttributes = ["data-open", "data-picker", "data-share", "open", "picker", "share", "example", "file", "shared", "hint"];

  revision = 0;
  builds = Promise.resolve();

  hasFlag(name) {
    return this.hasAttribute(`data-${name}`) || this.hasAttribute(name);
  }

  connectedCallback() {
    this.scheduleInit();
  }

  attributeChangedCallback(_name, oldValue, newValue) {
    if (oldValue !== newValue && this.isConnected) {
      this.scheduleInit(true);
    }
  }

  disconnectedCallback() {
    this.teardown();
  }

  teardown() {
    this.invalidateShare();
    this.startToken = (this.startToken ?? 0) + 1;
    this.exampleToken = (this.exampleToken ?? 0) + 1;
    this.revision++;
    this.files = undefined;
    this.compiled = undefined;
    clearTimeout(this.pending);
    this.editor = undefined;
    this.detach?.();
    this.detach = undefined;
    this.compiler = undefined;
    this.sourceView?.cleanUp();
    this.sourceView = undefined;
    this.outputView?.cleanUp();
    this.outputView = undefined;
    this.replaceChildren();
    this.started = false;
    this.classList.remove("sp-on", "is-fullscreen");
    document.body.classList.remove("sp-no-scroll");
    if (this.onEscKey) {
      window.removeEventListener("keydown", this.onEscKey);
      this.onEscKey = undefined;
    }
    delete this.dataset.ready;
  }

  signature() {
    return Play.observedAttributes
      .map((a) => `${a}=${this.hasAttribute(a) ? this.getAttribute(a) : "∅"}`)
      .join("&");
  }

  scheduleInit(force = false) {
    if (this.initQueued && !force) return;
    this.initQueued = true;
    queueMicrotask(() => {
      this.initQueued = false;
      if (!this.isConnected) return;
      const sig = this.signature();
      if (this.started && this.lastSig === sig) return;
      this.teardown();
      this.started = true;
      this.lastSig = sig;
      if (this.hasFlag("open")) { this.start(); return; }
      const button = el("button", { type: "button", className: "sp-go", textContent: "Boot Live WordPress in Browser →" });
      button.onclick = () => { closed.remove(); this.start(); };
      const note = el("span", { className: "sp-hint", textContent: this.getAttribute("hint") ?? "Edit TypeScript, compile to PHP & SQL in your browser, and boot it inside WordPress Playground." });
      const closed = el("div", { className: "sp-closed" }, button, note);
      this.append(closed);
    });
  }

  async start() {
    const token = (this.startToken = (this.startToken ?? 0) + 1);
    this.classList.add("sp-on");
    this.status = el("p", { className: "sp-status", role: "status" });
    this.status.setAttribute("aria-live", "polite");
    this.say("loading", "Loading SpacePress Playground…");
    this.append(this.status);

    this.index = SP_PLAY_INDEX;
    const exampleNames = Object.keys(this.index.examples);
    const asked = this.hasFlag("picker") ? new URLSearchParams(location.search) : new URLSearchParams();
    const wanted = asked.get("example") ?? this.getAttribute("example");
    const targetName = Object.hasOwn(this.index.examples, wanted) ? wanted : exampleNames[0];
    const targetFile = asked.get("file") ?? this.getAttribute("file");
    let shared = null;
    try { shared = JSON.parse(this.getAttribute("shared") ?? "null"); } catch { shared = null; }
    this.keepAddress = shared !== null;

    // Fetch only the requested example (~6 KB gz for tasks), file tree bundle, and WASM compiler
    // in parallel so source files render and become editable before WASM finishes downloading.
    const examplePromise = loadPlayExample(targetName);
    const treesPromise = loadTrees();
    const compilerPromise = loadCompiler();

    let loaded;
    try {
      loaded = await examplePromise;
      if (!this.isConnected || this.startToken !== token) return;
    } catch (error) {
      if (this.isConnected && this.startToken === token) {
        this.say("failed", `Could not load the example: ${error}`);
        const retry = el("button", { type: "button", textContent: "Retry example" });
        retry.onclick = () => {
          if (!this.isConnected || this.startToken !== token) return;
          this.status.remove();
          return this.start();
        };
        this.status.append(" ", retry);
      }
      return;
    }

    this.plugins = loaded.plugins;
    this.platform = loaded.platform;
    this.build();
    this.applyExample(targetName, loaded.example, targetFile, shared);

    treesPromise.then((trees) => {
      if (!trees || !this.isConnected || this.startToken !== token) return;
      this.FileTree = trees.FileTree;
      if (this.previous) this.trees();
      else this.renderSourceTree();
    });

    await this.prepareCompiler(token, compilerPromise);
  }

  async prepareCompiler(token, pending) {
    this.say("loading", "Loading SpacePress WASM compiler (7 MB)…");
    let compiler;
    try {
      compiler = await pending;
    } catch (error) {
      if (!this.isConnected || this.startToken !== token) return;
      this.say("failed", `Compiler unavailable. ${error.message}`);
      const retry = el("button", { type: "button", textContent: "Retry compiler" });
      retry.onclick = () => {
        retry.remove();
        this.prepareCompiler(token, loadCompiler());
      };
      this.runBtn.before(retry);
      return;
    }
    if (!this.isConnected || this.startToken !== token) return;
    this.compiler = compiler;
    if (!this.panes.inert) this.requestBuild();
  }

  say(state, text) { this.status.dataset.state = state; this.status.textContent = text; }

  build() {
    const button = (text, onclick, className = "") => { const b = el("button", { type: "button", textContent: text, className }); b.onclick = onclick; return b; };
    this.pickerEl = el("select");
    this.pickerEl.setAttribute("aria-label", "Example");
    this.pickerEl.append(...Object.entries(this.index.examples).map(([name, e]) => new Option(e.title, name)));
    this.pickerEl.onchange = () => this.loadExample(this.pickerEl.value);
    this.summary = el("span", { className: "sp-summary" });
    const bar = el("div", { className: "sp-bar" });
    if (this.hasFlag("picker")) bar.append(this.pickerEl);
    this.resetBtn = button("Reset", () => this.loadExample(this.name, this.source));
    this.resetBtn.disabled = true;
    bar.append(this.summary, this.resetBtn);
    this.shareBtn = button("Share", () => this.shareEdit());
    if (this.hasFlag("share")) bar.append(this.shareBtn);
    this.fullscreenBtn = button("Fullscreen", () => this.toggleFullscreen());
    this.fullscreenBtn.setAttribute("aria-pressed", "false");
    bar.append(this.fullscreenBtn);
    this.runBtn = button("Run in WordPress", () => this.runInWordPress(), "sp-go");
    this.runBtn.disabled = true;
    bar.append(this.runBtn);
    this.sharedNote = el("p", { className: "sp-shared", hidden: true });

    this.problems = el("ul", { className: "sp-problems" });
    this.problems.setAttribute("role", "alert");
    this.warningsEl = el("ul", { className: "sp-warnings", hidden: true });
    this.warningsEl.setAttribute("role", "status");
    this.hintsEl = el("ul", { className: "sp-hints", role: "status" });
    this.wordpress = el("section", { className: "sp-wordpress", hidden: true });
    this.note = el("span");
    this.tab = el("a", { href: "https://playground.wordpress.net/", target: "_blank", rel: "noopener", textContent: "Open in a new tab" });
    this.frame = el("iframe", { title: "WordPress running your SpacePress app" });
    this.wordpress.append(el("p", {}, this.note, " ", this.tab, " ", button("Close", () => { this.wordpress.hidden = true; this.frame.removeAttribute("src"); })), this.frame);

    const pane = (title, hint, toggles) => {
      const tree = el("div", { className: "sp-tree" });
      const file = el("div", { className: "sp-file" });
      const head = el("h2", {}, title, el("small", { textContent: hint }), ...toggles);
      return { section: el("section", { className: "sp-pane" }, head, el("div", { className: "sp-split" }, tree, file)), tree, file };
    };
    this.sourceDiff = button("My changes", () => { this.showSourceDiff = !this.showSourceDiff; this.showSource(); });
    this.outputDiff = button("Diff previous build", () => { this.showOutputDiff = !this.showOutputDiff; this.showOutput(); });
    this.copyOutBtn = button("Copy", () => this.copyOutput());
    const left = pane("You write", "click in the file and edit", [this.sourceDiff]);
    const right = pane("SpacePress compiles", "rebuilt live via WASM", [this.outputDiff, this.copyOutBtn, button("Download", () => this.download())]);
    right.section.classList.add("sp-out");
    this.about = el("p", { className: "sp-about" });
    right.section.querySelector(".sp-split").before(this.about);
    this.sourceTree = left.tree; this.sourceBox = left.file; this.outputTree = right.tree; this.outputBox = right.file;
    this.status.remove();
    const divider = el("div", {
      className: "sp-split-handle",
      role: "separator",
      tabIndex: 0,
      title: "Drag to resize panes (double-click to reset)",
    });
    divider.setAttribute("aria-orientation", "vertical");
    const panes = el("div", { className: "sp-panes" }, left.section, divider, right.section);
    this.panes = panes;
    wireSplitDivider(panes, divider, 980);
    this.append(bar, this.status, this.sharedNote, this.problems, this.warningsEl, this.hintsEl, this.wordpress, panes);
  }

  toggleFullscreen(force) {
    const next = typeof force === "boolean" ? force : !this.classList.contains("is-fullscreen");
    this.classList.toggle("is-fullscreen", next);
    document.body.classList.toggle("sp-no-scroll", next);
    if (this.fullscreenBtn) {
      this.fullscreenBtn.textContent = next ? "Exit fullscreen" : "Fullscreen";
      this.fullscreenBtn.setAttribute("aria-pressed", String(next));
    }
    if (next && !this.onEscKey) {
      this.onEscKey = (e) => { if (e.key === "Escape" && !e.defaultPrevented) this.toggleFullscreen(false); };
      window.addEventListener("keydown", this.onEscKey);
    } else if (!next && this.onEscKey) {
      window.removeEventListener("keydown", this.onEscKey);
      this.onEscKey = undefined;
    }
  }

  async compile(sources) {
    const { ledger } = this.currentExample.run;
    const { check, output: out } = await this.compiler.compile(runRequest(this.name, sources, ledger));
    if (!check.ok || !out) return { check, out: null, files: {} };
    const committed = migrationInputs(Object.entries(ledger.files));
    const openapi = openapiOf(out);
    return { check, out, files: {
      "sp/app/schema.php": out.schemaPhp,
      "sp/app/functions.php": out.functionsPhp,
      ...committed,
      ...migrationInputs(out.migrations),
      "sp/_generated/db.d.ts": out.genTs,
      ...Object.fromEntries(Object.entries(out.client).map(([file, text]) => [`sp/_generated/client/${file}`, text])),
      ...(openapi ? { "sp/app/openapi.json": openapi } : {}),
    } };
  }

  defaultFile() { return ["sp/schema.ts", "spacepress.config.ts"].find((file) => this.currentExample.shown.includes(file)) ?? this.currentExample.shown[0]; }

  remember() {
    if (!this.hasFlag("picker") || this.keepAddress) return;
    history.replaceState(null, "", `?example=${this.name}${this.source === this.defaultFile() ? "" : `&file=${encodeURIComponent(this.source)}`}`);
  }

  applyExample(name, example, file, shared = null) {
    clearTimeout(this.pending);
    this.name = name;
    this.currentExample = example;
    this.pickerEl.value = name;
    this.files = { ...this.currentExample.files };
    this.summary.textContent = this.currentExample.summary;
    this.source = file && this.currentExample.shown.includes(file) ? file : this.defaultFile();
    if (shared && typeof shared === "object") {
      for (const [f, text] of Object.entries(shared)) if (f in this.currentExample.files && typeof text === "string") this.files[f] = text;
      this.source = this.currentExample.shown.find((f) => this.files[f] !== this.currentExample.files[f]) ?? this.source;
    }
    this.output = "sp/app/schema.php";
    this.showSourceDiff = false; this.showOutputDiff = false; this.picked = false;
    this.wordpress.hidden = true; this.frame.removeAttribute("src");
    this.outputs = {};
    this.previous = this.original = undefined;
    this.compiled = undefined;
    this.lastDiagnostics = this.lastLintWarnings = undefined;
    this.clearMessages();
    this.outputTree.replaceChildren();
    this.showOutput();
    delete this.dataset.ready;
    this.remember();
    this.showSource();
    this.renderSourceTree();
  }

  hasEdits() {
    return Object.keys(this.files).some((file) => this.files[file] !== this.currentExample.files[file]);
  }

  requestBuild(debounce = false) {
    clearTimeout(this.pending);
    const revision = ++this.revision;
    this.resetBtn.disabled = !this.hasEdits();
    this.runBtn.disabled = true;
    this.compiled = undefined;
    if (!this.compiler) return;
    this.say("building", "Compiling…");
    // Serialize work for this editor so changes made during a slow compile coalesce.
    // Invalidate the old result immediately, even during the typing debounce.
    const enqueue = () => {
      this.builds = this.builds.then(() => this.rebuild(revision)).catch((error) => {
        if (revision !== this.revision) return;
        this.say("failed", `The compiler stopped: ${error}`);
        this.resetBtn.disabled = false;
      });
    };
    if (debounce) this.pending = setTimeout(enqueue, 150);
    else enqueue();
  }

  async loadExample(name, file) {
    this.invalidateShare();
    const loadToken = (this.exampleToken = (this.exampleToken ?? 0) + 1);
    this.revision++;
    clearTimeout(this.pending);
    this.panes.inert = true;
    this.shareBtn.disabled = this.runBtn.disabled = true;
    this.say("loading", `Loading ${this.index.examples[name].title}…`);
    let loaded;
    try {
      loaded = await loadPlayExample(name);
    } catch (error) {
      if (this.isConnected && this.exampleToken === loadToken) {
        this.pickerEl.value = this.name;
        if (this.compiler && this.compiled === undefined) this.requestBuild();
        this.say("failed", `Could not load ${name}: ${error}`);
      }
      return;
    } finally {
      if (this.isConnected && this.exampleToken === loadToken) {
        this.panes.inert = false;
        this.shareBtn.disabled = false;
        this.runBtn.disabled = !this.compiled;
      }
    }
    if (!this.isConnected || this.exampleToken !== loadToken) return;
    this.keepAddress = false;
    this.plugins = loaded.plugins;
    this.platform = loaded.platform;
    this.applyExample(name, loaded.example, file);
    this.requestBuild();
  }

  tree(host, paths, selected, statuses, onSelect) {
    if (!this.FileTree) {
      return filePicker(host, host === this.sourceTree ? "Source file" : "Output file", paths, selected, onSelect);
    }
    host.replaceChildren();
    const model = new this.FileTree({
      paths, initialExpansion: "open", flattenEmptyDirectories: true, density: "compact",
      icons: { set: "complete", colored: true }, initialSelectedPaths: [selected], gitStatus: statuses,
      onSelectionChange: (picked) => { if (picked.length === 1 && paths.includes(picked[0])) onSelect(picked[0]); },
    });
    model.render({ containerWrapper: host });
  }

  renderSourceTree() {
    if (!this.currentExample) return;
    const edited = Object.keys(this.files).filter((file) => this.files[file] !== this.currentExample.files[file]);
    if (this.resetBtn) this.resetBtn.disabled = edited.length === 0;
    this.tree(this.sourceTree, this.currentExample.shown, this.source, edited.map((path) => ({ path, status: "modified" })), (path) => { this.source = path; this.showSource(); this.remember(); });
  }

  applyInlineDiagnostics(diagnostics, lintWarnings) {
    const active = this.source;
    const here = (file) => !this.showSourceDiff && file === active;
    const { markers, annotations, otherDiagnostics, otherWarnings } = inlineMarks({
      diagnostics,
      lintWarnings,
      text: this.files?.[active] ?? "",
      diagnosticHere: (d) => d.location && here(d.location.file),
      warningHere: (w) => here(w.file),
    });
    if (this.editor && !this.showSourceDiff) {
      try { this.editor.setMarkers(markers); } catch {}
    }
    if (this.sourceView && !this.showSourceDiff) {
      this.activeAnnotationCount = showAnnotations(this.sourceView, annotations, this.activeAnnotationCount ?? 0);
    }
    return { externalDiags: otherDiagnostics, externalWarnings: otherWarnings };
  }

  showSource() {
    this.editor = undefined;
    this.detach?.(); this.detach = undefined;
    this.sourceView?.cleanUp();
    this.sourceBox.replaceChildren();
    this.activeAnnotationCount = 0;
    this.sourceDiff.setAttribute("aria-pressed", String(this.showSourceDiff));
    const name = this.source;
    if (this.showSourceDiff) {
      this.sourceView = diffView({ ...fileOptions, diffStyle: "unified", hunkSeparators: "simple" });
      this.sourceView.render({ oldFile: { name, contents: this.currentExample.files[name] }, newFile: { name, contents: this.files[name] }, containerWrapper: this.sourceBox });
      return;
    }
    this.sourceView = fileView({
      ...fileOptions,
      overflow: "wrap",
      renderAnnotation: (annotation) => inlineAnnotation(annotation, (w) => this.applyLintFixes([w])),
    });
    const editor = new Editor("file", { onChange: ({ file }) => {
      if (this.editor !== editor || file.name !== this.source || this.files[file.name] === file.contents) return;
      this.files[file.name] = file.contents;
      this.invalidateShare();
      this.requestBuild(true);
    } });
    this.detach = mountEditor(this.sourceView, editor, this.sourceBox, name, this.files[name], () => {
      this.editor = editor;
      if (this.lastDiagnostics || this.lastLintWarnings) {
        this.applyInlineDiagnostics(this.lastDiagnostics ?? [], this.lastLintWarnings ?? []);
      }
    });
  }

  showOutput() {
    this.outputView?.cleanUp();
    this.outputView = undefined;
    this.outputBox.replaceChildren();
    this.outputDiff.setAttribute("aria-pressed", String(this.showOutputDiff));
    const name = this.output;
    this.about.textContent = name in this.outputs ? describe(name, name in this.original) : "";
    if (!(name in this.outputs)) return;
    if (this.showOutputDiff) {
      this.outputView = diffView({ ...fileOptions, diffStyle: "unified", hunkSeparators: "simple" });
      this.outputView.render({ oldFile: { name, contents: this.previous[name] ?? "" }, newFile: { name, contents: this.outputs[name] }, containerWrapper: this.outputBox });
    } else {
      this.outputView = fileView(fileOptions);
      this.outputView.render({ file: { name, contents: this.outputs[name] }, containerWrapper: this.outputBox });
    }
  }

  trees() {
    this.renderSourceTree();
    const paths = Object.keys(this.outputs);
    if (!paths.includes(this.output)) this.output = paths[0];
    const statuses = paths.filter((path) => this.outputs[path] !== this.previous[path]).map((path) => ({ path, status: path in this.previous ? "modified" : "added" }));
    this.tree(this.outputTree, paths, this.output, statuses, (path) => { this.output = path; this.picked = true; this.showOutput(); });
  }

  clearMessages() {
    this.problems.replaceChildren();
    this.warningsEl.replaceChildren();
    this.warningsEl.hidden = true;
    this.hintsEl.replaceChildren();
  }

  async rebuild(revision) {
    if (revision !== this.revision) return;
    const started = performance.now();
    const files = this.files;
    const first = !this.original && !this.hasEdits();
    let result;
    // A shared edit or an edit made while the worker starts needs the original
    // output for its diff. Reuse that baseline across edits, never across resets.
    if (!this.original) {
      result = await this.compile(this.currentExample.files);
      if (files !== this.files) return;
      this.original = result.files;
      if (revision !== this.revision) return;
    }
    if (!first) {
      result = await this.compile(files);
      if (revision !== this.revision) return;
    }
    if (!this.previous) this.previous = this.outputs = this.original;
    this.compiled = result.out;
    this.runBtn.disabled = !result.out;
    this.dataset.ready = "";
    this.clearMessages();
    if (!result.out) {
      this.lastDiagnostics = result.check.diagnostics;
      this.lastLintWarnings = [];
      const { externalDiags } = this.applyInlineDiagnostics(result.check.diagnostics, []);
      for (const d of externalDiags) {
        const where = d.location ? `${d.location.file}:${d.location.line}:${d.location.column}` : d.code;
        const link = el("button", { type: "button", textContent: where });
        if (d.location && this.currentExample.shown.includes(d.location.file)) link.onclick = () => { this.source = d.location.file; this.showSourceDiff = false; this.showSource(); this.trees(); this.remember(); };
        const item = el("li", {}, link, ` ${d.message}`);
        if (d.help) item.append(el("span", { textContent: ` ${d.help}` }));
        this.problems.append(item);
      }
      const n = result.check.diagnostics.length;
      this.say("problems", `${n} problem${n === 1 ? "" : "s"}. Showing output from the last passing build.`);
      this.trees();
      // A shared edit can fail before the first output was drawn.
      if (!this.outputView && this.output in this.outputs) this.showOutput();
      return;
    }
    const same = first || (Object.keys(result.files).length === Object.keys(this.outputs).length &&
      Object.keys(result.files).every((file) => result.files[file] === this.outputs[file]));
    if (!same) { this.previous = this.outputs; this.outputs = result.files; }
    const differ = Object.keys(this.outputs).filter((file) => this.outputs[file] !== this.previous[file]);
    const ms = Math.round(performance.now() - started);
    const lintWarnings = result.out.lintWarnings ?? [];
    this.lastDiagnostics = [];
    this.lastLintWarnings = lintWarnings;
    const { externalWarnings } = this.applyInlineDiagnostics([], lintWarnings);
    const { warnings, hints } = result.out;
    for (const text of hints) this.hintsEl.append(el("li", { textContent: `Hint: ${text}` }));
    if (externalWarnings.length || warnings.length) {
      this.warningsEl.hidden = false;
      for (const text of warnings) this.warningsEl.append(el("li", { textContent: `Warning: ${text}` }));
      for (const w of externalWarnings) {
        const locBtn = el("button", { type: "button", className: "sp-warn-loc", textContent: `${w.file}:${w.line}:${w.column}` });
        if (this.currentExample.shown.includes(w.file)) {
          locBtn.onclick = () => { this.source = w.file; this.showSourceDiff = false; this.showSource(); this.trees(); this.remember(); };
        }
        const fixBtn = el("button", { type: "button", className: "sp-sb-autofix", textContent: "Auto-fix" });
        fixBtn.onclick = () => this.applyLintFixes([w]);
        this.warningsEl.append(
          el(
            "li",
            {},
            el("span", { className: "sp-sb-warn-rule", textContent: `warning[${w.rule}]` }),
            locBtn,
            el("span", { className: "sp-sb-warn-msg", textContent: w.message }),
            ...(w.replacement ? [fixBtn] : []),
          ),
        );
      }
    }
    const warningCount = lintWarnings.length + warnings.length;
    const warnSuffix = warningCount ? ` · ${warningCount} warning${warningCount === 1 ? "" : "s"}` : "";
    this.say(warningCount ? "warn" : "ok", `Built in ${ms} ms: ${Object.keys(this.outputs).length} files${differ.length ? `, ${differ.length} changed` : ""}${warnSuffix}.`);
    if (!same && differ.length) {
      const added = differ.find((file) => !(file in this.previous));
      const migration = differ.find((file) => file.endsWith("/migration.sql"));
      if (added) this.output = migration ?? added;
      else if (!differ.includes(this.output) || (migration && !this.picked)) this.output = migration ?? differ[0];
      this.showOutputDiff = true;
    }
    this.trees();
    this.showOutput();
  }

  applyLintFixes(warnings) {
    const byFile = new Map();
    for (const w of warnings) {
      if (!(w.file in this.files)) continue;
      if (!byFile.has(w.file)) byFile.set(w.file, []);
      byFile.get(w.file).push(w);
    }
    let changed = false;
    for (const [file, list] of byFile.entries()) {
      const next = applyFixes(this.files[file], list);
      if (next !== this.files[file]) {
        this.files[file] = next;
        changed = true;
      }
    }
    if (changed) {
      this.invalidateShare();
      this.showSource();
      this.requestBuild();
    }
  }

  copyOutput() {
    const content = this.outputs[this.output];
    if (!content || !this.copyOutBtn) return;
    copyWithFeedback(this.copyOutBtn, content);
  }

  download() {
    if (!(this.output in this.outputs)) return;
    const link = el("a", { href: URL.createObjectURL(new Blob([this.outputs[this.output]], { type: "text/plain" })), download: this.output.split("/").pop() });
    link.click();
    URL.revokeObjectURL(link.href);
  }

  invalidateShare() {
    this.shareRequest = undefined;
    if (this.sharedNote) this.sharedNote.hidden = true;
  }

  async shareEdit() {
    const share = this.shareRequest = {};
    const isCurrent = () => this.shareRequest === share;
    const changed = Object.fromEntries(Object.entries(this.files).filter(([file, text]) => text !== this.currentExample.files[file]));
    this.sharedNote.hidden = false;
    if (Object.keys(changed).length === 0) { this.sharedNote.textContent = "Nothing to share yet — edit any file first."; return; }
    this.sharedNote.textContent = "Saving share link…";
    try {
      const response = await fetch("/wp-json/spacepress/v1/actions/share", { method: "POST", credentials: "omit", headers: { "content-type": "application/json" }, body: JSON.stringify({ example: this.name, files: changed }) });
      const body = await response.json();
      if (!response.ok) throw new Error(body?.error?.message ?? body?.message ?? `HTTP ${response.status}`);
      if (!isCurrent()) return;
      const url = new URL(`/play?s=${body.data.key}`, location.href).href;
      this.keepAddress = true;
      history.replaceState(null, "", url);
      const link = el("a", { href: url, textContent: url });
      this.sharedNote.replaceChildren("Saved! Share this link to open your version: ", link);
      navigator.clipboard?.writeText(url).then(() => {
        if (isCurrent()) this.sharedNote.append(" (copied)");
      }, () => {});
    } catch (error) {
      if (isCurrent()) this.sharedNote.textContent = `Could not save share link: ${error.message}`;
    }
  }

  runInWordPress() {
    // Use the exact build displayed, including its generated migration IDs.
    if (this.runBtn.disabled) return;
    const out = this.compiled;
    this.wordpress.hidden = false;
    const refuse = (text) => { this.note.textContent = text; this.frame.hidden = true; this.tab.hidden = true; };
    if (!out) { refuse("Fix the compiler diagnostics first to run this app in WordPress."); return; }
    const site = (this.getAttribute("plugins") ?? this.plugins).replace(/\/$/, "");
    const built = editedBlueprint({ output: out, example: this.currentExample.run, site, platform: this.platform });
    if ("refused" in built) { refuse(built.refused); return; }
    const url = playgroundUrl(built.blueprint);
    this.note.textContent = `Running your compiled SpacePress plugin inside WordPress Playground in this tab (~30 MB initial download).${!built.seeded && this.currentExample.run.seed ? " Your edit changed the schema, so sample seed data was skipped." : ""}`;
    this.frame.hidden = false; this.frame.src = url;
    this.tab.hidden = false; this.tab.href = url;
    this.wordpress.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

if (!customElements.get("sp-play")) customElements.define("sp-play", Play);
