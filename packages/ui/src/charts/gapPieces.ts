/** One corner of a piece: how far along the values, and how much. */
type Corner = readonly [position: number, amount: number];

interface GapPiece {
  readonly over: boolean;
  readonly corners: readonly Corner[];
}

const between = (from: number, to: number, share: number): number => from + (to - from) * share;

/** Cuts the area between two lines into pieces, each of them wholly over or under the plan. */
const gapPieces = (plan: readonly number[], actual: readonly number[]): readonly GapPiece[] =>
  actual.slice(1).flatMap((actualTo, index) => {
    const [planFrom = 0, planTo = 0] = plan.slice(index, index + 2);
    const actualFrom = actual[index] ?? 0;
    const before = actualFrom - planFrom;
    const after = actualTo - planTo;
    if (before === 0 && after === 0) return [];

    const piece = (start: number, end: number, over: boolean): GapPiece => ({
      over,
      corners: [
        [index + start, between(planFrom, planTo, start)],
        [index + end, between(planFrom, planTo, end)],
        [index + end, between(actualFrom, actualTo, end)],
        [index + start, between(actualFrom, actualTo, start)],
      ],
    });

    if (before * after >= 0) return [piece(0, 1, before + after > 0)];
    const crossing = before / (before - after);
    return [piece(0, crossing, before > 0), piece(crossing, 1, after > 0)];
  });

export { gapPieces, type Corner, type GapPiece };
