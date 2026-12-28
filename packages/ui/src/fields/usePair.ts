import { useState } from 'react';

import { cleanAmount, roundedText, toNumber, typedAmount } from './numbers';

interface PairOptions {
  /** The amount on the first side. */
  readonly value: number | undefined;
  readonly onChange: (value: number | undefined) => void;
  readonly convert: (first: number) => number;
  readonly convertBack: (second: number) => number;
  /** Decimals on each side. */
  readonly places: readonly [first: number, second: number];
  readonly separator: string;
  readonly locale: string;
}

interface PairSide {
  readonly value: string;
  readonly onChange: (typed: string) => void;
}

interface Draft {
  readonly side: 0 | 1;
  readonly text: string;
}

/** Two inputs for one amount. The side that people type in keeps its text as it is. */
const usePair = ({
  value,
  onChange,
  convert,
  convertBack,
  places,
  separator,
  locale,
}: PairOptions): readonly [PairSide, PairSide] => {
  const [draft, setDraft] = useState<Draft>({ side: 0, text: '' });

  const firstOf = ({ side, text }: Draft): number | undefined => {
    const amount = toNumber(text);
    return amount === undefined || side === 0 ? amount : convertBack(amount);
  };
  const isCurrent = firstOf(draft) === value;

  const side = (index: 0 | 1): PairSide => {
    const amount = value === undefined || index === 0 ? value : convert(value);
    const worked = amount === undefined ? '' : roundedText(amount, places[index]);
    const text = isCurrent && draft.side === index ? draft.text : worked;
    return {
      value: typedAmount(text, locale, separator),
      onChange: (typed): void => {
        const next: Draft = { side: index, text: cleanAmount(typed, places[index], separator) };
        setDraft(next);
        onChange(firstOf(next));
      },
    };
  };

  return [side(0), side(1)];
};

export { usePair, type PairOptions, type PairSide };
