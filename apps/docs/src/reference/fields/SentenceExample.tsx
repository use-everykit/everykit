import { useState, type FC } from 'react';

import { Sentence, SentencePick, SentenceTime, type Option } from '@everykit/ui';

type Plant = 'tomatoes' | 'ferns' | 'herbs';
type Rhythm = 'daily' | 'other' | 'weekly';

const PLANTS: readonly Option<Plant>[] = [
  { value: 'tomatoes', label: 'the tomatoes' },
  { value: 'ferns', label: 'the ferns' },
  { value: 'herbs', label: 'the herbs' },
];
const RHYTHMS: readonly Option<Rhythm>[] = [
  { value: 'daily', label: 'every day' },
  { value: 'other', label: 'every other day' },
  { value: 'weekly', label: 'once a week' },
];

const SentenceExample: FC = () => {
  const [plant, setPlant] = useState<Plant>('tomatoes');
  const [rhythm, setRhythm] = useState<Rhythm>('other');
  const [time, setTime] = useState<string>('19:30');

  return (
    <Sentence label="Watering reminder">
      Remind me to water{' '}
      <SentencePick label="Plants" options={PLANTS} value={plant} onChange={setPlant} />{' '}
      <SentencePick label="How often" options={RHYTHMS} value={rhythm} onChange={setRhythm} /> at{' '}
      <SentenceTime label="Time" value={time} onChange={setTime} />.
    </Sentence>
  );
};

export { SentenceExample };
