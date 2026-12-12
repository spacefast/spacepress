import { fireEvent, render, screen } from "@testing-library/react";
import { SpacePressAdmin, type AdminDestination } from "./SpacePressAdmin.js";

const items: AdminDestination[] = [
  { path: "/types/post/edit/7", label: "Draft & notes", section: "recent" },
  { path: "/design/styles", label: "Styles", section: "design" },
];
const href = (path: string) => "/blog/wp-admin/new" + path;

test("hosts own ordinary navigation while destinations remain usable as links", () => {
  const routes: string[] = [];
  render(<SpacePressAdmin items={items} href={href} canCreatePost onNavigate={path => routes.push(path)} />);
  const styles = screen.getByRole("link", { name: "Styles" });
  expect(styles.getAttribute("href")).toBe("/blog/wp-admin/new/design/styles");
  expect(fireEvent.click(styles, { metaKey: true })).toBe(true);
  fireEvent.click(screen.getByRole("link", { name: "New Post" }));
  fireEvent.click(screen.getByRole("link", { name: "Draft & notes" }));
  fireEvent.click(styles);
  expect(routes).toEqual(["/types/post/new", "/types/post/edit/7", "/design/styles"]);
});

test("the host names the heading and navigation landmark together", () => {
  render(<SpacePressAdmin items={items} href={href} title="Site Tools" />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Site Tools");
  expect(screen.getByRole("navigation").getAttribute("aria-label")).toBe("Site Tools");
});

test("permissions determine available shortcuts and empty groups disappear", () => {
  render(<SpacePressAdmin items={[]} href={href} />);
  expect(screen.queryAllByRole("link")).toEqual([]);
  expect(screen.getAllByRole("heading").map(h => h.textContent)).toEqual(["SpacePress"]);
  expect(screen.getByText(/no tools/).tagName).toBe("P");
});
