import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { radioKeys, Text, Tile, TileGrid, useNumber, useStableHandler } from '../base';
import { useLabels } from '../theme';

interface ScoreScaleProps {
  /** The question. */
  readonly label: string;
  readonly value: number | undefined;
  readonly onChange: (value: number) => void;
  readonly min?: number;
  readonly max?: number;
  /** What the lowest score means, such as "never". */
  readonly lowest?: string;
  readonly highest?: string;
}

interface ScoreProps {
  readonly score: number;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPick: (score: number) => void;
}

const MAX_IN_ONE_ROW: number = 7;

const Score: FC<ScoreProps> = ({ score, checked, isTabStop, onPick }) => {
  const number = useNumber();

  return (
    <Tile
      label={number(score)}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPick(score)}
    />
  );
};

const MemoScore = memo(Score);

const ScoreScale: FC<ScoreScaleProps> = ({
  label,
  value,
  onChange,
  min = 0,
  max = 10,
  lowest,
  highest,
}) => {
  const labels = useLabels();
  const number = useNumber();
  const pick = useStableHandler(onChange);
  const scores = Array.from({ length: max - min + 1 }, (_, index) => min + index);
  const columns = scores.length > MAX_IN_ONE_ROW ? Math.ceil(scores.length / 2) : scores.length;

  return (
    <View style={styles.scale}>
      <Text weight="semibold">{label}</Text>
      <TileGrid {...radioKeys} role="radiogroup" aria-label={label} columns={columns} fillsLastRow>
        {scores.map((score) => (
          <MemoScore
            key={score}
            score={score}
            checked={score === value}
            isTabStop={score === (value ?? min)}
            onPick={pick}
          />
        ))}
      </TileGrid>
      {lowest !== undefined && highest !== undefined && (
        <View style={styles.ends}>
          <Text variant="small" color="muted">
            {labels.joined([number(min), lowest])}
          </Text>
          <Text variant="small" color="muted">
            {labels.joined([number(max), highest])}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  scale: { gap: 8 },
  ends: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    columnGap: 16,
  },
});

export { ScoreScale, type ScoreScaleProps };
