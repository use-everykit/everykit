import { memo, type FC } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Choice, Pressable } from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useTheme } from '../theme';
import { RowContent } from './RowContent';
import { useRowStyle } from './useRowStyle';

interface WatchRowProps {
  readonly title: string;
  readonly detail?: string;
  readonly icon?: IconName;
  /** At the end of the row, such as a price or a count. */
  readonly value?: string;
  /** For something to tick off. What is done gets a line through it. */
  readonly checked?: boolean;
  readonly disabled?: boolean;
  /** Without it the row only shows something. */
  readonly onPress?: () => void;
}

const WatchRow: FC<WatchRowProps> = ({
  title,
  detail,
  icon,
  value,
  checked,
  disabled = false,
  onPress,
}) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const row = useRowStyle();
  const isDone = checked === true;
  const color = isDone || disabled ? 'muted' : 'ink';

  const label = labels.joined([title, detail, value].filter((text) => text !== undefined));
  const style: StyleProp<ViewStyle> = [
    row,
    isDone ? [styles.done, { borderColor: colors.tint }] : { backgroundColor: colors.surface },
  ];
  const content = (
    <RowContent
      start={
        icon !== undefined && (
          <Icon name={icon} size={22} color={isDone || disabled ? 'muted' : 'primary'} />
        )
      }
      title={title}
      detail={detail}
      value={value}
      color={color}
      isStruck={isDone}
    />
  );

  if (onPress === undefined) {
    return (
      <View accessible aria-label={label} style={style}>
        {content}
      </View>
    );
  }
  if (checked !== undefined) {
    return (
      <Choice
        role="checkbox"
        label={label}
        checked={checked}
        disabled={disabled}
        onPress={onPress}
        style={style}
      >
        {content}
      </Choice>
    );
  }
  return (
    <Pressable
      role="button"
      aria-label={label}
      aria-disabled={disabled}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [style, pressed && styles.pressed]}
    >
      {content}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  done: { borderWidth: 1.5 },
  pressed: { opacity: 0.75 },
});

const MemoWatchRow = memo(WatchRow);

export { MemoWatchRow as WatchRow, type WatchRowProps };
