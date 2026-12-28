import { type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Button } from '../actions';
import { fontStyle, Group, moneyParts, Text } from '../base';
import { useLabels, useLocale, useTheme } from '../theme';
import { Field, type FieldMessages } from './Field';
import { FieldBox, type InputProps } from './FieldBox';
import { cleanAmount, typedAmount } from './numbers';

interface MoneyFieldProps extends InputProps, FieldMessages {
  readonly label: string;
  /** Digits with a dot before the decimals, such as 240.5. Empty for no amount yet. */
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** A currency code such as EUR. */
  readonly currency: string;
  /** Adds a button that fills in this amount. */
  readonly max?: number;
  readonly disabled?: boolean;
}

const MoneyField: FC<MoneyFieldProps> = ({
  label,
  value,
  onChange,
  currency,
  max,
  error,
  success,
  hint,
  ...boxProps
}) => {
  const { fonts } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const { symbol, isSymbolFirst, places, separator } = moneyParts(currency, locale);
  const sign = (
    <Text variant="title" role="none" color="muted" aria-hidden>
      {symbol}
    </Text>
  );

  return (
    <Field label={label} error={error} success={success} hint={hint}>
      <Group direction="row">
        <FieldBox
          placeholder={typedAmount(
            places === 0 ? '0' : `0.${'0'.repeat(places)}`,
            locale,
            separator,
          )}
          {...boxProps}
          label={`${label}, ${currency}`}
          value={typedAmount(value, locale, separator)}
          onChange={(typed) => onChange(cleanAmount(typed, places, separator))}
          keyboardType={places === 0 ? 'number-pad' : 'decimal-pad'}
          isWrong={error !== undefined}
          isLeftToRight
          leading={isSymbolFirst && sign}
          trailing={!isSymbolFirst && sign}
          style={styles.box}
          inputStyle={[styles.amount, fontStyle(fonts, 'semibold')]}
          maxFontSizeMultiplier={1.55}
        />
        {max !== undefined && (
          <Button variant="secondary" onPress={() => onChange(max.toFixed(places))}>
            {labels.all}
          </Button>
        )}
      </Group>
    </Field>
  );
};

const styles = StyleSheet.create({
  box: { flex: 1, minHeight: 68, gap: 6 },
  amount: { fontSize: 28, letterSpacing: -1 },
});

export { MoneyField, type MoneyFieldProps };
