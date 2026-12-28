import { heightAt, nextTurn, wholeDay, type TideTurn } from '../tide';

const TURNS: readonly TideTurn[] = [
  { time: '03:00', height: 3 },
  { time: '09:00', height: 1 },
  { time: '15:00', height: 3.4 },
];

describe('heightAt', () => {
  const day = wholeDay(TURNS);

  it('meets the heights of the table and is halfway in the middle', () => {
    expect(heightAt(day, 180)).toBeCloseTo(3);
    expect(heightAt(day, 540)).toBeCloseTo(1);
    expect(heightAt(day, 360)).toBeCloseTo(2);
  });

  it('changes slowly near high water', () => {
    expect(3 - heightAt(day, 240)).toBeLessThan(0.2);
  });

  it('goes on before the first turn and after the last one', () => {
    expect(heightAt(day, 0)).toBeLessThan(heightAt(day, 60));
    expect(heightAt(day, 1000)).toBeLessThan(3.4);
    expect(heightAt(day, 1440)).toBeCloseTo(1);
  });
});

describe('nextTurn', () => {
  it('finds nothing after the last turn of the day', () => {
    expect(nextTurn(TURNS, 180)?.time).toBe('09:00');
    expect(nextTurn(TURNS, 900)).toBeUndefined();
  });
});
