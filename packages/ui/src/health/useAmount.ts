import { useState } from 'react';

import { decimalSeparator } from '../base';
import { cleanAmount, roundedText, toNumber, typedAmount } from '../fields';
import { useLocale } from '../theme';

interface AmountOptions {
  readonly value: number | undefined;
  readonly onChange: (value: number | undefined) => void;
  /** Decimals that people can type. */
  readonly places: number;
}

interface AmountInput {
  readonly value: string;
  readonly onChange: (typed: string) => void;
}

/** Keeps what people type, such as "82." on the way to 82.5, for as long as it means the value. */
const useAmount = ({ value, onChange, places }: AmountOptions): AmountInput => {
  const locale = useLocale();
  const separator = decimalSeparator(locale);
  const [draft, setDraft] = useState<string | undefined>(undefined);
  const shown = value === undefined ? '' : roundedText(value, places);
  const isCurrent =
    draft !== undefined && roundedText(Number(draft), places) === roundedText(value ?? 0, places);

  return {
    value: typedAmount(isCurrent ? draft : shown, locale, separator),
    onChange: (typed): void => {
      const next = cleanAmount(typed, places, separator);
      setDraft(next);
      onChange(toNumber(next));
    },
  };
};

export { useAmount, type AmountInput, type AmountOptions };
