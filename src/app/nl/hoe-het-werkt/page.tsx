import { HowItWorksView } from '@/components/views/HowItWorksView';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata = buildPageMetadata('howItWorks', 'nl');

export default function DutchHowItWorksPage() {
  return <HowItWorksView />;
}
