import { useEffect, useRef, useState } from 'react';
import { MediaUpload } from '@wordpress/block-editor';
import { useRegistry } from '@wordpress/data';
import { FormFileUpload, Icon } from '@wordpress/components';
import { arrowDown, arrowUp, chevronDown, chevronUp, copy, trash } from '@wordpress/icons';
import { uploadAttachment } from '@spacepress-admin/attachment-importer';
import { Button, CheckboxControl, InputControl, SelectControl, TextareaControl } from '@spacepress-admin/design-system';
import { bootstrap, message } from './api';
import { EditingObjects, allowed, defaults, isRow, label, text, visible, type Column, type Columns, type Row } from './model';
import { VisualBlocks } from './visual-blocks';
import './visual-fields.scss';

interface Props {
	field: string;
	column?: Column;
	value: unknown;
	onChange: (value: unknown) => void;
	index?: number;
}

function writable(column: Column) {
	const { role } = bootstrap();
	return !column.generated && allowed(column.read, role) && allowed(column.write, role);
}

function ImageField({ field, column, value, onChange }: Props) {
	const registry = useRegistry();
	const wrapper = isRow(value) ? value : {};
	// Featured images are stored directly. Images in layouts and repeaters keep their media envelope.
	const nested = isRow(wrapper.$media) || (field !== 'featured_image' && !('src' in wrapper || 'url' in wrapper || 'file' in wrapper));
	const image = isRow(wrapper.$media) ? wrapper.$media : nested ? {} : wrapper;
	const src = text(image.src) || text(image.url);
	const alt = text(image.alt) ?? '';
	const name = column?.label || label(field);
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState('');
	function commit(next: Row) {
		onChange(nested ? { ...wrapper, $media: next } : next);
	}
	function replace(url: string, description?: string, filename?: string) {
		const next: Row = { ...image, src: url, url, alt: description || alt };
		delete next.file;
		if (filename) next.filename = filename;
		else delete next.filename;
		commit(next);
	}
	// A file can finish uploading after another field changed or the editor closed.
	const latest = useRef<typeof replace | null>(null);
	useEffect(() => {
		latest.current = replace;
		return () => { latest.current = null; };
	});
	async function upload(file: File) {
		setBusy(true);
		setError('');
		try {
			const attachment = await uploadAttachment(registry, file);
			latest.current?.(attachment.source_url, attachment.alt_text, file.name);
		} catch (reason) {
			setError(message(reason));
		} finally {
			setBusy(false);
		}
	}
	return (
		<div className="sp-visual-image" role="group" aria-label={name}>
			<strong>{name}</strong>
			{src && <img src={src} alt={alt} loading="lazy" />}
			{allowed('author', bootstrap().role) && <div className="sp-visual-actions">
				<FormFileUpload accept="image/*" onChange={event => {
					const file = event.target.files?.[0];
					event.target.value = '';
					if (file) void upload(file);
				}} render={({ openFileDialog }) => (
					<Button variant="tint" disabled={busy} onClick={openFileDialog}>
						{busy ? 'Uploading…' : src ? 'Replace image' : 'Upload image'}
					</Button>
				)} />
				<MediaUpload allowedTypes={['image']} onSelect={(item: { url: string; alt?: string; filename?: string }) => {
					setError('');
					replace(item.url, item.alt, item.filename);
				}} render={({ open }) => (
					<Button variant="ghost" disabled={busy} onClick={open}>Media library</Button>
				)} />
			</div>}
			{error && <span role="alert">{error}</span>}
			<InputControl label="Alt text" value={alt} onValueChange={next => commit({ ...image, alt: next })} />
			{'caption' in image && <InputControl label="Caption" value={text(image.caption) ?? ''}
				onValueChange={next => commit({ ...image, caption: next })} />}
		</div>
	);
}

function RowFields({ row, fields, change }: { row: Row; fields?: Columns; change: (next: Row) => void }) {
	return <>
		{Object.keys(fields ?? row).map(key => {
			const column = fields?.[key];
			if (key === 'layout' || key.startsWith('_') || key.startsWith('$')) return null;
			if (column && (!writable(column) || !visible(column.showIf, row))) return null;
			if (column?.read && !Object.hasOwn(row, key)) return null;
			return <Field key={key} field={key} column={column} value={row[key]}
				onChange={next => change({ ...row, [key]: next })} />;
		})}
	</>;
}

function Rows({ field, column, value, onChange, index }: Props) {
	const rows: unknown[] = Array.isArray(value) ? value : [];
	const layouts = column?.layouts ?? {};
	const types = Object.keys(layouts);
	const [objects] = useState(() => new EditingObjects());
	const [choice, setChoice] = useState<string>();
	const layout = choice && types.includes(choice) ? choice : types[0];
	const [active, setActive] = useState<number | undefined>(index ?? 0);
	useEffect(() => setActive(index ?? 0), [field, index]);
	const sections = column?.type === 'blocks' || rows.some(row => isRow(row) && typeof row.layout === 'string');
	const gallery = field === 'gallery';
	const listName = column?.label || label(field);
	const kind = sections ? 'section' : gallery ? 'image' : 'item';
	const add = (row: unknown, position: number) => {
		const next = rows.slice();
		next.splice(position, 0, row);
		setActive(position);
		onChange(next);
	};
	return <div className="sp-visual-rows" role="group" aria-label={listName}>
		{!sections && !gallery && <strong>{listName}</strong>}
		{rows.map((row, i) => {
			const type = isRow(row) ? text(row.layout) : undefined;
			const title = type ? label(type.replace(/^(marketing|portfolio)_/, '')) : label(kind);
			const name = title + ' ' + (i + 1);
			const open = active === i;
			const update = (item: unknown) => {
				if (isRow(row) && isRow(item)) objects.replace(row, item);
				onChange(rows.map((old, j) => i === j ? item : old));
			};
			const move = (offset: number) => {
				const next = rows.slice();
				next.splice(i, 1);
				next.splice(i + offset, 0, row);
				setActive(i + offset);
				onChange(next);
			};
			return <div className="sp-visual-row" key={isRow(row) ? objects.key(row) : "item-" + i}>
				<Button variant="ghost" className="sp-visual-toggle" aria-expanded={open}
					onClick={() => setActive(open ? undefined : i)}>
					{name}<Icon icon={open ? chevronUp : chevronDown} size={18} />
				</Button>
				{open && <>
					<div className="sp-visual-actions">
						<Button variant="ghost" size="icon" aria-label={'Move ' + name + ' up'} disabled={!i}
							onClick={() => move(-1)}><Icon icon={arrowUp} size={18} /></Button>
						<Button variant="ghost" size="icon" aria-label={'Move ' + name + ' down'} disabled={i === rows.length - 1}
							onClick={() => move(1)}><Icon icon={arrowDown} size={18} /></Button>
						<Button variant="ghost" size="icon" aria-label={'Duplicate ' + name}
							onClick={() => add(isRow(row) ? { ...row } : row, i + 1)}><Icon icon={copy} size={18} /></Button>
						<Button variant="ghost" size="icon" aria-label={'Remove ' + name} onClick={() => {
							setActive(Math.max(0, Math.min(i, rows.length - 2)));
							onChange(rows.filter((_, j) => j !== i));
						}}><Icon icon={trash} size={18} /></Button>
					</div>
					{isRow(row) && !isRow(row.$media)
						? <RowFields row={row} fields={type ? layouts[type] : column?.fields} change={update} />
						: <Field field={gallery ? 'image' : 'item'} value={row} onChange={update} />}
				</>}
			</div>;
		})}
		{types.length > 1 && <SelectControl label="Section type" value={layout}
			items={types.map(type => ({ label: label(type), value: type }))}
			onValueChange={next => { if (next) setChoice(next); }} />}
		{(sections ? types.length > 0 : gallery || column?.type === 'repeater') &&
			<Button variant="tint" onClick={() => add(sections
				? { layout, ...defaults(layouts[layout], writable) }
				: gallery && !column ? { image: { $media: {} } } : defaults(column?.fields ?? {}, writable), rows.length)}>
				Add {kind}
			</Button>}
	</div>;
}

function Field(props: Props) {
	const { field, column, value, onChange } = props;
	const name = column?.label || label(field);
	if (column?.type === 'blocks' || column?.type === 'repeater' || Array.isArray(value)) {
		return <Rows {...props} />;
	}
	// The file importer represents image fields as JSON, including logos and avatars
	// that may not have a value yet on a newly added repeater row.
	const image = ['featured_image', 'image', 'avatar', 'logo'].includes(field);
	if ((isRow(value) && isRow(value.$media)) || (image && (!column || column.type === 'json')) ||
		(column?.type === 'json' && isRow(value) && 'src' in value)) {
		return <ImageField {...props} />;
	}
	if (isRow(value)) {
		return <RowFields row={value} fields={column?.type === 'group' ? column.fields : undefined} change={onChange} />;
	}
	if (column?.type === 'richText' || (!column && typeof value === 'string' && value.trimStart().startsWith('<!-- wp:'))) {
		return <div role="group" aria-label={name}><VisualBlocks value={text(value) ?? ''} onChange={onChange} /></div>;
	}
	if (typeof value === 'boolean' || column?.type === 'boolean') {
		return <CheckboxControl label={name} checked={value === true} onCheckedChange={next => onChange(next)} />;
	}
	if (column?.options.length) {
		return <SelectControl label={name} value={text(value) ?? null}
			items={column.options.map(option => ({ label: option, value: option }))} onValueChange={next => onChange(next)} />;
	}
	if (typeof value === 'number' || column?.type === 'integer' || column?.type === 'real') {
		return <InputControl type="number" label={name} value={typeof value === 'number' ? value : ''}
			onValueChange={next => onChange(next === '' ? null : Number(next))} />;
	}
	if (column?.multiline || (!column && ['text', 'body', 'subheadline', 'summary'].includes(field))) {
		return <TextareaControl rows={3} label={name} value={text(value) ?? ''} onValueChange={next => onChange(next)} />;
	}
	return <InputControl label={name} value={text(value) ?? ''} onValueChange={next => onChange(next)} />;
}

export function VisualFields(props: Props) {
	return <div className="sp-ui-root sp-visual-fields"><Field {...props} /></div>;
}
