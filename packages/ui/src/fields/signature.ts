interface Point {
  readonly x: number;
  readonly y: number;
}

/** One line, from putting the finger down to lifting it. */
type Stroke = readonly Point[];

const middle = (one: Point, other: Point): Point => ({
  x: (one.x + other.x) / 2,
  y: (one.y + other.y) / 2,
});

/** Runs a curve through the middle of each pair of points, so that fast strokes stay round. */
const strokePath = (stroke: Stroke): string => {
  const [first, ...rest] = stroke;
  if (first === undefined) return '';
  // A line without length still draws its round cap, which makes a dot.
  if (rest.length === 0) return `M${first.x} ${first.y}h0.1`;
  const curves = rest.map((point, index) => {
    const end = middle(point, rest[index + 1] ?? point);
    return `Q${point.x} ${point.y} ${end.x} ${end.y}`;
  });
  return `M${first.x} ${first.y}${curves.join('')}`;
};

export { strokePath, type Point, type Stroke };
