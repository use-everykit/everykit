import { memo, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import { Circle, Line, Path } from 'react-native-svg';

import { useNumber } from '../base';
import { useTheme } from '../theme';
import { Plot } from './Plot';
import { Readout } from './Readout';
import { linePath, niceTicks, pointAt, stepPath, type Box, type Domain } from './scales';
import { useScrub } from './useScrub';

interface ChartPoint {
  /** The words below the value, such as "Thursday 7 January, water used at home". */
  readonly label: string;
  readonly value: number;
}

interface LineChartProps {
  readonly label: string;
  readonly data: readonly ChartPoint[];
  /** The index of the chosen point. */
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly format?: (value: number) => string;
  /** For the values beside the lines, which have less room. */
  readonly formatTick?: (value: number) => string;
  /** Written below the chart, spread from its start to its end. */
  readonly axis: readonly string[];
  /** The lowest value to make room for. */
  readonly min?: number;
  /** The highest value to make room for. */
  readonly max?: number;
  /** Holds each value until the next one, as prices do. */
  readonly steps?: boolean;
}

interface ValueLineProps extends Box {
  readonly amounts: readonly number[];
  readonly domain: Domain;
  readonly steps: boolean;
}

/** A component of its own, so that moving the chosen point does not redraw a long line. */
const ValueLine: FC<ValueLineProps> = ({ amounts, domain, steps, ...box }) => {
  const { colors } = useTheme();
  const points = amounts.map((amount, index) =>
    pointAt(index, amount, amounts.length, domain, box),
  );

  return (
    <Path
      d={steps ? stepPath(points) : linePath(points)}
      fill="none"
      stroke={colors.primary}
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
};

const MemoValueLine = memo(ValueLine);

const LineChart: FC<LineChartProps> = ({
  label,
  data,
  value,
  onChange,
  format: ownFormat,
  formatTick: ownFormatTick,
  axis,
  min = 0,
  max = min,
  steps = false,
}) => {
  const number = useNumber();
  const format = ownFormat ?? number;
  const formatTick = ownFormatTick ?? format;
  const { colors } = useTheme();
  const chosen = data[value];
  const title = chosen === undefined ? '' : format(chosen.value);
  const detail = chosen?.label ?? '';

  const { ref, width, scrubProps, ring } = useScrub({
    label,
    text: `${title}, ${detail}`,
    count: data.length,
    value,
    onChange,
    indexAt: (share) => Math.round(share * (data.length - 1)),
  });

  const amounts = data.map((point) => point.value);
  const high = Math.max(max, ...amounts);
  const ticks = niceTicks({ low: Math.min(min, ...amounts), high });
  const domain: Domain = { low: ticks[0] ?? 0, high };

  return (
    <View>
      <Readout title={title} detail={detail} />
      <Plot
        domain={domain}
        ticks={ticks}
        format={formatTick}
        axis={axis}
        width={width}
        renderArea={(drawing) => (
          <View ref={ref} {...scrubProps} style={[styles.area, ring]}>
            {drawing}
          </View>
        )}
      >
        {(box) => {
          const dot = chosen && pointAt(value, chosen.value, amounts.length, domain, box);
          return (
            <>
              {dot !== undefined && (
                <Line
                  x1={dot.x}
                  x2={dot.x}
                  y1={-6}
                  y2={box.height}
                  stroke={colors.ink}
                  strokeWidth={2}
                />
              )}
              <MemoValueLine {...box} amounts={amounts} domain={domain} steps={steps} />
              {dot !== undefined && (
                <Circle
                  cx={dot.x}
                  cy={dot.y}
                  r={7.5}
                  fill={colors.canvas}
                  stroke={colors.primary}
                  strokeWidth={5}
                />
              )}
            </>
          );
        }}
      </Plot>
    </View>
  );
};

const styles = StyleSheet.create({
  area: { cursor: 'pointer', userSelect: 'none' },
});

const MemoLineChart = memo(LineChart);

export { MemoLineChart as LineChart, type ChartPoint, type LineChartProps };
