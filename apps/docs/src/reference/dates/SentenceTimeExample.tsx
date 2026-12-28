import { useState, type FC } from 'react';

import { Sentence, SentencePick, SentenceTime } from '@everykit/ui';

type Days = 'weekdays' | 'weekend' | 'all';

const SentenceTimeExample: FC = () => {
  const [time, setTime] = useState<string>('07:00');
  const [days, setDays] = useState<Days>('weekdays');

  return (
    <Sentence label="Heating">
      Turn the heating on at <SentenceTime label="Time" value={time} onChange={setTime} /> on{' '}
      <SentencePick
        label="Days"
        options={[
          { value: 'weekdays', label: 'weekdays' },
          { value: 'weekend', label: 'the weekend' },
          { value: 'all', label: 'all days' },
        ]}
        value={days}
        onChange={setDays}
      />
      .
    </Sentence>
  );
};

export { SentenceTimeExample };
