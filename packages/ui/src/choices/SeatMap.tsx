import { Fragment, memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice, Group, LeftToRight, Text, usePlaceStyle, useStableHandler } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';
import { seatLetters, toggleSeat } from './seats';

interface SeatMapProps {
  readonly label: string;
  /** How many seats are on each side of the aisle, from the window: `2+2`. */
  readonly layout: string;
  readonly rows: number;
  /** Seats such as 4C. */
  readonly value: readonly string[];
  readonly onChange: (value: readonly string[]) => void;
  readonly taken: readonly string[];
  readonly max: number;
  /** Rows that sit around one table, so there is a gap after each lot of them. */
  readonly rowsPerTable?: number;
}

interface SeatProps {
  readonly name: string;
  readonly letter: string;
  readonly isTaken: boolean;
  readonly checked: boolean;
  readonly onToggle: (name: string) => void;
}

interface SeatRowProps {
  readonly row: number;
  readonly layout: string;
  /** The letters of the seats that are chosen in this row, such as AC. */
  readonly chosen: string;
  readonly taken: string;
  readonly isLastAtTable: boolean;
  readonly onToggle: (name: string) => void;
}

const SEAT_ROOM: number = 52;
const AISLE_ROOM: number = 38;
const PADDING: number = 17;

const Seat: FC<SeatProps> = ({ name, letter, isTaken, checked, onToggle }) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle(corners.outer * 0.7);
  const background = checked ? colors.primary : colors.tint;

  return (
    <Choice
      role="checkbox"
      label={isTaken ? `${labels.seat(name)}, ${labels.taken}` : labels.seat(name)}
      checked={checked}
      disabled={isTaken}
      fades={false}
      onPress={() => onToggle(name)}
      style={[
        styles.seat,
        place,
        isTaken
          ? { borderColor: colors.line }
          : { backgroundColor: background, borderColor: background },
      ]}
    >
      {isTaken ? (
        <Icon name="user" size={19} color="muted" />
      ) : (
        <Text variant="label" color={checked ? 'onPrimary' : 'onTint'} maxFontSizeMultiplier={1.4}>
          {letter}
        </Text>
      )}
    </Choice>
  );
};

const MemoSeat = memo(Seat);

const SeatRow: FC<SeatRowProps> = ({ row, layout, chosen, taken, isLastAtTable, onToggle }) => {
  return (
    <View style={[styles.row, isLastAtTable && styles.lastAtTable]}>
      {seatLetters(layout).map((letters, block) => (
        <Fragment key={letters.join('')}>
          {block > 0 && (
            <Text variant="small" color="muted" maxFontSizeMultiplier={1.4} style={styles.aisle}>
              {row}
            </Text>
          )}
          <View style={{ flex: letters.length }}>
            <Group direction="row" equal>
              {letters.map((letter) => (
                <MemoSeat
                  key={letter}
                  name={`${row}${letter}`}
                  letter={letter}
                  isTaken={taken.includes(letter)}
                  checked={chosen.includes(letter)}
                  onToggle={onToggle}
                />
              ))}
            </Group>
          </View>
        </Fragment>
      ))}
    </View>
  );
};

const MemoSeatRow = memo(SeatRow);

const SeatMap: FC<SeatMapProps> = ({
  label,
  layout,
  rows,
  value,
  onChange,
  taken,
  max,
  rowsPerTable,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const toggle = useStableHandler((seat: string): void => onChange(toggleSeat(value, seat, max)));
  const blocks = seatLetters(layout);
  const letters = blocks.flat();
  const lettersIn = (row: number, seats: readonly string[]): string =>
    letters.filter((letter) => seats.includes(`${row}${letter}`)).join('');
  const width = letters.length * SEAT_ROOM + (blocks.length - 1) * AISLE_ROOM + PADDING * 2;

  return (
    <View style={styles.map}>
      <LeftToRight
        role="group"
        aria-label={label}
        style={[styles.car, { maxWidth: width, borderColor: colors.line }]}
      >
        {Array.from({ length: rows }, (_, index) => index + 1).map((row) => (
          <MemoSeatRow
            key={row}
            row={row}
            layout={layout}
            chosen={lettersIn(row, value)}
            taken={lettersIn(row, taken)}
            isLastAtTable={rowsPerTable !== undefined && row % rowsPerTable === 0 && row < rows}
            onToggle={toggle}
          />
        ))}
      </LeftToRight>
      <View style={styles.legend}>
        <View style={styles.sign}>
          <View style={[styles.sample, { backgroundColor: colors.tint }]} />
          <Text variant="small">{labels.free}</Text>
        </View>
        <View style={styles.sign}>
          <View style={[styles.sample, { backgroundColor: colors.primary }]} />
          <Text variant="small">{labels.yours}</Text>
        </View>
        <View style={styles.sign}>
          <View style={[styles.sample, { borderWidth: 2, borderColor: colors.line }]} />
          <Text variant="small">{labels.taken}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  map: { gap: 14 },
  car: {
    width: '100%',
    alignSelf: 'center',
    gap: 7,
    paddingTop: 52,
    paddingBottom: 16,
    paddingHorizontal: PADDING - 3,
    borderWidth: 3,
    borderTopLeftRadius: 76,
    borderTopRightRadius: 76,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  lastAtTable: { marginBottom: 14 },
  aisle: { width: AISLE_ROOM, textAlign: 'center' },
  seat: { height: 46, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    rowGap: 6,
    columnGap: 20,
  },
  sign: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sample: { width: 20, height: 20, borderRadius: 7 },
});

export { SeatMap, type SeatMapProps };
