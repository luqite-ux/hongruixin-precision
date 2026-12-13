import { NextResponse } from 'next/server'
import { z } from 'zod'
import {
  createSupabaseCaptchaContextFromEnv,
  verifyCaptchaSubmission,
} from '@/lib/inquiry-captcha'
import { getAdminSupabase } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  company: z.string().trim().min(1).max(160),
  interest: z.string().trim().min(1).max(200),
  volume: z.string().trim().min(1).max(120),
  message: z.string().trim().max(3000).optional().default(''),
  phone: z.string().trim().max(60).optional().default(''),
  captchaAnswer: z.string().trim().min(4).max(8),
  captchaToken: z.string().trim().min(20),
  captchaScope: z.string().trim().min(16).max(160),
})

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body.' }, { status: 400 })
  }

  const parsed = inquirySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Please complete all required fields with valid information.' },
      { status: 400 },
    )
  }

  const secret = process.env.CAPTCHA_SECRET?.trim()
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  if (!secret || !tenantId) {
    return NextResponse.json(
      { ok: false, error: 'Inquiry service is not configured.' },
      { status: 503 },
    )
  }

  try {
    const context = createSupabaseCaptchaContextFromEnv(process.env)
    const captcha = await verifyCaptchaSubmission({
      secret,
      tenantId: context.tenantId,
      siteScope: context.siteScope,
      scope: parsed.data.captchaScope,
      token: parsed.data.captchaToken,
      answer: parsed.data.captchaAnswer,
      store: context.store,
    })

    if (!captcha.ok) {
      const errorMessage =
        captcha.code === 'expired'
          ? 'Verification code expired. Please refresh and try again.'
          : 'Verification code is incorrect. Please refresh and try again.'
      return NextResponse.json({ ok: false, error: errorMessage }, { status: 400 })
    }

    const supabase = getAdminSupabase()
    const fullMessage = [
      `Part or Service Interest: ${parsed.data.interest}`,
      `Estimated Annual Volume: ${parsed.data.volume}`,
      parsed.data.message ? `Details: ${parsed.data.message}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    const { data: inserted, error } = await supabase
      .from('inquiries')
      .insert({
        tenant_id: tenantId,
        name: parsed.data.name,
        email: parsed.data.email,
        company: parsed.data.company,
        phone: parsed.data.phone || null,
        subject: parsed.data.interest,
        message: fullMessage,
        status: 'unread',
      })
      .select('id')
      .single()

    if (error || !inserted?.id) {
      return NextResponse.json(
        { ok: false, error: 'Unable to record inquiry at this time. Please email chenli@hrxinj.com.' },
        { status: 500 },
      )
    }

    try {
      const adminOrigin = (process.env.NEXT_PUBLIC_ADMIN_URL || 'https://admin.globle-trade.com')
        .trim()
        .replace(/\/+$/, '')
      const notifySecret = process.env.INQUIRY_NOTIFY_SECRET?.trim()
      await fetch(`${adminOrigin}/api/inquiries/notify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(notifySecret ? { 'x-inquiry-notify-secret': notifySecret } : {}),
        },
        body: JSON.stringify({ tenantId, inquiryId: inserted.id }),
        signal: AbortSignal.timeout(4000),
      })
    } catch {
      // Non-blocking notification failure does not affect recorded inquiry
    }

    return NextResponse.json({ ok: true, id: inserted.id })
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to process inquiry right now. Please try again.' },
      { status: 500 },
    )
  }
}
