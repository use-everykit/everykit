import { createContext } from 'react';
import { type StyleProp, type TextStyle } from 'react-native';

/** The look of the text around a link, which a button inside the text does not take over. */
const SentenceContext = createContext<StyleProp<TextStyle>>(undefined);

export { SentenceContext };
