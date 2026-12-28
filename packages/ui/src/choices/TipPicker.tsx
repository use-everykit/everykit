import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Group,
  numberFormatter,
  PanelRow,
  radioKeys,
  Text,
  Tile,
  TileGrid,
  useMoney,
  useRoom,
} from '../base';
import { useLabels, useLocale } from '../theme';
import { Switch } from './Switch';
import { tipOn } from './tip';

interface TipPickerProps {
  readonly label: string;
  readonly bill: number;
  /** A currency code such as EUR. */
  readonly currency: string;
  /** Parts of the bill. Zero is for no tip. */
  readonly options?: readonly number[];
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly roundUp?: boolean;
  /** Adds a switch that rounds the total up to a whole amount. */
  readonly onRoundUpChange?: (roundUp: boolean) => void;
}

const OPTIONS: readonly number[] = [0, 0.1, 0.12, 0.15];
const ROOM_FOR_ONE_ROW: number = 260;

const TipPicker: FC<TipPickerProps> = ({
  label,
  bill,
  currency,
  options = OPTIONS,
  value,
  onChange,
  roundUp = false,
  onRoundUpChange,
}) => {
  const labels = useLabels();
  const locale = useLocale();
  const money = useMoney(currency);
  const { room, onLayout } = useRoom();
  const percent = numberFormatter(locale, { style: 'percent', maximumFractionDigits: 1 });
  const { tip, total } = tipOn(bill, value, roundUp);

  return (
    <Group>
      <TileGrid
        {...radioKeys}
        role="radiogroup"
        aria-label={label}
        columns={room < ROOM_FOR_ONE_ROW ? 2 : options.length}
        onLayout={onLayout}
      >
        {options.map((share) => {
          const checked = share === value;
          const color = checked ? 'onPrimary' : 'ink';
          const name = share === 0 ? labels.none : percent.format(share);
          const amount = share === 0 ? undefined : money(tipOn(bill, share, false).tip);
          return (
            <Tile
              key={share}
              label={amount === undefined ? name : `${name}, ${amount}`}
              checked={checked}
              isTabStop={share === (options.includes(value) ? value : options[0])}
              onPress={() => onChange(share)}
              style={styles.tile}
            >
              <Text weight="semibold" color={color}>
                {name}
              </Text>
              {amount !== undefined && (
                <Text variant="small" color={color}>
                  {amount}
                </Text>
              )}
            </Tile>
          );
        })}
      </TileGrid>
      <PanelRow>
        <View role="status" style={styles.total}>
          <Text variant="title" role="none">
            {money(total)}
          </Text>
          <Text variant="small" color="muted">
            {labels.withTip(money(bill), money(tip))}
          </Text>
        </View>
      </PanelRow>
      {onRoundUpChange !== undefined && (
        <PanelRow>
          <View style={styles.total}>
            <Switch value={roundUp} onChange={onRoundUpChange}>
              {labels.roundUp}
            </Switch>
          </View>
        </PanelRow>
      )}
    </Group>
  );
};

const styles = StyleSheet.create({
  tile: { minHeight: 62 },
  total: { flex: 1 },
});

export { TipPicker, type TipPickerProps };
