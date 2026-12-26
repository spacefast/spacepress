import { useEffect, useRef, useState } from 'react';
import { getBlockType, parse, serialize, type Block } from '@wordpress/blocks';
import {
	BlockEditorProvider,
	BlockList,
	BlockToolbar,
	BlockTools,
	Inserter,
	ObserveTyping,
	WritingFlow,
} from '@wordpress/block-editor';
import { Popover, SlotFillProvider } from '@wordpress/components';
import { plus } from '@wordpress/icons';
import { Button } from '@spacepress-admin/design-system';
import './visual-blocks.scss';

type Props = { value: string; onChange: (value: string) => void };

const settings = {
	hasFixedToolbar: true,
	allowedBlockTypes: [
		'core/paragraph', 'core/heading', 'core/list', 'core/list-item', 'core/quote', 'core/image', 'core/code', 'core/preformatted',
	],
	bodyPlaceholder: 'Write or type / to choose a block',
};

export function readDocument(value: string) {
	const blocks = parse(value);
	// Parsing can migrate an older block to its current format. Opening the
	// inspector and undoing an edit must both leave the stored source intact.
	return { source: value, blocks, canonical: serialize(blocks) };
}

function BlockField({ value, onChange }: Props) {
	const [document, setDocument] = useState(() => readDocument(value));
	const lastValue = useRef(value);
	const [blocks, setBlocks] = useState(document.blocks);

	useEffect(() => {
		// Echoes of our own writes keep Gutenberg's IDs, selection and caret.
		if (value === lastValue.current) return;
		const next = readDocument(value);
		lastValue.current = value;
		setDocument(next);
		setBlocks(next.blocks);
	}, [value]);

	function update(next: Block[]) {
		setBlocks(next);
		const markup = serialize(next);
		const output = markup === document.canonical ? document.source : markup;
		if (output === lastValue.current) return;
		lastValue.current = output;
		onChange(output);
	}

	return (
		<div className="sp-visual-blocks">
			<SlotFillProvider>
				<BlockEditorProvider value={blocks} onInput={update} onChange={update} settings={settings}>
					<div className="sp-visual-blocks__toolbar">
						<Inserter renderToggle={({ onToggle, disabled, isOpen }) => (
							<Button size="icon" variant="tint" aria-label="Add block" aria-expanded={isOpen}
								disabled={disabled} onClick={onToggle}>
								{plus}
							</Button>
						)} />
						<BlockToolbar hideDragHandle variant="unstyled" />
					</div>
					<BlockTools>
						<WritingFlow className="editor-styles-wrapper">
							<ObserveTyping>
								<BlockList />
							</ObserveTyping>
						</WritingFlow>
					</BlockTools>
					<Popover.Slot />
				</BlockEditorProvider>
			</SlotFillProvider>
		</div>
	);
}

// Wait for WordPress to register both its blocks and the missing-block handler.
// Without those, parsing early can turn a valid document into an empty list.
export function VisualBlocks(props: Props) {
	const [ready, setReady] = useState(() => Boolean(getBlockType('core/paragraph') && getBlockType('core/missing')));
	const [failed, setFailed] = useState(false);
	useEffect(() => {
		if (ready || failed) return;
		let active = true;
		async function load() {
			const { loadEditorAssets } = await import('@spacepress-admin/lazy-editor');
			await loadEditorAssets();
			if (!active) return;
			if (getBlockType('core/paragraph') && getBlockType('core/missing')) setReady(true);
			else setFailed(true);
		}
		void load().catch(() => { if (active) setFailed(true); });
		return () => { active = false; };
	}, [ready, failed]);

	if (failed) return (
		<div role="alert">
			The block editor could not load. <Button variant="tint" onClick={() => setFailed(false)}>Try again</Button>
		</div>
	);
	if (!ready) return <div role="status">Loading editor…</div>;
	return <BlockField {...props} />;
}
