import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { FocusArea, useTrack } from '../base';
import { useTheme } from '../theme';
import { shareOf, valueAt, type Scale } from './scale';
import { SliderThumb, THUMB_ROOM } from './SliderThumb';

interface SliderTrackProps {
  readonly label: string;
  readonly value: number;
  readonly text: string;
  readonly scale: Scale;
  readonly disabled?: boolean;
  readonly onChange: (value: number) => void;
}

const SliderTrack: FC<SliderTrackProps> = ({ disabled = false, ...thumbProps }) => {
  const { value, scale, onChange } = thumbProps;
  const { colors } = useTheme();
  const share = shareOf(value, scale);

  const { ref, width, trackProps } = useTrack({
    disabled,
    onMove: (touched) => {
      const along = (touched * width - THUMB_ROOM / 2) / (width - THUMB_ROOM);
      const next = valueAt(Math.min(1, Math.max(0, along)), scale);
      if (next !== value) onChange(next);
    },
  });

  return (
    <FocusArea ref={ref} {...trackProps} style={[styles.track, disabled && styles.disabled]}>
      <View style={[styles.rail, styles.start, { flex: share, backgroundColor: colors.primary }]} />
      <SliderThumb {...thumbProps} disabled={disabled} />
      <View style={[styles.rail, styles.end, { flex: 1 - share, backgroundColor: colors.tint }]} />
    </FocusArea>
  );
};

const styles = StyleSheet.create({
  track: { height: 44, flexDirection: 'row', alignItems: 'center', userSelect: 'none' },
  disabled: { opacity: 0.45 },
  rail: { height: 12, borderRadius: 2 },
  start: { borderTopStartRadius: 6, borderBottomStartRadius: 6 },
  end: { borderTopEndRadius: 6, borderBottomEndRadius: 6 },
});

export { SliderTrack, type SliderTrackProps };
