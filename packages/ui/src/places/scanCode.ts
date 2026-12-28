import { PixelRatio } from 'react-native';

/** A code that a scanner reads, already encoded by the app or by whoever sold the ticket. */
type ScanCode =
  | {
      /** Rows of squares from top to bottom, true where a square is dark. */
      readonly matrix: readonly (readonly boolean[])[];
    }
  | {
      /** Widths in turn of a dark bar and the light gap after it. */
      readonly bars: readonly number[];
    };

interface CodeDrawing {
  /** Drawn in units of the smallest square or bar. Bars are one unit high. */
  readonly path: string;
  readonly columns: number;
  readonly rows: number;
}

/** The light edge that scanners need around a code, in units of its smallest square or bar. */
const QUIET = { matrix: 4, bars: 10 } as const;

/** Whole pixels keep the edges sharp enough to scan. */
const wholePixels = (size: number): number => {
  const ratio = PixelRatio.get();
  return Math.max(1, Math.floor(size * ratio)) / ratio;
};

const box = (x: number, y: number, width: number): string => `M${x} ${y}h${width}v1h${-width}z`;

/** Squares beside each other become one box, so that no light seams show between them. */
const matrixPath = (matrix: readonly (readonly boolean[])[]): string => {
  let path = '';
  matrix.forEach((row, y) => {
    let start = 0;
    row.forEach((isDark, x) => {
      if (!isDark) start = x + 1;
      else if (row[x + 1] !== true) path += box(start, y, x - start + 1);
    });
  });
  return path;
};

const drawCode = (code: ScanCode): CodeDrawing => {
  if ('matrix' in code) {
    return {
      path: matrixPath(code.matrix),
      columns: code.matrix[0]?.length ?? 0,
      rows: code.matrix.length,
    };
  }
  let path = '';
  let end = 0;
  code.bars.forEach((width, index) => {
    if (index % 2 === 0) path += box(end, 0, width);
    end += width;
  });
  return { path, columns: end, rows: 1 };
};

export { drawCode, QUIET, wholePixels, type CodeDrawing, type ScanCode };
