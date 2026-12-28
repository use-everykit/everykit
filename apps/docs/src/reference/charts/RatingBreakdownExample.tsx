import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { RatingBreakdown, Text } from '@everykit/ui';

const RatingBreakdownExample: FC = () => {
  const [stars, setStars] = useState<number | undefined>(undefined);

  return (
    <View style={styles.reviews}>
      <RatingBreakdown
        label="Reviews by number of stars"
        counts={[14, 9, 31, 122, 286]}
        value={stars}
        onChange={setStars}
      />
      <Text color="muted">
        {stars === undefined ? 'Showing all reviews' : `Showing reviews with ${stars} of 5 stars`}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  reviews: { gap: 16 },
});

export { RatingBreakdownExample };
