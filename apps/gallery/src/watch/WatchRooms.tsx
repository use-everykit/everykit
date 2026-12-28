import { useState, type FC } from 'react';

import { WatchHome } from '@everykit/ui';

import { useText, watchRoomsText } from '@/i18n';

import { type WatchPageProps } from './types';

type Light = 'kitchen' | 'hall' | 'reading' | 'porch';

const LIGHTS: readonly Light[] = ['kitchen', 'hall', 'reading', 'porch'];

const WatchRooms: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchRoomsText);
  const [lit, setLit] = useState<readonly Light[]>(['kitchen', 'reading']);
  const [target, setTarget] = useState<number>(20.5);

  return (
    <WatchHome
      title={text.title}
      lights={LIGHTS.map((value) => ({ value, label: text[value] }))}
      value={lit}
      onChange={setLit}
      heating={{ target, measured: 18.4, onChange: setTarget }}
      onBack={onBack}
    />
  );
};

export { WatchRooms };
