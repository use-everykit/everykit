import { createContext, useContext } from 'react';
import { PixelRatio } from 'react-native';

/** Read once by the provider, so that a screen full of icons does not listen to the window. */
const FontScaleContext = createContext<number | null>(null);

const useFontScale = (): number => useContext(FontScaleContext) ?? PixelRatio.getFontScale();

export { FontScaleContext, useFontScale };
