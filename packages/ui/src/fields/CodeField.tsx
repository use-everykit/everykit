import { useState, type FC } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import {
  ALONE,
  LeftToRight,
  PlaceContext,
  placeInGroup,
  Text,
  TextInput,
  useInputRing,
  usePlaceStyle,
} from '../base';
import { useTheme } from '../theme';
import { Field, type FieldMessages } from './Field';
import { onlyDigits } from './numbers';

interface CodeFieldProps extends FieldMessages {
  readonly label: string;
  readonly length?: number;
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** Runs once the last digit is there. */
  readonly onComplete?: (value: string) => void;
  readonly autoFocus?: boolean;
  readonly disabled?: boolean;
}

interface CellProps {
  readonly digit: string;
  readonly isNext: boolean;
  readonly isWrong: boolean;
}

const Cell: FC<CellProps> = ({ digit, isNext, isWrong }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const quiet = isWrong ? colors.bad : colors.line;

  return (
    <View
      style={[
        styles.cell,
        place,
        {
          backgroundColor: colors.surface,
          borderColor: isNext ? colors.primary : quiet,
          borderWidth: isNext ? 3 : 1.5,
        },
      ]}
    >
      <Text variant="title" role="none" style={styles.digit}>
        {digit}
      </Text>
    </View>
  );
};

/** For a code from a text message or an app. Phones offer to fill it in. */
const CodeField: FC<CodeFieldProps> = ({
  label,
  length = 6,
  value,
  onChange,
  onComplete,
  autoFocus = false,
  disabled = false,
  error,
  success,
  hint,
}) => {
  const { corners } = useTheme();
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const ring = useInputRing(isFocused);

  const change = (typed: string): void => {
    const code = onlyDigits(typed).slice(0, length);
    if (code === value) return;
    onChange(code);
    if (code.length === length) onComplete?.(code);
  };

  return (
    <Field label={label} error={error} success={success} hint={hint}>
      <LeftToRight
        style={[styles.code, disabled && styles.disabled, { borderRadius: corners.outer }, ring]}
      >
        {Array.from({ length }, (_, index) => (
          <PlaceContext key={index} value={placeInGroup(ALONE, 'row', index, length, true)}>
            <Cell
              digit={value.charAt(index)}
              isNext={isFocused && index === Math.min(value.length, length - 1)}
              isWrong={error !== undefined}
            />
          </PlaceContext>
        ))}
        <TextInput
          aria-label={label}
          aria-disabled={disabled}
          value={value}
          onChangeText={change}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          autoFocus={autoFocus}
          editable={!disabled}
          keyboardType="number-pad"
          autoComplete="one-time-code"
          caretHidden
          style={styles.input}
        />
      </LeftToRight>
    </Field>
  );
};

const styles = StyleSheet.create({
  code: { flexDirection: 'row', gap: 2 },
  disabled: { opacity: 0.55 },
  cell: { minHeight: 62, alignItems: 'center', justifyContent: 'center' },
  digit: { letterSpacing: 0 },
  input: {
    ...StyleSheet.absoluteFill,
    // Android ignores a transparent text color, and iOS takes no touches below 0.01. On the web
    // even that much shows the digits in the first box.
    opacity: Platform.OS === 'web' ? 0 : 0.02,
    outlineStyle: 'solid',
    outlineWidth: 0,
  },
});

export { CodeField, type CodeFieldProps };
