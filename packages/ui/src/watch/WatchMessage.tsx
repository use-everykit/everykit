import { useEffect, useRef, type FC } from 'react';
import { StyleSheet, View, type HostInstance } from 'react-native';

import { Pressable, useFirstFocus, useStableHandler } from '../base';
import { Icon, type IconName } from '../icons';
import { useLabels, useTheme } from '../theme';
import { WatchButton } from './WatchButton';
import { WatchOverlay } from './WatchOverlay';
import { WatchText } from './WatchText';

interface WatchMessageProps {
  readonly open: boolean;
  readonly onClose: () => void;
  /** `done` goes away by itself. `failed` waits until someone has seen it. */
  readonly variant: 'done' | 'failed';
  readonly title: string;
  readonly detail?: string;
  /** In place of the tick or the warning. */
  readonly icon?: IconName;
  /** Puts a button to try again below a failure. */
  readonly onRetry?: () => void;
  /** Whether the screen is round. One that is as wide as it is high counts as round unless set. */
  readonly round?: boolean;
}

const ICON_TOP: number = 14;
const DONE_FOR: number = 2500;

interface SaidProps {
  readonly icon: IconName;
  readonly isDone: boolean;
  readonly title: string;
  readonly detail: string | undefined;
  readonly onPress: () => void;
}

const Said: FC<SaidProps> = ({ icon, isDone, title, detail, onPress }) => {
  const { colors } = useTheme();
  const node = useRef<HostInstance>(null);
  useFirstFocus(node, isDone);

  return (
    <Pressable
      ref={node}
      role={isDone ? 'status' : 'alert'}
      disabled={!isDone}
      onPress={onPress}
      style={styles.said}
    >
      <View style={[styles.icon, { backgroundColor: isDone ? colors.goodTint : colors.badTint }]}>
        <Icon name={icon} size={26} color={isDone ? 'good' : 'bad'} />
      </View>
      <WatchText role="heading" weight="semibold" style={styles.text}>
        {title}
      </WatchText>
      {detail !== undefined && (
        <WatchText variant="small" color="muted" style={styles.text}>
          {detail}
        </WatchText>
      )}
    </Pressable>
  );
};

/** Says how something went. Goes beside a `WatchScreen`, not inside it. */
const WatchMessage: FC<WatchMessageProps> = ({
  open,
  onClose,
  variant,
  title,
  detail,
  icon,
  onRetry,
  round,
}) => {
  const labels = useLabels();
  const close = useStableHandler(onClose);
  const isDone = variant === 'done';

  useEffect((): (() => void) | undefined => {
    if (!open || !isDone) return undefined;
    const timer = setTimeout(close, DONE_FOR);
    return (): void => clearTimeout(timer);
  }, [open, isDone, close]);

  return (
    <WatchOverlay open={open} onClose={onClose} label={title} round={round} top={ICON_TOP}>
      <Said
        icon={icon ?? (isDone ? 'check' : 'warn')}
        isDone={isDone}
        title={title}
        detail={detail}
        onPress={onClose}
      />
      {!isDone && (
        <WatchButton
          variant={onRetry === undefined ? 'secondary' : 'primary'}
          onPress={onRetry ?? onClose}
        >
          {onRetry === undefined ? labels.close : labels.tryAgain}
        </WatchButton>
      )}
    </WatchOverlay>
  );
};

const styles = StyleSheet.create({
  said: { alignItems: 'center', gap: 2 },
  icon: {
    minWidth: 44,
    minHeight: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  text: { textAlign: 'center' },
});

export { WatchMessage, type WatchMessageProps };
