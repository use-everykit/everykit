import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { SideScroll, Text } from '../base';
import { Icon } from '../icons';
import { useFontScale, useLabels, useTheme } from '../theme';
import { BracketMatch, type CupMatch } from './BracketMatch';

interface CupRound {
  /** Such as "Semi-finals". */
  readonly title: string;
  /** Half as many as in the round before. Each takes the winners of two that are neighbors. */
  readonly matches: readonly CupMatch[];
}

interface BracketProps {
  readonly label: string;
  /** From the first round to the final. */
  readonly rounds: readonly CupRound[];
  readonly onPressMatch?: (id: string) => void;
}

const ROUND_WIDTH: number = 124;

/** Joins the middles of two matches to the match that follows. */
const Connector: FC = () => {
  const { colors } = useTheme();
  const border = { borderColor: colors.line };

  return (
    <View style={styles.connector}>
      <View style={styles.quarter} />
      <View style={[styles.fork, border]} />
      <View style={styles.quarter} />
      <View style={styles.stemPlace}>
        <View style={[styles.stem, { backgroundColor: colors.line }]} />
      </View>
    </View>
  );
};

const Bracket: FC<BracketProps> = ({ label, rounds, onPressMatch }) => {
  const labels = useLabels();
  const minWidth = ROUND_WIDTH * useFontScale();
  const winner = rounds.at(-1)?.matches[0]?.sides.find(({ won = false }) => won);

  return (
    <View role="group" aria-label={label} style={styles.all}>
      <SideScroll hasRingRoom contentContainerStyle={styles.rounds}>
        {rounds.map(({ title, matches }, index) => (
          <View key={title} style={styles.round}>
            {index > 0 && (
              <View style={styles.connectors}>
                {matches.map(({ id }) => (
                  <Connector key={id} />
                ))}
              </View>
            )}
            <View style={[styles.column, { minWidth }]}>
              <Text
                variant="small"
                color="muted"
                numberOfLines={1}
                maxFontSizeMultiplier={1.4}
                style={styles.title}
              >
                {title}
              </Text>
              {matches.map((match) => (
                <View key={match.id} style={styles.match}>
                  <BracketMatch match={match} onPress={onPressMatch} />
                </View>
              ))}
            </View>
          </View>
        ))}
      </SideScroll>
      {winner !== undefined && (
        <View style={styles.winner}>
          <Icon name="trophy" size={19} />
          <Text style={styles.name}>{labels.winsCup(winner.name)}</Text>
        </View>
      )}
    </View>
  );
};

const LINE: number = 3;
const HALF_GAP: number = 13;
const TITLE_HEIGHT: number = 30;

const styles = StyleSheet.create({
  all: { gap: 10 },
  rounds: { flexGrow: 1 },
  round: { flexGrow: 1, flexDirection: 'row' },
  column: { flexGrow: 1, flexBasis: 0 },
  title: { height: TITLE_HEIGHT },
  match: { flexGrow: 1, justifyContent: 'center', paddingVertical: HALF_GAP },
  connectors: { width: 26, paddingTop: TITLE_HEIGHT },
  connector: { flex: 1 },
  quarter: { flex: 1 },
  fork: {
    flex: 2,
    width: 14,
    borderTopWidth: LINE,
    borderBottomWidth: LINE,
    borderEndWidth: LINE,
    borderTopEndRadius: 10,
    borderBottomEndRadius: 10,
  },
  stemPlace: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    start: 14,
    end: 0,
    justifyContent: 'center',
  },
  stem: { height: LINE },
  winner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 10 },
  name: { flexShrink: 1 },
});

export { Bracket, type BracketProps, type CupRound };
