export const access = "anyone";

export function GET() {
  return new Response("User-agent: *\nDisallow: /private\n", { headers: { "content-type": "text/plain" } });
}
