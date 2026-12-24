import type { RouteRequest } from "spacepress/server";

export const access = "anyone";

const cors = { "access-control-allow-origin": "https://other.example" };

// Another site's script asks this before it may send JSON.
export async function OPTIONS() {
  return { status: 204, headers: { ...cors, "access-control-allow-methods": "POST", "access-control-allow-headers": "content-type" } };
}

export async function POST(request: RouteRequest) {
  return { status: 200, headers: { ...cors, "content-type": "application/json" }, body: request.body };
}
