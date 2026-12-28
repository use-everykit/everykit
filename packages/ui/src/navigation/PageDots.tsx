import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useLabels, useTheme } from '../theme';

interface PageDotsProps {
  readonly count: number;
  /** Counts from one. */
  readonly page: number;
}

const PageDots: FC<PageDotsProps> = ({ count, page }) => {
  const { colors } = useTheme();
  const labels = useLabels();

  return (
    <View accessible role="img" aria-label={labels.page(page, count)} style={styles.dots}>
      {Array.from({ length: count }, (_, index) => {
        const isCurrent = index === page - 1;
        return (
          <View
            key={index}
            style={[
              styles.dot,
              { backgroundColor: isCurrent ? colors.primary : colors.line },
              isCurrent && styles.current,
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  dots: {
    minHeight: 24,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  dot: { width: 9, height: 9, borderRadius: 5 },
  current: { width: 28 },
});

export { PageDots, type PageDotsProps };
