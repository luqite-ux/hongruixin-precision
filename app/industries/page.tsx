import type { Metadata } from 'next'
import Link from 'next/link'
import { categories } from '@/lib/data'
import { PageHero, SectionHeading } from '@/components/site/page-hero'

export const metadata: Metadata = {
  title: 'Industries',
  description: 'Automotive, smart home, industrial control and medical fluid molding, plus an engineering material guide.',
}

const materialGuide = [
  ['PC+ABS', 'Impact strength with good surface finish; key fobs, housings, flame-retardant grades'],
  ['PP / PP+EPDM / TPO', 'Low density and low VOC; automotive interior trim'],
  ['ABS / MABS', 'Dimensional stability and clarity options; appliance and dust box parts'],
  ['POM', 'Low friction and wear resistance; gears and moving parts'],
  ['PA66+30%GF', 'High stiffness and heat resistance; fluid connectors with metal inserts'],
  ['LSR / Silicone', 'Soft-touch and conductive carriers; keypads'],
]

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Industries' }]}
        eyebrow="Four verticals"
        title="Industries we mold for"
        intro="Each program starts with a drawing review and ends with pre-shipment inspection."
      />
      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-4 md:grid-cols-2 md:px-8">
          {categories.map((c) => (
            <article key={c.slug} className="flex flex-col rounded-lg border border-border">
              <div className="aspect-[4/3] bg-background">
                <img src={c.image} alt={c.items[0]} loading="lazy" className="size-full object-contain" />
              </div>
              <div className="flex flex-1 flex-col gap-3 border-t border-border p-6">
                <h2 className="text-xl font-semibold">{c.name}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.blurb}</p>
                <ul className="list-inside list-disc text-sm text-muted-foreground">
                  {c.items.map((i) => (<li key={i}>{i}</li>))}
                </ul>
                <Link href={`/products?category=${c.slug}`} className="mt-auto inline-flex min-h-11 items-center pt-2 text-sm font-semibold text-primary">
                  View {c.short} parts
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="border-t border-border py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <SectionHeading eyebrow="Engineering material guide" title="Choosing the right resin" />
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-secondary">
                <tr><th scope="col" className="px-4 py-3">Resin</th><th scope="col" className="px-4 py-3">Characteristics and typical use</th></tr>
              </thead>
              <tbody>
                {materialGuide.map(([r, d]) => (
                  <tr key={r} className="border-t border-border">
                    <th scope="row" className="px-4 py-3 font-mono font-semibold">{r}</th>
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
}
