import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, SectionHeading } from '@/components/site/page-hero'
import { assets, facts } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Capabilities',
  description:
    '50T to 1000T injection molding fleet, in-house mold bay, secondary processing and pre-shipment quality inspection.',
}

const press = [
  ['50T–150T', 'Small precision parts, gears, connectors, key fob shells'],
  ['150T–400T', 'Appliance housings, dust boxes, display chassis plates'],
  ['400T–1000T', 'Large automotive trim panels and structural housings'],
]
const secondary = [
  'Ultrasonic welding',
  'Hot-melt staking',
  'Laser marking',
  'Pad printing',
  'Silk-screen printing',
  'Precision assembly',
]
const qa = [
  'Incoming resin and insert verification',
  'First-article dimensional report at T0',
  'In-line inspection during molding',
  'Pre-shipment inspection under IATF 16949:2016',
  'Export packing and labelling',
  'Dedicated post-delivery quality support team',
]

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Capabilities' }]}
        eyebrow="One-stop engineering"
        title="From mold design to export packing"
        intro={`Up to ${facts.capacity} output, batch delivery in ${facts.batchLead}, and new tooling with T0 sampling in ${facts.toolingLead}.`}
      />
      <section className="border-b border-border py-14 md:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-4 md:px-8 lg:grid-cols-2">
          <img src={assets.moldingLine} alt="Injection molding line from 50T to 1000T with automated pickers" loading="lazy" className="w-full rounded-lg border border-border object-cover" />
          <div>
            <SectionHeading eyebrow="Press fleet" title="50T to 1000T injection molding" />
            <ul className="divide-y divide-border border-y border-border">
              {press.map(([t, d]) => (
                <li key={t} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6">
                  <span className="w-32 shrink-0 font-mono font-semibold text-primary">{t}</span>
                  <span className="text-sm text-muted-foreground">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="border-b border-border py-14 md:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-4 md:px-8 lg:grid-cols-2">
          <div className="lg:order-2">
            <img src={assets.moldBay} alt="In-house mold storage and tooling bay" loading="lazy" className="w-full rounded-lg border border-border object-cover" />
          </div>
          <div>
            <SectionHeading
              eyebrow="Tooling"
              title="In-house precision mold bay"
              intro="Mold design, build, storage and maintenance sit beside the press floor, so engineering changes reach production quickly. Up to 5 custom samples are supported per agreement."
            />
            <Link href="/contact" className="inline-flex min-h-12 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-brand-deep">
              Discuss a tooling project
            </Link>
          </div>
        </div>
      </section>
      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 md:px-8 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Secondary processing" title="Finishing and assembly" />
            <ul className="grid gap-2 sm:grid-cols-2">
              {secondary.map((s) => (
                <li key={s} className="rounded-md border border-border px-4 py-3 text-sm font-medium">{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Quality flow" title="Verification before shipment" />
            <ol className="flex flex-col gap-3">
              {qa.map((q, i) => (
                <li key={q} className="flex gap-3 text-sm">
                  <span className="font-mono text-primary">{String(i + 1).padStart(2, '0')}</span>
                  {q}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}
