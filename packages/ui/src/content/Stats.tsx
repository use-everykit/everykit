import { type FC } from 'react';
import { StyleSheet } from 'react-native';

import { Group, Text } from '../base';
import { Card } from './Card';

interface Stat {
  readonly value: string;
  readonly label: string;
}

interface StatsProps {
  /** Two or three. */
  readonly items: readonly Stat[];
}

const Stats: FC<StatsProps> = ({ items }) => {
  return (
    <Group direction="row" equal>
      {items.map(({ value, label }) => (
        <Card
          key={label}
          accessible
          role="group"
          aria-label={`${value} ${label}`}
          style={styles.stat}
        >
          <Text variant="title" role="none">
            {value}
          </Text>
          <Text variant="small" color="muted">
            {label}
          </Text>
        </Card>
      ))}
    </Group>
  );
};

const styles = StyleSheet.create({
  stat: { gap: 2 },
});

export { Stats, type Stat, type StatsProps };
