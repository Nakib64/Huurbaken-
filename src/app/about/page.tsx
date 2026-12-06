import { AboutView } from '@/components/views/AboutView';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata = buildPageMetadata('about', 'en');

export default function AboutPage() {
  return <AboutView />;
}
