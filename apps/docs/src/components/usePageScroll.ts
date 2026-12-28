import { useEffect, useRef } from 'react';

/** Starts a new page at the top. Going back returns to where the reader was. */
const usePageScroll = (pathname: string): void => {
  const isGoingBack = useRef<boolean>(false);
  const previous = useRef<string>(pathname);

  useEffect((): (() => void) => {
    const markBack = (): void => {
      isGoingBack.current = true;
    };
    window.addEventListener('popstate', markBack);
    return (): void => window.removeEventListener('popstate', markBack);
  }, []);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (!isGoingBack.current) window.scrollTo(0, 0);
    isGoingBack.current = false;
  }, [pathname]);
};

export { usePageScroll };
