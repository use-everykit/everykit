import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { Choice, radioKeys, tabStop, useStableHandler } from '../base';
import { BLACK, contrast, isHex, useTheme, WHITE } from '../theme';

interface Swatch<Value extends string> {
  readonly value: Value;
  /** The name of the color. */
  readonly label: string;
  /** A hex color like #4a1942. */
  readonly color: string;
}

interface SwatchesProps<Value extends string> {
  readonly label: string;
  readonly options: readonly Swatch<Value>[];
  readonly value: Value | undefined;
  readonly onChange: (value: Value) => void;
}

interface ColorProps extends Omit<Swatch<string>, 'value'> {
  readonly index: number;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPick: (index: number) => void;
}

const MIN_CONTRAST: number = 1.4;
const CHECK: string = 'm4.5 12.5 5 5L19.5 7';

/** A page whose color cannot be measured, such as a CSS variable, may be white or black. */
const isLost = (color: string, canvas: string): boolean =>
  isHex(color) &&
  (isHex(canvas) ? [canvas] : [WHITE, BLACK]).some((page) => contrast(color, page) < MIN_CONTRAST);

const checkOn = (color: string): string =>
  isHex(color) && contrast(color, WHITE) < contrast(color, BLACK) ? BLACK : WHITE;

const Color: FC<ColorProps> = ({ label, color, index, checked, isTabStop, onPick }) => {
  const { colors } = useTheme();

  return (
    <Choice
      role="radio"
      label={label}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPick(index)}
      style={[
        styles.swatch,
        { backgroundColor: color },
        isLost(color, colors.canvas) && { borderWidth: 1.5, borderColor: colors.line },
      ]}
    >
      {checked && (
        <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" role="none" aria-hidden>
          <Path d={CHECK} stroke={checkOn(color)} strokeWidth={2} strokeLinecap="round" />
        </Svg>
      )}
    </Choice>
  );
};

const MemoColor = memo(Color);

const Swatches = <Value extends string>({
  label,
  options,
  value,
  onChange,
}: SwatchesProps<Value>): ReactElement => {
  const stop = tabStop(options, value);
  const pick = useStableHandler((index: number): void => {
    const option = options[index];
    if (option !== undefined) onChange(option.value);
  });

  return (
    <View {...radioKeys} role="radiogroup" aria-label={label} style={styles.swatches}>
      {options.map((option, index) => (
        <MemoColor
          key={option.value}
          label={option.label}
          color={option.color}
          index={index}
          checked={option.value === value}
          isTabStop={option.value === stop}
          onPick={pick}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  swatches: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  swatch: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export { Swatches, type Swatch, type SwatchesProps };
