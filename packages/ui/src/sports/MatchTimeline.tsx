import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useNumber } from '../base';
import { AlongTrack } from '../charts';
import { useLabels, useTheme } from '../theme';

interface MatchTimelineProps {
  readonly minute: number;
  readonly length: number;
  /** The minutes of the goals. */
  readonly home: readonly number[];
  readonly away: readonly number[];
}

const MatchTimeline: FC<MatchTimelineProps> = ({ minute, length, home, away }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const number = useNumber();
  const goals = [
    ...home.map((at) => ({ at, isHome: true })),
    ...away.map((at) => ({ at, isHome: false })),
  ].sort((one, other) => one.at - other.at);
  const state = labels.outOfMinutes(minute, length);
  const times = labels.listOf(goals.map(({ at }) => number(at)));

  return (
    <View
      accessible
      role="img"
      aria-label={goals.length === 0 ? state : `${state}, ${labels.goalsAt(times)}`}
      style={styles.space}
    >
      <View style={[styles.track, { backgroundColor: colors.tint }]}>
        <View
          style={[
            styles.played,
            { width: `${Math.min(1, minute / length) * 100}%`, backgroundColor: colors.line },
          ]}
        />
        {goals.map(({ at, isHome }, index) => (
          <AlongTrack key={index} share={at / length}>
            <View style={[styles.edge, { backgroundColor: colors.surface }]}>
              <View
                style={[
                  styles.goal,
                  { borderColor: colors.primary },
                  isHome && { backgroundColor: colors.primary },
                ]}
              />
            </View>
          </AlongTrack>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  space: { paddingVertical: 10 },
  track: { height: 12, borderRadius: 6 },
  played: { height: '100%', borderRadius: 6 },
  edge: { padding: 3, borderRadius: 14 },
  goal: { width: 22, height: 22, borderWidth: 5, borderRadius: 11 },
});

export { MatchTimeline, type MatchTimelineProps };
