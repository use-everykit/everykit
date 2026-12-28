import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import { Group, numberFormatter, Text } from '../base';
import { Card } from '../content';
import { useLabels, useLocale, useTheme } from '../theme';

interface BackgroundJobProps {
  readonly title: string;
  readonly done: number;
  readonly total: number;
  /** What it is working on now. */
  readonly text?: string;
  /** What happens when people leave. */
  readonly note?: string;
  readonly paused?: boolean;
  /** Leave it out when the work cannot wait. */
  readonly onPause?: (paused: boolean) => void;
  readonly onCancel: () => void;
}

const COLUMNS: number = 12;
const MAX_CELLS: number = 24;

const BackgroundJob: FC<BackgroundJobProps> = ({
  title,
  done,
  total,
  text,
  note,
  paused = false,
  onPause,
  onCancel,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const share = total === 0 ? 0 : done / total;
  // Rounded down, so that 100% shows only when it is done.
  const percent = Math.floor(share * 100);
  const percentText = numberFormatter(locale, { style: 'percent' }).format(percent / 100);
  const cells = total > COLUMNS ? MAX_CELLS : COLUMNS;
  const filled = Math.floor(share * cells);
  const rows = Array.from({ length: cells / COLUMNS }, (_, row) => row);

  return (
    <Card>
      <View style={styles.header}>
        <Text variant="heading" style={styles.title}>
          {title}
        </Text>
        <Text weight="semibold">{percentText}</Text>
      </View>
      <View
        role="progressbar"
        aria-label={title}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={percentText}
        style={styles.cells}
      >
        {rows.map((row) => (
          <View key={row} style={styles.row}>
            {Array.from({ length: COLUMNS }, (_, column) => (
              <View
                key={column}
                style={[
                  styles.cell,
                  {
                    backgroundColor: row * COLUMNS + column < filled ? colors.primary : colors.tint,
                  },
                ]}
              />
            ))}
          </View>
        ))}
      </View>
      {text !== undefined && <Text>{text}</Text>}
      {note !== undefined && (
        <Text variant="small" color="muted">
          {note}
        </Text>
      )}
      <Group direction="row" equal>
        {onPause !== undefined && (
          <Button variant="secondary" onPress={() => onPause(!paused)}>
            {paused ? labels.resume : labels.pause}
          </Button>
        )}
        <Button variant="secondary" onPress={onCancel}>
          {labels.cancel}
        </Button>
      </Group>
    </Card>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { flex: 1 },
  cells: { gap: 2, overflow: 'hidden', borderRadius: 11 },
  row: { flexDirection: 'row', gap: 2 },
  cell: { flex: 1, height: 34, borderRadius: 3 },
});

export { BackgroundJob, type BackgroundJobProps };
