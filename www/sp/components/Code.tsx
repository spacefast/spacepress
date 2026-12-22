import { CopyButton } from "./CopyButton";
import { sources } from "../data/sources";

export function Code({ code, file, lang }: { code: string; file?: string; lang?: string }) {
  return (
    <div className="sp-code-copy">
      <sp-code file={file} data-lang={lang} data-sp-native-copy="">
        {code}
      </sp-code>
      <CopyButton label="Copy"
        description={file ? `Copy ${file}` : "Copy code"} variant="code" />
    </div>
  );
}

export function Cmd({ command }: { command: string }) {
  return (
    <div className="sp-code-copy sp-command-copy">
      <sp-code className="sp-cmd-code" data-lang="sh" data-sp-native-copy="">
        {command}
      </sp-code>
      <CopyButton label="Copy" description="Copy command" variant="code" />
    </div>
  );
}

export function ProjectExplorer({ project, open }: { project: string; open: string }) {
  const prefix = `${project}/`;
  const files = sources.filter((s) => s.path.startsWith(prefix));
  return (
    <sp-example open={open}>
      <div className="sp-example-tree sp-sb-pane-bar">
        <span className="sp-sb-file-label">{open}</span>
        <button type="button" className="sp-sb-btn">Browse files</button>
      </div>
      {files.map((f) => {
        const rel = f.path.slice(prefix.length);
        return (
          <sp-code key={rel} className={rel === open ? "sp-open" : undefined} file={rel} note={f.note ?? undefined} label={f.label ?? undefined}>
            {f.text}
          </sp-code>
        );
      })}
    </sp-example>
  );
}

export interface SandboxPreset {
  label: string;
  file?: string;
  output?: string;
  code: string;
}

export function Sandbox({
  title,
  presets,
  base,
  diff,
  defaultTab,
}: {
  title?: string;
  presets: SandboxPreset[];
  base?: string;
  diff?: boolean;
  defaultTab?: string;
}) {
  const key = `${title ?? ""}|${presets.map((p) => p.label).join(",")}|${base ? "b" : ""}|`;
  return (
    <sp-sandbox
      data-key={key}
      title={title}
      diff={diff ? "" : undefined}
      default-tab={defaultTab}
    >
      <div className="sp-sb-defs">
        {base && <sp-base hidden file="spacepress.config.ts">{base}</sp-base>}
        <div className="sp-sb-head">
          <div className="sp-sb-presets">
            {presets.length > 1 ? presets.map((p, index) => (
              <button key={p.label} type="button" className={index === 0 ? "sp-sb-preset is-active" : "sp-sb-preset"} data-preset={index}>{p.label}</button>
            )) : <span className="sp-sb-title">{title ?? presets[0]?.label}</span>}
          </div>
          <div className="sp-sb-actions">
            <span className="sp-sb-status" role="status">{presets[0]?.file ?? "spacepress.config.ts"}</span>
            <button type="button" className="sp-sb-btn">Edit &amp; run</button>
          </div>
        </div>
        <div className="sp-sb-grid">
          {presets.map((p) => (
            <sp-preset
              key={p.label}
              label={p.label}
              file={p.file ?? "spacepress.config.ts"}
              output={p.output}
            >
              {p.code}
            </sp-preset>
          ))}
        </div>
      </div>
    </sp-sandbox>
  );
}
