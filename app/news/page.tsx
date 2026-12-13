import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/site/page-hero'

export const metadata: Metadata = {
  title: 'News',
  description: 'Company announcements from Suzhou Hong Ruixin Precision Technology.',
}

export default function NewsPage() {
  return (
    <>
      <PageHero crumbs={[{ label: 'News' }]} eyebrow="News" title="News" />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-2xl px-4 text-center md:px-8">
          <h2 className="text-2xl font-semibold">No announcements yet</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            We have not published any news. For tooling, materials or capacity questions, send an engineering inquiry.
          </p>
          <Link href="/contact" className="mt-8 inline-flex min-h-12 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-brand-deep">
            Send an engineering inquiry
          </Link>
        </div>
      </section>
    </>
  )
}
