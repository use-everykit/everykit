import { useRef, useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { FocusArea, Text, useNumber, useTrack } from '../base';
import { useLabels, useTheme } from '../theme';
import { RangeBars } from './RangeBars';
import { shareOf, valueAt } from './scale';
import { SliderThumb, THUMB_ROOM } from './SliderThumb';

type NumberRange = readonly [from: number, to: number];

interface RangeSliderProps {
  readonly label: string;
  readonly value: NumberRange;
  readonly onChange: (value: NumberRange) => void;
  readonly min?: number;
  readonly max?: number;
  /** Also the least distance between the two ends. */
  readonly step?: number;
  readonly format?: (value: number) => string;
  /** Draws a bar for each equal part of the scale, such as how many homes have that price. */
  readonly counts?: readonly number[];
}

const RangeSlider: FC<RangeSliderProps> = ({
  label,
  value: [from, to],
  onChange,
  min = 0,
  max = 100,
  step = 1,
  format: ownFormat,
  counts,
}) => {
  const number = useNumber();
  const format = ownFormat ?? number;
  const { colors } = useTheme();
  const labels = useLabels();
  const [fromView, setFromView] = useState<number | undefined>(undefined);
  const [toView, setToView] = useState<number | undefined>(undefined);
  const isMovingFrom = useRef<boolean>(true);
  const scale = { min, max, step };
  const start = shareOf(from, scale);
  const end = shareOf(to, scale);

  const moveFrom = (value: number): void => {
    const next = Math.min(value, to - step);
    if (next !== from) onChange([next, to]);
  };
  const moveTo = (value: number): void => {
    const next = Math.max(value, from + step);
    if (next !== to) onChange([from, next]);
  };

  const { ref, width, trackProps } = useTrack({
    onStart: (touched) => {
      const rails = width - THUMB_ROOM * 2;
      const middle = ((start + end) / 2) * rails + THUMB_ROOM;
      isMovingFrom.current = touched * width < middle;
    },
    onMove: (touched) => {
      const thumbCenter = isMovingFrom.current ? THUMB_ROOM / 2 : THUMB_ROOM * 1.5;
      const along = (touched * width - thumbCenter) / (width - THUMB_ROOM * 2);
      const next = valueAt(Math.min(1, Math.max(0, along)), scale);
      if (isMovingFrom.current) moveFrom(next);
      else moveTo(next);
    },
  });

  return (
    <View role="group" aria-label={label}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text weight="semibold">{labels.range(format(from), format(to))}</Text>
      </View>
      {counts !== undefined && <RangeBars counts={counts} start={start} end={end} />}
      <FocusArea ref={ref} {...trackProps} style={styles.track}>
        <View style={[styles.rail, styles.start, { flex: start, backgroundColor: colors.tint }]} />
        <SliderThumb
          label={labels.lowest(label)}
          value={from}
          text={format(from)}
          scale={scale}
          disabled={false}
          onChange={moveFrom}
          onView={setFromView}
          below={toView}
        />
        <View style={[styles.rail, { flex: end - start, backgroundColor: colors.primary }]} />
        <SliderThumb
          label={labels.highest(label)}
          value={to}
          text={format(to)}
          scale={scale}
          disabled={false}
          onChange={moveTo}
          onView={setToView}
          above={fromView}
        />
        <View style={[styles.rail, styles.end, { flex: 1 - end, backgroundColor: colors.tint }]} />
      </FocusArea>
    </View>
  );
};

const styles = StyleSheet.create({
  header: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 16 },
  label: { flexGrow: 1 },
  track: { height: 44, flexDirection: 'row', alignItems: 'center', userSelect: 'none' },
  rail: { height: 12, borderRadius: 2 },
  start: { borderTopStartRadius: 6, borderBottomStartRadius: 6 },
  end: { borderTopEndRadius: 6, borderBottomEndRadius: 6 },
});

export { RangeSlider, type NumberRange, type RangeSliderProps };
