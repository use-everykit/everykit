import { type FC, type ReactNode } from 'react';
import { G } from 'react-native-svg';

interface MirroredProps {
  /** The width of what is repeated. */
  readonly width: number;
  readonly children: ReactNode;
}

const COPIES: readonly number[] = [-2, -1, 0, 1, 2];

/** Repeats a landscape to both sides. Every other copy is turned around, so that the hills meet. */
const Mirrored: FC<MirroredProps> = ({ width, children }) => {
  return COPIES.map((copy) => (
    <G
      key={copy}
      transform={
        copy % 2 === 0
          ? `translate(${copy * width} 0)`
          : `translate(${(copy + 1) * width} 0) scale(-1 1)`
      }
    >
      {children}
    </G>
  ));
};

export { Mirrored, type MirroredProps };
