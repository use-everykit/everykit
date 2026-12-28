import { touchArea } from '../touchArea';

const DAY = { from: '08:00', until: '18:00' };

describe('touchArea', () => {
  it('leaves a long event as it is', () => {
    expect(touchArea({ from: '09:00', until: '12:00' }, [], DAY, 100)).toEqual({
      before: 0,
      after: 0,
    });
  });

  it('adds the same before and after a short one', () => {
    expect(touchArea({ from: '12:00', until: '13:00' }, [], DAY, 100)).toEqual({
      before: 20,
      after: 20,
    });
  });

  it('shares the free time with the event next to it', () => {
    const lunch = { from: '12:00', until: '12:40' };
    const call = { from: '13:00', until: '13:30' };
    const { after } = touchArea(lunch, [lunch, call], DAY, 100);
    const { before } = touchArea(call, [lunch, call], DAY, 100);
    expect(after + before).toBeLessThanOrEqual(20);
  });

  it('does not reach past the start of the day', () => {
    const { before, after } = touchArea({ from: '08:00', until: '08:30' }, [], DAY, 100);
    expect(before).toBe(0);
    expect(after).toBe(70);
  });
});
