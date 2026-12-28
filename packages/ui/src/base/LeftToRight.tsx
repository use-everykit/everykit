import { type FC } from 'react';
import { Platform, View, type ViewProps } from 'react-native';

import { DirectionContext } from '../theme';
import { leftToRight } from './direction';

// On the web, start and end corners and paddings inside only follow the `dir` attribute.
const DIRECTION = Platform.OS === 'web' ? { dir: 'ltr' } : {};

/** Keeps keypads and plans of a room the same way round in every language. */
const LeftToRight: FC<ViewProps> = ({ style, ...viewProps }) => {
  return (
    <DirectionContext value="ltr">
      <View {...viewProps} {...DIRECTION} style={[leftToRight, style]} />
    </DirectionContext>
  );
};

export { LeftToRight };
