import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { InquiryForm } from '@/components/site/inquiry-form'
import { company } from '@/lib/site'

export function NewsRfq() {
  return (
    <section aria-labelledby="rfq-title" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-12 flex flex-col gap-3 border-y border-border py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">News</h2>
            <p className="text-sm text-muted-foreground">
              No announcements have been published yet. For engineering questions, contact us directly.
            </p>
          </div>
          <Link href="/news" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary">
            Open News
          </Link>
        </div>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-primary">Request a quote</p>
            <h2 id="rfq-title" className="text-balance text-2xl font-semibold tracking-tight md:text-4xl">
              Send your drawing, get a manufacturability review
            </h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">
              Tell us the part, resin and target volume. Our engineers respond with design-for-manufacturing feedback.
            </p>
            <ul className="mt-8 flex flex-col gap-1 text-sm">
              <li className="flex gap-3 py-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span className="leading-relaxed">{company.address}</span>
              </li>
              <li>
                <a href={company.phoneHref} className="flex min-h-11 items-center gap-3 font-mono hover:text-primary">
                  <Phone className="size-4 text-primary" aria-hidden="true" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a href={company.emailHref} className="flex min-h-11 items-center gap-3 hover:text-primary">
                  <Mail className="size-4 text-primary" aria-hidden="true" />
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
          <InquiryForm />
        </div>
      </div>
    </section>
  )
}
