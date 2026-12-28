import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '../base';
import { useTheme } from '../theme';

interface PullQuoteProps {
  readonly children: string;
  /** Who said it. */
  readonly by: string;
}

const PullQuote: FC<PullQuoteProps> = ({ children, by }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.quote, { borderColor: colors.accent }]}>
      <Text variant="title" role="none">
        {children}
      </Text>
      <Text>{by}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  quote: { gap: 14, borderStartWidth: 7, paddingStart: 20 },
});

export { PullQuote, type PullQuoteProps };
