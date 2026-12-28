import { useSyncExternalStore } from 'react';
import { Dimensions } from 'react-native';

import { sizeOfWidth, type WindowSize } from './windowWidth';

const subscribe = (onChange: () => void): (() => void) => {
  const subscription = Dimensions.addEventListener('change', onChange);
  return () => subscription.remove();
};

const windowSize = (): WindowSize => sizeOfWidth(Dimensions.get('window').width);

const useWindowSize = (): WindowSize =>
  useSyncExternalStore<WindowSize>(subscribe, windowSize, () => 'usual');

export { useWindowSize };
