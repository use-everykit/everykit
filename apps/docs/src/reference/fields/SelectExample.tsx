import { useState, type FC } from 'react';

import { Select, type RadioOption } from '@everykit/ui';

const COUNTRIES: readonly RadioOption<string>[] = [
  { value: 'at', label: 'Austria', end: '3 days' },
  { value: 'be', label: 'Belgium', end: '2 days' },
  { value: 'dk', label: 'Denmark', end: '4 days' },
  { value: 'fr', label: 'France', end: '2 days' },
  { value: 'de', label: 'Germany', end: '2 days' },
  { value: 'ie', label: 'Ireland', end: '5 days' },
  { value: 'it', label: 'Italy', end: '4 days' },
  { value: 'nl', label: 'Netherlands', end: '1 day' },
  { value: 'pt', label: 'Portugal', end: '5 days' },
  { value: 'es', label: 'Spain', end: '4 days' },
];

const SelectExample: FC = () => {
  const [country, setCountry] = useState<string>();
  const chosen = COUNTRIES.find(({ value }) => value === country);

  return (
    <Select
      label="Ship to"
      options={COUNTRIES}
      value={country}
      onChange={setCountry}
      placeholder="Choose a country"
      hint={chosen && `Arrives in ${chosen.end}.`}
    />
  );
};

export { SelectExample };
