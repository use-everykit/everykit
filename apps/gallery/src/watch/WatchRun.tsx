import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  numberFormatter,
  useLocale,
  WatchDialog,
  WatchIconButton,
  WatchScreen,
  WatchText,
  WatchWorkout,
  type RunningTime,
} from '@everykit/ui';

import { useText, watchRunText } from '@/i18n';

import { type WatchPageProps } from './types';

const SECONDS_PER_KM: number = 338;

const WatchRun: FC<WatchPageProps> = ({ onBack }) => {
  const text = useText(watchRunText);
  const locale = useLocale();
  const [time, setTime] = useState<RunningTime>({ passed: 1833 });
  const [isEnded, setIsEnded] = useState<boolean>(false);
  const [isAsking, setIsAsking] = useState<boolean>(false);

  const km = numberFormatter(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(time.passed / SECONDS_PER_KM);

  if (isEnded) {
    return (
      <WatchScreen showsTime title={text.title} onBack={onBack}>
        <View style={styles.start}>
          <WatchIconButton
            size="large"
            variant="primary"
            icon="run"
            label={text.start}
            onPress={() => {
              setTime({ passed: 0, startedAt: Date.now() });
              setIsEnded(false);
            }}
          />
          <WatchText variant="small" color="muted">
            {text.last(km)}
          </WatchText>
        </View>
      </WatchScreen>
    );
  }
  return (
    <>
      <WatchWorkout
        title={km}
        detail={text.pace}
        heart={{ rate: 152, zone: 4 }}
        value={time}
        onChange={setTime}
        onEnd={() => setIsAsking(true)}
        onBack={onBack}
      />
      <WatchDialog
        danger
        open={isAsking}
        title={text.end}
        action={text.endAction}
        onClose={() => setIsAsking(false)}
        onConfirm={() => {
          setIsAsking(false);
          setIsEnded(true);
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  start: { alignItems: 'center', gap: 6 },
});

export { WatchRun };
