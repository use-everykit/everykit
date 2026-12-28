import { useEffect, useState, type FC } from 'react';

import { VoiceField, type SpokenText } from '@everykit/ui';

const HEARD: readonly SpokenText[] = [
  { text: 'Lemons,' },
  { text: 'flower,', others: ['flour,'] },
  { text: 'six' },
  { text: 'eggs' },
];
const LEVELS: readonly number[] = [0.2, 0.5, 0.9, 0.6, 0.3, 0.7, 1, 0.4, 0.1, 0.6, 0.8, 0.3];

const VoiceFieldExample: FC = () => {
  const [words, setWords] = useState<readonly SpokenText[]>(HEARD);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [ticks, setTicks] = useState<number>(40);

  // Stands in for the microphone.
  useEffect(() => {
    if (!isListening) return undefined;
    const timer = setInterval(() => setTicks((count) => count + 1), 100);
    return (): void => clearInterval(timer);
  }, [isListening]);

  const listen = (isOn: boolean): void => {
    setIsListening(isOn);
    setWords(isOn ? [] : HEARD);
    if (isOn) setTicks(0);
  };

  return (
    <VoiceField
      label="Shopping list"
      value={words}
      onChange={setWords}
      isListening={isListening}
      onListeningChange={listen}
      levels={Array.from({ length: ticks }, (_, index) => LEVELS[index % LEVELS.length] ?? 0)}
      seconds={Math.round(ticks / 10)}
      hint="Press a marked word to swap it."
    />
  );
};

export { VoiceFieldExample };
