/** Writes 1.5 as 1½, the way it is printed on a box of tablets. */
const inHalves = (count: number, write: (whole: number) => string): string => {
  const whole = Math.floor(count);
  if (whole === count) return write(whole);
  return whole === 0 ? '½' : `${write(whole)}½`;
};

export { inHalves };
