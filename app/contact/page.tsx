import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { InquiryForm } from '@/components/site/inquiry-form'
import { engineeringFacts } from '@/lib/engineering-reference'
import {
  getCategories,
  getProducts,
  getStorefrontTenant,
} from '@/lib/storefront-data'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cms = await siteContentMetadata('/contact', 'en')
  return {
    title: cms.title ?? 'Contact',
    description:
      cms.description ??
      'Request an engineering quote from Suzhou Hong Ruixin Precision Technology. MOQ 2,000 pcs, up to 5 custom T0 samples.',
    ...(cms.robots ? { robots: cms.robots } : {}),
  }
}

export default async function ContactPage() {
  const [tenant, categories, products, snapshot] = await Promise.all([
    getStorefrontTenant('en'),
    getCategories('en'),
    getProducts('en'),
    getSiteContent('en'),
  ])

  const content = (
    <>
      <PageHero
        crumbs={[{ label: 'Contact' }]}
        eyebrow="Request a quote"
        title="Talk to our engineering team"
        intro={`Share your drawing, resin and target volume. MOQ ${engineeringFacts.moq}.`}
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 md:px-8 lg:grid-cols-2">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold">{tenant.legalName}</h2>
            <p className="flex gap-3 py-2 text-sm leading-relaxed">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{tenant.contactAddress}</span>
            </p>
            <a
              href={`tel:${tenant.contactPhone.replace(/[^+\d]/g, '')}`}
              className="flex min-h-11 items-center gap-3 font-mono text-sm hover:text-primary"
            >
              <Phone className="size-4 text-primary" aria-hidden="true" />
              {tenant.contactPhone}
            </a>
            <a
              href={`mailto:${tenant.contactEmail}`}
              className="flex min-h-11 items-center gap-3 text-sm hover:text-primary"
            >
              <Mail className="size-4 text-primary" aria-hidden="true" />
              {tenant.contactEmail}
            </a>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-6 text-sm">
              <div>
                <dt className="text-muted-foreground">USCC</dt>
                <dd className="font-mono">{tenant.uscc}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Batch delivery</dt>
                <dd className="font-mono">{engineeringFacts.batchLead}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Tooling and T0</dt>
                <dd className="font-mono">{engineeringFacts.toolingLead}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Samples</dt>
                <dd className="font-mono">{engineeringFacts.samples}</dd>
              </div>
            </dl>
          </div>
          <InquiryForm
            categories={categories}
            products={products}
            contactEmail={tenant.contactEmail}
          />
        </div>
      </section>
    </>
  )

  return snapshot ? (
    <div data-hq-content-version={snapshot.version}>{content}</div>
  ) : (
    content
  )
}
