import { type FC, type ReactNode } from 'react';
import Svg, { Rect } from 'react-native-svg';

interface DrawingProps {
  /** The part that shows on a phone. */
  readonly width: number;
  readonly height: number;
  readonly background?: string;
  /** Leave it out for a drawing that only decorates. */
  readonly label?: string;
  readonly children: ReactNode;
}

const WIDEST: number = 2000;

/**
 * Fills the height of its box. A wider box shows what is drawn past the two sides, so nothing gets
 * larger or loses its top.
 */
const Drawing: FC<DrawingProps> = ({ width, height, background = 'none', label, children }) => {
  const start = (width - WIDEST) / 2;

  return (
    <Svg
      width="100%"
      height="100%"
      viewBox={`${start} 0 ${WIDEST} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      {...(label !== undefined && { role: 'img', 'aria-label': label })}
    >
      <Rect x={start} width={WIDEST} height={height} fill={background} />
      {children}
    </Svg>
  );
};

export { Drawing, type DrawingProps };
