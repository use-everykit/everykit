import { useState, type FC } from 'react';

import { GuestPicker, type GuestKind } from '@everykit/ui';

type Guest = 'adults' | 'children' | 'dogs';

const GUESTS: readonly GuestKind<Guest>[] = [
  { value: 'adults', label: 'Adults', min: 1 },
  { value: 'children', label: 'Children', detail: 'Up to 12 years' },
  { value: 'dogs', label: 'Dogs', detail: '$15 a night', max: 2 },
];

const GuestPickerExample: FC = () => {
  const [guests, setGuests] = useState<Readonly<Record<Guest, number>>>({
    adults: 2,
    children: 1,
    dogs: 0,
  });

  return (
    <GuestPicker
      label="Guests"
      options={GUESTS}
      value={guests}
      max={5}
      hint="The cabin sleeps 5. Dogs do not count."
      onChange={setGuests}
    />
  );
};

export { GuestPickerExample };
