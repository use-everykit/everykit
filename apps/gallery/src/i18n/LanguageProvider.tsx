import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type FC,
  type ReactNode,
} from 'react';
import { Platform } from 'react-native';

import { type MonthNames, type Numerals } from '@everykit/ui';

import {
  languageSetting,
  monthNamesSetting,
  numeralsSetting,
  type Language,
  type Setting,
} from './language';

interface LanguageProviderProps {
  readonly children: ReactNode;
}

const LanguageContext = createContext<Language>('en');

const useSetting = <Value extends string>(
  { subscribe, current }: Setting<Value>,
  onServer: Value,
): Value => useSyncExternalStore<Value>(subscribe, current, () => onServer);

const useNumerals = (): Numerals => useSetting(numeralsSetting, 'arab');

const useMonthNames = (): MonthNames => useSetting(monthNamesSetting, 'levant');

const LanguageProvider: FC<LanguageProviderProps> = ({ children }) => {
  const language = useSetting(languageSetting, 'en');

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    // +html.tsx hides a page that has yet to turn around.
    if (language === languageSetting.current()) document.documentElement.style.visibility = '';
  }, [language]);

  return <LanguageContext value={language}>{children}</LanguageContext>;
};

const useLanguage = (): Language => useContext(LanguageContext);

export { LanguageProvider, useLanguage, useMonthNames, useNumerals };
