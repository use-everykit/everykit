import { memo, useId, useState, type FC } from 'react';
import { StyleSheet, View } from 'react-native';
import { Defs, Path, Pattern } from 'react-native-svg';

import { useNumber } from '../base';
import { useLabels, useTheme } from '../theme';
import { GapKey } from './GapKey';
import { gapPieces } from './gapPieces';
import { Plot } from './Plot';
import { Readout } from './Readout';
import { linePath, niceTicks, pointAt, type Domain } from './scales';

interface GapChartProps {
  /** Such as "€3,400 over plan". */
  readonly title: string;
  /** Such as "Bathroom, week 8 of 10". */
  readonly detail: string;
  readonly plan: readonly number[];
  /** Up to now, so it may stop before the plan does. */
  readonly actual: readonly number[];
  readonly format?: (value: number) => string;
  /** Written below the chart, spread from its start to its end. */
  readonly axis: readonly string[];
  /** What the two lines are, such as "Plan €21k" and "Spent €21.8k". */
  readonly names: { readonly plan: string; readonly actual: string };
}

const GapChart: FC<GapChartProps> = ({
  title,
  detail,
  plan,
  actual,
  format: ownFormat,
  axis,
  names,
}) => {
  const number = useNumber();
  const format = ownFormat ?? number;
  const { colors } = useTheme();
  const labels = useLabels();
  const stripes = useId();
  const [width, setWidth] = useState<number>(0);
  const pieces = gapPieces(plan, actual);
  const high = Math.max(...plan, ...actual);
  const ticks = niceTicks({ low: Math.min(0, ...plan, ...actual), high });
  const domain: Domain = { low: ticks[0] ?? 0, high };

  return (
    <View>
      <Readout title={title} detail={detail} />
      <Plot
        domain={domain}
        ticks={ticks}
        format={format}
        axis={axis}
        width={width}
        renderArea={(drawing) => (
          <View
            accessible
            role="img"
            aria-label={`${names.actual}, ${names.plan}`}
            onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
          >
            {drawing}
          </View>
        )}
      >
        {(box) => {
          const line = (amounts: readonly number[]): string =>
            linePath(
              amounts.map((amount, index) => pointAt(index, amount, plan.length, domain, box)),
            );
          return (
            <>
              <Defs>
                <Pattern id={stripes} patternUnits="userSpaceOnUse" width={9} height={9}>
                  <Path d="M-2 2 2-2M0 9 9 0M7 11l4-4" stroke={colors.bad} strokeWidth={2.2} />
                </Pattern>
              </Defs>
              {pieces.map(({ over, corners }) => {
                const points = corners.map(([position, amount]) =>
                  pointAt(position, amount, plan.length, domain, box),
                );
                return (
                  <Path
                    key={corners[0]?.[0]}
                    d={`${linePath(points)}Z`}
                    fill={over ? `url(#${stripes})` : colors.goodTint}
                  />
                );
              })}
              <Path
                d={line(plan)}
                fill="none"
                stroke={colors.ink}
                strokeWidth={2}
                strokeDasharray="4 5"
              />
              <Path
                d={line(actual)}
                fill="none"
                stroke={colors.primary}
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          );
        }}
      </Plot>
      <View style={styles.keys}>
        <GapKey kind="actual">{names.actual}</GapKey>
        <GapKey kind="plan">{names.plan}</GapKey>
        {pieces.some(({ over }) => over) && <GapKey kind="over">{labels.overPlan}</GapKey>}
        {pieces.some(({ over }) => !over) && <GapKey kind="under">{labels.underPlan}</GapKey>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  keys: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 20, rowGap: 6, paddingTop: 14 },
});

const MemoGapChart = memo(GapChart);

export { MemoGapChart as GapChart, type GapChartProps };
