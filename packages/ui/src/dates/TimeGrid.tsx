import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import { Group, radioKeys, Text, Tile, TileGrid, useNumber, useStableHandler } from '../base';
import { useLabels, useLocale, useTheme, verbatim } from '../theme';
import { formatTime } from './format';
import { HOUR, toMinutes, toTime } from './time';

interface TimeGridProps {
  /** On the 24 hour clock, such as `14:20`. */
  readonly value: string;
  readonly onChange: (time: string) => void;
  /** Minutes from one tile to the next. */
  readonly step?: 5 | 10 | 15 | 30;
}

interface NumberTileProps {
  readonly tile: number;
  readonly text: string;
  readonly label: string;
  readonly checked: boolean;
  readonly isTinted?: boolean;
  readonly isTabStop: boolean;
  readonly onPick: (tile: number) => void;
}

const COLUMNS: number = 6;
const HALF_DAY: number = 12;

const NumberTile: FC<NumberTileProps> = ({
  tile,
  text,
  label,
  checked,
  isTinted = false,
  isTabStop,
  onPick,
}) => {
  const { colors } = useTheme();

  return (
    <Tile
      label={label}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPick(tile)}
      style={[styles.tile, isTinted && !checked && { backgroundColor: colors.tint }]}
    >
      <Text
        weight={checked ? 'semibold' : 'regular'}
        color={checked ? 'onPrimary' : isTinted ? 'onTint' : 'ink'}
        maxFontSizeMultiplier={1.5}
      >
        {text}
      </Text>
    </Tile>
  );
};

const MemoNumberTile = memo(NumberTile);

const TimeGrid: FC<TimeGridProps> = ({ value, onChange, step = 5 }) => {
  const labels = useLabels();
  const locale = useLocale();
  const number = useNumber();
  const twoDigits = useNumber({ minimumIntegerDigits: 2 });
  const time = toMinutes(value);
  const hour = Math.floor(time / HOUR);
  const minute = time % HOUR;

  const pickHour = useStableHandler((tile: number): void => onChange(toTime(tile * HOUR + minute)));
  const pickMinute = useStableHandler((tile: number): void => onChange(toTime(hour * HOUR + tile)));

  const hourTiles = (first: number): readonly number[] =>
    Array.from({ length: HALF_DAY }, (_, index) => first + index);

  const renderHour = (tile: number): ReactElement => (
    <MemoNumberTile
      key={tile}
      tile={tile}
      text={number(tile)}
      label={formatTime(toTime(tile * HOUR), locale)}
      checked={tile === hour}
      isTinted={tile >= HALF_DAY}
      isTabStop={tile === hour}
      onPick={pickHour}
    />
  );

  return (
    <View style={styles.clock}>
      <View style={styles.now}>
        <Text variant="display" role="presentation" aria-live="polite" style={styles.time}>
          {formatTime(value, locale)}
        </Text>
        <Group direction="row">
          <IconButton
            icon="minus"
            label={labels.minuteEarlier}
            size="small"
            onPress={() => onChange(toTime(time - 1))}
            style={styles.button}
          />
          <IconButton
            icon="plus"
            label={labels.minuteLater}
            size="small"
            onPress={() => onChange(toTime(time + 1))}
            style={styles.button}
          />
        </Group>
      </View>
      <Group {...radioKeys} role="radiogroup" aria-label={labels.hours}>
        <TileGrid columns={COLUMNS}>{hourTiles(0).map(renderHour)}</TileGrid>
        <TileGrid columns={COLUMNS}>{hourTiles(HALF_DAY).map(renderHour)}</TileGrid>
      </Group>
      <TileGrid {...radioKeys} columns={COLUMNS} role="radiogroup" aria-label={labels.minutes}>
        {Array.from({ length: HOUR / step }, (_, index) => index * step).map((tile) => (
          <MemoNumberTile
            key={tile}
            tile={tile}
            text={verbatim(`:${twoDigits(tile)}`)}
            label={formatTime(toTime(hour * HOUR + tile), locale)}
            checked={tile === minute}
            isTabStop={tile === (minute % step === 0 ? minute : 0)}
            onPick={pickMinute}
          />
        ))}
      </TileGrid>
    </View>
  );
};

const styles = StyleSheet.create({
  clock: { gap: 10 },
  now: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  time: { fontSize: 48, lineHeight: 54 },
  button: { minWidth: 44, minHeight: 44 },
  tile: { minHeight: 44 },
});

export { TimeGrid, type TimeGridProps };
