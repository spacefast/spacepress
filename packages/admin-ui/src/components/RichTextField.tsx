import {
  code,
  formatBold,
  formatItalic,
  formatListBullets,
  formatListNumbered,
  headingLevel2,
  headingLevel3,
  link as linkIcon,
  quote,
  redo,
  undo,
} from "@wordpress/icons";
import { Button, IconButton, Input, Textarea } from "@wordpress/ui";
import { EditorContent, useEditor, useEditorState, type Editor } from "@tiptap/react";
import { useEffect, useId, useRef, useState } from "react";

import { buttonProps } from "./buttonProps.js";
import type { RichTextFieldProps } from "./context.js";
import { extensions, fromEditor, hasBlocks, isEditable, toEditor } from "./richText.js";
import { useLatest } from "./ui.js";

/** Formatted text, or its HTML when it holds something the editor would lose. */
export default function RichTextField(props: RichTextFieldProps) {
  const { column, value, disabled, invalid, onChange } = props;
  const id = useId();
  // The last value the editor wrote needs no check: it can hold its own text.
  const written = useRef<string | null>(null);
  const [checked, setChecked] = useState(() => ({ value, editable: isEditable(value) }));
  let { editable } = checked;
  if (checked.value !== value) {
    editable = (checked.editable && written.current === value) || isEditable(value);
    setChecked({ value, editable });
  }
  // Text stored as blocks stays blocks, even once it is cleared and written again.
  const asBlocks = useRef(false);
  if (value) asBlocks.current = hasBlocks(value);
  const [asHtml, setAsHtml] = useState(false);
  const isHtml = asHtml || !editable;
  return (
    <div className="sp-ui-field">
      <span id={id} className="sp-ui-label">
        {column.label}
      </span>
      {isHtml ? (
        <Textarea
          className="sp-ui-textarea is-mono"
          aria-labelledby={id}
          aria-invalid={invalid || undefined}
          rows={8}
          value={value}
          placeholder={column.placeholder}
          disabled={disabled}
          onValueChange={onChange}
        />
      ) : (
        <VisualEditor
          {...props}
          labelId={id}
          asBlocks={asBlocks}
          onChange={(next) => {
            written.current = next;
            onChange(next);
          }}
          onHtml={() => setAsHtml(true)}
        />
      )}
      {isHtml &&
        (editable ? (
          <div>
            <Button type="button" {...buttonProps("ghost", "compact")} onClick={() => setAsHtml(false)}>
              Back to the editor
            </Button>
          </div>
        ) : (
          <p className="sp-ui-help">
            This text has formatting the editor can’t show, so it’s edited as HTML.
          </p>
        ))}
      {column.help && <p className="sp-ui-help">{column.help}</p>}
    </div>
  );
}

function VisualEditor({
  column,
  value,
  disabled,
  invalid,
  labelId,
  asBlocks,
  onChange,
  onHtml,
}: RichTextFieldProps & {
  labelId: string;
  asBlocks: { readonly current: boolean };
  onHtml: () => void;
}) {
  const change = useLatest(onChange);
  const emitted = useRef(value);
  const editor = useEditor({
    extensions,
    content: toEditor(value),
    editable: !disabled,
    // The dashboard renders on the client only, and so does this.
    immediatelyRender: true,
    editorProps: {
      attributes: {
        class: "sp-ui-rich-text",
        role: "textbox",
        "aria-multiline": "true",
        "aria-labelledby": labelId,
        ...(column.required ? { "aria-required": "true" } : {}),
      },
    },
    onUpdate: ({ editor: current }) => {
      emitted.current = fromEditor(current.getHTML(), asBlocks.current);
      change.current(emitted.current);
    },
  });
  useEffect(() => {
    editor.setEditable(!disabled, false);
  }, [editor, disabled]);
  useEffect(() => {
    // A save can return the text cleaned up, or a newer copy can be loaded.
    if (value === emitted.current) return;
    emitted.current = value;
    editor.commands.setContent(toEditor(value), { emitUpdate: false });
  }, [editor, value]);
  return (
    <div className="sp-ui-rich" data-invalid={invalid || undefined}>
      <Toolbar editor={editor} disabled={disabled} label={column.label} onHtml={onHtml} />
      <EditorContent editor={editor} />
    </div>
  );
}

function Toolbar({ editor, disabled, label, onHtml }: {
  editor: Editor;
  disabled: boolean;
  label: string;
  onHtml: () => void;
}) {
  const [address, setAddress] = useState<string | null>(null);
  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      link: e.isActive("link"),
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      bullets: e.isActive("bulletList"),
      numbers: e.isActive("orderedList"),
      quote: e.isActive("blockquote"),
      undo: e.can().undo(),
      redo: e.can().redo(),
    }),
  });
  const run = () => editor.chain().focus();
  const toggles = [
    ["Bold", formatBold, state.bold, () => run().toggleBold().run()],
    ["Italic", formatItalic, state.italic, () => run().toggleItalic().run()],
    ["Heading 2", headingLevel2, state.h2, () => run().toggleHeading({ level: 2 }).run()],
    ["Heading 3", headingLevel3, state.h3, () => run().toggleHeading({ level: 3 }).run()],
    ["Bulleted list", formatListBullets, state.bullets, () => run().toggleBulletList().run()],
    ["Numbered list", formatListNumbered, state.numbers, () => run().toggleOrderedList().run()],
    ["Quote", quote, state.quote, () => run().toggleBlockquote().run()],
  ] as const;
  const applyLink = () => {
    const href = (address ?? "").trim();
    setAddress(null);
    if (!href) {
      run().extendMarkRange("link").unsetLink().run();
      return;
    }
    // "example.com" is a site; a page beside this one starts with "./" or "../".
    const url = /^(?:[a-z][a-z\d+.-]*:|[/#?]|\.\.?(?:\/|$))/i.test(href) ? href : `https://${href}`;
    if (editor.state.selection.empty && !state.link) {
      run().insertContent({ type: "text", text: href, marks: [{ type: "link", attrs: { href: url } }] }).run();
    } else run().extendMarkRange("link").setLink({ href: url }).run();
  };
  const button = buttonProps("ghost", "compact", "sp-ui-icon-btn");
  return (
    <>
      <div role="toolbar" aria-label={`Format ${label.toLowerCase()}`} className="sp-ui-rich-toolbar">
        {toggles.map(([name, icon, on, toggle]) => (
          <IconButton key={name} {...button} type="button" icon={icon} label={name} aria-pressed={on} disabled={disabled} onClick={toggle} />
        ))}
        <IconButton
          {...button}
          type="button"
          icon={linkIcon}
          label="Link"
          aria-pressed={state.link}
          disabled={disabled}
          onClick={() =>
            setAddress(address === null ? String(editor.getAttributes("link").href ?? "") : null)
          }
        />
        <IconButton {...button} type="button" icon={undo} label="Undo" disabled={disabled || !state.undo} onClick={() => run().undo().run()} />
        <IconButton {...button} type="button" icon={redo} label="Redo" disabled={disabled || !state.redo} onClick={() => run().redo().run()} />
        <IconButton {...button} type="button" icon={code} label="Edit as HTML" disabled={disabled} onClick={onHtml} />
      </div>
      {address !== null && (
        <div className="sp-ui-rich-link">
          <Input
            className="sp-ui-input"
            aria-label="Link address"
            placeholder="https://"
            inputMode="url"
            autoCapitalize="none"
            spellCheck={false}
            autoFocus
            value={address}
            disabled={disabled}
            onValueChange={setAddress}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                applyLink();
              } else if (event.key === "Escape") setAddress(null);
            }}
          />
          <Button type="button" {...buttonProps("secondary", "compact")} disabled={disabled} onClick={applyLink}>
            {address.trim() || !state.link ? "Apply" : "Remove link"}
          </Button>
        </div>
      )}
    </>
  );
}
