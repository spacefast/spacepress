import { defineConfig, mutation } from "spacepress";

// Each action calls fetch() and reports what a handler sees, or the refusal code.
export const get = mutation({ access: "anyone" }, async (_ctx, input: { url: string }) => {
  const response = await fetch(input.url);
  return {
    status: response.status,
    statusText: response.statusText,
    ok: response.ok,
    url: response.url,
    redirected: response.redirected,
    type: response.headers.get("content-type"),
    origin: response.headers.get("X-Origin"),
    cookie: response.headers.has("set-cookie"),
    body: await response.text(),
  };
});

export const manual = mutation({ access: "anyone" }, async (_ctx, input: { url: string; mode: string }) => {
  const response = await fetch(input.url, { redirect: input.mode === "manual" ? "manual" : "error" });
  return { status: response.status, location: response.headers.get("location") };
});

export const form = mutation({ access: "anyone" }, async (_ctx, input: { url: string }) => {
  const response = await fetch(input.url, { method: "POST", headers: [["x-pair", "1"]], body: new URLSearchParams({ q: "a b" }) });
  return (await response.json()) as { received: string };
});

export const post = mutation({ access: "anyone" }, async (_ctx, input: { url: string; payload: string }) => {
  const response = await fetch(input.url, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: "Bearer lane-token", cookie: "lane=1", host: "evil.test" },
    body: input.payload,
  });
  // Whatever the receiver answered: the echo of a JSON post, or a redirect's echo of what it was sent.
  const data = (await response.json()) as Record<string, string | null>;
  return { status: response.status, data };
});

export default defineConfig({
  name: "fetch-lane",
});
