import {
  AdminApiError,
  SpacepressAdminClient,
  createApiFetchTransport,
  createRestProxyTransport,
  type RestProxyCaller,
  formatErrorMessage,
  type AdminRequest,
  type AdminResponse,
} from "./client.js";
import { collectionListOptions } from "./components/CollectionList.js";
import { columns, type Collection } from "./model.js";

function mockTransport(handler: (req: AdminRequest) => Promise<AdminResponse> | AdminResponse) {
  const calls: AdminRequest[] = [];
  return {
    calls,
    transport: {
      request: async (req: AdminRequest) => {
        calls.push(req);
        return handler(req);
      },
    },
  };
}

describe("@spacepress/admin-ui client & transports", () => {
  test("createRestProxyTransport forwards JSON requests and sends a file with its name and type", async () => {
    const forwarded: Array<Parameters<RestProxyCaller>[0]> = [];
    const transport = createRestProxyTransport(async (input) => {
      forwarded.push(input);
      return { status: 200, headers: {}, body: { data: { ok: true } } };
    });

    const res = await transport.request({
      method: "PATCH",
      path: "/spacepress/v1/notes/7",
      body: { title: "Updated" },
    });
    expect(res.status).toBe(200);
    expect(forwarded).toEqual([
      { method: "PATCH", path: "/spacepress/v1/notes/7", body: { title: "Updated" } },
    ]);

    // Longer than one conversion chunk, with every byte value.
    const bytes = Uint8Array.from({ length: 70_000 }, (_, i) => i % 256);
    const file = new File([bytes], "photo/1.png", { type: "image/png" });
    file.arrayBuffer ??= async () => bytes.buffer;
    const formData = new FormData();
    formData.append("file", file);
    await transport.request({ method: "POST", path: "/wp/v2/media", formData });
    const { upload, ...request } = forwarded[1]!;
    expect(request).toEqual({ method: "POST", path: "/wp/v2/media" });
    expect(upload).toMatchObject({ filename: "photo-1.png", contentType: "image/png" });
    expect(Buffer.from(upload!.base64, "base64").equals(Buffer.from(bytes))).toBe(true);

    const large = new FormData();
    const video = new File(["x"], "video.mp4");
    Object.defineProperty(video, "size", { value: 16 * 1024 * 1024 + 1 });
    large.append("file", video);
    await expect(
      transport.request({ method: "POST", path: "/wp/v2/media", formData: large }),
    ).rejects.toThrow(/up to 16 MB/);
    expect(forwarded).toHaveLength(2);
  });

  test("createApiFetchTransport routes prefixes, preserves apiFetch parse default, and only uses parse:false when needsHeaders is set", async () => {
    class MockResponse {
      readonly status: number;
      readonly statusText = "OK";
      readonly headers: Map<string, string>;
      private readonly payload: unknown;
      constructor(payload: unknown, init: { status: number; headers: Record<string, string> }) {
        this.status = init.status;
        this.headers = new Map(
          Object.entries(init.headers).map(([k, v]) => [k.toLowerCase(), v]),
        );
        this.payload = payload;
      }
      async json() {
        return this.payload;
      }
    }
    const prevResponse = globalThis.Response;
    (globalThis as unknown as { Response: unknown }).Response = MockResponse;
    try {
      const calls: Array<Record<string, unknown>> = [];
      const apiFetch = async (opts: Record<string, unknown>) => {
        calls.push(opts);
        if (opts.path === "/wp/v2/forbidden") {
          throw { code: "rest_forbidden", message: "Nope", data: { status: 403 } };
        }
        if (opts.parse === false) {
          return new MockResponse([{ id: 1 }], {
            status: 200,
            headers: { "Content-Type": "application/json", "X-WP-Total": "42" },
          });
        }
        return { ok: true };
      };

      const transport = createApiFetchTransport(apiFetch, {
        apiBaseUrl: "https://example.test/wp-json/spacepress/v1/",
      });

      const r1 = await transport.request({ path: "/spacepress/v1/notes?limit=5", method: "GET" });
      expect(r1).toEqual({ status: 200, headers: {}, body: { ok: true } });
      expect(calls[0]).toMatchObject({
        url: "https://example.test/wp-json/spacepress/v1/notes?limit=5",
      });
      expect("path" in calls[0]).toBe(false);
      expect("parse" in calls[0]).toBe(false);

      const r2 = await transport.request({
        path: "/wp/v2/sp_posts/3",
        method: "POST",
        body: { title: "Hi" },
      });
      expect(r2.status).toBe(200);
      expect(calls[1]).toMatchObject({
        path: "/wp/v2/sp_posts/3",
        method: "POST",
        data: { title: "Hi" },
      });
      expect("parse" in calls[1]).toBe(false);

      const rHeaders = await transport.request({
        path: "/wp/v2/sp_posts?per_page=10",
        needsHeaders: true,
      });
      expect(calls[2]).toMatchObject({
        path: "/wp/v2/sp_posts?per_page=10",
        parse: false,
      });
      expect(rHeaders.status).toBe(200);
      expect(rHeaders.headers["x-wp-total"]).toBe("42");
      expect(rHeaders.body).toEqual([{ id: 1 }]);

      const r3 = await transport.request({ path: "/wp/v2/forbidden" });
      expect(r3.status).toBe(403);
      expect(r3.body).toEqual({ code: "rest_forbidden", message: "Nope", data: { status: 403 } });
    } finally {
      (globalThis as unknown as { Response: unknown }).Response = prevResponse;
    }
  });

  test("schema caching, initialSchema, resolveRole, and error formatting", async () => {
    const { calls, transport } = mockTransport((req) => {
      if (req.path === "/spacepress/v1") {
        return {
          status: 200,
          headers: {},
          body: {
            data: {
              kinds: {
                notes: {
                  type: "table",
                  label: "Notes",
                  columns: { id: { type: "integer", autoIncrement: true }, title: { type: "text" } },
                  access: { read: "anyone" },
                },
              },
              globals: {},
            },
          },
        };
      }
      if (req.path === "/spacepress/v1/me") {
        return { status: 200, headers: {}, body: { data: { role: "editor" } } };
      }
      return { status: 404, headers: {}, body: { detail: "Missing", pointer: "/title" } };
    });

    const preloaded = new SpacepressAdminClient({
      transport,
      initialSchema: {
        kinds: {
          cached: {
            type: "table",
            label: "Cached",
            columns: { id: { type: "integer" } },
            access: {},
          },
        },
        globals: {},
      },
    });
    expect(Object.keys((await preloaded.schema()).collections)).toEqual(["cached"]);
    expect(calls).toHaveLength(0);

    preloaded.resetSchemaCache();
    expect(Object.keys((await preloaded.schema()).collections)).toEqual(["notes"]);
    expect(Object.keys((await preloaded.schema()).collections)).toEqual(["notes"]);
    expect(calls).toHaveLength(1);

    preloaded.clearSchemaCache();
    expect(Object.keys((await preloaded.schema()).collections)).toEqual(["notes"]);
    expect(calls).toHaveLength(2);
    expect(Object.keys((await preloaded.schema({ force: true })).collections)).toEqual(["notes"]);
    expect(calls).toHaveLength(3);

    expect(await preloaded.resolveRole()).toBe("editor");
    expect(preloaded.role).toBe("editor");

    await expect(preloaded.requestJson({ path: "/spacepress/v1/missing" })).rejects.toThrow(
      AdminApiError,
    );
    expect(formatErrorMessage({ detail: "Invalid value", pointer: "/email" })).toBe(
      "Invalid value /email",
    );
    expect(formatErrorMessage({ message: "Denied", data: { pointer: "/status" } })).toBe(
      "Denied /status",
    );
    expect(formatErrorMessage(null)).toBe("Request failed.");
  });

  test("list, read with 403 fallback, save, remove, globals, media, and files", async () => {
    const posts: Collection = {
      name: "posts",
      label: "Posts",
      primaryKey: "id",
      title: "title",
      content: "body",
      slug: "slug",
      access: { read: "anyone", update: "editor", delete: "editor" },
      columns: columns({
        id: { type: "integer", autoIncrement: true },
        title: { type: "text" },
        body: { type: "richText" },
        slug: { type: "text" },
        status: { type: "text", enum: ["draft", "published", "scheduled"] },
        labels: { type: "refList" },
      }),
    };
    const notes: Collection = {
      name: "notes",
      label: "Notes",
      primaryKey: "id",
      title: "title",
      access: { read: "anyone", update: "editor", delete: "editor" },
      columns: columns({
        id: { type: "integer", autoIncrement: true },
        title: { type: "text" },
        status: { type: "text", enum: ["open", "closed"] },
      }),
    };

    const { calls, transport } = mockTransport((req) => {
      if (req.path.startsWith("/wp/v2/sp_posts?")) {
        const page = new URLSearchParams(req.path.split("?")[1]).get("page");
        if (page === "3") {
          return { status: 400, headers: {}, body: { code: "rest_post_invalid_page_number" } };
        }
        if (page === "2") {
          return { status: 400, headers: {}, body: { code: "rest_invalid_param" } };
        }
        return {
          status: 200,
          headers: { "X-WP-Total": "12" },
          body: [
            {
              id: 1,
              title: { rendered: "Hello &amp; World" },
              status: "publish",
              modified_gmt: "2026-05-01T10:00:00",
              sp_tags: [4],
            },
          ],
        };
      }
      if (req.path === "/wp/v2/sp_posts/9?context=edit") {
        return { status: 403, headers: {}, body: { message: "Forbidden" } };
      }
      if (req.path === "/wp/v2/sp_posts/9?context=view") {
        return {
          status: 200,
          headers: {},
          body: { id: 9, title: { rendered: "Read-only" }, status: "publish" },
        };
      }
      if (req.path.startsWith("/spacepress/v1/notes?")) {
        return {
          status: 200,
          headers: {},
          body: { data: [{ id: 1, title: "A" }, { id: 2, title: "B" }] },
        };
      }
      if (req.path === "/spacepress/v1/notes/1" && req.method === "PATCH") {
        return { status: 200, headers: {}, body: { data: { id: 1, title: "Edited" } } };
      }
      if (req.path === "/spacepress/v1/notes/1" && req.method === "DELETE") {
        return { status: 204, headers: {}, body: null };
      }
      if (req.path === "/spacepress/v1/settings" && req.method === "PATCH") {
        return { status: 200, headers: {}, body: { data: { tagline: "Fast" } } };
      }
      if (req.path === "/spacepress/v1/settings") {
        return { status: 200, headers: {}, body: { data: { tagline: "Old" } } };
      }
      if (req.path.startsWith("/wp/v2/media?")) {
        return {
          status: 200,
          headers: {},
          body: [{ id: 55, title: { rendered: "Hero &amp; Banner" } }],
        };
      }
      if (req.path === "/spacepress/v1/files/docs/3") {
        return { status: 200, headers: {}, body: { data: { id: 3, filename: "spec.pdf", url: "https://example.test/spec.pdf" } } };
      }
      if (req.path === "/spacepress/v1/files/docs" && req.method === "POST") {
        return { status: 201, headers: {}, body: { data: { id: 4, filename: "new.pdf" } } };
      }
      return { status: 404, headers: {}, body: { message: `Unhandled ${req.path}` } };
    });

    const client = new SpacepressAdminClient({
      transport,
      role: "editor",
      native: { posts: { path: "/wp/v2/sp_posts", postType: "sp_posts", terms: { labels: "sp_tags" } } },
    });

    const nativeList = await client.list(posts, {
      page: 1,
      perPage: 10,
      status: "all",
      orderBy: "_modified",
      direction: "desc",
    });
    expect(nativeList.total).toBe(12);
    expect(nativeList.rows[0]).toMatchObject({
      id: 1,
      title: "Hello & World",
      status: "published",
      labels: [4],
      _modified: "2026-05-01T10:00:00",
    });
    expect(calls[0].path).toContain("status=draft%2Cpublish%2Cfuture");
    expect(calls[0].path).toContain("orderby=modified");
    expect(calls[0].needsHeaders).toBe(true);
    await expect(client.list(posts, { page: 3, perPage: 10 })).resolves.toEqual({
      rows: [],
      hasMore: false,
    });
    await expect(client.list(posts, { page: 2, perPage: 10 })).rejects.toMatchObject({
      code: "rest_invalid_param",
    });

    const fallbackRead = await client.read(posts, "9");
    expect(fallbackRead).toEqual({
      row: { id: 9, title: "Read-only", status: "published" },
      editable: false,
    });
    expect(client.usesNativeEditor(posts, { id: 9, title: "x", body: "y", slug: "z", status: "draft" }, true)).toBe(true);
    expect(client.usesNativeEditor(notes, { id: 1, title: "x" }, true)).toBe(false);

    const externalClient = new SpacepressAdminClient({
      transport,
      role: "editor",
      inferNativePostEditor: true,
    });
    const postKind: Collection = { ...posts, kindType: "post", route: "/wp/v2/sp_posts" };
    const sampleRow = { id: 9, title: "x", body: "y", slug: "z", status: "draft" };
    expect(externalClient.usesNativeEditor(postKind, sampleRow, true)).toBe(true);
    expect(externalClient.usesNativeEditor(postKind, sampleRow, false)).toBe(false);
    expect(externalClient.usesNativeEditor(notes, { id: 1, title: "x" }, true)).toBe(false);
    // Missing or non-/wp/v2/ route must not infer Gutenberg
    expect(
      externalClient.usesNativeEditor({ ...postKind, route: undefined }, sampleRow, true),
    ).toBe(false);
    expect(
      externalClient.usesNativeEditor({ ...postKind, route: "/custom/v1/posts" }, sampleRow, true),
    ).toBe(false);
    // Dynamic record-level or insufficient update rules must not infer Gutenberg
    for (const rule of ["owner", "self", "rule", { authorId: "$viewer.id" }, false, "admin"]) {
      expect(
        externalClient.usesNativeEditor(
          { ...postKind, access: { ...postKind.access, update: rule } },
          sampleRow,
          true,
        ),
      ).toBe(false);
    }

    const tableList = await client.list(notes, {
      page: 1,
      perPage: 1,
      search: "A",
      status: "open",
      orderBy: "title",
      direction: "asc",
    });
    expect(tableList.hasMore).toBe(true);
    expect(tableList.rows).toEqual([{ id: 1, title: "A" }]);
    const notesCall = calls.find((req) => req.path.startsWith("/spacepress/v1/notes?"));
    expect(notesCall?.needsHeaders).toBeUndefined();

    expect(await client.save(notes, { title: "Edited" }, "1")).toEqual({ id: 1, title: "Edited" });
    await client.remove(notes, "1");
    expect(await client.readGlobal("settings")).toEqual({ tagline: "Old" });
    expect(await client.saveGlobal("settings", { tagline: "Fast" })).toEqual({ tagline: "Fast" });
    expect(await client.searchMedia("hero")).toEqual([{ value: "55", label: "Hero & Banner" }]);
    expect(await client.getFile("docs", 3)).toMatchObject({ id: 3, filename: "spec.pdf" });
    expect(await client.uploadFile("docs", new File(["hi"], "new.pdf"))).toMatchObject({ id: 4 });
  });

  test.each([true, false])("contributor can edit only their own drafts and submissions (native=%s)", async (native) => {
    const guides: Collection = {
      name: "guides",
      kindType: "post",
      label: "Guides",
      primaryKey: "id",
      content: "body",
      access: { read: "anyone", create: "contributor", update: "contributor" },
      columns: columns({
        author: { type: "integer", system: true, readOnly: true },
        status: { type: "text", system: true, enum: ["draft", "published", "scheduled", "pending"] },
        body: { type: "richText" },
      }),
    };
    const rows = [
      { id: 1, author: 42, status: "draft", _rev: "first" },
      { id: 2, author: 42, status: "pending" },
      { id: 3, author: 43, status: "draft" },
      { id: 4, author: 42, status: "published" },
      { id: 5, author: 42, status: "scheduled" },
    ];
    const { transport, calls } = mockTransport(({ path, method, body }) => {
      if (path === "/spacepress/v1/me") {
        const data = { id: 42, role: "subscriber", contributions: { guides: 42, other: "42" } };
        return { status: 200, headers: {}, body: { data } };
      }
      if (method === "PATCH") {
        expect(path).toBe("/spacepress/v1/guides/1");
        expect(body).toEqual({ status: "pending", _rev: "first" });
        return { status: 200, headers: {}, body: { data: { ...rows[0], status: "pending", _rev: "second" } } };
      }
      const url = new URL(path, "https://example.test");
      const data = rows.find((row) => url.pathname.endsWith("/" + row.id)) ?? rows.slice(0, 2);
      return { status: 200, headers: {}, body: path.startsWith("/wp/") ? data : { data } };
    });
    const client = new SpacepressAdminClient({
      transport,
      native: native ? { guides: { path: "/wp/v2/sp_guides", postType: "sp_guides", terms: {} } } : {},
    });
    expect(client.canCreate(guides)).toBe(false);
    await client.resolveRole();
    expect(client.canCreate(guides)).toBe(true);
    expect(client.canCreate({ ...guides, name: "other" })).toBe(false);
    expect(client.usesNativeEditor(guides, null, true)).toBe(native);
    await client.list(guides, { page: 1, perPage: 20 });
    const query = new URL(calls[1].path, "https://example.test").searchParams;
    if (native) {
      expect(query.get("status")).toBe("draft,pending");
      expect(query.get("author")).toBe("42");
    } else {
      expect(JSON.parse(query.get("where") ?? "null")).toEqual({ author: 42, status: { in: ["draft", "pending"] } });
    }
    expect(client.listStatuses(guides)).toEqual(["draft", "pending", "published"]);
    expect(client.statuses(guides)).toEqual(["draft", "pending"]);
    await client.list(guides, { page: 1, perPage: 20, status: "published" });
    const published = new URL(calls[2].path, "https://example.test").searchParams;
    if (native) {
      expect(published.get("author")).toBeNull();
      expect(published.get("status")).toBe("publish");
    } else {
      expect(JSON.parse(published.get("where") ?? "null")).toEqual({ status: "published" });
    }
    const records = await Promise.all(rows.map(({ id }) => client.read(guides, String(id))));
    expect(records.map(({ editable }) => editable)).toEqual([true, true, false, false, false]);
    expect(client.usesNativeEditor(guides, records[0].row, true)).toBe(false); // Missing body.
    expect(records.map(({ row }) => client.usesNativeEditor(guides, { ...row, body: "Ready" }, true)))
      .toEqual([native, native, false, false, false]);
    expect(client.usesNativeEditor({ ...guides, columns: {
      ...guides.columns, body: { ...guides.columns.body, write: "editor" },
    } }, null, true)).toBe(false);
    const saved = await client.save(guides, { status: "pending", _rev: records[0].row._rev }, "1");
    expect(saved).toMatchObject({ status: "pending", _rev: "second" });
    client.setRole("editor");
    expect(client.canCreate(guides)).toBe(true);
    expect((await client.read(guides, "4")).editable).toBe(true);
    expect(client.usesNativeEditor(guides, null, true)).toBe(native);
    client.setRole("subscriber");
    expect(client.canCreate(guides)).toBe(false);
  });

  test("native authors come only from the post when the schema provides a system author", () => {
    const { transport } = mockTransport(() => { throw new Error("Unexpected request"); });
    const client = new SpacepressAdminClient({ transport });
    const note: Collection = {
      name: "notes", label: "Notes", primaryKey: "id", kindType: "post", access: {},
      columns: columns({ author: { type: "integer", system: true, readOnly: true } }),
    };
    const meta = { author: "Guest writer" };
    expect(client.fromNative(note, { author: 42, meta }).author).toBe(42);
    expect(client.fromNative(note, { meta }).author).toBeNull();
    const custom = { ...note, columns: columns({ author: { type: "text" } }) };
    expect(client.fromNative(custom, { author: 42, meta }).author).toBe("Guest writer");
  });

  test("view links use the saved destination and never a field, draft, or foreign origin", async () => {
    const notes: Collection = {
      name: "notes", label: "Notes", primaryKey: "id", kindType: "post",
      columns: columns({ title: { type: "text" }, status: { type: "text" } }), access: {},
    };
    const data = { id: 8, slug: "first", status: "published", _link: "/untrusted", viewPath: "/field/" };
    let wrapped = false;
    let viewPath: string | undefined;
    const { transport } = mockTransport(({ path }) => {
      expect(path).toBe("/spacepress/v1/notes/8?viewPath=1");
      return { status: 200, headers: {}, body: wrapped ? { data, viewPath } : data };
    });
    const client = new SpacepressAdminClient({ transport, publicUrl: "https://example.test/" });
    const custom = { ...notes, columns: { ...notes.columns, ...columns({ viewPath: { type: "text" } }) } };
    expect(client.viewLink(custom, (await client.read(custom, "8")).row)).toBeUndefined();
    expect(client.viewLink(custom, await client.save(custom, { slug: "first" }, "8"))).toBeUndefined();
    wrapped = true;
    for (viewPath of [undefined, "//other.test", "https://other.test/", "/oops?preview=true", "/\\other.test"]) {
      expect(client.viewLink(notes, (await client.read(notes, "8")).row)).toBeUndefined();
    }
    viewPath = "/journal/2026/first-2/";
    const row = await client.save(notes, { slug: "first" }, "8");
    expect(client.viewLink(notes, row)).toBe("https://example.test/journal/2026/first-2/");
    expect(client.viewLink(notes, { ...row, status: "draft" })).toBeUndefined();
    expect(client.viewLink({ ...notes, kindType: "table" }, row)).toBeUndefined();
    expect(client.viewLink({ ...notes, columns: columns({ _link: { type: "text" } }) }, row)).toBeUndefined();
  });

  test("links an older WordPress route leaves as they were are saved through the SpacePress route", async () => {
    const trips: Collection = {
      name: "trips", label: "Trips", primaryKey: "id", kindType: "post", title: "title",
      columns: columns({
        title: { type: "text" },
        moodIds: { type: "refList", references: { collection: "moods", column: "id" } },
      }),
      access: {},
    };
    let stored = [3];
    let keepsLinks = false;
    let reachable = true;
    const { transport, calls } = mockTransport(({ path, body }) => {
      const sent = (body ?? {}) as { moodIds?: number[]; meta?: { moodIds?: number[] } };
      if (path === "/spacepress/v1/trips/8") {
        if (!reachable) throw new Error("Failed to fetch");
        stored = sent.moodIds ?? stored;
        return { status: 200, headers: {}, body: { data: { id: 8, moodIds: stored } } };
      }
      expect(["/wp/v2/sp_trips", "/wp/v2/sp_trips/8"]).toContain(path);
      if (keepsLinks) stored = sent.meta?.moodIds ?? stored;
      return { status: 200, headers: {}, body: { id: 8, title: { raw: "New" }, meta: { moodIds: stored } } };
    });
    const client = new SpacepressAdminClient({ transport, native: { trips: { path: "/wp/v2/sp_trips" } } });
    expect(await client.save(trips, { title: "New", moodIds: [7, 3] }, "8")).toMatchObject({ title: "New", moodIds: [7, 3] });
    expect(calls.map(({ method, path }) => [method, path])).toEqual([
      ["POST", "/wp/v2/sp_trips/8"],
      ["PATCH", "/spacepress/v1/trips/8"],
    ]);
    expect(calls[1]!.body).toEqual({ moodIds: [7, 3] });
    // A record that was created is never reported as failed, or a second try would add another.
    reachable = false;
    expect(await client.save(trips, { title: "New", moodIds: [9] })).toMatchObject({ id: 8, moodIds: [7, 3] });
    await expect(client.save(trips, { moodIds: [9] }, "8")).rejects.toThrow("Failed to fetch");
    calls.length = 2;
    keepsLinks = true;
    expect(await client.save(trips, { moodIds: [] }, "8")).toMatchObject({ moodIds: [] });
    expect(calls).toHaveLength(3);
  });

  test("facade list reads continuation cursor when perPage=100 reaches the API limit cap", async () => {
    const notes: Collection = {
      name: "notes",
      label: "Notes",
      primaryKey: "id",
      title: "title",
      access: { read: "anyone" },
      columns: columns({ id: { type: "integer" }, title: { type: "text" } }),
    };
    const hundredRows = Array.from({ length: 100 }, (_, i) => ({ id: i + 1, title: `Note ${i + 1}` }));
    let responseBody: Record<string, unknown> = {
      data: hundredRows,
      cursor: "eyJvZmZzZXQiOjEwMH0",
    };
    const { transport } = mockTransport(() => ({
      status: 200,
      headers: {},
      body: responseBody,
    }));
    const client = new SpacepressAdminClient({ transport, role: "admin" });

    const withCursor = await client.list(notes, { page: 1, perPage: 100 });
    expect(withCursor.rows).toHaveLength(100);
    expect(withCursor.hasMore).toBe(true);

    responseBody = { data: hundredRows, nextCursor: "next-token" };
    const withNextCursor = await client.list(notes, { page: 1, perPage: 100 });
    expect(withNextCursor.hasMore).toBe(true);

    responseBody = { data: hundredRows, cursor: null };
    const withoutCursor = await client.list(notes, { page: 1, perPage: 100 });
    expect(withoutCursor.hasMore).toBe(false);
  });

  test("a published product links to its storefront page and never to an unsafe one", () => {
    const { transport } = mockTransport(() => ({ status: 200, headers: {}, body: {} }));
    const products: Collection = {
      name: "products", label: "Products", primaryKey: "id", commerce: "product",
      columns: columns({ name: { type: "text" }, url: { type: "url" } }), access: {},
    };
    const client = new SpacepressAdminClient({ transport, publicUrl: "https://shop.test/" });
    const link = (url: unknown, status = "published") => client.viewLink(products, { id: 1, status, url });
    expect(link("https://shop.test/product/mug/")).toBe("https://shop.test/product/mug/");
    expect(link("/product/mug/")).toBe("https://shop.test/product/mug/");
    expect(link("https://www.shop.test/product/mug/")).toBe("https://www.shop.test/product/mug/");
    expect(link("/product/mug/", "draft")).toBeUndefined();
    for (const url of ["javascript:alert(1)", "//other.test/mug", "https://a:b@shop.test/mug", "", null]) expect(link(url)).toBeUndefined();
  });

  test("completeOrder runs the app's own ability and refuses an invalid ID or an unnamed app", async () => {
    const paths: string[] = [];
    let name: string | undefined = "myShop";
    const { transport } = mockTransport((request) => {
      if (request.method === "POST") {
        paths.push(request.path);
        expect(request.body).toEqual({ input: { id: 7 } });
        return { status: 200, headers: {}, body: {} };
      }
      return { status: 200, headers: {}, body: { name, collections: {}, globals: {} } };
    });
    await new SpacepressAdminClient({ transport }).completeOrder(7);
    expect(paths).toEqual(["/wp-abilities/v1/abilities/my-shop/complete-order/run"]);
    await expect(new SpacepressAdminClient({ transport }).completeOrder(0)).rejects.toThrow("Invalid order ID.");
    name = undefined;
    await expect(new SpacepressAdminClient({ transport }).completeOrder(7)).rejects.toThrow("unavailable");
    expect(paths).toHaveLength(1);
  });

  test("a product list reads SpacePress's API for its price and stock, even with a core posts route", async () => {
    const paths: string[] = [];
    const { transport } = mockTransport(({ path }) => {
      paths.push(path.split("?")[0]);
      return { status: 200, headers: {}, body: { data: [{ id: 1, name: "Mug", price: "24.00", status: "draft" }] } };
    });
    const products: Collection = {
      name: "products", label: "Products", primaryKey: "id", title: "name", commerce: "product",
      columns: columns({ name: { type: "text" }, price: { type: "text" } }), access: { read: "anyone" },
    };
    const native = { products: { path: "/wp/v2/product", postType: "product", terms: {} } };
    const list = await new SpacepressAdminClient({ transport, native }).list(products, { page: 1, perPage: 20 });
    expect(list.rows[0]).toMatchObject({ price: "24.00", status: "draft" });
    expect(paths).toEqual(["/spacepress/v1/products"]);
    // Recent activity sorts by the date a product changed, which only core's posts API has.
    await new SpacepressAdminClient({ transport, native }).list(products, { page: 1, perPage: 5, orderBy: "_modified" }).catch(() => undefined);
    expect(paths[1]).toBe("/wp/v2/product");
    // The product list has no Updated column, so an old saved sort by it falls back to newest first and keeps the prices.
    expect(collectionListOptions(new SpacepressAdminClient({ transport, native }), products, { orderBy: "_modified" }).orderBy).toBe("id");
  });
});
