import { FaqView } from '@/components/views/FaqView';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata = buildPageMetadata('faq', 'nl');

export default function DutchFaqPage() {
  return <FaqView />;
}
