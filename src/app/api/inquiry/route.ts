import { NextResponse } from 'next/server';
import { z } from 'zod';
import { routing } from '@/i18n/routing';

const inquirySchema = z.object({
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
});

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const parsed = inquirySchema.safeParse(raw);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'Invalid inquiry details submitted.' },
        { status: 400 },
      );
    }

    const data = parsed.data;
    const referenceId = `HB-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    if (data._gotcha && data._gotcha.trim().length > 0) {
      return NextResponse.json({ ok: true, referenceId });
    }

    const formspreeUrl = process.env.FORMSPREE_ENDPOINT?.trim();
    if (formspreeUrl) {
      const upstream = await fetch(formspreeUrl, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          referenceId,
          mode: data.mode,
          locale: data.locale ?? routing.defaultLocale,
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
    }

    return NextResponse.json({ ok: true, referenceId });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Malformed request payload.' },
      { status: 400 },
    );
  }
}
