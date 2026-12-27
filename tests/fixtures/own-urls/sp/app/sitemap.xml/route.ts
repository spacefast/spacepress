export const access = "anyone";

export function GET() {
  return new Response("<urlset/>", { headers: { "content-type": "application/xml" } });
}
