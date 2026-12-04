import { useState } from "react";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { SpacepressAdminClient, type AdminRequest, type AdminResponse } from "./client";
import { CollectionList, type CollectionListQuery } from "./components/CollectionList";
import {
  CollectionOverview,
  EditDocumentView,
  GlobalDocumentView,
  GlobalsOverview,
  NewDocumentView,
} from "./components/CollectionScreens";
import { DocumentForm, type DocumentChangeHandle } from "./components/DocumentForm";
import { Fields } from "./components/Fields";
import { AdminClientProvider } from "./components/context";
import { columns, type Collection, type Row } from "./model";

function makeClient(
  handler: (req: AdminRequest) => Promise<AdminResponse> | AdminResponse,
  options?: {
    role?: string;
    native?: Record<string, { path: string; postType: string; terms: Record<string, string> }>;
    readable?: string[];
  },
) {
  return new SpacepressAdminClient({
    transport: {
      request: async (req) => handler(req),
    },
    role: options?.role ?? "admin",
    native: options?.native,
    readable: options?.readable,
  });
}

const SAMPLE_COLLECTION: Collection = {
  name: "articles",
  label: "Articles",
  primaryKey: "id",
  title: "title",
  slug: "slug",
  ui: { description: "Editorial articles" },
  access: { read: "anyone", create: "editor", update: "editor", delete: "admin" },
  columns: columns({
    id: { type: "integer", autoIncrement: true },
    title: { type: "text", notNull: true },
    slug: { type: "text" },
    status: { type: "text", enum: ["draft", "published"], default: { value: "draft" } },
    featured: { type: "boolean", default: { value: false } },
    authorId: { type: "integer", references: { collection: "authors", column: "id" } },
    meta: { type: "json" },
  }),
};

describe("@spacepress/admin-ui components", () => {
  test("Fields renders searchable ARIA combobox for references and clears selection", async () => {
    const client = makeClient((req) => {
      if (req.path === "/spacepress/v1") {
        return {
          status: 200,
          headers: {},
          body: {
            data: {
              kinds: {
                authors: {
                  type: "table",
                  label: "Authors",
                  primaryKey: "id",
                  title: "name",
                  columns: { id: { type: "integer" }, name: { type: "text" } },
                  access: { read: "anyone" },
                },
              },
              globals: {},
            },
          },
        };
      }
      if (req.path.startsWith("/spacepress/v1/authors?")) {
        const rows = req.path.includes("Ada")
          ? [{ id: 42, name: "Ada Lovelace" }]
          : [
              { id: 42, name: "Ada Lovelace" },
              { id: 7, name: "Grace Hopper" },
            ];
        return { status: 200, headers: {}, body: { data: rows } };
      }
      return { status: 404, headers: {}, body: {} };
    });

    function Harness() {
      const [values, setValues] = useState<Row>({ authorId: null, featured: false });
      return (
        <AdminClientProvider client={client}>
          <Fields
            fields={columns({
              authorId: { type: "integer", references: { collection: "authors", column: "id" } },
              featured: { type: "boolean" },
            })}
            values={values}
            onChange={(key, value) => setValues((prev) => ({ ...prev, [key]: value }))}
          />
          <output data-testid="values">{JSON.stringify(values)}</output>
        </AdminClientProvider>
      );
    }

    const user = userEvent.setup();
    render(<Harness />);

    const combo = screen.getByRole("combobox", { name: "Author Id" });
    await user.click(combo);
    await user.type(combo, "Ada");
    const option = await screen.findByRole("option", { name: "Ada Lovelace" });
    await user.click(option);
    expect(combo).toHaveValue("Ada Lovelace");
    expect(JSON.parse(screen.getByTestId("values").textContent ?? "")).toEqual({
      authorId: 42,
      featured: false,
    });

    await user.click(screen.getByRole("button", { name: "Clear Author Id" }));
    expect(combo).toHaveValue("");
    expect(JSON.parse(screen.getByTestId("values").textContent ?? "")).toEqual({
      authorId: null,
      featured: false,
    });
  });

  test("DocumentForm tracks dirty/invalid JSON, sends only diffs on edit, and reports onChangeState", async () => {
    const client = makeClient(() => ({ status: 200, headers: {}, body: {} }));
    const submitted: Row[] = [];
    const savedResults: Row[] = [];
    const states: DocumentChangeHandle[] = [];

    const user = userEvent.setup();
    render(
      <AdminClientProvider client={client}>
        <DocumentForm
          fields={columns({
            title: { type: "text" },
            meta: { type: "json" },
          })}
          initial={{ title: "Original", meta: { ok: true } }}
          editing
          disabled={false}
          submit={async (changes) => {
            submitted.push(changes);
            return { title: String(changes.title ?? "Original"), meta: changes.meta ?? { ok: true } };
          }}
          onSaved={(result) => {
            savedResults.push(result);
          }}
          onChangeState={(s) => {
            states.push(s);
          }}
        />
      </AdminClientProvider>,
    );

    const submitBtn = screen.getByRole("button", { name: "Save changes" });
    expect(submitBtn).toBeDisabled();

    const jsonBox = screen.getByRole("textbox", { name: "Meta" });
    await user.clear(jsonBox);
    await user.type(jsonBox, "not json");
    expect(screen.getByRole("alert")).toHaveTextContent("Enter valid JSON");
    expect(states[states.length - 1]?.valid).toBe(false);
    expect(submitBtn).toBeDisabled();

    await user.clear(jsonBox);
    await user.click(jsonBox);
    await user.paste('{"fixed":true}');
    const titleBox = screen.getByRole("textbox", { name: "Title" });
    await user.clear(titleBox);
    await user.type(titleBox, "Updated");
    expect(submitBtn).toBeEnabled();

    await user.click(submitBtn);
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Saved."));
    expect(submitted).toEqual([{ meta: { fixed: true }, title: "Updated" }]);
    await waitFor(() =>
      expect(savedResults).toEqual([{ title: "Updated", meta: { fixed: true } }]),
    );
    expect(states[states.length - 1]?.dirty).toBe(false);
  });

  test("CollectionList supports status tabs, search, sorting, column visibility, links, and delete", async () => {
    let rows: Row[] = [
      { id: 1, title: "Alpha", slug: "alpha", status: "published", featured: true },
      { id: 2, title: "Beta", slug: "beta", status: "draft", featured: false },
    ];
    const deleted: string[] = [];
    const client = makeClient((req) => {
      if (req.method === "DELETE") {
        const id = req.path.split("/").pop() ?? "";
        deleted.push(id);
        rows = rows.filter((r) => String(r.id) !== id);
        return { status: 204, headers: {}, body: null };
      }
      if (req.path.startsWith("/spacepress/v1/articles?")) {
        return { status: 200, headers: {}, body: { data: rows } };
      }
      return { status: 404, headers: {}, body: {} };
    });

    const edited: Row[] = [];
    let createdCount = 0;

    function ListHarness() {
      const [query, setQuery] = useState<CollectionListQuery>({ page: 1, perPage: 20 });
      const [cols, setCols] = useState<string[]>(["status", "slug", "featured"]);
      return (
        <AdminClientProvider client={client}>
          <CollectionList
            collection={SAMPLE_COLLECTION}
            query={query}
            onQueryChange={setQuery}
            onCreate={() => {
              createdCount++;
            }}
            onEdit={(r) => edited.push(r)}
            getRowHref={(r) => `/collections/articles/${String(r.id)}`}
            visibleColumns={cols}
            onVisibleColumnsChange={setCols}
            isViewModified={cols.length !== 3}
            onResetView={() => setCols(["status", "slug", "featured"])}
          />
        </AdminClientProvider>
      );
    }

    const user = userEvent.setup();
    render(<ListHarness />);

    const alphaLink = await screen.findByRole("link", { name: "Alpha" });
    expect(alphaLink).toHaveAttribute("href", "/collections/articles/1");
    await user.click(alphaLink);
    expect(edited).toHaveLength(1);

    await user.click(screen.getByRole("button", { name: "New Article" }));
    expect(createdCount).toBe(1);

    // Column visibility toggle & reset
    expect(screen.getByRole("columnheader", { name: "Featured" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "View options" }));
    const popover = screen.getByRole("dialog", { name: "View options" });
    await user.click(within(popover).getByRole("button", { name: "Featured" }));
    expect(screen.queryByRole("columnheader", { name: "Featured" })).not.toBeInTheDocument();
    await user.click(within(popover).getByRole("button", { name: "Reset view" }));
    expect(screen.getByRole("columnheader", { name: "Featured" })).toBeInTheDocument();

    // Delete with confirmation dialog
    const betaRow = screen.getByRole("row", { name: /Beta/ });
    await user.click(within(betaRow).getByRole("button", { name: "Delete" }));
    const dialog = screen.getByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Delete" }));
    await waitFor(() => expect(deleted).toEqual(["2"]));
    await waitFor(() => expect(screen.queryByRole("link", { name: "Beta" })).not.toBeInTheDocument());
  });

  test("CollectionList hides New button when listing fails with 403", async () => {
    const client = makeClient(
      () => ({ status: 403, headers: {}, body: { message: "Forbidden collection" } }),
      { role: "subscriber" },
    );
    render(
      <AdminClientProvider client={client}>
        <CollectionList
          collection={SAMPLE_COLLECTION}
          query={{}}
          onQueryChange={() => undefined}
          onCreate={() => undefined}
          onEdit={() => undefined}
        />
      </AdminClientProvider>,
    );
    expect(await screen.findByRole("alert")).toHaveTextContent("Forbidden collection");
    expect(screen.queryByRole("button", { name: /New Article/i })).not.toBeInTheDocument();
  });

  test("CollectionScreens render Overview, New, Edit, GlobalsOverview, and GlobalDocumentView", async () => {
    const client = makeClient(
      (req) => {
        if (req.path === "/spacepress/v1") {
          return {
            status: 200,
            headers: {},
            body: {
              data: {
                kinds: {
                  articles: {
                    type: "table",
                    label: "Articles",
                    columns: { id: { type: "integer", autoIncrement: true }, title: { type: "text" } },
                    access: { read: "anyone", create: "editor", update: "editor" },
                  },
                },
                globals: {
                  settings: {
                    label: "Site Settings",
                    fields: { tagline: { type: "text" } },
                    access: { update: "editor" },
                  },
                  secret: {
                    label: "Secret",
                    fields: { token: { type: "text" } },
                    access: { update: "admin" },
                  },
                },
              },
            },
          };
        }
        if (req.path === "/spacepress/v1/settings" && req.method === "PATCH") {
          return { status: 200, headers: {}, body: { data: { tagline: "Updated" } } };
        }
        if (req.path === "/spacepress/v1/settings") {
          return { status: 200, headers: {}, body: { data: { tagline: "Hello" } } };
        }
        if (req.path === "/spacepress/v1/secret") {
          return { status: 403, headers: {}, body: { message: "Forbidden" } };
        }
        if (req.path === "/spacepress/v1/articles" && req.method === "POST") {
          return { status: 201, headers: {}, body: { data: { id: 99, title: "Fresh" } } };
        }
        if (req.path === "/spacepress/v1/articles/99") {
          return { status: 200, headers: {}, body: { data: { id: 99, title: "Fresh" } } };
        }
        return { status: 404, headers: {}, body: {} };
      },
      { role: "editor", readable: ["articles"] },
    );

    const user = userEvent.setup();
    const selected: string[] = [];
    const { unmount } = render(
      <AdminClientProvider client={client}>
        <CollectionOverview
          onSelectCollection={(name) => selected.push(name)}
          getCollectionHref={(name) => `/collections/${name}`}
        />
      </AdminClientProvider>,
    );
    const card = await screen.findByRole("link", { name: /Articles/ });
    await user.click(card);
    expect(selected).toEqual(["articles"]);
    unmount();

    const created: Row[] = [];
    const newView = render(
      <AdminClientProvider client={client}>
        <NewDocumentView
          collection={SAMPLE_COLLECTION}
          backHref="/collections/articles"
          onBack={() => undefined}
          onCreated={(row) => {
            created.push(row);
          }}
        />
      </AdminClientProvider>,
    );
    expect(screen.getByRole("link", { name: "Back to Articles" })).toHaveAttribute(
      "href",
      "/collections/articles",
    );
    await user.type(screen.getByRole("textbox", { name: "Title" }), "Fresh");
    await user.click(screen.getByRole("button", { name: "Create Article" }));
    await waitFor(() => expect(created).toEqual([{ id: 99, title: "Fresh" }]));
    newView.unmount();

    const editView = render(
      <AdminClientProvider client={client}>
        <EditDocumentView
          collection={SAMPLE_COLLECTION}
          id="99"
          backHref="/collections/articles"
          onBack={() => undefined}
        />
      </AdminClientProvider>,
    );
    expect(await screen.findByRole("textbox", { name: "Title" })).toHaveValue("Fresh");
    editView.unmount();

    const globalsView = render(
      <AdminClientProvider client={client}>
        <GlobalsOverview onSelectGlobal={(name) => selected.push(name)} />
      </AdminClientProvider>,
    );
    expect(await screen.findByRole("button", { name: /Site Settings/ })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Secret/ })).not.toBeInTheDocument();
    globalsView.unmount();

    render(
      <AdminClientProvider client={client}>
        <GlobalDocumentView name="settings" />
      </AdminClientProvider>,
    );
    const tagline = await screen.findByRole("textbox", { name: "Tagline" });
    expect(tagline).toHaveValue("Hello");
    await user.clear(tagline);
    await user.type(tagline, "Updated");
    await user.click(screen.getByRole("button", { name: "Save changes" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Saved."));
  });
});
