import { Platform, type ViewProps, type ViewStyle } from 'react-native';

import { type Colors } from '../theme';

/** Props of react-native-macos that React Native's types leave out. */
interface MacKeyProps extends ViewProps {
  readonly enableFocusRing?: boolean;
  readonly keyDownEvents?: readonly { readonly key: string }[];
}

const RING: number = 2.5;

/** For views that draw their own focus ring. */
const NO_SYSTEM_RING: MacKeyProps = { enableFocusRing: false };

/** For views that handle these keys. The Mac would scroll the page with them, or beep. */
const claimKeys = (...keys: readonly string[]): MacKeyProps =>
  Platform.OS === 'macos' ? { keyDownEvents: keys.map((key) => ({ key })) } : {};

/**
 * Inside the edge, where a neighbor cannot cover it. The line in the color of the page keeps it
 * visible on a button that is as dark as the ring. The same as on the web, see pointerCss.ts.
 */
const ringInside = ({ canvas, primary }: Pick<Colors, 'canvas' | 'primary'>): ViewStyle => ({
  boxShadow: [
    { inset: true, offsetX: 0, offsetY: 0, spreadDistance: RING, color: primary },
    { inset: true, offsetX: 0, offsetY: 0, spreadDistance: RING * 2, color: canvas },
  ],
});

/** For something small that has room around it, such as the thumb of a slider. */
const ringAround = ({ primary }: Pick<Colors, 'primary'>): ViewStyle => ({
  outlineStyle: 'solid',
  outlineWidth: RING,
  outlineColor: primary,
  outlineOffset: 2,
});

export { claimKeys, NO_SYSTEM_RING, ringAround, ringInside, type MacKeyProps };
