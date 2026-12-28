import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton, type ButtonVariant } from '../actions';
import { Group, useRoom, useSwipe } from '../base';
import { type IconName } from '../icons';
import { useLabels, useTheme } from '../theme';

interface SwipeAction {
  readonly label: string;
  readonly icon: IconName;
  readonly variant?: ButtonVariant;
  readonly onPress: () => void;
}

interface SwipeRowProps {
  /** What the row is about, read aloud before the name of each action. */
  readonly label: string;
  readonly actions: readonly SwipeAction[];
  readonly open: boolean;
  /** Runs after a swipe, and for the button that does the same without one. */
  readonly onOpenChange: (open: boolean) => void;
  /** A list item. */
  readonly children: ReactNode;
}

const ACTION: number = 56;
const TOGGLE: number = 44;
/** With less than this for the content, the actions take its place. */
const WIDTH_OF_TEXT: number = 90;

const SwipeRow: FC<SwipeRowProps> = ({ label, actions, open, onOpenChange, children }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const { room, onLayout } = useRoom();
  const hidesContent = open && room < WIDTH_OF_TEXT + TOGGLE + actions.length * ACTION;
  const swipeProps = useSwipe((direction) => onOpenChange(direction === 'start'), {
    start: !open,
    end: open,
  });

  return (
    <View {...swipeProps} onLayout={onLayout}>
      <Group direction="row">
        <View style={[styles.content, hidesContent && styles.hidden]}>{children}</View>
        {open &&
          actions.map((action) => (
            <IconButton
              key={action.label}
              icon={action.icon}
              label={`${label}: ${action.label}`}
              variant={action.variant ?? 'secondary'}
              onPress={action.onPress}
              style={[styles.action, hidesContent && styles.wide]}
            />
          ))}
        <IconButton
          icon={open ? 'x' : 'more-vertical'}
          label={`${label}: ${open ? labels.close : labels.more}`}
          variant="plain"
          aria-expanded={open}
          onPress={() => onOpenChange(!open)}
          style={[styles.toggle, { backgroundColor: colors.surface }]}
        />
      </Group>
    </View>
  );
};

const styles = StyleSheet.create({
  content: { flex: 1, userSelect: 'none' },
  hidden: { display: 'none' },
  action: { minWidth: ACTION },
  wide: { flex: 1 },
  toggle: { minWidth: TOGGLE },
});

export { SwipeRow, type SwipeAction, type SwipeRowProps };
