import { type ColorName } from '../theme';

const SERIES: readonly ColorName[] = [
  'primary',
  'accent',
  'line',
  'note',
  'good',
  'warn',
  'ink',
  'muted',
  'bad',
];

/** The parts of a chart get these colors in turn. */
const seriesColor = (index: number): ColorName => SERIES[index % SERIES.length] ?? 'primary';

export { seriesColor };
