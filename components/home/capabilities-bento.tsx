import Link from 'next/link'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/page-hero'

export function CapabilitiesBento({
  moldBayUrl,
  moldingLineUrl,
}: {
  moldBayUrl: string
  moldingLineUrl: string
}) {
  const cell = 'overflow-hidden rounded-lg border border-border bg-background'
  return (
    <section
      data-blueprint-section="capabilities-one-stop-bento"
      aria-labelledby="cap-title"
      className="border-b border-border py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionHeading
          id="cap-title"
          eyebrow="One-stop capability"
          title="Tooling, molding, finishing and assembly under one roof"
        />
        <Reveal>
          <div className="flex flex-col gap-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <article className={`${cell} flex h-full flex-col`}>
                <div className="aspect-[16/10] w-full overflow-hidden bg-muted/30">
                  <img
                    src={moldBayUrl}
                    alt="In-house mold storage and tooling bay with hardened steel cavities"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Step 1</p>
                    <h3 className="mt-1.5 text-xl font-semibold">Mold design and tooling</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      In-house CNC/EDM mold bay for design, build, cavity log tracking and maintenance. New tooling with T0 sampling
                      in <span className="font-mono text-foreground">30–35 days</span>.
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                      <li>• Hardened steel cavities, sliders &amp; hot-runner tooling</li>
                      <li>• Up to 5 custom T0 trial samples with FAI verification</li>
                    </ul>
                  </div>
                  <p className="mt-5 border-t border-border pt-3.5 font-mono text-xs text-muted-foreground">
                    30–35 days T0 sampling · In-house CNC / EDM
                  </p>
                </div>
              </article>

              <article className={`${cell} flex h-full flex-col`}>
                <div className="aspect-[16/10] w-full overflow-hidden bg-muted/30">
                  <img
                    src={moldingLineUrl}
                    alt="Line of 50T–1000T injection molding machines with servo robotics"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Step 2</p>
                    <h3 className="mt-1.5 text-xl font-semibold">50T–1000T precision pressing</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      Up to <span className="font-mono text-foreground">20,000,000 pcs/month</span> across
                      multi-tonnage automated presses with servo robotic take-out.
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                      <li>• Resins: PP, ABS, PC, POM, PA66+GF, TPE &amp; LSR</li>
                      <li>• Multi-cavity, thin-wall &amp; brass insert molding</li>
                    </ul>
                  </div>
                  <p className="mt-5 border-t border-border pt-3.5 font-mono text-xs text-muted-foreground">
                    Standard MOQ 2,000 pcs · IATF 16949:2016
                  </p>
                </div>
              </article>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <article className={`${cell} flex h-full flex-col justify-between p-6`}>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Step 3</p>
                  <h3 className="mt-1.5 text-xl font-semibold">Secondary finishing</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    Ultrasonic welding, hot-melt staking, laser marking, pad printing for tactile key legends, and silk-screen printing.
                  </p>
                </div>
                <p className="mt-5 border-t border-border pt-3.5 font-mono text-xs text-muted-foreground">
                  In-line ultrasonic &amp; air-leak verification
                </p>
              </article>

              <article className={`${cell} flex h-full flex-col justify-between p-6`}>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">Step 4</p>
                  <h3 className="mt-1.5 text-xl font-semibold">Assembly &amp; dispatch</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    Zoned A–F warehouse and licensed export dispatch in <span className="font-mono text-foreground">7–10 days</span> with
                    pre-shipment quality documentation.
                  </p>
                </div>
                <div className="mt-5 border-t border-border pt-3.5">
                  <Link
                    href="/capabilities"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Full capabilities →
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
