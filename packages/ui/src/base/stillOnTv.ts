import { type ViewProps } from 'react-native';

import { isAppleTv } from './isAppleTv';

/** A prop of react-native-tvos that React Native's types leave out. */
interface TiltProps extends ViewProps {
  readonly tvParallaxProperties?: { readonly enabled: boolean };
}

/**
 * For focusable views. An Apple TV would tilt them with every touch of the remote, and put them
 * back behind their neighbors after a press, where the ring is covered.
 */
const stillOnTv: TiltProps = isAppleTv ? { tvParallaxProperties: { enabled: false } } : {};

export { stillOnTv };
