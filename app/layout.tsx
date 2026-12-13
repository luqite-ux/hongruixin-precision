import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { defaultNavLinks, type NavItem } from '@/lib/engineering-reference'
import { getCategories, getStorefrontTenant } from '@/lib/storefront-data'
import { getSiteContent, isSitePreviewEnabled } from '@/lib/site-content/site-content'
import { fitMetaDescription, normalizeSeoTitle, siteOriginForTenant } from '@/lib/seo-schema'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getStorefrontTenant('en')
  const origin = siteOriginForTenant(tenant)
  const originHost = new URL(origin).hostname.toLowerCase()
  const preview = await isSitePreviewEnabled()
  const nonIndexable =
    preview ||
    originHost.endsWith('.vercel.app') ||
    originHost === 'localhost' ||
    originHost === '127.0.0.1'
  const defaultTitle =
    normalizeSeoTitle(tenant.seoTitle) ?? 'Suzhou Hong Ruixin | Precision Injection Molding'
  const description = fitMetaDescription(tenant.seoDescription) ?? tenant.seoDescription

  return {
    metadataBase: new URL(origin),
    title: {
      default: defaultTitle,
      template: '%s | Hong Ruixin',
    },
    description,
    keywords: tenant.seoKeywords.split(',').map((s) => s.trim()).filter(Boolean),
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon.png', type: 'image/png', sizes: '192x192' },
      ],
      apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '180x180' }],
      shortcut: '/favicon.ico',
    },
    openGraph: {
      title: tenant.siteTitle,
      description,
      url: `${origin}/`,
      type: 'website',
      images: [
        'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/hongruixin-precision/media/banners/hero-precision-injection-mold-machining-bay.webp',
      ],
    },
    robots: nonIndexable
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
          },
        },
  }
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [tenant, categories, snapshot, preview] = await Promise.all([
    getStorefrontTenant('en'),
    getCategories('en'),
    getSiteContent('en'),
    isSitePreviewEnabled(),
  ])

  const navModule = snapshot?.pages
    .find((p) => p.path === '/')
    ?.modules.find((m) => m.type === 'navigation')
  const navRows = Array.isArray(navModule?.values?.links)
    ? (navModule.values.links as { id?: string; label?: string; href?: string }[])
        .filter((l) => l.label && l.href)
        .map((l) => ({
          id: l.id ? String(l.id) : undefined,
          label: String(l.label),
          href: String(l.href),
          mega: l.href === '/products',
        }))
    : null
  const navLinks: NavItem[] = navRows && navRows.length > 0 ? navRows : defaultNavLinks

  const adminUrl = (process.env.NEXT_PUBLIC_ADMIN_URL || 'https://admin.globle-trade.com')
    .trim()
    .replace(/\/$/, '')
  const tenantId = tenant.id

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrains.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
        >
          Skip to main content
        </a>
        {preview ? (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-primary/20 bg-primary/5 px-4 py-2 text-xs text-foreground md:px-8">
            <span className="font-medium">
              Site Content Draft Preview Mode (Unpublished changes active — caching disabled)
            </span>
            <form action="/api/site-content/exit-preview" method="post">
              <button
                type="submit"
                className="min-h-8 rounded-md border border-border bg-background px-3 font-semibold hover:border-primary hover:text-primary"
              >
                Exit Preview
              </button>
            </form>
          </div>
        ) : null}
        <SiteHeader
          logoUrl={tenant.logoUrl}
          brandLockup={tenant.brandLockup}
          categories={categories}
          navLinks={navLinks}
          navItemStyles={navModule?.styles}
        />
        <main id="main" className="relative z-10">
          {children}
        </main>
        <SiteFooter tenant={tenant} categories={categories} navLinks={navLinks} />
        {!preview ? (
          <script
            src={`${adminUrl}/api/public/analytics.js?tenantId=${encodeURIComponent(tenantId)}`}
            async
          />
        ) : null}
      </body>
    </html>
  )
}
