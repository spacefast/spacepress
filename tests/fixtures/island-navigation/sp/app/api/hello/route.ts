export const access = "anyone";

export function GET() {
  return Response.json({ hello: "file" });
}
