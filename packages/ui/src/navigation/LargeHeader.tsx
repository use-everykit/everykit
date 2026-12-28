import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text, useInsets, useRoom } from '../base';

interface LargeHeaderProps {
  readonly title: string;
  /** Beside the title, such as an avatar or a button. */
  readonly trailing?: ReactNode;
  /** Below the title, such as segments. The title gets smaller to make room for them. */
  readonly children?: ReactNode;
}

const ROOM_FOR_DISPLAY: number = 230;

const LargeHeader: FC<LargeHeaderProps> = ({ title, trailing, children }) => {
  const { top } = useInsets();
  const { room, onLayout } = useRoom();
  const isLarge = children === undefined && room >= ROOM_FOR_DISPLAY;

  return (
    <View role="banner" onLayout={onLayout} style={[styles.header, { paddingTop: top + 8 }]}>
      <View style={styles.row}>
        <Text variant={isLarge ? 'display' : 'title'} style={styles.title}>
          {title}
        </Text>
        {trailing}
      </View>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  header: { gap: 14, paddingBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  title: { flex: 1 },
});

export { LargeHeader, type LargeHeaderProps };
