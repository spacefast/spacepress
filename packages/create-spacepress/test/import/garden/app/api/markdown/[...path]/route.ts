export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  return new Response(`# ${path.join('/')}\n`, { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
}
