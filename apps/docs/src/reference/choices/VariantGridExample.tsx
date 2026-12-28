import { useState, type FC } from 'react';

import { VariantGrid, type Option, type Variant, type VariantRow } from '@everykit/ui';

type Color = 'oat' | 'moss' | 'ink';
type Size = 's' | 'm' | 'l';

const COLORS: readonly VariantRow<Color>[] = [
  { value: 'oat', label: 'Oat', color: '#e4d8c3' },
  { value: 'moss', label: 'Moss', color: '#5b6b3c' },
  { value: 'ink', label: 'Ink', color: '#22283a' },
];

const SIZES: readonly Option<Size>[] = [
  { value: 's', label: 'S' },
  { value: 'm', label: 'M' },
  { value: 'l', label: 'L' },
];

const STOCK: Readonly<Record<Color, Readonly<Record<Size, number>>>> = {
  oat: { s: 4, m: 0, l: 7 },
  moss: { s: 2, m: 9, l: 1 },
  ink: { s: 0, m: 3, l: 5 },
};

const VariantGridExample: FC = () => {
  const [sweater, setSweater] = useState<Variant<Color, Size>>({ row: 'moss', column: 'm' });

  return (
    <VariantGrid
      label="Sweater"
      rows={COLORS}
      columns={SIZES}
      stock={(color, size) => STOCK[color][size]}
      value={sweater}
      onChange={setSweater}
    />
  );
};

export { VariantGridExample };
