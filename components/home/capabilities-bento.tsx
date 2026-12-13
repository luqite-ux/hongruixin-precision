import Link from 'next/link'
import { assets } from '@/lib/site'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/page-hero'

export function CapabilitiesBento() {
  const cell = 'overflow-hidden rounded-lg border border-border bg-background'
  return (
    <section aria-labelledby="cap-title" className="border-b border-border py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionHeading
          id="cap-title"
          eyebrow="One-stop capability"
          title="Tooling, molding, finishing and assembly under one roof"
        />
        <Reveal>
          <div className="grid gap-5 lg:grid-cols-6 lg:grid-rows-2">
            <article className={`${cell} lg:col-span-3 lg:row-span-2`}>
              <img
                src={assets.moldBay}
                alt="In-house mold storage and tooling bay with steel molds on racks"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover lg:aspect-[16/11]"
              />
              <div className="p-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Step 1</p>
                <h3 className="mt-1 text-xl font-semibold">Mold design and tooling</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  In-house mold bay for design, build and maintenance. New tooling with T0 sampling
                  in <span className="font-mono text-foreground">30–35 days</span>.
                </p>
              </div>
            </article>
            <article className={`${cell} lg:col-span-3`}>
              <div className="flex flex-col gap-4 sm:flex-row">
                <img
                  src={assets.moldingLine}
                  alt="Line of injection molding machines with robotic part pickers"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover sm:w-2/5"
                />
                <div className="p-6 sm:pl-0">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Step 2</p>
                  <h3 className="mt-1 text-xl font-semibold">50T–1000T precision pressing</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Up to <span className="font-mono text-foreground">20,000,000 pcs/month</span> with
                    automated part removal.
                  </p>
                </div>
              </div>
            </article>
            <article className={`${cell} flex flex-col justify-between p-6 lg:col-span-2`}>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Step 3</p>
                <h3 className="mt-1 text-lg font-semibold">Secondary finishing</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Ultrasonic welding, hot-melt staking, laser marking, pad printing for micro tactile keys, and silk-screen legends.
                </p>
              </div>
              <p className="mt-4 font-mono text-xs text-muted-foreground">
                In-line functional jig check
              </p>
            </article>
            <article className={`${cell} flex flex-col justify-between p-6 lg:col-span-1`}>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Step 4</p>
                <h3 className="mt-1 text-lg font-semibold">Assembly and logistics</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Zoned A–F racks and export packaging with <span className="font-mono text-foreground">7–10 days</span> batch delivery.
                </p>
              </div>
              <Link href="/capabilities" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-primary">
                Full capabilities
              </Link>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
