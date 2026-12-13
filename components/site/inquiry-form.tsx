'use client'

import { useEffect, useId, useState, type FormEvent } from 'react'
import { RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { categories, products } from '@/lib/data'
import { company } from '@/lib/site'

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

interface Captcha {
  glyphs: { ch: string; rotate: number; dy: number }[]
  lines: [number, number, number, number][]
}

function makeCaptcha(): Captcha {
  const glyphs = Array.from({ length: 4 }, () => ({
    ch: ALPHABET[Math.floor(Math.random() * ALPHABET.length)],
    rotate: Math.round(Math.random() * 36 - 18),
    dy: Math.round(Math.random() * 8 - 4),
  }))
  const lines = Array.from({ length: 5 }, () => [
    Math.round(Math.random() * 160),
    Math.round(Math.random() * 52),
    Math.round(Math.random() * 160),
    Math.round(Math.random() * 52),
  ]) as Captcha['lines']
  return { glyphs, lines }
}

const labelClass = 'mb-1.5 block text-sm font-medium'
const selectClass =
  'h-11 w-full rounded-md border border-input bg-background px-3 text-base outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 md:text-sm'

export function InquiryForm({ defaultProduct }: { defaultProduct?: string }) {
  const uid = useId()
  const [captcha, setCaptcha] = useState<Captcha | null>(null)
  const [answer, setAnswer] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    setCaptcha(makeCaptcha())
  }, [])

  const code = captcha?.glyphs.map((g) => g.ch).join('') ?? ''
  const refresh = () => {
    setCaptcha(makeCaptcha())
    setAnswer('')
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    if (answer.trim().toUpperCase() !== code) {
      setError('The characters do not match the image. Please try again.')
      refresh()
      return
    }
    setError(null)
    const get = (k: string) => String(form.get(k) ?? '').trim()
    const subject = `Quote request: ${get('interest') || 'General inquiry'} - ${get('company')}`
    const body = [
      `Name: ${get('name')}`,
      `Company: ${get('company')}`,
      `Email: ${get('email')}`,
      `Phone: ${get('phone')}`,
      `Interest: ${get('interest')}`,
      `Estimated annual volume: ${get('volume')}`,
      '',
      get('message'),
    ].join('\n')
    window.location.href = `${company.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  if (sent) {
    return (
      <div
        role="status"
        className="rounded-lg border border-border bg-card p-6 text-sm leading-relaxed"
      >
        <h3 className="mb-2 text-lg font-semibold">Your quote request is ready</h3>
        <p className="text-muted-foreground">
          Your email application should now show a prepared message to{' '}
          <a className="font-medium text-primary" href={company.emailHref}>
            {company.email}
          </a>
          . Attach your 3D files and drawings, then send. Our engineers reply with a
          manufacturability review.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-4 min-h-11"
          onClick={() => {
            setSent(false)
            setAnswer('')
            setCaptcha(makeCaptcha())
          }}
        >
          Prepare another request
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-4 rounded-lg border border-border bg-card p-5 md:p-6"
      noValidate={false}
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
            className={selectClass}
          >
            <option value="">Select an option</option>
            <option>Mold design and tooling</option>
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
            <option>Other custom part</option>
          </select>
        </div>
        <div>
          <label htmlFor={`${uid}-volume`} className={labelClass}>
            Estimated annual volume
          </label>
          <select id={`${uid}-volume`} name="volume" className={selectClass} defaultValue="">
            <option value="">Select a range</option>
            <option>Under 100,000 pcs</option>
            <option>100,000 to 1,000,000 pcs</option>
            <option>Over 1,000,000 pcs</option>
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
          placeholder="Material, colour, target quantity and delivery location. Attach drawings in your email."
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor={`${uid}-captcha`} className={labelClass}>
          Type the 4 characters shown
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="img"
            aria-label="Graphic CAPTCHA with 4 characters"
            className="h-[52px] w-[160px] overflow-hidden rounded-md border border-input bg-background"
          >
            {captcha ? (
              <svg viewBox="0 0 160 52" className="size-full" aria-hidden="true">
                {captcha.lines.map((l, i) => (
                  <line
                    key={i}
                    x1={l[0]}
                    y1={l[1]}
                    x2={l[2]}
                    y2={l[3]}
                    stroke="#00A8E8"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                ))}
                {captcha.glyphs.map((g, i) => (
                  <text
                    key={i}
                    x={22 + i * 38}
                    y={34 + g.dy}
                    fontSize="26"
                    fontWeight="700"
                    textAnchor="middle"
                    fill="#0A1628"
                    fontFamily="var(--font-jetbrains), monospace"
                    transform={`rotate(${g.rotate} ${22 + i * 38} 26)`}
                  >
                    {g.ch}
                  </text>
                ))}
              </svg>
            ) : null}
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={refresh}
            aria-label="Get a new CAPTCHA image"
            className="size-11"
          >
            <RefreshCw className="size-4" />
          </Button>
          <Input
            id={`${uid}-captcha`}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            required
            maxLength={4}
            autoComplete="off"
            inputMode="text"
            className="h-11 w-32 font-mono uppercase tracking-[0.3em]"
            aria-describedby={error ? `${uid}-captcha-error` : undefined}
          />
        </div>
        {error && (
          <p id={`${uid}-captcha-error`} role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>

      <Button type="submit" className="min-h-12 w-full bg-primary text-base font-semibold hover:bg-brand-deep">
        Request a Quote
      </Button>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Submitting prepares an email to our engineering desk. MOQ is 2,000 pcs. Standard batch
        delivery is 7–10 days.
      </p>
    </form>
  )
}
