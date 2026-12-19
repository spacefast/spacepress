import { createRoot } from "react-dom/client";
import { useEffect, useMemo, useRef, useState } from "react";
import { ThemeProvider } from "@wordpress/theme";
import { useMediaQuery } from "@wordpress/compose";
import { Button, InputControl } from "@wordpress/ui";
import * as z from "zod";
import {
  DataViews,
  DataForm,
  filterSortAndPaginate,
  type Action,
  type View,
  type ViewTable,
  type Field,
} from "./ciab/dataviews.js";
import { buttonProps } from "../../../../../packages/admin-ui/src/components/buttonProps.js";
import "../../../../../packages/admin-ui/src/styles/admin-ui.css";
import "./style.css";
const root = document.getElementById("identity-admin");
if (!root?.dataset.api || !root.dataset.nonce)
  throw new Error("Admin configuration missing");
const api = root.dataset.api,
  nonce = root.dataset.nonce,
  dashboard = root.dataset.dashboard || "index.php",
  portal = root.dataset.portal || "/identity",
  site = root.dataset.site?.trim() || "Identity";
const rowSchema = z.record(z.string(), z.unknown());
type Row = z.infer<typeof rowSchema>;
const redirectsSchema = z.array(z.string());
const emailsSchema = z.array(z.object({ email: z.string(), primary: z.boolean() }));
/** What to show for a caught error: its message, or `fallback` when it isn't an Error. */
function errorMessage(e: unknown, fallback: string): string {
  return e instanceof Error ? e.message : fallback;
}
type RunAction = (path: string, body: unknown, message: string) => Promise<void>;
/** A row action that acts on the one item DataViews passes. */
function one(fn: (item: Row) => void) {
  return (items: Row[]) => {
    const item = items[0];
    if (item) fn(item);
  };
}
async function request(path: string, body?: unknown): Promise<unknown> {
  const r = await fetch(new URL(path, api), {
    method: body === undefined ? "GET" : "POST",
    headers: { "Content-Type": "application/json", "X-WP-Nonce": nonce },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const data: unknown = await r.json();
  if (!r.ok) {
    const e = z
      .object({ error: z.object({ message: z.string() }) })
      .safeParse(data);
    throw new Error(e.success ? e.data.error.message : "Request failed");
  }
  return z.object({ data: z.unknown() }).parse(data).data;
}
type Section = {
  path: string;
  label: string;
  description: string;
  /** The columns, in order (Authentication shows its own panel instead of a table). */
  keys: string[];
  actions?: (action: RunAction) => Action<Row>[];
};
const sections: Section[] = [
  {
    path: "people",
    label: "People",
    description: "Everyone who calls this place theirs.",
    keys: ["name", "id", "status", "emails"],
    actions: (action) => [
      {
        id: "erase",
        label: "Complete requested erasure",
        isEligible: (item) => item.status === "deletion_requested",
        callback: one(
          (item) =>
            void action(
              "people/erase",
              { id: String(item.id) },
              "Identity data erased.",
            ),
        ),
      },
      {
        id: "suspend",
        label: "Toggle suspension",
        isPrimary: false,
        callback: one(
          (item) =>
            void action(
              "people/suspend",
              { id: String(item.id), suspended: item.status === "active" },
              "Account updated.",
            ),
        ),
      },
    ],
  },
  {
    path: "organizations",
    label: "Organizations",
    description: "Groups, memberships, and shared access.",
    keys: ["name", "id", "created_at"],
  },
  {
    path: "applications",
    label: "Applications",
    description: "Trusted apps connected to your identity service.",
    keys: ["name", "id", "enabled", "redirects"],
    actions: (action) => [
      {
        id: "status",
        label: (items) =>
          Number(items[0]?.enabled) === 1
            ? "Disable application"
            : "Enable application",
        isPrimary: false,
        callback: one(
          (item) =>
            void action(
              "applications/status",
              { id: String(item.id), enabled: Number(item.enabled) !== 1 },
              "Application updated.",
            ),
        ),
      },
    ],
  },
  {
    path: "sessions",
    label: "Sessions",
    description: "See where people are signed in.",
    keys: ["id", "wp_user_id", "label", "created_at", "revoked_at"],
    actions: (action) => [
      {
        id: "revoke",
        label: "Revoke session",
        isPrimary: false,
        callback: one(
          (item) =>
            void action(
              "sessions/revoke",
              { id: String(item.id), user_id: String(item.wp_user_id) },
              "Session revoked.",
            ),
        ),
      },
    ],
  },
  {
    path: "authentication",
    label: "Authentication",
    description: "Choose how people access their accounts.",
    keys: ["providers", "keys", "email"],
  },
  {
    path: "security-events",
    label: "Security Events",
    description: "A record of account and security changes.",
    keys: ["id", "type", "wp_user_id", "created_at"],
  },
];
const viewSchema = z.object({
  type: z.literal("table"),
  page: z.number(),
  perPage: z.number(),
  fields: z.array(z.string()),
  showTitle: z.boolean().optional(),
  search: z.string().optional(),
  layout: z
    .object({
      density: z.enum(["compact", "balanced", "comfortable"]).optional(),
    })
    .optional(),
  sort: z
    .object({ field: z.string(), direction: z.enum(["asc", "desc"]) })
    .optional(),
});
const emptyApplication = { name: "", redirect_uri: "", origin: "" };

function useApplicationDraft() {
  const [form, setForm] = useState(emptyApplication);
  const [open, setOpen] = useState(false);
  const attempts = useRef(new Map<string, string>());
  const [revision, setRevision] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function register() {
    if (saving) return false;
    setSaving(true);
    setError("");
    try {
      // A lost response can leave the application registered. Retry only
      // identical submissions under the same key.
      const fields = {
        name: form.name.trim(),
        redirect_uri: form.redirect_uri.trim(),
        origin: form.origin.trim(),
      };
      const payload = JSON.stringify(fields);
      const key = attempts.current.get(payload) ?? crypto.randomUUID();
      attempts.current.set(payload, key);
      await request("applications", {
        ...fields,
        idempotency_key: key,
      });
      attempts.current.clear();
      setOpen(false);
      setForm(emptyApplication);
      setRevision((value) => value + 1);
      return true;
    } catch (e) {
      setError(errorMessage(e, "Registration failed"));
      return false;
    } finally {
      setSaving(false);
    }
  }
  return { form, setForm, open, setOpen, revision, saving, error, register };
}

function Admin() {
  const [path, setPath] = useState(location.hash.slice(1) || "people");
  // Keep the draft for this admin page only, across section changes.
  const application = useApplicationDraft();
  useEffect(() => {
    const change = () => setPath(location.hash.slice(1) || "people");
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const section = sections.find((s) => s.path === path) ?? sections[0];
  return (
    <div className="zi-admin">
      <aside>
        <a className="zi-dashboard-link" href={dashboard}>
          <span aria-hidden="true">←</span> Dashboard
        </a>
        <div className="zi-name">{site}</div>
        <nav aria-label="Identity">
          {sections.map((s) => (
            <a
              key={s.path}
              href={"#" + s.path}
              aria-current={s.path === section.path ? "page" : undefined}
            >
              {s.label}
            </a>
          ))}
        </nav>
        <a
          className="zi-public-link"
          href={portal}
          target="_blank"
          rel="noreferrer"
        >
          Open account portal ↗
        </a>
      </aside>
      <AdminSection
        key={section.path}
        section={section}
        application={section.path === "applications" ? application : undefined}
      />
    </div>
  );
}

function fieldLabel(key: string) {
  if (key === "id") return "ID";
  if (key === "wp_user_id") return "User ID";
  if (key === "redirects") return "Callback URLs";
  if (key === "enabled") return "Status";
  return key.replaceAll("_", " ").replace(/^./, (c) => c.toUpperCase());
}

// The applications API returns a JSON-encoded list and a database flag.
// Present the same values to search, the table and mobile cards, while
// keeping the original flag for the access action.
function fieldText(key: string, value: unknown, primaryOnly = false) {
  if (key === "enabled") return Number(value) === 1 ? "Enabled" : "Disabled";
  if (key === "redirects") {
    try {
      const urls = redirectsSchema.parse(
        typeof value === "string" ? JSON.parse(value) : value,
      );
      return urls.join(", ") || "None";
    } catch {
      return "Unavailable";
    }
  }
  if (key === "emails") {
    const emails = emailsSchema.safeParse(value);
    return emails.success
      ? emails.data
          .filter((e) => !primaryOnly || e.primary)
          .map((e) => e.email)
          .join(", ")
      : "";
  }
  return String(value ?? "");
}

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: "medium",
  timeStyle: "short",
});

function cellText(key: string, value: unknown, primaryOnly = false) {
  if (key.endsWith("_at") && value) {
    const date = new Date(Number(value) * 1000);
    if (!Number.isNaN(date.getTime())) return dateFormatter.format(date);
  }
  return fieldText(key, value, primaryOnly) || "—";
}

function initialView(path: string): ViewTable {
  try {
    const saved = localStorage.getItem("zi.admin.view." + path);
    if (saved) {
      const parsed = viewSchema.safeParse(JSON.parse(saved));
      if (parsed.success) return parsed.data;
    }
  } catch {
    // Missing storage permission and malformed preferences both use defaults.
  }
  return { type: "table", page: 1, perPage: 20, fields: [] };
}

function AdminSection({
  section,
  application,
}: {
  section: Section;
  application?: ReturnType<typeof useApplicationDraft>;
}) {
  const path = section.path;
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const registerButton = useRef<HTMLButtonElement>(null);
  const loadVersion = useRef(0);
  const [view, setView] = useState<ViewTable>(() => initialView(path));
  const narrow = useMediaQuery("(max-width: 600px)");
  async function load() {
    const version = ++loadVersion.current;
    setLoading(true);
    setError("");
    try {
      const data = await request(section.path);
      if (version !== loadVersion.current) return;
      setRows(
        Array.isArray(data)
          ? z.array(rowSchema).parse(data)
          : [rowSchema.parse(data)],
      );
    } catch (e) {
      if (version === loadVersion.current)
        setError(errorMessage(e, "Unable to load"));
    } finally {
      if (version === loadVersion.current) setLoading(false);
    }
  }
  useEffect(() => {
    // A registration can finish after leaving and returning to Applications.
    void load();
  }, [path, application?.revision]);
  const keys = section.keys;
  const visible = view.fields?.length ? view.fields : keys;
  const titleField = visible.includes("name") ? "name" : visible[0];
  const dates = useMemo(() => keys.filter((key) => key.endsWith("_at")), [keys]);
  // Typing in the register form re-renders this section: keep the fields, view and
  // filtered rows unless what they come from changed.
  const fields = useMemo<Field<Row>[]>(() => keys.map((key) => ({
    id: key,
    label: fieldLabel(key),
    enableSorting: true,
    enableGlobalSearch: !dates.includes(key),
    getValue: ({ item }) =>
      dates.includes(key) ? Number(item[key]) : fieldText(key, item[key]),
    render: ({ item }) => (
      <span className="zi-cell">
        {narrow && key !== titleField && (
          <span className="zi-field-label" aria-hidden="true">
            {fieldLabel(key)}
          </span>
        )}
        {cellText(key, item[key], !narrow)}
      </span>
    ),
  })), [keys, dates, narrow, titleField]);
  // Keep one set of actions, search and pagination across screen sizes.
  const current = useMemo<View>(() => narrow
    ? {
        ...view,
        type: "list",
        titleField,
        showTitle: visible.length === 1 || view.showTitle !== false,
        fields: visible.filter((key) => key !== titleField),
        layout: { density: view.layout?.density },
      }
    : {
        ...view,
        type: "table",
        fields: visible,
        layout: {
          density: view.layout?.density,
          styles: {
            name: { width: "24%" },
            id: { width: path === "people" ? "12%" : "25%" },
            enabled: { minWidth: "12ch" },
          },
        },
      }, [view, narrow, visible, titleField, path]);
  // DataViews searches and sorts getValue. Sort timestamps as numbers and
  // search the same localized labels people see, without a new column.
  const filtered = useMemo(() => {
    const queryFields = [...fields];
    if (current.search && dates.length) {
      queryFields.push({
        id: "localized-dates",
        enableGlobalSearch: true,
        getValue: ({ item }) => dates.map((key) => cellText(key, item[key])),
      });
    }
    return filterSortAndPaginate(rows, current, queryFields);
  }, [rows, current, fields, dates]);
  async function action(path: string, body: unknown, message: string) {
    try {
      await request(path, body);
      setNotice(message);
      await load();
    } catch (e) {
      setError(errorMessage(e, "Action failed"));
    }
  }
  return (
    <main>
      <header>
        <div>
          <div className="zi-breadcrumb">Identity / {section.label}</div>
          <h1 className="sp-ui-title">{section.label}</h1>
          <p>{section.description}</p>
        </div>
        <div>
          {application && (
            <Button
              {...buttonProps(application.open ? "secondary" : "primary")}
              ref={registerButton}
              aria-expanded={application.open}
              aria-controls={application.open ? "zi-register" : undefined}
              onClick={() => application.setOpen(!application.open)}
            >
              {application.open ? "Close form" : "Register application"}
            </Button>
          )}
          {section.path === "authentication" && (
            <Button
              {...buttonProps("secondary")}
              onClick={() =>
                void action(
                  "keys/rotate",
                  {},
                  "Signing key rotated. Previous keys overlap for ten minutes.",
                )
              }
            >
              Rotate signing key
            </Button>
          )}
        </div>
      </header>
      {error && (
        <div role="alert" className="zi-error">
          {error}
        </div>
      )}
      {notice && (
        <div role="status" className="zi-notice">
          {notice}
        </div>
      )}
      {application?.open && (
        <form
          id="zi-register"
          className="zi-form"
          onSubmit={async (event) => {
            event.preventDefault();
            setNotice("");
            if (await application.register()) {
              setNotice(
                "Application registered. Copy its client ID from the table.",
              );
              registerButton.current?.focus();
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && !event.defaultPrevented) {
              application.setOpen(false);
              registerButton.current?.focus();
            }
          }}
        >
          <h2>Register an application</h2>
          <p>Use the application's exact callback URL and origin.</p>
          {application.error && (
            <div role="alert" className="zi-error">
              {application.error}
            </div>
          )}
          <DataForm
            data={application.form}
            fields={[
              {
                id: "name",
                label: "Application name",
                type: "text",
                isDisabled: application.saving,
              },
              {
                id: "redirect_uri",
                label: "Callback URL",
                type: "text",
                isDisabled: application.saving,
              },
              {
                id: "origin",
                label: "Application origin",
                type: "text",
                isDisabled: application.saving,
              },
            ]}
            form={{
              layout: { type: "regular" },
              fields: ["name", "redirect_uri", "origin"],
            }}
            onChange={(changes) =>
              application.setForm((form) => ({ ...form, ...changes }))
            }
          />
          <Button
            type="submit"
            {...buttonProps("primary")}
            disabled={application.saving}
          >
            Register
          </Button>
        </form>
      )}
      {section.path === "authentication" ? (
        <AuthenticationPanel />
      ) : (
        <div className="zi-table">
          <DataViews
            data={filtered.data}
            fields={fields}
            view={current}
            onChangeView={(next) => {
              if (next.type !== "list" && next.type !== "table") return;
              const saved: ViewTable =
                next.type === "list"
                  ? {
                      ...view,
                      page: next.page,
                      perPage: next.perPage,
                      search: next.search,
                      sort: next.sort,
                      layout: next.layout,
                      // The list separates its title from the regular fields.
                      // Hiding it must not remove the corresponding table column.
                      showTitle: next.showTitle,
                      fields: [titleField, ...(next.fields ?? [])],
                    }
                  : next;
              setView(saved);
              try {
                localStorage.setItem(
                  "zi.admin.view." + path,
                  JSON.stringify(saved),
                );
              } catch {
                // The in-memory view still works when storage is disabled.
              }
            }}
            defaultLayouts={narrow ? { list: {} } : { table: {} }}
            paginationInfo={filtered.paginationInfo}
            isLoading={loading}
            getItemId={(item) => String(item.id ?? section.path)}
            actions={section.actions?.(action) ?? []}
          />
        </div>
      )}
      <div className="zi-table-foot">
        {rows.length} records · Live account data{" "}
        <Button
          {...buttonProps("ghost", "compact")}
          onClick={() => void load()}
        >
          Refresh
        </Button>
      </div>
    </main>
  );
}

function AuthenticationPanel() {
  const [data, setData] = useState<{
    providers: string[];
    email: { transport: string; diagnostics: string };
  } | null>(null);
  const [hooks, setHooks] = useState<
    { id: string; url: string; deliveries: Row[] }[]
  >([]);
  const [error, setError] = useState("");
  const [secret, setSecret] = useState("");
  async function load() {
    // Both requests at once; their answers are still read in this order.
    const authentication = request("authentication");
    const webhooks = request("webhooks");
    webhooks.catch(() => {});
    setData(
      z
        .object({
          providers: z.array(z.string()),
          email: z.object({ transport: z.string(), diagnostics: z.string() }),
        })
        .parse(await authentication),
    );
    setHooks(
      z
        .array(
          z.object({
            id: z.string(),
            url: z.string(),
            deliveries: z.array(rowSchema),
          }),
        )
        .parse(await webhooks),
    );
  }
  useEffect(() => {
    void load().catch((e) =>
      setError(errorMessage(e, "Unable to load authentication settings")),
    );
  }, []);
  return (
    <>
      {error && (
        <p role="alert" className="zi-error">
          {error}
        </p>
      )}
      <section className="zi-form">
        <h2>Sign-in methods</h2>
        <p>
          Email codes, passwords, passkeys and authenticator codes are
          available.
        </p>
        <p>
          External providers: {data?.providers.join(", ") || "None configured"}.
          Set SP_IDENTITY_GOOGLE_CLIENT_ID and SP_IDENTITY_GOOGLE_CLIENT_SECRET
          to enable Google, or SP_IDENTITY_OIDC_ISSUER,
          SP_IDENTITY_OIDC_CLIENT_ID, SP_IDENTITY_OIDC_CLIENT_SECRET and
          SP_IDENTITY_OIDC_NAME for another OpenID Connect provider.
        </p>
        <p>
          Email transport: {data?.email.transport}. {data?.email.diagnostics}
        </p>
      </section>
      <section className="zi-form">
        <h2>Signed webhooks</h2>
        <p>
          Receive account and session events. Failed deliveries retry up to
          eight times. Applications must still check live sessions.
        </p>
        {hooks.map((h) => (
          <div key={h.id}>
            <strong>{h.url}</strong>
            <Button
              {...buttonProps("danger")}
              onClick={() =>
                void request("webhooks/remove", { id: h.id })
                  .then(load)
                  .catch((e) => setError(errorMessage(e, "Removal failed")))
              }
            >
              Remove webhook
            </Button>
            <p>{h.deliveries.length} recent deliveries</p>
            {h.deliveries.slice(0, 5).map((d) => (
              <p key={String(d.id)}>
                Event {String(d.event_id)} ·{" "}
                {d.delivered_at ? "Delivered" : "Pending or exhausted"} ·
                attempts {String(d.attempts)} · HTTP {String(d.last_status)}
              </p>
            ))}
          </div>
        ))}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const values = new FormData(e.currentTarget);
            void request("webhooks", { url: String(values.get("url")) })
              .then((value) => {
                setSecret(z.object({ secret: z.string() }).parse(value).secret);
                return load();
              })
              .catch((e) => setError(errorMessage(e, "Registration failed")));
          }}
        >
          <InputControl
            label="Endpoint URL"
            name="url"
            type="url"
            placeholder="https://app.example/webhooks/identity"
            required
          />
          <Button type="submit" {...buttonProps("primary")}>
            Register webhook
          </Button>
        </form>
        {secret && (
          <div>
            <p>Copy this signing secret now. It will not be displayed again.</p>
            <code>{secret}</code>
            <Button {...buttonProps("secondary")} onClick={() => setSecret("")}>
              I saved the secret
            </Button>
          </div>
        )}
      </section>
    </>
  );
}
// DataViews mounts its menus next to the app. Scope the shared roles to
// this standalone screen so its portals pick up the same color scheme.
document.body.classList.add("sp-ui-root");
createRoot(root).render(
  <ThemeProvider cornerRadius="moderate">
    <Admin />
  </ThemeProvider>,
);
