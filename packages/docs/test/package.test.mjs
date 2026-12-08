import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { searchEntries } from "../src/entries.ts";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("searchEntries lists every page under its top-level section", () => {
  const tree = [
    { title: "Introduction", href: "/docs/introduction", children: [] },
    {
      title: "Guides",
      href: "/docs/guides",
      children: [
        { title: "Writing", href: "/docs/guides/writing", children: [{ title: "Tables", href: "/docs/guides/writing/tables", children: [] }] },
      ],
    },
  ];
  assert.deepEqual(searchEntries(tree, { "/docs/guides/writing": "How pages are written" }), [
    { title: "Introduction", href: "/docs/introduction", section: "Introduction", description: "" },
    { title: "Guides", href: "/docs/guides", section: "Guides", description: "" },
    { title: "Writing", href: "/docs/guides/writing", section: "Guides", description: "How pages are written" },
    { title: "Tables", href: "/docs/guides/writing/tables", section: "Guides", description: "" },
  ]);
});

