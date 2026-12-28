import { useState, type FC } from 'react';

import { NutritionLabel, type NutritionFact } from '@everykit/ui';

type Portion = 'cup' | 'hundred';

const FACTS: readonly NutritionFact[] = [
  { label: 'Energy', amount: 97, unit: 'kcal', daily: 2000 },
  { label: 'Fat', amount: 5, unit: 'g', daily: 70 },
  { label: 'Saturated fat', amount: 3.2, unit: 'g', daily: 20, indented: true },
  { label: 'Carbohydrate', amount: 3.9, unit: 'g', daily: 260 },
  { label: 'Sugars', amount: 3.9, unit: 'g', daily: 90, indented: true },
  { label: 'Protein', amount: 9, unit: 'g', daily: 50 },
  { label: 'Salt', amount: 0.1, unit: 'g', daily: 6 },
];

const NutritionLabelExample: FC = () => {
  const [portion, setPortion] = useState<Portion>('cup');

  return (
    <NutritionLabel
      title="Greek yogurt"
      facts={FACTS}
      portions={[
        { value: 'cup', label: '1 cup (170 g)', size: 170 },
        { value: 'hundred', label: '100 g', size: 100 },
      ]}
      value={portion}
      onChange={setPortion}
    />
  );
};

export { NutritionLabelExample };
