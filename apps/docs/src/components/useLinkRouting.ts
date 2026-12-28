import { useRouter } from 'expo-router';
import { useEffect } from 'react';

import { BASE_PATH } from '@/catalog';

/** Opens links to other pages of the site without loading it again. */
const useLinkRouting = (): void => {
  const router = useRouter();

  useEffect((): (() => void) => {
    const follow = (event: MouseEvent): void => {
      const isNewTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      if (isNewTab || event.button !== 0 || !(event.target instanceof Element)) return;
      const path = event.target.closest('a')?.getAttribute('href');
      if (path?.startsWith(`${BASE_PATH}/`) !== true) return;
      event.preventDefault();
      router.push(path.slice(BASE_PATH.length));
    };
    // Before the components see the click, as they stop it there.
    document.addEventListener('click', follow, true);
    return (): void => document.removeEventListener('click', follow, true);
  }, [router]);
};

export { useLinkRouting };
