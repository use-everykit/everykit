import { passedAt, started, stopped } from '../runningTime';

const NOON: number = 1_800_000_000_000;

describe('running time', () => {
  it('reads what has passed from the clock', () => {
    const time = started({ passed: 5 }, NOON);
    expect(passedAt(time, NOON + 61_500)).toBe(66.5);
  });

  it('keeps what has passed when it stops, and goes on from there', () => {
    const halted = stopped(started({ passed: 0 }, NOON), NOON + 2500);
    expect(halted).toEqual({ passed: 2.5 });
    expect(passedAt(halted, NOON + 90_000)).toBe(2.5);
    expect(passedAt(started(halted, NOON + 90_000), NOON + 91_000)).toBe(3.5);
  });

  it('does not run backwards when the clock is set back', () => {
    expect(passedAt({ passed: 10, startedAt: NOON }, NOON - 3_600_000)).toBe(10);
  });
});
