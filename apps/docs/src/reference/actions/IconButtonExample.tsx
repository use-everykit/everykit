import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton, Text } from '@everykit/ui';

const IconButtonExample: FC = () => {
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  return (
    <View style={styles.row}>
      <View style={styles.text}>
        <Text weight="semibold">Evening birds</Text>
        <Text variant="small" color="muted">
          Field recording, 42 min
        </Text>
      </View>
      <IconButton
        icon="volume"
        label={isMuted ? 'Turn the sound on' : 'Mute'}
        variant="plain"
        onPress={() => setIsMuted(!isMuted)}
        {...(isMuted && { mark: 'x' })}
      />
      <IconButton
        icon="heart"
        label={isSaved ? 'Remove from favorites' : 'Add to favorites'}
        iconVariant={isSaved ? 'solid' : 'line'}
        onPress={() => setIsSaved(!isSaved)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  text: { flex: 1 },
});

export { IconButtonExample };
