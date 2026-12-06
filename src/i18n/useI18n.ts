'use client';

import { useLocale, useMessages } from 'next-intl';
import { usePathname } from './navigation';
import {
  PATHNAME_TO_ROUTE_KEY,
  ROUTE_KEY_TO_PATHNAME,
  type AppPathname,
  type Locale,
  type RouteKey,
} from './routing';
import type { Dictionary } from './types';

export function useI18n() {
  const locale = useLocale() as Locale;
  const t = useMessages() as unknown as Dictionary;
  const pathname = usePathname();

  const activeRouteKey: RouteKey | null =
    pathname in PATHNAME_TO_ROUTE_KEY
      ? PATHNAME_TO_ROUTE_KEY[pathname as AppPathname]
      : null;

  return {
    locale,
    t,
    pathname,
    activeRouteKey,
    toPathname: (key: RouteKey): AppPathname => ROUTE_KEY_TO_PATHNAME[key],
  };
}
