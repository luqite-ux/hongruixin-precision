'use client'

import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import {
  faqCategories,
  featuredPriorityFaqs,
  milestones,
} from '@/lib/engineering-reference'
import { SectionHeading } from '@/components/site/page-hero'
import { cn } from '@/lib/utils'

export function FaqSection() {
  const [showAll, setShowAll] = useState(false)
  const [activeCat, setActiveCat] = useState(faqCategories[0].id)
  const [open, setOpen] = useState<string | null>(featuredPriorityFaqs[0].q)

  const currentCat = faqCategories.find((c) => c.id === activeCat) ?? faqCategories[0]
  const activeList = showAll ? currentCat.items : featuredPriorityFaqs

  return (
    <section
      data-blueprint-section="customization-faq-accordion"
      aria-labelledby="faq-title"
      className="border-b border-border py-16 md:py-24"
    >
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

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={!showAll}
              onClick={() => {
                setShowAll(false)
                setOpen(featuredPriorityFaqs[0].q)
              }}
              className={cn(
                'inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors',
                !showAll
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border hover:border-primary hover:text-primary',
              )}
            >
              Core buyer answers (6)
            </button>
            <button
              type="button"
              aria-pressed={showAll}
              onClick={() => {
                setShowAll(true)
                setOpen(faqCategories[0].items[0].q)
              }}
              className={cn(
                'inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors',
                showAll
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border hover:border-primary hover:text-primary',
              )}
            >
              All 27 categorized Q&amp;As
            </button>
          </div>
        </div>

        {showAll && (
          <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="FAQ categories">
            {faqCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCat === cat.id}
                onClick={() => {
                  setActiveCat(cat.id)
                  setOpen(cat.items[0].q)
                }}
                className={cn(
                  'inline-flex min-h-10 items-center gap-1.5 rounded-md border px-3.5 text-sm font-medium transition-colors',
                  activeCat === cat.id
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-border text-muted-foreground hover:border-primary hover:text-foreground',
                )}
              >
                <span>{cat.label}</span>
                <span className="font-mono text-xs">{cat.items.length}</span>
              </button>
            ))}
          </div>
        )}

        <div className="max-w-3xl divide-y divide-border border-y border-border">
          {activeList.map((f, i) => {
            const isOpen = open === f.q
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-btn-${i}`}
                    onClick={() => setOpen(isOpen ? null : f.q)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-base font-medium"
                  >
                    {f.q}
                    {isOpen ? (
                      <Minus className="size-4 shrink-0 text-primary" />
                    ) : (
                      <Plus className="size-4 shrink-0 text-primary" />
                    )}
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className={cn(
                    'grid transition-[grid-template-rows] duration-300 [transition-timing-function:var(--ease-precise)]',
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                  )}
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
