import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { ContactView } from '@/components/views/ContactView';
import type { Locale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata('contact', locale as Locale);
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ContactView />;
}
