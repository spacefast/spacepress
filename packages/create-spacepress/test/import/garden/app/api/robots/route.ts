export function GET() { return new Response("User-agent: *\nDisallow: /members\n", { headers: { "content-type": "text/plain; charset=utf-8" } }); }
