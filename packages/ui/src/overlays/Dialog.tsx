import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Overlay, PanelScroll, sheetPlacement, Text, useInsets, useWindowSize } from '../base';
import { useTheme } from '../theme';

interface DialogProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly title: string;
  readonly children?: ReactNode;
  /** The buttons, usually a `Group`. They stay in view while the content scrolls. */
  readonly actions?: ReactNode;
}

const Dialog: FC<DialogProps> = ({ open, onClose, title, children, actions }) => {
  const { colors, corners } = useTheme();
  const { width, height } = useWindowSize();
  const { top, bottom } = useInsets();

  return (
    <Overlay open={open} onClose={onClose} label={title}>
      <View
        style={[
          styles.dialog,
          {
            width: Math.min(400, width - 40),
            maxHeight: height - top - bottom - sheetPlacement(width, height).gap,
            borderRadius: corners.outer * 1.65,
            backgroundColor: colors.canvas,
          },
        ]}
      >
        <Text variant="heading">{title}</Text>
        {children !== undefined && (
          <PanelScroll style={styles.scroll} contentContainerStyle={styles.content}>
            {typeof children === 'string' ? <Text>{children}</Text> : children}
          </PanelScroll>
        )}
        {actions}
      </View>
    </Overlay>
  );
};

const styles = StyleSheet.create({
  dialog: { flexShrink: 1, padding: 22, gap: 14 },
  // Wider than its content, or it would cut off the ring around what has the focus.
  scroll: { flexGrow: 0, flexShrink: 1, margin: -5 },
  content: { gap: 12, padding: 5 },
});

export { Dialog, type DialogProps };
