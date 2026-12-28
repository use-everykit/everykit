import { type ViewStyle } from 'react-native';

import { usePlaceStyle } from '../base';
import { useTheme } from '../theme';

/** Rounder than on a phone, so that the first and last row follow the edge of the screen. */
const CORNER_SCALE: number = 1.4;

const ROW: ViewStyle = {
  minHeight: 52,
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
  paddingHorizontal: 14,
  paddingVertical: 8,
};

/** The size and corners of anything as wide as the screen. */
const useRowStyle = (): ViewStyle => {
  const { corners } = useTheme();
  return { ...ROW, ...usePlaceStyle(corners.outer * CORNER_SCALE) };
};

export { useRowStyle };
