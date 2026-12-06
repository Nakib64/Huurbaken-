import { ContactView } from '@/components/views/ContactView';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata = buildPageMetadata('contact', 'en');

export default function ContactPage() {
  return <ContactView />;
}
