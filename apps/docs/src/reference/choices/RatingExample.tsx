import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Rating, Text } from '@everykit/ui';

const RatingExample: FC = () => {
  const [stars, setStars] = useState<number>(0);

  return (
    <View style={styles.page}>
      <View style={styles.average}>
        <Rating label="Average" value={4.3} size="small" />
        <Text variant="small" color="muted">
          4.3 from 218 guests
        </Text>
      </View>
      <Text variant="heading">How was your stay?</Text>
      <Rating label="Your rating" value={stars} onChange={setStars} />
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 12 },
  average: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});

export { RatingExample };
