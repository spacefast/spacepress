import { useCallback, useEffect, useRef, useState } from 'react';
import { Button, Dialog } from '@spacepress-admin/design-system';
import { useDocumentChanges } from '@spacepress-admin/admin-toolkit';
import { getAdminClient, message } from './api';
import { isRow, type Row } from './model';
import { fieldRef, visualRecord, type FieldRef, type Selection } from './visual-record';
import { differences, readValue, storedValue } from './visual-review';
import { VisualFields } from './visual-fields';
import './visual-canvas.scss';

function previewUrl(origin: string, path: string, token?: string) {
	const url = new URL(origin);
	if (!/^https?:$/.test(url.protocol)) throw new Error('Invalid frontend URL.');
	// Assign only the pathname. The configured frontend owns the origin.
	url.pathname = path;
	url.search = '?sp_edit=1';
	if (token) url.searchParams.set('preview', token);
	return url;
}

function matches(a: FieldRef, b: FieldRef) {
	return a.collection === b.collection && a.id === b.id && a.field === b.field && a.index === b.index && a.layout === b.layout;
}

function plain(item: Selection) {
	const { name, row } = item;
	return item.spec.columns[name].type === 'text' && typeof row[name] === 'string';
}

function valueOf(item: Selection) {
	return readValue(item.spec, item.name, item.row[item.name]);
}

export function VisualCanvas({ frontend, path }: { frontend: string; path: string }) {
	const frame = useRef<HTMLIFrameElement>(null);
	const [url, setUrl] = useState(() => previewUrl(frontend, path));
	const [location, setLocation] = useState(url.pathname);
	const [item, setItem] = useState<Selection>();
	const [value, setValue] = useState<unknown>();
	const running = useRef(false);
	const [busy, setBusy] = useState(false);
	const [failure, setFailure] = useState('');
	const [changes, setChanges] = useState<Row[]>();
	const [previewed, setPreviewed] = useState<string>();
	const [notice, setNotice] = useState('Select text, an image or a section on the page.');
	const client = getAdminClient();
	const dirty = !!item && JSON.stringify(value) !== JSON.stringify(valueOf(item));
	const send = useCallback((type: string, ref: FieldRef, next?: unknown) => {
		frame.current?.contentWindow?.postMessage({ type: 'spacepress:' + type, ref, value: next }, url.origin);
	}, [url.origin]);

	useEffect(() => {
		if (item) send('dirty', item.ref, dirty);
	}, [dirty, item, send]);

	const run = useCallback(async (task: () => Promise<void>) => {
		if (running.current) return false;
		running.current = true;
		setBusy(true);
		setFailure('');
		try {
			await task();
			return true;
		} catch (error) {
			setFailure(message(error));
			return false;
		} finally {
			running.current = false;
			setBusy(false);
		}
	}, []);

	const select = useCallback((ref: FieldRef, inline: boolean) => {
		if (dirty && item && !matches(ref, item.ref)) {
			setFailure('Save or undo your changes before selecting another field.');
			return;
		}
		void run(async () => {
			const current = item && matches(ref, item.ref) ? item : await visualRecord(client, ref).open();
			if (current !== item) {
				setItem(current);
				setValue(valueOf(current));
				setNotice(current.staged ? 'Draft saved' : 'Published');
			}
			// A frame cannot request the contents of another draft. Only an explicit
			// Save or Preview in WordPress may share one with the frontend.
			if (inline && plain(current) && (!current.staged || previewed === current.revision)) {
				send('edit', ref);
			}
		});
	}, [client, item, dirty, run, send, previewed]);

	useEffect(() => {
		function receive(event: MessageEvent) {
			if (!frame.current || event.source !== frame.current.contentWindow || event.origin !== url.origin || !isRow(event.data)) return;
			const { type, pathname } = event.data;
			if (type === 'spacepress:ready' && typeof pathname === 'string' && pathname.startsWith('/')) {
				if (pathname !== location) {
					setPreviewed(undefined);
					if (!dirty && !busy) {
						setItem(undefined);
						setNotice('Select text, an image or a section on the page.');
					}
				}
				setLocation(pathname);
				return;
			}
			const ref = fieldRef(event.data.ref);
			if (!ref || busy || changes) return;
			if (type === 'spacepress:blocked' && dirty) setFailure('Save or undo your changes before leaving this field.');
			if (type === 'spacepress:select') select(ref, event.data.inline === true);
			if (type === 'spacepress:input' && item && matches(item.ref, ref) && plain(item) &&
				(!item.staged || item.revision === previewed) && typeof event.data.value === 'string') {
				setValue(event.data.value);
				setFailure('');
			}
		}
		window.addEventListener('message', receive);
		return () => window.removeEventListener('message', receive);
	}, [url.origin, item, select, busy, changes, location, dirty, previewed]);

	const save = useCallback(async () => {
		if (!item || busy || !dirty) return false;
		return run(async () => {
			const record = visualRecord(client, item.ref);
			const saved = await record.save(item, storedValue(item.spec, item.name, value));
			setItem(saved);
			setValue(valueOf(saved));
			setNotice('Draft saved');
			setUrl(previewUrl(frontend, location, await record.preview()));
			setPreviewed(saved.revision);
		});
	}, [item, busy, dirty, run, client, value, frontend, location]);
	useDocumentChanges({ dirty, valid: true, saving: busy, save });

	function update(next: unknown) {
		setFailure('');
		setValue(next);
		if (item && plain(item) && (!item.staged || item.revision === previewed)) send('value', item.ref, next);
	}
	function preview() {
		if (!item || dirty) return;
		void run(async () => {
			setUrl(previewUrl(frontend, location, await visualRecord(client, item.ref).preview()));
			setPreviewed(item.revision);
		});
	}
	function review() {
		if (!item || dirty) return;
		void run(async () => setChanges(await visualRecord(client, item.ref).review(item.revision)));
	}
	function publish() {
		if (!item || !changes?.length || dirty) return;
		void run(async () => {
			await visualRecord(client, item.ref).publish(item);
			setChanges(undefined);
			setItem(undefined);
			setPreviewed(undefined);
			setNotice('Published');
			setUrl(previewUrl(frontend, location));
		});
	}
	function close() {
		if (item) send('close', item.ref);
		setItem(undefined);
		setNotice('Select text, an image or a section on the page.');
		setFailure('');
	}
	const label = item && item.spec.columns[item.name].label;
	return (
		<div className="visual-canvas">
			<header>
				<strong>Space Canvas</strong>
				<span role="status">{busy ? 'Working…' : dirty ? 'Unsaved changes' : notice}</span>
				{dirty && item && <Button variant="ghost" disabled={busy} onClick={() => update(valueOf(item))}>Undo</Button>}
				<Button variant={dirty ? 'default' : 'tint'} disabled={!dirty || busy} onClick={save}>Save draft</Button>
				<Button disabled={!item?.staged || dirty || busy} onClick={review}>Review</Button>
			</header>
			{failure && !changes && <p role="alert">{failure}</p>}
			<div className="visual-canvas-work">
				<iframe inert={busy ? 'true' : undefined} ref={frame} title="Space Canvas preview" src={url.href} referrerPolicy="no-referrer" />
				{item && <aside aria-label="Field settings">
					<div className="visual-canvas-record">
						<span>{item.spec.label} · {String(readValue(item.spec, 'title', item.row.title) ?? item.ref.id)}</span>
						<Button variant="ghost" size="sm" disabled={busy || dirty} onClick={close}>Close</Button>
					</div>
					{item.staged && item.revision !== previewed && <div className="visual-canvas-preview">
						<Button variant="tint" disabled={busy || dirty} onClick={preview}>Preview draft</Button>
					</div>}
					<fieldset disabled={busy} inert={busy ? 'true' : undefined}>
						<legend>{label}</legend>
						{plain(item) && typeof value === 'string'
							? <textarea aria-label={label} rows={4} value={value} onChange={e => update(e.target.value)} />
							: <VisualFields key={JSON.stringify(item.ref)} value={value} column={item.spec.columns[item.name]} field={item.name} index={item.ref.index} onChange={update} />}
					</fieldset>
				</aside>}
			</div>
			<Dialog.Root title="Review changes" open={!!changes} onOpenChange={open => { if (!open && !busy) setChanges(undefined); }}>
				<Dialog.Popup size="medium">
					<Dialog.Header><Dialog.Heading /><Dialog.CloseIcon /></Dialog.Header>
					<div className="visual-review">
						{failure && <p role="alert">{failure}</p>}
						{changes?.length === 0 && <p>There are no changes to publish.</p>}
						{item && changes?.flatMap(change => differences(item.spec, change)).map((change, index) => <section key={index}>
							<h3>{change.title}</h3>
							<del>{change.before}</del><ins>{change.after}</ins>
						</section>)}
					</div>
					<Dialog.Footer>
						<Button variant="ghost" disabled={busy} onClick={() => setChanges(undefined)}>Back</Button>
						<Button disabled={busy || !changes?.length} onClick={publish}>Publish</Button>
					</Dialog.Footer>
				</Dialog.Popup>
			</Dialog.Root>
		</div>
	);
}
