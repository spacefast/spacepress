import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { lightRoutes, matches } from './lib/routes';

export const config = { matcher: ['/((?!api|_next/static|favicon.ico|robots.txt|.*\\.md$).*)'] };

function isLight(pathname: string): boolean {
  return lightRoutes.some(matches(pathname));
}

export default function proxy(request: NextRequest) {
  if (request.headers.get('accept')?.includes('text/markdown')) return NextResponse.next();
  const { pathname } = request.nextUrl;
  if (pathname.toLowerCase().startsWith('/members') && request.cookies.get('pass')?.value !== 'yes') {
    const url = request.nextUrl.clone();
    url.pathname = '/open';
    url.search = `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(url);
  }
  if (pathname === '/beds/members-bed' && request.cookies.get('pass')?.value !== 'yes') return NextResponse.redirect(new URL('/open', request.url));
  if (pathname === '/closed') return new NextResponse('closed', { status: 403 });
  if (pathname === '/alias') return NextResponse.rewrite(new URL('/blog/alias', request.url));
  const cookie = request.cookies.get('seed');
  const seed = cookie ? JSON.parse(cookie.value).id : 'new';
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-theme', isLight(pathname) ? 'light' : 'dark');
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.cookies.set('seed', JSON.stringify({ id: seed }));
  return response;
}

export { proxy };
