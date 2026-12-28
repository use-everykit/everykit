import { useState, type FC } from 'react';

import { Tabs, Text, type Option } from '@everykit/ui';

type Part = 'about' | 'hours' | 'getting-there';

const PARTS: readonly Option<Part>[] = [
  { value: 'about', label: 'About' },
  { value: 'hours', label: 'Opening hours' },
  { value: 'getting-there', label: 'Getting there' },
];

const TEXTS: Readonly<Record<Part, string>> = {
  about: 'A small museum about clocks, in the old school by the river.',
  hours: 'Wednesday to Sunday from 10:00 to 17:00. Closed in January.',
  'getting-there': 'Bus 4 stops at the door. There is a rack for bikes in the yard.',
};

const TabsExample: FC = () => {
  const [part, setPart] = useState<Part>('about');

  return (
    <Tabs label="Clock museum" options={PARTS} value={part} onChange={setPart}>
      <Text>{TEXTS[part]}</Text>
    </Tabs>
  );
};

export { TabsExample };
