import { getMessages } from 'next-intl/server';
import type { Dictionary } from './types';

export async function getDictionary(): Promise<Dictionary> {
  const messages = await getMessages();
  return messages as unknown as Dictionary;
}

export type { Dictionary, PropertyCategory } from './types';
