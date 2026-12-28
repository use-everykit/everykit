import { useState, type FC } from 'react';

import { FaqSearch, type FoldOutItem } from '@everykit/ui';

type Topic = 'return' | 'refund' | 'size' | 'gift';

const QUESTIONS: readonly FoldOutItem<Topic>[] = [
  {
    value: 'return',
    title: 'How do I send something back?',
    text: 'Print the label from your order and drop the parcel at any post office.',
  },
  {
    value: 'refund',
    title: 'When do I get my money?',
    text: 'Within five days after the parcel is back with us.',
  },
  {
    value: 'size',
    title: 'Can I swap for another size?',
    text: 'Yes. Order the new size and send the old one back for free.',
  },
  {
    value: 'gift',
    title: 'Do you wrap gifts?',
    text: 'For $4, with a card in your own words.',
  },
];

const FaqSearchExample: FC = () => {
  const [query, setQuery] = useState<string>('parcel');

  return (
    <FaqSearch
      label="Search the help pages"
      questions={QUESTIONS}
      value={query}
      onChange={setQuery}
      empty="No answer yet. Write to us and we reply today."
    />
  );
};

export { FaqSearchExample };
