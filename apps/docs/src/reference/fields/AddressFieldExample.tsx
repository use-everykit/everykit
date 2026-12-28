import { useState, type FC } from 'react';

import { AddressField, type Address, type Option } from '@everykit/ui';

const COUNTRIES: readonly Option<string>[] = [
  { value: 'BR', label: 'Brazil' },
  { value: 'JP', label: 'Japan' },
  { value: 'PT', label: 'Portugal' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'US', label: 'United States' },
];
const US_NAMES = {
  building: 'Apartment',
  town: 'City',
  region: 'State',
  postcode: 'ZIP code',
} as const;

const AddressFieldExample: FC = () => {
  const [address, setAddress] = useState<Address>({
    country: 'US',
    street: '418 Alder Street',
    town: 'Portland',
    region: 'OR',
    postcode: '97205',
  });

  return (
    <AddressField
      label="Delivery address"
      countries={COUNTRIES}
      value={address}
      onChange={setAddress}
      {...(address.country === 'US' && { names: US_NAMES })}
    />
  );
};

export { AddressFieldExample };
