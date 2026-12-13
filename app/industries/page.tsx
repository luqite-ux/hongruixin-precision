import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, SectionHeading } from '@/components/site/page-hero'
import { FacilityGallery } from '@/components/site/facility-gallery'
import { getCategories, getFacilityMedia } from '@/lib/storefront-data'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cms = await siteContentMetadata('/industries', 'en')
  return {
    title: cms.title ?? 'Industries',
    description:
      cms.description ??
      'Automotive, smart home appliances, OA industrial control and medical fluid molding, paired with our resin selection guide and showroom sample cabinets.',
    ...(cms.robots ? { robots: cms.robots } : {}),
  }
}

const materialGuide = [
  ['PC+ABS', 'Impact strength with cosmetic surface finish; smart key fobs, housings, UL94-V0 industrial boxes'],
  ['PP / PP+EPDM / TPO', 'Low density and low cabinet VOC; large automotive interior trim panels and cooling impellers'],
  ['ABS / MABS', 'Clarity options and crisp dimensional fitment; appliance shells, cleanroom units and smoky dust boxes'],
  ['POM (Acetal)', 'Low sliding friction and tight pitch precision; coaxial reduction gears and actuators'],
  ['PA66+30%GF', 'High structural stiffness & heat resistance; brass insert-molded valve fluid connectors'],
  ['LSR / Silicone', 'Tactile chemical resistance & carbon conductive actuation; industrial carrier keypads'],
]

export default async function IndustriesPage() {
  const [categories, media, snapshot] = await Promise.all([
    getCategories('en'),
    getFacilityMedia('en'),
    getSiteContent('en'),
  ])

  const showroomGroups = [
    {
      key: 'showroom-verticals',
      label: 'Suzhou Showroom Industry Display Cabinets',
      description:
        'Four physical glass display bays at our Suzhou headquarters grouping completed mass-production samples by end-market vertical.',
      items: media.showroomVerticals,
    },
  ]

  const content = (
    <>
      <PageHero
        crumbs={[{ label: 'Industries' }]}
        eyebrow="Four verticals"
        title="Industries we mold for"
        intro="Every molding program begins with engineering DFM analysis and concludes with IATF 16949 inspection."
      />

      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-4 md:grid-cols-2 md:px-8">
          {categories.map((c, idx) => (
            <article key={c.slug} className="flex flex-col overflow-hidden rounded-lg border border-border">
              <div className="aspect-[4/3] overflow-hidden bg-background">
                <img
                  src={c.image}
                  alt={c.name}
                  loading={idx === 0 ? undefined : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : undefined}
                  className="size-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 border-t border-border p-6">
                <h2 className="text-xl font-semibold">{c.name}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                <ul className="list-inside list-disc text-sm text-muted-foreground">
                  {c.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
                <Link
                  href={`/products?category=${c.slug}`}
                  className="mt-auto inline-flex min-h-11 items-center pt-2 text-sm font-semibold text-primary"
                >
                  View {c.short} parts
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {media.showroomVerticals.length > 0 && (
        <section className="border-t border-border py-14 md:py-20">
          <div className="mx-auto max-w-[1440px] px-4 md:px-8">
            <SectionHeading
              eyebrow="Sample room proof"
              title="Showroom application cabinets across our four verticals"
              intro="Inspect physical sample shelves organizing automotive, floorcare, industrial, and medical/fluid programs."
            />
            <FacilityGallery groups={showroomGroups} initialVisible={4} />
          </div>
        </section>
      )}

      <section className="border-t border-border py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <SectionHeading eyebrow="Engineering material guide" title="Choosing the right resin" />
          <div className="divide-y divide-border rounded-lg border border-border bg-background md:hidden">
            {materialGuide.map(([r, d]) => (
              <div key={r} className="p-4">
                <p className="font-mono text-sm font-semibold">{r}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
          <div className="hidden overflow-x-auto rounded-lg border border-border md:block">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-secondary">
                <tr>
                  <th scope="col" className="px-4 py-3">Resin</th>
                  <th scope="col" className="px-4 py-3">Characteristics and typical use</th>
                </tr>
              </thead>
              <tbody>
                {materialGuide.map(([r, d]) => (
                  <tr key={r} className="border-t border-border">
                    <th scope="row" className="px-4 py-3 font-mono font-semibold">
                      {r}
                    </th>
                    <td className="px-4 py-3 text-muted-foreground">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
