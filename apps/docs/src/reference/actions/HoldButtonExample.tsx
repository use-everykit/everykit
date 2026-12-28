import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, HoldButton, Text } from '@everykit/ui';

const HoldButtonExample: FC = () => {
  const [isErased, setIsErased] = useState<boolean>(false);

  return (
    <View style={styles.page}>
      <Text color="muted">
        {isErased ? 'All 312 readings are gone.' : '312 readings since last March.'}
      </Text>
      {isErased ? (
        <Button variant="secondary" onPress={() => setIsErased(false)}>
          Bring them back
        </Button>
      ) : (
        <HoldButton icon="trash" seconds={2} onHold={() => setIsErased(true)}>
          Hold to erase all readings
        </HoldButton>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  page: { gap: 12 },
});

export { HoldButtonExample };
