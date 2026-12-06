import { HomeView } from '@/components/views/HomeView';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata = buildPageMetadata('home', 'en');

export default function HomePage() {
  return <HomeView />;
}
