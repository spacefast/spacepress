import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return NextResponse.json({ id, name: request.nextUrl.searchParams.get("name") ?? "world" });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  return NextResponse.json({ got: body }, { status: 201 });
}
