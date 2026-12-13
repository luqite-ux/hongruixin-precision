import type { MetadataRoute } from 'next'
import { products } from '@/lib/data'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/products', '/capabilities', '/industries', '/cases', '/certifications', '/about', '/news', '/contact']
  return [
    ...routes.map((r) => ({ url: `${SITE_URL}${r}`, changeFrequency: 'monthly' as const })),
    ...products.map((p) => ({ url: `${SITE_URL}/products/${p.slug}`, changeFrequency: 'monthly' as const })),
  ]
}
