import { useState, type FC } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { WatchDirections } from '@everykit/ui';

import { useText, watchDirectionsText } from '@/i18n';

import { type WatchPageProps } from './types';

const ICONS = ['turn-right', 'turn-left', 'arrow-up'] as const;

/** A press goes on to the next turn, as walking would. */
const WatchRoute: FC<WatchPageProps> = ({ onBack }) => {
  const { title, turns } = useText(watchDirectionsText);
  const [index, setIndex] = useState<number>(0);
  const turn = turns[index];
  if (turn === undefined) return null;

  return (
    <Pressable
      aria-label={`${title}: ${turn.distance}, ${turn.text}`}
      onPress={() => setIndex((index + 1) % turns.length)}
      style={styles.page}
    >
      <WatchDirections
        icon={ICONS[index] ?? 'arrow-up'}
        distance={turn.distance}
        text={turn.text}
        arrival="18:20"
        onBack={onBack}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  page: { flex: 1 },
});

export { WatchRoute };
