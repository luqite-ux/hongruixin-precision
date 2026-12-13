import type {
  StorefrontCategory,
  StorefrontProduct,
  StorefrontTenant,
} from '@/lib/engineering-reference'

export function siteOriginForTenant(tenant: StorefrontTenant): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (configured) return configured.replace(/\/$/, '')
  return `https://${tenant.domain || 'hongruixin-precision.vercel.app'}`
}

export function organizationJsonLd(tenant: StorefrontTenant) {
  const url = siteOriginForTenant(tenant)
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: tenant.legalName,
    url,
    logo: tenant.logoUrl,
    foundingDate: tenant.established,
    taxID: tenant.uscc,
    email: tenant.contactEmail,
    telephone: tenant.contactPhone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Building 3, No. 18 Xijinzhi Road, Hushuguan Development Zone',
      addressLocality: 'Suzhou',
      addressRegion: 'Jiangsu',
      addressCountry: 'CN',
    },
  }
}

export function websiteJsonLd(tenant: StorefrontTenant) {
  const url = siteOriginForTenant(tenant)
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: tenant.siteTitle,
    url,
  }
}

export function breadcrumbJsonLd(
  tenant: StorefrontTenant,
  items: { name: string; path?: string }[],
) {
  const url = siteOriginForTenant(tenant)
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${url}/` },
      ...items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 2,
        name: item.name,
        ...(item.path ? { item: `${url}${item.path}` } : {}),
      })),
    ],
  }
}

export function productJsonLd(
  tenant: StorefrontTenant,
  product: StorefrontProduct,
  category?: StorefrontCategory,
) {
  const url = siteOriginForTenant(tenant)
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.gallery,
    sku: product.productKey,
    material: product.resin,
    category: category?.name ?? product.category,
    url: `${url}/products/${product.slug}`,
    manufacturer: {
      '@type': 'Organization',
      name: tenant.legalName,
    },
    additionalProperty: product.specs.map(([name, value]) => ({
      '@type': 'PropertyValue',
      name,
      value,
    })),
  }
}

export function faqJsonLd(questions: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}

const BRAND_SHORT = 'Hong Ruixin'
const BRAND_SUFFIX_RE =
  /(?:\s*\|\s*(?:Precision Injection Molding\s*\|\s*)?Hong Ruixin(?:\s+Precision Technology(?:\s+Co\.,?\s*Ltd\.?)?)?)+\s*$/i

/** Normalize a page/product SEO title so it never duplicates brand suffixes or exceeds 65 characters. */
export function normalizeSeoTitle(
  rawTitle: string | null | undefined,
  brand = BRAND_SHORT,
): string | undefined {
  const clean = String(rawTitle ?? '').replace(/\s+/g, ' ').trim()
  if (!clean) return undefined
  const core = clean.replace(BRAND_SUFFIX_RE, '').trim()
  if (!core) {
    return clean.length <= 65 ? clean : 'Suzhou Hong Ruixin | Precision Injection Molding'
  }
  const compactBrand = core.replace(
    /^Suzhou Hong Ruixin Precision Technology\b/i,
    'Suzhou Hong Ruixin',
  )
  if (/hong ruixin/i.test(compactBrand)) {
    if (compactBrand.length <= 65) return compactBrand
    const sliced = compactBrand.slice(0, 65)
    const cut = sliced.lastIndexOf(' ')
    const trimmed = (cut >= 38 ? sliced.slice(0, cut) : sliced).replace(/[\s|,;&-]+$/, '')
    return trimmed || sliced
  }
  const candidate = `${compactBrand} | ${brand}`
  if (candidate.length <= 65) return candidate
  const maxCore = 65 - ` | ${brand}`.length
  const sliced = compactBrand.slice(0, maxCore)
  const cut = sliced.lastIndexOf(' ')
  const compact = (cut >= Math.floor(maxCore * 0.6) ? sliced.slice(0, cut) : sliced).replace(
    /[\s|,-]+$/,
    '',
  )
  return `${compact} | ${brand}`
}

/** Trim a meta description at a clean word or clause boundary within maxLen characters. */
export function fitMetaDescription(
  rawDesc: string | null | undefined,
  maxLen = 155,
): string | undefined {
  const clean = String(rawDesc ?? '').replace(/\s+/g, ' ').trim()
  if (!clean) return undefined
  if (clean.length <= maxLen) return clean
  const sliced = clean.slice(0, maxLen)
  const cut = sliced.lastIndexOf(' ')
  return (cut >= Math.floor(maxLen * 0.6) ? sliced.slice(0, cut) : sliced).replace(
    /[\s,;:-]+$/,
    '',
  )
}
