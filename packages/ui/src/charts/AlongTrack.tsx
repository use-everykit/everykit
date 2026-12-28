import { type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

interface AlongTrackProps {
  /** From 0 at the reading start to 1 at the end. */
  readonly share: number;
  readonly children: ReactNode;
}

/** Centers something on a place along the view around it. */
const AlongTrack: FC<AlongTrackProps> = ({ share, children }) => {
  const kept = Math.min(1, Math.max(0, share));
  return (
    <View style={[StyleSheet.absoluteFill, styles.row]}>
      <View style={{ flex: kept }} />
      <View style={styles.place}>{children}</View>
      <View style={{ flex: 1 - kept }} />
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  place: { width: 0, alignItems: 'center', justifyContent: 'center' },
});

export { AlongTrack, type AlongTrackProps };
