import { AboutView } from '@/components/views/AboutView';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata = buildPageMetadata('about', 'nl');

export default function DutchAboutPage() {
  return <AboutView />;
}
