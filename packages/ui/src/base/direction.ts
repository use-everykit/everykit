import { Platform, type TextStyle } from 'react-native';

/** For things that read the same way in every language, such as card numbers and keypads. */
const leftToRight: Pick<TextStyle, 'direction' | 'writingDirection'> =
  Platform.OS === 'web'
    ? { writingDirection: 'ltr' }
    : { direction: 'ltr', writingDirection: 'ltr' };

export { leftToRight };
