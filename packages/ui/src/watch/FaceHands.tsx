import { type FC } from 'react';
import Svg, { Circle, G, Line } from 'react-native-svg';

import { HOUR } from '../dates';
import { useTheme } from '../theme';

interface FaceHandsProps {
  readonly side: number;
  /** Since midnight. */
  readonly minutes: number;
}

/** The drawing is made on a square of this size. */
const VIEW: number = 220;
const CENTER: number = VIEW / 2;
const DEGREES_PER_MINUTE: number = 6;
const DEGREES_PER_HOUR: number = 30;

interface HandProps {
  readonly degrees: number;
  readonly length: number;
  readonly thickness: number;
}

const Hand: FC<HandProps> = ({ degrees, length, thickness }) => {
  const { colors } = useTheme();

  return (
    <G transform={`rotate(${degrees} ${CENTER} ${CENTER})`}>
      <Line
        x1={CENTER}
        x2={CENTER}
        y1={CENTER}
        y2={CENTER - length}
        stroke={colors.ink}
        strokeWidth={thickness}
        strokeLinecap="round"
      />
    </G>
  );
};

const FaceHands: FC<FaceHandsProps> = ({ side, minutes }) => {
  const { colors } = useTheme();

  return (
    <Svg width={side} height={side} viewBox={`0 0 ${VIEW} ${VIEW}`}>
      {[0, 90, 180, 270].map((degrees) => (
        <G key={degrees} transform={`rotate(${degrees} ${CENTER} ${CENTER})`}>
          <Line
            x1={CENTER}
            x2={CENTER}
            y1={12}
            y2={24}
            stroke={colors.ink}
            strokeWidth={4}
            strokeLinecap="round"
          />
        </G>
      ))}
      <Hand degrees={(minutes / HOUR) * DEGREES_PER_HOUR} length={48} thickness={10} />
      <Hand degrees={(minutes % HOUR) * DEGREES_PER_MINUTE} length={80} thickness={7} />
      <Circle cx={CENTER} cy={CENTER} r={8} fill={colors.primary} />
    </Svg>
  );
};

export { FaceHands, type FaceHandsProps };
