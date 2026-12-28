import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Text } from '../base';
import { useLabels } from '../theme';
import { Avatar } from './Avatar';
import { type Person } from './AvatarGroup';
import { Card } from './Card';

interface ReviewProps {
  readonly author: Person;
  readonly stars: number;
  readonly max?: number;
  /** Such as "last week". */
  readonly when: string;
  readonly children: string;
}

const Review: FC<ReviewProps> = ({ author, stars, max = 5, when, children }) => {
  const labels = useLabels();

  return (
    <Card>
      <View style={styles.header}>
        <Avatar {...author} />
        <View style={styles.name}>
          <Text weight="semibold">{author.name}</Text>
          <Text variant="small" color="muted">
            {labels.joined([labels.outOf(stars, max), when])}
          </Text>
        </View>
      </View>
      <Text>{children}</Text>
    </Card>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  name: { flex: 1 },
});

export { Review, type ReviewProps };
