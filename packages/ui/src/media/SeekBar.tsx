import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { LeftToRight } from '../base';
import { useTheme } from '../theme';
import { type Seek } from './useSeek';

interface SeekBarProps {
  readonly seek: Seek;
  readonly duration: number;
}

const SeekBar: FC<SeekBarProps> = ({ seek, duration }) => {
  const { colors } = useTheme();
  const { ref, position, sliderProps, ring } = seek;
  const share = duration > 0 ? position / duration : 0;

  return (
    <LeftToRight>
      <View ref={ref} {...sliderProps} style={styles.track}>
        <View
          style={[styles.rail, styles.start, { flex: share, backgroundColor: colors.primary }]}
        />
        <View style={[styles.thumb, { backgroundColor: colors.primary }, ring]} />
        <View
          style={[styles.rail, styles.end, { flex: 1 - share, backgroundColor: colors.tint }]}
        />
      </View>
    </LeftToRight>
  );
};

const styles = StyleSheet.create({
  track: { height: 44, flexDirection: 'row', alignItems: 'center', userSelect: 'none' },
  rail: { height: 12, borderRadius: 2 },
  start: { borderTopStartRadius: 6, borderBottomStartRadius: 6 },
  end: { borderTopEndRadius: 6, borderBottomEndRadius: 6 },
  thumb: { width: 14, height: 32, marginHorizontal: 4, borderRadius: 7 },
});

export { SeekBar, type SeekBarProps };
