import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

import { NextRequest } from 'next/server';

const handleRequest = createMiddleware(routing);

export function proxy(request: NextRequest) {
    return handleRequest(request);
}

export const config = {
    // Match only internationalized pathnames
    matcher: [
        '/',
        '/(vi|en)/:path*',
        '/((?!_next|_vercel|.*\\..*|studio).*)'
    ]
};
