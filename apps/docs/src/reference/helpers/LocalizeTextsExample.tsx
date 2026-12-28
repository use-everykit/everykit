import { useState, type FC } from 'react';

import { Button, Card, EverykitProvider, localizeTexts, Text } from '@everykit/ui';

/** The name of the hall, how many seats are left, and a button to book one. */
const TEXTS = {
  hall: 'القاعة 5',
  left: (count: number): string => `بقي ${count} مقاعد`,
  book: 'احجز مقعدًا',
} as const;

const texts = localizeTexts(TEXTS, 'ar-EG');

const LocalizeTextsExample: FC = () => {
  const [seats, setSeats] = useState<number>(9);

  return (
    <EverykitProvider locale="ar-EG" direction="rtl">
      <Card>
        <Text variant="heading">{texts.hall}</Text>
        <Text>{texts.left(seats)}</Text>
        <Button icon="ticket" disabled={seats === 3} onPress={() => setSeats(seats - 1)}>
          {texts.book}
        </Button>
      </Card>
    </EverykitProvider>
  );
};

export { LocalizeTextsExample };
