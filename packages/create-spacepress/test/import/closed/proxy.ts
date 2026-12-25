import { NextResponse, type NextRequest } from 'next/server';

export const config = { matcher: ['/members/:path*', '/bearbeitung-ü/:path*', '/logout'] };

// Answers through a variable, reads its own cookies back from a header, and fails when `seed` isn't JSON.
export function proxy(request: NextRequest) {
  const response = NextResponse.next();
  if (request.nextUrl.pathname === '/logout') {
    response.cookies.delete('session');
    return NextResponse.redirect(new URL('/', request.url), { headers: response.headers });
  }
  const seed = request.cookies.get('seed');
  if (seed) JSON.parse(seed.value);
  if (!request.cookies.has('pass')) response.cookies.set('blocked', '1');
  const answer = response.headers.get('set-cookie') ? new Response('members only', { status: 401 }) : response;
  return answer;
}
