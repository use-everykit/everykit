import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '@everykit/ui';

interface SectionProps {
  readonly title: string;
  readonly children: ReactNode;
}

const Section: FC<SectionProps> = ({ title, children }) => {
  return (
    <View style={styles.section}>
      <Text variant="heading">{title}</Text>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  section: { gap: 12 },
});

export { Section };
