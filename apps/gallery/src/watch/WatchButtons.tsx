import { useEffect, useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchButton, WatchIconButton, WatchList, WatchScreen, WatchText } from '@everykit/ui';

import { useText, watchButtonsText } from '@/i18n';

import { type WatchPageProps } from './types';

const GATE_TIME: number = 3000;
const LOUDEST: number = 10;

const Volume: FC = () => {
  const text = useText(watchButtonsText);
  const [level, setLevel] = useState<number>(6);

  return (
    <View style={styles.volume}>
      <WatchIconButton
        icon="minus"
        label={text.quieter}
        disabled={level === 0}
        onPress={() => setLevel(level - 1)}
      />
      <WatchText variant="title" aria-label={text.volume(level)} style={styles.level}>
        {level}
      </WatchText>
      <WatchIconButton
        icon="plus"
        label={text.louder}
        disabled={level === LOUDEST}
        onPress={() => setLevel(level + 1)}
      />
    </View>
  );
};

const WatchButtons: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchButtonsText);
  const [isBoiling, setIsBoiling] = useState<boolean>(false);
  const [isDark, setIsDark] = useState<boolean>(false);
  const [isOpening, setIsOpening] = useState<boolean>(false);
  const [isStopped, setIsStopped] = useState<boolean>(false);

  useEffect((): (() => void) | undefined => {
    if (!isOpening) return undefined;
    const timer = setTimeout(() => setIsOpening(false), GATE_TIME);
    return (): void => clearTimeout(timer);
  }, [isOpening]);

  return (
    <WatchScreen showsTime title={text.title} onBack={onBack}>
      <WatchList>
        <WatchButton icon="pot" onPress={() => setIsBoiling(!isBoiling)}>
          {isBoiling ? text.kettleOn : text.kettle}
        </WatchButton>
        <WatchButton variant="secondary" icon="bulb" onPress={() => setIsDark(!isDark)}>
          {isDark ? text.lightsOn : text.lights}
        </WatchButton>
        <WatchButton
          variant="secondary"
          icon="unlock"
          busy={isOpening}
          onPress={() => setIsOpening(true)}
        >
          {isOpening ? text.opening : text.open}
        </WatchButton>
      </WatchList>
      <Volume />
      <WatchButton variant="danger" disabled={isStopped} onPress={() => setIsStopped(true)}>
        {isStopped ? text.alarmStopped : text.alarm}
      </WatchButton>
    </WatchScreen>
  );
};

const styles = StyleSheet.create({
  volume: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  level: { minWidth: 32, textAlign: 'center' },
});

export { WatchButtons };
