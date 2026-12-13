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
