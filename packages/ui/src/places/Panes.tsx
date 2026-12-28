import { useEffect, type FC, type ReactNode } from 'react';
import { BackHandler, Platform, StyleSheet, View, type ViewProps } from 'react-native';

import { Button } from '../actions';
import { RING_ROOM, Text, useRoom } from '../base';
import { useTheme } from '../theme';

interface PanesProps extends Omit<ViewProps, 'children' | 'onLayout' | 'style'> {
  /** Above the list, and on the button that leads back to it. */
  readonly title: string;
  readonly list: ReactNode;
  /** What is open. Leave it out to show only the list on a phone. */
  readonly detail?: ReactNode;
  /** Beside the list while nothing is open. */
  readonly empty?: ReactNode;
  readonly onBack: () => void;
  /** With less room than this, only one of the two shows. */
  readonly collapseBelow?: number;
}

const LIST_WIDTH: number = 240;
const FRAME: number = 30;

const Panes: FC<PanesProps> = ({
  title,
  list,
  detail,
  empty,
  onBack,
  collapseBelow = 600,
  ...viewProps
}) => {
  const { colors } = useTheme();
  const { room, onLayout } = useRoom();
  const isWide = Number.isFinite(room) && room >= collapseBelow;
  const isOpen = detail !== undefined && detail !== null;
  const coversList = isOpen && !isWide;

  useEffect(() => {
    if (!coversList || Platform.OS === 'web') return undefined;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack();
      return true;
    });
    return (): void => subscription.remove();
  }, [coversList, onBack]);

  return (
    <View
      {...viewProps}
      onLayout={onLayout}
      style={[styles.panes, isWide && [styles.wide, { backgroundColor: colors.tint }]]}
    >
      <View style={[styles.list, isWide && styles.side, coversList && styles.hidden]}>
        <Text variant="title" color={isWide ? 'onTint' : 'ink'}>
          {title}
        </Text>
        {list}
      </View>
      {coversList && (
        <Button variant="plain" size="small" icon="back" onPress={onBack} style={styles.back}>
          {title}
        </Button>
      )}
      {(isWide || isOpen) && (
        <View style={[styles.detail, isWide && [styles.main, { backgroundColor: colors.canvas }]]}>
          {isOpen ? detail : empty}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  panes: { flexGrow: 1, gap: 12 },
  wide: { flexDirection: 'row', gap: 14, borderRadius: FRAME, padding: 14 },
  list: { gap: 12 },
  // The list stays mounted below the open page, so it keeps what was typed or unfolded in it.
  hidden: { display: 'none' },
  side: { width: LIST_WIDTH, paddingTop: 8, paddingStart: 4 },
  detail: { gap: 12 },
  main: { flex: 1, borderRadius: 20, padding: 22 },
  back: { alignSelf: 'flex-start', minHeight: 44, ...RING_ROOM },
});

export { Panes, type PanesProps };
