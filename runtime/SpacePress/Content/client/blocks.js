// The editor half of components in Markdown (SpacePress\Content\Blocks): every component block is
// edited on its own live preview. The server renders the component with its props marked
// (Blocks::mark); spInline.annotate (inline.js) turns the marks into `data-sp-edit*` attributes,
// and a click on one edits that prop in place:
// - text: typed straight into the element that shows it, keeping the component's styles;
// - a picture: picked from the Media Library;
// - a link: its label typed in place, or with its address in a popover that also finds pages;
// - a list item: moved, duplicated or removed from a popover, with "Add" after the last one.
// Choices and switches are in the block toolbar, and every prop, nested ones too, is a field in the
// sidebar: the fallback for props the preview doesn't show. A component that takes `children` holds
// inner blocks, edited where it places them. No build step: it uses the editor's own globals.
(function (wp, inline) {
	const { registerBlockType, getBlockType } = wp.blocks;
	const { createElement: el, Fragment, useEffect, useLayoutEffect, useRef, useState, createPortal } = wp.element;
	const { BlockControls, InnerBlocks, InspectorControls, LinkControl, MediaUpload, MediaUploadCheck, useBlockProps } = wp.blockEditor;
	const { BaseControl, Button, Notice, PanelBody, Popover, SelectControl, Spinner, TextControl, ToggleControl, ToolbarButton, ToolbarDropdownMenu, ToolbarGroup, __experimentalVStack: VStack } = wp.components;
	const { resolveSelect, select, useSelect } = wp.data;
	const { __, sprintf } = wp.i18n;

	// A page's block names the copy it was read from (`_rev`), and keeps that name after a save. A save
	// goes out as that copy, or as what this tab's own saves made of it. The record can't tell: it may
	// have been read again since, with a colleague's text that the canvas doesn't show.
	const shown = new Map(); // The last copy each page's block named, by post.
	if (Object.values(window.spContentBlocks || {}).some((spec) => spec.editableTsx)) {
		const saves = new Map();
		const became = (from, to) => {
			for (const [old, now] of saves) if (now === from) saves.set(old, to);
			saves.set(from, to);
		};
		// SpacePress Admin publishes several pages in one request, so the save is not seen here.
		window.spPageCopies = { became };
		wp.apiFetch.use((options, next) => {
			const id = /^\/?wp\/v2\/sp-tsx-pages\/(\d+)(?=\?|$)/.exec(options.path ?? '')?.[1];
			if (!id || !['POST', 'PUT', 'PATCH'].includes((options.method ?? 'GET').toUpperCase())) return next(options);
			// Quotes in a text are escaped, so this only finds the attribute.
			const read = /"_rev":("(?:[^"\\]|\\.)*")/.exec(options.data?.content?.raw ?? options.data?.content ?? '')?.[1];
			// A restored revision names no copy. It replaces the page as this tab last showed it.
			const copy = read ? JSON.parse(read) : shown.get(Number(id)) ?? select('core').getEntityRecord('postType', 'sp_tsx_page', Number(id))?._rev;
			if (!copy) return next(options);
			const _rev = saves.get(copy) ?? copy;
			return next({ ...options, data: { ...options.data, _rev } }).then((saved) => {
				if (saved?._rev) {
					became(_rev, saved._rev);
				}
				return saved;
			});
		});
	}

	// ------------------------------------------------------------------ sidebar fields

	// The embedded editor can run without the classic wp-admin icon font.
	const listIcons = Object.fromEntries(Object.entries({
		up: 'M12 20V4m-7 7 7-7 7 7',
		down: 'M12 4v16m-7-7 7 7 7-7',
		duplicate: 'M8 8h12v12H8zM4 16V4h12',
		add: 'M12 4v16M4 12h16',
		remove: 'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
	}).map(([key, d]) => [key, el('svg', { viewBox: '0 0 24 24', width: 20, height: 20, 'aria-hidden': true },
		el('path', { d, fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinejoin: 'round', strokeLinecap: 'round' }))]));

	function choices(field, required) {
		const options = (field.options || []).map((value) => ({ label: value, value }));
		return required ? options : [{ label: __('Not set'), value: '' }, ...options];
	}

	/**
	 * A sidebar field. `required`: the field is required inside its object, so clearing it stores its
	 * empty value (`""`, `0`) and the object keeps every field the component needs.
	 */
	function control(f, value, onChange, key, required) {
		const label = f.label || key;
		const empty = required ? inline.empty(f) : undefined;
		switch (f.kind) {
			case 'choice': {
				return el(SelectControl, { key, label, value: value ?? empty ?? '', options: choices(f, required), onChange: (v) => onChange(v === '' ? empty : v) });
			}
			case 'boolean':
				return el(ToggleControl, { key, label, checked: !!value, onChange: (v) => onChange(v) });
			case 'number':
				return el(TextControl, { key, label, type: 'number', value: value ?? '', onChange: (v) => onChange(v === '' ? empty : Number(v)) });
			case 'media':
				return el(
					BaseControl,
					{ key, label, id: 'sp-' + key },
					value ? el('img', { src: value, alt: '', style: { display: 'block', maxWidth: '100%', maxHeight: 120, marginBottom: 8, background: 'repeating-conic-gradient(#ddd 0 25%, #fff 0 50%) 0 0 / 16px 16px' } }) : null,
					el(MediaUploadCheck, null, el(MediaUpload, { allowedTypes: ['image'], onSelect: (media) => onChange(media.url), render: ({ open }) => el(Button, { variant: 'secondary', onClick: open }, value ? __('Replace') : __('Choose image')) })),
					el(TextControl, { label: __('URL'), hideLabelFromVision: true, value: value ?? '', onChange: (v) => onChange(v === '' ? empty : v) })
				);
			case 'object':
				return el(
					'fieldset',
					{ key, className: 'sp-field-object', style: { border: '1px solid #ddd', padding: 8, marginBottom: 12 } },
					el('legend', null, label),
					Object.entries(f.fields || {}).map(([k, inner]) => control(inner, (value || {})[k], (v) => onChange(inline.set(value || {}, k, v)), k, (f.required || []).includes(k)))
				);
			case 'list': {
				const items = Array.isArray(value) ? value : [];
				return el(
					BaseControl,
					{ key, label, id: 'sp-' + key },
					items.map((item, i) =>
						el(
							'div',
							{ key: i, className: 'sp-field-item', style: { borderLeft: '2px solid #ddd', paddingLeft: 8, marginBottom: 8 } },
							control(f.item, item, (v) => onChange(inline.set(items, String(i), v)), label + ' ' + (i + 1), true),
							el(
								'div',
								null,
								el(Button, { size: 'small', icon: listIcons.up, label: __('Move up'), disabled: i === 0, onClick: () => onChange(inline.move(items, i, -1)) }),
								el(Button, { size: 'small', icon: listIcons.down, label: __('Move down'), disabled: i === items.length - 1, onClick: () => onChange(inline.move(items, i, 1)) }),
								el(Button, { size: 'small', icon: listIcons.remove, label: __('Remove'), isDestructive: true, disabled: items.length <= (f.minItems ?? 0), onClick: () => onChange(inline.remove(items, i)) })
							)
						)
					),
					el(Button, { variant: 'secondary', icon: listIcons.add, onClick: () => onChange(inline.add(items, inline.empty(f.item))) }, __('Add'))
				);
			}
			default:
				return el(TextControl, { key, label, type: f.kind === 'url' ? 'url' : 'text', value: value ?? '', onChange: (v) => onChange(v === '' ? empty : v) });
		}
	}

	function blockTitle(tag) {
		return tag.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([A-Z])([A-Z][a-z])/g, '$1 $2');
	}

	// A React preview and its server fallback edit the same props. Keep the
	// toolbar and inspector in agreement about which choices can be cleared.
	function settings(spec, attributes, setAttributes, view) {
		const fields = Object.entries(spec.fields || {});
		if (!fields.length && !spec.held?.length) {
			return null;
		}
		const toolbar = [];
		const controls = fields.map(([key, field]) => {
			const label = field.label || key;
			const change = (value) => setAttributes({ [key]: value });
			const required = spec.required?.includes(key);
			if (field.kind === 'boolean') {
				toolbar.push(el(ToolbarButton, { key, label, isPressed: !!attributes[key], onClick: () => change(!attributes[key]) }, label));
			} else if (field.kind === 'choice') {
				const value = attributes[key] ?? (required ? inline.empty(field) : '');
				toolbar.push(el(ToolbarDropdownMenu, {
					key,
					icon: null,
					text: value ? label + ': ' + value : label,
					label,
					controls: choices(field, required).map((option) => ({
						title: option.label,
						role: 'menuitemradio',
						isActive: value === option.value,
						onClick: () => change(option.value === '' ? undefined : option.value),
					})),
				}));
			}
			return control(field, attributes[key], change, key, required);
		});
		// SpacePress Admin groups the fields by page section.
		const grouped = wp.hooks.applyFilters('spacepress.blockFields', null, {
			fields: spec.fields, sections: spec.sections, required: spec.required, held: spec.held, values: attributes, createItem: inline.empty, ...view,
		});
		const held = spec.held?.map((name) => el('p', { key: 'held:' + name }, sprintf(
			/* translators: %s: Name of shared content, such as Closing banner. */
			__("Saved edits to %s aren't shown, because its code changed before they were synced. Run spacepress sync to review them."), name
		)));
		return el(
			Fragment,
			null,
			toolbar.length ? el(BlockControls, null, el(ToolbarGroup, null, toolbar)) : null,
			el(InspectorControls, null, grouped ?? el(PanelBody, { title: blockTitle(spec.tag) }, el(VStack, { spacing: 4 }, held, controls)))
		);
	}

	// ------------------------------------------------------------------ the preview

	/** The rendered, marked preview of a block, refetched (debounced) when its attributes change. */
	function usePreview(name, attributes, paused) {
		const [state, setState] = useState({ html: null, error: false, renders: 0 });
		const [attempt, setAttempt] = useState(0);
		const key = JSON.stringify(attributes);
		// The attributes the canvas shows. Leaving a text as it was needs no new preview.
		const shown = useRef(null);
		useEffect(() => {
			if (!state.html?.includes('data-sp-record=')) return;
			const refresh = () => {
				shown.current = null;
				setAttempt((n) => n + 1);
			};
			window.addEventListener('sp:records-changed', refresh);
			return () => window.removeEventListener('sp:records-changed', refresh);
		}, [state.html]);
		useEffect(() => {
			if (paused || shown.current === key) {
				return undefined;
			}
			let live = true;
			const failed = () => {
				if (!live) return;
				shown.current = null;
				setState((s) => ({ ...s, error: true }));
			};
			const timer = setTimeout(() => {
				const postId = select('core/editor') && select('core/editor').getCurrentPostId ? select('core/editor').getCurrentPostId() : undefined;
				wp.apiFetch({
					path: wp.url.addQueryArgs('/wp/v2/block-renderer/' + name, { context: 'edit', spEdit: 1, post_id: postId }),
					method: 'POST',
					data: { attributes },
				}).then((response) => {
					const html = response?.rendered;
					if (typeof html !== 'string' || !html.trim()) {
						failed();
					} else if (live) {
						shown.current = key;
						// Undo can bring back the same HTML over text the browser has changed.
						setState((s) => ({ html, key, error: false, renders: s.renders + 1 }));
					}
				}, failed);
			}, state.html === null ? 0 : 300);
			return () => {
				live = false;
				clearTimeout(timer);
			};
		}, [name, key, paused, attempt]);
		return {
			...state,
			/** The browser changed the canvas itself. */
			touched() {
				shown.current = null;
			},
			retry() {
				shown.current = null;
				setState((s) => ({ ...s, error: false }));
				setAttempt((n) => n + 1);
			},
		};
	}

	// Only paths declared by the component schema may be edited. A JSX
	// expression such as items.length is not a field of an individual item.
	function reactField(fields, segments, kind) {
		let field = { kind: 'object', fields };
		for (const segment of segments) {
			if (field.kind === 'list' && Number.isInteger(segment) && segment >= 0) {
				field = field.item;
			} else if (field.kind === 'object' && typeof segment === 'string' && Object.hasOwn(field.fields, segment)) {
				field = field.fields[segment];
			} else {
				return undefined;
			}
		}
		if (kind === 'item' ? typeof segments.at(-1) !== 'number' : field.kind !== 'text' && field.kind !== kind) {
			return undefined;
		}
		return segments.join('.');
	}

	function editingCanvas(event) {
		const { target, currentTarget } = event;
		const slot = target.closest?.('[data-sp-children]');
		// Nested Gutenberg blocks own their own events.
		return !(slot && currentTarget.contains(slot)) &&
			currentTarget.ownerDocument.body.dataset.spEditorMode !== 'interact' &&
			!currentTarget.closest('.is-preview-mode');
	}

	/** Names the type of each page found by search, such as Page, where Gutenberg would show its slug. */
	async function nameTypes(found) {
		const types = await resolveSelect('core').getPostTypes({ per_page: -1 }).catch(() => null);
		return found.map((entry) => ({ ...entry, typeLabel: types?.find((type) => type.slug === entry.type)?.labels?.singular_name }));
	}

	/**
	 * A page of this site by its path, which holds on every copy of the site. A site below another
	 * site's root keeps the whole address: `<Link>` adds that root to a path and a plain `<a>` doesn't.
	 * So does a path that starts with two slashes, which alone would name another site.
	 */
	function siteAddress(url, home) {
		const origin = home?.replace(/\/$/, '');
		const path = origin && new URL(origin).pathname === '/' && url.startsWith(origin + '/') ? url.slice(origin.length) : '';
		return path && !/^\/[/\\]/.test(path) ? path : url;
	}

	const FIELD = '[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]';
	const pathOf = ({ dataset }) => dataset.spEdit ?? dataset.spEditMedia ?? dataset.spEditUrl;

	/** Whether an element of a new preview takes the place of an element of the last one. */
	function sameElement(a, b) {
		const shows = (element) => pathOf(element) ?? element.textContent;
		return a.localName === b.localName && shows(a) === shows(b);
	}

	/** The field that holds a link's label, when the link shows just one. */
	function labelOf(link) {
		const labels = [link, ...link.querySelectorAll('[data-sp-edit]')].filter((node) => node.hasAttribute('data-sp-edit'));
		return labels.length === 1 ? labels[0].dataset.spEdit : undefined;
	}

	/** Whether `path` may be in another list item after a change: one that moved, or took its place. */
	function movedItem(path, fields, before, after) {
		return inline.lists(path, fields).some(([list, index]) => {
			const [old, now] = [before, after].map((attributes) => (inline.get(attributes, list) || []).map((entry) => JSON.stringify(entry)));
			// An edit of the item itself leaves the others as they were.
			return old[index] !== now[index] && (old.length !== now.length || old.some((entry, i) => i !== index && entry !== now[i]));
		});
	}

	/** Names the shared content a text belongs to, and the other pages a change shows on. */
	function SharedNote({ shared, live }) {
		const [open, setOpen] = useState(false);
		const many = shared.pages.length > 1;
		const mark = { color: 'var(--wp-block-synced-color, #7a00df)', fontWeight: 500 };
		return el('div', { style: { padding: '8px 12px', width: 'max-content', maxWidth: 320 } },
			el('p', { role: live ? 'status' : undefined, style: { margin: 0 } }, el('span', { style: mark }, shared.name), ' · ',
				many ? el(Button, { variant: 'link', 'aria-expanded': open, onClick: () => setOpen(!open) }, shared.where) : shared.where),
			many && open
				? el('ul', { 'aria-label': shared.where, tabIndex: 0, style: { margin: '4px 0 0', padding: 0, listStyle: 'none', maxHeight: 160, overflow: 'auto' } }, shared.pages.map((path) => el('li', { key: path, style: { margin: 0 } }, path)))
				: null
		);
	}

	function edit(name, base) {
		return function Edit({ attributes, setAttributes, isSelected, clientId, adapter, spec = base }) {
			const fields = spec.fields || {};
			const blockProps = useBlockProps({ className: adapter ? 'sp-react-island-block' : 'sp-inline-block' });
			const mounted = useRef(null);
			const container = useRef(null);
			const [editing, setEditing] = useState(null);
			const [link, setLink] = useState(null);
			const [item, setItem] = useState(null);
			const [slot, setSlot] = useState(null);
			const [active, setActive] = useState(null);
			// The element whose text was clicked, when that is set in the page's code.
			const [locked, setLocked] = useState(null);
			// The shared text that was clicked.
			const [shared, setShared] = useState(null);
			const media = useRef({ open: null, path: null });
			// The address as last typed in the open popover.
			const typedAddress = useRef(null);
			// The link that gets the focus back once a preview shows it again.
			const returning = useRef(null);
			// Gutenberg adds editor-only attributes such as __revisionDiffStatus. The REST
			// renderer accepts only registered properties, even when comparing revisions.
			const props = Object.fromEntries(Object.entries(attributes).filter(([key]) => Object.hasOwn(spec.attributes || {}, key) || (spec.styles || []).includes(key)));
			const preview = usePreview(name, props, !!adapter || editing !== null);

			// Keep the app's React root (and its state) across prop changes. While
			// typing, Gutenberg owns the draft and the browser owns the caret.
			useLayoutEffect(() => {
				if (!adapter) return;
				const slotRef = spec.children ? setSlot : undefined;
				const field = (segments, kind) => reactField(fields, segments, kind);
				const instance = adapter.mount(container.current, props, !!spec.children, slotRef, field);
				mounted.current = instance;
				return () => {
					mounted.current = null;
					instance.unmount();
				};
			}, [adapter]);

			useLayoutEffect(() => {
				if (editing === null) mounted.current?.update(props);
			}, [JSON.stringify(props), editing]);

			// Edits that finish later (typing, a picked image) apply to the attributes as they are then.
			const latest = useRef(attributes);
			latest.current = attributes;
			const update = (path, value) =>
				setAttributes(inline.change(latest.current, path, value === '' || value === undefined ? inline.cleared(fields, path, spec.required) : value, spec.required));

			// The props the canvas shows, then each change since. An island shows a change at once.
			const changes = useRef([props]);
			useLayoutEffect(() => {
				const old = changes.current.at(-1);
				changes.current = adapter ? [props] : [...changes.current, props];
				// The sidebar and Undo can move the item a popover belongs to.
				const stay = (current) => (current && [current.path, current.label].some((path) => path && movedItem(path, fields, old, props)) ? null : current);
				setLink(stay);
				setItem(stay);
			}, [attributes]);

			const sharedBy = (path) => fields[path?.split('.')[0]]?.shared;

			function movedSinceShown(path) {
				const [name] = path.split('.');
				const value = (entry) => JSON.stringify(entry[name]);
				// Undo can bring the list back to what the canvas shows.
				const since = changes.current.slice(changes.current.findLastIndex((entry) => value(entry) === value(changes.current[0])));
				return since.some((now, i) => i && movedItem(path, fields, since[i - 1], now));
			}

			// Selecting the block again starts without the last popover.
			useEffect(() => {
				if (isSelected) return;
				returning.current = null;
				setLink(null);
				setItem(null);
				setLocked(null);
				setShared(null);
			}, [isSelected]);

			// With the panel closed, as on a phone, list items are edited beside the element.
			const panel = useSelect((read) => wp.hooks.hasFilter('spacepress.blockFields', 'spacepress/editor') &&
				wp.hooks.applyFilters('spacepress.blockPanel', read('core/interface')?.getActiveComplementaryArea('core') === 'edit-post/block'), []);

			// A click leaves the focus in the canvas, where the popovers it opened never hear Escape.
			useEffect(() => {
				// The sidebar shows an item's fields itself, without a box.
				if (!link && !(item && !panel) && !locked && !shared) return;
				const doc = container.current.ownerDocument;
				const escape = (event) => {
					// A box that has the focus closes itself, and gives the focus back.
					if (event.key !== 'Escape' || event.isComposing || event.target.closest?.('.components-popover')) return;
					// The text being typed ends with the same key.
					if (!event.target.isContentEditable) {
						event.preventDefault();
						event.stopPropagation();
					}
					setLink(null);
					setItem(null);
					setLocked(null);
					setShared(null);
				};
				doc.addEventListener('keydown', escape, true);
				return () => doc.removeEventListener('keydown', escape, true);
			}, [link, item, locked, shared, panel]);

			// The preview's HTML is placed by hand, so React never re-renders over a prop being typed.
			useLayoutEffect(() => {
				const node = container.current;
				if (adapter || !node || preview.html === null) {
					return;
				}
				changes.current = changes.current.slice(changes.current.findLastIndex((entry) => JSON.stringify(entry) === preview.key));
				// Annotated in an inert template first, so no marked URL is ever fetched.
				const template = node.ownerDocument.createElement('template');
				template.innerHTML = preview.html;
				inline.annotate(template.content, fields, latest.current);
				for (const card of template.content.querySelectorAll('[data-sp-collection][data-sp-record]')) {
					card.tabIndex = 0;
					if (!card.hasAttribute('title')) {
						card.setAttribute('data-sp-edit-record-title', '');
						card.title = __('Open in Data');
					}
				}
				// The elements in use, to find again among the new ones.
				const alike = (old) => Array.from(node.querySelectorAll(old.localName)).filter((other) => sameElement(old, other));
				const again = (old) => {
					const nth = old ? alike(old).indexOf(old) : -1;
					return () => (nth < 0 ? null : alike(old)[nth] ?? null);
				};
				const doc = node.ownerDocument;
				const nextLocked = again(locked);
				const nextFocus = again(doc.hasFocus() ? doc.activeElement : null);
				const box = link?.anchor.getBoundingClientRect();
				node.replaceChildren(template.content);
				setLocked(nextLocked());
				for (const target of node.querySelectorAll(FIELD)) {
					target.toggleAttribute('data-sp-shared', sharedBy(pathOf(target))?.alone === false);
				}
				setShared((current) => {
					const anchor = current && Array.from(node.querySelectorAll(FIELD)).find((target) => pathOf(target) === current.path);
					return anchor ? { path: current.path, anchor } : null;
				});
				for (const target of node.querySelectorAll('[data-sp-edit]')) {
					target.setAttribute('tabindex', '0');
					target.setAttribute('role', 'textbox');
					target.setAttribute('aria-label', (inline.field(fields, target.getAttribute('data-sp-edit')) || {}).label || '');
				}
				nextFocus()?.focus({ preventScroll: true });
				setSlot(node.querySelector('[data-sp-children]'));
				setItem((current) => (current && node.querySelector('[data-sp-edit-item="' + current.path + '"]') ? { path: current.path, anchor: node.querySelector('[data-sp-edit-item="' + current.path + '"]') } : null));
				setLink((current) => {
					const anchor = current && node.querySelector('[data-sp-edit-url="' + current.path + '"]');
					// An emptied label is still this link's, though the preview has no text to mark.
					if (anchor) return { ...current, anchor, label: labelOf(anchor) ?? (current.label && !inline.get(latest.current, current.label) ? current.label : undefined) };
					// A component can leave out a link without a label. Keep the place while a new one is typed.
					return current && document.activeElement?.closest('.sp-inline-link') ? { ...current, anchor: { getBoundingClientRect: () => box, contextElement: node } } : null;
				});
				if (returning.current) {
					const back = node.querySelector('[data-sp-edit-url="' + returning.current + '"]');
					const moved = [document, doc].some(({ activeElement }) => activeElement && !['BODY', 'IFRAME'].includes(activeElement.tagName));
					if (back && !moved) back.focus({ preventScroll: true });
					if (back || moved) returning.current = null;
				}
			}, [preview.renders]);

			function startText(target, pointer) {
				const path = target.getAttribute('data-sp-edit');
				if (target.isContentEditable) {
					return;
				}
				target.setAttribute('contenteditable', 'plaintext-only');
				if (target.contentEditable !== 'plaintext-only') {
					target.setAttribute('contenteditable', 'true');
				}
				setEditing(path);
				target.focus();
				// The field only became editable on click, after the browser's
				// normal pointer selection. Hit-test in the canvas document.
				if (pointer?.detail) {
					const doc = target.ownerDocument;
					const { clientX: x, clientY: y } = pointer;
					const caret = doc.caretPositionFromPoint?.(x, y);
					const range = caret ? null : doc.caretRangeFromPoint?.(x, y);
					const node = caret?.offsetNode ?? range?.startContainer;
					if (node && target.contains(node)) {
						doc.getSelection()?.collapse(node, caret?.offset ?? range.startOffset);
					}
				}
				// Only typing changes the prop: focusing and leaving it stores nothing, so a preview
				// that shows the text differently from the stored value can never overwrite it.
				// Once typed, every change is stored, typing back to the start included.
				let last = target.textContent;
				const store = () => {
					if (target.textContent === last) return;
					last = target.textContent;
					update(path, last);
				};
				const end = () => {
					target.removeEventListener('blur', end);
					target.removeEventListener('input', typed);
					target.removeEventListener('keydown', key);
					target.removeAttribute('contenteditable');
					store();
					setEditing(null);
				};
				const typed = () => {
					preview.touched();
					store();
				};
				const key = (event) => {
					// One prop is one line of text: Enter and Escape finish the edit.
					if (!event.isComposing && (event.key === 'Enter' || event.key === 'Escape')) {
						event.stopPropagation();
						event.preventDefault();
						target.blur();
					} else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z') {
						// Undo changes the stored text, which the canvas shows once typing has ended.
						target.blur();
						target.focus();
					}
				};
				target.addEventListener('blur', end);
				target.addEventListener('input', typed);
				target.addEventListener('keydown', key);
			}

			function onClick(event) {
				if (!editingCanvas(event)) return;
				const target = event.target;
				if (!target || !target.closest) {
					return;
				}
				returning.current = null;
				typedAddress.current = null;
				if (adapter) {
					// Capture outside the app root so clicking a label inside a
					// button selects the block without running the app's handler.
					event.stopPropagation();
					event.preventDefault();
					if (!isSelected && clientId) wp.data.dispatch('core/block-editor').selectBlock(clientId);
				}
				const anchor = target.closest('a, [data-sp-edit-url]');
				if (anchor) {
					// A link in the editor never navigates.
					event.preventDefault();
				}
				const text = target.closest('[data-sp-edit]');
				const url = target.closest('[data-sp-edit-url]');
				const picture = target.closest('[data-sp-edit-media]');
				const owner = target.closest('[data-sp-edit-item]');
				// A mapped React child may render its own root element. Its
				// forwarded field still identifies the owning item unambiguously.
				const path = text?.dataset.spEdit || picture?.dataset.spEditMedia || url?.dataset.spEditUrl;
				const entry = adapter && path && inline.lists(path, fields).at(-1);
				const itemPath = entry ? entry.join('.') : owner?.dataset.spEditItem;
				// The canvas still shows the item where it was, so this path is another item's by now.
				if ([path, itemPath, url?.dataset.spEditUrl, url && labelOf(url)].some((at) => at && movedSinceShown(at))) {
					setShared(null);
					setLink(null);
					setItem(null);
					return;
				}
				const chosen = path || itemPath || target.closest('[data-sp-edit-source]')?.dataset.spEditSource;
				// On a React page, other text is set in the code, or is a field the preview could not mark.
				const shown = spec.editableTsx ? Array.from(target.childNodes, (node) => (node.nodeType === 3 ? node.nodeValue : '')).join('').trim() : '';
				const same = shown ? Object.keys(fields).filter((key) => latest.current[key] === shown) : [];
				const fixed = !chosen && !!shown && !same.length;
				setActive(chosen ? { path: chosen } : same.length === 1 ? { path: same[0] } : fixed ? { path: null } : null);
				setLocked(fixed ? target : null);
				setShared(sharedBy(chosen) ? { path: chosen, anchor: text || picture || url || owner || target } : null);
				setItem(itemPath ? { path: itemPath, anchor: owner?.dataset.spEditItem === itemPath ? owner : target } : null);
				// From the keyboard, the popover takes the focus when it has all of the link's text.
				const label = url && labelOf(url);
				const keyboard = event.type === 'keydown' && !!url && (!!label || !text);
				setLink(url ? { path: url.dataset.spEditUrl, label, anchor: url, keyboard } : null);
				if (picture && media.current.open && !wp.hooks.applyFilters('spacepress.pictureInPanel', false)) {
					media.current.path = picture.getAttribute('data-sp-edit-media');
					media.current.open();
					return;
				}
				if (text && !keyboard) {
					startText(text, event);
				}
			}

			function onKeyDown(event) {
				if (!editingCanvas(event)) return;
				if (event.key === 'Enter' && !event.isComposing && !event.target.isContentEditable &&
					event.target.matches?.('[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]')) {
					event.preventDefault();
					onClick(event);
				}
			}

			function suppressInteraction(event) {
				if (!editingCanvas(event) || event.target.isContentEditable) return;
				event.stopPropagation();
				if (event.type === 'submit' || event.type === 'auxclick' ||
					(event.key !== 'Tab' && event.target.matches?.('input, textarea, select'))) event.preventDefault();
			}

			const home = useSelect((read) => (isSelected ? read('core')?.getEntityRecord?.('root', '__unstableBase')?.home : undefined), [isSelected]);
			function changeAddress({ url }) {
				// Pressing Enter on an untouched `docs/intro.md` gives it back as a web address.
				const stored = inline.get(latest.current, link.path);
				const untouched = (typedAddress.current ?? stored) === stored && url === 'https://' + stored;
				typedAddress.current = null;
				if (!untouched) update(link.path, siteAddress(url, home));
			}

			function closeLink() {
				// A new preview replaced the element that Gutenberg would give the focus back to.
				if (link.keyboard && document.activeElement?.closest('.sp-inline-link')) {
					if (link.anchor.focus) link.anchor.focus();
					else returning.current = link.path;
				}
				setLink(null);
			}

			/** Brings the first element that shows one of these fields into view and marks it briefly. */
			function onReveal(keys) {
				const shown = (value) => value && keys.includes(value.split('.')[0]);
				const target = Array.from(container.current.querySelectorAll('[data-sp-edit], [data-sp-edit-media], [data-sp-edit-url]'))
					.find(({ dataset }) => shown(dataset.spEdit) || shown(dataset.spEditMedia) || shown(dataset.spEditUrl));
				if (!target) return;
				const still = target.ownerDocument.defaultView.matchMedia('(prefers-reduced-motion: reduce)').matches;
				target.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' });
				target.setAttribute('data-sp-revealed', '');
				setTimeout(() => target.removeAttribute('data-sp-revealed'), 1600);
			}

			const listPath = item && item.path.slice(0, item.path.lastIndexOf('.'));
			const index = item ? Number(item.path.slice(item.path.lastIndexOf('.') + 1)) : -1;
			const list = item ? inline.get(attributes, listPath) || [] : [];
			const listField = item ? inline.field(fields, listPath) : null;
			const setList = (next) => {
				update(listPath, next);
				setItem(null);
				setLink(null);
			};

			return el(
				Fragment,
				null,
				settings(spec, attributes, setAttributes, {
					active, onChange: update, onReveal,
					onFocusField: (path) => setActive((before) => before?.path === path ? before : { path }),
				}),
				el(MediaUploadCheck, null, el(MediaUpload, {
					allowedTypes: ['image'],
					// A picked image fills the prop and, when there is one and it is empty, its alt text.
					onSelect: (picked) => {
						const path = media.current.path;
						let next = Object.assign({}, latest.current, inline.change(latest.current, path, picked.url));
						const altPath = inline.alt(fields, path);
						if (altPath && picked.alt && !inline.get(latest.current, altPath)) {
							next = Object.assign(next, inline.change(next, altPath, picked.alt));
						}
						setAttributes(next);
					},
					render: ({ open }) => {
						media.current.open = open;
						return null;
					},
				})),
				el(
					'div',
					blockProps,
					adapter
						? el('div', {
								ref: container,
								className: 'sp-react-island-canvas',
								onClickCapture: onClick,
								onAuxClickCapture: suppressInteraction,
								onSubmitCapture: suppressInteraction,
								onPointerDownCapture: suppressInteraction,
								onMouseDownCapture: suppressInteraction,
								onKeyDownCapture: (event) => {
									suppressInteraction(event);
									onKeyDown(event);
								},
							})
						: el('div', { ref: container, className: 'sp-inline-preview', onClick, onKeyDown }),
					adapter ? null : preview.error
						? el(Notice, {
								status: 'warning',
								isDismissible: false,
								actions: [{ label: __('Retry preview'), onClick: preview.retry }],
							}, preview.html === null ? __('Could not load the block preview.') : __('The block preview is out of date.'))
						: preview.html === null ? el(Spinner) : null,
					spec.children ? (slot ? createPortal(el(InnerBlocks), slot) : adapter || (preview.html === null && !preview.error) ? null : el(InnerBlocks)) : null
				),
				isSelected && link && link.anchor.isConnected !== false
					? el(
							Popover,
							{ key: link.path, anchor: link.anchor, placement: 'bottom-start', shift: true, onClose: closeLink, focusOnMount: link.keyboard ? 'firstElement' : false, className: 'sp-inline-link' },
							sharedBy(link.path) ? el(SharedNote, { shared: sharedBy(link.path), live: !panel }) : null,
							link.label
								? el('div', { style: { padding: '16px 16px 0' } },
										el(TextControl, { label: __('Text'), value: inline.get(attributes, link.label) ?? '', onChange: (value) => update(link.label, value), __next40pxDefaultSize: true }))
								: null,
							el(LinkControl, {
								value: { url: inline.get(attributes, link.path) ?? '' },
								settings: [],
								transformSuggestions: nameTypes,
								onInputChange: (value) => {
									typedAddress.current = value;
								},
								onCancel: () => {
									typedAddress.current = null;
								},
								onChange: changeAddress,
								onRemove: inline.cleared(fields, link.path, spec.required) === undefined
									? () => {
											update(link.path, undefined);
											setLink(null);
										}
									: undefined,
							})
						)
					: null,
				isSelected && locked && locked.isConnected
					? el(
							Popover,
							{ anchor: locked, placement: 'top-start', shift: true, onClose: () => setLocked(null), focusOnMount: false, className: 'sp-inline-note' },
							el('p', { role: panel ? undefined : 'status', style: { margin: 0, padding: '8px 12px', width: 'max-content', maxWidth: 280 } }, __('This text is set in the page’s code.'))
						)
					: null,
				isSelected && !link && shared && shared.anchor.isConnected && sharedBy(shared.path)
					? el(
							Popover,
							// A list item's own buttons are above it when the panel is closed.
							{ key: shared.path, anchor: shared.anchor, placement: !panel && item ? 'bottom-start' : 'top-start', shift: true, onClose: () => setShared(null), focusOnMount: false, className: 'sp-inline-shared' },
							el(SharedNote, { shared: sharedBy(shared.path), live: !panel })
						)
					: null,
				!panel && isSelected && item && item.anchor && item.anchor.isConnected && listField
					? el(
							Popover,
							{ anchor: item.anchor, placement: 'top-end', onClose: () => setItem(null), focusOnMount: false, className: 'sp-inline-item' },
							el(
								'div',
								{ style: { display: 'flex' } },
								el(Button, { icon: listIcons.up, label: __('Move up'), disabled: index === 0, onClick: () => setList(inline.move(list, index, -1)) }),
								el(Button, { icon: listIcons.down, label: __('Move down'), disabled: index === list.length - 1, onClick: () => setList(inline.move(list, index, 1)) }),
								el(Button, { icon: listIcons.duplicate, label: __('Duplicate'), onClick: () => setList(inline.add(list, JSON.parse(JSON.stringify(list[index] ?? null)), index)) }),
								el(Button, { icon: listIcons.add, label: __('Add after'), onClick: () => setList(inline.add(list, inline.empty(listField.item), index)) }),
								el(Button, { icon: listIcons.remove, label: __('Remove'), isDestructive: true, disabled: list.length <= (listField.minItems ?? 0), onClick: () => setList(inline.remove(list, index)) })
							)
						)
					: null
			);
		};
	}

	/** A React page also edits the text of its component files. */
	function pageEdit(name, spec) {
		const Edit = edit(name, spec);
		return function PageEdit(props) {
			const { _rev } = props.attributes;
			useEffect(() => {
				// The editor names its next page after this block has mounted. The context already does.
				const id = props.context?.postId ?? select('core/editor').getCurrentPostId();
				if (_rev) shown.set(Number(id), _rev);
			}, [_rev, props.context?.postId]);
			return el(Edit, { ...props, ...window.spComponentText.useComponentText(spec, props.attributes, props.setAttributes) });
		};
	}

	function reactEdit(name, spec) {
		const Edit = edit(name, spec);
		const current = () => window.spReactBlocks?.[name];
		return function ReactIslandEdit(props) {
			const [adapter, setAdapter] = useState(current);
			useEffect(() => {
				if (adapter) return;
				const onReady = () => setAdapter(current());
				window.addEventListener('sp:react-block-ready', onReady);
				// The module can finish loading between render and this effect.
				onReady();
				return () => window.removeEventListener('sp:react-block-ready', onReady);
			}, [adapter]);
			return el(Edit, { ...props, adapter });
		};
	}

	function reactSave(name, spec) {
		return function ReactIslandSave({ attributes }) {
			const blockProps = useBlockProps.save();
			const propsJson = JSON.stringify(attributes || {});
			if (spec.children) {
				return el(
					'div',
					Object.assign({}, blockProps, {
						'data-sp-react-island': spec.reactIsland,
						'data-sp-props': propsJson,
						'data-sp-has-children': '1',
					}),
					el('sp-slot', { style: { display: 'contents' } }, el(InnerBlocks.Content))
				);
			}
			const adapter = window.spReactBlocks && window.spReactBlocks[name];
			if (adapter && typeof adapter.renderHtml === 'function') {
				try {
					const ssrHtml = adapter.renderHtml(attributes || {}, false);
					return el(
						'div',
						Object.assign({}, blockProps, {
							'data-sp-react-island': spec.reactIsland,
							'data-sp-props': propsJson,
							'data-sp-ssr': '1',
						}),
						el(wp.element.RawHTML, null, ssrHtml)
					);
				} catch {
					// Fall back to dynamic render if editor renderHtml fails.
				}
			}
			return null;
		};
	}

	// Give different instances meaningful names in Gutenberg's List View.
	function blockLabel(attributes, { context }) {
		if (context !== 'list-view' && context !== 'accessibility') return;
		return [attributes.slideName, attributes.title, attributes.heading, attributes.headline, attributes.text]
			.find((value) => typeof value === 'string' && value.trim());
	}

	for (const [name, spec] of Object.entries(window.spContentBlocks || {})) {
		if (getBlockType(name)) {
			continue;
		}
		// Synced Markdown saves just the props and any inner blocks. Recognize
		// that format before the first React save adds the island wrapper.
		const saveContent = () => spec.children ? el(InnerBlocks.Content) : null;
		const attributes = spec.attributes || {};
		registerBlockType(name, {
			apiVersion: 3,
			title: blockTitle(spec.tag),
			// WordPress 7.2 reads the experimental name. Gutenberg prefers label.
			label: blockLabel,
			__experimentalLabel: blockLabel,
			category: 'design',
			attributes,
			...(spec.editableTsx ? { usesContext: ['postId'] } : {}),
			supports: spec.supports || { html: false },
			edit: spec.reactIsland ? reactEdit(name, spec) : spec.editableTsx ? pageEdit(name, spec) : edit(name, spec),
			deprecated: spec.reactIsland ? [{ attributes, save: saveContent }] : [],
			// Tier 3 React island blocks serialize static SSR HTML on save() for frontend hydrateRoot();
			// Server TSX dynamic blocks render on the server and save only inner blocks.
			save: spec.reactIsland ? reactSave(name, spec) : saveContent,
		});
	}
})(window.wp, window.spInline);
