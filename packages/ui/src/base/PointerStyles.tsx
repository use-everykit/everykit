import { type FC } from 'react';
import { Platform } from 'react-native';

import { useTheme } from '../theme';
import { pointerCss } from './pointerCss';

/** How everything looks below a mouse and with the focus of a keyboard. A phone does without. */
const PointerStyles: FC = () => {
  const { colors } = useTheme();

  return Platform.OS === 'web' ? <style>{pointerCss(colors)}</style> : null;
};

export { PointerStyles };
