import { PrivacyView } from '@/components/views/PrivacyView';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata = buildPageMetadata('privacy', 'en');

export default function PrivacyPage() {
  return <PrivacyView />;
}
