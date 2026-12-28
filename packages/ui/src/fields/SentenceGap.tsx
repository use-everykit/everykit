import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '../base';
import { useTheme } from '../theme';

interface SentenceGapProps {
  readonly children: string;
}

/** The part of a sentence that people can change. */
const SentenceGap: FC<SentenceGapProps> = ({ children }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.gap, { backgroundColor: colors.tint }]}>
      <Text weight="semibold" color="onTint" style={styles.text}>
        {children}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  gap: {
    minHeight: 44,
    justifyContent: 'center',
    marginVertical: 2,
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  text: { fontSize: 21, lineHeight: 28, letterSpacing: -0.3 },
});

export { SentenceGap, type SentenceGapProps };
