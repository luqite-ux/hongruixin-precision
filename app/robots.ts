import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { getStorefrontTenant } from '@/lib/storefront-data'
import { siteOriginForTenant } from '@/lib/seo-schema'
import { buildHostRobotsRules } from '@/lib/seo-host-guard'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const h = await headers()
  const host = (h.get('host') || '').toLowerCase()
  const tenant = await getStorefrontTenant('en')
  const origin = siteOriginForTenant(tenant)

  return buildHostRobotsRules({
    requestHost: host,
    canonicalHost: origin,
  })
}
