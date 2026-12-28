import { useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { WatchFrame, WatchPlayer } from '@everykit/ui';

const SONGS = [
  { title: 'Paper Lanterns', artist: 'The Low Tides' },
  { title: 'Slow Ferry', artist: 'Nora Vik' },
  { title: 'Copper Wire', artist: 'Hollow Pines' },
] as const;

const WatchPlayerExample: FC = () => {
  const [index, setIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [volume, setVolume] = useState<number>(0.35);
  const { title, artist } = SONGS[index] ?? SONGS[0];

  return (
    <View style={styles.center}>
      <WatchFrame>
        <WatchPlayer
          title={title}
          artist={artist}
          isPlaying={isPlaying}
          onPlayingChange={setIsPlaying}
          onPrevious={() => setIndex((index + SONGS.length - 1) % SONGS.length)}
          onNext={() => setIndex((index + 1) % SONGS.length)}
          volume={volume}
          onVolumeChange={setVolume}
        />
      </WatchFrame>
    </View>
  );
};

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
});

export { WatchPlayerExample };
