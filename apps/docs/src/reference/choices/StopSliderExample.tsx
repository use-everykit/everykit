import { useState, type FC } from 'react';

import { StopSlider, type Stop } from '@everykit/ui';

type Heat = 'mild' | 'medium' | 'hot' | 'fire';

const HEATS: readonly Stop<Heat>[] = [
  { value: 'mild', label: 'Mild', detail: 'No chili at all' },
  { value: 'medium', label: 'Medium', detail: 'One green chili' },
  { value: 'hot', label: 'Hot', detail: 'Three red chilies' },
  { value: 'fire', label: 'Very hot', detail: 'Comes with a glass of milk' },
];

const StopSliderExample: FC = () => {
  const [heat, setHeat] = useState<Heat>('medium');

  return <StopSlider label="How hot" stops={HEATS} value={heat} onChange={setHeat} />;
};

export { StopSliderExample };
