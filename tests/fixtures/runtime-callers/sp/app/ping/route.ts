export const access = "anyone";

// An empty body is ``, whether given as undefined or null.
export function GET() {
  return new Response(undefined, { status: 201 });
}
export function POST() {
  return new Response(null, { status: 202 });
}
