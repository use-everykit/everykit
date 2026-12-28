import { type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Line, Path, Rect } from 'react-native-svg';

import { Text } from '../base';
import { useTheme } from '../theme';

interface GapKeyProps {
  readonly kind: 'actual' | 'plan' | 'over' | 'under';
  readonly children: string;
}

const GapKey: FC<GapKeyProps> = ({ kind, children }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.key}>
      <Svg width={28} height={16} aria-hidden>
        {kind === 'actual' && (
          <Line
            x1={2}
            x2={26}
            y1={8}
            y2={8}
            stroke={colors.primary}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
        )}
        {kind === 'plan' && (
          <Line
            x1={0}
            x2={28}
            y1={8}
            y2={8}
            stroke={colors.ink}
            strokeWidth={2}
            strokeDasharray="4 5"
          />
        )}
        {kind === 'over' && (
          <Path d="M3 14 13 2M11 14 21 2M19 14l7-8.4" stroke={colors.bad} strokeWidth={2.5} />
        )}
        {(kind === 'over' || kind === 'under') && (
          <Rect
            x={0.75}
            y={0.75}
            width={26.5}
            height={14.5}
            rx={3}
            fill={kind === 'under' ? colors.goodTint : 'none'}
            stroke={kind === 'under' ? colors.good : colors.bad}
            strokeWidth={1.5}
          />
        )}
      </Svg>
      <Text variant="small" style={styles.label}>
        {children}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  key: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  label: { flexShrink: 1 },
});

export { GapKey, type GapKeyProps };
