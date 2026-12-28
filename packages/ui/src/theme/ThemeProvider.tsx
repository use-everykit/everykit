import { createContext, useContext, useMemo, type FC, type ReactNode } from 'react';
import { useColorScheme, useWindowDimensions } from 'react-native';

import { type Colors } from './colors';
import { type Corners, type Fonts, type Theme } from './createTheme';
import { FontScaleContext } from './fontScale';
import { themes } from './themes';
import { useIsHydrated } from './useIsHydrated';

type Scheme = 'light' | 'dark';

interface CurrentTheme {
  readonly scheme: Scheme;
  readonly colors: Colors;
  readonly corners: Corners;
  readonly fonts: Fonts | undefined;
}

interface ThemeProviderProps {
  readonly theme?: Theme;
  /** Follows the device unless set. */
  readonly scheme?: Scheme | 'system';
  readonly children: ReactNode;
}

const resolve = (theme: Theme, scheme: Scheme): CurrentTheme => ({
  scheme,
  colors: theme[scheme],
  corners: theme.corners,
  fonts: theme.fonts,
});

const ThemeContext = createContext<CurrentTheme>(resolve(themes.aubergine, 'light'));

/** Light and dark together, for a part that is always dark. */
const BothSchemesContext = createContext<Theme>(themes.aubergine);

const useDeviceScheme = (): Scheme => {
  const scheme = useColorScheme();
  const isHydrated = useIsHydrated();
  return isHydrated && scheme === 'dark' ? 'dark' : 'light';
};

const ThemeProvider: FC<ThemeProviderProps> = ({
  theme = themes.aubergine,
  scheme = 'system',
  children,
}) => {
  const { fontScale } = useWindowDimensions();
  const deviceScheme = useDeviceScheme();
  const chosenScheme = scheme === 'system' ? deviceScheme : scheme;
  const current = useMemo<CurrentTheme>(() => resolve(theme, chosenScheme), [theme, chosenScheme]);

  return (
    <FontScaleContext value={fontScale}>
      <BothSchemesContext value={theme}>
        <ThemeContext value={current}>{children}</ThemeContext>
      </BothSchemesContext>
    </FontScaleContext>
  );
};

interface OnBlackProps {
  readonly children: ReactNode;
}

/** The dark colors on true black, whatever the scheme of the app, for the screen of a watch. */
const OnBlack: FC<OnBlackProps> = ({ children }) => {
  const theme = useContext(BothSchemesContext);
  const onBlack = useMemo<CurrentTheme>(() => {
    const { colors, ...rest } = resolve(theme, 'dark');
    return { ...rest, colors: { ...colors, canvas: '#000000' } };
  }, [theme]);

  return <ThemeContext value={onBlack}>{children}</ThemeContext>;
};

const useTheme = (): CurrentTheme => useContext(ThemeContext);

export {
  BothSchemesContext,
  OnBlack,
  ThemeContext,
  ThemeProvider,
  useTheme,
  type CurrentTheme,
  type Scheme,
  type ThemeProviderProps,
};
