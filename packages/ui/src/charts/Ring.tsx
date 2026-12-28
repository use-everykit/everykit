import { type FC } from 'react';
import { Circle, G } from 'react-native-svg';

import { useTheme, type ColorName } from '../theme';

interface RingProps {
  /** Half the side of the drawing around it. */
  readonly center: number;
  readonly radius: number;
  readonly thickness: number;
  /** From 0 to 1. */
  readonly share: number;
  readonly color: ColorName;
  readonly track: ColorName;
}

/** A circle that fills from the top, in the direction people read. */
const Ring: FC<RingProps> = ({ center, radius, thickness, share, color, track }) => {
  const { colors } = useTheme();
  const length = 2 * Math.PI * radius;
  const filled = Math.min(1, Math.max(0, share)) * length;
  const circle = { cx: center, cy: center, r: radius, fill: 'none', strokeWidth: thickness };

  return (
    <G transform={`rotate(-90 ${center} ${center})`}>
      <Circle {...circle} stroke={colors[track]} />
      {filled > 0 && (
        <Circle
          {...circle}
          stroke={colors[color]}
          strokeLinecap="round"
          strokeDasharray={`${filled} ${length}`}
        />
      )}
    </G>
  );
};

export { Ring, type RingProps };
