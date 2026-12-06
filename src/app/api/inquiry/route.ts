import { NextResponse } from 'next/server';
import { z } from 'zod';
import { routing, type Locale } from '@/i18n/routing';
import { getSmtpConfig, sendInquiryViaSmtp } from '@/lib/mailer';

const inquirySchema = z
  .object({
    mode: z.enum(['quick', 'full']),
    locale: z.string().trim().min(2).max(10).optional(),
    fullName: z.string().trim().min(1).max(120),
    email: z.string().trim().email().optional(),
    phone: z.string().trim().max(60).optional(),
    contact: z.string().trim().min(3).max(120).optional(),
    propertyType: z.enum(['apartment', 'multi-family', 'inherited', 'portfolio']),
    address: z.string().trim().min(2).max(240),
    unitCount: z.string().trim().max(30).optional(),
    livingArea: z.string().trim().max(30).optional(),
    notes: z.string().trim().max(2000).optional(),
    consent: z.literal(true),
    _gotcha: z.string().max(100).optional(),
  })
  .refine((val) => Boolean(val.email || val.contact || val.phone), {
    message: 'At least one contact method is required.',
  });

function resolveLocale(raw: string | undefined): Locale {
  return raw === 'nl' ? 'nl' : routing.defaultLocale;
}

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Malformed request payload.' },
      { status: 400 },
    );
  }

  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Invalid inquiry details submitted.' },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const locale = resolveLocale(data.locale);
  const referenceId = `HB-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  // Silently accept honeypot submissions to avoid tipping off automated bots.
  if (data._gotcha && data._gotcha.trim().length > 0) {
    return NextResponse.json({ ok: true, referenceId });
  }

  const smtpConfig = getSmtpConfig();
  if (smtpConfig) {
    try {
      await sendInquiryViaSmtp(
        {
          referenceId,
          mode: data.mode,
          locale,
          fullName: data.fullName,
          email: data.email,
          phone: data.phone,
          contact: data.contact,
          propertyType: data.propertyType,
          address: data.address,
          unitCount: data.unitCount,
          livingArea: data.livingArea,
          notes: data.notes,
        },
        smtpConfig,
      );
      return NextResponse.json({ ok: true, referenceId });
    } catch (error) {
      console.error('[inquiry/smtp] delivery error:', error);
      return NextResponse.json(
        { ok: false, error: 'Email delivery failed via SMTP. Please try again.' },
        { status: 502 },
      );
    }
  }

  const formspreeUrl = process.env.FORMSPREE_ENDPOINT?.trim();
  if (formspreeUrl) {
    try {
      const upstream = await fetch(formspreeUrl, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          referenceId,
          mode: data.mode,
          locale,
          fullName: data.fullName,
          email: data.email,
          phone: data.phone,
          contact: data.contact,
          propertyType: data.propertyType,
          address: data.address,
          unitCount: data.unitCount,
          livingArea: data.livingArea,
          notes: data.notes,
          consent: 'confirmed',
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          { ok: false, error: 'Upstream inquiry delivery failed.' },
          { status: 502 },
        );
      }

      return NextResponse.json({ ok: true, referenceId });
    } catch (error) {
      console.error('[inquiry/formspree] delivery error:', error);
      return NextResponse.json(
        { ok: false, error: 'Upstream inquiry delivery failed.' },
        { status: 502 },
      );
    }
  }

  if (process.env.SMTP_ALLOW_DEMO === 'true') {
    console.info('[inquiry/demo] accepted inquiry without live SMTP:', {
      referenceId,
      mode: data.mode,
      locale,
      propertyType: data.propertyType,
      address: data.address,
    });
    return NextResponse.json({ ok: true, referenceId });
  }

  return NextResponse.json(
    {
      ok: false,
      error:
        locale === 'nl'
          ? 'E-mailverzending (SMTP) is momenteel niet geconfigureerd.'
          : 'Direct email delivery (SMTP) is not configured yet.',
    },
    { status: 503 },
  );
}
