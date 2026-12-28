import { memo, type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Group,
  LeftToRight,
  localizeDigits,
  moneyParts,
  Pressable,
  Text,
  TileGrid,
  useMoney,
  usePlaceStyle,
  useStableHandler,
} from '../base';
import { Icon } from '../icons';
import { useLabels, useLocale, useTheme } from '../theme';
import { cleanAmount, showAmount } from './numbers';

interface AmountPadProps {
  readonly label: string;
  /** Digits with a dot before the decimals, such as 24.5. Empty for no amount yet. */
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** A currency code such as EUR. */
  readonly currency: string;
  /** Amounts to fill in with one press. */
  readonly presets?: readonly number[];
  /** Below the amount, such as what stays in the account. */
  readonly hint?: string;
  readonly error?: string | undefined;
  /** Joined to the bottom of the keys, usually a `Button`. */
  readonly action?: ReactNode;
}

interface KeyProps {
  readonly label: string;
  /** What it adds to the amount. The key without it deletes. */
  readonly adds?: string;
  readonly onPress: (adds: string | undefined) => void;
}

const DIGITS: readonly string[] = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
const MAX_WHOLE_DIGITS: number = 7;

const Key: FC<KeyProps> = ({ label, adds, onPress }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <Pressable
      role="button"
      aria-label={label}
      onPress={() => onPress(adds)}
      style={({ pressed }) => [
        styles.key,
        place,
        { backgroundColor: pressed ? colors.tint : colors.surface },
      ]}
    >
      {adds === undefined ? <Icon name="backspace" /> : <Text style={styles.digit}>{label}</Text>}
    </Pressable>
  );
};

const MemoKey = memo(Key);

const AmountPad: FC<AmountPadProps> = ({
  label,
  value,
  onChange,
  currency,
  presets = [],
  hint,
  error,
  action,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const money = useMoney(currency);
  const { symbol, isSymbolFirst, places, separator } = moneyParts(currency, locale);
  const shown = showAmount(value, locale, separator);

  const press = useStableHandler((key: string | undefined): void => {
    const next =
      key === undefined ? value.slice(0, -1) : cleanAmount(`${value}${key}`, places, '.');
    if ((next.split('.')[0] ?? '').length <= MAX_WHOLE_DIGITS) onChange(next);
  });

  return (
    <View role="group" aria-label={label} style={styles.pad}>
      <View aria-live="polite" style={styles.amount}>
        <Text variant="display" role="none" style={styles.number}>
          {isSymbolFirst ? `${symbol}${shown}` : `${shown} ${symbol}`}
        </Text>
        {error !== undefined && (
          <View style={styles.message}>
            <Icon name="warn" size={19} color="bad" />
            <Text variant="small" color="bad" style={styles.messageText}>
              {error}
            </Text>
          </View>
        )}
        {error === undefined && hint !== undefined && (
          <Text variant="small" color="muted" style={styles.centered}>
            {hint}
          </Text>
        )}
      </View>
      {presets.length > 0 && (
        <View style={styles.presets}>
          {presets.map((preset) => (
            <Pressable
              key={preset}
              role="button"
              onPress={() => onChange(String(preset))}
              style={({ pressed }) => [
                styles.preset,
                { backgroundColor: pressed ? colors.tint : colors.surface },
              ]}
            >
              <Text variant="label" weight="regular">
                {money(preset, { short: true })}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
      <Group>
        <LeftToRight>
          <TileGrid columns={3}>
            {DIGITS.map((digit) => (
              <MemoKey
                key={digit}
                label={localizeDigits(digit, locale)}
                adds={digit}
                onPress={press}
              />
            ))}
            {places > 0 ? (
              <MemoKey key="separator" label={separator} adds="." onPress={press} />
            ) : (
              <MemoKey
                key="thousand"
                label={localizeDigits('000', locale)}
                adds="000"
                onPress={press}
              />
            )}
            <MemoKey key="0" label={localizeDigits('0', locale)} adds="0" onPress={press} />
            <MemoKey key="delete" label={labels.deleteDigit} onPress={press} />
          </TileGrid>
        </LeftToRight>
        {action}
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  pad: { gap: 14 },
  amount: { alignItems: 'center', gap: 4 },
  number: { fontSize: 50, lineHeight: 57, letterSpacing: -2, textAlign: 'center' },
  message: { flexDirection: 'row', gap: 8 },
  messageText: { flexShrink: 1 },
  centered: { textAlign: 'center' },
  presets: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  preset: {
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 5,
  },
  key: { minHeight: 58, alignItems: 'center', justifyContent: 'center' },
  digit: { fontSize: 24, lineHeight: 32 },
});

export { AmountPad, type AmountPadProps };
