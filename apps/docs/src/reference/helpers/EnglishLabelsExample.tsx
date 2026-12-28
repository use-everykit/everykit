import { useState, type FC } from 'react';

import { Button, Card, englishLabels, Text, type Labels } from '@everykit/ui';

const GERMAN: Partial<Labels> = {
  add: 'Hinzufügen',
  cancel: 'Abbrechen',
  clear: 'Löschen',
  close: 'Schließen',
  nothingFound: 'Nichts gefunden',
};

const NAMES: readonly string[] = Object.keys(englishLabels);
const MISSING: readonly string[] = NAMES.filter((name) => !(name in GERMAN));

const EnglishLabelsExample: FC = () => {
  const [count, setCount] = useState<number>(4);

  return (
    <Card>
      <Text variant="heading">German translation</Text>
      <Text>{`${NAMES.length - MISSING.length} of ${NAMES.length} labels are done.`}</Text>
      <Text color="muted">{`Next: ${MISSING.slice(0, count).join(', ')}`}</Text>
      <Button variant="secondary" onPress={() => setCount(count + 4)}>
        Show four more
      </Button>
    </Card>
  );
};

export { EnglishLabelsExample };
