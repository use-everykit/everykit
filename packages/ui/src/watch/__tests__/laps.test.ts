import { formatTenths, lapsOf, withLap } from '../laps';

const NOON: number = 1_800_000_000_000;

describe('laps', () => {
  it('counts each lap from the end of the one before', () => {
    const first = withLap({ passed: 0, startedAt: NOON, laps: [] }, NOON + 62_000);
    const second = withLap(first, NOON + 121_500);
    expect(lapsOf(second)).toEqual([
      { number: 2, seconds: 59.5 },
      { number: 1, seconds: 62 },
    ]);
  });
});

describe('formatTenths', () => {
  it.each([
    [0.04, '0:00.0'],
    [2.4, '0:02.4'],
    [62.98, '1:03.0'],
    [3725.5, '1:02:05.5'],
  ])('writes %d seconds as %s', (seconds, text) => {
    expect(formatTenths(seconds, 'en')).toBe(text);
  });

  it('follows the digits and the decimal mark of the locale', () => {
    expect(formatTenths(62.4, 'ar-u-nu-arab')).toBe('١:٠٢٫٤');
    expect(formatTenths(62.4, 'nl')).toBe('1:02,4');
  });
});
