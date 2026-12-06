import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { PrivacyView } from '@/components/views/PrivacyView';
import type { Locale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata('privacy', locale as Locale);
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <PrivacyView />;
}
