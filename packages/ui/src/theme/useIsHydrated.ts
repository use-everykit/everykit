import { useSyncExternalStore } from 'react';

const subscribeToNothing = (): (() => void) => () => undefined;

/**
 * False on the server and in the first render of a page that came from it, as both have to match.
 * Anything that depends on the device or the clock waits for true.
 */
const useIsHydrated = (): boolean =>
  useSyncExternalStore<boolean>(
    subscribeToNothing,
    () => true,
    () => false,
  );

export { useIsHydrated };
