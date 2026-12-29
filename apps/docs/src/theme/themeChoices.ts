import { themes, type Swatch, type ThemeName } from '@everykit/ui';

const isThemeName = (name: string): name is ThemeName => name in themes;

/** In the order of the package, each with the main color of its light mode. */
const THEME_CHOICES: readonly Swatch<ThemeName>[] = Object.keys(themes)
  .filter(isThemeName)
  .map((name) => ({
    value: name,
    label: name.charAt(0).toUpperCase() + name.slice(1),
    color: themes[name].light.primary,
  }));

export { THEME_CHOICES };
