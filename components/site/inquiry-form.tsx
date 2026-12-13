'use client'

import { useId, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { InquiryCaptchaField } from '@/components/site/inquiry-captcha-field'
import type { StorefrontCategory, StorefrontProduct } from '@/lib/engineering-reference'

const labelClass = 'mb-1.5 block text-sm font-medium'
const selectClass =
  'h-11 w-full rounded-md border border-input bg-background px-3 text-base outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm'

export function InquiryForm({
  categories,
  products,
  contactEmail,
  defaultProduct,
}: {
  categories: StorefrontCategory[]
  products: StorefrontProduct[]
  contactEmail: string
  defaultProduct?: string
}) {
  const uid = useId()
  const [refreshKey, setRefreshKey] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submitting) return
    setError(null)

    const formEl = e.currentTarget
    const form = new FormData(formEl)
    const get = (k: string) => String(form.get(k) ?? '').trim()

    const payload = {
      name: get('name'),
      company: get('company'),
      email: get('email'),
      phone: get('phone'),
      interest: get('interest') || 'General inquiry',
      volume: get('volume') || 'Not specified',
      message: get('message'),
      captchaAnswer: get('captchaAnswer'),
      captchaToken: get('captchaToken'),
      captchaScope: get('captchaScope'),
    }

    setSubmitting(true)
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = (await response.json()) as { ok?: boolean; error?: string }
      if (!response.ok || !data.ok) {
        setError(data.error || 'Submission could not be completed. Please try again.')
        setRefreshKey((k) => k + 1)
        return
      }
      setSent(true)
    } catch {
      setError('Network error while sending your inquiry. Please retry.')
      setRefreshKey((k) => k + 1)
    } finally {
      setSubmitting(false)
    }
  }

  if (sent) {
    return (
      <div
        role="status"
        className="rounded-lg border border-border bg-card p-6 text-sm leading-relaxed"
      >
        <h3 className="mb-2 text-lg font-semibold text-foreground">
          Quote inquiry received
        </h3>
        <p className="text-muted-foreground">
          Your engineering specification inquiry has been recorded for our engineering desk at{' '}
          <a className="font-medium text-primary" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
          . If you have 3D STEP/IGES files to share right away, reply directly to that email.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-4 min-h-11"
          onClick={() => {
            setSent(false)
            setError(null)
            setRefreshKey((k) => k + 1)
          }}
        >
          Send another inquiry
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-4 rounded-lg border border-border bg-card p-5 md:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={labelClass}>
            Full name
          </label>
          <Input id={`${uid}-name`} name="name" required autoComplete="name" className="h-11" />
        </div>
        <div>
          <label htmlFor={`${uid}-company`} className={labelClass}>
            Company
          </label>
          <Input
            id={`${uid}-company`}
            name="company"
            required
            autoComplete="organization"
            className="h-11"
          />
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={labelClass}>
            Work email
          </label>
          <Input
            id={`${uid}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            className="h-11"
          />
        </div>
        <div>
          <label htmlFor={`${uid}-phone`} className={labelClass}>
            Phone
          </label>
          <Input id={`${uid}-phone`} name="phone" type="tel" autoComplete="tel" className="h-11" />
        </div>
        <div>
          <label htmlFor={`${uid}-interest`} className={labelClass}>
            Part or service of interest
          </label>
          <select
            id={`${uid}-interest`}
            name="interest"
            defaultValue={defaultProduct ?? ''}
            required
            className={selectClass}
          >
            <option value="">Select an option</option>
            <option value="Mold design and tooling">Mold design and tooling</option>
            {categories.map((c) => (
              <optgroup key={c.slug} label={c.name}>
                {products
                  .filter((p) => p.category === c.slug)
                  .map((p) => (
                    <option key={p.slug} value={p.name}>
                      {p.name}
                    </option>
                  ))}
              </optgroup>
            ))}
            <option value="Other custom molded part">Other custom molded part</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-volume`} className={labelClass}>
            Estimated annual volume
          </label>
          <select
            id={`${uid}-volume`}
            name="volume"
            className={selectClass}
            defaultValue=""
            required
          >
            <option value="">Select a range</option>
            <option value="2,000 to 50,000 pcs">2,000 to 50,000 pcs</option>
            <option value="50,000 to 500,000 pcs">50,000 to 500,000 pcs</option>
            <option value="500,000 to 2,000,000 pcs">500,000 to 2,000,000 pcs</option>
            <option value="Over 2,000,000 pcs">Over 2,000,000 pcs</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-message`} className={labelClass}>
          Project details
        </label>
        <Textarea
          id={`${uid}-message`}
          name="message"
          required
          rows={4}
          placeholder="Material, surface finish, target tolerance, quantity and delivery destination."
        />
      </div>

      <InquiryCaptchaField refreshKey={refreshKey} />

      {error ? (
        <p
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/5 px-3.5 py-2.5 text-sm text-destructive"
        >
          {error}
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={submitting}
        className="min-h-12 w-full bg-primary text-base font-semibold hover:bg-brand-deep"
      >
        {submitting ? 'Submitting inquiry...' : 'Request a Quote'}
      </Button>
      <p className="text-xs leading-relaxed text-muted-foreground">
        MOQ is 2,000 pcs per part number. Up to 5 T0 evaluation samples per signed contract; batch delivery in 7–10 days.
      </p>
    </form>
  )
}
