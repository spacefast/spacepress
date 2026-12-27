import { act, fireEvent, render, screen, within } from "@testing-library/react";

import { SectionFields, type ContentField, type SectionFieldsProps } from "./components/SectionFields.js";

const text = (label: string): ContentField => ({ kind: "text", label });
const fields: Record<string, ContentField> = {
  heading_1: text("Heading"), text_1: text("Text"), text_2: text("Text"), link_url_1: { kind: "url", label: "Link URL" }, link_text_1: text("Link text"),
  heading_2: text("Heading"), plans: { kind: "list", label: "Plans", minItems: 1, item: { kind: "object", fields: { title: text("Title") }, required: ["title"] } },
};
const props: SectionFieldsProps = {
  fields,
  sections: [[["heading_1"], ["text_1", "text_2"], ["link_url_1", "link_text_1"]], [["heading_2"], ["plans"]]],
  required: Object.keys(fields),
  values: { heading_1: "Open studio", text_1: "Start", text_2: "today", link_url_1: "/go", link_text_1: "Go", heading_2: "Plans we offer", plans: [{ title: "Solo" }] },
  onChange: jest.fn(),
  createItem: () => ({ title: "" }),
  renderMedia: () => null,
};

it("lists sections by their own words, then shows one section's fields", () => {
  const onReveal = jest.fn();
  render(<SectionFields {...props} onReveal={onReveal} />);
  const outline = within(screen.getByRole("list", { name: "Page sections" }));
  expect(outline.getAllByRole("button").map((row) => row.textContent)).toEqual(["Open studioStart today", "Plans we offerSolo"]);
  expect(screen.queryByRole("textbox")).toBeNull();
  fireEvent.click(outline.getByText("Open studio"));
  expect(onReveal).toHaveBeenCalledWith(["heading_1", "text_1", "text_2", "link_url_1", "link_text_1"]);
  expect(screen.getByRole("heading", { name: "Open studio" })).toHaveFocus();
  expect(screen.getByLabelText("Heading")).toHaveValue("Open studio");
  expect(screen.queryByLabelText("Title")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Next section" }));
  expect(screen.getByLabelText("Title")).toHaveValue("Solo");
  fireEvent.click(screen.getByRole("button", { name: "All sections" }));
  expect(screen.getByRole("button", { name: /Plans we offer/ })).toHaveFocus();
});

it("names a section by what it says and not by its picture", () => {
  const people: Record<string, ContentField> = {
    face: { kind: "media", label: "Image" }, face_alt: text("Image alt"), name: text("Heading"), job: text("Paragraph"), pier: { kind: "media", label: "Image" }, pier_alt: text("Image alt"),
  };
  render(<SectionFields {...props} fields={people} sections={[[["face", "face_alt"], ["name"], ["job"]], [["pier", "pier_alt"]]]}
    values={{ face: "/a.svg", face_alt: "Ada Wu", name: "Ada Wu", job: "Growing a small team", pier: "/b.svg", pier_alt: "A pier at night" }} />);
  const rows = within(screen.getByRole("list", { name: "Page sections" })).getAllByRole("button");
  // A picture says what a section is only where nothing else does.
  expect(rows.map((row) => row.textContent)).toEqual(["Ada WuGrowing a small team", "A pier at night"]);
});

it("edits one sentence in one box without merging its stored pieces", () => {
  const onChange = jest.fn();
  render(<SectionFields {...props} onChange={onChange} active={{ path: "text_2" }} />);
  const sentence = within(screen.getByRole("group", { name: "Text" }));
  expect(sentence.getAllByRole("textbox").map((part) => (part as HTMLTextAreaElement).value)).toEqual(["Start", "today"]);
  const part = sentence.getByRole("textbox", { name: "Text, part 2 of 2" });
  expect(part).toHaveAttribute("data-active");
  fireEvent.change(part, { target: { value: "now" } });
  expect(onChange).toHaveBeenLastCalledWith("text_2", "now");
});

it("opens the section of the element chosen on the page and edits its list", () => {
  const onChange = jest.fn();
  render(<SectionFields {...props} onChange={onChange} active={{ path: "plans.0.title" }} />);
  expect(screen.getByRole("button", { name: "Remove Plans 1" })).toHaveAttribute("aria-disabled", "true");
  fireEvent.click(screen.getByRole("button", { name: "Add" }));
  expect(onChange).toHaveBeenLastCalledWith("plans", [{ title: "Solo" }, { title: "" }]);
  fireEvent.change(screen.getByLabelText("Title"), { target: { value: "Team" } });
  expect(onChange).toHaveBeenLastCalledWith("plans.0.title", "Team");
});

it("says when the chosen text isn't a field", () => {
  const { rerender } = render(<SectionFields {...props} active={{ path: null }} />);
  expect(screen.getByText("The text you selected is set in the page's code.")).toBeInTheDocument();
  rerender(<SectionFields {...props} active={{ path: "heading_1" }} />);
  expect(screen.queryByText(/set in the page's code/)).toBeNull();
  expect(screen.getByLabelText("Heading")).toHaveValue("Open studio");
  // The last section's fields would pass for those of the text just chosen.
  rerender(<SectionFields {...props} active={{ path: null }} />);
  expect(screen.queryByLabelText("Heading")).toBeNull();
  expect(screen.getByRole("list", { name: "Page sections" })).toBeInTheDocument();
});

describe("content that other pages show too", () => {
  const shared = { name: "Closing banner", where: "Also on 3 other pages", pages: ["/es/", "/pricing/", "/story/"] };
  const mixed = { ...fields, link_url_1: { ...fields.link_url_1!, shared }, link_text_1: { ...fields.link_text_1!, shared } };

  it("stands apart from the page's own, with its name and pages", () => {
    render(<SectionFields {...props} fields={mixed} active={{ path: "heading_1" }} />);
    const group = screen.getByRole("region", { name: "Closing banner" });
    expect(within(group).getByText("Also on 3 other pages")).toBeInTheDocument();
    expect(within(group).getAllByRole("listitem", { hidden: true }).map((page) => page.textContent)).toEqual(shared.pages);
    expect(within(group).getByLabelText("Link text")).toHaveValue("Go");
    expect(within(group).queryByLabelText("Heading")).toBeNull();
    expect(screen.getByLabelText("Heading")).toHaveValue("Open studio");
  });

  it("is one group with every page of the texts in it, and the host's controls", () => {
    const all = { where: "Also on 4 other pages", pages: ["/es/", "/members/", "/pricing/", "/story/"] };
    const names = { ...mixed, link_url_1: { ...mixed.link_url_1, shared: { ...shared, id: 11, all } }, link_text_1: { ...mixed.link_text_1, shared: { ...shared, id: 11, where: "Also on /members/", pages: ["/members/"], all } } };
    render(<SectionFields {...props} fields={names} active={{ path: "heading_1" }} renderShared={({ id, name }) => <button type="button">{`History of ${name} ${id}`}</button>} />);
    const group = screen.getByRole("region", { name: "Closing banner" });
    expect(within(group).getByText(all.where)).toBeInTheDocument();
    expect(within(group).getByRole("button", { name: "History of Closing banner 11" })).toBeInTheDocument();
  });

  it("keeps two of the same name apart", () => {
    const named = (id: number) => ({ ...shared, id });
    const two = { ...mixed, link_url_1: { ...mixed.link_url_1, shared: named(11) }, link_text_1: { ...mixed.link_text_1, shared: named(12) } };
    render(<SectionFields {...props} fields={two} active={{ path: "heading_1" }} renderShared={({ id }) => <button type="button">{`History ${id}`}</button>} />);
    expect(screen.getAllByRole("region", { name: "Closing banner" }).map((group) => within(group).getByRole("button", { name: /^History/ }).textContent)).toEqual(["History 11", "History 12"]);
  });

  it("is marked in the outline where it is a whole section", () => {
    render(<SectionFields {...props} fields={{ ...mixed, heading_2: { ...fields.heading_2!, shared }, plans: { ...fields.plans!, shared } }} />);
    const [own, whole] = within(screen.getByRole("list", { name: "Page sections" })).getAllByRole("button");
    expect(within(own!).queryByRole("img", { name: "Shared content" })).toBeNull();
    expect(within(whole!).getByRole("img", { name: "Shared content" })).toBeInTheDocument();
  });

  it("is not marked where a change shows on this page alone", () => {
    // The page can use one branch of a shared file, such as one language, that no other page shows.
    const alone = { ...shared, where: "Only on this page", pages: [], alone: true };
    const list = (heading: typeof shared) => <SectionFields {...props} fields={{ ...fields, heading_2: { ...fields.heading_2!, shared: heading }, plans: { ...fields.plans!, shared: alone } }} />;
    const { rerender } = render(list(alone));
    expect(screen.queryByRole("img", { name: "Shared content" })).toBeNull();
    rerender(list(shared));
    expect(screen.getByRole("img", { name: "Shared content" })).toBeInTheDocument();
  });
});

it("says when saved edits wait because the code changed, even with nothing else to edit", () => {
  const { rerender } = render(<SectionFields {...props} held={["Closing banner"]} />);
  expect(screen.getByText(/^Saved edits to Closing banner/)).toBeInTheDocument();
  rerender(<SectionFields {...props} fields={{}} sections={[]} held={["Closing banner"]} />);
  expect(screen.getByText(/^Saved edits to Closing banner/)).toBeInTheDocument();
});

it("skips the outline for one section and keeps fields a build left out of its sections", () => {
  const { rerender } = render(<SectionFields {...props} fields={{ title: text("Title") }} sections={[]} values={{ title: "Card" }} />);
  expect(screen.getByLabelText("Title")).toHaveValue("Card");
  rerender(<SectionFields {...props} sections={[[["heading_1"]]]} />);
  expect(within(screen.getByRole("list", { name: "Page sections" })).getAllByRole("button")).toHaveLength(2);
});

it("keeps a matched field editable while its text changes", () => {
  const many = Object.fromEntries(Array.from({ length: 10 }, (_, i) => [`line${i}`, text(`Line ${i}`)]));
  const form = (value: string) => <SectionFields {...props} fields={many} sections={[]} values={{ line8: value }} onFocusField={() => {}} />;
  const { rerender } = render(form("Old headline"));
  const search = screen.getByLabelText("Find a field");
  fireEvent.change(search, { target: { value: "HEADLINE" } });
  expect(screen.queryByLabelText("Line 1")).toBeNull();
  const match = screen.getByLabelText("Line 8");
  act(() => match.focus());
  rerender(form("New title"));
  expect(match).toHaveFocus();
  expect(match).toHaveValue("New title");
  fireEvent.change(search, { target: { value: "Line 1" } });
  expect(screen.getByLabelText("Line 1")).toBeVisible();
  fireEvent.change(search, { target: { value: "missing" } });
  expect(screen.getByText("No matching fields.")).toBeVisible();
  fireEvent.change(search, { target: { value: "" } });
  expect(screen.getByLabelText("Line 8")).toHaveValue("New title");
});
