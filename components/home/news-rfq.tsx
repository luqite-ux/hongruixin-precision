import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { InquiryForm } from '@/components/site/inquiry-form'
import type {
  StorefrontArticle,
  StorefrontCategory,
  StorefrontProduct,
  StorefrontTenant,
} from '@/lib/engineering-reference'

export function NewsRfq({
  tenant,
  categories,
  products,
  articles,
}: {
  tenant: StorefrontTenant
  categories: StorefrontCategory[]
  products: StorefrontProduct[]
  articles: StorefrontArticle[]
}) {
  return (
    <section
      data-blueprint-section="news-and-rfq-conversion"
      aria-labelledby="rfq-title"
      className="py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-12 border-y border-border py-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold">News</h2>
              {articles.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No announcements have been published yet. For engineering questions, send an inquiry directly.
                </p>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Recent updates from {tenant.legalName}.
                </p>
              )}
            </div>
            <Link
              href="/news"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-primary"
            >
              Open News
            </Link>
          </div>
          {articles.length > 0 && (
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {articles.slice(0, 3).map((a) => (
                <li key={a.id} className="h-full">
                  <Link
                    href={`/news/${a.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-primary"
                  >
                    {a.featuredImage ? (
                      <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-background">
                        <img
                          src={a.featuredImage}
                          alt={a.title}
                          loading="lazy"
                          className="size-full object-cover"
                        />
                      </div>
                    ) : null}
                    <div className="flex flex-1 flex-col gap-2 p-5">
                      <h3 className="line-clamp-2 text-base font-semibold leading-snug group-hover:text-primary">
                        {a.title}
                      </h3>
                      <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {a.excerpt}
                      </p>
                      <span className="mt-auto pt-2 text-sm font-semibold text-primary">
                        Read article
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">
              Request a quote
            </p>
            <h2
              id="rfq-title"
              className="text-balance text-2xl font-semibold tracking-tight md:text-4xl"
            >
              Send your drawing, get a manufacturability review
            </h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">
              Tell us the part, resin and target volume. Our engineers respond with
              design-for-manufacturing feedback.
            </p>
            <ul className="mt-8 flex flex-col gap-1 text-sm">
              <li className="flex gap-3 py-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="leading-relaxed">{tenant.contactAddress}</span>
              </li>
              <li>
                <a
                  href={`tel:${tenant.contactPhone.replace(/[^+\d]/g, '')}`}
                  className="flex min-h-11 items-center gap-3 font-mono hover:text-primary"
                >
                  <Phone className="size-4 text-primary" aria-hidden="true" />
                  {tenant.contactPhone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${tenant.contactEmail}`}
                  className="flex min-h-11 items-center gap-3 hover:text-primary"
                >
                  <Mail className="size-4 text-primary" aria-hidden="true" />
                  {tenant.contactEmail}
                </a>
              </li>
            </ul>
          </div>
          <InquiryForm
            categories={categories}
            products={products}
            contactEmail={tenant.contactEmail}
          />
        </div>
      </div>
    </section>
  )
}
