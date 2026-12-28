import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Text, usePlaceStyle, useRoom } from '../base';
import { Tappable } from '../content';
import { formatTime } from '../dates';
import { Icon } from '../icons';
import { useFontScale, useLabels, useLocale, useTheme } from '../theme';
import { departureNews, type Departure } from './departureNews';
import { timeColumn } from './timeColumn';

interface DeparturesProps {
  readonly label: string;
  readonly rows: readonly Departure[];
  readonly onPressRow?: (id: string) => void;
}

interface DepartureRowProps {
  readonly departure: Departure;
  /** Zero puts the time above the name. */
  readonly timeWidth: number;
  readonly onPressRow: ((id: string) => void) | undefined;
}

const STACK_BELOW: number = 240;

const DepartureRow: FC<DepartureRowProps> = ({ departure, timeWidth, onPressRow }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const place = usePlaceStyle();
  const { id, time, expected, to, track, hasNewTrack = false, isCancelled = false } = departure;

  const planned = formatTime(time, locale);
  const actual = expected === undefined ? undefined : formatTime(expected, locale);
  const news = departureNews(departure, labels);
  const isNarrow = timeWidth === 0;
  const label = [
    actual ?? planned,
    to,
    news,
    !isCancelled && track !== undefined && labels.track(track),
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <Tappable
      label={label}
      onPress={onPressRow && ((): void => onPressRow(id))}
      style={[styles.row, place, { backgroundColor: colors.surface }]}
    >
      <View style={isNarrow ? styles.stacked : styles.text}>
        <View style={!isNarrow && { width: timeWidth }}>
          <Text
            weight={actual === undefined && !isCancelled ? 'semibold' : 'regular'}
            style={(actual !== undefined || isCancelled) && styles.struck}
          >
            {planned}
          </Text>
          {actual !== undefined && !isCancelled && (
            <Text weight="semibold" color="bad">
              {actual}
            </Text>
          )}
        </View>
        <View style={!isNarrow && styles.name}>
          <Text>{to}</Text>
          {news !== undefined && (
            <Text variant="small" color={isCancelled ? 'bad' : 'muted'}>
              {news}
            </Text>
          )}
        </View>
      </View>
      {isCancelled ? (
        <View style={styles.track}>
          <Icon name="x" size={19} />
        </View>
      ) : (
        track !== undefined && (
          <View
            style={[styles.track, { backgroundColor: hasNewTrack ? colors.accent : colors.tint }]}
          >
            <Text weight="semibold" color={hasNewTrack ? 'onAccent' : 'onTint'}>
              {track}
            </Text>
          </View>
        )
      )}
    </Tappable>
  );
};

const MemoDepartureRow = memo(DepartureRow);

const Departures: FC<DeparturesProps> = ({ label, rows, onPressRow }) => {
  const locale = useLocale();
  const fontScale = useFontScale();
  const { room, onLayout } = useRoom();
  const times = rows.flatMap(({ time, expected = time }) => [
    formatTime(time, locale),
    formatTime(expected, locale),
  ]);
  const timeWidth = room < STACK_BELOW ? 0 : timeColumn(times, fontScale);

  return (
    <Group role="group" aria-label={label} onLayout={onLayout}>
      {rows.map((departure) => (
        <MemoDepartureRow
          key={departure.id}
          departure={departure}
          timeWidth={timeWidth}
          onPressRow={onPressRow}
        />
      ))}
    </Group>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  text: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14 },
  stacked: { flex: 1 },
  name: { flex: 1 },
  struck: { textDecorationLine: 'line-through' },
  track: {
    minWidth: 46,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    paddingHorizontal: 8,
  },
});

export { Departures, type DeparturesProps };
