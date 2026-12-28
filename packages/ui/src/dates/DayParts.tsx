import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet } from 'react-native';

import {
  Choice,
  Group,
  Text,
  toggled,
  usePlaceStyle,
  useRoom,
  useStableHandler,
  type Option,
} from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useLocale, useTheme } from '../theme';
import { formatShortTime } from './format';
import { HOUR, toMinutes, type TimeRange } from './time';

interface DayPart<Value extends string> extends Option<Value>, TimeRange {}

interface DayPartsProps<Value extends string> {
  readonly label: string;
  /** Three or four, from morning to night. */
  readonly options: readonly DayPart<Value>[];
  /** Any number of them can be on. */
  readonly value: readonly Value[];
  readonly onChange: (value: readonly Value[]) => void;
}

interface PartProps extends TimeRange {
  readonly label: string;
  readonly icon: IconName | undefined;
  readonly index: number;
  readonly checked: boolean;
  /** Lies flat, below the others. */
  readonly isFlat: boolean;
  readonly onToggle: (index: number) => void;
}

const TALLEST: number = 156;
const LOWEST: number = 100;
const LOWER_PER_HOUR: number = 8;
const HIGHEST_SUN: number = 12.5 * HOUR;
/** With less room than this for each part, they lie below each other. */
const PART_WIDTH: number = 74;

/** As high as the sun stands in the middle of it. */
const heightOf = ({ from, until }: TimeRange): number => {
  const middle = (toMinutes(from) + toMinutes(until)) / 2;
  const hoursAway = Math.abs(middle - HIGHEST_SUN) / HOUR;
  return Math.max(LOWEST, TALLEST - hoursAway * LOWER_PER_HOUR);
};

const Part: FC<PartProps> = ({ label, icon, from, until, index, checked, isFlat, onToggle }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const locale = useLocale();
  const place = usePlaceStyle();
  const color = checked ? 'onPrimary' : 'ink';
  const hours = labels.range(formatShortTime(from, locale), formatShortTime(until, locale));

  return (
    <Choice
      role="checkbox"
      label={`${label}, ${hours}`}
      checked={checked}
      onPress={() => onToggle(index)}
      style={[
        place,
        isFlat ? styles.flat : [styles.standing, { minHeight: heightOf({ from, until }) }],
        { backgroundColor: checked ? colors.primary : colors.surface },
      ]}
    >
      {icon !== undefined && <Icon name={icon} color={color} />}
      <Text variant="label" weight="regular" color={color} style={isFlat && styles.name}>
        {label}
      </Text>
      <Text variant="small" color={color} style={isFlat ? styles.hoursAtEnd : styles.hours}>
        {hours}
      </Text>
    </Choice>
  );
};

const MemoPart = memo(Part);

const DayParts = <Value extends string>({
  label,
  options,
  value,
  onChange,
}: DayPartsProps<Value>): ReactElement => {
  const { room, onLayout } = useRoom();
  const isFlat = room < options.length * PART_WIDTH;

  const toggle = useStableHandler((index: number): void => {
    const option = options[index];
    if (option !== undefined) onChange(toggled(value, option.value));
  });

  return (
    <Group
      direction={isFlat ? 'column' : 'row'}
      equal
      role="group"
      aria-label={label}
      onLayout={onLayout}
      style={!isFlat && styles.parts}
    >
      {options.map((option, index) => (
        <MemoPart
          key={option.value}
          label={option.label}
          icon={option.icon}
          from={option.from}
          until={option.until}
          index={index}
          checked={value.includes(option.value)}
          isFlat={isFlat}
          onToggle={toggle}
        />
      ))}
    </Group>
  );
};

const styles = StyleSheet.create({
  parts: { alignItems: 'flex-end' },
  standing: {
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
    paddingHorizontal: 4,
    paddingVertical: 12,
  },
  flat: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  name: { flexGrow: 1 },
  hoursAtEnd: { flexShrink: 1, textAlign: 'end' },
  hours: { textAlign: 'center' },
});

export { DayParts, type DayPart, type DayPartsProps };
