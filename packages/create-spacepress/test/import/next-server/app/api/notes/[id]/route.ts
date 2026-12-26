import { NextResponse as Reply, type NextRequest } from "next/server";

type Context = { params: Promise<{ id: string }> };

export async function GET(request: NextRequest, { params: note }: Context) {
  const { id } = await note;
  const { searchParams } = request.nextUrl;
  return Reply.json({
    id,
    path: request.nextUrl.pathname,
    view: searchParams.get("view"),
    shelf: request.cookies.get("shelf")?.value ?? "guest",
    translated: request.headers.has("X-Language"),
  }, { headers: { "x-note": id } });
}

export async function POST(request: NextRequest, context: Context) {
  const { id } = await context.params;
  const data: { title: string } = await request.json();
  return Reply.json({ id, title: data.title, language: request.headers.get("X-Language") },
    { status: 201, headers: { "x-note": id } });
}
