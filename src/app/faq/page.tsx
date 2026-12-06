import { FaqView } from '@/components/views/FaqView';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata = buildPageMetadata('faq', 'en');

export default function FaqPage() {
  return <FaqView />;
}
