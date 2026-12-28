import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, useNumber, usePlaceStyle } from '../base';
import { Tappable } from '../content';
import { useTheme } from '../theme';

interface CupSide {
  /** The name of a team or player, or what decides it, such as "Winner of match 2". */
  readonly name: string;
  /** Left out until the match has begun. */
  readonly score?: number;
  readonly won?: boolean;
}

interface CupMatch {
  readonly id: string;
  readonly sides: readonly [CupSide, CupSide];
}

interface BracketMatchProps {
  readonly match: CupMatch;
  readonly onPress: ((id: string) => void) | undefined;
}

const Side: FC<CupSide> = ({ name, score, won = false }) => {
  const { colors } = useTheme();
  const number = useNumber();
  const place = usePlaceStyle();
  const color = won ? 'onPrimary' : 'ink';

  return (
    <View style={[styles.side, place, { backgroundColor: won ? colors.primary : colors.surface }]}>
      <Text weight={won ? 'semibold' : 'regular'} color={color} style={styles.name}>
        {name}
      </Text>
      {score !== undefined && (
        <Text weight="semibold" color={color}>
          {number(score)}
        </Text>
      )}
    </View>
  );
};

const BracketMatch: FC<BracketMatchProps> = ({ match, onPress }) => {
  const number = useNumber();
  const [first, second] = match.sides;
  const label = match.sides
    .map(({ name, score }) => (score === undefined ? name : `${name} ${number(score)}`))
    .join(', ');

  return (
    <Tappable label={label} onPress={onPress && ((): void => onPress(match.id))}>
      <Group>
        <Side {...first} />
        <Side {...second} />
      </Group>
    </Tappable>
  );
};

const styles = StyleSheet.create({
  side: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  name: { flex: 1 },
});

const MemoBracketMatch = memo(BracketMatch);

export { MemoBracketMatch as BracketMatch, type BracketMatchProps, type CupMatch, type CupSide };
