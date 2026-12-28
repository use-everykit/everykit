import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Card, Icon, Text, useWindowSize, type Option } from '@everykit/ui';

const ROOMS: readonly Option<string>[] = [
  { value: 'kitchen', label: 'Kitchen', icon: 'pot' },
  { value: 'bedroom', label: 'Bedroom', icon: 'bed' },
  { value: 'bathroom', label: 'Bathroom', icon: 'shower' },
  { value: 'garden', label: 'Garden', icon: 'leaf' },
];

const UseWindowSizeExample: FC = () => {
  const { width, height } = useWindowSize();
  const isWide = width >= 700;

  return (
    <View style={styles.example}>
      <View style={styles.rooms}>
        {ROOMS.map(({ value, label, icon = 'home' }) => (
          <Card key={value} style={isWide ? styles.quarter : styles.half}>
            <Icon name={icon} />
            <Text>{label}</Text>
          </Card>
        ))}
      </View>
      <Text variant="small" color="muted">
        {`The window is ${Math.round(width)} by ${Math.round(height)} points.`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
  rooms: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  half: { flexGrow: 1, flexBasis: '40%' },
  quarter: { flexGrow: 1, flexBasis: '20%' },
});

export { UseWindowSizeExample };
