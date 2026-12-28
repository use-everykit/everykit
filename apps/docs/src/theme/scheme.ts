import { useSyncExternalStore } from 'react';

import { type Scheme } from '@everykit/ui';

const listeners = new Set<() => void>();

const subscribe = (onChange: () => void): (() => void) => {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
};

const currentScheme = (): Scheme =>
  document.documentElement.dataset['scheme'] === 'dark' ? 'dark' : 'light';

const useScheme = (): Scheme =>
  useSyncExternalStore<Scheme>(subscribe, currentScheme, () => 'light');

const setScheme = (scheme: Scheme): void => {
  document.documentElement.dataset['scheme'] = scheme;
  localStorage.setItem('scheme', scheme);
  listeners.forEach((notify) => notify());
};

export { setScheme, useScheme };
