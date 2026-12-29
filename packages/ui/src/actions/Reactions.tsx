import { memo, type FC, type ReactElement } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import {
  BUTTON_GAP,
  Choice,
  gapForRing,
  Text,
  useNumber,
  useStableHandler,
  type IconOption,
} from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';

const PADDING: number = gapForRing(3);

interface ReactionsProps<Value extends string> {
  readonly label: string;
  readonly options: readonly IconOption<Value>[];
  /** How many other people chose each one. Yours is added on top. */
  readonly counts: Readonly<Partial<Record<Value, number>>>;
  readonly value: Value | undefined;
  /** Runs without a value when yours is taken back. */
  readonly onChange: (value: Value | undefined) => void;
  readonly style?: StyleProp<ViewStyle>;
}

interface ReactionProps {
  readonly icon: IconName;
  readonly label: string;
  readonly index: number;
  readonly count: number;
  readonly isMine: boolean;
  readonly onPress: (index: number) => void;
}

const Reaction: FC<ReactionProps> = ({ icon, label, index, count, isMine, onPress }) => {
  const number = useNumber();
  const { colors } = useTheme();
  const color = isMine ? 'onPrimary' : 'ink';

  return (
    <Choice
      role="checkbox"
      label={`${label}, ${number(count)}`}
      checked={isMine}
      onPress={() => onPress(index)}
      style={[styles.reaction, isMine && { backgroundColor: colors.primary }]}
    >
      <Icon name={icon} size={19} color={color} variant={isMine ? 'solid' : 'line'} />
      {count > 0 && (
        <Text variant="label" color={color}>
          {count}
        </Text>
      )}
    </Choice>
  );
};

const MemoReaction = memo(Reaction);

const Reactions = <Value extends string>({
  label,
  options,
  counts,
  value,
  onChange,
  style,
}: ReactionsProps<Value>): ReactElement => {
  const { colors } = useTheme();
  const press = useStableHandler((index: number): void => {
    const option = options[index];
    if (option !== undefined) onChange(option.value === value ? undefined : option.value);
  });

  return (
    <View
      role="group"
      aria-label={label}
      style={[styles.bar, { backgroundColor: colors.canvas, borderColor: colors.line }, style]}
    >
      {options.map((option, index) => (
        <MemoReaction
          key={option.value}
          icon={option.icon}
          label={option.label}
          index={index}
          count={(counts[option.value] ?? 0) + (option.value === value ? 1 : 0)}
          isMine={option.value === value}
          onPress={press}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    maxWidth: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignSelf: 'flex-start',
    gap: BUTTON_GAP,
    borderWidth: 1.5,
    borderRadius: 23 + PADDING,
    padding: PADDING,
  },
  reaction: {
    minWidth: 44,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderRadius: 22,
    paddingHorizontal: 9,
  },
});

export { Reactions, type ReactionsProps };
