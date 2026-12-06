import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { routing } from '@/i18n/routing';
import '../globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '') ||
  'https://huurbaken.de';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'HUURBAKEN',
  authors: [{ name: 'HUURBAKEN' }],
  creator: 'HUURBAKEN',
  publisher: 'HUURBAKEN',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
      { url: '/icon', type: 'image/png', sizes: '64x64' },
    ],
    shortcut: '/favicon.svg',
    apple: [{ url: '/apple-icon', type: 'image/png', sizes: '180x180' }],
  },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages({ locale });

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'HUURBAKEN',
    url: SITE_URL,
    logo: `${SITE_URL}/brand/huurbaken-logo-light.svg`,
  };

  return (
    <html lang={locale} className={plusJakartaSans.variable}>
      <body className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
          timeZone="Europe/Berlin"
          formats={{}}
          now={new Date('2026-01-01T00:00:00.000Z')}
        >
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
