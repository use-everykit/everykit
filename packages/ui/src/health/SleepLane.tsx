import { useId, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Defs, Path, Pattern, Rect } from 'react-native-svg';

import { useTheme, type Colors } from '../theme';
import { type SleepBlock, type SleepStage } from './night';

interface SleepLaneProps {
  readonly stage: SleepStage;
  readonly blocks: readonly SleepBlock[];
  /** Minutes in the whole night. */
  readonly length: number;
  /** Half as high, for a watch. */
  readonly isLow?: boolean;
}

const Stripes: FC = () => {
  const { colors } = useTheme();
  const id = useId();

  return (
    <Svg width="100%" height="100%">
      <Defs>
        <Pattern id={id} patternUnits="userSpaceOnUse" width={9} height={9}>
          <Path d="M-2 2 2-2M0 9 9 0M7 11l4-4" stroke={colors.primary} strokeWidth={3} />
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill={`url(#${id})`} />
    </Svg>
  );
};

const blockColor = (stage: SleepStage, colors: Colors): string =>
  ({ awake: colors.accent, dreams: colors.tint, light: colors.line, deep: colors.primary })[stage];

const SleepLane: FC<SleepLaneProps> = ({ stage, blocks, length, isLow = false }) => {
  const { colors, corners } = useTheme();

  return (
    <View
      style={[
        styles.lane,
        isLow && styles.low,
        { backgroundColor: colors.surface, borderRadius: corners.joined },
      ]}
    >
      {blocks.map(({ start, minutes }) => (
        <View
          key={start}
          style={[
            styles.block,
            isLow && styles.lowBlock,
            {
              start: `${(start / length) * 100}%`,
              width: `${(minutes / length) * 100}%`,
              backgroundColor: blockColor(stage, colors),
            },
            stage === 'awake' && { borderWidth: 2, borderColor: colors.ink },
          ]}
        >
          {stage === 'dreams' && <Stripes />}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  lane: { minHeight: 52, flexGrow: 1, flexShrink: 1 },
  low: { minHeight: 26 },
  lowBlock: { top: 3, bottom: 3, borderRadius: 5 },
  block: { position: 'absolute', top: 8, bottom: 8, overflow: 'hidden', borderRadius: 7 },
});

export { SleepLane, type SleepLaneProps };
