import { createContext, useContext, useMemo, useState, type FC, type ReactNode } from 'react';

import {
  createTheme,
  themes,
  type Fonts,
  type Scheme,
  type Theme,
  type ThemeName,
} from '@everykit/ui';

import { useLanguage, type Language } from '@/i18n';

type ThemeChoice = ThemeName | 'custom';
type SchemeChoice = Scheme | 'system';

interface Look {
  readonly themeChoice: ThemeChoice;
  readonly scheme: SchemeChoice;
  readonly theme: Theme;
  readonly setThemeChoice: (choice: ThemeChoice) => void;
  readonly setScheme: (scheme: SchemeChoice) => void;
}

interface LookProviderProps {
  readonly children: ReactNode;
}

const FONTS: Readonly<Record<Language, Fonts>> = {
  en: { regular: 'BricolageGrotesque_400Regular', semibold: 'BricolageGrotesque_600SemiBold' },
  ar: { regular: 'Cairo_400Regular', semibold: 'Cairo_600SemiBold', minLineHeight: 1.6 },
};

const custom: Theme = createTheme({ brand: '#1f3fbf', corners: { outer: 10, joined: 2 } });

const LookContext = createContext<Look | null>(null);

const LookProvider: FC<LookProviderProps> = ({ children }) => {
  const language = useLanguage();
  const [themeChoice, setThemeChoice] = useState<ThemeChoice>('aubergine');
  const [scheme, setScheme] = useState<SchemeChoice>('system');

  const look = useMemo<Look>(() => {
    const chosen = themeChoice === 'custom' ? custom : themes[themeChoice];
    return {
      themeChoice,
      scheme,
      theme: { ...chosen, fonts: FONTS[language] },
      setThemeChoice,
      setScheme,
    };
  }, [themeChoice, scheme, language]);

  return <LookContext value={look}>{children}</LookContext>;
};

const useLook = (): Look => {
  const look = useContext(LookContext);
  if (look === null) throw new Error('useLook needs a LookProvider above it.');
  return look;
};

export { LookProvider, useLook, type SchemeChoice, type ThemeChoice };
