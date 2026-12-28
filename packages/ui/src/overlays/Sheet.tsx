import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton } from '../actions';
import { Overlay, PanelScroll, sheetPlacement, Text, useInsets, useWindowSize } from '../base';
import { useLabels, useTheme } from '../theme';

interface SheetProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly title: string;
  readonly children: ReactNode;
  /** Below the content. It stays in view while the content scrolls. */
  readonly footer?: ReactNode;
  /** For content that scrolls on its own, such as a list. */
  readonly scrolls?: boolean;
}

/** The most it takes of a tall desktop window. */
const HIGHEST: number = 760;

const Sheet: FC<SheetProps> = ({ open, onClose, title, children, footer, scrolls = true }) => {
  const { colors, corners } = useTheme();
  const labels = useLabels();
  const { width, height } = useWindowSize();
  const { top, bottom } = useInsets();
  const { placement, gap } = sheetPlacement(width, height);
  const isInMiddle = placement === 'center';
  const corner = corners.outer * 1.65;

  return (
    <Overlay open={open} onClose={onClose} label={title} placement={placement}>
      <View
        style={[
          styles.sheet,
          {
            width: Math.min(width, 560),
            maxHeight: isInMiddle ? Math.min(HIGHEST, height - gap * 2) : height - top - gap,
            paddingBottom: isInMiddle ? 20 : bottom + 20,
            borderTopStartRadius: corner,
            borderTopEndRadius: corner,
            borderBottomStartRadius: isInMiddle ? corner : 0,
            borderBottomEndRadius: isInMiddle ? corner : 0,
            backgroundColor: colors.canvas,
          },
        ]}
      >
        <View style={styles.header}>
          <Text variant="heading" style={styles.title}>
            {title}
          </Text>
          <IconButton icon="x" label={labels.close} size="small" onPress={onClose} />
        </View>
        {scrolls ? (
          <PanelScroll style={styles.scroll} contentContainerStyle={styles.content}>
            {children}
          </PanelScroll>
        ) : (
          children
        )}
        {footer}
      </View>
    </Overlay>
  );
};

const styles = StyleSheet.create({
  sheet: { flexShrink: 1, paddingHorizontal: 20, paddingTop: 18, gap: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  title: { flex: 1 },
  // Up to the edge of the sheet, or it would cut off the ring around what has the focus.
  scroll: { flexGrow: 0, flexShrink: 1, marginHorizontal: -20, marginVertical: -5 },
  content: { gap: 12, paddingHorizontal: 20, paddingVertical: 5 },
});

export { Sheet, type SheetProps };
