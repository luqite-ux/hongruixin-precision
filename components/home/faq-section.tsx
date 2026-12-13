'use client'

import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { faqs, milestones } from '@/lib/data'
import { SectionHeading } from '@/components/site/page-hero'
import { cn } from '@/lib/utils'

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section aria-labelledby="faq-title" className="border-b border-border py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionHeading
          id="faq-title"
          eyebrow="From drawing to delivery"
          title="Four milestones, and answers before you ask"
        />
        <ol className="mb-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m, i) => (
            <li key={m.title} className="border-t-2 border-primary pt-4">
              <p className="font-mono text-xs text-primary">Step {i + 1}</p>
              <h3 className="mt-1 text-base font-semibold">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
            </li>
          ))}
        </ol>
        <div className="max-w-3xl divide-y divide-border border-y border-border">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-btn-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-base font-medium"
                  >
                    {f.q}
                    {isOpen ? <Minus className="size-4 shrink-0 text-primary" /> : <Plus className="size-4 shrink-0 text-primary" />}
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className={cn('grid transition-[grid-template-rows] duration-300 [transition-timing-function:var(--ease-precise)]', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
