import { HomeView } from '@/components/views/HomeView';
import { buildPageMetadata } from '@/lib/metadata';

export const metadata = buildPageMetadata('home', 'nl');

export default function DutchHomePage() {
  return <HomeView />;
}
