import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, SectionHeading } from '@/components/site/page-hero'
import { FacilityGallery } from '@/components/site/facility-gallery'
import { engineeringFacts } from '@/lib/engineering-reference'
import { getFacilityMedia } from '@/lib/storefront-data'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cms = await siteContentMetadata('/capabilities', 'en')
  return {
    title: cms.title ?? 'Capabilities',
    description:
      cms.description ??
      '50T to 1000T injection molding press fleet, CNC/EDM mold bay, ultrasonic welding, laser marking, pad printing, and IATF 16949 inspection.',
    ...(cms.robots ? { robots: cms.robots } : {}),
  }
}

const press = [
  ['50T–150T', 'Small tight-tolerance POM gears, insert valve connectors, key fob shells'],
  ['150T–400T', 'Smart appliance housings, MABS HEPA dust boxes, UL94-V0 industrial boxes'],
  ['400T–1000T', 'Large automotive seat outer trim panels and commercial display chassis plates'],
]

const secondary = [
  'Ultrasonic welding',
  'Hot-melt staking',
  'Fiber-laser marking',
  'Pad printing',
  'Silk-screen printing',
  'Cleanroom & sub-assembly',
]

const qa = [
  'Incoming engineering resin & brass insert verification',
  'First-article CMM/2D dimensional verification report at T0 sampling',
  'In-line statistical dimensional & leakage monitoring during molding',
  'Pre-shipment inspection audited under IATF 16949:2016',
  'Anti-static tray, fixture dunnage and licensed export documentation',
  'Dedicated post-delivery engineering & quality response team',
]

export default async function CapabilitiesPage() {
  const [media, snapshot] = await Promise.all([
    getFacilityMedia('en'),
    getSiteContent('en'),
  ])

  const introMod = snapshot?.pages
    .find((p) => p.path === '/capabilities')
    ?.modules.find((m) => m.type === 'section_intro')

  const leadProduction = media.productionLine[0]?.url || media.equipment[0]?.url || media.banners[0]
  const leadMoldBay = media.moldBay[0]?.url || media.equipment[1]?.url || media.banners[0]

  const facilityGroups = [
    {
      key: 'equipment',
      label: 'Press Fleet & Tooling Equipment',
      description:
        'Chen Hsong, Haitian, Yizumi, and Tederic injection presses paired with CNC/EDM mold machining, dehumidifying resin dryers, and robotic pickers.',
      items: media.equipment,
    },
    {
      key: 'production-lines',
      label: 'Active Production Lines',
      description:
        'Live 50T–1000T manufacturing cells with automated part handling, ultrasonic stations, pad-printing rigs and operator inspection benches.',
      items: media.productionLine,
    },
    {
      key: 'mold-bay',
      label: 'In-House Mold Bay',
      description:
        'Dedicated steel tooling racks, hoist cranes, cavity maintenance fixtures and T0 sampling mold prep right beside the press hall.',
      items: media.moldBay,
    },
    {
      key: 'warehouse-qc',
      label: 'Warehouse & Quality Inspection',
      description:
        'Zoned A–F raw resin and finished component shelving alongside fixture-checked QA stations for export dispatch.',
      items: [...media.qualityControl, ...media.warehouse],
    },
  ]

  const content = (
    <>
      <PageHero
        crumbs={[{ label: 'Capabilities' }]}
        eyebrow="One-stop engineering"
        title={
          typeof introMod?.values?.heading === 'string'
            ? introMod.values.heading
            : 'From mold design to export packing'
        }
        intro={
          typeof introMod?.values?.subtitle === 'string'
            ? introMod.values.subtitle
            : `Up to ${engineeringFacts.capacity} output, batch delivery in ${engineeringFacts.batchLead}, and new tooling with T0 sampling in ${engineeringFacts.toolingLead}.`
        }
      />

      <section className="border-b border-border py-14 md:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-4 md:px-8 lg:grid-cols-2">
          <img
            src={leadProduction}
            alt="Injection molding line from 50T to 1000T with automated pickers"
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-lg border border-border object-cover"
          />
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
            <img
              src={leadMoldBay}
              alt="In-house mold storage and tooling bay"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-lg border border-border object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Tooling"
              title="In-house precision mold bay"
              intro="Mold design, build, storage and maintenance sit directly beside the molding presses so engineering changes reach production fast. Up to 5 custom T0 samples are provided per agreement."
            />
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-brand-deep"
            >
              Discuss a tooling project
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-14 md:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 md:px-8 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Secondary processing" title="Finishing and assembly" />
            <ul className="grid gap-2 sm:grid-cols-2">
              {secondary.map((s) => (
                <li key={s} className="rounded-md border border-border px-4 py-3 text-sm font-medium">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Quality flow" title="Verification before shipment" />
            <ol className="flex flex-col gap-3">
              {qa.map((q, i) => (
                <li key={q} className="flex gap-3 text-sm">
                  <span className="font-mono text-primary">{String(i + 1).padStart(2, '0')}</span>
                  <span>{q}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <SectionHeading
            eyebrow="Verified shop floor gallery"
            title="Workshop machinery, production lines and warehouse staging"
            intro="Inspect our physical Suzhou production infrastructure across categorized facility records."
          />
          <FacilityGallery groups={facilityGroups} initialVisible={8} />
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
