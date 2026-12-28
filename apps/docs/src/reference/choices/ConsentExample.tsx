import { useState, type FC } from 'react';

import { Consent, useToast, type ConsentPart } from '@everykit/ui';

type Use = 'login' | 'statistics' | 'offers';

const USES: readonly ConsentPart<Use>[] = [
  { value: 'login', label: 'Keep me signed in', detail: 'Needed for the app', required: true },
  { value: 'statistics', label: 'Count visits', detail: 'Without your name' },
  { value: 'offers', label: 'Offers that fit me', detail: 'Uses what you looked at' },
];

const ConsentExample: FC = () => {
  const showToast = useToast();
  const [allowed, setAllowed] = useState<readonly Use[]>([]);

  return (
    <Consent
      label="What we may store"
      parts={USES}
      value={allowed}
      hint="You can change this later under Privacy."
      onChange={setAllowed}
      onSubmit={() => showToast('Your choice is saved')}
    />
  );
};

export { ConsentExample };
