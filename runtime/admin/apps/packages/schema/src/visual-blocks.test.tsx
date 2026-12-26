import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { __experimentalGetCoreBlocks, registerCoreBlocks } from '@wordpress/block-library';
import { VisualBlocks, readDocument } from './visual-blocks';

beforeAll(() => {
	registerCoreBlocks(__experimentalGetCoreBlocks().filter(({ name }) => [
		'core/missing', 'core/paragraph', 'core/heading', 'core/list', 'core/list-item', 'core/quote', 'core/image',
	].includes(name)));
});

const original = '<!-- wp:paragraph --><p>A <strong>small</strong> edit</p><!-- /wp:paragraph -->';

it('opens real blocks without changing the saved document', async () => {
	const edits: string[] = [];
	const story = [
		'<!-- wp:heading --><h2 class="wp-block-heading">First stop</h2><!-- /wp:heading -->',
		'<!-- wp:image --><figure class="wp-block-image"><img alt="A train" src="/train.jpg"></figure><!-- /wp:image -->',
	].join('\n\n');
	render(<VisualBlocks value={story} onChange={(value) => edits.push(value)} />);
	expect(await screen.findByText('First stop')).toBeVisible();
	expect(await screen.findByAltText('A train')).toHaveAttribute('src', '/train.jpg');
	expect(edits).toEqual([]);
});

it('keeps native formatting and opaque plugin blocks while editing another paragraph', async () => {
	const plugin = '<!-- wp:example/order {"key":"A"} /-->';
	const edits: string[] = [];
	const { rerender } = render(<VisualBlocks value={[original, plugin].join('\n\n')} onChange={(v) => edits.push(v)} />);
	const bold = await screen.findByText('small');
	const paragraph = bold.closest('p');
	if (!paragraph) throw new Error('Expected an editable paragraph');
	fireEvent.focusIn(paragraph);
	expect(edits).toEqual([]);
	paragraph.innerHTML = 'A <strong>small</strong> <a href="/blog">update</a>';
	window.getSelection()?.collapse(paragraph, 1);
	fireEvent.input(paragraph, { inputType: 'insertText' });
	await waitFor(() => expect(edits.at(-1)).toContain('<a href="/blog">update</a>'));
	expect(edits.at(-1)).toContain('<strong>small</strong>');
	expect(edits.at(-1)).toContain(plugin);
	const edited = edits.at(-1);
	if (!edited) throw new Error('Expected an edited document');
	rerender(<VisualBlocks value={edited} onChange={(v) => edits.push(v)} />);
	expect(screen.getByText('small').closest('p')).toBe(paragraph);
	rerender(<VisualBlocks value="<!-- wp:paragraph --><p>Another record</p><!-- /wp:paragraph -->" onChange={(v) => edits.push(v)} />);
	expect(await screen.findByText('Another record')).toBeVisible();
	expect(edits.at(-1)).toContain(plugin);
});

it('keeps the nested structure of imported lists and quotes when Gutenberg normalizes them', () => {
	const list = '<!-- wp:list --><ul class="wp-block-list"><!-- wp:list-item --><li>Station</li><!-- /wp:list-item --></ul><!-- /wp:list -->';
	const quote = '<!-- wp:quote --><blockquote class="wp-block-quote">' + original + '</blockquote><!-- /wp:quote -->';
	const { blocks, canonical } = readDocument([list, quote].join('\n\n'));
	expect(blocks.map((block) => block.innerBlocks[0]?.name)).toEqual(['core/list-item', 'core/paragraph']);
	expect(canonical).toContain('<!-- wp:list-item -->\n<li>Station</li>');
	expect(canonical).toContain('<blockquote class="wp-block-quote"><!-- wp:paragraph -->\n<p>A <strong>small</strong> edit</p>');
});
