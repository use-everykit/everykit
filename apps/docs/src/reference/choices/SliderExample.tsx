import { useState, type FC } from 'react';

import { Slider } from '@everykit/ui';

const SliderExample: FC = () => {
  const [degrees, setDegrees] = useState<number>(20.5);

  return (
    <Slider
      label="Living room"
      value={degrees}
      min={16}
      max={26}
      step={0.5}
      format={(value) => `${value.toFixed(1)} °C`}
      onChange={setDegrees}
    />
  );
};

export { SliderExample };
