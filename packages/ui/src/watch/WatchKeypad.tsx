import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, LeftToRight, Pressable, useNumber, usePlaceStyle, useStableHandler } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';
import { BarePage, type WholeScreenProps } from './BarePage';
import { KEY_GAP, keypadShape } from './keypadShape';
import { useWatchShape } from './watchShape';
import { WatchText } from './WatchText';

interface WatchKeypadProps extends WholeScreenProps {
  /** Stands at the narrow top until the first digit, so keep it short. */
  readonly label: string;
  readonly length?: number;
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** Runs once the last digit is there. */
  readonly onComplete?: (value: string) => void;
  /** Turns the dots red and is read aloud. The next digit starts a new try. */
  readonly error?: string | undefined;
}

interface KeyProps {
  /** The key without a digit takes the last one away. */
  readonly digit?: string;
  readonly height: number;
  readonly onPress: (digit: string | undefined) => void;
}

const ROWS: readonly (readonly string[])[] = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
];

const Key: FC<KeyProps> = ({ digit, height, onPress }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const number = useNumber();
  const place = usePlaceStyle(height / 2);
  const shown = digit === undefined ? undefined : number(Number(digit));

  return (
    <Pressable
      role="button"
      aria-label={shown ?? labels.deleteDigit}
      onPress={() => onPress(digit)}
      style={({ pressed }) => [
        styles.key,
        place,
        { height, backgroundColor: pressed ? colors.primary : colors.surface },
      ]}
    >
      {shown === undefined ? (
        <Icon name="backspace" size={20} />
      ) : (
        <WatchText variant="title" role="none">
          {shown}
        </WatchText>
      )}
    </Pressable>
  );
};

const MemoKey = memo(Key);

interface DotsProps {
  readonly count: number;
  readonly length: number;
  readonly isWrong: boolean;
}

const Dots: FC<DotsProps> = ({ count, length, isWrong }) => {
  const { colors } = useTheme();
  const color = isWrong ? colors.bad : colors.primary;

  return (
    <LeftToRight style={styles.dots}>
      {Array.from({ length }, (_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            index < count
              ? { backgroundColor: color }
              : [styles.empty, { borderColor: colors.line }],
          ]}
        />
      ))}
    </LeftToRight>
  );
};

/** Number keys for a short code. */
const WatchKeypad: FC<WatchKeypadProps> = ({
  label,
  length = 4,
  value,
  onChange,
  onComplete,
  error,
  onBack,
  round,
}) => {
  const labels = useLabels();
  const { top, keyHeight, rowWidths } = keypadShape(useWatchShape(round));
  const isWrong = error !== undefined && value.length === length;
  const entered = labels.digitsEntered(value.length, length);

  const press = useStableHandler((digit: string | undefined): void => {
    const isFull = value.length >= length;
    if (digit === undefined) {
      onChange(isFull ? '' : value.slice(0, -1));
      return;
    }
    const next = isFull ? digit : `${value}${digit}`;
    onChange(next);
    if (next.length === length) onComplete?.(next);
  });

  return (
    <BarePage onBack={onBack} round={round} style={styles.page}>
      <View
        accessible
        aria-live="polite"
        aria-label={isWrong ? error : labels.joined([label, entered])}
        style={[styles.top, { height: top }]}
      >
        {value === '' ? (
          <WatchText
            variant="small"
            weight="semibold"
            color="muted"
            maxFontSizeMultiplier={1}
            style={styles.label}
          >
            {label}
          </WatchText>
        ) : (
          <Dots count={value.length} length={length} isWrong={isWrong} />
        )}
      </View>
      <LeftToRight style={styles.keys}>
        {ROWS.map((digits, index) => (
          <Group key={digits.join('')} direction="row" equal style={{ width: rowWidths[index] }}>
            {digits.map((digit) => (
              <MemoKey key={digit} digit={digit} height={keyHeight} onPress={press} />
            ))}
          </Group>
        ))}
        <Group direction="row" equal style={{ width: rowWidths[3] }}>
          <MemoKey digit="0" height={keyHeight} onPress={press} />
          <MemoKey height={keyHeight} onPress={press} />
        </Group>
      </LeftToRight>
    </BarePage>
  );
};

const styles = StyleSheet.create({
  page: { justifyContent: 'flex-start', paddingHorizontal: 0, paddingVertical: 0 },
  top: { justifyContent: 'flex-end', alignItems: 'center' },
  // The usual line of enlarged text would run into the keys.
  label: { lineHeight: 18 },
  dots: { flexDirection: 'row', gap: 7, marginBottom: 5 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  empty: { borderWidth: 2 },
  keys: { alignItems: 'center', gap: KEY_GAP },
  key: { alignItems: 'center', justifyContent: 'center' },
});

export { WatchKeypad, type WatchKeypadProps };
