import { useState, type FC } from 'react';

import { WatchMessage, WatchScreen, WatchTasks } from '@everykit/ui';

import { useText, watchShoppingText } from '@/i18n';

import { type WatchPageProps } from './types';

type Grocery = 'lemons' | 'bread' | 'milk' | 'candles';

const GROCERIES: readonly Grocery[] = ['lemons', 'bread', 'milk', 'candles'];

const WatchShopping: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchShoppingText);
  const [inBag, setInBag] = useState<readonly Grocery[]>(['lemons']);
  const [isAdded, setIsAdded] = useState<boolean>(false);

  return (
    <>
      <WatchScreen showsTime title={text.title} onBack={onBack}>
        <WatchTasks
          tasks={GROCERIES.map((value) => ({ value, ...text[value] }))}
          value={inBag}
          onChange={setInBag}
          onAdd={() => setIsAdded(true)}
        />
      </WatchScreen>
      <WatchMessage
        open={isAdded}
        variant="done"
        title={text.added}
        onClose={() => setIsAdded(false)}
      />
    </>
  );
};

export { WatchShopping };
