import { useState } from 'react';
import { type ViewProps } from 'react-native';

import { useFontScale } from '../theme';

interface Room {
  /** The width at the default text size, so it shrinks as the text grows. Infinite until laid out. */
  readonly room: number;
  readonly onLayout: NonNullable<ViewProps['onLayout']>;
}

/** Tells how much text fits next to each other in a view. `largestScale` is where the text stops growing. */
const useRoom = (largestScale: number = Infinity): Room => {
  const fontScale = useFontScale();
  const [width, setWidth] = useState<number>(Infinity);
  return {
    room: width / Math.min(fontScale, largestScale),
    onLayout: ({ nativeEvent }) => setWidth(nativeEvent.layout.width),
  };
};

export { useRoom, type Room };
