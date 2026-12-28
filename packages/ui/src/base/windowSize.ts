import { useWindowDimensions } from 'react-native';

import { useIsHydrated } from '../theme';

interface WindowSize {
  readonly width: number;
  readonly height: number;
}

/** What the server draws a page with, as it knows nothing of the window. */
const NO_WINDOW: WindowSize = { width: 0, height: 0 };

/** The Mac measures the window by itself, see windowSize.macos.ts. */
const useWindowSize = (): WindowSize => {
  const size = useWindowDimensions();
  return useIsHydrated() ? size : NO_WINDOW;
};

export { useWindowSize, type WindowSize };
