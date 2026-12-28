import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { PullQuote, Text } from '@everykit/ui';

const PullQuoteExample: FC = () => (
  <View style={styles.article}>
    <Text>
      The bakery on Mill Lane closed in March. Two weeks later the neighbors had the keys and a list
      of who bakes on which morning.
    </Text>
    <PullQuote by="Greta Lindholm, bakes on Tuesdays">
      I had never made more than one loaf at a time.
    </PullQuote>
    <Text>Now there are ninety on the shelf by seven.</Text>
  </View>
);

const styles = StyleSheet.create({
  article: { gap: 20 },
});

export { PullQuoteExample };
