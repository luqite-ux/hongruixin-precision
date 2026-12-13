import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/site/page-hero'
import { getArticles } from '@/lib/storefront-data'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cms = await siteContentMetadata('/news', 'en')
  return {
    title: cms.title ?? 'News',
    description:
      cms.description ??
      'News and engineering updates from Suzhou Hong Ruixin Precision Technology.',
    ...(cms.robots ? { robots: cms.robots } : {}),
  }
}

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const { lang } = await searchParams
  const locale = lang?.trim() || 'en'
  const [articles, snapshot] = await Promise.all([
    getArticles(locale),
    getSiteContent(locale),
  ])

  const content = (
    <>
      <PageHero crumbs={[{ label: 'News' }]} eyebrow="News" title="News" />
      {articles.length === 0 ? (
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-2xl px-4 text-center md:px-8">
            <h2 className="text-2xl font-semibold">No announcements yet</h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              We have not published any company announcements yet. For tooling, resin selection or
              production capacity inquiries, reach out directly to our engineering team.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex min-h-12 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-brand-deep"
            >
              Send an engineering inquiry
            </Link>
          </div>
        </section>
      ) : (
        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-[1440px] px-4 md:px-8">
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((a) => (
                <li key={a.id} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card">
                    <Link
                      href={`/news/${a.slug}`}
                      className="block aspect-[16/10] w-full overflow-hidden border-b border-border bg-background"
                    >
                      {a.featuredImage ? (
                        <img
                          src={a.featuredImage}
                          alt={a.title}
                          loading="lazy"
                          className="size-full object-cover"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center text-xs text-muted-foreground">
                          Company update
                        </div>
                      )}
                    </Link>
                    <div className="flex flex-1 flex-col gap-2 p-5">
                      {a.publishedAt ? (
                        <time
                          dateTime={a.publishedAt}
                          className="font-mono text-xs text-muted-foreground"
                        >
                          {a.publishedAt.slice(0, 10)}
                        </time>
                      ) : null}
                      <h2 className="line-clamp-2 text-lg font-semibold leading-snug">
                        <Link href={`/news/${a.slug}`} className="hover:text-primary">
                          {a.title}
                        </Link>
                      </h2>
                      <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {a.excerpt}
                      </p>
                      <Link
                        href={`/news/${a.slug}`}
                        className="mt-auto inline-flex min-h-11 items-center pt-2 text-sm font-semibold text-primary"
                      >
                        Read more
                      </Link>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )

  return snapshot ? (
    <div data-hq-content-version={snapshot.version}>{content}</div>
  ) : (
    content
  )
}
