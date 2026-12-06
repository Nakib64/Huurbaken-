import { HowItWorksView } from '@/components/views/HowItWorksView';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata = buildPageMetadata('howItWorks', 'en');

export default function HowItWorksPage() {
  return <HowItWorksView />;
}
