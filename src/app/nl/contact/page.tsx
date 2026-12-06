import { ContactView } from '@/components/views/ContactView';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata = buildPageMetadata('contact', 'nl');

export default function DutchContactPage() {
  return <ContactView />;
}
