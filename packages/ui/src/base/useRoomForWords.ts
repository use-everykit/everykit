import { type ViewStyle } from 'react-native';

import { useFontScale } from '../theme';

/**
 * For words beside something else in a row that wraps. They fill the row, and once they would get
 * less than `width` for text of the usual size, what is beside them goes to a line of its own.
 * `fixed` is room for parts that do not grow with the text, such as an icon.
 *
 * There is no `flexShrink`: Yoga ignores the width of the only child that grows and shrinks, and the
 * row would never wrap.
 */
const useRoomForWords = (width: number, fixed: number = 0): ViewStyle => ({
  flexGrow: 1,
  flexBasis: width * useFontScale() + fixed,
  maxWidth: '100%',
});

export { useRoomForWords };
