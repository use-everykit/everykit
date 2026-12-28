import { Platform } from 'react-native';

import { type MonthNames, type Numerals } from '@everykit/ui';

type Language = 'en' | 'ar';

/** What the home page lets people choose about language, kept between visits on the web. */
interface Setting<Value extends string> {
  readonly current: () => Value;
  readonly change: (value: Value) => void;
  readonly subscribe: (listener: () => void) => () => void;
}

const isSaved = Platform.OS === 'web' && typeof localStorage !== 'undefined';

const createSetting = <Value extends string>(
  key: string,
  values: readonly Value[],
  usual: Value,
): Setting<Value> => {
  const listeners = new Set<() => void>();
  const saved = isSaved ? localStorage.getItem(key) : null;
  let current = values.find((value) => value === saved) ?? usual;

  return {
    current: () => current,
    change: (value): void => {
      current = value;
      if (isSaved) localStorage.setItem(key, value);
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener): (() => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
};

const languageSetting = createSetting<Language>('language', ['en', 'ar'], 'en');
const numeralsSetting = createSetting<Numerals>('numerals', ['arab', 'latn'], 'arab');
const monthNamesSetting = createSetting<MonthNames>(
  'monthNames',
  ['levant', 'gulf', 'maghreb'],
  'levant',
);

const changeLanguage = languageSetting.change;
const changeNumerals = numeralsSetting.change;
const changeMonthNames = monthNamesSetting.change;

export {
  changeLanguage,
  changeMonthNames,
  changeNumerals,
  languageSetting,
  monthNamesSetting,
  numeralsSetting,
  type Language,
  type Setting,
};
