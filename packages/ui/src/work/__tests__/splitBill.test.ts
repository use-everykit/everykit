import { splitBill, type BillDish } from '../splitBill';

const PEOPLE = ['zofia', 'ravi', 'lucia'] as const;

const dish = (id: string, price: number): BillDish => ({ id, name: id, price });

const inCents = (amounts: readonly number[]): number =>
  amounts.reduce((sum, amount) => sum + Math.round(amount * 100), 0);

describe('splitBill', () => {
  it('charges each dish to the people who had it', () => {
    const dishes = [dish('pierogi', 11), dish('stew', 16), dish('salad', 9), dish('wine', 18)];
    const whoHadWhat = {
      pierogi: ['zofia'],
      stew: ['ravi'],
      salad: PEOPLE,
      wine: ['ravi', 'lucia'],
    };
    expect(splitBill(dishes, whoHadWhat, PEOPLE, 2)).toEqual({ owed: [14, 28, 12], unclaimed: 0 });
  });

  it('gives the cent that remains to one person', () => {
    expect(splitBill([dish('cake', 10)], { cake: PEOPLE }, PEOPLE, 2).owed).toEqual([
      3.34, 3.33, 3.33,
    ]);
    expect(splitBill([dish('cake', 0.02)], { cake: PEOPLE }, PEOPLE, 2).owed).toEqual([
      0.01, 0.01, 0,
    ]);
  });

  it('does not let the same person pay the extra cent for every dish', () => {
    const dishes = ['a', 'b', 'c'].map((id) => dish(id, 0.1));
    const whoHadWhat = { a: PEOPLE, b: PEOPLE, c: PEOPLE };
    expect(splitBill(dishes, whoHadWhat, PEOPLE, 2).owed).toEqual([0.1, 0.1, 0.1]);
  });

  it('gives the cent to whoever lost most in rounding', () => {
    const dishes = [dish('soup', 0.05), dish('bread', 0.1)];
    const whoHadWhat = { soup: ['ravi', 'lucia'], bread: PEOPLE };
    expect(splitBill(dishes, whoHadWhat, PEOPLE, 2).owed).toEqual([0.03, 0.06, 0.06]);
  });

  it('keeps dishes that nobody had apart', () => {
    const { owed, unclaimed } = splitBill([dish('stew', 16.4)], { stew: [] }, PEOPLE, 2);
    expect(owed).toEqual([0, 0, 0]);
    expect(unclaimed).toBe(16.4);
  });

  it('ignores somebody who has left the table', () => {
    expect(splitBill([dish('stew', 9)], { stew: ['tom', 'ravi'] }, PEOPLE, 2).owed).toEqual([
      0, 9, 0,
    ]);
  });

  it('splits yen without decimals', () => {
    expect(splitBill([dish('ramen', 1000)], { ramen: PEOPLE }, PEOPLE, 0).owed).toEqual([
      334, 333, 333,
    ]);
  });

  it('always adds up to the bill', () => {
    const everyone = Array.from({ length: 7 }, (_, index) => `p${index}`);
    for (let round = 1; round <= 200; round += 1) {
      const dishes = Array.from({ length: 9 }, (_, index) =>
        dish(`d${index}`, ((round * 37 + index * 211) % 4999) / 100),
      );
      const whoHadWhat = Object.fromEntries(
        dishes.map(({ id }, index) => [
          id,
          everyone.filter((_, at) => (round + index * 3 + at * at) % 4 < 2),
        ]),
      );
      const { owed, unclaimed } = splitBill(dishes, whoHadWhat, everyone, 2);
      expect(inCents([...owed, unclaimed])).toBe(inCents(dishes.map(({ price }) => price)));
    }
  });
});
