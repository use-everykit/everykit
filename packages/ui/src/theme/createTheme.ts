import { changeColors } from './changeColors';
import { createPalette, darkColors, lightColors, type Colors, type Palette } from './colors';
import { defined } from './defined';

/** Names of loaded font families, one for each weight. */
interface Fonts {
  readonly regular: string;
  readonly semibold: string;
  /**
   * The least height of a line, as a multiple of the text size, for letters that reach far up or
   * down. Arabic gets 1.5 when it is left out.
   */
  readonly minLineHeight?: number | undefined;
}

interface Corners {
  /** Where a component ends. */
  readonly outer: number;
  /** Where it joins the next one in a group. */
  readonly joined: number;
}

interface Theme {
  readonly light: Colors;
  readonly dark: Colors;
  readonly corners: Corners;
  /** The system font when left out. */
  readonly fonts?: Fonts | undefined;
}

interface ThemeOptions {
  /** A hex color like #4a1942. */
  readonly brand: string;
  /** Worked out from the brand color when left out. */
  readonly accent?: string;
  /** Colors of your own for light mode. The rest is worked out from the brand color. */
  readonly light?: Partial<Colors>;
  /** The same for dark mode. */
  readonly dark?: Partial<Colors>;
  readonly corners?: Partial<Corners>;
  readonly fonts?: Fonts;
}

const CORNERS: Corners = { outer: 17, joined: 4 };

const fromPalette = (palette: Palette): Theme => ({
  light: lightColors(palette),
  dark: darkColors(palette),
  corners: CORNERS,
});

const createTheme = ({ brand, accent, light, dark, corners = {}, fonts }: ThemeOptions): Theme => {
  const theme = fromPalette(createPalette(brand, accent));
  return {
    light: changeColors(theme.light, light),
    dark: changeColors(theme.dark, dark),
    corners: { ...theme.corners, ...defined(corners) },
    fonts,
  };
};

export { createTheme, fromPalette, type Corners, type Fonts, type Theme, type ThemeOptions };
