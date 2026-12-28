import { type FC } from 'react';

import { Card, Facts, Text } from '@everykit/ui';

const FactsExample: FC = () => (
  <Card>
    <Text variant="heading">Top-floor apartment</Text>
    <Facts
      items={[
        { term: 'Rent', detail: '$1,450 a month' },
        { term: 'Size', detail: '62 square meters' },
        { term: 'Free from', detail: 'April 1' },
        { term: 'Heating', detail: 'Heat pump, about $70 a month' },
      ]}
    />
  </Card>
);

export { FactsExample };
