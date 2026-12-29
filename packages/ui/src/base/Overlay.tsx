import { type FC, type ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, View } from 'react-native';

import { useLabels, useTheme } from '../theme';
import { DirectionRoot } from './DirectionRoot';
import { FirstFocus } from './firstFocus';
import { Modal } from './Modal';
import { ALONE, PlaceContext } from './place';
import { TopLayer } from './topLayer';
import { useDialogKeyboard } from './useDialogKeyboard';
import { useFocusReturn } from './useFocusReturn';
import { useInsets } from './useInsets';

type OverlayPlacement = 'top' | 'center' | 'bottom' | 'start';

interface OverlayProps {
  readonly open: boolean;
  /** Runs for the back button, the escape key and a press beside the content. */
  readonly onClose: () => void;
  /** Read aloud when it opens. */
  readonly label: string;
  readonly placement?: OverlayPlacement;
  readonly children: ReactNode;
}

/** Covers the screen and dims what is below. */
const Overlay: FC<OverlayProps> = ({ open, onClose, label, placement = 'center', children }) => {
  const labels = useLabels();
  const { colors } = useTheme();
  const { top, bottom } = useInsets();
  const bar = Math.max(top, bottom);
  const openKeyboard = useDialogKeyboard(open);
  useFocusReturn(open);

  return (
    <Modal
      visible={open}
      transparent
      animationType="none"
      statusBarTranslucent
      navigationBarTranslucent
      supportedOrientations={['portrait', 'landscape']}
      aria-label={label}
      onRequestClose={onClose}
      onShow={openKeyboard}
    >
      <DirectionRoot>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={[
            styles.fill,
            styles[placement],
            // The keyboard pushes it up, but not under the status bar.
            placement === 'bottom' && { paddingTop: top },
            placement === 'center' && { paddingVertical: bar },
          ]}
        >
          <PlaceContext value={ALONE}>
            <View role="dialog" aria-modal aria-label={label} style={styles.content}>
              <FirstFocus>{children}</FirstFocus>
            </View>
          </PlaceContext>
          <Pressable
            role="button"
            aria-label={labels.close}
            tabIndex={-1}
            // A remote would land on it, and has a back key.
            accessible={!Platform.isTV}
            focusable={!Platform.isTV}
            onPress={onClose}
            style={[StyleSheet.absoluteFill, styles.beside, { backgroundColor: colors.scrim }]}
          />
          {/* Away from the buttons at the end of a sheet. */}
          <TopLayer edge={placement === 'bottom' ? 'top' : 'bottom'} />
        </KeyboardAvoidingView>
      </DirectionRoot>
    </Modal>
  );
};

const styles = StyleSheet.create({
  fill: { flex: 1 },
  beside: { cursor: 'auto' },
  // Comes before the scrim, so that the focus of a keyboard starts here.
  content: { zIndex: 1, maxWidth: '100%', maxHeight: '100%', pointerEvents: 'box-none' },
  top: { justifyContent: 'flex-start', alignItems: 'center' },
  center: { justifyContent: 'center', alignItems: 'center' },
  bottom: { justifyContent: 'flex-end', alignItems: 'center' },
  start: { flexDirection: 'row', justifyContent: 'flex-start' },
});

export { Overlay, type OverlayPlacement, type OverlayProps };
