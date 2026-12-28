import { useState, type FC } from 'react';

import { TextSizePicker } from '@everykit/ui';

const TextSizePickerExample: FC = () => {
  const [scale, setScale] = useState<number>(1.35);

  return (
    <TextSizePicker
      value={scale}
      sample="Your appointment with Dr. Okafor is on Monday at 9:40."
      onChange={setScale}
    />
  );
};

export { TextSizePickerExample };
