import nodemailer from 'nodemailer';
import { z } from 'zod';
import type { Locale } from '@/i18n/routing';
import type { PropertyCategory } from '@/i18n/types';

export interface InquiryEmailPayload {
  referenceId: string;
  mode: 'quick' | 'full';
  locale: Locale;
  fullName: string;
  email?: string;
  phone?: string;
  contact?: string;
  propertyType: PropertyCategory;
  address: string;
  unitCount?: string;
  livingArea?: string;
  notes?: string;
}

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  requireTLS: boolean;
  user: string;
  pass: string;
  from: string;
  to: string;
  sendConfirmation: boolean;
}

const PROPERTY_LABELS: Record<Locale, Record<PropertyCategory, string>> = {
  en: {
    apartment: 'Apartment / Residence',
    'multi-family': 'Multi-Family Home',
    inherited: 'Inherited Property',
    portfolio: 'Real Estate Portfolio',
  },
  nl: {
    apartment: 'Appartement / Woning',
    'multi-family': 'Meergezinswoning',
    inherited: 'Erfgoed / Nalatenschap',
    portfolio: 'Vastgoedportefeuille',
  },
};

function getPropertyLabel(locale: Locale, propertyType: PropertyCategory): string {
  const map = PROPERTY_LABELS[locale] ?? PROPERTY_LABELS.en;
  return map[propertyType] ?? propertyType;
}

const emailCheck = z.string().trim().email();

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function parsePort(raw: string | undefined): number {
  if (!raw) return 465;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 && parsed <= 65535 ? parsed : 465;
}

function parseBoolean(raw: string | undefined, fallback: boolean): boolean {
  if (!raw) return fallback;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'true' || normalized === '1' || normalized === 'yes') {
    return true;
  }
  if (normalized === 'false' || normalized === '0' || normalized === 'no') {
    return false;
  }
  return fallback;
}

/**
 * Resolves validated SMTP transport configuration from environment variables, or null if incomplete.
 */
export function getSmtpConfig(): SmtpConfig | null {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!host || !user || !pass) {
    return null;
  }

  const port = parsePort(process.env.SMTP_PORT?.trim());
  const requestedSecure = parseBoolean(process.env.SMTP_SECURE, port === 465);
  // Ports 587 / 25 / 2525 negotiate STARTTLS rather than implicit TLS on connect.
  const isStartTlsPort = port === 587 || port === 25 || port === 2525;
  if (requestedSecure && isStartTlsPort) {
    console.warn(
      `[inquiry/smtp] Port ${port} uses STARTTLS instead of implicit TLS; overriding secure=false with requireTLS=true.`,
    );
  }
  const secure = isStartTlsPort ? false : requestedSecure;
  const requireTLS = port === 587 || (!secure && requestedSecure);
  const from = sanitizeHeaderValue(
    process.env.SMTP_FROM?.trim() || `HUURBAKEN <${user}>`,
  );
  const to = sanitizeHeaderValue(process.env.CONTACT_TO_EMAIL?.trim() || user);
  const sendConfirmation = parseBoolean(process.env.SMTP_SEND_CONFIRMATION, true);

  return {
    host,
    port,
    secure,
    requireTLS,
    user,
    pass,
    from,
    to,
    sendConfirmation,
  };
}

function resolveReplyEmail(payload: InquiryEmailPayload): string | undefined {
  if (payload.email && emailCheck.safeParse(payload.email).success) {
    return sanitizeHeaderValue(payload.email);
  }
  if (payload.contact && emailCheck.safeParse(payload.contact).success) {
    return sanitizeHeaderValue(payload.contact);
  }
  return undefined;
}

function buildRowsHtml(rows: Array<[string, string | undefined]>): string {
  return rows
    .filter((entry): entry is [string, string] => Boolean(entry[1] && entry[1].trim()))
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #E6E4DF; width: 170px; font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #646966; vertical-align: top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding: 12px 0 12px 16px; border-bottom: 1px solid #E6E4DF; font-size: 15px; line-height: 1.5; color: #141615; vertical-align: top;">
            ${escapeHtml(value)}
          </td>
        </tr>`,
    )
    .join('');
}

function buildAdminEmailHtml(payload: InquiryEmailPayload, replyEmail?: string): string {
  const modeLabel = payload.mode === 'quick' ? 'Quick Callback' : 'Full Property Assessment';
  const propertyLabel = getPropertyLabel(payload.locale, payload.propertyType);
  const phoneOrContact = payload.phone || (replyEmail ? undefined : payload.contact);

  const rowsHtml = buildRowsHtml([
    ['Reference ID', payload.referenceId],
    ['Inquiry Mode', `${modeLabel} (${payload.locale.toUpperCase()})`],
    ['Property Type', propertyLabel],
    ['Property Address', payload.address],
    ['Full Name', payload.fullName],
    ['Email', replyEmail],
    ['Phone / Contact', phoneOrContact],
    ['Units', payload.unitCount],
    ['Living Area', payload.livingArea ? `${payload.livingArea} m²` : undefined],
    ['Notes', payload.notes],
    ['Privacy Consent', 'Confirmed by owner'],
  ]);

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin: 0; padding: 32px 16px; background-color: #F8F7F4; font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #141615;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width: 640px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #E6E4DF; border-radius: 16px; overflow: hidden;">
      <tr>
        <td style="background-color: #254EDB; padding: 24px 32px;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
            <tr>
              <td style="font-size: 18px; font-weight: 700; letter-spacing: 0.16em; color: #FFFFFF; text-transform: uppercase;">
                HUURBAKEN
              </td>
              <td align="right">
                <span style="display: inline-block; background-color: rgba(255,255,255,0.16); color: #FFFFFF; font-size: 12px; font-weight: 600; letter-spacing: 0.08em; padding: 6px 12px; border-radius: 999px;">
                  ${escapeHtml(payload.referenceId)}
                </span>
              </td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding: 32px;">
          <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #E85D3F;">
            New Owner Inquiry
          </p>
          <h1 style="margin: 0 0 24px; font-size: 24px; font-weight: 600; line-height: 1.25; color: #141615;">
            ${escapeHtml(payload.address)}
          </h1>
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-top: 1px solid #E6E4DF;">
            ${rowsHtml}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding: 20px 32px; background-color: #F8F7F4; border-top: 1px solid #E6E4DF; font-size: 12px; color: #646966;">
          Submitted via the HUURBAKEN web platform · Reply directly to this email to reach the property owner.
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildAdminEmailText(payload: InquiryEmailPayload, replyEmail?: string): string {
  const modeLabel = payload.mode === 'quick' ? 'Quick Callback' : 'Full Property Assessment';
  const propertyLabel = getPropertyLabel(payload.locale, payload.propertyType);

  return [
    `HUURBAKEN — New Inquiry (${payload.referenceId})`,
    `Mode: ${modeLabel} (${payload.locale.toUpperCase()})`,
    `Property Type: ${propertyLabel}`,
    `Property Address: ${payload.address}`,
    `Full Name: ${payload.fullName}`,
    replyEmail ? `Email: ${replyEmail}` : null,
    payload.phone ? `Phone: ${payload.phone}` : null,
    payload.contact && !replyEmail ? `Contact: ${payload.contact}` : null,
    payload.unitCount ? `Units: ${payload.unitCount}` : null,
    payload.livingArea ? `Living Area: ${payload.livingArea} m²` : null,
    payload.notes ? `Notes: ${payload.notes}` : null,
    `Consent: Confirmed`,
  ]
    .filter(Boolean)
    .join('\n');
}

function buildConfirmationEmail(payload: InquiryEmailPayload): {
  subject: string;
  html: string;
  text: string;
} {
  const isNl = payload.locale === 'nl';
  const safeAddress = sanitizeHeaderValue(payload.address);
  const propertyLabel = getPropertyLabel(payload.locale, payload.propertyType);

  const subject = isNl
    ? `Bevestiging van uw aanvraag (${payload.referenceId}) — HUURBAKEN`
    : `Inquiry Confirmation (${payload.referenceId}) — HUURBAKEN`;

  const copy = isNl
    ? {
        eyebrow: 'AANVRAAG ONTVANGEN',
        heading: `Bedankt, ${payload.fullName}.`,
        intro:
          'Wij hebben uw woninggegevens in goede orde ontvangen. Een van onze vastgoedspecialisten beoordeelt uw aanvraag en neemt binnen 24 uur persoonlijk contact op.',
        refLabel: 'Referentienummer',
        addressLabel: 'Adres / Stad',
        typeLabel: 'Type vastgoed',
        closing: 'Met vriendelijke groet,\nTeam HUURBAKEN',
      }
    : {
        eyebrow: 'INQUIRY RECEIVED',
        heading: `Thank you, ${payload.fullName}.`,
        intro:
          'We have received your property details cleanly. A HUURBAKEN portfolio specialist is reviewing your submission and will respond personally within 24 hours.',
        refLabel: 'Reference ID',
        addressLabel: 'Property Address',
        typeLabel: 'Property Category',
        closing: 'Warm regards,\nThe HUURBAKEN Team',
      };

  const rowsHtml = buildRowsHtml([
    [copy.refLabel, payload.referenceId],
    [copy.addressLabel, safeAddress],
    [copy.typeLabel, propertyLabel],
  ]);

  const html = `<!DOCTYPE html>
<html lang="${payload.locale}">
  <body style="margin: 0; padding: 32px 16px; background-color: #F8F7F4; font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #141615;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #E6E4DF; border-radius: 16px; overflow: hidden;">
      <tr>
        <td style="background-color: #254EDB; padding: 24px 32px; font-size: 18px; font-weight: 700; letter-spacing: 0.16em; color: #FFFFFF; text-transform: uppercase;">
          HUURBAKEN
        </td>
      </tr>
      <tr>
        <td style="padding: 32px;">
          <p style="margin: 0 0 8px; font-size: 12px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #E85D3F;">
            ${escapeHtml(copy.eyebrow)}
          </p>
          <h1 style="margin: 0 0 14px; font-size: 24px; font-weight: 600; line-height: 1.25; color: #141615;">
            ${escapeHtml(copy.heading)}
          </h1>
          <p style="margin: 0 0 24px; font-size: 15px; line-height: 1.65; color: #646966;">
            ${escapeHtml(copy.intro)}
          </p>
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-top: 1px solid #E6E4DF;">
            ${rowsHtml}
          </table>
          <p style="margin: 24px 0 0; font-size: 14px; line-height: 1.6; color: #141615; white-space: pre-line;">
            ${escapeHtml(copy.closing)}
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = `${copy.heading}\n\n${copy.intro}\n\n${copy.refLabel}: ${payload.referenceId}\n${copy.addressLabel}: ${safeAddress}\n${copy.typeLabel}: ${propertyLabel}\n\n${copy.closing}`;

  return { subject, html, text };
}

/**
 * Dispatches the owner inquiry directly via SMTP and optionally sends a localized receipt.
 */
export async function sendInquiryViaSmtp(
  payload: InquiryEmailPayload,
  config: SmtpConfig,
): Promise<void> {
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    requireTLS: config.requireTLS,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const replyEmail = resolveReplyEmail(payload);
  const safeName = sanitizeHeaderValue(payload.fullName);
  const safeAddress = sanitizeHeaderValue(payload.address);
  const modeTag = payload.mode === 'quick' ? 'Callback' : 'Assessment';
  const adminSubject = `[HUURBAKEN ${payload.referenceId}] ${modeTag}: ${safeAddress} — ${safeName}`;

  await transporter.sendMail({
    from: config.from,
    to: config.to,
    replyTo: replyEmail,
    subject: adminSubject,
    text: buildAdminEmailText(payload, replyEmail),
    html: buildAdminEmailHtml(payload, replyEmail),
  });

  if (config.sendConfirmation && replyEmail) {
    const confirmation = buildConfirmationEmail(payload);
    try {
      await transporter.sendMail({
        from: config.from,
        to: replyEmail,
        replyTo: config.to,
        subject: confirmation.subject,
        text: confirmation.text,
        html: confirmation.html,
      });
    } catch (confirmationError) {
      // Do not fail the lead delivery if only the visitor receipt fails.
      console.warn('[inquiry/smtp] confirmation email failed:', confirmationError);
    }
  }
}
