import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '../theme';
import { wholeParts } from './scale';
import { THUMB_ROOM } from './SliderThumb';

interface RangeBarsProps {
  readonly counts: readonly number[];
  /** The chosen part of the scale, from 0 to 1. */
  readonly start: number;
  readonly end: number;
}

interface BarProps {
  /** How high it is compared to the highest one, from 0 to 1. */
  readonly share: number;
  readonly isInside: boolean;
}

const Bar: FC<BarProps> = ({ share, isInside }) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.bar,
        { height: `${share * 100}%`, backgroundColor: isInside ? colors.primary : colors.tint },
      ]}
    />
  );
};

/** Memoized, as a drag recolors only a few of the bars. */
const MemoBar = memo(Bar);

/** The bars above a slider with two ends. */
const RangeBars: FC<RangeBarsProps> = ({ counts, start, end }) => {
  const most = Math.max(1, ...counts);
  const [first, after] = wholeParts(start, end, counts.length);

  return (
    <View aria-hidden style={styles.bars}>
      {counts.map((count, index) => (
        <MemoBar key={index} share={count / most} isInside={index >= first && index < after} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  bars: {
    height: 92,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
    marginTop: 10,
    marginBottom: -4,
    marginHorizontal: THUMB_ROOM / 2,
  },
  bar: {
    flex: 1,
    minHeight: 3,
    borderTopStartRadius: 5,
    borderTopEndRadius: 5,
    borderBottomStartRadius: 2,
    borderBottomEndRadius: 2,
  },
});

export { RangeBars, type RangeBarsProps };
