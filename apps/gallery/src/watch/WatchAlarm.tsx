import { useState, type FC } from 'react';

import {
  dateFormatter,
  useLocale,
  WatchButton,
  WatchList,
  WatchScreen,
  WatchTimePicker,
  WatchToggle,
} from '@everykit/ui';

import { useText, watchAlarmText } from '@/i18n';

import { type WatchPageProps } from './types';

const WatchAlarm: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchAlarmText);
  const locale = useLocale();
  const [time, setTime] = useState<string>('06:45');
  const [draft, setDraft] = useState<string | null>(null);
  const [isOn, setIsOn] = useState<boolean>(true);

  if (draft !== null) {
    return (
      <WatchTimePicker
        label={text.title}
        value={draft}
        onChange={setDraft}
        onDone={() => {
          setTime(draft);
          setIsOn(true);
          setDraft(null);
        }}
        onBack={() => setDraft(null)}
      />
    );
  }
  return (
    <WatchScreen showsTime title={text.title} onBack={onBack}>
      <WatchList>
        <WatchToggle
          title={dateFormatter(locale, { timeStyle: 'short', timeZone: 'UTC' }).format(
            new Date(`2027-01-01T${time}:00Z`),
          )}
          detail={text.days}
          value={isOn}
          onChange={setIsOn}
        />
        <WatchButton variant="secondary" icon="edit" onPress={() => setDraft(time)}>
          {text.change}
        </WatchButton>
      </WatchList>
    </WatchScreen>
  );
};

export { WatchAlarm };
