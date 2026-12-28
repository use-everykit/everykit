import { memo, type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { LeftToRight, Pressable, Text, useNumber, useStableHandler } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

interface PinPadProps {
  readonly label: string;
  readonly length?: number;
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** Runs once the last digit is there. */
  readonly onComplete?: (value: string) => void;
  /** Turns the dots red. The next digit starts a new try. */
  readonly error?: string | undefined;
  /** Adds a button that unlocks with the face or the fingerprint. */
  readonly biometrics?: 'face' | 'fingerprint';
  readonly onBiometrics?: () => void;
}

interface KeyProps {
  readonly label: string;
  readonly isBare?: boolean;
  readonly onPress: () => void;
  readonly children: ReactNode;
}

interface DigitKeyProps {
  readonly digit: string;
  readonly onPress: (digit: string) => void;
}

const ROWS: readonly (readonly string[])[] = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
];

const Key: FC<KeyProps> = ({ label, isBare = false, onPress, children }) => {
  const { colors } = useTheme();

  return (
    <Pressable
      role="button"
      aria-label={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.key,
        !isBare && { backgroundColor: colors.canvas },
        pressed && { backgroundColor: colors.tint },
      ]}
    >
      {children}
    </Pressable>
  );
};

const DigitKey: FC<DigitKeyProps> = ({ digit, onPress }) => {
  const shown = useNumber()(Number(digit));

  return (
    <Key label={shown} onPress={() => onPress(digit)}>
      <Text maxFontSizeMultiplier={1.6} style={styles.digit}>
        {shown}
      </Text>
    </Key>
  );
};

const MemoDigitKey = memo(DigitKey);

const PinPad: FC<PinPadProps> = ({
  label,
  length = 4,
  value,
  onChange,
  onComplete,
  error,
  biometrics,
  onBiometrics,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const isWrong = error !== undefined && value.length === length;

  const press = useStableHandler((digit: string): void => {
    const next = value.length >= length ? digit : `${value}${digit}`;
    onChange(next);
    if (next.length === length) onComplete?.(next);
  });

  return (
    <View role="group" aria-label={label} style={[styles.pad, { backgroundColor: colors.surface }]}>
      <LeftToRight
        accessible
        role="img"
        aria-label={labels.digitsEntered(value.length, length)}
        style={styles.dots}
      >
        {Array.from({ length }, (_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index < value.length
                ? { backgroundColor: isWrong ? colors.bad : colors.primary }
                : { borderWidth: 2.5, borderColor: colors.line },
            ]}
          />
        ))}
      </LeftToRight>
      <Text role="status" color={error === undefined ? 'ink' : 'bad'} style={styles.message}>
        {error ?? label}
      </Text>
      <LeftToRight style={styles.keys}>
        {ROWS.map((row) => (
          <View key={row.join('')} style={styles.row}>
            {row.map((digit) => (
              <MemoDigitKey key={digit} digit={digit} onPress={press} />
            ))}
          </View>
        ))}
        <View style={styles.row}>
          {biometrics !== undefined && onBiometrics !== undefined ? (
            <Key
              label={biometrics === 'face' ? labels.useFace : labels.useFingerprint}
              isBare
              onPress={onBiometrics}
            >
              <Icon name={biometrics === 'face' ? 'face-scan' : 'fingerprint'} size={28} />
            </Key>
          ) : (
            <View style={styles.key} />
          )}
          <MemoDigitKey digit="0" onPress={press} />
          <Key
            label={labels.deleteDigit}
            isBare
            onPress={() => onChange(value.length >= length ? '' : value.slice(0, -1))}
          >
            <Icon name="backspace" size={28} />
          </Key>
        </View>
      </LeftToRight>
    </View>
  );
};

const styles = StyleSheet.create({
  pad: {
    alignItems: 'center',
    gap: 14,
    borderRadius: 28,
    paddingHorizontal: 12,
    paddingVertical: 24,
  },
  dots: { flexDirection: 'row', gap: 16 },
  dot: { width: 18, height: 18, borderRadius: 9 },
  message: { minHeight: 24, textAlign: 'center' },
  keys: { maxWidth: '100%', gap: 12 },
  row: { flexDirection: 'row', gap: 20 },
  key: {
    flexShrink: 1,
    width: 72,
    aspectRatio: 1,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  digit: { fontSize: 27, lineHeight: 34 },
});

export { PinPad, type PinPadProps };
