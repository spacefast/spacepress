import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = ({ params, request, redirect }) => {
  if (params.slug === 'old') return redirect('/guide/', 307);
  const name = new URL(request.url).searchParams.get('name');
  return Response.json({ slug: params.slug, name, source: request.headers.get('X-Source') });
};

export async function POST({ request: req, params: route }) {
  const value = await req.json();
  return Response.json({ slug: route.slug, value }, { status: 201, headers: { 'X-Route': 'trails' } });
}
