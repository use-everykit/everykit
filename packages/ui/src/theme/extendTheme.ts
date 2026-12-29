import { changeColors } from './changeColors';
import { type Theme, type ThemeOptions } from './createTheme';
import { defined } from './defined';

type ThemeChanges = Omit<ThemeOptions, 'brand' | 'accent'>;

/** A finished theme with some of its colors, corners or fonts changed. */
const extendTheme = (theme: Theme, { light, dark, corners = {}, fonts }: ThemeChanges): Theme => ({
  light: changeColors(theme.light, light),
  dark: changeColors(theme.dark, dark),
  corners: { ...theme.corners, ...defined(corners) },
  fonts: fonts ?? theme.fonts,
});

export { extendTheme, type ThemeChanges };
