import { toggled } from '../base';

/** Splits a layout such as `2+2` into the letters on each side of the aisle. */
const seatLetters = (layout: string): readonly (readonly string[])[] => {
  let next = 0;
  return layout.split('+').map((block) =>
    Array.from({ length: Number(block) }, () => {
      const letter = String.fromCharCode('A'.charCodeAt(0) + next);
      next += 1;
      return letter;
    }),
  );
};

/** Adds or removes a seat. One too many replaces the seat that was chosen first. */
const toggleSeat = (chosen: readonly string[], seat: string, max: number): readonly string[] =>
  toggled(chosen, seat).slice(-max);

export { seatLetters, toggleSeat };
