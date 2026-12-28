import { type FC } from 'react';

import { Card, RichText, type TextBlock } from '@everykit/ui';

const NOTICE: readonly TextBlock[] = [
  { kind: 'heading', spans: [{ text: 'Water off on Tuesday' }] },
  {
    spans: [
      { text: 'We replace the main pipe between ' },
      { text: '9:00 and 13:00', marks: ['bold'] },
      { text: '. Before that, please:' },
    ],
  },
  { kind: 'number', spans: [{ text: 'Fill a few bottles' }] },
  { kind: 'number', spans: [{ text: 'Close the taps' }] },
  { spans: [{ text: 'Laundry room open as usual', marks: ['strike'] }, { text: ' Closed.' }] },
];

const RichTextExample: FC = () => (
  <Card>
    <RichText value={NOTICE} />
  </Card>
);

export { RichTextExample };
