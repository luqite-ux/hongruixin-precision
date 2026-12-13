import 'server-only'
import { cache } from 'react'
import type { Metadata } from 'next'
import { cookies, draftMode } from 'next/headers'
import { loadSiteSnapshot, type AdapterConfig } from './transport'
import { PREVIEW_COOKIE } from './preview-protection'
import { fitMetaDescription, normalizeSeoTitle, siteOriginForTenant } from '@/lib/seo-schema'
import { getStorefrontTenant } from '@/lib/storefront-data'

const DEFAULT_OG_IMAGE =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/hongruixin-precision/media/banners/hero-precision-injection-mold-machining-bay.webp'

export { PREVIEW_COOKIE }

async function readPreviewSession(): Promise<string | null> {
  try {
    const { isEnabled } = await draftMode()
    if (!isEnabled) return null
    return (await cookies()).get(PREVIEW_COOKIE)?.value ?? null
  } catch {
    return null
  }
}

export const isSitePreviewEnabled = cache(async (): Promise<boolean> =>
  Boolean(await readPreviewSession()),
)

export function adapterConfig(): AdapterConfig {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com'
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  const domain = process.env.SITE_CONTENT_DOMAIN?.trim()
  const integrationKey = process.env.SITE_CONTENT_INTEGRATION_KEY?.trim()
  if (!tenantId || !domain || !integrationKey) {
    throw new Error('Site content adapter is not configured')
  }
  return { adminUrl, tenantId, domain, integrationKey }
}

export const getSiteContent = cache(async (locale: string) => {
  const session = await readPreviewSession()
  try {
    return await loadSiteSnapshot(adapterConfig(), locale, session)
  } catch (err) {
    // Re-throw on active preview so expired/denied preview never masquerades as public site
    if (session) throw err
    return null
  }
})

export async function siteContentMetadata(path: string, locale: string) {
  const snapshot = await getSiteContent(locale)
  const page = snapshot?.pages.find((p) => p.path === path)
  const seo = page?.modules.find((m) => m.type === 'seo')?.values
  const preview = await isSitePreviewEnabled()
  const rawTitle = typeof seo?.title === 'string' ? seo.title : undefined
  const formattedTitle = normalizeSeoTitle(rawTitle)
  const rawDesc = typeof seo?.description === 'string' ? seo.description : undefined
  const formattedDesc = fitMetaDescription(rawDesc)
  return {
    ...(formattedTitle ? { title: { absolute: formattedTitle } } : {}),
    ...(formattedDesc ? { description: formattedDesc } : {}),
    ...(preview ? { robots: { index: false, follow: false } } : {}),
  }
}

export async function buildPageMetadata(options: {
  path: string
  locale?: string
  defaultTitle?: string
  defaultDescription?: string
  ogImage?: string
  ogType?: 'website' | 'article'
}): Promise<Metadata> {
  const locale = options.locale ?? 'en'
  const [cms, tenant] = await Promise.all([
    siteContentMetadata(options.path, locale),
    getStorefrontTenant(locale),
  ])
  const origin = siteOriginForTenant(tenant)
  const canonical = options.path === '/' ? `${origin}/` : `${origin}${options.path}`
  const title = cms.title ?? options.defaultTitle
  const description =
    cms.description ??
    fitMetaDescription(options.defaultDescription ?? tenant.seoDescription) ??
    tenant.seoDescription
  const ogTitle =
    cms.title?.absolute ??
    (options.defaultTitle ? `${options.defaultTitle} | Hong Ruixin` : tenant.seoTitle)

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical },
    openGraph: {
      title: ogTitle,
      description,
      url: canonical,
      type: options.ogType ?? 'website',
      images: [options.ogImage || DEFAULT_OG_IMAGE],
    },
    ...(cms.robots ? { robots: cms.robots } : {}),
  }
}
