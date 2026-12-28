import { useState, type FC } from 'react';

import { PhoneField, type PhoneCountry, type PhoneNumber } from '@everykit/ui';

const COUNTRIES: readonly PhoneCountry[] = [
  { code: 'CA', name: 'Canada', dialCode: '1', example: '416 555 0134' },
  { code: 'DE', name: 'Germany', dialCode: '49', example: '30 23125 014' },
  { code: 'PT', name: 'Portugal', dialCode: '351', example: '912 345 678' },
  { code: 'GB', name: 'United Kingdom', dialCode: '44', example: '20 7946 0958' },
  { code: 'US', name: 'United States', dialCode: '1', example: '212 555 0187' },
];

const PhoneFieldExample: FC = () => {
  const [phone, setPhone] = useState<PhoneNumber>({ country: 'PT', number: '' });

  return (
    <PhoneField
      label="Mobile number"
      countries={COUNTRIES}
      value={phone}
      onChange={setPhone}
      hint="Paste +44 20 7946 0958 and the country changes too."
    />
  );
};

export { PhoneFieldExample };
