import { useState, type FC } from 'react';

import { Button, Chips, FilterSection, FilterSheet, type Option } from '@everykit/ui';

type Kind = 'road' | 'city' | 'cargo';

const KINDS: readonly Option<Kind>[] = [
  { value: 'road', label: 'Road' },
  { value: 'city', label: 'City' },
  { value: 'cargo', label: 'Cargo' },
];

const BIKES: readonly Kind[] = ['road', 'road', 'city', 'city', 'city', 'cargo', 'cargo'];

const FilterSheetExample: FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [kinds, setKinds] = useState<readonly Kind[]>(['road', 'city']);
  const count = BIKES.filter((kind) => kinds.length === 0 || kinds.includes(kind)).length;

  return (
    <>
      <Button variant="secondary" icon="filter" onPress={() => setIsOpen(true)}>
        {`Filter, ${count} bikes shown`}
      </Button>
      <FilterSheet
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title="Filter bikes"
        submitLabel={`Show ${count} bikes`}
        onSubmit={() => setIsOpen(false)}
        onClear={() => setKinds([])}
      >
        <FilterSection title="Kind">
          <Chips label="Kind" options={KINDS} value={kinds} onChange={setKinds} />
        </FilterSection>
      </FilterSheet>
    </>
  );
};

export { FilterSheetExample };
