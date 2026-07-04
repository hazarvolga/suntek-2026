import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { detectPreferredLocale } from '@/lib/locale';

export function proxy(request: NextRequest) {
  const locale = detectPreferredLocale(request.headers.get('accept-language'));
  return NextResponse.redirect(new URL(`/${locale}/`, request.url));
}

export const config = {
  matcher: ['/'],
};
