import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // Check if accessing admin routes
    if (request.nextUrl.pathname.startsWith('/dashboardadmin')) {
        // Skip login page
        if (request.nextUrl.pathname === '/dashboardadmin/login') {
            return NextResponse.next();
        }

        const authCookie = request.cookies.get('admin_authenticated');

        if (!authCookie || authCookie.value !== 'true') {
            return NextResponse.redirect(new URL('/dashboardadmin/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: '/dashboardadmin/:path*',
};
