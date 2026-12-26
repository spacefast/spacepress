import { useState } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { __experimentalGetCoreBlocks, registerCoreBlocks } from '@wordpress/block-library';
import { columns } from './model';
import { VisualFields } from './visual-fields';

jest.mock('@spacepress-admin/attachment-importer', () => ({
	uploadAttachment: async (_registry: unknown, file: File) => ({
		source_url: '/uploads/' + file.name,
		alt_text: '',
	}),
}));

beforeAll(() => {
	window.spAdmin = { role: 'editor', native: {}, readable: [] };
	registerCoreBlocks(__experimentalGetCoreBlocks().filter(({ name }) => ['core/missing', 'core/paragraph'].includes(name)));
});

function inspector(value: unknown, field: string, definition?: unknown, index?: number) {
	const column = definition ? columns({ [field]: definition })[field] : undefined;
	const changes: unknown[] = [];
	function Form() {
		const [draft, setDraft] = useState(value);
		return <VisualFields field={field} index={index} column={column} value={draft}
			onChange={next => { changes.push(next); setDraft(next); }} />;
	}
	const { container } = render(<Form />);
	return { user: userEvent.setup(), changes, container };
}

test('the chosen section supports nested edits, duplication, reordering and removal without rewriting sibling metadata', async () => {
	const statement = { layout: 'portfolio_statement', text: 'Design studio', metadata: { revision: 1 } };
	const clients = { layout: 'portfolio_clients', clients: [{ name: 'Ola', private: 'kept' }] };
	const schema = { type: 'blocks', layouts: {
		portfolio_statement: { text: { type: 'text', multiline: true } },
		portfolio_clients: { clients: { type: 'repeater', fields: {
			name: { type: 'text' }, private: { type: 'text', access: { update: false } },
		} } },
	} };
	const { changes, user } = inspector([statement, clients], 'layout', schema, 1);
	expect(screen.queryByRole('textbox', { name: 'Private' })).toBeNull();
	await user.click(screen.getByRole('button', { name: 'Duplicate Clients 2' }));
	await user.type(screen.getByRole('textbox', { name: 'Name' }), ' Ceramics');
	const edited = { layout: 'portfolio_clients', clients: [{ name: 'Ola Ceramics', private: 'kept' }] };
	expect(changes.at(-1)).toEqual([statement, clients, edited]);
	await user.click(screen.getByRole('button', { name: 'Move Clients 3 up' }));
	expect(changes.at(-1)).toEqual([statement, edited, clients]);
	await user.click(screen.getByRole('button', { name: 'Remove Clients 2' }));
	expect(changes.at(-1)).toEqual([statement, clients]);
	await user.click(screen.getByRole('button', { name: 'Add section' }));
	await user.type(screen.getByRole('textbox', { name: 'Text' }), 'More');
	expect(changes.at(-1)).toEqual([statement, clients, { layout: 'portfolio_statement', text: 'More' }]);
});

test('gallery upload replaces only the image source and retains the edited alt, credits and media envelope', async () => {
	const image = { src: '/old.png', alt: 'Photo', file: 'old.png', libraryCaption: 'Credit' };
	const { user, changes, container } = inspector([{ image: { $media: image }, caption: 'Product' }], 'gallery');
	await user.type(screen.getByRole('textbox', { name: 'Alt text' }), ' of bread');
	const input = container.querySelector('input[type="file"]');
	if (!(input instanceof HTMLInputElement)) throw new Error('Missing image upload');
	await user.upload(input, new File(['image'], 'new.png', { type: 'image/png' }));
	await waitFor(() => expect(changes.at(-1)).toEqual([{ image: { $media: {
		src: '/uploads/new.png', url: '/uploads/new.png', alt: 'Photo of bread', filename: 'new.png', libraryCaption: 'Credit',
	} }, caption: 'Product' }]));
});

test('featured images retain their direct object shape', async () => {
	const { user, changes } = inspector({ src: '/cover.jpg', alt: '', filename: 'cover.jpg' }, 'featured_image');
	await user.type(screen.getByRole('textbox', { name: 'Alt text' }), 'Cover');
	expect(changes.at(-1)).toEqual({ src: '/cover.jpg', alt: 'Cover', filename: 'cover.jpg' });
});

test('a nested rich text field edits Gutenberg content in place', async () => {
	const section = { layout: 'marketing_text', headline: 'Hello', body: '<!-- wp:paragraph --><p>A <strong>small</strong> edit</p><!-- /wp:paragraph -->' };
	const { changes } = inspector([section], 'emdashContent');
	const paragraph = (await screen.findByText('small')).closest('p');
	if (!paragraph) throw new Error('Missing paragraph');
	expect(changes).toEqual([]);
	fireEvent.focusIn(paragraph);
	paragraph.innerHTML = 'A <strong>bold</strong> edit';
	window.getSelection()?.collapse(paragraph, 1);
	fireEvent.input(paragraph, { inputType: 'insertText' });
	await waitFor(() => expect(changes.at(-1)).toEqual([{ ...section, body: expect.stringContaining('<strong>bold</strong>') }]));
});

test('adding a nested row uses its declared defaults and typed image fields', async () => {
	const { user, changes } = inspector([], 'testimonials', { type: 'repeater', fields: {
		avatar: { type: 'json' }, company: { type: 'text', default: { value: 'Design' } },
	} });
	await user.click(screen.getByRole('button', { name: 'Add item' }));
	expect(screen.getByRole('textbox', { name: 'Company' })).toHaveValue('Design');
	await user.type(screen.getByRole('textbox', { name: 'Alt text' }), 'Portrait');
	expect(changes.at(-1)).toEqual([{ company: 'Design', avatar: { $media: { alt: 'Portrait' } } }]);
});
