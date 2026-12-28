import { createContext, useContext } from 'react';
import { I18nManager, Platform } from 'react-native';

type Direction = 'ltr' | 'rtl';

/** The web takes the direction from the page, and I18nManager knows nothing about it there. */
const isRtl = (): boolean =>
  Platform.OS === 'web'
    ? typeof document !== 'undefined' && document.documentElement.dir === 'rtl'
    : I18nManager.isRTL;

/** The `dir` of a page can change while it is open. The setting of a phone only when the app starts. */
const subscribeToDirection = (onChange: () => void): (() => void) => {
  if (Platform.OS !== 'web') return () => undefined;
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['dir'] });
  return () => observer.disconnect();
};

/** Parts that stay the same way round, such as a keypad, set it to `ltr` for what is inside. */
const DirectionContext = createContext<Direction | undefined>(undefined);

/** Apps can turn around while they run, so handlers use this too and not what the phone says. */
const useIsRtl = (): boolean => useContext(DirectionContext) === 'rtl';

export { DirectionContext, isRtl, subscribeToDirection, useIsRtl, type Direction };
