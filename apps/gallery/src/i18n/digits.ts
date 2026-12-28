import { localizeDigits, useLocale } from '@everykit/ui';

/** For text that does not come from `useText`, which does this by itself. */
const useDigits = (): ((text: string) => string) => {
  const locale = useLocale();
  return (text) => localizeDigits(text, locale);
};

export { useDigits };
