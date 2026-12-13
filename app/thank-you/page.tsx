import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { engineeringFacts } from '@/lib/engineering-reference'
import { getStorefrontTenant } from '@/lib/storefront-data'

export const metadata: Metadata = {
  title: 'Inquiry Received',
  description:
    'Engineering quote request confirmation from Suzhou Hong Ruixin Precision Technology Co., Ltd.',
  robots: { index: false, follow: false },
}

export default async function ThankYouPage() {
  const tenant = await getStorefrontTenant('en')
  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Contact', href: '/contact' },
          { label: 'Confirmation' },
        ]}
        eyebrow="Engineering Desk"
        title="Your RFQ details are ready"
        intro="Our molding engineers review 3D CAD drawings, resin targets, cavity counts and annual volumes directly from our Suzhou facility."
      />
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-2xl px-4 md:px-8">
          <div className="rounded-xl border border-border bg-background p-8">
            <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-semibold">Next steps for DFM and sampling</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              For STEP/IGES CAD files or tolerance callouts, reach our engineering team at{' '}
              <a href={`mailto:${tenant.contactEmail}`} className="font-medium text-primary hover:underline">
                {tenant.contactEmail}
              </a>{' '}
              or call <span className="font-mono">{tenant.contactPhone}</span>. New tooling T0 sampling runs {engineeringFacts.toolingLead}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-brand-deep"
              >
                Browse Products
              </Link>
              <Link
                href="/capabilities"
                className="inline-flex min-h-11 items-center rounded-md border border-border px-6 text-sm font-semibold hover:border-primary hover:text-primary"
              >
                Review Capabilities
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
