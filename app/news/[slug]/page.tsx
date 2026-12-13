import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { PageHero } from '@/components/site/page-hero'
import { getArticleBySlug, getStorefrontTenant } from '@/lib/storefront-data'
import { breadcrumbJsonLd, fitMetaDescription, normalizeSeoTitle, siteOriginForTenant } from '@/lib/seo-schema'
import { adapterConfig } from '@/lib/site-content/site-content'
import { loadEntryRedirect } from '@/lib/site-content/transport'

export const revalidate = 60

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const [article, tenant] = await Promise.all([
    getArticleBySlug(slug, 'en'),
    getStorefrontTenant('en'),
  ])
  if (!article) return {}
  const origin = siteOriginForTenant(tenant)
  const canonical = `${origin}/news/${article.slug}`
  const titleText = normalizeSeoTitle(article.seoTitle || article.title) ?? article.title
  const description = fitMetaDescription(article.seoDescription || article.excerpt) ?? article.excerpt
  return {
    title: { absolute: titleText },
    description,
    alternates: { canonical },
    openGraph: {
      title: titleText,
      description,
      url: canonical,
      type: 'article',
      images: article.featuredImage ? [article.featuredImage] : [],
    },
  }
}

export default async function NewsDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ lang?: string }>
}) {
  const { slug } = await params
  const { lang } = await searchParams
  const locale = lang?.trim() || 'en'
  const article = await getArticleBySlug(slug, locale)
  if (!article) {
    try {
      const targetSlug = await loadEntryRedirect(adapterConfig(), 'article', slug)
      if (targetSlug) permanentRedirect(`/news/${encodeURIComponent(targetSlug)}`)
    } catch {
      // ignore unconfigured redirect lookup
    }
    notFound()
  }

  const tenant = await getStorefrontTenant(locale)
  const schema = breadcrumbJsonLd(tenant, [
    { name: 'News', path: '/news' },
    { name: article.title, path: `/news/${article.slug}` },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PageHero
        crumbs={[{ label: 'News', href: '/news' }, { label: article.title }]}
        eyebrow="News"
        title={article.title}
        intro={article.excerpt}
      />
      <article className="py-12 md:py-16">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          {article.featuredImage ? (
            <img
              src={article.featuredImage}
              alt={article.title}
              className="mb-8 aspect-[16/10] w-full rounded-lg border border-border object-cover"
            />
          ) : null}
          <div className="space-y-4 text-base leading-relaxed text-foreground">
            {article.content.split(/\n{2,}/).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="mt-10 border-t border-border pt-6">
            <Link
              href="/news"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-primary"
            >
              Back to News
            </Link>
          </div>
        </div>
      </article>
    </>
  )
}
