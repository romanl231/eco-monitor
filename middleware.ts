import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const start = Date.now();
  const { pathname, search } = req.nextUrl;
  const method = req.method;
  const userAgent = req.headers.get('user-agent') ?? 'unknown';

  const response = NextResponse.next();

  const duration = Date.now() - start;

  // Middleware у Next.js виконується на Edge Runtime — console замість pino
  console.log(JSON.stringify({
    level: 'info',
    time: new Date().toISOString(),
    method,
    url: pathname + search,
    duration_ms: duration,
    userAgent,
    status: response.status,
  }));

  return response;
}

// Логувати тільки API, не статику
export const config = {
  matcher: ['/api/:path*', '/((?!_next/static|_next/image|favicon.ico).*)'],
};