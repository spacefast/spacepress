import {
  AdminApiError,
  SpacepressAdminClient,
  createApiFetchTransport,
  createRestProxyTransport,
  formatErrorMessage,
  type AdminRequest,
  type AdminResponse,
} from "./client";
import { columns, type Collection } from "./model";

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
  test("createRestProxyTransport forwards JSON requests and rejects FormData uploads", async () => {
    const forwarded: Array<{ method: string; path: string; body?: Record<string, unknown> }> = [];
    const transport = createRestProxyTransport(async (input) => {
      forwarded.push({ method: input.method, path: input.path, body: input.body });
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

    const formData = new FormData();
    await expect(
      transport.request({ method: "POST", path: "/spacepress/v1/files/docs", formData }),
    ).rejects.toThrow(/Direct file uploads require/);
  });

  test("createApiFetchTransport routes spacepress prefix to apiBaseUrl and core routes to path", async () => {
    const calls: Array<Record<string, unknown>> = [];
    const apiFetch = async (opts: Record<string, unknown>) => {
      calls.push(opts);
      if (opts.path === "/wp/v2/forbidden") {
        throw { code: "rest_forbidden", message: "Nope", data: { status: 403 } };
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
      parse: false,
    });
    expect("path" in calls[0]).toBe(false);

    const r2 = await transport.request({ path: "/wp/v2/sp_posts/3", method: "POST", body: { title: "Hi" } });
    expect(r2.status).toBe(200);
    expect(calls[1]).toMatchObject({
      path: "/wp/v2/sp_posts/3",
      method: "POST",
      data: { title: "Hi" },
      parse: false,
    });

    const r3 = await transport.request({ path: "/wp/v2/forbidden" });
    expect(r3.status).toBe(403);
    expect(r3.body).toEqual({ code: "rest_forbidden", message: "Nope", data: { status: 403 } });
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
    const postKind: Collection = { ...posts, kindType: "post" };
    expect(
      externalClient.usesNativeEditor(
        postKind,
        { id: 9, title: "x", body: "y", slug: "z", status: "draft" },
        true,
      ),
    ).toBe(true);
    expect(
      externalClient.usesNativeEditor(
        postKind,
        { id: 9, title: "x", body: "y", slug: "z", status: "draft" },
        false,
      ),
    ).toBe(false);
    expect(externalClient.usesNativeEditor(notes, { id: 1, title: "x" }, true)).toBe(false);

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

    expect(await client.save(notes, { title: "Edited" }, "1")).toEqual({ id: 1, title: "Edited" });
    await client.remove(notes, "1");
    expect(await client.readGlobal("settings")).toEqual({ tagline: "Old" });
    expect(await client.saveGlobal("settings", { tagline: "Fast" })).toEqual({ tagline: "Fast" });
    expect(await client.searchMedia("hero")).toEqual([{ value: "55", label: "Hero & Banner" }]);
    expect(await client.getFile("docs", 3)).toMatchObject({ id: 3, filename: "spec.pdf" });
    expect(await client.uploadFile("docs", new File(["hi"], "new.pdf"))).toMatchObject({ id: 4 });
  });
});
