import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button, Card, Group, Text, useBorrowedFocus } from '@everykit/ui';

interface UpNextProps {
  readonly onPlay: () => void;
  readonly onClose: () => void;
}

const UpNext: FC<UpNextProps> = ({ onPlay, onClose }) => {
  useBorrowedFocus();

  return (
    <Card>
      <Text variant="heading">Next: The Long Tide</Text>
      <Group direction="row" equal>
        <Button hasTVPreferredFocus icon="play" onPress={onPlay}>
          Play
        </Button>
        <Button variant="secondary" onPress={onClose}>
          Not now
        </Button>
      </Group>
    </Card>
  );
};

const UseBorrowedFocusExample: FC = () => {
  const [isOffered, setIsOffered] = useState<boolean>(false);
  const [episode, setEpisode] = useState<number>(3);
  const play = (): void => {
    setEpisode(4);
    setIsOffered(false);
  };

  return (
    <View style={styles.example}>
      <Text>{`You are watching episode ${episode}.`}</Text>
      <Button variant="secondary" disabled={episode === 4} onPress={() => setIsOffered(true)}>
        Skip to the credits
      </Button>
      {isOffered && <UpNext onPlay={play} onClose={() => setIsOffered(false)} />}
    </View>
  );
};

const styles = StyleSheet.create({
  example: { gap: 12 },
});

export { UseBorrowedFocusExample };
