import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import { fontStyle, Group, moneyParts, OVER_RING, Text } from '../base';
import { useLabels, useLocale, useTheme } from '../theme';
import { Field } from './Field';
import { FieldBox } from './FieldBox';
import { usePair, type PairSide } from './usePair';

interface ExchangeFieldProps {
  readonly label?: string;
  /** The currency people give, then the one they get. */
  readonly currencies: readonly [give: string, get: string];
  /** How much of the second currency one of the first buys. */
  readonly rate: number;
  /** The amount they give. */
  readonly value: number | undefined;
  readonly onChange: (value: number | undefined) => void;
  /** Turns the currencies and the rate around. */
  readonly onSwap: () => void;
  readonly hint?: string;
}

interface AmountBoxProps {
  readonly label: string;
  readonly currency: string;
  readonly side: PairSide;
}

const ROOM_FOR_SWAP: number = 84;

const AmountBox: FC<AmountBoxProps> = ({ label, currency, side }) => {
  const { fonts } = useTheme();

  return (
    <FieldBox
      label={label}
      aria-label={`${label}, ${currency}`}
      hasCaption
      value={side.value}
      onChange={side.onChange}
      keyboardType="decimal-pad"
      isLeftToRight
      maxFontSizeMultiplier={1.4}
      trailing={
        <Text weight="semibold" style={styles.currency}>
          {currency}
        </Text>
      }
      endPadding={ROOM_FOR_SWAP}
      style={styles.box}
      inputStyle={[styles.amount, fontStyle(fonts, 'semibold')]}
    />
  );
};

const ExchangeField: FC<ExchangeFieldProps> = ({
  label,
  currencies: [give, get],
  rate,
  value,
  onChange,
  onSwap,
  hint,
}) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const giveParts = moneyParts(give, locale);
  const [giveSide, getSide] = usePair({
    value,
    onChange,
    convert: (amount) => amount * rate,
    convertBack: (amount) => amount / rate,
    places: [giveParts.places, moneyParts(get, locale).places],
    separator: giveParts.separator,
    locale,
  });

  return (
    <Field label={label} hint={hint}>
      <View>
        <Group>
          <AmountBox label={labels.youGive} currency={give} side={giveSide} />
          <AmountBox label={labels.youGet} currency={get} side={getSide} />
        </Group>
        <View style={styles.middle}>
          <View
            style={[
              styles.ring,
              { backgroundColor: colors.canvas, borderRadius: corners.outer + 4 },
            ]}
          >
            <IconButton
              icon="swap-vertical"
              label={labels.swap}
              variant="primary"
              onPress={onSwap}
            />
          </View>
        </View>
      </View>
    </Field>
  );
};

const styles = StyleSheet.create({
  box: { minHeight: 78 },
  amount: { fontSize: 30, letterSpacing: -0.9 },
  currency: { alignSelf: 'flex-end', paddingBottom: 12 },
  middle: {
    ...OVER_RING,
    position: 'absolute',
    top: 0,
    bottom: 0,
    end: 14,
    justifyContent: 'center',
    pointerEvents: 'box-none',
  },
  ring: { padding: 4 },
});

export { ExchangeField, type ExchangeFieldProps };
