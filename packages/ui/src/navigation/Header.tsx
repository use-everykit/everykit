import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton, type IconAction } from '../actions';
import { gapForRing, Text, useInsets, useRoom } from '../base';
import { useLabels, useTheme } from '../theme';

interface HeaderProps {
  /** Leave it out while a large title on the page says the same. */
  readonly title?: string;
  readonly onBack?: () => void;
  readonly actions?: readonly IconAction[];
  /** Fills the bar, for when the page has scrolled below it. */
  readonly raised?: boolean;
}

const BUTTON: number = 44;
const BUTTON_GAP: number = gapForRing(0);
const PADDING: number = 6;
const MIN_TITLE: number = 90;

const Header: FC<HeaderProps> = ({ title, onBack, actions = [], raised = false }) => {
  const { colors } = useTheme();
  const labels = useLabels();
  const { top, start, end } = useInsets();
  const { room, onLayout } = useRoom();
  const buttons = Math.max(onBack === undefined ? 0 : 1, actions.length);
  const sideWidth = Math.max(0, buttons * (BUTTON + BUTTON_GAP) - BUTTON_GAP);
  // Both sides are as wide as the fuller one, so that the title is in the middle of the screen,
  // unless that leaves too little of it.
  const side = { minWidth: room < sideWidth * 2 + MIN_TITLE ? 0 : sideWidth };

  return (
    <View
      role="banner"
      onLayout={onLayout}
      style={[
        styles.header,
        { paddingTop: top + PADDING, paddingStart: start + PADDING, paddingEnd: end + PADDING },
        raised && { backgroundColor: colors.tint },
      ]}
    >
      <View style={[styles.side, side]}>
        {onBack !== undefined && (
          <IconButton
            icon="back"
            label={labels.back}
            variant="plain"
            size="small"
            onPress={onBack}
            style={styles.button}
          />
        )}
      </View>
      <Text
        weight="semibold"
        role={title === undefined ? 'none' : 'heading'}
        color={raised ? 'onTint' : 'ink'}
        style={styles.title}
      >
        {title}
      </Text>
      <View style={[styles.side, styles.end, side]}>
        {actions.map((action) => (
          <IconButton
            {...action}
            key={action.label}
            variant="plain"
            size="small"
            style={styles.button}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingBottom: PADDING,
  },
  side: { flexDirection: 'row', gap: BUTTON_GAP },
  end: { justifyContent: 'flex-end' },
  button: { minWidth: BUTTON, minHeight: BUTTON },
  title: { flex: 1, textAlign: 'center' },
});

export { Header, type HeaderProps };
