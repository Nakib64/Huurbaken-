import { PrivacyView } from '@/components/views/PrivacyView';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata = buildPageMetadata('privacy', 'nl');

export default function DutchPrivacyPage() {
  return <PrivacyView />;
}
