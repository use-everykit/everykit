import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '../base';

interface FilterSectionProps {
  readonly title: string;
  readonly children: ReactNode;
}

const FilterSection: FC<FilterSectionProps> = ({ title, children }) => {
  return (
    <View style={styles.section}>
      <Text variant="label" aria-hidden>
        {title}
      </Text>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  section: { gap: 8, paddingBottom: 6 },
});

export { FilterSection, type FilterSectionProps };
