import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { PageHero } from '@/components/site/page-hero'
import { getArticleBySlug } from '@/lib/storefront-data'
import { adapterConfig } from '@/lib/site-content/site-content'
import { loadEntryRedirect } from '@/lib/site-content/transport'

export const revalidate = 60

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug, 'en')
  if (!article) return {}
  return {
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    openGraph: {
      title: article.seoTitle || article.title,
      description: article.seoDescription || article.excerpt,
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

  return (
    <>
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
