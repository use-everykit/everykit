import { type FC } from 'react';
import { View } from 'react-native';

import { useTheme } from '../theme';

type ActivityLevel = 0 | 1 | 2;

interface ActivityDotProps {
  readonly level: ActivityLevel;
  /** Less than 1 where the dots stand close together. */
  readonly scale?: number;
}

const SIZES: Readonly<Record<ActivityLevel, number>> = { 0: 5, 1: 11, 2: 18 };

const ActivityDot: FC<ActivityDotProps> = ({ level, scale = 1 }) => {
  const { colors } = useTheme();
  const side = SIZES[level] * scale;

  return (
    <View
      style={{
        width: side,
        height: side,
        borderRadius: side * 0.28,
        backgroundColor: level === 0 ? colors.line : colors.primary,
      }}
    />
  );
};

export { ActivityDot, type ActivityDotProps, type ActivityLevel };
