import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useLabels } from '../theme';
import { WatchIconButton } from './WatchIconButton';
import { WatchOverlay } from './WatchOverlay';
import { WatchText } from './WatchText';

interface WatchDialogProps {
  readonly open: boolean;
  /** Runs for no, for a swipe to the right and for the back button. */
  readonly onClose: () => void;
  readonly onConfirm: () => void;
  /** The question. */
  readonly title: string;
  readonly detail?: string;
  /** What happens on yes, such as "Delete". Read aloud by screen readers. */
  readonly action?: string;
  readonly danger?: boolean;
  /** Whether the screen is round. One that is as wide as it is high counts as round unless set. */
  readonly round?: boolean;
}

/** Asks a yes or no question. Goes beside a `WatchScreen`, not inside it. */
const WatchDialog: FC<WatchDialogProps> = ({
  open,
  onClose,
  onConfirm,
  title,
  detail,
  action,
  danger = false,
  round,
}) => {
  const labels = useLabels();

  return (
    <WatchOverlay open={open} onClose={onClose} label={title} round={round}>
      <View style={styles.question}>
        <WatchText role="heading" weight="semibold" style={styles.text}>
          {title}
        </WatchText>
        {detail !== undefined && (
          <WatchText variant="small" color="muted" style={styles.text}>
            {detail}
          </WatchText>
        )}
      </View>
      <View style={styles.answers}>
        <WatchIconButton icon="x" label={labels.no} onPress={onClose} />
        <WatchIconButton
          icon="check"
          label={action ?? labels.yes}
          variant={danger ? 'danger' : 'primary'}
          onPress={onConfirm}
        />
      </View>
    </WatchOverlay>
  );
};

const styles = StyleSheet.create({
  question: { gap: 2 },
  text: { textAlign: 'center' },
  answers: { flexDirection: 'row', gap: 10 },
});

export { WatchDialog, type WatchDialogProps };
