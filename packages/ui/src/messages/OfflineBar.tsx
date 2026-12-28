import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Group, Pressable, Text, usePlaceStyle, useRoom } from '../base';
import { Icon } from '../icons';
import { useLabels, useTheme } from '../theme';

interface OfflineBarProps {
  /** What is missing while there is no connection. "You are offline" when left out. */
  readonly children?: string | undefined;
  readonly onRetry: () => void;
}

const Message: FC<Pick<OfflineBarProps, 'children'>> = ({ children }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();

  return (
    <View
      accessible
      role="status"
      style={[styles.part, styles.message, place, { backgroundColor: colors.ink }]}
    >
      <Icon name="wifi" size={19} color="canvas" crossedOut />
      <Text color="canvas" style={styles.text}>
        {children ?? labels.offline}
      </Text>
    </View>
  );
};

const Retry: FC<Pick<OfflineBarProps, 'onRetry'>> = ({ onRetry }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const place = usePlaceStyle();

  return (
    <Pressable
      role="button"
      onPress={onRetry}
      style={({ pressed }) => [
        styles.part,
        place,
        { backgroundColor: colors.ink },
        pressed && styles.pressed,
      ]}
    >
      <Text weight="semibold" color="canvas">
        {labels.retry}
      </Text>
    </Pressable>
  );
};

const STACK_BELOW: number = 300;

const OfflineBar: FC<OfflineBarProps> = ({ children, onRetry }) => {
  const { room, onLayout } = useRoom();

  return (
    <Group direction={room < STACK_BELOW ? 'column' : 'row'} onLayout={onLayout}>
      <Message>{children}</Message>
      <Retry onRetry={onRetry} />
    </Group>
  );
};

const styles = StyleSheet.create({
  part: { minHeight: 54, justifyContent: 'center', paddingHorizontal: 18, paddingVertical: 10 },
  message: {
    flexGrow: 1,
    flexShrink: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 11,
  },
  text: { flex: 1 },
  pressed: { opacity: 0.75 },
});

export { OfflineBar, type OfflineBarProps };
