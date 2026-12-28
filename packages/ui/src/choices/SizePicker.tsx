import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '../actions';
import {
  Group,
  PanelRow,
  radioKeys,
  tabStop,
  Text,
  Tile,
  TileGrid,
  useRoom,
  useStableHandler,
  type Option,
} from '../base';
import { useLabels, useTheme, type ColorName } from '../theme';

interface SizeOption<Value extends string> extends Option<Value> {
  readonly soldOut?: boolean;
}

interface SizePickerProps<Value extends string> {
  readonly label: string;
  readonly options: readonly SizeOption<Value>[];
  readonly value: Value | undefined;
  /** Also runs for a size that is sold out, so people can ask for it. */
  readonly onChange: (value: Value) => void;
  /** The size this person takes most of the time. It gets a line below it. */
  readonly usual?: Value;
  readonly columns?: number;
  readonly hint?: string;
  /** Offers a message when the chosen size is back. */
  readonly onNotify?: (value: Value) => void;
}

interface SizeProps {
  readonly name: string;
  readonly index: number;
  readonly checked: boolean;
  readonly isSoldOut: boolean;
  readonly isUsual: boolean;
  readonly isTabStop: boolean;
  readonly onPick: (index: number) => void;
}

const SMALLEST_TILE: number = 44;
const LETTER_ROOM: number = 12;
const TILE_PADDING: number = 4;

/** Wide enough for the longest word, so that none of them breaks. */
const roomForASize = (names: readonly string[]): number => {
  const longest = Math.max(...names.flatMap((name) => name.split(' ')).map((word) => word.length));
  return Math.max(SMALLEST_TILE, longest * LETTER_ROOM + TILE_PADDING * 2);
};

const sizeColor = (checked: boolean, soldOut: boolean): ColorName => {
  if (soldOut) return checked ? 'warn' : 'muted';
  return checked ? 'onPrimary' : 'ink';
};

const Size: FC<SizeProps> = ({ name, index, checked, isSoldOut, isUsual, isTabStop, onPick }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const color = sizeColor(checked, isSoldOut);
  const spoken = isUsual ? labels.usualSize(name) : name;

  return (
    <Tile
      label={isSoldOut ? `${spoken}, ${labels.soldOut}` : spoken}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPick(index)}
      style={checked && isSoldOut && { backgroundColor: colors.warnTint }}
    >
      <Text
        weight={checked ? 'semibold' : 'regular'}
        color={color}
        style={[styles.size, isSoldOut && styles.soldOut]}
      >
        {name}
      </Text>
      {isUsual && <View style={[styles.usual, { backgroundColor: colors[color] }]} />}
    </Tile>
  );
};

const MemoSize = memo(Size);

const SizePicker = <Value extends string>({
  label,
  options,
  value,
  onChange,
  usual,
  columns = 5,
  hint,
  onNotify,
}: SizePickerProps<Value>): ReactElement => {
  const labels = useLabels();
  const { room, onLayout } = useRoom();
  const mostColumns = Math.floor(room / roomForASize(options.map((option) => option.label)));
  const chosen = options.find((option) => option.value === value);
  const stop = tabStop(options, value);
  const pick = useStableHandler((index: number): void => {
    const option = options[index];
    if (option !== undefined) onChange(option.value);
  });

  return (
    <View style={styles.picker}>
      <TileGrid
        {...radioKeys}
        role="radiogroup"
        aria-label={label}
        columns={Math.min(columns, Math.max(2, mostColumns))}
        onLayout={onLayout}
      >
        {options.map((option, index) => (
          <MemoSize
            key={option.value}
            name={option.label}
            index={index}
            checked={option.value === value}
            isSoldOut={option.soldOut === true}
            isUsual={option.value === usual}
            isTabStop={option.value === stop}
            onPick={pick}
          />
        ))}
      </TileGrid>
      {chosen?.soldOut === true && (
        <Group direction="row" role="status">
          <PanelRow style={styles.missing}>
            <View style={styles.text}>
              <Text>{labels.noneLeft(chosen.label)}</Text>
              {hint !== undefined && (
                <Text variant="small" color="muted">
                  {hint}
                </Text>
              )}
            </View>
          </PanelRow>
          {onNotify !== undefined && (
            <Button icon="bell" onPress={() => onNotify(chosen.value)}>
              {labels.tellMe}
            </Button>
          )}
        </Group>
      )}
      {chosen?.soldOut !== true && hint !== undefined && (
        <Text variant="small" color="muted">
          {hint}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  picker: { gap: 10 },
  size: { textAlign: 'center' },
  soldOut: { textDecorationLine: 'line-through' },
  usual: { width: 22, height: 4, marginTop: 2, borderRadius: 2 },
  missing: { flex: 1 },
  text: { flex: 1 },
});

export { SizePicker, type SizeOption, type SizePickerProps };
