import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Prose, Section } from '@/components';

interface SubjectProps {
  readonly title: string;
  /** Takes the same marks as `Prose`. */
  readonly text: string;
  readonly children: ReactNode;
}

const Subject: FC<SubjectProps> = ({ title, text, children }) => (
  <Section title={title}>
    <Prose color="muted">{text}</Prose>
    <View style={styles.examples}>{children}</View>
  </Section>
);

const styles = StyleSheet.create({
  examples: { marginTop: 8 },
});

export { Subject };
