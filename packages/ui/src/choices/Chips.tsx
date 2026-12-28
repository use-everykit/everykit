import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View } from 'react-native';

import { Choice, Text, toggled, useStableHandler, type Option } from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';

interface ChipsProps<Value extends string> {
  readonly label: string;
  readonly options: readonly Option<Value>[];
  /** Any number of them can be on. */
  readonly value: readonly Value[];
  readonly onChange: (value: readonly Value[]) => void;
}

interface ChipProps {
  readonly label: string;
  readonly icon: IconName | undefined;
  readonly index: number;
  readonly checked: boolean;
  readonly onToggle: (index: number) => void;
}

const Chip: FC<ChipProps> = ({ label, icon, index, checked, onToggle }) => {
  const { colors } = useTheme();
  const foreground = checked ? 'onPrimary' : 'ink';

  return (
    <Choice
      role="checkbox"
      label={label}
      checked={checked}
      onPress={() => onToggle(index)}
      style={[styles.chip, { backgroundColor: checked ? colors.primary : colors.surface }]}
    >
      {icon !== undefined && <Icon name={icon} size={19} color={foreground} />}
      <Text variant="label" weight={checked ? 'semibold' : 'regular'} color={foreground}>
        {label}
      </Text>
    </Choice>
  );
};

const MemoChip = memo(Chip);

const Chips = <Value extends string>({
  label,
  options,
  value,
  onChange,
}: ChipsProps<Value>): ReactElement => {
  const toggle = useStableHandler((index: number): void => {
    const option = options[index];
    if (option !== undefined) onChange(toggled(value, option.value));
  });

  return (
    <View role="group" aria-label={label} style={styles.chips}>
      {options.map((option, index) => (
        <MemoChip
          key={option.value}
          label={option.label}
          icon={option.icon}
          index={index}
          checked={value.includes(option.value)}
          onToggle={toggle}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 5,
  },
});

export { Chips, type ChipsProps };
