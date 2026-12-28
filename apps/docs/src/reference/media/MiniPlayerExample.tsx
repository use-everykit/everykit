import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon, MiniPlayer, useToast } from '@everykit/ui';

const MiniPlayerExample: FC = () => {
  const showToast = useToast();
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  return (
    <MiniPlayer
      picture={
        <View style={styles.cover}>
          <Icon name="music" color="onTint" />
        </View>
      }
      title="Low Tide"
      artist="The Harbor Lights"
      position={71}
      duration={214}
      isPlaying={isPlaying}
      onPlayingChange={setIsPlaying}
      onOpen={() => showToast('Opens the large player')}
    />
  );
};

const styles = StyleSheet.create({
  cover: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});

export { MiniPlayerExample };
