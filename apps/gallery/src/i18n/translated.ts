import { localizeTexts, useLocale } from '@everykit/ui';

import { type Language } from './language';
import { useLanguage } from './LanguageProvider';

type Texts<Text> = Readonly<Record<Language, Text>>;

interface Translations<Text> extends Texts<Text> {
  readonly inLocale: (language: Language, locale: string) => Text;
}

/**
 * Both languages need the same keys, or it does not compile. Numbers are written as 123 and shown
 * with the digits that people chose, except inside `verbatim`. Days and times that a component
 * reads, such as 2027-02-14, are data and do not belong here, and neither do values that are typed
 * or copied.
 */
const translated = <Text extends NonNullable<unknown>>(texts: Texts<Text>): Translations<Text> => {
  const kept = new Map<string, Text>();

  return {
    ...texts,
    inLocale: (language, locale): Text => {
      const key = `${language} ${locale}`;
      const text = kept.get(key) ?? localizeTexts(texts[language], locale);
      kept.set(key, text);
      return text;
    },
  };
};

const useText = <Text extends NonNullable<unknown>>(texts: Translations<Text>): Text =>
  texts.inLocale(useLanguage(), useLocale());

export { translated, useText, type Translations };
