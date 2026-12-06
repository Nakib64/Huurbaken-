import { Plus_Jakarta_Sans } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { NotFoundView } from '@/components/views/NotFoundView';
import enMessages from '../../messages/en.json';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export default function RootNotFound() {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col">
        <NextIntlClientProvider
          locale="en"
          messages={enMessages}
          timeZone="Europe/Berlin"
          formats={{}}
          now={new Date('2026-01-01T00:00:00.000Z')}
        >
          <SmoothScrollProvider>
            <NotFoundView />
          </SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
