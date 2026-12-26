import type { ProxyResult, RouteRequest } from "spacepress/app";
import { cookies, headers } from "spacepress/server";

export const answers: ProxyResult[] = [
  undefined,
  new Response("no", { status: 401 }),
  { status: 307, headers: { location: "/login" } },
  { rewrite: "/other", headers: [["set-cookie", "a=1"], ["set-cookie", "b=2"]] },
];
export async function proxy(request: RouteRequest): Promise<ProxyResult> {
  return { requestHeaders: { ...request.headers, "x-theme": "dark" } };
}
export const theme: string | null = headers().get("x-theme");
const read = (sent: Headers): string | null => sent.get("x-theme");
export const passedOn: string | null = read(headers());
export const copied: Headers = new Headers(headers());
export const session: string | undefined = cookies().get("session")?.value;

// @ts-expect-error a header value is text
export const wrong: ProxyResult = { headers: { "x-count": 1 } };
// @ts-expect-error the request's cookies are read, not set
cookies().set("a", "1");
