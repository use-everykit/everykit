import { useState, type FC } from 'react';

import { arabicLabels, EverykitProvider, SearchField } from '@everykit/ui';

/** Fattoush, tabbouleh, mujaddara and lentil soup. */
const DISHES: readonly string[] = ['فتوش', 'تبولة', 'مجدرة', 'شوربة عدس'];

const ArabicLabelsExample: FC = () => {
  const [query, setQuery] = useState<string>('بيتزا');
  const found = DISHES.filter((dish) => dish.includes(query.trim()));

  return (
    <EverykitProvider locale="ar" direction="rtl" labels={arabicLabels}>
      <SearchField
        label="ابحث عن طبق"
        value={query}
        onChange={setQuery}
        results={found.map((dish) => ({ value: dish, label: dish }))}
        onPick={setQuery}
      />
    </EverykitProvider>
  );
};

export { ArabicLabelsExample };
