import {
  abilityNamespace,
  EditingObjects,
  allowed,
  collectionListColumns,
  columns,
  decodeHtmlEntities,
  defaultListColumns,
  defaults,
  label,
  parseDescribedSchema,
  parseSchema,
  safeHref,
  singularLabel,
  stripHtml,
  visible,
} from "./model.js";

describe("@spacepress/admin-ui model", () => {
  test("parseDescribedSchema handles envelope, unwrapped kinds, and pre-normalized schemas", () => {
    const described = {
      data: {
        kinds: {
          posts: {
            type: "post",
            label: "Posts",
            route: "/wp/v2/sp_posts",
            primaryKey: "id",
            title: "title",
            content: "body",
            columns: {
              id: { type: "integer", autoIncrement: true },
              title: { type: "text", notNull: true },
              body: { type: "richText" },
            },
            access: { read: "anyone", create: "author" },
          },
          tags: {
            type: "taxonomy",
            label: "Tags",
            columns: {
              id: { type: "integer", autoIncrement: true },
              name: { type: "text" },
            },
            access: { read: "anyone" },
          },
          bareTaxonomy: {
            type: "taxonomy",
            label: "Bare",
          },
          ignoredKind: {
            type: "media",
            label: "Media",
            columns: { id: { type: "integer" } },
          },
        },
        globals: {
          settings: {
            label: "Site Settings",
            ui: { description: "Global config", icon: "gear" },
            fields: {
              tagline: { type: "text", ui: { label: "Tagline", help: "Shown in header" } },
            },
            access: { update: "editor" },
          },
        },
      },
    };

    const fromEnvelope = parseDescribedSchema(described);
    expect(Object.keys(fromEnvelope.collections)).toEqual(["posts", "tags"]);
    expect(fromEnvelope.collections.posts.kindType).toBe("post");
    expect(fromEnvelope.collections.posts.route).toBe("/wp/v2/sp_posts");
    expect(fromEnvelope.globals.settings.label).toBe("Site Settings");
    expect(fromEnvelope.globals.settings.fields.tagline).toMatchObject({
      label: "Tagline",
      help: "Shown in header",
    });

    const fromUnwrapped = parseDescribedSchema(described.data);
    expect(Object.keys(fromUnwrapped.collections)).toEqual(["posts", "tags"]);

    const direct = parseDescribedSchema({
      collections: {
        notes: {
          label: "Notes",
          commerce: "product",
          columns: {
            id: { type: "integer", autoIncrement: true },
            title: { type: "text" },
            brand: { type: "text", commerceMeta: true },
          },
          access: {},
        },
      },
      globals: {},
    });
    expect(Object.keys(direct.collections)).toEqual(["notes"]);
    expect(direct.collections.notes.commerce).toBe("product");
    expect(direct.collections.notes.columns.brand.commerceMeta).toBe(true);
  });

  test("publishing lists prioritize status and a single date unless the app chooses its columns", () => {
    const notes = parseSchema({
      collections: {
        notes: {
          primaryKey: "id",
          title: "title",
          columns: {
            id: { type: "integer" },
            title: { type: "text" },
            status: { type: "text" },
            slug: { type: "slug" },
            publishedAt: { type: "timestamp", system: true },
            createdAt: { type: "timestamp", readOnly: true },
          },
          access: {},
        },
      },
      globals: [],
    }).collections.notes;
    expect(defaultListColumns(notes, "title", true)).toEqual(["status", "_modified"]);
    expect(defaultListColumns(notes, "title")).toEqual(["status", "publishedAt"]);
    Object.assign(notes.columns, columns({ updatedAt: { type: "timestamp", readOnly: true } }));
    expect(defaultListColumns(notes, "title")).toEqual(["status", "updatedAt"]);
    notes.ui = { defaultColumns: ["slug", "publishedAt", "_modified"] };
    expect(defaultListColumns(notes, "title", true)).toEqual(["slug", "publishedAt", "_modified"]);
    expect(defaultListColumns(notes, "title")).toEqual(["slug", "publishedAt"]);
    notes.columns.slug.read = "admin";
    expect(collectionListColumns(notes, "editor", true).defaults).toEqual(["publishedAt", "_modified"]);
    expect(collectionListColumns(notes, "admin", true).defaults).toEqual(["slug", "publishedAt", "_modified"]);
  });

  test("label, singularLabel, defaultListColumns, stripHtml, and decodeHtmlEntities", () => {
    expect(label("unitPrice")).toBe("Unit Price");
    expect(label("created_at")).toBe("Created at");

    const makeCol = (name: string, lbl: string, ui?: { singularLabel?: string; defaultColumns?: string[] }) =>
      parseSchema({
        collections: {
          [name]: {
            label: lbl,
            ui,
            primaryKey: "id",
            title: "title",
            content: "content",
            excerpt: "excerpt",
            slug: "slug",
            columns: {
              id: { type: "integer", autoIncrement: true },
              title: { type: "text" },
              content: { type: "richText" },
              excerpt: { type: "text" },
              summary: { type: "text", multiline: true },
              meta: { type: "json" },
              notes: { type: "text" },
              count: { type: "integer" },
              published: { type: "boolean" },
              slug: { type: "text" },
              status: { type: "text", enum: ["draft", "published"] },
            },
            access: {},
          },
        },
        globals: [],
      }).collections[name];

    expect(singularLabel(makeCol("categories", "Categories"))).toBe("Category");
    expect(singularLabel(makeCol("boxes", "Boxes"))).toBe("Box");
    expect(singularLabel(makeCol("posts", "Blog Posts"))).toBe("Blog Post");
    expect(singularLabel(makeCol("status", "Status"))).toBe("Status");
    expect(singularLabel(makeCol("entries", "Entries", { singularLabel: "Article" }))).toBe("Article");

    const posts = makeCol("posts", "Posts");
    expect(defaultListColumns(posts, "title")).toEqual(["status", "slug", "published", "count"]);

    const custom = makeCol("custom", "Custom", { defaultColumns: ["title", "notes", "missing"] });
    expect(defaultListColumns(custom, "title")).toEqual(["notes"]);

    expect(stripHtml("<!-- wp:paragraph --><p>Hello <b>world</b></p>")).toBe("Hello world");
    expect(decodeHtmlEntities("A &amp; B &#038; &#x26; &ldquo;hi&rdquo; &unknown;")).toBe(
      "A & B & & \u201chi\u201d &unknown;",
    );
  });

  test("allowed, defaults, visible, and EditingObjects", () => {
    expect(allowed(false, "admin")).toBe(false);
    expect(allowed("editor", "author")).toBe(false);
    expect(allowed("editor", "editor")).toBe(true);
    expect(allowed("editor", "admin")).toBe(true);
    expect(allowed("anyone", "guest")).toBe(true);

    const cols = columns({
      id: { type: "integer", autoIncrement: true, default: { value: 1 } },
      role: { type: "text", default: { value: "member" }, access: { create: "editor" } },
      active: { type: "boolean", default: { value: true } },
    });
    expect(defaults(cols, (c) => allowed(c.create, "author"))).toEqual({ active: true });
    expect(defaults(cols, (c) => allowed(c.create, "editor"))).toEqual({
      role: "member",
      active: true,
    });

    expect(
      visible(
        {
          AND: [{ score: { gte: 10, lt: 20 } }, { tag: { notIn: ["spam"] } }],
          OR: [{ owner: { isNull: true } }, { owner: { eq: 5 } }],
        },
        { score: 15, tag: "news", owner: 5 },
      ),
    ).toBe(true);
    expect(visible({ score: { gt: 20 } }, { score: 20 })).toBe(false);
    expect(visible({ score: { lte: 20 } }, { score: 20 })).toBe(true);

    const editing = new EditingObjects();
    const a = { id: 1 };
    const b = { id: 1, edited: true };
    editing.mark(a);
    expect(editing.isNew(a)).toBe(true);
    const keyA = editing.key(a);
    editing.replace(a, b);
    expect(editing.isNew(b)).toBe(true);
    expect(editing.key(b)).toBe(keyA);
  });

  test("safeHref allows root-relative paths and http(s) URLs and rejects unsafe schemes", () => {
    expect(safeHref("/posts/1")).toBe("/posts/1");
    expect(safeHref("/collections/articles/1?tab=edit#top")).toBe(
      "/collections/articles/1?tab=edit#top",
    );
    expect(safeHref("https://example.test/file.pdf")).toBe("https://example.test/file.pdf");
    expect(safeHref("http://localhost:8080/a")).toBe("http://localhost:8080/a");
    expect(safeHref("  HTTPS://example.test/ok  ")).toBe("HTTPS://example.test/ok");

    expect(safeHref("javascript:alert(1)")).toBeUndefined();
    expect(safeHref("  JaVaScRiPt:alert(1)")).toBeUndefined();
    expect(safeHref("data:text/html,<script>alert(1)</script>")).toBeUndefined();
    expect(safeHref("vbscript:msgbox(1)")).toBeUndefined();
    expect(safeHref("//evil.test/phish")).toBeUndefined();
    expect(safeHref("/\\evil.test/phish")).toBeUndefined();
    expect(safeHref("relative/path")).toBeUndefined();
    expect(safeHref("https://example.test/\nfoo")).toBeUndefined();
    expect(safeHref("")).toBeUndefined();
    expect(safeHref("   ")).toBeUndefined();
    expect(safeHref(null)).toBeUndefined();
    expect(safeHref(123)).toBeUndefined();
  });

  test("abilityNamespace matches the compiler's kebab-case for app names", () => {
    expect(["shop", "myShop", "my_shop", "shop2Go", "HTMLShop", "my--shop"].map(abilityNamespace)).toEqual(
      ["shop", "my-shop", "my-shop", "shop2-go", "html-shop", "my-shop"],
    );
  });
});
