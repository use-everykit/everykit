import { seatLetters, toggleSeat } from '../seats';

describe('seatLetters', () => {
  it('goes on counting after the aisle', () => {
    expect(seatLetters('2+3')).toEqual([
      ['A', 'B'],
      ['C', 'D', 'E'],
    ]);
  });
});

describe('toggleSeat', () => {
  it('drops the oldest seat when there are too many', () => {
    expect(toggleSeat(['4C', '4D'], '1B', 2)).toEqual(['4D', '1B']);
  });

  it('removes a seat that was chosen', () => {
    expect(toggleSeat(['4C', '4D'], '4C', 2)).toEqual(['4D']);
  });
});
