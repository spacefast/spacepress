import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { adminAt, adminRoute, submitSignIn } from './sign-in';
const harness = JSON.parse(
	readFileSync(
		process.env.SP_WP_HARNESS ??
			fileURLToPath(
				new URL('../../../../tests/wp/.harness.json', import.meta.url)
			),
		'utf8'
	)
);
const site: string = harness.url;
const subdir = new URL(site).pathname !== '/';
async function login(page: Page, role: 'admin' | 'editor' | 'subscriber') {
	await page.goto(`${site}/wp-admin/new/`);
	await expect(page.locator('#user_login')).toBeVisible();
	await submitSignIn(page, role, `spacepress-test-${role}`);
	await expect(page).toHaveURL(adminAt(site, `/`));
	// The home route: the SpacePress composable dashboard.
	await expect(
		page.getByRole('heading', { name: 'Home', exact: true })
	).toBeVisible();
	// Collections appear directly as flat top-level items in the sidebar.
	await expect(
		page.locator('.spacepress-admin-sidebar__content').getByRole('link', { name: 'Posts', exact: true }).last()
	).toBeVisible();
}
// Gutenberg remembers this preference across sessions and screen sizes.
async function openInspector(page: Page) {
	const toggle = page.getByRole('button', { name: 'Settings', exact: true });
	await expect(toggle).toBeVisible();
	if (await toggle.getAttribute('aria-pressed') !== 'true') await toggle.click();
}
test('normal WordPress login reaches the shipped admin and root navigation', async ({
	page,
}) => {
	const errors: string[] = [];
	page.on('pageerror', (e) => errors.push(e.message));
	await login(page, 'editor');
	await page.screenshot({
		path: test.info().outputPath('dashboard.png'),
		animations: 'disabled',
	});
	// The app is a wp-admin page: WordPress's own admin session cookie signs it in.
	const cookies = await page.context().cookies(`${site}/wp-admin/new/`);
	expect(cookies.some((c) => /^wordpress_logged_in_/.test(c.name))).toBe(true);
	expect(cookies.some((c) => /^wordpress_(?:sec_)?[a-f0-9]+$/.test(c.name))).toBe(true);
	const sidebar = page.locator('.spacepress-admin-sidebar__content');
	// wp-admin's menu (which this page reads, as a wp-admin page) lists SpacePress's post types too; the
	// sidebar shows each collection once as a flat top-level item.
	await expect(sidebar.getByRole('link', { name: 'Events', exact: true })).toHaveCount(1);
	await page.getByRole('navigation', { name: 'SpacePress', exact: true }).getByRole('link', { name: 'Posts', exact: true }).click();
	await expect(page).toHaveURL(adminAt(site, `/collections/posts`));
	await expect(
		page.getByRole('heading', { name: 'Posts', exact: true })
	).toBeVisible();
	await expect(
		page.getByRole('button', { name: 'New Post', exact: true })
	).toBeEnabled();

	await page.getByRole('link', { name: 'Media', exact: true }).click();
	await expect(
		page.getByRole('button', { name: 'Add Media File', exact: true })
	).toBeVisible();
	// Without developer mode (the default) classic wp-admin is not offered on its own: the sidebar has
	// no Classic admin, and the classic dashboard opened as a page lands in SpacePress Admin.
	const classic = sidebar.getByRole('link', { name: 'Classic admin', exact: true });
	await expect(classic).toHaveCount(0);
	await page.goto(`${site}/wp-admin/`);
	await expect(page).toHaveURL(adminAt(site, `/`));
	// A classic page opened as a page is framed in SpacePress Admin at /classic/<slug>, with no wp-admin chrome around it.
	await page.goto(`${site}/wp-admin/profile.php`);
	await expect(page).toHaveURL(adminAt(site, `/classic/profile.php`));
	const framed = page.frameLocator('iframe[title="Classic admin page"]');
	await expect(framed.locator('#your-profile')).toBeVisible();
	await expect(framed.locator('#adminmenu')).toBeHidden();
	// Developer mode is a setting on the user's own profile.
	await page.goto(`${site}/wp-admin/new/profile`);
	const developer = page.getByRole('checkbox', { name: 'Developer mode', exact: true });
	const savedMode = page.waitForResponse((r) => /\/wp\/v2\/users\/\d+/.test(new URL(r.url()).pathname) && r.request().method() !== 'GET');
	await developer.check();
	expect((await savedMode).status()).toBe(200);
	await page.reload();
	await expect(developer).toBeChecked();
	await expect(classic).toHaveAttribute('href', `${site}/wp-admin/`);
	await classic.click();
	await expect(page).toHaveURL(`${site}/wp-admin/`);
	const wordpressMenu = page.locator('#adminmenu');
	await expect(wordpressMenu).toBeVisible();
	await expect(page.locator('#wpadminbar')).toBeVisible();
	await expect(wordpressMenu.getByRole('link', { name: 'Dashboard', exact: true })).toBeVisible();
	await page.screenshot({ path: test.info().outputPath('classic-admin.png'), animations: 'disabled' });
	await wordpressMenu.getByRole('link', { name: 'SpacePress', exact: true }).click();
	await expect(page).toHaveURL(adminAt(site, `/`));
	await sidebar.getByRole('link', { name: 'Posts', exact: true }).click();
	await expect(page).toHaveURL(adminAt(site, `/collections/posts`));
	await expect(page.getByRole('heading', { name: 'Posts', exact: true })).toBeVisible();
	await page.goto(`${site}/wp-admin/new/collections`);
	await expect(page).toHaveURL(adminAt(site, `/collections`));
	await expect(page.getByRole('heading', { name: 'Collections', exact: true })).toBeVisible();
	await page.screenshot({ path: test.info().outputPath('collections.png'), animations: 'disabled' });
	await page.getByRole('button', { name: 'Open command palette', exact: true }).click();
	await page.getByRole('combobox').fill('Classic admin');
	await page.getByRole('option', { name: 'Go to Classic admin Action', exact: true }).click();
	await expect(page).toHaveURL(`${site}/wp-admin/`);
	await expect(page.locator('#adminmenu')).toBeVisible();
	// Off again, for the journeys after this one.
	await page.goto(`${site}/wp-admin/new/profile`);
	const savedOff = page.waitForResponse((r) => /\/wp\/v2\/users\/\d+/.test(new URL(r.url()).pathname) && r.request().method() !== 'GET');
	await developer.uncheck();
	expect((await savedOff).status()).toBe(200);
	await page.reload();
	await expect(developer).not.toBeChecked();
	await expect(classic).toHaveCount(0);
	if (subdir) {
		await page.goto(`${site}/wp-admin/new/types/post/list/all`);
		await expect(page.getByRole('table')).toBeVisible();
	}
	expect(errors).toEqual([]);
});
// The subdirectory lane proves mounting/login/navigation with the same owner. Writes are
// exercised once on the standard install, alongside the API's existing storage/access owners.
if (!subdir) {
	test('collection and table creation, native editing, save and reload persist through REST', async ({
		page,
		request,
	}) => {
		test.setTimeout(180_000);
		const errors: string[] = [];
		page.on('pageerror', (e) => errors.push(e.message));
		const adminHeaders = {
			Authorization: `Basic ${Buffer.from(`admin:${harness.users.admin.appPassword}`).toString('base64')}`,
		};
		const authorName = `Browser author ${Date.now()}`;
		const author = await request.post(`${site}/wp-json/spacepress/v1/authors`, {
			headers: adminHeaders,
			data: { name: authorName, email: `browser-${Date.now()}@example.com` },
		});
		expect(author.status(), await author.text()).toBe(201);
		const authorId = (await author.json()).data.id;
		await login(page, 'editor');
		// Home's Content Overview widget also has a Posts link; open the sidebar's.
		await page.locator('.spacepress-admin-sidebar__content').getByRole('link', { name: 'Posts', exact: true }).click();
		await page.getByRole('button', { name: 'New Post', exact: true }).click();
		const title = `Browser journey ${Date.now()}`;
		await page.getByRole('textbox', { name: 'Title', exact: true }).fill(title);
		await page
			.getByRole('textbox', { name: 'Excerpt', exact: true })
			.fill('Created in SpacePress Admin');
		await page
			.getByRole('button', { name: 'Create Post', exact: true })
			.click();
		await expect(page).toHaveURL(/(?:\/|%2F)collections(?:\/|%2F)posts(?:\/|%2F)\d+$/);
		const id = adminRoute(page.url()).split('/').pop();
		// These are user interactions in the shipped Gutenberg editor, not store dispatches.
		const editor = page.frameLocator('iframe[name="editor-canvas"]');
		await expect(
			editor.getByRole('textbox', { name: 'Add title', exact: true })
		).toBeVisible();
		await editor
			.getByRole('textbox', { name: 'Add title', exact: true })
			.fill(`${title} edited`);
		const excerpt = page.getByRole('textbox', { name: 'Excerpt', exact: true });
		const fieldsToggle = page.getByRole('button', { name: 'Fields', exact: true });
		await expect(fieldsToggle).toBeVisible();
		if ((await fieldsToggle.getAttribute('aria-expanded')) !== 'true') {
			await fieldsToggle.click();
		}
		await expect(excerpt).toBeVisible();
		await page
			.getByRole('textbox', { name: 'Excerpt', exact: true })
			.fill('Edited in native Fields');
		await page.getByRole('combobox', { name: 'Author Id', exact: true }).fill(authorName);
		await page.getByRole('option', { name: authorName, exact: true }).click();
		await page.getByRole('button', { name: 'Add Sections', exact: true }).click();
		const section = page.getByRole('group', { name: 'Sections', exact: true });
		await section.getByRole('textbox', { name: 'Heading', exact: true }).fill('Native structured fields');
		await page.getByRole('button', { name: 'Block Inserter', exact: true }).click();
		await page.getByRole('option', { name: 'Image', exact: true }).click();
		const chooser = page.waitForEvent('filechooser');
		await editor.getByRole('button', { name: 'Upload', exact: true }).click();
		const uploaded = page.waitForResponse(
			(r) => new URL(r.url()).pathname.endsWith('/wp/v2/media') &&
				r.request().method() === 'POST'
		);
		await (await chooser).setFiles({
			name: `native-browser-${Date.now()}.png`,
			mimeType: 'image/png',
			buffer: Buffer.from(
				'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=',
				'base64'
			),
		});
		const upload = await uploaded;
		expect(upload.status(), await upload.text()).toBe(201);
		const media = await upload.json();
		expect(media).toMatchObject({ type: 'attachment', media_type: 'image' });
		await expect(editor.locator('figure img')).toHaveAttribute('src', media.source_url);
		await page.getByRole('button', { name: 'Close Block Inserter', exact: true }).click();
		await page.getByRole('textbox', { name: 'Alternative text', exact: true })
			.fill('Native browser image');
		const save = page.getByRole('button', { name: 'Save draft', exact: true });
		await expect(save).toBeEnabled();
		const saved = page.waitForResponse(
			(r) =>
				new URL(r.url()).pathname.endsWith(`/wp/v2/sp_posts/${id}`) &&
				['POST', 'PUT'].includes(r.request().method())
		);
		await save.click();
		const response = await saved;
		expect(response.status(), await response.text()).toBe(200);
		await page.reload();
		await expect(
			editor.getByRole('textbox', { name: 'Add title', exact: true })
		).toHaveText(`${title} edited`);
		await expect(editor.getByRole('img', { name: 'Native browser image', exact: true }))
			.toHaveAttribute('src', media.source_url);
		const image = await request.get(media.source_url);
		expect(image.status()).toBe(200);
		expect(image.headers()['content-type']).toContain('image/png');
		await page.screenshot({
			path: test.info().outputPath('native-editor.png'),
		});
		const headers = {
			Authorization: `Basic ${Buffer.from(`editor:${harness.users.editor.appPassword}`).toString('base64')}`,
		};
		const persisted = await request.get(`${site}/wp-json/spacepress/v1/posts/${id}`, {
			headers,
		});
		expect(persisted.status()).toBe(200);
		expect((await persisted.json()).data).toMatchObject({
			title: `${title} edited`,
			excerpt: 'Edited in native Fields',
			authorId,
			sections: [{ layout: 'hero', heading: 'Native structured fields' }],
		});
		// Publish the native editor draft, then read the same SCF values anonymously.
		const published = page.waitForResponse(r =>
			new URL(r.url()).pathname.endsWith(`/wp/v2/sp_posts/${id}`) &&
			['POST', 'PUT'].includes(r.request().method()));
		await page.getByRole('button', { name: 'Publish', exact: true }).click();
		expect((await published).status()).toBe(200);
		const publicRecord = await request.get(`${site}/wp-json/spacepress/v1/posts/${id}`);
		expect(publicRecord.status()).toBe(200);
		expect((await publicRecord.json()).data).toMatchObject({
			status: 'published', excerpt: 'Edited in native Fields',
			sections: [{ layout: 'hero', heading: 'Native structured fields' }],
		});
		// The table uses the SpacePress endpoint and a readable cross-kind relation picker.
		await page.goto(`${site}/wp-admin/new/collections/comments`);
		await page
			.getByRole('button', { name: 'New Comment', exact: false })
			.click();
		await page
			.getByRole('combobox', { name: 'Post Id', exact: true })
			.fill(title);
		await page
			.getByRole('option', { name: `${title} edited`, exact: true })
			.click();
		await page
			.getByRole('textbox', { name: 'Name', exact: true })
			.fill('Browser reader');
		await page
			.getByRole('textbox', { name: 'Body', exact: true })
			.fill('A table record from the browser');
		await page
			.getByRole('button', { name: 'Create Comment', exact: true })
			.click();
		await expect(page).toHaveURL(/(?:\/|%2F)collections(?:\/|%2F)comments(?:\/|%2F)\d+$/);
		await expect(
			page.getByRole('heading', { name: 'Edit Comment', exact: true })
		).toBeVisible();
		const commentId = adminRoute(page.url()).split('/').pop();
		await page
			.getByRole('textbox', { name: 'Body', exact: true })
			.fill('Edited table record');
		await page
			.getByRole('button', { name: 'Save changes', exact: true })
			.click();
		await expect(
			page
				.locator('.sp-ui-notice, .components-notice__content')
				.getByText('Saved.', { exact: true })
		).toBeVisible();
		await page.reload();
		await expect(
			page.getByRole('textbox', { name: 'Body', exact: true })
		).toHaveValue('Edited table record');
		await expect(
			page.getByRole('combobox', { name: 'Post Id', exact: true })
		).toHaveValue(`${title} edited`);
		await page.screenshot({ path: test.info().outputPath('table-edit.png') });
		const comment = await request.get(
			`${site}/wp-json/spacepress/v1/comments/${commentId}`,
			{ headers }
		);
		expect(comment.status()).toBe(200);
		expect((await comment.json()).data).toMatchObject({
			postId: Number(id),
			body: 'Edited table record',
		});
		// A rejected save keeps both the route and the draft; correction can retry.
		await page.getByRole('textbox', { name: 'Body', exact: true }).fill('http://rejected.example');
		await page.getByRole('link', { name: 'Back to Comments', exact: true }).click();
		const leave = page.getByRole('dialog');
		const refused = page.waitForResponse((r) =>
			new URL(r.url()).pathname.endsWith(`/wp-json/spacepress/v1/comments/${commentId}`) &&
			['POST', 'PATCH'].includes(r.request().method()));
		await leave.getByRole('button', { name: 'Save changes', exact: true }).click();
		expect((await refused).status()).toBe(422);
		await expect(leave.getByRole('button', { name: 'Save changes', exact: true })).toBeEnabled();
		await expect(page).toHaveURL(adminAt(site, `/collections/comments/${commentId}`));
		await leave.getByRole('button', { name: 'Close', exact: true }).click();
		await expect(page.getByRole('textbox', { name: 'Body', exact: true })).toHaveValue('http://rejected.example');
		await page.getByRole('textbox', { name: 'Body', exact: true }).fill('Corrected table record');
		await page.getByRole('link', { name: 'Back to Comments', exact: true }).click();
		await leave.getByRole('button', { name: 'Save changes', exact: true }).click();
		await expect(page).toHaveURL(adminAt(site, `/collections/comments`));
		const corrected = await request.get(`${site}/wp-json/spacepress/v1/comments/${commentId}`, { headers });
		expect((await corrected.json()).data.body).toBe('Corrected table record');
		expect(errors).toEqual([]);
	});
	test('native and plain JSON drafts survive validation, undo and navigation', async ({
		page,
		request,
	}) => {
		// Resizing during the return transition cancels Chromium's view snapshot.
		await page.setViewportSize({ width: 1280, height: 800 });
		const errors: string[] = [];
		page.on('pageerror', (e) => errors.push(e.message));
		const adminHeaders = {
			Authorization: `Basic ${Buffer.from(`admin:${harness.users.admin.appPassword}`).toString('base64')}`,
		};
		await login(page, 'admin');
		// Invalid JSON is an unsaved draft even when core-data has no edits.
		const event = await request.post(`${site}/wp-json/spacepress/v1/dossier`, {
			headers: adminHeaders, data: { title: 'JSON browser draft', payload: { committed: true }, entries: [], sections: [{ layout: 'first', configuration: { initial: true } }] },
		});
		expect(event.status(), await event.text()).toBe(201);
		const eventId = (await event.json()).data.id;
		await page.goto(`${site}/wp-admin/new/collections/dossier/${eventId}`);
		await openInspector(page);
		const jsonFields = page.getByRole('button', { name: 'Fields', exact: true });
		await expect(jsonFields).toBeVisible();
		if ((await jsonFields.getAttribute('aria-expanded')) !== 'true') await jsonFields.click();
		const payload = page.locator('.sp-ui-json, .spacepress-schema-json').filter({ hasText: 'Payload' }).locator('textarea');
		await expect(payload).toHaveValue(JSON.stringify({ committed: true }, null, 2));
		await payload.fill('unfinished');
		await expect(page.getByRole('alert').filter({ hasText: 'Enter valid JSON' })).toBeVisible();
		const eventSave = page.getByRole('button', { name: /^(Save|Save draft|Update)$/ }).last();
		await expect(eventSave).toBeDisabled();
		await jsonFields.click();
		await expect(eventSave).toBeDisabled();
		await jsonFields.click();
		await expect(payload).toHaveValue('unfinished');
		await page.getByRole('link', { name: 'Go back', exact: true }).click();
		await expect(page.getByRole('dialog')).toContainText('Fix errors before leaving?');
		await page.getByRole('button', { name: 'Continue editing', exact: true }).click();
		await expect(payload).toHaveValue('unfinished');
		await payload.fill('false');
		await expect(eventSave).toBeEnabled();
		const sections = page.getByRole('group', { name: 'Sections', exact: true });
		const configuration = sections.locator('textarea');
		await configuration.fill('unfinished layout');
		await expect(eventSave).toBeDisabled();
		await sections.getByRole('combobox', { name: 'Layout' }).click();
		await page.getByRole('option', { name: 'second', exact: true }).click();
		await expect(configuration).toHaveValue('null');
		await expect(configuration).toHaveAttribute('aria-invalid', 'false');
		await expect(eventSave).toBeEnabled();
		const jsonSaved = page.waitForResponse((r) =>
			new URL(r.url()).pathname.endsWith(`/wp/v2/sp_dossier/${eventId}`) &&
			['POST', 'PUT'].includes(r.request().method()));
		await eventSave.click();
		expect((await jsonSaved).status()).toBe(200);
		const eventRead = await request.get(`${site}/wp-json/spacepress/v1/dossier/${eventId}`, { headers: adminHeaders });
		const savedEvent = (await eventRead.json()).data;
		expect(savedEvent.payload).toBe(false);
		expect(savedEvent.sections).toEqual([{ layout: 'second', configuration: null }]);
		await page.reload();
		if ((await jsonFields.getAttribute('aria-expanded')) !== 'true') await jsonFields.click();
		await expect(payload).toHaveValue(JSON.stringify(savedEvent.payload, null, 2));
		await payload.fill('{"edited":true}');
		await page.getByRole('button', { name: 'Undo', exact: true }).click();
		await expect(payload).toHaveValue(JSON.stringify(savedEvent.payload, null, 2));
		await expect(sections.locator('textarea').first()).toHaveValue('null');
		await page.getByRole('button', { name: 'Add Sections', exact: true }).click();
		const siblingSaved = page.waitForResponse((r) =>
			new URL(r.url()).pathname.endsWith(`/wp/v2/sp_dossier/${eventId}`) &&
			['POST', 'PUT'].includes(r.request().method()));
		await eventSave.click();
		expect((await siblingSaved).status()).toBe(200);
		const siblingRead = await request.get(`${site}/wp-json/spacepress/v1/dossier/${eventId}`, { headers: adminHeaders });
		expect((await siblingRead.json()).data).toMatchObject({
			payload: savedEvent.payload,
			sections: [{ layout: 'second', configuration: null }, { layout: 'first', configuration: null }],
		});
		await page.getByRole('button', { name: 'Add Entries', exact: true }).click();
		await page.getByRole('group', { name: 'Entries', exact: true }).locator('textarea').fill('unfinished row');
		await expect(eventSave).toBeDisabled();
		await jsonFields.click();
		await page.getByRole('button', { name: 'Undo', exact: true }).click();
		await expect.poll(() => page.evaluate<{ saving: boolean; autosaving: boolean }>(
			`({ saving: wp.data.select('core/editor').isPostSavingLocked(), autosaving: wp.data.select('core/editor').isPostAutosavingLocked() })`
		)).toEqual({ saving: false, autosaving: false });
		await jsonFields.click();
		await expect(page.getByRole('group', { name: 'Entries', exact: true }).locator('textarea')).toHaveCount(0);
		await page.screenshot({ path: test.info().outputPath('retired-json-drafts.png'), animations: 'disabled' });
		// Plain forms use the same document-level leave flow, including invalid-only drafts.
		const plain = await request.post(`${site}/wp-json/spacepress/v1/events`, {
			headers: adminHeaders, data: { title: 'Plain saved title', extra: { saved: true } },
		});
		expect(plain.status(), await plain.text()).toBe(201);
		const plainId = (await plain.json()).data.id;
		await page.goto(`${site}/wp-admin/new/collections/events/${plainId}`);
		const extra = page.locator('.sp-ui-json, .spacepress-schema-json').filter({ hasText: 'Extra' }).locator('textarea');
		await extra.fill('plain invalid-only draft');
		await expect(extra).toHaveAttribute('aria-invalid', 'true');
		const leaving = page.waitForEvent('dialog');
		// A link that leaves SpacePress Admin: the page asks before unloading the draft.
		await page.evaluate((href) => {
			const a = document.createElement('a');
			a.href = href;
			a.textContent = 'Leave for the front end';
			document.body.append(a);
		}, `${site}/`);
		const classicClick = page.getByRole('link', { name: 'Leave for the front end', exact: true }).click();
		const warning = await leaving;
		expect(warning.type()).toBe('beforeunload');
		await warning.dismiss();
		await classicClick;
		await expect(page).toHaveURL(adminAt(site, `/collections/events/${plainId}`));
		await expect(extra).toHaveValue('plain invalid-only draft');
		await page.getByRole('link', { name: 'Back to Events', exact: true }).click();
		await expect(page.getByRole('dialog')).toContainText('Fix errors before leaving?');
		await page.getByRole('button', { name: 'Continue editing', exact: true }).click();
		await expect(extra).toHaveValue('plain invalid-only draft');
		await page.getByRole('link', { name: 'Back to Events', exact: true }).click();
		await page.getByRole('button', { name: 'Discard changes', exact: true }).click();
		await expect(page).toHaveURL(adminAt(site, `/collections/events`));
		await expect(page.getByRole('heading', { name: 'Events', exact: true })).toBeVisible();
		await expect.poll(() => page.evaluate(() => {
			const event = new Event('beforeunload', { cancelable: true });
			window.dispatchEvent(event);
			return event.defaultPrevented;
		})).toBe(false);
		await page.goto(`${site}/wp-admin/new/collections/events/${plainId}`);
		await expect(extra).toHaveValue(JSON.stringify({ saved: true }, null, 2));
		await page.getByRole('textbox', { name: 'Title', exact: true }).fill('Plain saved on leave');
		await page.getByRole('link', { name: 'Back to Events', exact: true }).click();
		await expect(page.getByRole('dialog')).toContainText('Save changes before leaving?');
		const plainSaved = page.waitForResponse((r) =>
			new URL(r.url()).pathname.endsWith(`/wp/v2/sp_events/${plainId}`) &&
			r.request().method() === 'POST');
		await page.getByRole('dialog').getByRole('button', { name: 'Save changes', exact: true }).click();
		expect((await plainSaved).status()).toBe(200);
		await expect(page).toHaveURL(adminAt(site, `/collections/events`));
		const table = page.getByRole('table');
		await expect(table.getByRole('columnheader', { name: 'Actions' })).toBeInViewport({ ratio: 1 });
		await expect(table.getByRole('button', { name: 'Delete', exact: true }).first()).toBeInViewport({ ratio: 1 });
		expect(await table.evaluate((el) => el.parentElement?.scrollWidth === el.parentElement?.clientWidth)).toBe(true);
		const plainRead = await request.get(`${site}/wp-json/spacepress/v1/events/${plainId}`, { headers: adminHeaders });
		expect((await plainRead.json()).data).toMatchObject({ title: 'Plain saved on leave', extra: { saved: true } });
		expect(errors).toEqual([]);
	});
	test('field masking permits authorized edits and denies restricted collection access', async ({
		page,
		request,
	}) => {
		const postTitle = `Read-only browser ${Date.now()}`;
		const seeded = await request.post(`${site}/wp-json/spacepress/v1/posts`, {
			headers: {
				Authorization: `Basic ${Buffer.from(`editor:${harness.users.editor.appPassword}`).toString('base64')}`,
			},
			data: { title: postTitle, status: 'published' },
		});
		expect(seeded.status(), await seeded.text()).toBe(201);
		const { id } = (await seeded.json()).data;
		const title = `Readable dossier ${Date.now()}`;
		const dossier = await request.post(`${site}/wp-json/spacepress/v1/dossier`, {
			headers: {
				Authorization: `Basic ${Buffer.from(`admin:${harness.users.admin.appPassword}`).toString('base64')}`,
			},
			data: { title, body: '<p>Private original body</p>' },
		});
		expect(dossier.status(), await dossier.text()).toBe(201);
		const dossierId = (await dossier.json()).data.id;
		const claimTitle = `Readable foreign claim ${Date.now()}`;
		const claim = await request.post(`${site}/wp-json/spacepress/v1/claims`, {
			headers: { Authorization: `Basic ${Buffer.from(`admin:${harness.users.admin.appPassword}`).toString('base64')}` },
			data: { title: claimTitle, ownerId: harness.users.admin.id, meta: {} },
		});
		expect(claim.status(), await claim.text()).toBe(201);
		const claimId = (await claim.json()).data.id;
		await login(page, 'subscriber');
		await expect(
			page.getByRole('link', { name: 'signups', exact: true })
		).toHaveCount(0);
		await page.goto(`${site}/wp-admin/new/collections/signups`);
		await expect(page.getByRole('alert')).toContainText(
			/access|permission|forbidden/i
		);
		await expect(
			page.getByRole('button', { name: /New signups/i })
		).toHaveCount(0);
		await page.goto(`${site}/wp-admin/new/collections/posts/${id}`);
		await expect(page.getByRole('textbox', { name: 'Title', exact: true })).toHaveValue(postTitle);
		await expect(page.getByRole('textbox', { name: 'Title', exact: true })).toBeDisabled();
		await page.goto(`${site}/wp-admin/new/collections/dossier/${dossierId}`);
		await expect(page.getByRole('textbox', { name: 'Title', exact: true }))
			.toHaveValue(title);
		await expect(page.getByRole('textbox', { name: 'Title', exact: true }))
			.toBeDisabled();
		await expect(page.getByRole('button', { name: 'Save changes', exact: true }))
			.toBeDisabled();
		await expect(
			page.getByRole('button', { name: 'Publish', exact: true })
		).toHaveCount(0);
		await page.context().clearCookies();
		await login(page, 'editor');
		await page.goto(`${site}/wp-admin/new/collections/dossier/${dossierId}`);
		await expect(page.getByRole('textbox', { name: 'Title', exact: true })).toBeEnabled();
		await expect(page.getByRole('textbox', { name: 'Body', exact: true })).toHaveCount(0);
		await page.getByRole('textbox', { name: 'Title', exact: true }).fill(`${title} edited`);
		await page.getByRole('button', { name: 'Save changes', exact: true }).click();
		await expect(page.locator('.sp-ui-notice, .components-notice__content').getByText('Saved.', { exact: true })).toBeVisible();
		const readback = await request.get(`${site}/wp-json/spacepress/v1/dossier/${dossierId}`, {
			headers: { Authorization: `Basic ${Buffer.from(`admin:${harness.users.admin.appPassword}`).toString('base64')}` },
		});
		expect((await readback.json()).data).toMatchObject({ title: `${title} edited`, body: '<p>Private original body</p>' });
		await page.goto(`${site}/wp-admin/new/collections/claims`);
		await page.getByRole('link', { name: claimTitle, exact: true }).first().click();
		await expect(page).toHaveURL(adminAt(site, `/collections/claims/${claimId}`));
		await expect(page.getByRole('textbox', { name: 'Title', exact: true })).toHaveValue(claimTitle);
		await expect(page.getByRole('textbox', { name: 'Title', exact: true })).toBeDisabled();
		await expect(page.getByRole('button', { name: 'Save changes', exact: true })).toBeDisabled();
		await page.reload();
		await expect(page.getByRole('textbox', { name: 'Title', exact: true })).toHaveValue(claimTitle);
		await page.screenshot({ path: test.info().outputPath('readable-rule-record.png'), animations: 'disabled' });
		const denied = await request.patch(`${site}/wp-json/spacepress/v1/claims/${claimId}`, {
			headers: { Authorization: `Basic ${Buffer.from(`editor:${harness.users.editor.appPassword}`).toString('base64')}` },
			data: { title: 'Forbidden update' },
		});
		// Row-filtered updates conceal rows outside the caller's update scope.
		expect(denied.status()).toBe(404);
		const claimReadback = await request.get(`${site}/wp-json/spacepress/v1/claims/${claimId}`, {
			headers: { Authorization: `Basic ${Buffer.from(`editor:${harness.users.editor.appPassword}`).toString('base64')}` },
		});
		expect(claimReadback.status()).toBe(200);
		expect((await claimReadback.json()).data.title).toBe(claimTitle);
	});
	test('global and media forms save through their canonical APIs', async ({
		page,
		request,
	}) => {
		await login(page, 'editor');
		const headers = {
			Authorization: `Basic ${Buffer.from(`editor:${harness.users.editor.appPassword}`).toString('base64')}`,
		};
		// One to three readable globals are links directly under Site; a Globals group appears only for four or more.
		await page
			.locator('.spacepress-admin-sidebar__content')
			.getByRole('link', { name: 'Site settings', exact: true })
			.click();
		await expect(page).toHaveURL(adminAt(site, `/globals/settings`));
		await page
			.getByRole('textbox', { name: 'Tagline', exact: true })
			.fill(`Saved from the browser ${Date.now()}`);
		await page
			.getByRole('button', { name: 'Save changes', exact: true })
			.click();
		await expect(
			page
				.locator('.sp-ui-notice, .components-notice__content')
				.getByText('Saved.', { exact: true })
		).toBeVisible();
		await page.reload();
		await expect(
			page.getByRole('textbox', { name: 'Tagline', exact: true })
		).toHaveValue(/Saved from the browser/);
		const global = await request.get(
			`${site}/wp-json/spacepress/v1/settings`,
			{ headers }
		);
		expect((await global.json()).data.tagline).toMatch(
			/^Saved from the browser/
		);
		await page.getByRole('link', { name: 'Media', exact: true }).click();
		const name = `browser-${Date.now()}`;
		// Each library item links twice, by thumbnail and by title; open it by its title.
		const mediaLink = page.locator('a.spacepress-schema-title-link', { hasText: name });
		const uploaded = page.waitForResponse(
				(r) =>
					r.url().includes('/wp-json/spacepress/v1/media') && r.request().method() === 'POST' && r.status() === 201
		);
		const chooser = page.waitForEvent('filechooser');
		await page
			.getByRole('button', { name: 'Add Media File', exact: true })
			.click();
		await (
			await chooser
		).setFiles([{
			name: `${name}.png`,
			mimeType: 'image/png',
			buffer: Buffer.from(
				'iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAIAAAB/FOjAAAAANklEQVR4nGNgYEghDQkopJCEGBQcUkhCDAYJKSQhBoeGFJIQQ8CCFJIQQ8KBFJIQQ8GDFJIQAGoahgFmYDF8AAAAAElFTkSuQmCC',
				'base64'
			),
		}, {
			name: `${name}.exe`, mimeType: 'application/octet-stream',
			buffer: Buffer.from('Not an allowed media file'),
		}]);
		const uploadResponse = await uploaded;
		expect(uploadResponse.status(), await uploadResponse.text()).toBe(201);
		const mediaId = (await uploadResponse.json()).data.id;
		await expect(page.locator('.components-notice.is-error'))
			.toContainText(/not allowed|invalid|file type|mime|upload/i);
		await mediaLink.click();
		await expect(page).toHaveURL(adminAt(site, `/media/${mediaId}`));
		await page
			.getByRole('textbox', { name: 'Alt text', exact: true })
			.fill('Browser image description');
		await page.getByRole('button', { name: 'Save media', exact: true }).click();
		await expect(
			page
				.locator('.components-notice__content')
				.getByText('Media saved.', { exact: true })
		).toBeVisible();
		await page.reload();
		await expect(
			page.getByRole('textbox', { name: 'Alt text', exact: true })
		).toHaveValue('Browser image description');
		const media = await request.get(
			`${site}/wp-json/spacepress/v1/media/${mediaId}`,
			{ headers }
		);
		expect((await media.json()).data.alt).toBe('Browser image description');
		// Media and native captions share one leave flow, with independent save baselines.
		const alt = page.getByRole('textbox', { name: 'Alt text', exact: true });
		const caption = page.getByRole('textbox', { name: 'Caption', exact: true });
		const originalCaption = await caption.inputValue();
		await alt.fill('Saved on media leave');
		await caption.fill('Saved caption on leave');
		await expect.poll(() => page.evaluate(() => {
			const event = new Event('beforeunload', { cancelable: true });
			window.dispatchEvent(event);
			return event.defaultPrevented;
		})).toBe(true);
		// Send a genuinely invalid native payload: WordPress rejects it after SpacePress saves.
		const captionUrl = (url: URL) => url.pathname.endsWith(`/wp/v2/media/${mediaId}`);
		await page.route(captionUrl, async (route) => {
			if (route.request().method() !== 'POST') return route.continue();
			const data: unknown = route.request().postDataJSON();
			if (!data || typeof data !== 'object') throw new Error('Expected caption request.');
			await route.continue({ postData: JSON.stringify({ ...data, status: 'not-a-wordpress-status' }) });
		});
		await page.getByRole('link', { name: 'Back to Media', exact: true }).click();
		const leave = page.getByRole('dialog');
		const failedCaption = page.waitForResponse((r) => captionUrl(new URL(r.url())) && r.request().method() === 'POST');
		await leave.getByRole('button', { name: 'Save changes', exact: true }).click();
		expect((await failedCaption).status()).toBe(400);
		await expect(leave.getByRole('button', { name: 'Save changes', exact: true })).toBeEnabled();
		await expect(page).toHaveURL(adminAt(site, `/media/${mediaId}`));
		await leave.getByRole('button', { name: 'Close', exact: true }).click();
		await expect(caption).toHaveValue('Saved caption on leave');
		const partial = await request.get(`${site}/wp-json/spacepress/v1/media/${mediaId}`, { headers });
		expect((await partial.json()).data.alt).toBe('Saved on media leave');
		await page.unroute(captionUrl);
		await caption.fill(originalCaption);
		await expect.poll(() => page.evaluate(() => {
			const event = new Event('beforeunload', { cancelable: true });
			window.dispatchEvent(event);
			return event.defaultPrevented;
		})).toBe(false);
		await caption.fill('Saved caption on leave');
		await page.getByRole('link', { name: 'Back to Media', exact: true }).click();
		await leave.getByRole('button', { name: 'Save changes', exact: true }).click();
		await expect(page).toHaveURL(adminAt(site, `/media`));
		const coreMedia = await request.get(`${site}/wp-json/wp/v2/media/${mediaId}?context=edit`, { headers });
		expect((await coreMedia.json()).caption.raw).toBe('Saved caption on leave');
		await expect.poll(() => page.evaluate(() => {
			const event = new Event('beforeunload', { cancelable: true });
			window.dispatchEvent(event);
			return event.defaultPrevented;
		})).toBe(false);
		await mediaLink.click();
		await expect(alt).toHaveValue('Saved on media leave');
		await alt.fill('Discard this media draft');
		await page.getByRole('link', { name: 'Back to Media', exact: true }).click();
		await leave.getByRole('button', { name: 'Discard changes', exact: true }).click();
		await expect(page).toHaveURL(adminAt(site, `/media`));
		await mediaLink.click();
		await expect(alt).toHaveValue('Saved on media leave');
		await page.screenshot({ path: test.info().outputPath('media-details.png') });
        // The complete native image editor remains available beside SpacePress details.
        await page.getByRole('link', { name: 'Edit image', exact: true }).click();
        await expect(page).toHaveURL(adminAt(site, `/types/attachment/edit/${mediaId}`));
        await page.reload();
        await page.getByRole('tab', { name: 'Edit', exact: true }).click();
        await page.getByRole('button', { name: 'Rotate 90° right', exact: true }).click();
        await page.screenshot({ path: test.info().outputPath('native-image-editor.png') });
        const rotated = page.waitForResponse(response =>
            new URL(response.url()).pathname.endsWith(`/wp/v2/media/${mediaId}/edit`) && response.request().method() === 'POST');
        await page.getByRole('button', { name: 'Save', exact: true }).click();
        const rotatedResponse = await rotated;
        expect(rotatedResponse.status(), await rotatedResponse.text()).toBe(201);
        const editedImage = await rotatedResponse.json();
        expect(editedImage.id).not.toBe(mediaId);
        expect(editedImage.media_details).toMatchObject({ width: 8, height: 16 });
        await expect(page).toHaveURL(adminAt(site, `/types/attachment/edit/${editedImage.id}`));
        expect((await request.get(editedImage.source_url)).status()).toBe(200);
        await page.goto(`${site}/wp-admin/new/media/${mediaId}`);
		// Confirmed deletion retires even dirty drafts without a second leave prompt.
		await alt.fill('Deleted media draft');
		await page
			.getByRole('button', { name: 'Delete media', exact: true })
			.click();
		await page
			.getByRole('button', { name: 'Confirm delete', exact: true })
			.click();
		await expect(page).toHaveURL(adminAt(site, `/media`));
		// The rotated copy retains the title; deletion targets the original ID.
		await expect(page.locator(`a[href$="/wp-admin/new/media/${mediaId}"]`)).toHaveCount(0);
		expect((await request.get(`${site}/wp-json/spacepress/v1/media/${mediaId}`, { headers })).status()).toBe(404);
		expect((await request.get(`${site}/wp-json/spacepress/v1/media/${editedImage.id}`, { headers })).status()).toBe(200);
	});

test('editing a page from its layout preview shows the document and preserves the preview preference', async ({ page, request }) => {
    const headers = { Authorization: `Basic ${Buffer.from(`admin:${harness.users.admin.appPassword}`).toString('base64')}` };
    const title = `Journal page ${Date.now()}`;
    const body = 'The harbor at sunrise';
    const created = await request.post(`${site}/wp-json/wp/v2/pages`, {
        headers, data: { title, content: `<!-- wp:paragraph --><p>${body}</p><!-- /wp:paragraph -->`, status: 'publish' },
    });
    expect(created.status()).toBe(201);
    const { id } = await created.json();
    await login(page, 'admin');
    await page.goto(`${site}/wp-admin/new/types/page/list/all`);
    await page.getByRole('button', { name: title, exact: true }).click();
    const canvas = page.frameLocator('iframe[name="editor-canvas"]');
    const paragraph = canvas.locator('[data-type="core/paragraph"]').filter({ hasText: body });
    await expect(paragraph).toBeVisible();
    await page.evaluate(`wp.data.dispatch('core/preferences').set('core', 'renderingModes', {
        [wp.data.select('core').getCurrentTheme().stylesheet]: { page: 'template-locked' }
    })`);
    const mode = () => page.evaluate<string>(`wp.data.select('core/editor').getRenderingMode()`);
    await expect.poll(mode).toBe('template-locked');
    await page.getByRole('row').filter({ hasText: title }).getByRole('button', { name: 'Edit', exact: true }).click();
    await expect(page).toHaveURL(adminAt(site, `/types/page/edit/${id}`));
    await expect.poll(mode).toBe('post-only');
    await expect(paragraph).toBeEditable();
    await paragraph.fill('The harbor at sunset');
    await expect(page.getByRole('button', { name: 'Save', exact: true })).toBeEnabled();
    await page.getByRole('button', { name: 'Undo', exact: true }).click();
    await expect(paragraph).toBeVisible();
    await page.getByRole('link', { name: 'Go back', exact: true }).click();
    await expect.poll(mode).toBe('template-locked');
});

test('restored native WordPress routes persist settings and published content and keep classic pages reachable in SpacePress Admin', async ({ page, request }) => {
    test.setTimeout(180_000);
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    const headers = { Authorization: `Basic ${Buffer.from(`admin:${harness.users.admin.appPassword}`).toString('base64')}` };
    const title = `Native editor ${Date.now()}`;
    const created = await request.post(`${site}/wp-json/wp/v2/posts`, {
        headers, data: { title, content: '<p>Native WordPress public body</p>', status: 'publish' },
    });
    expect(created.status(), await created.text()).toBe(201);
    const post = await created.json();
    const nativeType = await request.get(`${site}/wp-json/wp/v2/types/post?context=edit`, { headers });
    expect(nativeType.status()).toBe(200);
    const postConfig = await nativeType.json();
    expect(postConfig).toMatchObject({
        default_view: { type: 'table', titleField: 'title' },
        default_layouts: { grid: { mediaField: 'featured_mixed' } },
        quick_edit_form: { layout: { type: 'panel' }, fields: expect.arrayContaining(['title', 'slug']) },
    });
    expect(postConfig.quick_edit_form.fields).not.toContainEqual(expect.objectContaining({ id: 'template' }));
    await login(page, 'admin');
    await page.goto(`${site}/wp-admin/new/types/post/list/all`);
    await expect(page.getByText(title, { exact: true }).first()).toBeVisible();
    await page.screenshot({ path: test.info().outputPath('native-post-list.png') });
    // The dashboard's earlier address, /dashboard, goes to the home route.
    await page.goto(`${site}/wp-admin/new/dashboard`);
    await expect(page).toHaveURL(adminAt(site, `/`));
    await expect(page.getByRole('heading', { name: 'Home', exact: true })).toBeVisible();
    // Home starts with the built-in widgets, so widgets are added from Customize, not the empty-layout button.
    await page.getByRole('button', { name: 'Customize', exact: true }).click();
    await page.getByRole('button', { name: 'Add widget', exact: true }).click();
    await expect(page.getByRole('dialog', { name: 'Add widget' }).getByText('Content Overview', { exact: true }).first()).toBeVisible();
    await page.screenshot({ path: test.info().outputPath('native-dashboard-widgets.png') });
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Cancel', exact: true }).click();
    const widgets = await page.goto(`${site}/wp-admin/new/?embed=1`);
    if (!widgets) throw new Error('Missing widgets response');
    const beforeScripts = await page.evaluate(html => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        return { title: doc.title, shortcuts: doc.querySelectorAll('#spacepress-admin-app .sp-home').length };
    }, await widgets.text());
    expect(beforeScripts).toEqual({ title: 'Widgets', shortcuts: 0 });
    await expect(page.getByRole('heading', { name: 'Widgets', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Customize', exact: true })).toBeVisible();
    await expect(page.locator('.sp-home')).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Events', exact: true })).toHaveAttribute('href', /collections(?:%2F|\/)events/);
    await expect(page.locator('.sp-widget__loading')).toHaveCount(0);
    await page.screenshot({ path: test.info().outputPath('embedded-widgets.png'), animations: 'disabled' });
    await page.goto(`${site}/wp-admin/new/settings/general`);
    const description = `Saved through native settings ${Date.now()}`;
    await page.getByRole('textbox', { name: 'Description', exact: true }).fill(description);
    const savedSettings = page.waitForResponse(response => new URL(response.url()).pathname.endsWith('/wp/v2/settings') && response.request().method() === 'POST');
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    expect((await savedSettings).status()).toBe(200);
    await page.reload();
    await expect(page.getByRole('textbox', { name: 'Description', exact: true })).toHaveValue(description);
    const settings = await request.get(`${site}/wp-json/wp/v2/settings`, { headers });
    expect((await settings.json()).description).toBe(description);
    await page.screenshot({ path: test.info().outputPath('native-settings.png') });

    await page.goto(`${site}/wp-admin/new/users`);
    await expect(page.getByRole('table').getByText('admin@example.test', { exact: true })).toBeVisible();
    await page.goto(`${site}/wp-admin/new/users/add`);
    await expect(page.getByRole('textbox', { name: 'Username', exact: true })).toBeVisible();
    await page.goto(`${site}/wp-admin/new/plugins/list/all`);
    await expect(page.getByRole('row').filter({ hasText: 'SpacePress Admin' })).toBeVisible();
    await page.screenshot({ path: test.info().outputPath('native-plugins.png') });
    await page.goto(`${site}/wp-admin/new/design/themes`);
    await expect(page).toHaveURL(adminAt(site, '/'));
    await expect(page.getByRole('link', { name: 'Themes', exact: true })).toHaveCount(0);
    const home = page.getByRole('navigation', { name: 'SpacePress', exact: true });
    await page.goto(`${site}/wp-admin/new/`);
    await expect(home.getByRole('region', { name: 'Collections' }).getByRole('link', { name: 'Events', exact: true })).toBeVisible();
    await page.locator('.sp-home-header').getByRole('button', { name: 'Create', exact: true }).click();
    const createEvent = page.getByRole('link', { name: 'New Event', exact: true });
    await expect(createEvent).toHaveAttribute('href', /collections(?:%2F|\/)events(?:%2F|\/)-(?:%2F|\/)new/);
    await page.keyboard.press('Escape');
    await expect(createEvent).toBeHidden();
    await expect(home.getByRole('link', { name: 'Styles', exact: true })).toBeInViewport();
    await expect(page.getByRole('link', { name: 'Templates', exact: true })).toHaveCount(0);
    await page.screenshot({ path: test.info().outputPath('admin-home.png') });
    await home.getByRole('link', { name: 'Styles', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Typography', exact: true })).toBeVisible();
    await page.screenshot({ path: test.info().outputPath('native-design.png') });
    await page.goto(`${site}/wp-admin/new/`);
    await home.getByRole('link', { name: 'Navigation', exact: true }).click();
    await expect(page.getByRole('region', { name: 'Editor content', exact: true })).toBeVisible();
    await openInspector(page);
    await expect(page.getByRole('tab', { name: 'Section', exact: true })).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('heading', { name: 'Header · Section', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Go back', exact: true }))
        .toHaveAttribute('href', /design(?:%2F|\/)navigation(?:%2F|\/)list$/);

    await page.goto(`${site}/wp-admin/new/`);
    await home.getByRole('link', { name: title, exact: true }).click();
    await expect(page).toHaveURL(adminAt(site, `/types/post/edit/${post.id}`));
    await expect(page).toHaveTitle(/^Edit Post — /);
    const back = page.getByRole('link', { name: 'Go back', exact: true });
    await expect(back).toBeVisible();
    const canvas = page.frameLocator('iframe[name="editor-canvas"]');
    const paragraph = canvas.locator('[data-type="core/paragraph"]').filter({ hasText: 'Native WordPress public body' });
    await expect(paragraph).toBeVisible();
    await expect(canvas.getByText(/deprecated Classic block/)).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Save', exact: true })).toBeDisabled();
    await paragraph.fill('Native WordPress edited body');
    await canvas.getByRole('textbox', { name: 'Add title', exact: true }).fill(`${title} saved`);
    const save = page.getByRole('button', { name: 'Save', exact: true });
    await expect(save).toBeEnabled();
    await expect(save).toHaveCSS('color', 'rgb(20, 20, 20)');
    await expect(save).toHaveCSS('background-color', 'rgb(30, 254, 87)');
    const editorHeader = page.locator('.editor-header');
    await editorHeader.locator('.editor-document-bar__command').click();
    const commands = page.getByRole('dialog', { name: 'Command palette' });
    await commands.getByRole('combobox').fill('Posts');
    await expect(commands.getByRole('option').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(commands).toBeHidden();
    const titleStyles = () => canvas.getByRole('textbox', { name: 'Add title', exact: true })
        .evaluate(element => getComputedStyle(element).fontFamily);
    const siteFont = await titleStyles();
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(editorHeader).toHaveCSS('background-color', 'rgb(20, 20, 20)');
    await openInspector(page);
    await expect(page.locator('.editor-sidebar')).toHaveCSS('background-color', 'rgb(20, 20, 20)');
    await expect(save).toHaveCSS('color', 'rgb(20, 20, 20)');
    expect(await titleStyles()).toBe(siteFont);
    // Resizing mid-transition aborts the browser's snapshot of the old viewport.
    await page.waitForFunction(() => !('activeViewTransition' in document && document.activeViewTransition));
    for (const width of [320, 360]) {
        await page.setViewportSize({ width, height: 844 });
        await expect(save).toBeInViewport({ ratio: 1 });
        await expect(page.getByRole('link', { name: /^Preview/ })).toBeInViewport({ ratio: 1 });
        const options = page.getByRole('button', { name: 'Options', exact: true });
        await expect(options).toBeInViewport({ ratio: 1 });
        await options.click();
        await expect(page.getByRole('menuitem', { name: 'View Post', exact: true })).toHaveAttribute('href', post.link);
        await options.click();
        await expect(options).toHaveAttribute('aria-expanded', 'false');
    }
    await page.setViewportSize({ width: 390, height: 844 });
    // Trial clicks check that the narrow toolbar doesn't cover adjacent actions.
    await page.getByRole('button', { name: 'Document Overview', exact: true }).click({ trial: true });
    await save.click({ trial: true });
    await back.click();
    await expect(page.getByRole('dialog', { name: 'Save changes before leaving?' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(canvas.getByRole('textbox', { name: 'Add title', exact: true })).toHaveText(`${title} saved`);
    await page.waitForFunction(() => !('activeViewTransition' in document && document.activeViewTransition));
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.emulateMedia({ colorScheme: 'light' });
    await page.getByRole('button', { name: 'View', exact: true }).click();
    await expect(page.getByRole('menuitem', { name: 'Preview in new tab' })).toBeVisible();
    await expect(page.getByText('Show template', { exact: true })).toHaveCount(0);
    const opened = page.context().waitForEvent('page');
    await page.getByRole('menuitem', { name: 'Preview in new tab' }).click();
    const preview = await opened;
    await expect(preview.getByRole('heading', { name: `${title} saved`, exact: true })).toBeVisible();
    const previewUrl = new URL(preview.url());
    expect(previewUrl.origin + previewUrl.pathname).toBe(post.link);
    expect(previewUrl.searchParams.get('preview_id')).toBe(String(post.id));
    expect(previewUrl.searchParams.has('preview_nonce')).toBe(true);
    await preview.close();
    const published = await request.get(post.link);
    expect(published.status()).toBe(200);
    expect(await published.text()).not.toContain(`${title} saved`);
    const savedPost = page.waitForResponse(response => new URL(response.url()).pathname.endsWith(`/wp/v2/posts/${post.id}`) && ['POST', 'PUT'].includes(response.request().method()));
    await page.getByRole('button', { name: /^(Save|Update)$/ }).last().click();
    expect((await savedPost).status()).toBe(200);
    await page.reload();
    await expect(canvas.getByRole('textbox', { name: 'Add title', exact: true })).toHaveText(`${title} saved`);
    await expect(canvas.locator('[data-type="core/paragraph"]')).toHaveText('Native WordPress edited body');
    const publicPage = await request.get(post.link);
    expect(publicPage.status()).toBe(200);
    expect(await publicPage.text()).toContain(`${title} saved`);
    await page.screenshot({ path: test.info().outputPath('native-wordpress-editor.png') });

    // An embedding dashboard supplies the sole back control and opens its own search.
    const host = await page.context().newPage();
    await host.setViewportSize({ width: 390, height: 844 });
    await host.route(`${site}/editor-host`, route => route.fulfill({
        contentType: 'text/html',
        body: `<style>body{margin:0}iframe{width:100%;height:100%;border:0}</style>
            <script>
                window.addEventListener('message', ({source,origin,data}) => {
                    if (source !== window.frames[0] || origin !== location.origin) return;
                    if (data.type === 'spacepress:ready') {
                        source.postMessage({type:'spacepress:shell',compact:true}, origin);
                    }
                    if (data.type === 'spacepress:navigate') document.title = data.action;
                });
            </script>
            <iframe src="${site}/wp-admin/admin.php?page=spacepress-admin&amp;p=/types/post/edit/${post.id}&amp;embed=1"></iframe>`,
    }));
    await host.goto(`${site}/editor-host`);
    const embedded = host.frameLocator('iframe');
    const navigation = embedded.getByRole('navigation', { name: 'Dashboard', exact: true });
    const options = embedded.getByRole('button', { name: 'Options', exact: true });
    await options.click();
    const publishedLink = embedded.getByRole('menuitem', { name: 'View Post', exact: true });
    await expect(publishedLink).toHaveAttribute('href', post.link);
    await expect(publishedLink).toHaveAttribute('target', '_blank');
    await embedded.getByRole('menuitem', { name: 'Search', exact: true }).click();
    await expect(host).toHaveTitle('palette');
    await expect(embedded.getByRole('link', { name: 'Go back' })).toHaveCount(0);
    for (const width of [430, 390, 375, 360, 320]) {
        await host.setViewportSize({ width, height: 844 });
        await expect(options).toBeInViewport({ ratio: 1 });
        await expect(embedded.getByRole('link', { name: /^Preview/ })).toBeInViewport({ ratio: 1 });
        await expect(navigation.getByRole('button', { name: 'Go back' })).toBeInViewport({ ratio: 1 });
        await expect(embedded.getByRole('button', { name: 'Save', exact: true })).toBeInViewport({ ratio: 1 });
    }
    await navigation.getByRole('button', { name: 'Go back' }).click();
    await expect(host).toHaveTitle('admin');
    await host.close();

    // A saved WordPress template URL still works without a menu entry.
    await page.goto(`${site}/wp-admin/new/types/wp_template`);
    await page.getByRole('link', { name: 'Single Posts', exact: true }).click();
    await page.reload();
    const credit = canvas.getByText('Written by', { exact: true });
    await credit.click();
    await credit.fill('Written for this test by');
    const saveTemplate = page.getByRole('button', { name: 'Save', exact: true });
    await expect(saveTemplate).toBeEnabled();
    await page.getByRole('button', { name: 'Undo', exact: true }).click();
    await expect(credit).toBeVisible();

    // Classic Settings pages SpacePress Admin has no screen for are in its sidebar, framed at /classic/<slug>.
    await page.goto(`${site}/wp-admin/new/`);
    const sidebar = page.locator('.spacepress-admin-sidebar__content');
    await expect(sidebar.getByRole('link', { name: 'Classic admin', exact: true })).toHaveCount(0);
    await sidebar.getByRole('link', { name: 'Settings', exact: true }).click();
    await sidebar.getByRole('link', { name: 'Permalinks', exact: true }).click();
    await expect(page).toHaveURL(adminAt(site, `/classic/options-permalink.php`));
    await expect(page.frameLocator('iframe[title="Classic admin page"]').locator('#permalink_structure')).toBeVisible();
    await page.goto(`${site}/wp-admin/options-general.php`);
    await expect(page).toHaveURL(adminAt(site, `/classic/options-general.php`));
    await expect(page.frameLocator('iframe[title="Classic admin page"]').locator('#blogdescription')).toHaveValue(description);
    await page.screenshot({ path: test.info().outputPath('native-classic-admin.png') });

    const subscriber = { Authorization: `Basic ${Buffer.from(`subscriber:${harness.users.subscriber.appPassword}`).toString('base64')}` };
    const denied = await request.post(`${site}/wp-json/wp/v2/settings`, { headers: subscriber, data: { description: 'Unauthorized' } });
    expect(denied.status()).toBe(403);
    const afterDenial = await request.get(`${site}/wp-json/wp/v2/settings`, { headers });
    expect((await afterDenial.json()).description).toBe(description);
    expect(errors).toEqual([]);
});
}
