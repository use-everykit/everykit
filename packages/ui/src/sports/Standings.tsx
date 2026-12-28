import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, useNumber, usePlaceStyle, useRoom, withSign } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

interface LeagueTeam {
  readonly id: string;
  readonly name: string;
  readonly played: number;
  /** Goals scored minus goals let in. */
  readonly goalDifference: number;
  readonly points: number;
}

interface StandingsProps {
  readonly label: string;
  /** From the first to the last. */
  readonly teams: readonly LeagueTeam[];
  /** How many go up a league, from the top. */
  readonly promote?: number;
  /** How many go down, from the bottom. */
  readonly relegate?: number;
  /** The id of the team to point out. */
  readonly highlight?: string;
}

type Move = 'up' | 'down';

interface RowProps {
  readonly team: LeagueTeam;
  readonly place: number;
  readonly move: Move | undefined;
  readonly isHighlighted: boolean;
  readonly isNarrow: boolean;
}

const STACK_BELOW: number = 300;

const TeamRow: FC<RowProps> = ({ team, place, move, isHighlighted, isNarrow }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const number = useNumber();
  const corners = usePlaceStyle();
  const color = isHighlighted ? 'onPrimary' : 'ink';
  const played = number(team.played);
  // Hermes on iOS never writes a plus.
  const goals =
    team.goalDifference === 0
      ? number(0)
      : withSign(number(-Math.abs(team.goalDifference)), team.goalDifference > 0 ? '+' : '−');
  const summary = `${labels.played}: ${played}, ${labels.goals}: ${goals}`;
  const words = [
    `${number(place)}. ${team.name}`,
    summary,
    `${labels.points}: ${number(team.points)}`,
    ...(move === undefined ? [] : [move === 'up' ? labels.goesUp : labels.goesDown]),
  ];

  return (
    <View
      accessible
      role="row"
      aria-label={words.join(', ')}
      style={[
        styles.row,
        corners,
        { backgroundColor: isHighlighted ? colors.primary : colors.surface },
      ]}
    >
      <View role="cell" style={styles.team}>
        {move !== undefined && <Icon name={move} size={19} color={color} />}
        <View style={styles.name}>
          <Text color={color}>{team.name}</Text>
          {isNarrow && (
            <Text variant="small" color={color}>
              {summary}
            </Text>
          )}
        </View>
      </View>
      {!isNarrow && (
        <>
          <Text role="cell" color={color} style={styles.number}>
            {played}
          </Text>
          <Text role="cell" color={color} style={styles.number}>
            {goals}
          </Text>
        </>
      )}
      <Text role="cell" weight="semibold" color={color} style={styles.number}>
        {number(team.points)}
      </Text>
    </View>
  );
};

const MemoTeamRow = memo(TeamRow);

const Standings: FC<StandingsProps> = ({ label, teams, promote = 0, relegate = 0, highlight }) => {
  const labels = useLabels();
  const { room, onLayout } = useRoom();
  const isNarrow = room < STACK_BELOW;
  const titles = isNarrow ? [labels.points] : [labels.played, labels.goals, labels.points];

  const moveOf = (index: number): Move | undefined => {
    if (index < promote) return 'up';
    return index >= teams.length - relegate ? 'down' : undefined;
  };

  return (
    <View onLayout={onLayout} style={styles.all}>
      <View role="table" aria-label={label}>
        <View role="row" style={styles.header}>
          <Text role="columnheader" variant="small" weight="semibold" style={styles.name}>
            {labels.team}
          </Text>
          {titles.map((title) => (
            <Text
              key={title}
              role="columnheader"
              variant="small"
              weight="semibold"
              style={styles.number}
            >
              {title}
            </Text>
          ))}
        </View>
        <Group>
          {teams.map((team, index) => (
            <MemoTeamRow
              key={team.id}
              team={team}
              place={index + 1}
              move={moveOf(index)}
              isHighlighted={team.id === highlight}
              isNarrow={isNarrow}
            />
          ))}
        </Group>
      </View>
      {promote + relegate > 0 && (
        <View style={styles.legend}>
          {promote > 0 && (
            <View style={styles.sign}>
              <Icon name="up" size={19} />
              <Text variant="small">{labels.goesUp}</Text>
            </View>
          )}
          {relegate > 0 && (
            <View style={styles.sign}>
              <Icon name="down" size={19} />
              <Text variant="small">{labels.goesDown}</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  all: { gap: 12 },
  header: { flexDirection: 'row', gap: 8, paddingHorizontal: 13, paddingVertical: 6 },
  row: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 13,
    paddingVertical: 11,
  },
  team: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { flex: 1 },
  number: { minWidth: 50, textAlign: 'end' },
  legend: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 20, rowGap: 6 },
  sign: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});

export { Standings, type LeagueTeam, type StandingsProps };
