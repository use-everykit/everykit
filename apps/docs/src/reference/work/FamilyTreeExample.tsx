import { type FC } from 'react';

import { FamilyTree, useToast, type FamilyUnit } from '@everykit/ui';

const FAMILY: FamilyUnit = {
  people: [
    { id: 'ada', name: 'Ada', variant: 'primary' },
    { id: 'bruno', name: 'Bruno' },
  ],
  children: [
    {
      people: [
        { id: 'celia', name: 'Celia', variant: 'primary' },
        { id: 'tom', name: 'Tom' },
      ],
      children: [{ people: [{ id: 'nils', name: 'Nils', variant: 'accent' }] }],
    },
    { people: [{ id: 'dario', name: 'Dario', variant: 'primary' }] },
  ],
};

const FamilyTreeExample: FC = () => {
  const showToast = useToast();

  return (
    <FamilyTree
      label="Family of Ada and Bruno"
      root={FAMILY}
      onPressPerson={(id) => showToast(`Opens /people/${id}`)}
    />
  );
};

export { FamilyTreeExample };
