import { createContext, useContext } from 'react';
import { useWindowDimensions } from 'react-native';

import { type WindowSize } from './windowSize';

/**
 * React Native on the Mac gives the size of the screen while the app is not in front, and counts the
 * title bar. This is the size of the page, which the provider measures.
 */
const WindowSizeContext = createContext<WindowSize | null>(null);

const useWindowSize = (): WindowSize => {
  const screen = useWindowDimensions();
  return useContext(WindowSizeContext) ?? screen;
};

export { useWindowSize, WindowSizeContext, type WindowSize };
