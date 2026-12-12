// Shared lazy singleton loader for the in-browser Rust/OXC WASM compiler and playground catalog.
// Both <sp-play> and <sp-sandbox> reuse the same instantiated compiler so compiler.wasm is fetched once.
import { Compiler } from "../lib/compiler.ts";

const base = new URL(".", import.meta.url);
let compilerPromise;
let playDataPromise;

export function loadCompiler() {
  compilerPromise ??= Compiler.load(fetch(new URL("compiler.wasm", base)));
  return compilerPromise;
}

async function fetchCatalog() {
  let response = await fetch(new URL("play-data-v2.json", base));
  // A tab can outlive a rollback to a release with only the text catalog.
  if (response.status === 404) response = await fetch(new URL("play-data.json", base));
  if (!response.ok) throw new Error(`Could not load playground data (HTTP ${response.status})`);
  return response.json();
}

export function loadPlayData() {
  playDataPromise ??= fetchCatalog();
  return playDataPromise;
}

export function loadAll() {
  return Promise.all([loadCompiler(), loadPlayData()]).then(([compiler, data]) => ({ compiler, data }));
}
