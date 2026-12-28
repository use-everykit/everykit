import { useState, type FC } from 'react';

import { FoldOut, type FoldOutItem } from '@everykit/ui';

type Question = 'cancel' | 'pets' | 'parking';

const QUESTIONS: readonly FoldOutItem<Question>[] = [
  {
    value: 'cancel',
    title: 'Can I cancel my booking?',
    text: 'Yes, free of charge until two days before you arrive.',
  },
  {
    value: 'pets',
    title: 'Are dogs allowed?',
    text: 'One dog per cabin. We put out a blanket and a bowl.',
  },
  {
    value: 'parking',
    title: 'Where do I park?',
    text: 'Behind the barn. It is 200 meters from there to the cabins.',
  },
];

const FoldOutExample: FC = () => {
  const [open, setOpen] = useState<readonly Question[]>(['cancel']);

  return <FoldOut items={QUESTIONS} value={open} onChange={setOpen} />;
};

export { FoldOutExample };
