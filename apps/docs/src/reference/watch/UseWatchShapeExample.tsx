import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Icon, useWatchShape, WatchFrame, WatchScreen, WatchText } from '@everykit/ui';

const Shape: FC = () => {
  const { width, height, isRound } = useWatchShape();

  return (
    <View style={styles.shape}>
      <Icon name="watch" size={width / 3} color="primary" />
      <WatchText variant="title">{isRound ? 'Round' : 'Square'}</WatchText>
      <WatchText variant="small" color="muted">
        {`${width} by ${height} points`}
      </WatchText>
    </View>
  );
};

const UseWatchShapeExample: FC = () => {
  const [isRound, setIsRound] = useState<boolean>(true);

  return (
    <View style={styles.center}>
      <WatchFrame round={isRound}>
        <WatchScreen>
          <Shape />
        </WatchScreen>
      </WatchFrame>
      <Button variant="secondary" size="small" onPress={() => setIsRound(!isRound)}>
        Change the shape
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center', gap: 16 },
  shape: { alignItems: 'center' },
});

export { UseWatchShapeExample };
