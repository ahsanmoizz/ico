import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Routes that demand an authenticated session
const protectedRoutes = ['/portal'];

// Routes that should NOT be accessible if already logged in
const authRoutes = ['/login', '/register'];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Extract token. In production, this assumes the backend sets an HttpOnly cookie named 'accessToken'
  // Alternatively, the frontend might store it in a standard cookie
  const token = request.cookies.get('accessToken')?.value;

  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
  const isAuthRoute = authRoutes.some(route => pathname.startsWith(route));

  if (isProtectedRoute && !token) {
    // Redirect unauthenticated traffic attempting to reach the portal back to login
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthRoute && token) {
    // Redirect already authenticated users away from login/register screens
    return NextResponse.redirect(new URL('/portal', request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Apply middleware only to protected areas to preserve static optimization elsewhere
  matcher: ['/portal/:path*', '/login', '/register'],
};
