import { memo, type FC, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { G, Line } from 'react-native-svg';

import { useIsRtl, useTheme } from '../theme';
import { AxisLabels } from './AxisLabels';
import { AxisText } from './AxisText';
import { shareIn, type Box, type Domain } from './scales';

interface PlotProps {
  readonly domain: Domain;
  readonly ticks: readonly number[];
  readonly format: (value: number) => string;
  /** Written below the chart, spread from its start to its end. */
  readonly axis: readonly string[];
  /** The width of the drawing, which is zero before the first layout. */
  readonly width: number;
  /** Puts the drawing in the view that is measured. */
  readonly renderArea: (drawing: ReactNode) => ReactNode;
  readonly children: (box: Box) => ReactNode;
}

const HEIGHT: number = 180;
/** Room for the ends of the lines and the chosen point, which reach over the edges. */
const MARGIN: number = 12;
/** The height of a value beside the chart at the largest text size. */
const NAME_HEIGHT: number = 26;

const TickLines: FC<Pick<PlotProps, 'domain' | 'ticks' | 'width'>> = ({ domain, ticks, width }) => {
  const { colors } = useTheme();

  return ticks.map((tick, index) => {
    const y = HEIGHT - shareIn(domain, tick) * HEIGHT;
    return (
      <Line
        key={tick}
        x1={0}
        x2={width}
        y1={y}
        y2={y}
        stroke={colors.line}
        strokeWidth={index === 0 ? 2 : 1}
      />
    );
  });
};

const MemoTickLines = memo(TickLines);

const TickNames: FC<Pick<PlotProps, 'domain' | 'format' | 'ticks'>> = ({
  domain,
  format,
  ticks,
}) => (
  <View aria-hidden importantForAccessibility="no-hide-descendants">
    {ticks.map((tick) => (
      <View key={tick} style={styles.tick}>
        <AxisText style={{ top: (1 - shareIn(domain, tick)) * HEIGHT }}>{format(tick)}</AxisText>
      </View>
    ))}
  </View>
);

const MemoTickNames = memo(TickNames);

/** The lines, values and labels around the drawing of a chart. */
const Plot: FC<PlotProps> = ({ domain, ticks, format, axis, width, renderArea, children }) => {
  const isMirrored = useIsRtl();

  const drawing = (
    <Svg width={width + MARGIN * 2} height={HEIGHT + MARGIN * 2} style={styles.drawing}>
      {width > 0 && (
        <G
          transform={
            isMirrored
              ? `translate(${width + MARGIN} ${MARGIN}) scale(-1 1)`
              : `translate(${MARGIN} ${MARGIN})`
          }
        >
          <MemoTickLines domain={domain} ticks={ticks} width={width} />
          {children({ width, height: HEIGHT })}
        </G>
      )}
    </Svg>
  );

  return (
    <View style={styles.plot}>
      <View style={styles.main}>
        {renderArea(drawing)}
        <AxisLabels labels={axis} />
      </View>
      <MemoTickNames domain={domain} format={format} ticks={ticks} />
    </View>
  );
};

const styles = StyleSheet.create({
  plot: { flexDirection: 'row', gap: 8, paddingTop: 14 },
  main: { flex: 1 },
  drawing: { margin: -MARGIN },
  // The margins take the height back, so every name starts from the top while the longest one sets
  // the width. Android would draw no text in a box without a height.
  tick: { height: NAME_HEIGHT, marginVertical: -NAME_HEIGHT / 2, justifyContent: 'center' },
});

export { Plot, type PlotProps };
