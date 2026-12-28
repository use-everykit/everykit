import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, numberFormatter, Text, useNumber, usePlaceStyle } from '../base';
import { useLabels, useLocale, useTheme } from '../theme';
import { Avatar } from './Avatar';
import { standings, type Player, type RankedPlayer } from './standings';

interface LeaderboardProps {
  readonly players: readonly Player[];
  /** The id of the current user. */
  readonly me: string;
  /** How many of the best to show. */
  readonly top?: number;
  /** How many to show before and after `me`. */
  readonly around?: number;
}

interface RowProps {
  readonly player: RankedPlayer;
  readonly isMe: boolean;
}

const Row: FC<RowProps> = ({ player, isMe }) => {
  const number = useNumber();
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const place = usePlaceStyle();
  const { name, source, variant = 'secondary', score, rank, behind } = player;
  const color = isMe ? 'onPrimary' : 'ink';
  const points = numberFormatter(locale).format(score);

  return (
    <View
      accessible
      role="listitem"
      aria-label={`${number(rank)}, ${isMe ? labels.you : name}, ${points}`}
      style={[styles.row, place, { backgroundColor: isMe ? colors.primary : colors.surface }]}
    >
      <Text weight="semibold" color={color} style={styles.rank}>
        {rank}
      </Text>
      <Avatar name={name} source={source} variant={isMe ? 'accent' : variant} />
      <View style={styles.name}>
        <Text color={color}>{isMe ? labels.you : name}</Text>
        {isMe && rank > 1 && (
          <Text variant="small" color={color}>
            {labels.behind(numberFormatter(locale).format(behind), rank - 1)}
          </Text>
        )}
      </View>
      <Text weight="semibold" color={color} style={styles.points}>
        {points}
      </Text>
    </View>
  );
};

const Leaderboard: FC<LeaderboardProps> = ({ players, me, top = 3, around = 1 }) => {
  return (
    <View role="list" style={styles.board}>
      {standings(players, me, top, around).map((group) => (
        <Group key={group[0]?.id}>
          {group.map((player) => (
            <Row key={player.id} player={player} isMe={player.id === me} />
          ))}
        </Group>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  board: { gap: 12 },
  row: {
    minHeight: 62,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  rank: { minWidth: 26 },
  name: { flexGrow: 1, flexShrink: 1, flexBasis: 56 },
  points: { marginStart: 'auto' },
});

export { Leaderboard, type LeaderboardProps };
