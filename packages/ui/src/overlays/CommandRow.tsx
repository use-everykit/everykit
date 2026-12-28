import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Pressable, RING_INSIDE, Text, usePlaceStyle } from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';

interface Command {
  readonly label: string;
  /** Other words that find it, such as "modal popup" for a dialog. They do not show. */
  readonly keywords?: string;
  readonly icon?: IconName;
  /** The keys that do the same without the search, such as `['ctrl', 'P']`. */
  readonly keys?: readonly string[];
  readonly onPress: () => void;
}

interface CommandRowProps extends Omit<Command, 'keywords' | 'onPress'> {
  readonly id: string;
  readonly selected: boolean;
  readonly onRun: (label: string) => void;
}

const COMMAND_ROW_HEIGHT: number = 50;

const CommandRow: FC<CommandRowProps> = ({ id, label, icon, keys = [], selected, onRun }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  const color = selected ? 'onPrimary' : 'ink';

  return (
    <Pressable
      id={id}
      role="option"
      aria-label={label}
      aria-selected={selected}
      tabIndex={-1}
      onPress={() => onRun(label)}
      style={[styles.row, place, { backgroundColor: selected ? colors.primary : colors.surface }]}
    >
      {icon !== undefined && <Icon name={icon} size={19} color={color} />}
      <Text color={color} style={styles.label}>
        {label}
      </Text>
      <View style={styles.keys}>
        {keys.map((key) => (
          <View key={key} style={[styles.key, { borderColor: colors[color] }]}>
            <Text color={color} style={styles.keyText}>
              {key}
            </Text>
          </View>
        ))}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    minHeight: COMMAND_ROW_HEIGHT,
    outlineOffset: RING_INSIDE,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    alignContent: 'center',
    columnGap: 12,
    rowGap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  label: { flexGrow: 1, flexShrink: 1 },
  keys: { flexDirection: 'row', gap: 4 },
  key: { borderWidth: 1.5, borderRadius: 8, paddingHorizontal: 7 },
  keyText: { fontSize: 13, lineHeight: 19 },
});

const MemoCommandRow = memo(CommandRow);

export { COMMAND_ROW_HEIGHT, MemoCommandRow as CommandRow, type Command, type CommandRowProps };
