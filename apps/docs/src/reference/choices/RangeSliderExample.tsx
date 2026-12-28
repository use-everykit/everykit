import { useState, type FC } from 'react';

import { RangeSlider, type NumberRange } from '@everykit/ui';

/** How many rooms there are for every $25. */
const ROOMS: readonly number[] = [2, 5, 11, 18, 24, 21, 15, 9, 6, 4, 2, 1];

const RangeSliderExample: FC = () => {
  const [price, setPrice] = useState<NumberRange>([75, 200]);

  return (
    <RangeSlider
      label="Price per night"
      value={price}
      min={0}
      max={300}
      step={5}
      counts={ROOMS}
      format={(value) => `$${value}`}
      onChange={setPrice}
    />
  );
};

export { RangeSliderExample };
