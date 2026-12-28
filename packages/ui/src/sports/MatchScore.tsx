import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, useNumber, useRoom } from '../base';
import { Card } from '../content';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';
import { MatchTimeline } from './MatchTimeline';

interface MatchGoal {
  readonly minute: number;
  readonly player: string;
}

interface MatchTeam {
  readonly name: string;
  readonly score: number;
  /** A shield unless set. */
  readonly crest?: ReactNode;
  readonly goals: readonly MatchGoal[];
}

interface MatchScoreProps {
  readonly home: MatchTeam;
  readonly away: MatchTeam;
  /** Minutes played so far. */
  readonly minute: number;
  /** Minutes in the whole match. */
  readonly length?: number;
}

interface CrestProps {
  readonly team: MatchTeam;
  readonly isHome: boolean;
}

const STACK_BELOW: number = 250;

const TeamName: FC<CrestProps> = ({ team, isHome }) => {
  return (
    <View style={styles.team}>
      {team.crest ?? (
        <Icon name="shield" size={42} color="onPrimary" variant={isHome ? 'solid' : 'tint'} />
      )}
      <Text weight="semibold" color="onPrimary" style={styles.centered}>
        {team.name}
      </Text>
    </View>
  );
};

const Goals: FC<{ readonly team: MatchTeam }> = ({ team }) => {
  const labels = useLabels();
  const number = useNumber();

  return (
    <Card role="group" aria-label={team.name} style={styles.goals}>
      {team.goals.map(({ minute, player }) => (
        <View key={`${minute}${player}`} style={styles.goal}>
          <Icon name="ball" size={19} />
          <Text style={styles.player}>{labels.joined([number(minute), player])}</Text>
        </View>
      ))}
    </Card>
  );
};

const MatchScore: FC<MatchScoreProps> = ({ home, away, minute, length = 90 }) => {
  const { colors } = useTheme();
  const number = useNumber();
  const labels = useLabels();
  const { room, onLayout } = useRoom();
  const isStacked = room < STACK_BELOW;

  return (
    <View onLayout={onLayout}>
      <Group>
        <Card style={[styles.score, !isStacked && styles.row, { backgroundColor: colors.primary }]}>
          <View style={!isStacked && styles.fill}>
            <TeamName team={home} isHome />
          </View>
          <View
            accessible
            role="img"
            aria-label={labels.score(home.score, away.score)}
            style={styles.numbers}
          >
            {[number(home.score), ':', number(away.score)].map((part, index) => (
              <Text
                key={index}
                variant="display"
                role="none"
                color="onPrimary"
                style={styles.number}
              >
                {part}
              </Text>
            ))}
          </View>
          <View style={!isStacked && styles.fill}>
            <TeamName team={away} isHome={false} />
          </View>
        </Card>
        <Card style={styles.time}>
          <MatchTimeline
            minute={minute}
            length={length}
            home={home.goals.map((goal) => goal.minute)}
            away={away.goals.map((goal) => goal.minute)}
          />
          <View style={styles.ends}>
            <Text variant="small" color="muted">
              {labels.kickOff}
            </Text>
            <Text weight="semibold">{labels.matchMinute(minute)}</Text>
          </View>
        </Card>
        {home.goals.length + away.goals.length > 0 && (
          <Group direction={isStacked ? 'column' : 'row'} equal>
            <Goals team={home} />
            <Goals team={away} />
          </Group>
        )}
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  score: { paddingHorizontal: 12, paddingVertical: 20 },
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  fill: { flex: 1 },
  team: { alignItems: 'center', gap: 6 },
  centered: { textAlign: 'center' },
  numbers: { flexDirection: 'row', justifyContent: 'center', gap: 10, paddingTop: 5 },
  number: { fontSize: 54, lineHeight: 60, letterSpacing: -2.7 },
  time: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
  ends: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    columnGap: 16,
  },
  goals: { gap: 4, paddingHorizontal: 16, paddingVertical: 14 },
  goal: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  player: { flex: 1 },
});

export { MatchScore, type MatchGoal, type MatchScoreProps, type MatchTeam };
