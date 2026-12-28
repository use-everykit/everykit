import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '../base';
import { useFontScale, useTheme } from '../theme';

interface Fact {
  readonly term: string;
  readonly detail: string;
}

interface FactsProps {
  readonly items: readonly Fact[];
}

/** With less room than this, the detail goes below its term. */
const DETAIL_WIDTH: number = 160;

const Facts: FC<FactsProps> = ({ items }) => {
  const { colors } = useTheme();
  const fontScale = useFontScale();

  return (
    <View role="list">
      {items.map(({ term, detail }) => (
        <View
          key={term}
          accessible
          role="listitem"
          aria-label={`${term}: ${detail}`}
          style={[styles.fact, { borderColor: colors.line }]}
        >
          <Text color="muted" style={styles.term}>
            {term}
          </Text>
          <Text style={[styles.detail, { flexBasis: DETAIL_WIDTH * fontScale }]}>{detail}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  fact: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderBottomWidth: 1,
    paddingVertical: 11,
  },
  term: { width: '32%', paddingEnd: 6 },
  detail: { flexGrow: 1, flexShrink: 1 },
});

export { Facts, type Fact, type FactsProps };
