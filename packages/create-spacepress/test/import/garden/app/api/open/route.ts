export async function GET(request: Request) { return Response.json({ theme: request.headers.get("x-theme") }); }
