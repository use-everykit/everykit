import { useState, type FC } from 'react';

import { RadioGroup, type RadioOption } from '@everykit/ui';

type Delivery = 'standard' | 'express' | 'pickup';

const DELIVERIES: readonly RadioOption<Delivery>[] = [
  { value: 'standard', label: 'Standard', detail: 'Tuesday, June 9', end: '$4.90' },
  { value: 'express', label: 'Express', detail: 'Tomorrow before noon', end: '$12.00' },
  { value: 'pickup', label: 'Pick it up', detail: '18 Mill Road, open until 19:00', end: 'Free' },
];

const RadioGroupExample: FC = () => {
  const [delivery, setDelivery] = useState<Delivery>('standard');

  return (
    <RadioGroup label="Delivery" options={DELIVERIES} value={delivery} onChange={setDelivery} />
  );
};

export { RadioGroupExample };
