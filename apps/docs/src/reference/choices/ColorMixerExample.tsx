import { useState, type FC } from 'react';

import { ColorMixer } from '@everykit/ui';

const ColorMixerExample: FC = () => {
  const [color, setColor] = useState<string>('#5f9ea0');

  return <ColorMixer value={color} against="#ffffff" sample="Summer fair" onChange={setColor} />;
};

export { ColorMixerExample };
