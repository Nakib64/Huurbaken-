import { ImageResponse } from 'next/og';
import { routing } from '@/i18n/routing';

export const alt = 'HUURBAKEN — Guaranteed Long-Term Rental Income';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const OG_COPY = {
  en: {
    eyebrow: 'ARCHITECTURAL ASSET MANAGEMENT',
    headline: 'Effortless long-term leasing.',
    subline: 'Guaranteed monthly income with zero vacancy risk.',
    badge: 'FIXED LEASE · ZERO VACANCY · FULL MAINTENANCE',
  },
  nl: {
    eyebrow: 'ZORGELOOS VASTGOEDBEHEER',
    headline: 'Zorgeloos langdurig verhuren.',
    subline: 'Gegarandeerde maandelijkse huur zonder leegstandsrisico.',
    badge: 'VASTE HUUR · GEEN LEEGSTAND · VOLLEDIG ONDERHOUD',
  },
} as const;

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const copy = locale === 'nl' ? OG_COPY.nl : OG_COPY.en;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#F8F7F4',
          padding: '64px 72px',
          position: 'relative',
        }}
      >
        {/* Subtle architectural rule lines */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '8px',
            background: '#254EDB',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '280px',
            height: '8px',
            background: '#E85D3F',
            display: 'flex',
          }}
        />

        {/* Top header with brand mark & wordmark */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '18px',
                background: '#254EDB',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="44" height="44" viewBox="0 0 32 32" fill="none">
                <path
                  d="M4.5 26.75V13.25L15 5.75L25.5 13.25V26.75H18.25V18H11.75V26.75H4.5Z"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="25.25" cy="7.25" r="4.1" fill="#254EDB" />
                <circle cx="25.25" cy="7.25" r="3.1" fill="#E85D3F" />
              </svg>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span
                style={{
                  fontSize: '30px',
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                  color: '#141615',
                }}
              >
                HUURBAKEN
              </span>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  color: '#254EDB',
                }}
              >
                {copy.eyebrow}
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: '#FFFFFF',
              border: '1px solid #E6E4DF',
              borderRadius: '999px',
              padding: '12px 22px',
            }}
          >
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '999px',
                background: '#E85D3F',
                display: 'flex',
              }}
            />
            <span
              style={{
                fontSize: '14px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                color: '#141615',
              }}
            >
              huurbaken.de
            </span>
          </div>
        </div>

        {/* Central headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            maxWidth: '940px',
          }}
        >
          <div
            style={{
              fontSize: '66px',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#141615',
            }}
          >
            {copy.headline}
          </div>
          <div
            style={{
              fontSize: '30px',
              fontWeight: 400,
              lineHeight: 1.35,
              color: '#646966',
            }}
          >
            {copy.subline}
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #E6E4DF',
            paddingTop: '28px',
            width: '100%',
          }}
        >
          <span
            style={{
              fontSize: '15px',
              fontWeight: 600,
              letterSpacing: '0.14em',
              color: '#646966',
            }}
          >
            {copy.badge}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '32px',
                height: '4px',
                borderRadius: '99px',
                background: '#254EDB',
                display: 'flex',
              }}
            />
            <div
              style={{
                width: '12px',
                height: '4px',
                borderRadius: '99px',
                background: '#E85D3F',
                display: 'flex',
              }}
            />
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
