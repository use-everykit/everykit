import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet } from 'react-native';

import {
  Choice,
  Group,
  radioKeys,
  tabStop,
  Text,
  usePlaceStyle,
  useRoom,
  useStableHandler,
  type Option,
} from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';

interface SegmentsProps<Value extends string> {
  readonly label: string;
  /** Two to five short ones. */
  readonly options: readonly Option<Value>[];
  readonly value: Value;
  readonly onChange: (value: Value) => void;
}

interface SegmentProps {
  readonly label: string;
  readonly icon: IconName | undefined;
  readonly index: number;
  readonly checked: boolean;
  readonly isTabStop: boolean;
  readonly onPick: (index: number) => void;
}

/** About as wide as one letter of a label, and the least room beside the label. */
const LETTER_WIDTH: number = 8.5;
const ROOM_BESIDE_LABEL: number = 16;

/** The width of the longest word, which cannot continue on the next line. */
const widestWord = (options: readonly Option<string>[]): number =>
  LETTER_WIDTH *
  Math.max(0, ...options.flatMap(({ label }) => label.split(' ').map((word) => word.length)));

const Segment: FC<SegmentProps> = ({ label, icon, index, checked, isTabStop, onPick }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const foreground = checked ? 'onPrimary' : 'ink';

  return (
    <Choice
      role="radio"
      label={label}
      checked={checked}
      isTabStop={isTabStop}
      onPress={() => onPick(index)}
      style={[
        styles.segment,
        place,
        { backgroundColor: checked ? colors.primary : colors.surface },
      ]}
    >
      {icon !== undefined && <Icon name={icon} size={19} color={foreground} />}
      <Text variant="label" color={foreground} style={styles.label}>
        {label}
      </Text>
    </Choice>
  );
};

const MemoSegment = memo(Segment);

const Segments = <Value extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentsProps<Value>): ReactElement => {
  const { room, onLayout } = useRoom();
  const fits = room >= options.length * (widestWord(options) + ROOM_BESIDE_LABEL);
  const stop = tabStop(options, value);
  const pick = useStableHandler((index: number): void => {
    const option = options[index];
    if (option !== undefined) onChange(option.value);
  });

  return (
    <Group
      {...radioKeys}
      onLayout={onLayout}
      direction={fits ? 'row' : 'column'}
      equal={fits}
      role="radiogroup"
      aria-label={label}
    >
      {options.map((option, index) => (
        <MemoSegment
          key={option.value}
          label={option.label}
          icon={option.icon}
          index={index}
          checked={option.value === value}
          isTabStop={option.value === stop}
          onPick={pick}
        />
      ))}
    </Group>
  );
};

const styles = StyleSheet.create({
  segment: {
    minHeight: 48,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center',
    columnGap: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  label: { textAlign: 'center' },
});

export { Segments, type SegmentsProps };
