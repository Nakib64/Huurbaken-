import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { HowItWorksView } from '@/components/views/HowItWorksView';
import type { Locale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/metadata';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata('howItWorks', locale as Locale);
}

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HowItWorksView />;
}
