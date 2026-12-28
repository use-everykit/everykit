import { type FC } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { Choice, Text, useNumber } from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme } from '../theme';

interface MessageReaction {
  readonly id: string;
  readonly icon: IconName;
  /** Read aloud with the count, such as "Laughs". */
  readonly label: string;
  /** Everyone who reacted this way, including the current user. */
  readonly count: number;
  readonly mine: boolean;
}

interface MessageReactionsProps {
  readonly reactions: readonly MessageReaction[];
  readonly onReact: ((id: string) => void) | undefined;
  readonly style: StyleProp<ViewStyle>;
}

const MessageReactions: FC<MessageReactionsProps> = ({ reactions, onReact, style }) => {
  const number = useNumber();
  const { colors } = useTheme();

  return (
    <View style={[styles.row, style]}>
      {reactions.map(({ id, icon, label, count, mine }) => {
        const color = mine ? 'onPrimary' : 'ink';
        return (
          <Choice
            key={id}
            role="checkbox"
            label={`${label}, ${number(count)}`}
            checked={mine}
            onPress={() => onReact?.(id)}
            style={[styles.chip, { backgroundColor: mine ? colors.primary : colors.surface }]}
          >
            <Icon name={icon} size={19} color={color} />
            <Text variant="label" weight={mine ? 'semibold' : 'regular'} color={color}>
              {count}
            </Text>
          </Choice>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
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

export { MessageReactions, type MessageReaction };
