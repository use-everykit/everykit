import { type FC } from 'react';

import { numberFormatter } from '../base';
import { LineChart, type ChartPoint } from '../charts';
import { DAY, formatTime, toMinutes, toTime } from '../dates';
import { useLabels, useLocale } from '../theme';
import { heightAt, nextTurn, wholeDay, type TideTurn } from './tide';

interface TideChartProps {
  /** Every high and low water of one day, in order. */
  readonly turns: readonly TideTurn[];
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** Written after each height. */
  readonly unit?: string;
}

/** Minutes between two points of the line. */
const STEP: number = 10;
const AXIS_HOURS: readonly number[] = [0, 6, 12, 18, 24];

const TideChart: FC<TideChartProps> = ({ turns, value, onChange, unit }) => {
  const labels = useLabels();
  const locale = useLocale();
  const day = wholeDay(turns);

  const data = Array.from({ length: DAY / STEP }, (_, index): ChartPoint => {
    const minutes = index * STEP;
    const height = heightAt(day, minutes);
    const next = nextTurn(turns, minutes);
    const isRising = heightAt(day, minutes + 1) > height;
    const news = isRising ? labels.tideRises : labels.tideFalls;
    return {
      value: height,
      label: labels.joined([
        formatTime(toTime(minutes), locale),
        news(next && formatTime(next.time, locale)),
      ]),
    };
  });

  const inUnit = (height: number, digits: number): string =>
    `${numberFormatter(locale, { minimumFractionDigits: digits, maximumFractionDigits: 1 }).format(height)} ${unit ?? labels.unitSigns.m}`;

  return (
    <LineChart
      label={labels.waterLevel}
      data={data}
      value={Math.min(data.length - 1, Math.round(toMinutes(value) / STEP))}
      onChange={(index) => onChange(toTime(index * STEP))}
      format={(height) => inUnit(height, 1)}
      formatTick={(height) => inUnit(height, 0)}
      axis={AXIS_HOURS.map((hour) =>
        numberFormatter(locale, { minimumIntegerDigits: 2 }).format(hour),
      )}
    />
  );
};

export { TideChart, type TideChartProps };
