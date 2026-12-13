import { Reveal } from '@/components/site/reveal'

const metrics = [
  { value: '2016', label: 'Established' },
  { value: '50T–1000T', label: 'Press fleet' },
  { value: '20M pcs/mo', label: 'Output capacity' },
  { value: '7–10 Days', label: 'Batch delivery' },
  { value: 'IATF 16949', label: 'Quality system' },
  { value: 'Licensed', label: 'Direct import and export' },
]

export function MetricsSection() {
  return (
    <section
      data-blueprint-section="metrics-precision-proof"
      aria-label="Precision proof"
      className="relative z-10 border-b border-border bg-background"
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <Reveal>
          <dl className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {metrics.map((m, i) => (
              <div
                key={m.label}
                className="flex flex-col gap-1 border-b border-border py-6 pr-4 odd:border-r md:border-r md:px-5 lg:border-b-0 lg:first:pl-0 lg:last:border-r-0"
                style={{ order: i }}
              >
                <dd className="font-mono text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                  {m.value}
                </dd>
                <dt className="text-sm text-muted-foreground">{m.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
