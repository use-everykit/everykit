import { memo, type FC, type Ref } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';

import { Choice, Text, usePlaceStyle, type Option } from '../base';
import { useTheme } from '../theme';
import { RadioMark } from './RadioMark';

interface RadioOption<Value extends string> extends Option<Value> {
  readonly detail?: string;
  /** At the end of the row, such as a price. */
  readonly end?: string;
}

interface RadioRowProps {
  readonly ref?: Ref<HostInstance> | undefined;
  readonly label: string;
  readonly detail: string | undefined;
  readonly end: string | undefined;
  readonly index: number;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPick: (index: number) => void;
}

const RadioRow: FC<RadioRowProps> = ({
  ref,
  label,
  detail,
  end,
  index,
  checked,
  isTabStop,
  onPick,
}) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const color = checked ? 'onTint' : 'ink';

  return (
    <Choice
      ref={ref}
      role="radio"
      label={[label, detail, end].filter((text) => text !== undefined).join(', ')}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPick(index)}
      style={[styles.row, place, { backgroundColor: checked ? colors.tint : colors.surface }]}
    >
      <RadioMark checked={checked} />
      <View style={styles.text}>
        <Text weight={end === undefined ? 'regular' : 'semibold'} color={color}>
          {label}
        </Text>
        {detail !== undefined && (
          <Text variant="small" color={checked ? 'onTint' : 'muted'}>
            {detail}
          </Text>
        )}
      </View>
      {end !== undefined && (
        <Text weight="semibold" color={color}>
          {end}
        </Text>
      )}
    </Choice>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  text: { flex: 1 },
});

const MemoRadioRow = memo(RadioRow);

export { MemoRadioRow as RadioRow, type RadioOption, type RadioRowProps };
