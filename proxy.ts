import { NextResponse, type NextRequest } from 'next/server'
import { SESSION_COOKIE } from '@/lib/admin-session'
import { isServiceGuardExcludedPath, isWebsiteServiceAvailable } from '@/lib/service-status'
import {
  PREVIEW_COOKIE,
  protectPreviewResponse,
} from '@/lib/site-content/preview-protection'
import { evaluateHostSeoDecision } from '@/lib/seo-host-guard'

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const hasPreview = request.cookies.has(PREVIEW_COOKIE)
  const host = (request.headers.get('host') || '').toLowerCase()
  const canonicalHost =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.SITE_CONTENT_DOMAIN?.trim() ||
    null

  const hostDecision = evaluateHostSeoDecision({
    requestHost: host,
    canonicalHost,
    pathname,
    method: request.method,
  })

  if (hostDecision.action === 'redirect_permanent' && hostDecision.targetHost) {
    const redirectUrl = request.nextUrl.clone()
    redirectUrl.protocol = 'https:'
    redirectUrl.hostname = hostDecision.targetHost
    redirectUrl.port = ''
    const response = NextResponse.redirect(redirectUrl, hostDecision.statusCode ?? 308)
    for (const [k, v] of Object.entries(hostDecision.headers)) {
      response.headers.set(k, v)
    }
    return response
  }

  const isAdminPublic =
    pathname === '/admin/login' ||
    pathname.startsWith('/admin/login/') ||
    pathname === '/admin/logout' ||
    pathname.startsWith('/admin/logout/')

  if (!isAdminPublic && (pathname === '/admin' || pathname.startsWith('/admin/'))) {
    if (!request.cookies.get(SESSION_COOKIE)?.value) {
      const url = request.nextUrl.clone()
      url.pathname = '/admin/login'
      url.searchParams.set('reason', 'unauthorized')
      const response = NextResponse.redirect(url)
      protectPreviewResponse(response.headers, hasPreview)
      return response
    }
  }

  if (!isServiceGuardExcludedPath(pathname)) {
    const available = await isWebsiteServiceAvailable(request)
    if (!available) {
      const response = NextResponse.rewrite(new URL('/service-expired', request.url))
      protectPreviewResponse(response.headers, hasPreview)
      return response
    }
  }

  const response = NextResponse.next()
  if (hostDecision.action === 'noindex' && !pathname.startsWith('/api/')) {
    for (const [k, v] of Object.entries(hostDecision.headers)) {
      response.headers.set(k, v)
    }
  }
  protectPreviewResponse(response.headers, hasPreview)
  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff2?)$).*)',
  ],
}
