import { type FC } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import {
  Group,
  Pressable,
  Text,
  toneColors,
  useBorrowedFocus,
  usePlaceStyle,
  type Tone,
} from '../base';
import { Icon, type IconName } from '../icons';
import { useTheme, type ColorName } from '../theme';

interface ToastOptions {
  readonly tone?: Tone;
  readonly icon?: IconName;
  /** Such as "Undo". The toast stays longer with one. */
  readonly action?: string;
  readonly onAction?: () => void;
}

interface ToastCardProps extends ToastOptions {
  readonly message: string;
  readonly onClose: () => void;
}

interface PartProps {
  readonly background: ColorName;
  readonly foreground: ColorName;
}

interface MessageProps extends PartProps {
  readonly message: string;
  readonly icon: IconName | undefined;
}

interface ActionProps extends PartProps {
  readonly children: string;
  readonly onPress: () => void;
}

const NEUTRAL: PartProps = { background: 'ink', foreground: 'canvas' };

/** Sets the toast apart from something as dark as itself. */
const CARD_EDGE: number = 2;

const Message: FC<MessageProps> = ({ message, icon, background, foreground }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();

  return (
    <View
      role="status"
      aria-live="polite"
      style={[styles.part, styles.message, place, { backgroundColor: colors[background] }]}
    >
      {icon !== undefined && <Icon name={icon} size={19} color={foreground} />}
      <Text color={foreground} style={styles.text}>
        {message}
      </Text>
    </View>
  );
};

const Action: FC<ActionProps> = ({ children, background, foreground, onPress }) => {
  const { colors } = useTheme();
  const place = usePlaceStyle();
  useBorrowedFocus();

  return (
    <Pressable
      role="button"
      // A remote could not get here before the toast is gone.
      hasTVPreferredFocus={Platform.isTV}
      onPress={onPress}
      style={({ pressed }) => [
        styles.part,
        place,
        { backgroundColor: colors[background] },
        pressed && styles.pressed,
      ]}
    >
      <Text weight="semibold" color={foreground}>
        {children}
      </Text>
    </Pressable>
  );
};

const ToastCard: FC<ToastCardProps> = ({
  message,
  tone = 'neutral',
  icon,
  action,
  onAction,
  onClose,
}) => {
  const { colors, corners } = useTheme();
  const look = tone === 'neutral' ? NEUTRAL : toneColors[tone];

  return (
    <Group
      direction="row"
      style={[
        styles.card,
        { backgroundColor: colors.canvas, borderRadius: corners.outer + CARD_EDGE },
      ]}
    >
      <Message {...look} message={message} icon={icon} />
      {action !== undefined && (
        <Action
          {...look}
          onPress={() => {
            // The action may show a toast of its own, which has to stay.
            onClose();
            onAction?.();
          }}
        >
          {action}
        </Action>
      )}
    </Group>
  );
};

const styles = StyleSheet.create({
  card: { maxWidth: 480, padding: CARD_EDGE },
  part: { minHeight: 54, justifyContent: 'center', paddingHorizontal: 18, paddingVertical: 10 },
  message: {
    flexShrink: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 11,
  },
  text: { flexShrink: 1 },
  pressed: { opacity: 0.75 },
});

export { ToastCard, type ToastCardProps, type ToastOptions };
