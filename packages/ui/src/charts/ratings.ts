/** From one star up to as many as there are counts. */
const averageRating = (counts: readonly number[]): number => {
  const total = counts.reduce((sum, count) => sum + count, 0);
  if (total === 0) return 0;
  return counts.reduce((sum, count, index) => sum + count * (index + 1), 0) / total;
};

export { averageRating };
