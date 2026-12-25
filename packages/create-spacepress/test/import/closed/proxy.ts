import { NextResponse, type NextRequest } from 'next/server';

export const config = { matcher: ['/members/:path*', '/bearbeitung-ü/:path*', '/logout', '/copies/:path*', '/docs/:file.html'] };

// Answers through a variable, reads its own cookies back from a header, and fails when `seed` isn't JSON.
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  if (request.nextUrl.pathname === '/logout') {
    response.cookies.delete('session');
    return NextResponse.redirect(new URL('/', request.url), { headers: response.headers });
  }
  // Hands the visitor's own headers back, and changes a copy of the request that this check doesn't read.
  if (request.nextUrl.pathname.startsWith('/copies')) {
    const headers = new Headers(request.headers);
    headers.set('x-path', request.nextUrl.pathname);
    const inner = request.clone();
    inner.headers.set('x-inside', '1');
    return request.headers.get('x-inside') === '1' || request.cookies.has('pass') ? NextResponse.next({ request: { headers } }) : new NextResponse('no copies', { status: 403, headers });
  }
  const seed = request.cookies.get('seed');
  if (seed) JSON.parse(seed.value);
  if (!request.cookies.has('pass')) response.cookies.set('blocked', '1');
  const answer = response.headers.get('set-cookie') ? new Response('members only', { status: 401 }) : response;
  return answer;
}
