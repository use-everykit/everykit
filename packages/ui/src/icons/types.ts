interface Shape {
  /** Drawn on a 24 by 24 grid. */
  readonly d: string;
  /**
   * `body` is an outline that the tint and solid variants fill.
   * `fill` shows only in those two.
   * `detail` is a line that the solid variant cuts out.
   * `gap` shows in none of them, and widens a cut in the solid variant.
   */
  readonly part?: 'body' | 'fill' | 'detail' | 'gap';
  readonly width?: number;
  readonly cap?: 'square';
  readonly transform?: string;
  readonly fillRule?: 'evenodd';
}

type Drawing = readonly Shape[];

export { type Drawing, type Shape };
