import { useState, type FC } from 'react';

import {
  CardField,
  Chips,
  CodeField,
  PasswordField,
  passwordLevel,
  RadioGroup,
  RangeSlider,
  SeatMap,
  SignIn,
  useToast,
  type CardDetails,
  type IconOption,
  type NumberRange,
  type Option,
  type RadioOption,
} from '@everykit/ui';

type Method = 'email' | 'phone' | 'passkey';
type Delivery = 'mail' | 'courier' | 'pickup';
type Feature = 'parking' | 'pets' | 'kitchen' | 'wifi';

const METHODS: readonly IconOption<Method>[] = [
  { value: 'email', label: 'Continue with email', icon: 'mail' },
  { value: 'phone', label: 'Continue with phone', icon: 'phone' },
  { value: 'passkey', label: 'Use a passkey', icon: 'fingerprint' },
];

const DELIVERIES: readonly RadioOption<Delivery>[] = [
  { value: 'mail', label: 'By mail', detail: 'Tuesday, April 13', end: '€3.90' },
  { value: 'courier', label: 'By courier', detail: 'Tomorrow before noon', end: '€9.50' },
  { value: 'pickup', label: 'Pick it up', detail: 'At the shop, until 18:00', end: 'Free' },
];

const FEATURES: readonly Option<Feature>[] = [
  { value: 'parking', label: 'Parking', icon: 'parking' },
  { value: 'pets', label: 'Pets allowed', icon: 'paw' },
  { value: 'kitchen', label: 'Kitchen', icon: 'pot' },
  { value: 'wifi', label: 'Wi-Fi', icon: 'wifi' },
];

/** How many rooms there are for every €25. */
const ROOMS: readonly number[] = [1, 4, 9, 16, 22, 25, 19, 12, 8, 5, 2, 1];

const TAKEN: readonly string[] = ['1B', '2C', '2D', '4A'];

const Account: FC = () => {
  const showToast = useToast();
  const [code, setCode] = useState<string>('318');
  const [password, setPassword] = useState<string>('lantern-7');

  return (
    <>
      <SignIn
        label="Ways to sign in"
        methods={METHODS}
        onPick={(method) =>
          showToast(METHODS.find(({ value }) => value === method)?.label ?? method)
        }
      />
      <CodeField
        label="Code from the text message"
        value={code}
        onChange={setCode}
        onComplete={() => showToast('Number confirmed', { icon: 'check' })}
      />
      <PasswordField
        label="New password"
        value={password}
        onChange={setPassword}
        strength={passwordLevel(password)}
      />
    </>
  );
};

const Checkout: FC = () => {
  const [delivery, setDelivery] = useState<Delivery>('mail');
  const [card, setCard] = useState<CardDetails>({
    number: '4242424242424242',
    expiry: '0929',
    code: '',
  });

  return (
    <>
      <RadioGroup label="Delivery" options={DELIVERIES} value={delivery} onChange={setDelivery} />
      <CardField label="Pay by card" value={card} onChange={setCard} />
    </>
  );
};

const Features: FC = () => {
  const [wanted, setWanted] = useState<readonly Feature[]>(['pets', 'wifi']);

  return (
    <Chips label="What the house needs" options={FEATURES} value={wanted} onChange={setWanted} />
  );
};

const Search: FC = () => {
  const [price, setPrice] = useState<NumberRange>([75, 200]);
  const [seats, setSeats] = useState<readonly string[]>(['3A', '3B']);

  return (
    <>
      <RangeSlider
        label="Price per night"
        value={price}
        min={0}
        max={300}
        step={5}
        counts={ROOMS}
        format={(value) => `€${value}`}
        onChange={setPrice}
      />
      <SeatMap
        label="Seats in coach 4"
        layout="2+2"
        rows={4}
        taken={TAKEN}
        max={2}
        value={seats}
        onChange={setSeats}
      />
    </>
  );
};

const Forms: FC = () => (
  <div className="showcase">
    <div className="showcase-column">
      <Account />
    </div>
    <div className="showcase-column">
      <Checkout />
      <Features />
    </div>
    <div className="showcase-column">
      <Search />
    </div>
  </div>
);

export { Forms };
