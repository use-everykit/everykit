import { nightOf } from '../night';

describe('nightOf', () => {
  it('puts each span in its lane at the time it began', () => {
    const { length, asleep, lanes } = nightOf([
      { stage: 'light', minutes: 25 },
      { stage: 'deep', minutes: 55 },
      { stage: 'awake', minutes: 10 },
      { stage: 'light', minutes: 40 },
    ]);
    expect(length).toBe(130);
    expect(asleep).toBe(120);
    expect(lanes.light).toEqual({
      total: 65,
      blocks: [
        { start: 0, minutes: 25 },
        { start: 90, minutes: 40 },
      ],
    });
    expect(lanes.dreams.total).toBe(0);
  });
});
