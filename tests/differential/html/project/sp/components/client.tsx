"use client";
// Generator B parity: the first render of client components, compared with React once the
// compiler's own `data-wp-*` attributes and text spans are set aside.
import { useState } from "react";

export function Counter({ start, label }: { start: number; label: string }) {
  const [count, setCount] = useState(start);
  const [busy, setBusy] = useState(false);
  const text = count === 1 ? "1 click" : `${count} clicks`;
  return (
    <div className={busy ? "busy" : "idle"}>
      <p>{label}: {text}</p>
      <button disabled={busy} onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setBusy(!busy)}>toggle</button>
      <span>{count}</span>
    </div>
  );
}

export function Styled({ color, on }: { color: string; on: boolean }) {
  const [size, setSize] = useState(12);
  return (
    <section className={{ active: on }.active ? "active" : ""} style={{ color, fontSize: size }} title={`${size}px`} aria-pressed={on}>
      <b>{size * 2}</b> {color}
      <input value={color} readOnly onInput={() => setSize(size + 1)} />
    </section>
  );
}

type Book = { id: number; title: string };

// A reactive list and conditionals: the server renders the items and the shown branch, then the
// `<template>`s the browser re-renders from, which parity sets aside.
export function Shelf({ books: initial, open: shown }: { books: Book[]; open: boolean }) {
  const [books, setBooks] = useState(initial);
  const [open, setOpen] = useState(shown);
  return (
    <section>
      <button onClick={() => setBooks(books.slice(1))}>fewer</button>
      <button onClick={() => setOpen(!open)}>toggle</button>
      {open && <p>open</p>}
      {books.length === 0 ? <em>empty</em> : <strong>{books.length} books</strong>}
      <ol>
        {books.map((book) => <li key={book.id} data-id={book.id}>{book.title}<input type="checkbox" checked={open} readOnly /></li>)}
      </ol>
      <ul>{books.map((book) => <li key={book.id}><b>{book.title}</b></li>)}</ul>
    </section>
  );
}

type Group = { key: string; items: { key: string; label: string }[]; extra?: string[] };

const BRAND = "navy";
const g = "after-list";

// Callbacks, fragments, optional chaining and scoped list items inside a reactive list: the
// `<template>` has no item on the server, so the browser computes every item-dependent expression.
export function Tally({ groups, done: initial }: { groups: Group[]; done: string[] }) {
  const [done, setDone] = useState(initial);
  const reload = () => {
    location.reload();
  };
  return (
    <section>
      <button onClick={() => setDone([])}>clear</button>
      <button onClick={reload}>reload</button>
      {groups.map((g) => (
        <div
          key={g.key}
          title={g.items.some((it) => done.includes(it.key)) ? "started" : "new"}
          style={{ color: BRAND, opacity: g.items.some((it) => done.includes(it.key)) ? 1 : 0.5 }}
        >
          <>
            <b>{g.items.filter((it) => done.includes(it.key)).length}/{g.items.length}</b>
            <i>
              {g.items.reduce((acc, it) => {
                const hit = done.includes(it.key);
                return hit ? acc + 1 : acc;
              }, 0)}
            </i>
            <u>
              {g.items.filter(function (it) {
                return done.includes(it.key);
              }).length}
            </u>
            <em>
              {(() => {
                const n = g.items.filter((it) => done.includes(it.key)).length;
                return `${g.key}:${n}`;
              })()}
            </em>
          </>
          <ul>
            {g.items.filter((it) => done.includes(it.key)).map((it) => <li key={it.key}>{it.label}</li>)}
          </ul>
          <p>{g.extra?.map((tag) => <span key={tag}>{tag}</span>)}</p>
        </div>
      ))}
      <small>{g}</small>
    </section>
  );
}
