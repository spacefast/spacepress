import { test } from "node:test";
import assert from "node:assert/strict";

import { Fragment, createElement, jsx, jsxDEV, jsxs, toContentNodes } from "../../src/jsx-runtime.ts";
import { Block } from "../../src/index.ts";
import { ContentError } from "../../src/diagnostics.ts";
import { text } from "./helpers.ts";

test("an HTML tag becomes an element node with its props and normalized children", () => {
  const node = jsxs("p", { class: "lead", children: ["a ", jsx("strong", { children: "b" }), 1, null, false, undefined, [" c"]] });
  assert.deepEqual(node, {
    kind: "element",
    tag: "p",
    props: { class: "lead" },
    children: [text("a "), { kind: "element", tag: "strong", props: {}, children: [text("b")] }, text("1"), text(" c")],
  });
});

test("a fragment's children splice into the parent, and toContentNodes flattens arrays", () => {
  const node = jsx("div", { children: jsxs(Fragment, { children: [jsx("h1", {}), jsx("p", {})] }) });
  assert.deepEqual((node as { children: { tag: string }[] }).children.map((c) => c.tag), ["h1", "p"]);
  assert.deepEqual(toContentNodes([jsx("p", {}), [jsx("hr", {}), "x"]]).map((n) => (n.kind === "text" ? "text" : (n as { tag: string }).tag)), ["p", "hr", "text"]);
});

test("JSX under a root a component built without JSX still remembers the call site", () => {
  const source = { fileName: "/t/a.tsx", lineNumber: 7, columnNumber: 5 };
  const inner = { fileName: "/t/card.tsx", lineNumber: 3, columnNumber: 3 };
  const Card = () => Block({ name: "acme/card", children: jsxDEV("p", {}, undefined, false, inner) });
  const fromCard = jsxDEV(Card, {}, undefined, false, source);
  const usedAt = { file: "/t/a.tsx", line: 7, column: 5 };
  assert.deepEqual(fromCard.kind === "block" ? fromCard.loc : null, usedAt);
  const child = fromCard.kind === "block" ? fromCard.inner[0] : null;
  assert.deepEqual(child?.kind === "element" ? child.loc : null, { file: "/t/card.tsx", line: 3, column: 3, usedAt });
});

test("the same error thrown from two call sites names each call site, not the first", () => {
  let cached: unknown;
  const Card = () => {
    try {
      return createElement("p", null, new Date(0));
    } catch (error) {
      cached ??= error;
      throw cached;
    }
  };
  const at = (line: number) => ({ fileName: "/page.tsx", lineNumber: line, columnNumber: 3 });
  const calledFrom = (line: number) => {
    try {
      jsxDEV(Card, {}, undefined, false, at(line));
    } catch (error) {
      return (error as ContentError).calledFrom?.line;
    }
    return undefined;
  };
  assert.deepEqual([calledFrom(7), calledFrom(19)], [7, 19]);
});

test("a hole in a returned node's children is refused as not content", () => {
  assert.throws(() => toContentNodes({ kind: "element", tag: "p", props: {}, children: Array(1) }), (e: unknown) => e instanceof ContentError && e.code === "not_content");
  assert.throws(() => toContentNodes({ kind: "block", blockName: "core/group", attrs: {}, inner: Array(2) }), (e: unknown) => e instanceof ContentError && e.code === "not_content");
});

test("a malformed node anywhere in a returned tree is refused as not content", () => {
  assert.throws(() => toContentNodes({ kind: "element", tag: "p", props: {}, children: [{ kind: "text" }] }), (e: unknown) => e instanceof ContentError && e.code === "not_content");
  assert.throws(() => toContentNodes({ kind: "block", blockName: "core/group", attrs: {}, inner: [null] }), (e: unknown) => e instanceof ContentError && e.code === "not_content");
});

test("a value that is not a tag, a component or a fragment is refused as an element type", () => {
  assert.throws(() => jsx(42 as unknown as string, {}), (error: unknown) => error instanceof ContentError && error.code === "not_content");
});
