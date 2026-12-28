import { useState, type FC } from 'react';

import { TipPicker } from '@everykit/ui';

const TipPickerExample: FC = () => {
  const [tip, setTip] = useState<number>(0.18);
  const [isRounded, setIsRounded] = useState<boolean>(false);

  return (
    <TipPicker
      label="Tip"
      bill={47.35}
      currency="USD"
      options={[0, 0.15, 0.18, 0.2]}
      value={tip}
      onChange={setTip}
      roundUp={isRounded}
      onRoundUpChange={setIsRounded}
    />
  );
};

export { TipPickerExample };
