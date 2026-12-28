import { useState, type FC } from 'react';

import { WatchChoice, WatchScreen } from '@everykit/ui';

import { useText, watchSeveralText } from '@/i18n';

import { type WatchPageProps } from './types';

type Contact = 'home' | 'school' | 'neighbour' | 'work';

const CONTACTS: readonly Contact[] = ['home', 'school', 'neighbour', 'work'];

const WatchPickSome: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchSeveralText);
  const [contacts, setContacts] = useState<readonly Contact[]>(['home']);

  return (
    <WatchScreen showsTime title={text.title} onBack={onBack}>
      <WatchChoice
        several
        label={text.label}
        options={CONTACTS.map((value) => ({ value, label: text[value] }))}
        value={contacts}
        onChange={setContacts}
      />
    </WatchScreen>
  );
};

export { WatchPickSome };
