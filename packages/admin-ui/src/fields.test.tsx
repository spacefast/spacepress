import { lazy } from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { SpacepressAdminClient, type AdminRequest } from "./client.js";
import { CollectionList } from "./components/CollectionList.js";
import { NewDocumentView } from "./components/CollectionScreens.js";
import { AdminClientProvider } from "./components/context.js";
import { DocumentForm } from "./components/DocumentForm.js";
import { fromEditor, isEditable, toEditor } from "./components/richText.js";
import { choiceLabel, columns, parseDescribedSchema, type Row } from "./model.js";

// jsdom draws nothing, so it has no boxes for the editor to scroll to.
Range.prototype.getClientRects ??= () => [] as unknown as DOMRectList;
Range.prototype.getBoundingClientRect ??= () => new DOMRect();

const RichText = lazy(() => import("./components/RichTextField.js"));

const MOODS = [
  { id: 3, name: "Quiet" },
  { id: 7, name: "Loud &amp; lively" },
  { id: 9, name: "Romantic" },
];
const MEDIA = [1, 2, 3].map((id) => ({
  id,
  media_type: "image",
  title: { rendered: `Photo ${id}` },
  source_url: `https://example.com/${id}.jpg`,
}));

function site() {
  const requests: AdminRequest[] = [];
  let upload = Promise.resolve();
  const client = new SpacepressAdminClient({
    role: "admin",
    initialSchema: {
      globals: {},
      kinds: {
        moods: {
          type: "taxonomy",
          primaryKey: "id",
          // As SpacePress describes a taxonomy.
          title: null,
          access: {},
          columns: { id: { type: "integer" }, name: { type: "text" } },
        },
      },
    },
    transport: {
      async request(req) {
        requests.push(req);
        const [path, search] = req.path.split("?");
        const query = new URLSearchParams(search);
        const ok = (body: unknown) => ({ status: 200, headers: {}, body });
        if (path === "/spacepress/v1/moods") {
          const where = JSON.parse(query.get("where") ?? "{}");
          return ok({ data: where.id ? MOODS.filter(({ id }) => where.id.in.includes(id)) : MOODS });
        }
        if (path === "/wp/v2/media" && req.method === "POST") {
          await upload;
          return ok({ ...MEDIA[2], id: 30 });
        }
        if (path === "/wp/v2/media") {
          const include = query.get("include")?.split(",").map(Number);
          return ok(MEDIA.filter(({ id }) => !include || include.includes(id)));
        }
        throw new Error("Unexpected route " + req.path);
      },
    },
  });
  /** Uploads wait until the returned function is called. */
  const holdUpload = () => {
    let release = () => {};
    upload = new Promise((resolve) => { release = resolve; });
    return () => release();
  };
  return { client, requests, holdUpload };
}

/** An edit form over `initial`, and what each save sent. */
function edit(fields: Record<string, unknown>, initial: Row, editing = true) {
  const { client, requests, holdUpload } = site();
  const saved: Row[] = [];
  render(
    <AdminClientProvider client={client} richText={RichText}>
      <DocumentForm
        fields={columns(fields)}
        initial={initial}
        editing={editing}
        disabled={false}
        submit={async (changes) => { saved.push(changes); }}
      />
    </AdminClientProvider>,
  );
  const save = () => userEvent.click(screen.getByRole("button", { name: "Save changes" }));
  return { saved, save, requests, holdUpload };
}

const moodIds = { type: "refList", references: { collection: "moods", column: "id" } };

test("several linked records show their names and save as a list of ids", async () => {
  const { saved, save } = edit({ moodIds }, { moodIds: [3, 7] });
  const list = await screen.findByRole("list", { name: "Moods" });
  await within(list).findByText("Quiet");
  within(list).getByText("Loud & lively");
  await userEvent.click(screen.getByRole("button", { name: "Remove Quiet" }));
  await userEvent.click(screen.getByRole("combobox", { name: "Add moods" }));
  // One that is already linked is not offered again.
  await screen.findByRole("option", { name: "Romantic" });
  expect(screen.queryByRole("option", { name: "Loud & lively" })).toBeNull();
  await userEvent.click(screen.getByRole("option", { name: "Romantic" }));
  await save();
  await waitFor(() => expect(saved).toEqual([{ moodIds: [7, 9] }]));
});

test("a linked record that can't be read stays, under its id", async () => {
  const { saved, save, requests } = edit({ moodIds, title: { type: "text" } }, { moodIds: [404], title: "" });
  await screen.findByText("#404");
  const lookups = () => requests.filter(({ path }) => decodeURIComponent(path).includes("404")).length;
  await waitFor(() => expect(lookups()).toBe(1));
  await userEvent.type(screen.getByRole("textbox", { name: "Title" }), "A");
  await save();
  await waitFor(() => expect(saved).toEqual([{ title: "A" }]));
  expect(lookups()).toBe(1);
});

test("one linked record shows its name even when it isn't among the first results", async () => {
  const { client } = site();
  const list = client.searchRecords.bind(client);
  client.searchRecords = async (...args) => (await list(...args)).slice(0, 1);
  render(
    <AdminClientProvider client={client}>
      <DocumentForm
        fields={columns({ moodId: { type: "integer", references: moodIds.references } })}
        initial={{ moodId: 9 }}
        editing
        disabled={false}
        submit={async () => undefined}
      />
    </AdminClientProvider>,
  );
  await waitFor(() => expect(screen.getByRole("combobox", { name: "Mood" })).toHaveValue("Romantic"));
});

test("pictures show a preview, can be reordered, and an upload joins the list", async () => {
  const { saved, save, requests } = edit(
    { photos: { type: "mediaList", accept: "image" } },
    { photos: [1, 2] },
  );
  const list = await screen.findByRole("list", { name: "Photos" });
  await within(list).findByText("Photo 1");
  expect([...list.querySelectorAll("img")].map(({ src }) => src)).toEqual([
    "https://example.com/1.jpg",
    "https://example.com/2.jpg",
  ]);
  await userEvent.click(screen.getByRole("button", { name: "Move Photo 2 up" }));
  const input = document.querySelector<HTMLInputElement>('input[type="file"]')!;
  expect(input.accept).toBe("image/*");
  await userEvent.upload(input, new File(["x"], "new.png", { type: "image/png" }));
  await within(list).findByText("Photo 3");
  await save();
  await waitFor(() => expect(saved).toEqual([{ photos: [2, 1, 30] }]));
  const upload = requests.find(({ method }) => method === "POST");
  expect(upload?.formData?.get("file")).toBeInstanceOf(File);
});

test("a category is found by the name shown, which WordPress stores escaped", async () => {
  const { client, requests } = site();
  await client.searchRecords({ collection: "moods", column: "id" }, "Loud & l");
  const { searchParams } = new URL(requests.at(-1)!.path, "https://example.com");
  expect(JSON.parse(searchParams.get("where")!)).toEqual({
    name: { OR: [{ ilike: "%Loud & l%" }, { ilike: "%Loud &amp; l%" }] },
  });
});

test("titles and category names are read as written; a table's text is left alone", async () => {
  const stored = "Salt &amp; sea &lt;b&gt;";
  const columns = { id: { type: "integer" }, name: { type: "text" } };
  const kind = (type: string) => ({ type, primaryKey: "id", title: type === "taxonomy" ? null : "name", access: {}, columns });
  const client = new SpacepressAdminClient({
    role: "admin",
    initialSchema: { globals: {}, kinds: { posts: kind("post"), tags: kind("taxonomy"), codes: kind("table") } },
    transport: {
      request: async ({ path }) => {
        const row = { id: 1, name: stored };
        return { status: 200, headers: {}, body: { data: path.includes("?") ? [row] : row } };
      },
    },
  });
  // The form saves what it shows, so an escaped tag stays escaped.
  const shownAs = "Salt & sea &lt;b&gt;";
  for (const [name, shown] of [["posts", shownAs], ["tags", shownAs], ["codes", stored]]) {
    const c = await client.collectionSpec(name!);
    const { rows } = await client.list(c, { page: 1, perPage: 20 });
    const { row } = await client.read(c, "1");
    expect([name, rows[0]?.name, row.name]).toEqual([name, shown, shown]);
  }
});

test("a title WordPress's own route returned is decoded once", async () => {
  const client = new SpacepressAdminClient({
    role: "admin",
    native: { notes: { path: "/wp/v2/sp_notes", postType: "sp_notes", terms: {} } },
    initialSchema: {
      globals: {},
      kinds: {
        notes: { type: "post", primaryKey: "id", title: "title", access: {}, columns: { id: { type: "integer" }, title: { type: "text" } } },
      },
    },
    transport: {
      request: async () => ({ status: 200, headers: {}, body: [{ id: 1, title: { rendered: "Write &amp;amp;" } }] }),
    },
  });
  expect(await client.searchRecords({ collection: "notes", column: "id" }, "")).toEqual([
    { value: "1", label: "Write &amp;" },
  ]);
});

test("one picture is replaced and cleared as a single id", async () => {
  const { saved, save } = edit({ cover: { type: "media" } }, { cover: 1 });
  await screen.findByText("Photo 1");
  await userEvent.click(screen.getByRole("combobox", { name: "Choose an existing file" }));
  await userEvent.click(await screen.findByRole("option", { name: "Photo 2" }));
  await save();
  await waitFor(() => expect(saved).toEqual([{ cover: 2 }]));
  await userEvent.click(await screen.findByRole("button", { name: "Remove Photo 2" }));
  await save();
  await waitFor(() => expect(saved[1]).toEqual({ cover: null }));
});

test("one picture can't be changed while another uploads", async () => {
  const { saved, save, holdUpload } = edit({ cover: { type: "media" } }, { cover: 1 });
  const release = holdUpload();
  const remove = await screen.findByRole("button", { name: "Remove Photo 1" });
  await userEvent.upload(document.querySelector<HTMLInputElement>('input[type="file"]')!, new File(["x"], "new.png"));
  await screen.findByRole("button", { name: "Uploading…" });
  expect(remove).toHaveAttribute("aria-disabled", "true");
  expect(screen.getByRole("combobox", { name: "Choose an existing file" })).toBeDisabled();
  release();
  await userEvent.click(await screen.findByRole("button", { name: "Remove Photo 3" }));
  await save();
  await waitFor(() => expect(saved).toEqual([{ cover: null }]));
});

test("a missing required link or picture is left to the server, which may fill it", async () => {
  const { saved, save } = edit(
    {
      name: { type: "text" },
      cover: { type: "media", notNull: true },
      owner: { type: "integer", references: { collection: "moods", column: "id" }, notNull: true },
      moodIds: { ...moodIds, notNull: true },
    },
    {},
    false,
  );
  fireEvent.change(screen.getByRole("textbox", { name: "Name" }), { target: { value: "Trip" } });
  await save();
  await waitFor(() => expect(saved).toEqual([{ name: "Trip" }]));
});

test("a required time is shown in local time, and is asked for only on saving", async () => {
  const utc = "2026-07-12T18:00:00Z";
  const local = new Date(utc).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  const startsAt = { type: "timestamp", notNull: true };
  const { unmount } = render(
    <AdminClientProvider client={site().client}>
      <DocumentForm fields={columns({ startsAt })} initial={{ startsAt: utc }} editing disabled={false} submit={async () => undefined} />
    </AdminClientProvider>,
  );
  expect(screen.getByRole("button", { name: /Starts At/ })).toHaveTextContent(local);
  unmount();

  const { saved, save } = edit({ startsAt }, {}, false);
  expect(screen.queryByText("Required.")).toBeNull();
  await save();
  await screen.findByText("Required.");
  expect(saved).toEqual([]);
});

test("limits are checked beside the field, for what is being saved", async () => {
  const { saved, save } = edit(
    {
      rating: { type: "integer", rules: { min: 1, max: 5 } },
      code: { type: "text", rules: { min: 3 }, ui: { placeholder: "ABC" } },
      old: { type: "text", rules: { max: 2 } },
    },
    { rating: 3, code: "ABC", old: "from before the limit" },
  );
  const button = screen.getByRole("button", { name: "Save changes" });
  const rating = screen.getByRole("spinbutton", { name: "Rating" });
  fireEvent.change(rating, { target: { value: "9" } });
  screen.getByText("Enter 5 or less.");
  expect(rating).toHaveAttribute("aria-invalid", "true");
  expect(button).toBeDisabled();
  fireEvent.change(rating, { target: { value: "5" } });
  const code = screen.getByRole("textbox", { name: "Code" });
  expect(code).toHaveAttribute("placeholder", "ABC");
  // Two characters, as the server counts them.
  fireEvent.change(code, { target: { value: "🙂🙂" } });
  screen.getByText("Use at least 3 characters.");
  // An optional field with a limit can still be emptied.
  fireEvent.change(code, { target: { value: "" } });
  await save();
  await waitFor(() => expect(saved).toEqual([{ rating: 5, code: null }]));
});

test("text that may be empty is saved as empty, not as missing", async () => {
  const { save, saved } = edit(
    { note: { type: "text", notNull: true, default: { value: "Hi" }, rules: { min: 0, max: 9 } } },
    { note: "Hello" },
  );
  fireEvent.change(screen.getByRole("textbox", { name: "Note" }), { target: { value: "" } });
  await save();
  await waitFor(() => expect(saved).toEqual([{ note: "" }]));
});

test("limits reach fields inside a list", async () => {
  const { save, saved } = edit(
    { items: { type: "repeater", fields: { amount: { type: "integer", rules: { min: 1 } } } } },
    { items: [{ amount: 2 }] },
  );
  fireEvent.change(screen.getByRole("spinbutton", { name: "Amount" }), { target: { value: "0" } });
  screen.getByText("Enter 1 or more.");
  expect(screen.getByRole("button", { name: "Save changes" })).toBeDisabled();
  fireEvent.change(screen.getByRole("spinbutton", { name: "Amount" }), { target: { value: "1" } });
  await save();
  await waitFor(() => expect(saved).toEqual([{ items: [{ amount: 1 }] }]));
});

test("a limit inside a read-only field doesn't stop someone from saving beside it", async () => {
  const note = { type: "text", rules: { max: 2 } };
  const { save, saved } = edit(
    {
      settings: {
        type: "group",
        fields: { name: { type: "text" }, locked: { type: "group", access: { update: false }, fields: { note } } },
      },
    },
    { settings: { name: "Old", locked: { note: "from before the limit" } } },
  );
  expect(screen.getByRole("textbox", { name: "Note" })).toBeDisabled();
  fireEvent.change(screen.getByRole("textbox", { name: "Name" }), { target: { value: "New" } });
  await save();
  await waitFor(() =>
    expect(saved).toEqual([{ settings: { name: "New", locked: { note: "from before the limit" } } }]),
  );
});

test("sections are added by layout and moved with what they hold", async () => {
  const { saved, save } = edit(
    {
      sections: {
        type: "blocks",
        layouts: { hero: { heading: { type: "text" } }, call_out: { note: { type: "text" } } },
      },
    },
    { sections: [{ layout: "hero", heading: "Welcome" }] },
  );
  await userEvent.click(screen.getByRole("button", { name: "Add Call out" }));
  await userEvent.type(screen.getByRole("textbox", { name: "Note" }), "Hi");
  expect(screen.getByRole("button", { name: "Move Sections 1 up" })).toHaveAttribute("aria-disabled", "true");
  await userEvent.click(screen.getByRole("button", { name: "Move Sections 2 up" }));
  await save();
  await waitFor(() =>
    expect(saved).toEqual([
      { sections: [{ layout: "call_out", note: "Hi" }, { layout: "hero", heading: "Welcome" }] },
    ]),
  );
});

test("choices read as words, unless they were written for people", () => {
  expect(["in_progress", "sold-out", "inProgress", "small"].map(choiceLabel)).toEqual([
    "In progress", "Sold out", "In Progress", "Small",
  ]);
  for (const name of ["iPhone", "16-9", "USD", "Extra large", "a4"]) expect(choiceLabel(name)).toBe(name);
});

test("a calendar day is the same day in every time zone", async () => {
  const schema = parseDescribedSchema({
    globals: {},
    kinds: {
      trips: { type: "table", primaryKey: "id", title: "id", access: {}, columns: { id: { type: "integer" }, day: { type: "date" } } },
    },
  });
  const client = new SpacepressAdminClient({
    role: "admin",
    transport: { request: async () => ({ status: 200, headers: {}, body: { data: [{ id: 1, day: "2026-12-06" }, { id: 2, day: "0099-06-15" }] } }) },
  });
  render(
    <AdminClientProvider client={client}>
      <CollectionList collection={schema.collections.trips!} query={{}} onQueryChange={() => {}} onCreate={() => {}} onEdit={() => {}} />
    </AdminClientProvider>,
  );
  await screen.findByText(new Date(2026, 11, 6).toLocaleDateString(undefined, { dateStyle: "medium" }));
  screen.getByText("Jun 15, 99");
});

test("a new record whose links failed to save says so, and saving again finishes it", async () => {
  const writes: Array<[string | undefined, string]> = [];
  const created: Row[] = [];
  let reachable = false;
  const schema = parseDescribedSchema({
    globals: {},
    kinds: {
      trips: {
        type: "post",
        primaryKey: "id",
        title: "title",
        access: { create: "admin", update: "admin" },
        columns: {
          id: { type: "integer", autoIncrement: true },
          title: { type: "text" },
          moodIds: { ...moodIds, default: { value: [3] } },
        },
      },
    },
  });
  const client = new SpacepressAdminClient({
    role: "admin",
    native: { trips: { path: "/wp/v2/sp_trips" } },
    transport: {
      // An older SpacePress: WordPress's route answers without saving the links.
      async request({ method, path }) {
        if (!method || method === "GET") return { status: 200, headers: {}, body: { data: [] } };
        writes.push([method, path]);
        if (path.startsWith("/wp/v2/")) {
          return { status: 200, headers: {}, body: { id: 8, title: { raw: "Trip" }, meta: { moodIds: [] } } };
        }
        if (!reachable) throw new Error("Failed to fetch");
        return { status: 200, headers: {}, body: { data: { id: 8, moodIds: [3] } } };
      },
    },
  });
  render(
    <AdminClientProvider client={client}>
      <NewDocumentView collection={schema.collections.trips!} onCreated={(row) => { created.push(row); }} />
    </AdminClientProvider>,
  );
  await userEvent.type(screen.getByRole("textbox", { name: "Title" }), "Trip");
  const save = screen.getByRole("button", { name: /^Create/ });
  await userEvent.click(save);
  await screen.findByText(/linked records weren’t saved/);
  expect(created).toEqual([]);
  reachable = true;
  await userEvent.click(save);
  await waitFor(() => expect(created).toMatchObject([{ id: 8, moodIds: [3] }]));
  expect(writes).toEqual([
    ["POST", "/wp/v2/sp_trips"],
    ["PATCH", "/spacepress/v1/trips/8"],
    ["POST", "/wp/v2/sp_trips/8"],
    ["PATCH", "/spacepress/v1/trips/8"],
  ]);
});

describe("rich text", () => {
  test("only text the editor can give back unchanged is edited visually", () => {
    for (const html of [
      "",
      "Plain words",
      "<p>One <strong>two</strong> <em>three</em></p>\n\n<h2>Four</h2>",
      "<p>One <b>two</b><br>three</p>",
      '<ul><li>One</li><li>Two<ul><li>Deep</li></ul></li></ul><ol start="3"><li>Three</li></ol>',
      "<p><strong>One</strong> <em>two</em></p>",
      '<blockquote><p>Said</p></blockquote><p><a href="https://example.com">Site</a></p>',
      '<p><a href="https://example.com" target="_blank">New tab</a></p>',
    ]) expect([html, isEditable(html)]).toEqual([html, true]);
    for (const html of [
      '<!-- wp:paragraph {"align":"center"} --><p class="has-text-align-center">Block</p><!-- /wp:paragraph -->',
      "<!-- wp:paragraph --><p>Block</p><!-- /wp:paragraph --><p>Not a block</p>",
      '<!-- wp:code {"language":"php"} --><pre class="wp-block-code"><code>echo 1;</code></pre><!-- /wp:code -->',
      "<!-- wp:acme/callout --><p>Block</p><!-- /wp:acme/callout -->",
      '<!-- wp:spacer {"height":"50px"} /-->\n<p>Block</p>',
      "<style>p{color:red}</style><p>Styled</p>",
      // The editor would join these two words.
      "<p><strong>One</strong>\n<em>two</em></p>",
      '<p class="lead">Styled</p>',
      "<ul><li><p>Spaced</p></li></ul>",
      '<p><img src="https://example.com/a.jpg" alt=""></p>',
      "<table><tbody><tr><td>Cell</td></tr></tbody></table>",
      "<p>Before</p><iframe src=\"https://example.com\"></iframe>",
    ]) expect([html, isEditable(html)]).toEqual([html, false]);
  });

  const BLOCKS = [
    "<!-- wp:paragraph -->\n<p>Need <b>6</b> panels.</p>\n<!-- /wp:paragraph -->\n\n",
    '<!-- wp:heading {"level":3} -->\n<h3 class="wp-block-heading" id="one-two">One two</h3>\n<!-- /wp:heading -->',
    // As synced from Markdown, then as the WordPress editor saves it.
    '<!-- wp:list {"ordered":false} -->\n<ul class="wp-block-list"><!-- wp:list-item -->\n<li>One</li>\n<!-- /wp:list-item -->\n\n</ul>\n<!-- /wp:list -->\n\n',
    '<!-- wp:list {"ordered":true,"start":3} -->\n<ol start="3" class="wp-block-list"><!-- wp:list-item -->\n<li>One<!-- wp:list -->\n<ul class="wp-block-list"><!-- wp:list-item -->\n<li>Deep</li>\n<!-- /wp:list-item --></ul>\n<!-- /wp:list --></li>\n<!-- /wp:list-item --></ol>\n<!-- /wp:list -->',
    '<!-- wp:quote -->\n<blockquote class="wp-block-quote"><!-- wp:paragraph -->\n<p>Said</p>\n<!-- /wp:paragraph --></blockquote>\n<!-- /wp:quote -->\n\n<!-- wp:separator -->\n<hr class="wp-block-separator has-alpha-channel-opacity"/>\n<!-- /wp:separator -->',
  ];
  test("text stored as simple WordPress blocks is edited visually", () => {
    for (const html of BLOCKS) expect([html, isEditable(html)]).toEqual([html, true]);
  });

  test("editing blocks keeps them blocks, and opening them changes nothing", async () => {
    const { saved, save } = edit(
      { body: { type: "richText" } },
      { body: "<!-- wp:paragraph -->\n<p>Hello</p>\n<!-- /wp:paragraph -->\n\n" },
    );
    expect(await screen.findByRole("textbox", { name: "Body" })).toHaveTextContent(/^Hello$/);
    expect(screen.getByRole("button", { name: "Save changes" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Bulleted list" }));
    await save();
    await waitFor(() =>
      expect(saved).toEqual([
        {
          body: '<!-- wp:list -->\n<ul class="wp-block-list"><!-- wp:list-item -->\n<li>Hello</li>\n<!-- /wp:list-item --></ul>\n<!-- /wp:list -->',
        },
      ]),
    );
  });

  test("cleared blocks stay blocks after a look at the HTML", async () => {
    const { saved, save } = edit(
      { body: { type: "richText" } },
      { body: "<!-- wp:paragraph -->\n<p>Hello</p>\n<!-- /wp:paragraph -->" },
    );
    const box = await screen.findByRole("textbox", { name: "Body" });
    box.innerHTML = "<p></p>";
    await userEvent.click(await screen.findByRole("button", { name: "Edit as HTML" }));
    await waitFor(() => expect(screen.getByRole("textbox", { name: "Body" })).toHaveValue(""));
    await userEvent.click(screen.getByRole("button", { name: "Back to the editor" }));
    await userEvent.click(await screen.findByRole("button", { name: "Link" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Link address" }), { target: { value: "/new" } });
    await userEvent.click(screen.getByRole("button", { name: "Apply" }));
    await save();
    await waitFor(() =>
      expect(saved).toEqual([
        { body: '<!-- wp:paragraph -->\n<p><a href="/new">/new</a></p>\n<!-- /wp:paragraph -->' },
      ]),
    );
  });

  test("plain text keeps its paragraphs, and list items no extra wrapper", () => {
    expect(toEditor("One\ntwo\n\nThree")).toBe("<p>One<br>two</p><p>Three</p>");
    expect(fromEditor("<ul><li><p>One</p></li></ul>")).toBe("<ul><li>One</li></ul>");
    expect(fromEditor("<p></p>")).toBe("");
  });

  test("opening a form changes nothing; formatting is saved as HTML", async () => {
    const { saved, save } = edit({ body: { type: "richText" } }, { body: "<p>Hello</p>" });
    const box = await screen.findByRole("textbox", { name: "Body" });
    expect(box).toHaveTextContent("Hello");
    expect(screen.getByRole("button", { name: "Save changes" })).toBeDisabled();
    await userEvent.click(screen.getByRole("button", { name: "Heading 2" }));
    await save();
    await waitFor(() => expect(saved).toEqual([{ body: "<h2>Hello</h2>" }]));
  });

  test("a link beside this page stays one, and a bare host gets https", async () => {
    const { saved, save } = edit({ body: { type: "richText" } }, { body: '<p><a href="../guide">Guide</a></p>' });
    const set = async (address?: string) => {
      await userEvent.click(await screen.findByRole("button", { name: "Link" }));
      const box = screen.getByRole("textbox", { name: "Link address" });
      if (address) fireEvent.change(box, { target: { value: address } });
      await userEvent.click(screen.getByRole("button", { name: "Apply" }));
    };
    await set("./guide");
    await save();
    await waitFor(() => expect(saved).toEqual([{ body: '<p><a href="./guide">Guide</a></p>' }]));
    await set("example.com");
    await save();
    await waitFor(() => expect(saved[1]).toEqual({ body: '<p><a href="https://example.com">Guide</a></p>' }));
  });

  test("text the editor can't hold is left as HTML", async () => {
    const body = '<p class="lead">Hello</p>';
    edit({ body: { type: "richText" } }, { body });
    expect(await screen.findByDisplayValue(body)).toBeVisible();
    screen.getByText(/edited as HTML/);
  });

  test("an editor that fails to load leaves the text as HTML and the form usable", async () => {
    const log = jest.spyOn(console, "error").mockImplementation(() => {});
    const { client } = site();
    const Broken = lazy(() => Promise.reject(new Error("Failed to fetch")));
    render(
      <AdminClientProvider client={client} richText={Broken}>
        <DocumentForm
          fields={columns({ name: { type: "text" }, body: { type: "richText" } })}
          initial={{ name: "Trip", body: "<p>Hello</p>" }}
          editing
          disabled={false}
          submit={async () => {}}
        />
      </AdminClientProvider>,
    );
    expect(await screen.findByDisplayValue("<p>Hello</p>")).toBeEnabled();
    expect(screen.getByDisplayValue("Trip")).toBeEnabled();
    log.mockRestore();
  });

  test("required text is asked for on saving", async () => {
    const { saved, save } = edit({ body: { type: "richText", notNull: true } }, {}, false);
    await screen.findByRole("textbox", { name: "Body" });
    await save();
    await screen.findByText("Required.");
    expect(saved).toEqual([]);
  });
});
