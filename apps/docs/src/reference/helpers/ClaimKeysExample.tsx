import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { claimKeys, IconButton, Text, useTheme } from '@everykit/ui';

const PAGES: number = 24;

const ClaimKeysExample: FC = () => {
  const { colors } = useTheme();
  const [page, setPage] = useState<number>(7);
  const turn = (step: number): void => setPage(Math.min(PAGES, Math.max(1, page + step)));

  return (
    <View
      {...claimKeys('ArrowLeft', 'ArrowRight')}
      focusable
      tabIndex={0}
      aria-label={`Recipe book, page ${page}`}
      onKeyDown={({ nativeEvent }) => {
        if (nativeEvent.key === 'ArrowLeft') turn(-1);
        if (nativeEvent.key === 'ArrowRight') turn(1);
      }}
      style={[styles.book, { backgroundColor: colors.surface }]}
    >
      <IconButton icon="arrow-left" label="Previous page" onPress={() => turn(-1)} />
      <View style={styles.page}>
        <Text variant="heading">{`Page ${page}`}</Text>
        <Text variant="small" color="muted">
          Or use the arrow keys
        </Text>
      </View>
      <IconButton icon="arrow-right" label="Next page" onPress={() => turn(1)} />
    </View>
  );
};

const styles = StyleSheet.create({
  book: { flexDirection: 'row', alignItems: 'center', padding: 18, borderRadius: 17 },
  page: { flex: 1, alignItems: 'center', gap: 4 },
});

export { ClaimKeysExample };
