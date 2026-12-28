import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice, radioKeys, tabStop, useStableHandler } from '../base';
import { Icon } from '../icons';
import { contrast, useTheme } from '../theme';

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

const Color: FC<ColorProps> = ({ label, color, index, checked, isTabStop, onPick }) => {
  const { colors } = useTheme();
  const onCanvas = contrast(color, colors.canvas);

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
        onCanvas < MIN_CONTRAST && { borderWidth: 1.5, borderColor: colors.line },
      ]}
    >
      {checked && (
        <Icon name="check" color={onCanvas > contrast(color, colors.ink) ? 'canvas' : 'ink'} />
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
