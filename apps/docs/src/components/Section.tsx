import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@everykit/ui';

import { slugOf } from '@/catalog';

interface SectionProps {
  readonly title: string;
  /** For the home page, which has more room. */
  readonly large?: boolean;
  readonly children: ReactNode;
}

const Section: FC<SectionProps> = ({ title, large = false, children }) => (
  <View id={slugOf(title.replace(/[^\w ]/g, '')).replace(/ /g, '-')} style={styles.section}>
    <Text variant="title" role="heading" aria-level={2} style={large && styles.large}>
      {title}
    </Text>
    {children}
  </View>
);

const styles = StyleSheet.create({
  section: { gap: 16 },
  large: { fontSize: 40, lineHeight: 46, letterSpacing: -1 },
});

export { Section };
