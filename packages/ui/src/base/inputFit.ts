import { Platform, type TextInputProps, type TextStyle } from 'react-native';

/**
 * The Mac writes at the top of a tall input, so there the input is only as tall as its text. With
 * padding instead, the text would jump up as soon as the width changes while somebody types.
 */
const inputFit: TextStyle | undefined = Platform.select<TextStyle>({
  macos: { alignSelf: 'center', minHeight: 0, paddingVertical: 0 },
});

/** For such an input, which then also takes the clicks above and below the text. */
const inputReach: TextInputProps =
  Platform.OS === 'macos' ? { hitSlop: { top: 16, bottom: 16 } } : {};

export { inputFit, inputReach };
