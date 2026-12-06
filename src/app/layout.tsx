import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { I18nProvider } from '@/i18n/I18nProvider';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'HUURBAKEN — Direct Acquisition for Rented German Homes',
  description:
    'We acquire leased apartments, multi-family buildings, and residential portfolios directly from owners across Germany.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable} suppressHydrationWarning>
      <body className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
        <I18nProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
