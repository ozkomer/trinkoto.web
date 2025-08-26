import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Admin sayfalarına erişim kontrolü - GEÇİCİ OLARAK DEVRE DIŞI
  if (request.nextUrl.pathname.startsWith('/admin')) {
    console.log('Middleware: Admin sayfasına erişim:', request.nextUrl.pathname)
    // Geçici olarak tüm admin erişimlerine izin ver
  }

  return NextResponse.next()
}

export const config = {
  matcher: '/admin/:path*',
}
