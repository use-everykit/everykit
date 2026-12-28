import { useRef, type FC } from 'react';
import { StyleSheet, type TextInputInstance } from 'react-native';

import { Group, Text } from '../base';
import { Icon, type IconMark } from '../icons';
import { useLabels } from '../theme';
import {
  cardLength,
  cardShape,
  formatCardNumber,
  formatExpiry,
  hasWrongMonth,
  isCardComplete,
  isCardNumber,
  readExpiry,
  type CardDetails,
} from './card';
import { Field } from './Field';
import { FieldBox } from './FieldBox';
import { onlyDigits } from './numbers';

interface CardFieldProps {
  readonly label: string;
  readonly value: CardDetails;
  readonly onChange: (value: CardDetails) => void;
  /** Runs when the number checks out and nothing is missing. */
  readonly onComplete?: (value: CardDetails) => void;
  /** From the bank, such as a card that has expired. */
  readonly error?: string | undefined;
  readonly hint?: string;
}

const numberMark = (isFull: boolean, isGood: boolean): IconMark | undefined => {
  if (!isFull) return undefined;
  return isGood ? 'check' : 'x';
};

const CardField: FC<CardFieldProps> = ({ label, value, onChange, onComplete, error, hint }) => {
  const labels = useLabels();
  const expiryInput = useRef<TextInputInstance>(null);
  const codeInput = useRef<TextInputInstance>(null);
  const { number, expiry, code } = value;
  const { codeLength } = cardShape(number);
  const missing = cardLength(number) - number.length;
  const isNumberWrong = missing === 0 && !isCardNumber(number);

  const change = (part: Partial<CardDetails>): void => {
    const next = { ...value, ...part };
    onChange(next);
    if (isCardComplete(next)) onComplete?.(next);
  };

  const changeNumber = (typed: string): void => {
    const digits = onlyDigits(typed);
    const next = digits.slice(0, cardLength(digits));
    if (next === number) return;
    change({ number: next });
    if (isCardNumber(next) && next.length > number.length) expiryInput.current?.focus();
  };

  const changeExpiry = (typed: string): void => {
    const next = readExpiry(typed);
    if (next === expiry) return;
    change({ expiry: next });
    if (next.length === 4 && !hasWrongMonth(next)) codeInput.current?.focus();
  };

  const changeCode = (typed: string): void => {
    const next = onlyDigits(typed).slice(0, codeLength);
    if (next !== code) change({ code: next });
  };

  return (
    <Field
      label={label}
      error={error ?? (isNumberWrong ? labels.cardNumberWrong : undefined)}
      hint={hint}
    >
      <FieldBox
        label={labels.cardNumber}
        placeholder={labels.cardNumber}
        value={formatCardNumber(number)}
        onChange={changeNumber}
        keyboardType="number-pad"
        autoComplete="cc-number"
        isLeftToRight
        isWrong={isNumberWrong}
        leading={
          <Icon name="card" color="muted" mark={numberMark(missing === 0, !isNumberWrong)} />
        }
        trailing={
          number !== '' &&
          missing > 0 && (
            <Text variant="small" color="muted">
              {labels.digitsLeft(missing)}
            </Text>
          )
        }
      />
      <Group direction="row">
        <FieldBox
          ref={expiryInput}
          label={labels.cardExpiry}
          placeholder={labels.cardExpiryFormat}
          value={formatExpiry(expiry)}
          onChange={changeExpiry}
          keyboardType="number-pad"
          autoComplete="cc-exp"
          isLeftToRight
          isWrong={hasWrongMonth(expiry)}
          style={styles.half}
        />
        <FieldBox
          ref={codeInput}
          label={labels.cardCode}
          placeholder={labels.digitCount(codeLength)}
          value={code}
          onChange={changeCode}
          keyboardType="number-pad"
          autoComplete="cc-csc"
          isLeftToRight
          style={styles.half}
        />
      </Group>
    </Field>
  );
};

const styles = StyleSheet.create({
  half: { flex: 1 },
});

export { CardField, type CardFieldProps };
