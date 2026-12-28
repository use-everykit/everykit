import { useState, type FC } from 'react';

import { SizePicker, useToast, type SizeOption } from '@everykit/ui';

type Size = '38' | '39' | '40' | '41' | '42';

const SIZES: readonly SizeOption<Size>[] = [
  { value: '38', label: '38' },
  { value: '39', label: '39' },
  { value: '40', label: '40', soldOut: true },
  { value: '41', label: '41' },
  { value: '42', label: '42', soldOut: true },
];

const SizePickerExample: FC = () => {
  const showToast = useToast();
  const [size, setSize] = useState<Size>('40');

  return (
    <SizePicker
      label="Shoe size"
      options={SIZES}
      usual="39"
      value={size}
      hint="These run a little small."
      onChange={setSize}
      onNotify={(missing) => showToast(`We will write to you when ${missing} is back`)}
    />
  );
};

export { SizePickerExample };
