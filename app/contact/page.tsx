import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { InquiryForm } from '@/components/site/inquiry-form'
import { company, facts } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Request a quote from Suzhou Hong Ruixin Precision Technology. MOQ 2,000 pcs, up to 5 custom samples.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Contact' }]}
        eyebrow="Request a quote"
        title="Talk to our engineering team"
        intro={`Share your drawing, resin and volume. MOQ ${facts.moq}.`}
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 md:px-8 lg:grid-cols-2">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold">{company.legalName}</h2>
            <p className="flex gap-3 py-2 text-sm leading-relaxed">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {company.address}
            </p>
            <a href={company.phoneHref} className="flex min-h-11 items-center gap-3 font-mono text-sm hover:text-primary">
              <Phone className="size-4 text-primary" aria-hidden="true" />
              {company.phone}
            </a>
            <a href={company.emailHref} className="flex min-h-11 items-center gap-3 text-sm hover:text-primary">
              <Mail className="size-4 text-primary" aria-hidden="true" />
              {company.email}
            </a>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-6 text-sm">
              <div><dt className="text-muted-foreground">USCC</dt><dd className="font-mono">{company.uscc}</dd></div>
              <div><dt className="text-muted-foreground">Batch delivery</dt><dd className="font-mono">{facts.batchLead}</dd></div>
              <div><dt className="text-muted-foreground">Tooling and T0</dt><dd className="font-mono">{facts.toolingLead}</dd></div>
              <div><dt className="text-muted-foreground">Samples</dt><dd className="font-mono">{facts.samples}</dd></div>
            </dl>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  )
}
