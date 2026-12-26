import { fireEvent, render, screen, within } from "@testing-library/react";
import { adminSections, SpacePressAdmin, type AdminDestination } from "./SpacePressAdmin.js";

const items: AdminDestination[] = [
  { path: "/types/post/edit/7", label: "Draft & notes", section: "recent" },
  { path: "/design/styles", label: "Styles", section: "design" },
];
const href = (path: string) => "/blog/wp-admin/new" + path;

test("hosts own ordinary navigation while destinations remain usable as links", () => {
  const routes: string[] = [];
  render(<SpacePressAdmin items={items} href={href} actions={[{ label: "New Event", path: "/collections/events/-/new" }]} onNavigate={path => routes.push(path)} />);
  const styles = screen.getByRole("link", { name: "Styles" });
  expect(styles.getAttribute("href")).toBe("/blog/wp-admin/new/design/styles");
  // Observe the event after React, then prevent jsdom from leaving the page.
  let modifiedWasHandled = true;
  document.addEventListener("click", event => {
    modifiedWasHandled = event.defaultPrevented;
    event.preventDefault();
  }, { once: true });
  fireEvent.click(styles, { metaKey: true });
  expect(modifiedWasHandled).toBe(false);
  fireEvent.click(screen.getByRole("link", { name: "New Event" }));
  fireEvent.click(screen.getByRole("link", { name: "Draft & notes" }));
  fireEvent.click(styles);
  expect(routes).toEqual(["/collections/events/-/new", "/types/post/edit/7", "/design/styles"]);
});

test("the host names the heading and navigation landmark together", () => {
  render(<SpacePressAdmin items={items} href={href} title="Content" />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Content");
  expect(screen.getByRole("navigation").getAttribute("aria-label")).toBe("Content");
});

test("permissions determine available shortcuts and empty groups disappear", () => {
  render(<SpacePressAdmin items={[]} href={href} />);
  expect(screen.queryAllByRole("link")).toEqual([]);
  expect(screen.getAllByRole("heading").map(h => h.textContent)).toEqual(["SpacePress"]);
  expect(screen.getByText(/no tools/).tagName).toBe("P");
});

test("localized headings keep their icons and the create menu uses only supplied actions", async () => {
  const labels = { ...adminSections, design: "Diseño", create: "Crear", empty: "Sin herramientas" };
  const actions = [
    { label: "Nuevo evento", path: "/collections/events/-/new" },
    { label: "Nueva página", path: "/types/page/new" },
  ];
  const view = render(<SpacePressAdmin items={items} href={href} labels={labels} actions={actions} />);
  expect(screen.getByRole("region", { name: "Diseño" }).querySelector("h2 svg")).not.toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Crear" }));
  for (const action of actions) {
    expect((await screen.findByRole("link", { name: action.label })).getAttribute("href")).toBe(href(action.path));
  }
  view.rerender(<SpacePressAdmin items={[]} href={href} labels={labels} />);
  expect(screen.getByText("Sin herramientas").tagName).toBe("P");
  expect(screen.queryByRole("button")).toBeNull();
});

test("Space Pages opens the canvas and Data keeps record destinations with legacy host labels", () => {
  const labels = { content: "Content", recent: "Recent", design: "Design", manage: "Manage", collections: "Collections", create: "Create", empty: "Empty" };
  render(<SpacePressAdmin href={href} labels={labels} items={[
    { path: "/types/post/list", label: "Blog", section: "data" },
    { path: "/collections/orders", label: "Orders", section: "data" },
    { path: "/edit-page/", label: "Open Space Canvas", section: "pages" },
  ]} />);
  expect(screen.getAllByRole("heading", { level: 2 }).map(h => h.textContent)).toEqual(["Space Pages", "Data"]);
  const pages = within(screen.getByRole("region", { name: "Space Pages" }));
  expect(pages.getByRole("link", { name: "Open Space Canvas" }).getAttribute("href")).toBe(href("/edit-page/"));
  const data = within(screen.getByRole("region", { name: "Data" }));
  expect(data.getAllByRole("link").map(link => link.getAttribute("href"))).toEqual([href("/types/post/list"), href("/collections/orders")]);
});
